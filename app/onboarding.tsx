import AsyncStorage from "@react-native-async-storage/async-storage";
import NativeMaskedView from "@react-native-masked-view/masked-view";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import {
  ChevronLeft,
  Coffee,
  Compass,
  LayoutGrid,
  MoveRight,
  Plane,
  TrainFront,
  Utensils,
} from "lucide-react-native";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactElement,
} from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  BackHandler,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
  type ScrollViewInstance,
  type ViewProps,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { ResponsiveImmersiveImage } from "../components/ui/responsive-immersive-image";

import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDecay,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Mask,
  Path,
  RadialGradient,
  Rect,
  Stop,
  LinearGradient as SvgLinearGradient,
} from "react-native-svg";
import { AppText } from "../components/app-text";
import { SPATIAL_GLOW_SOURCE } from "../components/ui/spatial-glow-texture";

const PeripheralMaskedView = NativeMaskedView as unknown as ComponentType<
  ViewProps & {
    maskElement: ReactElement;
    androidRenderingMode?: "software" | "hardware";
  }
>;

const CAFE_IMAGE = require("../assets/images/cafeIA.jpg");
const METRO_IMAGE = require("../assets/images/metroIA.jpg");
const RESTAURANT_IMAGE = require("../assets/images/restaurantIA.jpg");
const AIRPORT_IMAGE = require("../assets/images/airport.jpg");
const HUB_IMAGE = require("../assets/images/seoulhub.jpg");

const ONBOARDING_KEY = "kapp_onboarding_completed";
const PINK = "#F472B6";
const CYAN = "#22D3EE";
const GOLD = "#F59E0B";
const WHITE = "#FFFFFF";

type SceneKey = "cafe" | "metro" | "restaurant" | "airport";
type ModeKey = "text" | "guided";

type SceneOption = {
  key: SceneKey;
  phrase: string;
  accent: string;
  image: number;
};

const SCENES: SceneOption[] = [
  {
    key: "cafe",
    phrase: "아메리카노 한 잔 주세요",
    accent: PINK,
    image: CAFE_IMAGE,
  },
  {
    key: "metro",
    phrase: "2호선은 어디예요?",
    accent: CYAN,
    image: METRO_IMAGE,
  },
  {
    key: "restaurant",
    phrase: "이거 주세요",
    accent: GOLD,
    image: RESTAURANT_IMAGE,
  },
  {
    key: "airport",
    phrase: "지하철은 어디예요?",
    accent: CYAN,
    image: AIRPORT_IMAGE,
  },
];

const ROUTES: Record<SceneKey, Record<ModeKey, string>> = {
  cafe: { text: "/lesson/cafe", guided: "/lesson/cafeMissions" },
  metro: { text: "/lesson/metro", guided: "/lesson/metroMissions" },
  restaurant: {
    text: "/lesson/restaurant",
    guided: "/lesson/restaurantMissions",
  },
  airport: { text: "/lesson/airport", guided: "/lesson/aeroportMissions" },
};

async function lightTap() {
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {
    // Haptics are intentionally non-blocking on unsupported devices.
  }
}

// The carousel is cyclic: Metro above Café at entry, Restaurant and Airport below.
const SPATIAL_ORDER = [SCENES[1], SCENES[0], SCENES[2], SCENES[3]];
const SCENE_ICONS = {
  cafe: Coffee,
  metro: TrainFront,
  restaurant: Utensils,
  airport: Plane,
};
const wrapIndex = (index: number) => ((index % 4) + 4) % 4;

// The light thread and the card centers use the same circular geometry in dp.
type SpatialOrbitGeometry = {
  radius: number;
  centerY: number;
  threadX: number;
  angleUnit: number;
  startAngle: number;
  endAngle: number;
};

function getSpatialOrbitGeometry(
  width: number,
  height: number,
): SpatialOrbitGeometry {
  const centerY = height * 0.46;
  const maxDy = height * 0.57;
  // Bound the sagitta (horizontal depth of the arc) on narrow phones.
  // A larger radius on tall, narrow screens keeps the circle round, not elliptical.
  const sagitta = Math.max(0.001, Math.min(width * 0.18, maxDy * 0.75));
  const radius = (maxDy * maxDy + sagitta * sagitta) / (2 * sagitta);
  return {
    radius,
    centerY,
    threadX: width * 0.23,
    angleUnit: Math.asin((height * 0.25) / radius),
    startAngle: Math.asin((height * 0.015 - centerY) / radius),
    endAngle: Math.asin((height * 0.985 - centerY) / radius),
  };
}

function spatialOrbitPoint(radius: number, angle: number) {
  "worklet";
  // Stable circular coordinates, measured from the leftmost point.
  return {
    x: 2 * radius * Math.sin(angle / 2) ** 2,
    y: radius * Math.sin(angle),
  };
}

function spatialOrbitAngle(distance: number, unit: number) {
  "worklet";
  // Smooth angular progression; no separate X/Y keyframes or speed discontinuities.
  return (unit * Math.atan(0.65 * distance)) / Math.atan(0.65);
}

function SpatialOrbit({ width, height }: { width: number; height: number }) {
  const orbit = getSpatialOrbitGeometry(width, height);
  const start = spatialOrbitPoint(orbit.radius, orbit.startAngle);
  const end = spatialOrbitPoint(orbit.radius, orbit.endAngle);
  const startX = orbit.threadX + start.x,
    startY = orbit.centerY + start.y;
  const endX = orbit.threadX + end.x,
    endY = orbit.centerY + end.y;
  // Identical X/Y radii and a sweep along the left side of the circle.
  const orbitPath = `M ${startX} ${startY} A ${orbit.radius} ${orbit.radius} 0 0 0 ${endX} ${endY}`;
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={StyleSheet.absoluteFill}
    >
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <SvgLinearGradient
            id="spatialOrbitThread"
            x1={0}
            y1={0}
            x2={0}
            y2={height}
            gradientUnits="userSpaceOnUse"
          >
            <Stop offset="0" stopColor="#F4EBFF" stopOpacity={0.77} />
            <Stop offset="0.13" stopColor="#C5C6FF" stopOpacity={0.24} />
            <Stop offset="0.30" stopColor="#E9DCFF" stopOpacity={0.47} />
            <Stop offset="0.50" stopColor="#D0B8F4" stopOpacity={0.12} />
            <Stop offset="0.72" stopColor="#E5DFFF" stopOpacity={0.38} />
            <Stop offset="0.88" stopColor="#C9C6FF" stopOpacity={0.15} />
            <Stop offset="1" stopColor="#FAF5FF" stopOpacity={0.79} />
          </SvgLinearGradient>
          <RadialGradient id="spatialOrbitSpark">
            <Stop offset="0" stopColor="#F5E9FF" stopOpacity={0.85} />
            <Stop offset="0.22" stopColor="#D7C6FF" stopOpacity={0.36} />
            <Stop offset="0.58" stopColor="#B6A1FF" stopOpacity={0.1} />
            <Stop offset="1" stopColor="#B6A1FF" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Path
          d={orbitPath}
          fill="none"
          stroke="url(#spatialOrbitThread)"
          strokeWidth={3}
          strokeOpacity={0.12}
          strokeLinecap="round"
        />
        <Path
          d={orbitPath}
          fill="none"
          stroke="url(#spatialOrbitThread)"
          strokeWidth={0.75}
          strokeLinecap="round"
        />
        {[
          { cx: startX, cy: startY },
          { cx: endX, cy: endY },
        ].map(({ cx, cy }, index) => (
          <ViewOrbitSpark key={index} cx={cx} cy={cy} />
        ))}
      </Svg>
    </View>
  );
}

function ViewOrbitSpark({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <Circle cx={cx} cy={cy} r={8} fill="url(#spatialOrbitSpark)" />
      <Circle cx={cx} cy={cy} r={1.2} fill="#F6F0FF" opacity={0.85} />
    </>
  );
}

// A continuous inner reflection, measured from the real rounded edge.
// White alpha in the mask is the edge-distance falloff; the light field
// behind it varies along the perimeter. No blurred or stacked solid strokes.
const INNER_EDGE_PROFILE = [
  [0, 1],
  [0.1, 0.83],
  [0.23, 0.58],
  [0.4, 0.32],
  [0.6, 0.115],
  [0.8, 0.025],
  [1, 0],
] as const;

function SpatialInnerEdge({
  width,
  height,
  radius,
  index,
}: {
  width: number;
  height: number;
  radius: number;
  index: number;
}) {
  const r = Math.min(radius, width / 2, height / 2);
  const id = (name: string) => `spatialEdge-${index}-${name}`;
  const paint = (name: string) => `url(#${id(name)})`;
  const sides = [
    {
      name: "top",
      x: r,
      y: 0,
      width: width - 2 * r,
      height: r,
      x1: 0,
      y1: 0,
      x2: 0,
      y2: r,
    },
    {
      name: "right",
      x: width - r,
      y: r,
      width: r,
      height: height - 2 * r,
      x1: width,
      y1: 0,
      x2: width - r,
      y2: 0,
    },
    {
      name: "bottom",
      x: r,
      y: height - r,
      width: width - 2 * r,
      height: r,
      x1: 0,
      y1: height,
      x2: 0,
      y2: height - r,
    },
    {
      name: "left",
      x: 0,
      y: r,
      width: r,
      height: height - 2 * r,
      x1: 0,
      y1: 0,
      x2: r,
      y2: 0,
    },
  ];
  const corners = [
    {
      name: "tl",
      cx: r,
      cy: r,
      d: `M ${r} 0 A ${r} ${r} 0 0 0 0 ${r} L ${r} ${r} Z`,
    },
    {
      name: "tr",
      cx: width - r,
      cy: r,
      d: `M ${width - r} 0 A ${r} ${r} 0 0 1 ${width} ${r} L ${width - r} ${r} Z`,
    },
    {
      name: "br",
      cx: width - r,
      cy: height - r,
      d: `M ${width} ${height - r} A ${r} ${r} 0 0 1 ${width - r} ${height} L ${width - r} ${height - r} Z`,
    },
    {
      name: "bl",
      cx: r,
      cy: height - r,
      d: `M ${r} ${height} A ${r} ${r} 0 0 1 0 ${height - r} L ${r} ${height - r} Z`,
    },
  ];
  // Broad, overlapping reflections from the reference, not discrete spots.
  // The lower-left arc is intentionally violet and the lower-right pearl pink.
  const lights = [
    {
      name: "pearlTL",
      cx: r * 0.65,
      cy: r * 0.35,
      rx: width * 0.32,
      ry: height * 0.42,
      color: "#FFD9F0",
      strength: 0.43,
    },
    {
      name: "topSoft",
      cx: width * 0.66,
      cy: 0,
      rx: width * 0.43,
      ry: height * 0.3,
      color: "#F5C8DF",
      strength: 0.19,
    },
    {
      name: "leftSoft",
      cx: 0,
      cy: height * 0.46,
      rx: width * 0.19,
      ry: height * 0.36,
      color: "#D8B7EE",
      strength: 0.13,
    },
    {
      name: "violetBL",
      cx: r * 0.68,
      cy: height - r * 0.35,
      rx: width * 0.37,
      ry: height * 0.49,
      color: "#C49AF8",
      strength: 0.53,
    },
    {
      name: "bottomSoft",
      cx: width * 0.52,
      cy: height,
      rx: width * 0.41,
      ry: height * 0.31,
      color: "#AFA8F0",
      strength: 0.16,
    },
    {
      name: "pearlBR",
      cx: width - r * 0.63,
      cy: height - r * 0.36,
      rx: width * 0.34,
      ry: height * 0.45,
      color: "#FFD5E3",
      strength: 0.46,
    },
    {
      name: "rightSoft",
      cx: width,
      cy: height * 0.31,
      rx: width * 0.2,
      ry: height * 0.4,
      color: "#DDB8E4",
      strength: 0.12,
    },
  ];
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${width} ${height}`}
      style={StyleSheet.absoluteFill}
    >
      <Defs>
        {sides.map(({ name, x1, y1, x2, y2 }) => (
          <SvgLinearGradient
            key={name}
            id={id(name)}
            gradientUnits="userSpaceOnUse"
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
          >
            {INNER_EDGE_PROFILE.map(([offset, opacity]) => (
              <Stop
                key={offset}
                offset={offset}
                stopColor="#FFFFFF"
                stopOpacity={opacity}
              />
            ))}
          </SvgLinearGradient>
        ))}
        {corners.map(({ name, cx, cy }) => (
          <RadialGradient
            key={name}
            id={id(name)}
            gradientUnits="userSpaceOnUse"
            cx={cx}
            cy={cy}
            rx={r}
            ry={r}
          >
            {[...INNER_EDGE_PROFILE].reverse().map(([offset, opacity]) => (
              <Stop
                key={offset}
                offset={1 - offset}
                stopColor="#FFFFFF"
                stopOpacity={opacity}
              />
            ))}
          </RadialGradient>
        ))}
        <Mask
          id={id("distance")}
          x={0}
          y={0}
          width={width}
          height={height}
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
        >
          {sides.map(({ name, x, y, width: w, height: h }) => (
            <Rect
              key={name}
              x={x}
              y={y}
              width={w}
              height={h}
              fill={paint(name)}
            />
          ))}
          {corners.map(({ name, d }) => (
            <Path key={name} d={d} fill={paint(name)} />
          ))}
        </Mask>
        {lights.map(({ name, cx, cy, rx, ry, color, strength }) => (
          <RadialGradient
            key={name}
            id={id(name)}
            gradientUnits="userSpaceOnUse"
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
          >
            <Stop offset={0} stopColor={color} stopOpacity={strength} />
            <Stop
              offset={0.28}
              stopColor={color}
              stopOpacity={strength * 0.73}
            />
            <Stop
              offset={0.56}
              stopColor={color}
              stopOpacity={strength * 0.31}
            />
            <Stop
              offset={0.81}
              stopColor={color}
              stopOpacity={strength * 0.065}
            />
            <Stop offset={1} stopColor={color} stopOpacity={0} />
          </RadialGradient>
        ))}
      </Defs>
      <G mask={paint("distance")}>
        <Rect width={width} height={height} fill="#C5ADEB" opacity={0.075} />
        {lights.map(({ name }) => (
          <Rect key={name} width={width} height={height} fill={paint(name)} />
        ))}
      </G>
    </Svg>
  );
}

// A static alpha mask softens the actual silhouette, not just the photo.
// Its straight edges and corner arcs share the same inward falloff.
function SpatialPeripheralMask({
  width,
  height,
  radius,
  index,
}: {
  width: number;
  height: number;
  radius: number;
  index: number;
}) {
  const r = Math.min(radius, width / 2, height / 2);
  const feather = Math.min(7.5, r * 0.42);
  const edge = (name: string) => `peripheral-${index}-${name}`;
  const paint = (name: string) => `url(#${edge(name)})`;
  const sides = [
    {
      name: "top",
      x: r,
      y: 0,
      w: width - 2 * r,
      h: r,
      x1: 0,
      y1: 0,
      x2: 0,
      y2: r,
    },
    {
      name: "right",
      x: width - r,
      y: r,
      w: r,
      h: height - 2 * r,
      x1: width,
      y1: 0,
      x2: width - r,
      y2: 0,
    },
    {
      name: "bottom",
      x: r,
      y: height - r,
      w: width - 2 * r,
      h: r,
      x1: 0,
      y1: height,
      x2: 0,
      y2: height - r,
    },
    {
      name: "left",
      x: 0,
      y: r,
      w: r,
      h: height - 2 * r,
      x1: 0,
      y1: 0,
      x2: r,
      y2: 0,
    },
  ];
  const corners = [
    {
      name: "tl",
      cx: r,
      cy: r,
      d: `M ${r} 0 A ${r} ${r} 0 0 0 0 ${r} L ${r} ${r} Z`,
    },
    {
      name: "tr",
      cx: width - r,
      cy: r,
      d: `M ${width - r} 0 A ${r} ${r} 0 0 1 ${width} ${r} L ${width - r} ${r} Z`,
    },
    {
      name: "br",
      cx: width - r,
      cy: height - r,
      d: `M ${width} ${height - r} A ${r} ${r} 0 0 1 ${width - r} ${height} L ${width - r} ${height - r} Z`,
    },
    {
      name: "bl",
      cx: r,
      cy: height - r,
      d: `M ${r} ${height} A ${r} ${r} 0 0 1 0 ${height - r} L ${r} ${height - r} Z`,
    },
  ];
  const profile = [
    [0, 0],
    [0.2, 0.1],
    [0.44, 0.41],
    [0.72, 0.82],
    [1, 1],
  ] as const;
  const fraction = feather / r;
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Defs>
        {sides.map(({ name, x1, y1, x2, y2 }) => (
          <SvgLinearGradient
            key={name}
            id={edge(name)}
            gradientUnits="userSpaceOnUse"
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
          >
            {[
              ...profile.map(([offset, opacity]) => (
                <Stop
                  key={offset}
                  offset={offset * fraction}
                  stopColor="#FFFFFF"
                  stopOpacity={opacity}
                />
              )),
              <Stop key="end" offset={1} stopColor="#FFFFFF" />,
            ]}
          </SvgLinearGradient>
        ))}
        {corners.map(({ name, cx, cy }) => (
          <RadialGradient
            key={name}
            id={edge(name)}
            gradientUnits="userSpaceOnUse"
            cx={cx}
            cy={cy}
            rx={r}
            ry={r}
          >
            {[
              <Stop key="start" offset={0} stopColor="#FFFFFF" />,
              ...[...profile]
                .reverse()
                .map(([offset, opacity]) => (
                  <Stop
                    key={offset}
                    offset={1 - offset * fraction}
                    stopColor="#FFFFFF"
                    stopOpacity={opacity}
                  />
                )),
            ]}
          </RadialGradient>
        ))}
      </Defs>
      <Rect
        x={r}
        y={r}
        width={width - 2 * r}
        height={height - 2 * r}
        fill="#FFFFFF"
      />
      {sides.map(({ name, x, y, w, h }) => (
        <Rect key={name} x={x} y={y} width={w} height={h} fill={paint(name)} />
      ))}
      {corners.map(({ name, d }) => (
        <Path key={name} d={d} fill={paint(name)} />
      ))}
    </Svg>
  );
}

function SpatialCard({
  scene,
  index,
  position,
  selected,
  cardWidth,
  cardHeight,
  stageWidth,
  stageHeight,
  compact,
  reduceMotion,
  onPress,
}: {
  scene: SceneOption;
  index: number;
  position: SharedValue<number>;
  selected: boolean;
  cardWidth: number;
  cardHeight: number;
  stageWidth: number;
  stageHeight: number;
  compact: boolean;
  reduceMotion: boolean;
  onPress: () => void;
}) {
  const { t, i18n } = useTranslation("onboarding");
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  const copy = t(`scenes.${scene.key}`, { returnObjects: true });
  const Icon = SCENE_ICONS[scene.key];
  const radius = Math.max(16, Math.min(28, cardWidth * 0.092));
  const glowPaddingX = cardWidth * 0.13;
  const glowPaddingY = cardHeight * 0.27;
  const glowWidth = cardWidth + glowPaddingX * 2;
  const glowHeight = cardHeight + glowPaddingY * 2;
  // The highlights are attached to the card, in its own local coordinates.
  const cornerX = radius * 0.36;
  const cornerY = radius * 0.25;
  const rimWidth = 0.5;
  const rimInset = 0.48;
  const orbit = getSpatialOrbitGeometry(stageWidth, stageHeight);
  const animatedStyle = useAnimatedStyle(() => {
    const d = ((((index - position.value + 1.5) % 4) + 4) % 4) - 1.5;
    const distance = Math.abs(d);
    const angle = spatialOrbitAngle(d, orbit.angleUnit);
    const point = spatialOrbitPoint(orbit.radius, angle);
    // The centers follow a translated copy of the exact luminous circle.
    // The constant optical correction keeps the active card at its existing position.
    const opticalCenterOffset = cardWidth * 0.07;
    const scale = interpolate(distance, [0, 1, 2, 2.5], [1, 0.88, 0.78, 0.6]);
    const verticalScale = interpolate(
      distance,
      [0, 1, 2, 2.5],
      [1, 0.58, 0.58, 0.54],
    );
    const opacity = interpolate(
      d,
      [-1.5, -1, 0, 1, 2, 2.5],
      [0, 0.78, 1, 0.78, 0.4, 0],
    );
    // Follow the circle tangent, but only partially rotate the face for readability.
    const arcFraction = angle / orbit.endAngle;
    const pitch = -5 + 21 * arcFraction;
    const yaw = 23 - 13 * Math.min(1, Math.abs(arcFraction) * 1.7);
    const roll = 3 - 19 * arcFraction;
    return {
      opacity,
      zIndex: Math.round(100 - distance * 30),
      transform: [
        { translateX: reduceMotion ? 0 : point.x + opticalCenterOffset },
        { translateY: point.y },
        { perspective: Math.max(240, cardWidth * 1.28) },
        { rotateY: `${reduceMotion ? 0 : yaw}deg` },
        { rotateX: `${reduceMotion ? 0 : pitch}deg` },
        { rotateZ: `${reduceMotion ? 0 : roll}deg` },
        { scale },
        { scaleY: verticalScale },
      ],
    };
  });
  const activeStyle = useAnimatedStyle(() => {
    const d = ((((index - position.value + 1.5) % 4) + 4) % 4) - 1.5;
    return { opacity: Math.max(0, 1 - Math.abs(d)) };
  });
  const shortCard = cardHeight < 150;
  const detailStyle = useAnimatedStyle(() => {
    const d = ((((index - position.value + 1.5) % 4) + 4) % 4) - 1.5;
    return {
      opacity: interpolate(Math.abs(d), [0, 0.18, 0.65, 2.5], [1, 1, 0, 0]),
    };
  });
  const simpleTitleStyle = useAnimatedStyle(() => {
    const d = ((((index - position.value + 1.5) % 4) + 4) % 4) - 1.5;
    const distance = Math.abs(d);
    const verticalScale = interpolate(
      distance,
      [0, 1, 2, 2.5],
      [1, 0.58, 0.58, 0.54],
    );
    return {
      opacity: interpolate(
        distance,
        [0, 0.18, 0.65, 1, 2, 2.5],
        [0, 0, 0.94, 0.88, 0.78, 0.76],
      ),
      transform: [{ scaleY: 1 / verticalScale }],
    };
  });
  const peripheralStyle = useAnimatedStyle(() => {
    const d = ((((index - position.value + 1.5) % 4) + 4) % 4) - 1.5;
    return {
      opacity: interpolate(
        Math.abs(d),
        [0, 0.12, 0.65, 1, 2.5],
        [0, 0, 0.72, 1, 1],
      ),
    };
  });
  const sharpSurfaceStyle = useAnimatedStyle(() => {
    const d = ((((index - position.value + 1.5) % 4) + 4) % 4) - 1.5;
    return {
      opacity:
        1 -
        interpolate(Math.abs(d), [0, 0.12, 0.65, 1, 2.5], [0, 0, 0.72, 1, 1]),
    };
  });
  const peripheralMask = useMemo(
    () => (
      <View style={{ width: cardWidth, height: cardHeight }}>
        <SpatialPeripheralMask
          width={cardWidth}
          height={cardHeight}
          radius={radius}
          index={index}
        />
      </View>
    ),
    [cardWidth, cardHeight, radius, index],
  );
  return (
    <Animated.View
      style={[
        styles.spatialCard,
        {
          width: cardWidth,
          height: cardHeight,
          left: (stageWidth - cardWidth) / 2,
          top: orbit.centerY - cardHeight / 2,
        },
        animatedStyle,
      ]}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          styles.spatialCardGlow,
          {
            left: -glowPaddingX,
            top: -glowPaddingY,
            width: glowWidth,
            height: glowHeight,
          },
          activeStyle,
        ]}
      >
        <Image
          source={SPATIAL_GLOW_SOURCE}
          style={[StyleSheet.absoluteFill, { opacity: 0.28 }]}
          contentFit="fill"
          cachePolicy="memory"
          transition={0}
          accessible={false}
        />
        {/* A soft, localized bloom rather than another uniform outline. */}
        <Svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${glowWidth} ${glowHeight}`}
          style={StyleSheet.absoluteFill}
        >
          <Defs>
            <RadialGradient
              id={`outerFlash${index}`}
              cx="50%"
              cy="50%"
              rx="50%"
              ry="50%"
            >
              <Stop offset="0" stopColor="#F8B5EA" stopOpacity={0.37} />
              <Stop offset="0.22" stopColor="#E4A4E8" stopOpacity={0.24} />
              <Stop offset="0.48" stopColor="#C18AF1" stopOpacity={0.105} />
              <Stop offset="0.76" stopColor="#AA80E8" stopOpacity={0.026} />
              <Stop offset="1" stopColor="#AA80E8" stopOpacity={0} />
            </RadialGradient>
            <RadialGradient
              id={`outerReflection${index}`}
              cx="50%"
              cy="50%"
              rx="50%"
              ry="50%"
            >
              <Stop offset="0" stopColor="#F2B1CC" stopOpacity={0.16} />
              <Stop offset="0.35" stopColor="#D994BF" stopOpacity={0.085} />
              <Stop offset="0.70" stopColor="#C48CBC" stopOpacity={0.022} />
              <Stop offset="1" stopColor="#C48CBC" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Ellipse
            cx={glowPaddingX + cornerX}
            cy={glowPaddingY + cornerY}
            rx={glowPaddingX + cornerX - 1}
            ry={glowPaddingY * 0.87 + cornerY}
            fill={`url(#outerFlash${index})`}
          />
          <Ellipse
            cx={glowPaddingX + cardWidth - cornerX}
            cy={glowPaddingY + cardHeight - cornerY}
            rx={glowPaddingX + cornerX - 1}
            ry={glowPaddingY * 0.78 + cornerY}
            fill={`url(#outerReflection${index})`}
          />
        </Svg>
      </Animated.View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          selected
            ? `${t("flow.startSceneLabel", { scene: copy.title })}. ${copy.subtitle}`
            : t("flow.chooseSceneLabel", { scene: copy.title })
        }
        accessibilityHint={selected ? t("flow.tapToStart") : undefined}
        accessibilityState={{ selected }}
        onPress={onPress}
        style={[styles.spatialCardSurface, { borderRadius: radius }]}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            styles.spatialSharpSurface,
            sharpSurfaceStyle,
          ]}
        >
          <Image
            source={scene.image}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="right center"
            cachePolicy="memory-disk"
          />
          <LinearGradient
            colors={[
              "rgba(17,11,30,0.08)",
              "transparent",
              "rgba(20,13,39,0.28)",
            ]}
            locations={[0, 0.45, 1]}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, peripheralStyle]}
        >
          {Platform.OS === "web" ? (
            <View style={StyleSheet.absoluteFill}>
              <Image
                source={scene.image}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                contentPosition="right center"
                cachePolicy="memory-disk"
                blurRadius={2.5}
              />
              <View
                style={[
                  StyleSheet.absoluteFill,
                  { backgroundColor: "rgba(17,11,30,0.42)" },
                ]}
              />
            </View>
          ) : (
            <PeripheralMaskedView
              style={StyleSheet.absoluteFill}
              maskElement={peripheralMask}
              androidRenderingMode="hardware"
            >
              <Image
                source={scene.image}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                contentPosition="right center"
                cachePolicy="memory-disk"
                blurRadius={5}
              />
              <LinearGradient
                colors={[
                  "rgba(17,11,30,0.14)",
                  "rgba(18,16,35,0.10)",
                  "rgba(20,13,39,0.33)",
                ]}
                locations={[0, 0.45, 1]}
                style={StyleSheet.absoluteFill}
              />
            </PeripheralMaskedView>
          )}
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, activeStyle]}
        >
          <SpatialInnerEdge
            width={cardWidth}
            height={cardHeight}
            radius={radius}
            index={index}
          />
          <Svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${cardWidth} ${cardHeight}`}
          >
            <Defs>
              <SvgLinearGradient
                id={`rim${index}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="72%"
              >
                <Stop offset="0" stopColor="#FFDDF2" stopOpacity={0.76} />
                <Stop offset="0.16" stopColor="#C6A7ED" stopOpacity={0.64} />
                <Stop offset="0.34" stopColor="#B49BD9" stopOpacity={0.48} />
                <Stop offset="0.55" stopColor="#BFA6E5" stopOpacity={0.66} />
                <Stop offset="0.72" stopColor="#B498CA" stopOpacity={0.42} />
                <Stop offset="0.90" stopColor="#E8B4D3" stopOpacity={0.73} />
                <Stop offset="1" stopColor="#F3C4DC" stopOpacity={0.8} />
              </SvgLinearGradient>
              {/* Gaussian-like falloff: the corner reflects light into the photo. */}
              <RadialGradient
                id={`innerFlash${index}`}
                gradientUnits="userSpaceOnUse"
                cx={cornerX}
                cy={cornerY}
                rx={cardWidth * 0.25}
                ry={cardHeight * 0.4}
              >
                <Stop offset="0" stopColor="#F4B5E4" stopOpacity={0.19} />
                <Stop offset="0.20" stopColor="#E6AFE9" stopOpacity={0.12} />
                <Stop offset="0.48" stopColor="#BF93E8" stopOpacity={0.065} />
                <Stop offset="0.76" stopColor="#A987DA" stopOpacity={0.016} />
                <Stop offset="1" stopColor="#A987DA" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient
                id={`innerViolet${index}`}
                gradientUnits="userSpaceOnUse"
                cx={radius * 0.28}
                cy={cardHeight - radius * 0.28}
                rx={cardWidth * 0.2}
                ry={cardHeight * 0.32}
              >
                <Stop offset="0" stopColor="#C697F9" stopOpacity={0.12} />
                <Stop offset="0.40" stopColor="#A985E6" stopOpacity={0.065} />
                <Stop offset="0.75" stopColor="#A985E6" stopOpacity={0.014} />
                <Stop offset="1" stopColor="#A985E6" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient
                id={`innerRose${index}`}
                gradientUnits="userSpaceOnUse"
                cx={cardWidth - cornerX}
                cy={cardHeight - cornerY}
                rx={cardWidth * 0.22}
                ry={cardHeight * 0.34}
              >
                <Stop offset="0" stopColor="#F6C0D4" stopOpacity={0.13} />
                <Stop offset="0.36" stopColor="#E7A8C9" stopOpacity={0.074} />
                <Stop offset="0.75" stopColor="#C998C0" stopOpacity={0.014} />
                <Stop offset="1" stopColor="#C998C0" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient
                id={`rimFlash${index}`}
                gradientUnits="userSpaceOnUse"
                cx={cornerX}
                cy={cornerY}
                rx={cardWidth * 0.2}
                ry={cardHeight * 0.32}
              >
                <Stop offset="0" stopColor="#FFF1FA" stopOpacity={0.99} />
                <Stop offset="0.23" stopColor="#F9D8F4" stopOpacity={0.83} />
                <Stop offset="0.52" stopColor="#E6B8FA" stopOpacity={0.34} />
                <Stop offset="0.82" stopColor="#D7B3F5" stopOpacity={0.06} />
                <Stop offset="1" stopColor="#D7B3F5" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient
                id={`rimRose${index}`}
                gradientUnits="userSpaceOnUse"
                cx={cardWidth - cornerX}
                cy={cardHeight - cornerY}
                rx={cardWidth * 0.19}
                ry={cardHeight * 0.3}
              >
                <Stop offset="0" stopColor="#FFE3EB" stopOpacity={0.78} />
                <Stop offset="0.38" stopColor="#F0B9D7" stopOpacity={0.4} />
                <Stop offset="0.76" stopColor="#E1A4CE" stopOpacity={0.07} />
                <Stop offset="1" stopColor="#E1A4CE" stopOpacity={0} />
              </RadialGradient>
            </Defs>
            {[
              `innerFlash${index}`,
              `innerViolet${index}`,
              `innerRose${index}`,
            ].map((id) => (
              <Rect
                key={id}
                x={0}
                y={0}
                width={cardWidth}
                height={cardHeight}
                rx={radius}
                fill={`url(#${id})`}
              />
            ))}
            {/* The thin base stays geometrically clean. Only local light
                changes its apparent thickness, with no stacked solid rims. */}
            <Rect
              x={rimInset}
              y={rimInset}
              width={cardWidth - rimInset * 2}
              height={cardHeight - rimInset * 2}
              rx={radius - rimInset}
              fill="none"
              stroke={`url(#rim${index})`}
              strokeWidth={rimWidth}
            />
            <Rect
              x={rimInset}
              y={rimInset}
              width={cardWidth - rimInset * 2}
              height={cardHeight - rimInset * 2}
              rx={radius - rimInset}
              fill="none"
              stroke={`url(#rimFlash${index})`}
              strokeWidth={0.92}
            />
            <Rect
              x={rimInset}
              y={rimInset}
              width={cardWidth - rimInset * 2}
              height={cardHeight - rimInset * 2}
              rx={radius - rimInset}
              fill="none"
              stroke={`url(#rimRose${index})`}
              strokeWidth={0.78}
            />
          </Svg>
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.spatialCardCopy,
            styles.spatialSimpleTitle,
            { paddingHorizontal: compact ? 16 : 24 },
            simpleTitleStyle,
          ]}
        >
          <View
            style={[styles.spatialIcon, compact && styles.spatialIconCompact]}
          >
            <Icon size={compact ? 20 : 24} color={WHITE} strokeWidth={1.7} />
          </View>
          <AppText
            script={uiScript}
            variant={compact ? "spatialCardTitleCompact" : "spatialCardTitle"}
            maxFontSizeMultiplier={1.4}
            style={styles.spatialCardTitle}
          >
            {copy.title}
          </AppText>
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.spatialCardDetails,
            shortCard && styles.spatialCardDetailsCompact,
            { paddingHorizontal: compact || shortCard ? 16 : 24 },
            detailStyle,
          ]}
        >
          <View style={styles.spatialCardCopy}>
            <View
              style={[
                styles.spatialIcon,
                shortCard && styles.spatialDetailIconCompact,
              ]}
            >
              <Icon
                size={shortCard ? 17 : 24}
                color={WHITE}
                strokeWidth={1.7}
              />
            </View>
            <AppText
              script={uiScript}
              variant={
                compact || shortCard
                  ? "spatialCardTitleCompact"
                  : "spatialCardTitle"
              }
              lineContract="singleLine"
              maxFontSizeMultiplier={1.15}
              style={styles.spatialCardTitle}
            >
              {copy.title}
            </AppText>
          </View>
          <AppText
            script={uiScript}
            variant={shortCard ? "caption" : "bodySecondary"}
            lineContract="twoLines"
            maxFontSizeMultiplier={1.1}
            style={styles.spatialCardDescription}
          >
            {copy.subtitle}
          </AppText>
          <AppText
            script={uiScript}
            variant="label"
            lineContract="singleLine"
            maxFontSizeMultiplier={1.1}
            style={styles.spatialCardHint}
          >
            {t("flow.tapToStart")}
          </AppText>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

function SpatialCarousel({
  selectedScene,
  onSelect,
  position,
  width,
  height,
  reduceMotion,
  onTouchActiveChange,
  onStart,
}: {
  selectedScene: SceneKey;
  onSelect: (scene: SceneKey) => void;
  position: SharedValue<number>;
  width: number;
  height: number;
  reduceMotion: boolean;
  onTouchActiveChange: (active: boolean) => void;
  onStart: () => void;
}) {
  const step = Math.max(44, height * 0.28);
  // Modest enlargement of the original carousel, using the centered content frame.
  // Keep the original aspect ratio and a height limit for compact screens.
  const cardWidth = Math.min(width * 0.9, height * 0.88, 470);
  // Reserve enough room for both neighbouring cards and the final orbital card.
  // The added stage space keeps the foreground card generous on tall phones.
  const cardHeight = Math.min(cardWidth * 0.72, height * 0.35);
  const dragging = useSharedValue(false);
  const gestureConfig = useRef({ step, reduceMotion });
  gestureConfig.current = { step, reduceMotion };
  // Keep the starting position and distance for the entire finger contact.
  const drag = useRef<{
    start: number;
    originDy: number;
    step: number;
    latest: number;
  } | null>(null);

  const notifyIndex = useCallback(
    (index: number) => {
      onSelect(SPATIAL_ORDER[wrapIndex(index)].key);
    },
    [onSelect],
  );

  // Card transforms follow position on the UI thread, but React selection and
  // haptics must not rerender the screen at each card crossed during a drag.
  useAnimatedReaction(
    () => (dragging.value ? null : Math.round(position.value)),
    (current, previous) => {
      if (current !== null && current !== previous)
        runOnJS(notifyIndex)(current);
    },
    [notifyIndex],
  );

  const settle = useCallback(
    (target: number) => {
      cancelAnimation(position);
      position.value = gestureConfig.current.reduceMotion
        ? target
        : withTiming(target, {
            duration: 230,
            easing: Easing.out(Easing.cubic),
          });
    },
    [position],
  );

  const selectCard = (index: number) => {
    if (drag.current !== null) return;
    const current = position.value;
    const target = index + 4 * Math.round((current - index) / 4);
    // Tapping the centered card opens its existing mode-selection flow.
    // Tapping another card still only selects it.
    if (
      Math.abs(current - target) < 0.08 &&
      SPATIAL_ORDER[index].key === selectedScene
    ) {
      onStart();
      return;
    }
    settle(target);
  };

  // PanResponder owns mutable gestureState. Recreating it on a React render
  // loses accumulated dy while the same finger is still down. Keep exactly
  // one responder across selection, layout and accessibility state changes.
  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_, gesture) =>
          Math.abs(gesture.dy) > 5 &&
          Math.abs(gesture.dy) > Math.abs(gesture.dx) * 1.15,
        onPanResponderGrant: (_, gesture) => {
          dragging.value = true;
          cancelAnimation(position);
          const start = position.value;
          drag.current = {
            start,
            originDy: gesture.dy,
            step: gestureConfig.current.step,
            latest: start,
          };
          onTouchActiveChange(true);
        },
        onPanResponderMove: (_, gesture) => {
          const session = drag.current;
          if (session === null) return;
          session.latest =
            session.start - (gesture.dy - session.originDy) / session.step;
          position.value = session.latest;
        },
        onPanResponderRelease: (_, gesture) => {
          const session = drag.current;
          drag.current = null;
          if (session === null) {
            dragging.value = false;
            onTouchActiveChange(false);
            return;
          }
          // The last delivered move is authoritative, even if release dy was reset.
          const current = session.latest;
          position.value = current;
          dragging.value = false;
          onTouchActiveChange(false);
          if (gestureConfig.current.reduceMotion) {
            settle(Math.round(current));
            return;
          }
          const velocity = Math.max(
            -18,
            Math.min(18, (-gesture.vy * 1000) / session.step),
          );
          if (Math.abs(velocity) < 0.35) {
            settle(Math.round(current));
            return;
          }
          position.value = withDecay(
            { velocity, deceleration: 0.995 },
            (finished) => {
              if (finished && !dragging.value) {
                position.value = withTiming(Math.round(position.value), {
                  duration: 220,
                  easing: Easing.out(Easing.cubic),
                });
              }
            },
          );
        },
        onPanResponderTerminate: () => {
          const session = drag.current;
          drag.current = null;
          dragging.value = false;
          onTouchActiveChange(false);
          if (session !== null) settle(Math.round(session.latest));
        },
        onPanResponderTerminationRequest: () => false,
        onShouldBlockNativeResponder: () => true,
      }),
    [position, dragging, settle, onTouchActiveChange],
  );

  useEffect(
    () => () => {
      cancelAnimation(position);
      dragging.value = false;
    },
    [position, dragging],
  );

  return (
    <View
      style={[styles.spatialStage, { width, height }]}
      {...pan.panHandlers}
      onTouchStart={() => onTouchActiveChange(true)}
      onTouchEnd={(event) => {
        if (drag.current === null && event.nativeEvent.touches.length === 0)
          onTouchActiveChange(false);
      }}
      onTouchCancel={() => {
        if (drag.current === null) onTouchActiveChange(false);
      }}
    >
      {SPATIAL_ORDER.map((scene, index) => (
        <SpatialCard
          key={scene.key}
          scene={scene}
          index={index}
          position={position}
          selected={scene.key === selectedScene}
          cardWidth={cardWidth}
          cardHeight={cardHeight}
          stageWidth={width}
          stageHeight={height}
          compact={cardWidth < 235}
          reduceMotion={reduceMotion}
          onPress={() => selectCard(index)}
        />
      ))}
    </View>
  );
}

// Structural responsive layout based on the safe viewport, not device names.
// Narrow windows retain vertical reading order; larger text enables scrolling.
function getOnboardingLayout(
  availableWidth: number,
  viewportHeight: number,
  fontScale: number,
  headerHeight: number,
  footerHeight: number,
  introHeight = 0,
) {
  const landscape = availableWidth > viewportHeight;
  const tabletPortrait = !landscape && availableWidth >= 600;
  const largeText = fontScale > 1.25;
  const split = landscape && availableWidth >= 440;
  const compact = availableWidth < 360 || viewportHeight < 660 || largeText;
  const horizontalPadding = split
    ? availableWidth >= 1000
      ? 40
      : availableWidth < 600
        ? 12
        : 24
    : availableWidth < 360
      ? 24
      : 32;
  const contentWidth = Math.min(
    split ? 1160 : tabletPortrait ? 680 : 560,
    Math.max(1, availableWidth - horizontalPadding * 2),
  );
  const topPadding = split ? (viewportHeight < 440 ? 8 : 20) : compact ? 4 : 8;
  const bottomPadding = split
    ? viewportHeight < 440
      ? 8
      : 20
    : compact
      ? 12
      : 16;
  const gap = split
    ? contentWidth >= 900
      ? 40
      : contentWidth < 560
        ? 12
        : 20
    : 0;
  const introWidth = split
    ? Math.min(
        440,
        Math.max(contentWidth < 560 ? 180 : 240, (contentWidth - gap) * 0.4),
      )
    : contentWidth;
  const rightWidth = split ? contentWidth - gap - introWidth : contentWidth;
  const headerEstimate = headerHeight || 48;
  const footerEstimate = footerHeight || 52;
  const introEstimate = introHeight || (compact ? 34 : 42);
  // The shared header stays above both steps, including in landscape.
  // Reserve the 8dp page gap, 24dp carousel padding and two portrait body gaps.
  const availableStage =
    viewportHeight -
    topPadding -
    bottomPadding -
    headerEstimate -
    32 -
    (split ? 0 : introEstimate + footerEstimate + 16);
  const minimumStage = split ? 240 + Math.max(0, fontScale - 1.25) * 100 : 260;
  const stageHeight = Math.max(
    minimumStage,
    Math.min(split || tabletPortrait ? 680 : 560, availableStage),
  );
  // Cap the width on panoramic windows to keep the circular orbit and its
  // cards proportional to the available height. On phones keep the old width.
  const stageWidth = split
    ? Math.min(rightWidth, Math.max(260, stageHeight * 1.38), 680)
    : contentWidth;
  return {
    split,
    tabletPortrait,
    largeText,
    compact,
    contentWidth,
    topPadding,
    bottomPadding,
    introWidth,
    rightWidth,
    gap,
    stageWidth,
    stageHeight,
    availableStage,
  };
}

// Equal-size cards on ordinary screens, with intrinsic growth for large text.
function getPathChoiceLayout(
  contentWidth: number,
  bodyHeight: number,
  fontScale: number,
  titleHeight: number,
  split: boolean,
) {
  const horizontal = split && contentWidth >= 392;
  const gap = bodyHeight < 360 ? 10 : 14;
  const titleEstimate = titleHeight || (contentWidth < 350 ? 64 : 44);
  const cardsHeight = Math.max(0, bodyHeight - titleEstimate - gap);
  const minimum = 116 + Math.max(0, fontScale - 1.25) * 56;
  const cardHeight = Math.max(
    minimum,
    Math.min(
      horizontal ? 230 : 190,
      horizontal ? cardsHeight : (cardsHeight - gap) / 2,
    ),
  );
  const requiredHeight =
    titleEstimate + gap + (horizontal ? cardHeight : 2 * cardHeight + gap);
  return { horizontal, gap, cardHeight, requiredHeight };
}

type OnboardingStep = "choice" | "immersions";

export default function OnboardingScreen() {
  const { t, i18n } = useTranslation("onboarding");
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  const { width, height, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<OnboardingStep>("choice");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionLocked = useRef(false);
  const pendingFadeIn = useRef(false);
  const stepOpacity = useSharedValue(1);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [introHeight, setIntroHeight] = useState(0);
  const [choiceTitleHeight, setChoiceTitleHeight] = useState(0);
  const [selectedScene, setSelectedScene] = useState<SceneKey>("cafe");
  const spatialPosition = useSharedValue(1);
  const selectedSceneRef = useRef<SceneKey>("cafe");
  const [reduceMotion, setReduceMotion] = useState(false);
  const [carouselTouchActive, setCarouselTouchActive] = useState(false);
  const [footerHeight, setFooterHeight] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const [safeViewport, setSafeViewport] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const leaving = useRef(false);

  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (mounted) setReduceMotion(enabled);
      })
      .catch(() => {});
    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduceMotion,
    );
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  // The ScrollView already sits inside the SafeAreaView. Its native layout
  // is the actual usable surface, with no second subtraction of Android insets.
  const availableWidth =
    safeViewport?.width ?? Math.max(0, width - insets.left - insets.right);
  const viewportHeight =
    safeViewport?.height ?? Math.max(0, height - insets.top - insets.bottom);
  const layout = getOnboardingLayout(
    availableWidth,
    viewportHeight,
    fontScale,
    headerHeight,
    footerHeight,
    introHeight,
  );
  const {
    split,
    tabletPortrait,
    largeText,
    compact,
    contentWidth,
    topPadding,
    bottomPadding,
    introWidth,
    rightWidth,
    gap,
    stageWidth,
    stageHeight,
    availableStage,
  } = layout;
  const bodyHeight = Math.max(
    0,
    viewportHeight - topPadding - bottomPadding - (headerHeight || 48) - 8,
  );
  const choiceLayout = getPathChoiceLayout(
    contentWidth,
    bodyHeight,
    fontScale,
    choiceTitleHeight,
    split,
  );
  // Only short viewports or accessibility/translation overflow need scrolling.
  const needsScroll =
    (step === "immersions"
      ? availableStage < stageHeight
      : choiceLayout.requiredHeight > bodyHeight) ||
    largeText ||
    contentHeight > viewportHeight + 1;

  const stepFadeStyle = useAnimatedStyle(() => ({
    opacity: stepOpacity.value,
  }));
  const finishTransition = useCallback(() => {
    transitionLocked.current = false;
    setIsTransitioning(false);
  }, []);

  const swapStep = useCallback(
    (next: OnboardingStep) => {
      setCarouselTouchActive(false);
      if (next === "immersions") {
        cancelAnimation(spatialPosition);
        const target = Math.round(spatialPosition.value);
        spatialPosition.value = target;
        const scene = SPATIAL_ORDER[wrapIndex(target)].key;
        selectedSceneRef.current = scene;
        setSelectedScene(scene);
      }
      pendingFadeIn.current = transitionLocked.current;
      setStep(next);
    },
    [spatialPosition],
  );

  const changeStep = useCallback(
    (next: OnboardingStep) => {
      if (next === step || transitionLocked.current || leaving.current) return;
      void lightTap();
      if (reduceMotion) {
        stepOpacity.value = 1;
        swapStep(next);
        return;
      }
      transitionLocked.current = true;
      setIsTransitioning(true);
      stepOpacity.value = withTiming(
        0,
        { duration: 150, easing: Easing.inOut(Easing.cubic) },
        (finished) => {
          if (finished) runOnJS(swapStep)(next);
        },
      );
    },
    [step, reduceMotion, stepOpacity, swapStep],
  );

  // Fade in only after React has mounted the next step. The header and
  // background are outside this animated surface and never disappear.
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    if (pendingFadeIn.current) {
      pendingFadeIn.current = false;
      stepOpacity.value = withTiming(
        1,
        { duration: reduceMotion ? 0 : 210, easing: Easing.out(Easing.cubic) },
        (finished) => {
          if (finished) runOnJS(finishTransition)();
        },
      );
    }
  }, [step, stepOpacity, finishTransition, reduceMotion]);
  useEffect(() => () => cancelAnimation(stepOpacity), [stepOpacity]);

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          if (transitionLocked.current || leaving.current) return true;
          if (step === "immersions") {
            changeStep("choice");
            return true;
          }
          return false;
        },
      );
      return () => subscription.remove();
    }, [step, changeStep]),
  );

  const goBack = () => {
    if (transitionLocked.current || leaving.current) return;
    if (step === "immersions") changeStep("choice");
    else router.replace({ pathname: "/", params: { returnToWelcome: "1" } });
  };

  const selectScene = useCallback((scene: SceneKey) => {
    if (scene !== selectedSceneRef.current) {
      selectedSceneRef.current = scene;
      setSelectedScene(scene);
      void lightTap();
    }
  }, []);

  const openHub = async () => {
    if (leaving.current) return;
    leaving.current = true;
    try {
      await lightTap();
      await AsyncStorage.setItem(ONBOARDING_KEY, "true");
      router.replace("/(tabs)" as any);
    } finally {
      leaving.current = false;
    }
  };

  const openImmersion = async () => {
    if (leaving.current) return;
    leaving.current = true;
    cancelAnimation(spatialPosition);
    const target = Math.round(spatialPosition.value);
    spatialPosition.value = target;
    const scene = SPATIAL_ORDER[wrapIndex(target)].key;
    selectedSceneRef.current = scene;
    setSelectedScene(scene);
    try {
      await lightTap();
      await AsyncStorage.setItem(ONBOARDING_KEY, "true");
      // Keep onboarding in the stack so Back returns to the selected card.
      router.push({
        pathname: ROUTES[scene].guided,
        params: { mode: "guided" },
      } as any);
    } finally {
      leaving.current = false;
    }
  };

  const returnAction = (
    <View
      style={[
        styles.spatialFooter,
        (split || tabletPortrait) && styles.spatialFooterWide,
      ]}
      onLayout={(event) => setFooterHeight(event.nativeEvent.layout.height)}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("flow.pathReturn")}
        onPress={() => changeStep("choice")}
        style={({ pressed }) => [
          styles.spatialReturnButton,
          pressed && styles.pressed,
        ]}
      >
        <ChevronLeft size={20} color={WHITE} strokeWidth={1.8} />
        <AppText
          script={uiScript}
          variant="bodySecondary"
          align="center"
          style={styles.spatialReturnText}
        >
          {t("flow.pathBackButton")}
        </AppText>
      </Pressable>
    </View>
  );

  const titleVariant = compact
    ? "spatialSelectionTitleCompact"
    : introWidth > (split ? 380 : 420)
      ? "spatialSelectionTitleWide"
      : "spatialSelectionTitle";

  const pathChoices = [
    {
      key: "hub",
      title: t("flow.pathHubTitle"),
      description: t("flow.pathHubDescription"),
      icon: LayoutGrid,
      hint: t("flow.hubHint"),
      onPress: openHub,
    },
    {
      key: "immersions",
      title: t("flow.pathImmersionsTitle"),
      description: t("flow.pathImmersionsDescription"),
      icon: Compass,
      hint: t("flow.pathImmersionsHint"),
      onPress: () => changeStep("immersions"),
    },
  ];

  const choiceContent = (
    <View style={[styles.pathChoiceBody, { gap: choiceLayout.gap }]}>
      <View
        onLayout={(event) =>
          setChoiceTitleHeight(event.nativeEvent.layout.height)
        }
      >
        <AppText
          script={uiScript}
          accessibilityRole="header"
          variant={titleVariant}
          align="center"
          style={styles.spatialWhite}
        >
          {t("flow.pathTitle")}
        </AppText>
      </View>
      <View
        style={[
          styles.pathChoiceCards,
          choiceLayout.horizontal && styles.pathChoiceCardsRow,
          { gap: choiceLayout.gap },
        ]}
      >
        {pathChoices.map(
          ({ key, title, description, icon: Icon, hint, onPress }) => (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityLabel={title}
              accessibilityHint={hint}
              onPress={onPress}
              style={({ pressed }) => [
                styles.pathChoiceCard,
                { minHeight: choiceLayout.cardHeight },
                choiceLayout.horizontal && styles.pathChoiceCardRow,
                pressed && styles.pressed,
              ]}
            >
              <View
                pointerEvents="none"
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                style={[StyleSheet.absoluteFill, styles.pathChoiceArtwork]}
              >
                {key === "hub" ? (
                  <Image
                    source={HUB_IMAGE}
                    style={StyleSheet.absoluteFill}
                    contentFit="cover"
                    contentPosition="center"
                    cachePolicy="memory-disk"
                  />
                ) : (
                  <View style={StyleSheet.absoluteFill}>
                    <View style={styles.pathChoiceArtworkRow}>
                      <Image
                        source={CAFE_IMAGE}
                        style={styles.pathChoiceArtworkTile}
                        contentFit="cover"
                        cachePolicy="memory-disk"
                      />
                      <Image
                        source={METRO_IMAGE}
                        style={styles.pathChoiceArtworkTile}
                        contentFit="cover"
                        cachePolicy="memory-disk"
                      />
                    </View>
                    <View style={styles.pathChoiceArtworkRow}>
                      <Image
                        source={RESTAURANT_IMAGE}
                        style={styles.pathChoiceArtworkTile}
                        contentFit="cover"
                        cachePolicy="memory-disk"
                      />
                      <Image
                        source={AIRPORT_IMAGE}
                        style={styles.pathChoiceArtworkTile}
                        contentFit="cover"
                        cachePolicy="memory-disk"
                      />
                    </View>
                  </View>
                )}
              </View>
              <LinearGradient
                pointerEvents="none"
                colors={[
                  "rgba(38,25,66,0.32)",
                  "rgba(13,11,29,0.76)",
                  "rgba(19,14,39,0.72)",
                ]}
                locations={[0, 0.52, 1]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
              <View pointerEvents="none" style={styles.pathChoiceArrow}>
                <MoveRight size={20} color={WHITE} strokeWidth={1.7} />
              </View>
              <View
                style={[
                  styles.spatialIcon,
                  compact && styles.spatialIconCompact,
                  styles.pathChoiceIcon,
                ]}
              >
                <Icon
                  size={compact ? 20 : 24}
                  color={WHITE}
                  strokeWidth={1.7}
                />
              </View>
              <AppText
                script={uiScript}
                variant={
                  compact ? "spatialCardTitleCompact" : "spatialCardTitle"
                }
                align="center"
                style={styles.pathChoiceTitle}
              >
                {title}
              </AppText>
              <AppText
                script={uiScript}
                variant="bodySecondary"
                align="center"
                style={styles.pathChoiceDescription}
              >
                {description}
              </AppText>
            </Pressable>
          ),
        )}
      </View>
    </View>
  );

  const sceneContent = (
    <View
      style={[
        styles.pathImmersionBody,
        split && styles.spatialPageSplit,
        split && { columnGap: gap },
      ]}
    >
      <View
        style={[
          styles.spatialTop,
          compact && styles.spatialTopCompact,
          split && styles.spatialTopSplit,
          split && { width: introWidth, gap: viewportHeight < 440 ? 14 : 26 },
        ]}
      >
        <View
          style={styles.spatialIntro}
          onLayout={(event) => {
            if (!split) setIntroHeight(event.nativeEvent.layout.height);
          }}
        >
          <AppText
            script={uiScript}
            accessibilityRole="header"
            variant={titleVariant}
            style={styles.spatialWhite}
          >
            {t("flow.title")}
          </AppText>
        </View>
        {split && returnAction}
      </View>
      <View
        style={[
          styles.spatialCarouselSlot,
          split && styles.spatialCarouselSlotSplit,
          split && { width: rightWidth },
        ]}
      >
        <View
          style={[
            styles.spatialOrbitFrame,
            { width: stageWidth, height: stageHeight },
          ]}
        >
          <SpatialOrbit width={stageWidth} height={stageHeight} />
          <SpatialCarousel
            selectedScene={selectedScene}
            onSelect={selectScene}
            position={spatialPosition}
            width={stageWidth}
            height={stageHeight}
            reduceMotion={reduceMotion}
            onTouchActiveChange={setCarouselTouchActive}
            onStart={openImmersion}
          />
        </View>
      </View>
      {!split && returnAction}
    </View>
  );

  return (
    <View style={styles.spatialScreen}>
      <StatusBar hidden />
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <ResponsiveImmersiveImage
          source={require("../assets/images/hero.jpg")}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="center"
        />
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: "rgba(8,6,20,0.48)" },
          ]}
        />
      </View>
      <SafeAreaView
        style={styles.safe}
        edges={["top", "bottom", "left", "right"]}
      >
        <ScrollView
          ref={scrollRef}
          style={styles.spatialScroll}
          onLayout={({ nativeEvent: { layout: measured } }) => {
            if (measured.width > 0 && measured.height > 0)
              setSafeViewport((previous) =>
                previous?.width === measured.width &&
                previous.height === measured.height
                  ? previous
                  : { width: measured.width, height: measured.height },
              );
          }}
          contentContainerStyle={styles.spatialScrollContent}
          onContentSizeChange={(_width, measuredHeight) =>
            setContentHeight((previous) =>
              Math.abs(previous - measuredHeight) < 1
                ? previous
                : measuredHeight,
            )
          }
          scrollEnabled={needsScroll && !carouselTouchActive}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View
            style={[
              styles.spatialPage,
              {
                width: contentWidth,
                paddingTop: topPadding,
                paddingBottom: bottomPadding,
              },
            ]}
          >
            <View
              onLayout={(event) =>
                setHeaderHeight(event.nativeEvent.layout.height)
              }
            >
              <View
                style={[
                  styles.spatialHeader,
                  contentWidth < 260 && styles.spatialHeaderNarrow,
                ]}
              >
                <View style={styles.spatialHeaderSide}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={
                      step === "choice"
                        ? t("flow.returnWelcome")
                        : t("flow.pathReturn")
                    }
                    onPress={goBack}
                    style={({ pressed }) => [
                      styles.spatialBack,
                      pressed && styles.pressed,
                    ]}
                  >
                    <ChevronLeft size={24} color={WHITE} strokeWidth={2} />
                  </Pressable>
                </View>
                <View style={[styles.spatialHeaderSide, styles.spatialBrand]}>
                  <AppText
                    variant="welcomeBrand"
                    style={styles.spatialBrandName}
                  >
                    {"K-App"}
                  </AppText>
                  <View style={styles.spatialBrandIcon}>
                    <LinearGradient
                      colors={[
                        "rgba(244,114,182,0.26)",
                        "rgba(116,91,255,0.14)",
                        "#141024",
                      ]}
                      style={StyleSheet.absoluteFill}
                    />
                    <AppText variant="symbol" style={styles.spatialWhite}>
                      {"K"}
                    </AppText>
                  </View>
                </View>
              </View>
            </View>
            <Animated.View
              style={[styles.pathStep, stepFadeStyle]}
              pointerEvents={isTransitioning ? "none" : "auto"}
              accessibilityElementsHidden={isTransitioning}
              importantForAccessibility={
                isTransitioning ? "no-hide-descendants" : "auto"
              }
            >
              {step === "choice" ? choiceContent : sceneContent}
            </Animated.View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  spatialScreen: { flex: 1, backgroundColor: "#080614" },
  safe: { flex: 1 },
  spatialScroll: { flex: 1 },
  spatialScrollContent: { flexGrow: 1, alignItems: "center" },
  spatialPage: { flexGrow: 1, alignSelf: "center", gap: 8 },
  pathStep: { flexGrow: 1 },
  pathChoiceBody: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 2,
  },
  pathChoiceCards: { width: "100%", maxWidth: 720, alignSelf: "center" },
  pathChoiceCardsRow: { flexDirection: "row", alignItems: "stretch" },
  pathChoiceCard: {
    width: "100%",
    position: "relative",
    overflow: "hidden",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(222,198,255,0.44)",
    backgroundColor: "#18142B",
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  pathChoiceCardRow: { flex: 1, width: undefined, minWidth: 0 },
  pathChoiceArtwork: { opacity: 0.74 },
  pathChoiceArtworkRow: { flex: 1, flexDirection: "row" },
  pathChoiceArtworkTile: { flex: 1, minWidth: 0 },
  pathChoiceIcon: {
    backgroundColor: "rgba(38,29,62,0.76)",
    borderColor: "rgba(235,220,255,0.40)",
  },
  pathChoiceTitle: {
    color: WHITE,
    textShadowColor: "rgba(0,0,0,0.78)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  pathChoiceDescription: {
    color: "rgba(250,247,255,0.91)",
    textShadowColor: "rgba(0,0,0,0.78)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  pathChoiceArrow: { position: "absolute", right: 12, top: 12 },
  pathImmersionBody: { flexGrow: 1, gap: 8 },
  spatialPageSplit: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  spatialHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    minHeight: 48,
  },
  spatialHeaderNarrow: { gap: 4 },
  spatialHeaderSide: { flex: 1, flexBasis: 0, minWidth: 0 },
  spatialTop: { gap: 16 },
  spatialTopCompact: { gap: 12 },
  spatialTopSplit: { flexShrink: 0, justifyContent: "center" },
  spatialOrbitFrame: { position: "relative", alignSelf: "center" },
  spatialBack: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    backgroundColor: "rgba(119,103,166,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  spatialBrand: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 6,
  },
  spatialBrandName: { color: WHITE, flexShrink: 1, textAlign: "right" },
  spatialBrandIcon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    flexShrink: 0,
    borderColor: "rgba(198,146,238,0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  spatialSeoul: { color: WHITE, flexShrink: 0 },
  spatialWhite: { color: WHITE },
  spatialCarouselSlot: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 12,
  },
  spatialCarouselSlotSplit: {
    flexGrow: 0,
    flexShrink: 0,
    alignItems: "center",
  },
  spatialStage: { position: "relative", alignSelf: "center" },
  spatialCard: { position: "absolute" },
  spatialCardGlow: { position: "absolute" },
  spatialCardSurface: {
    flex: 1,
    overflow: "hidden",
    borderRadius: 24,
    backgroundColor: "transparent",
    justifyContent: "center",
  },
  spatialSharpSurface: { backgroundColor: "#1B152A" },
  spatialCardCopy: { flexDirection: "row", alignItems: "center", gap: 8 },
  spatialSimpleTitle: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  spatialCardDetails: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
  },
  spatialCardDetailsCompact: { gap: 3, paddingVertical: 6 },
  spatialDetailIconCompact: { width: 24, height: 24, borderRadius: 8 },
  spatialCardDescription: {
    color: "rgba(255,255,255,0.87)",
    flexShrink: 1,
    textShadowColor: "rgba(0,0,0,0.78)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2.5,
  },
  spatialCardHint: {
    color: "rgba(240,219,255,0.84)",
    textShadowColor: "rgba(0,0,0,0.78)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2.5,
  },
  spatialIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(235,220,255,0.25)",
    backgroundColor: "rgba(105,86,147,0.30)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  spatialIconCompact: { width: 32, height: 32, borderRadius: 8 },
  spatialCardTitle: {
    color: WHITE,
    flexShrink: 1,
    textShadowColor: "rgba(0,0,0,0.78)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2.5,
  },
  spatialFooter: { gap: 16 },
  spatialFooterWide: { width: "100%", maxWidth: 520, alignSelf: "center" },
  spatialIntro: { paddingHorizontal: 8, gap: 8 },
  spatialSubtitle: { color: "rgba(235,231,247,0.73)" },
  spatialReturnButton: {
    minHeight: 44,
    minWidth: 136,
    maxWidth: "100%",
    alignSelf: "center",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(224,211,255,0.36)",
    backgroundColor: "rgba(24,19,44,0.72)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  spatialReturnText: { color: WHITE, flexShrink: 1 },
  pressed: { opacity: 0.88, transform: [{ scale: 0.992 }] },
});
