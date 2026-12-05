import { ResponsiveImmersiveImage } from "../components/ui/responsive-immersive-image";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { ChevronLeft, Coffee, MoveRight, Plane, TrainFront, Utensils } from "lucide-react-native";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  PanResponder,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import Animated, {
  cancelAnimation, Easing, interpolate, runOnJS, useAnimatedReaction, useAnimatedStyle, useSharedValue, withDecay, withTiming,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { Defs, LinearGradient as SvgLinearGradient, RadialGradient, Circle, Path, Rect, Stop } from "react-native-svg";
import { AppText } from "../components/app-text";
import { SPATIAL_GLOW_SOURCE } from "../components/ui/spatial-glow-texture";

const SCENE_BACKGROUND = require("../assets/images/onboarding-scene-v2.webp");
const CAFE_IMAGE = require("../assets/images/cafeIA.jpg");
const METRO_IMAGE = require("../assets/images/metroIA.jpg");
const RESTAURANT_IMAGE = require("../assets/images/restaurantIA.jpg");
const AIRPORT_IMAGE = require("../assets/images/airport.jpg");

const ONBOARDING_KEY = "kapp_onboarding_completed";
const PINK = "#F472B6";
const CYAN = "#22D3EE";
const GOLD = "#F59E0B";
const WHITE = "#FFFFFF";

type SceneKey = "cafe" | "metro" | "restaurant" | "airport";
type ModeKey = "text" | "guided";
type OnboardingStep = "scene" | "mode";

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

function ModeBackground() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <SpatialBackground />
      <ResponsiveImmersiveImage
        source={SCENE_BACKGROUND}
        style={[StyleSheet.absoluteFill, styles.modeBackdropPhoto]}
        contentFit="cover"
        contentPosition="center"
        blurRadius={6}
      />
      <LinearGradient
        colors={["rgba(8,6,20,0.84)", "rgba(18,9,37,0.26)", "rgba(14,8,30,0.36)", "rgba(8,6,20,0.91)"]}
        locations={[0, 0.32, 0.62, 1]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

// The carousel is cyclic: Metro above Café at entry, Restaurant and Airport below.
const SPATIAL_ORDER = [SCENES[1], SCENES[0], SCENES[2], SCENES[3]];
const SCENE_ICONS = { cafe: Coffee, metro: TrainFront, restaurant: Utensils, airport: Plane };
const wrapIndex = (index: number) => ((index % 4) + 4) % 4;

function SpatialBackground() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={["#080614", "#100922", "#090617"]}
        locations={[0, 0.48, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="spatialViolet" cx="47%" cy="34%" rx="56%" ry="37%">
            <Stop offset="0" stopColor="#46238B" stopOpacity={0.45} />
            <Stop offset="0.48" stopColor="#341766" stopOpacity={0.26} />
            <Stop offset="1" stopColor="#150B31" stopOpacity={0} />
          </RadialGradient>
          <RadialGradient id="spatialLower" cx="53%" cy="68%" rx="51%" ry="35%">
            <Stop offset="0" stopColor="#32265D" stopOpacity={0.6} />
            <Stop offset="1" stopColor="#18102E" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100" height="100" fill="url(#spatialViolet)" />
        <Rect width="100" height="100" fill="url(#spatialLower)" />
      </Svg>
    </View>
  );
}

// Decorative orbit uses logical dimensions, not a fixed device resolution.
function SpatialOrbit({ width, height }: { width: number; height: number }) {
  const x = (n: number) => width * n;
  const y = (n: number) => height * n;
  const startX = x(0.53), startY = y(0.035);
  const endX = x(0.56), endY = y(0.975);
  const orbitPath = `M ${startX} ${startY} C ${x(0.27)} ${y(0.15)}, ${x(0.18)} ${y(0.34)}, ${x(0.23)} ${y(0.52)} S ${x(0.34)} ${y(0.89)}, ${endX} ${endY}`;
  return (
    <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={StyleSheet.absoluteFill}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <SvgLinearGradient id="spatialOrbitThread" x1={0} y1={0} x2={0} y2={height} gradientUnits="userSpaceOnUse">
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
            <Stop offset="0.58" stopColor="#B6A1FF" stopOpacity={0.10} />
            <Stop offset="1" stopColor="#B6A1FF" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Path d={orbitPath} fill="none" stroke="url(#spatialOrbitThread)" strokeWidth={3} strokeOpacity={0.12} strokeLinecap="round" />
        <Path d={orbitPath} fill="none" stroke="url(#spatialOrbitThread)" strokeWidth={0.75} strokeLinecap="round" />
        {[{ cx: startX, cy: startY }, { cx: endX, cy: endY }].map(({ cx, cy }, index) => (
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

function SpatialCard({
  scene, index, position, selected, cardWidth, cardHeight, stageWidth, stageHeight,
  compact, reduceMotion, onPress,
}: {
  scene: SceneOption; index: number; position: SharedValue<number>; selected: boolean;
  cardWidth: number; cardHeight: number; stageWidth: number; stageHeight: number;
  compact: boolean; reduceMotion: boolean; onPress: () => void;
}) {
  const { t, i18n } = useTranslation("onboarding");
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  const copy = t(`scenes.${scene.key}`, { returnObjects: true });
  const Icon = SCENE_ICONS[scene.key];
  const radius = Math.max(16, Math.min(28, cardWidth * 0.092));
  const glowPaddingX = cardWidth * 0.1625;
  const glowPaddingY = cardHeight * 0.33;
  const glowWidth = cardWidth + glowPaddingX * 2;
  const glowHeight = cardHeight + glowPaddingY * 2;
  const animatedStyle = useAnimatedStyle(() => {
    const d = (((index - position.value + 1.5) % 4) + 4) % 4 - 1.5;
    const distance = Math.abs(d);
    // A compact, gently curved stack, with the peripheral cards facing the viewer.
    const y = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5],
      [-0.44, -0.30, 0, 0.32, 0.49, 0.63]) * stageHeight;
    const x = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5],
      [0.075, 0.025, 0, 0.025, 0.065, 0.10]) * stageWidth;
    const scale = interpolate(distance, [0, 1, 2, 2.5], [1, 0.78, 0.66, 0.52]);
    const verticalScale = interpolate(distance, [0, 1, 2, 2.5], [1, 0.76, 0.70, 0.64]);
    // Counter the apparent leftward shift of the focal card under perspective.
    // Fade this correction towards the peripheral cards to retain the original arc.
    const opticalCenterOffset = cardWidth * 0.07 * Math.max(0, 1 - distance);
    const opacity = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5], [0, 0.76, 1, 0.74, 0.58, 0]);
    const pitch = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5], [-21, -12, -5, 12, 17, 24]);
    const yaw = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5], [16, 11, 23, 9, 12, 16]);
    const roll = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5], [8, 6, 3, -4, -5, -7]);
    return {
      opacity,
      zIndex: Math.round(100 - distance * 30),
      transform: [
        { translateX: reduceMotion ? 0 : x + opticalCenterOffset },
        { translateY: y },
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
    const d = (((index - position.value + 1.5) % 4) + 4) % 4 - 1.5;
    return { opacity: Math.max(0, 1 - Math.abs(d)) };
  });
  const shortCard = cardHeight < 150;
  const detailStyle = useAnimatedStyle(() => {
    const d = (((index - position.value + 1.5) % 4) + 4) % 4 - 1.5;
    return { opacity: interpolate(Math.abs(d), [0, 0.18, 0.65, 2.5], [1, 1, 0, 0]) };
  });
  const simpleTitleStyle = useAnimatedStyle(() => {
    const d = (((index - position.value + 1.5) % 4) + 4) % 4 - 1.5;
    return { opacity: interpolate(Math.abs(d), [0, 0.18, 0.65, 2.5], [0, 0, 1, 1]) };
  });
  const peripheralStyle = useAnimatedStyle(() => {
    const d = (((index - position.value + 1.5) % 4) + 4) % 4 - 1.5;
    return { opacity: Math.min(1, Math.abs(d)) * 0.8 };
  });
  return (
    <Animated.View
      style={[
        styles.spatialCard,
        {
          width: cardWidth, height: cardHeight,
          left: (stageWidth - cardWidth) / 2,
          top: stageHeight * 0.43 - cardHeight / 2,
        },
        animatedStyle,
      ]}
    >
      <Animated.View pointerEvents="none" style={[
        styles.spatialCardGlow,
        { left: -glowPaddingX, top: -glowPaddingY, width: glowWidth, height: glowHeight },
        activeStyle,
      ]}>
        <Image
          source={SPATIAL_GLOW_SOURCE}
          style={StyleSheet.absoluteFill}
          contentFit="fill"
          cachePolicy="memory"
          transition={0}
          accessible={false}
        />
      </Animated.View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={selected ? `${t("flow.startSceneLabel", { scene: copy.title })}. ${copy.subtitle}` : t("flow.chooseSceneLabel", { scene: copy.title })}
        accessibilityHint={selected ? t("flow.tapToStart") : undefined}
        accessibilityState={{ selected }}
        onPress={onPress}
        style={[styles.spatialCardSurface, { borderRadius: radius }]}
      >
        <Image
          source={scene.image}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="right center"
          cachePolicy="memory-disk"
        />
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, peripheralStyle]}>
          <Image source={scene.image} style={StyleSheet.absoluteFill} contentFit="cover"
            contentPosition="right center" cachePolicy="memory-disk" blurRadius={3} />
        </Animated.View>
        <LinearGradient
          colors={["#151222", "rgba(17,13,28,0.94)", "rgba(16,12,25,0.40)", "rgba(13,10,23,0.05)"]}
          locations={[0, 0.27, 0.60, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={["rgba(17,11,30,0.08)", "transparent", "rgba(20,13,39,0.28)"]}
          locations={[0, 0.45, 1]}
          style={StyleSheet.absoluteFill}
        />
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, activeStyle]}>
          <Svg width="100%" height="100%" viewBox={`0 0 ${cardWidth} ${cardHeight}`}>
            <Defs>
              <SvgLinearGradient id={`rim${index}`} x1="0%" y1="0%" x2="100%" y2="72%">
                <Stop offset="0" stopColor="#FFE0F4" stopOpacity={0.98} />
                <Stop offset="0.22" stopColor="#BA96F5" stopOpacity={0.95} />
                <Stop offset="0.52" stopColor="#8D78AE" stopOpacity={0.65} />
                <Stop offset="0.82" stopColor="#C28EBB" stopOpacity={0.7} />
                <Stop offset="1" stopColor="#E4B0D5" stopOpacity={0.85} />
              </SvgLinearGradient>
            </Defs>
            <Rect x={0.55} y={0.55} width={cardWidth - 1.1} height={cardHeight - 1.1}
              rx={radius - 0.55} fill="none" stroke={`url(#rim${index})`} strokeWidth={1.1} />
          </Svg>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[styles.spatialCardCopy, styles.spatialSimpleTitle, { paddingHorizontal: compact ? 16 : 24 }, simpleTitleStyle]}>
          <View style={[styles.spatialIcon, compact && styles.spatialIconCompact]}>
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
        <Animated.View pointerEvents="none" style={[styles.spatialCardDetails, shortCard && styles.spatialCardDetailsCompact, { paddingHorizontal: compact || shortCard ? 16 : 24 }, detailStyle]}>
          <View style={styles.spatialCardCopy}>
            <View style={[styles.spatialIcon, shortCard && styles.spatialDetailIconCompact]}>
              <Icon size={shortCard ? 17 : 24} color={WHITE} strokeWidth={1.7} />
            </View>
            <AppText script={uiScript} variant={compact || shortCard ? "spatialCardTitleCompact" : "spatialCardTitle"}
              lineContract="singleLine" maxFontSizeMultiplier={1.15} style={styles.spatialCardTitle}>
              {copy.title}
            </AppText>
          </View>
          <AppText script={uiScript} variant={shortCard ? "caption" : "bodySecondary"}
            lineContract="twoLines" maxFontSizeMultiplier={1.1} style={styles.spatialCardDescription}>
            {copy.subtitle}
          </AppText>
          <AppText script={uiScript} variant="label" lineContract="singleLine"
            maxFontSizeMultiplier={1.1} style={styles.spatialCardHint}>
            {t("flow.tapToStart")}
          </AppText>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

function SpatialCarousel({
  selectedScene, onSelect, position, width, height, reduceMotion, onTouchActiveChange, onStart,
}: {
  selectedScene: SceneKey; onSelect: (scene: SceneKey) => void; position: SharedValue<number>;
  width: number; height: number; reduceMotion: boolean; onTouchActiveChange: (active: boolean) => void; onStart: () => void;
}) {
  const step = Math.max(44, height * 0.28);
  // Modest enlargement of the original carousel, using the centered content frame.
  // Keep the original aspect ratio and a height limit for compact screens.
  const cardWidth = Math.min(width * 0.90, height * 0.88, 470);
  // A taller card for the immersion summary, still capped by the available stage.
  const cardHeight = Math.min(cardWidth * 0.72, height * 0.47);
  const dragging = useSharedValue(false);
  const gestureConfig = useRef({ step, reduceMotion });
  gestureConfig.current = { step, reduceMotion };
  // Keep the starting position and distance for the entire finger contact.
  const drag = useRef<{ start: number; originDy: number; step: number; latest: number } | null>(null);

  const notifyIndex = useCallback((index: number) => {
    onSelect(SPATIAL_ORDER[wrapIndex(index)].key);
  }, [onSelect]);

  // Card transforms follow position on the UI thread, but React selection and
  // haptics must not rerender the screen at each card crossed during a drag.
  useAnimatedReaction(
    () => dragging.value ? null : Math.round(position.value),
    (current, previous) => {
      if (current !== null && current !== previous) runOnJS(notifyIndex)(current);
    },
    [notifyIndex],
  );

  const settle = useCallback((target: number) => {
    cancelAnimation(position);
    position.value = gestureConfig.current.reduceMotion ? target : withTiming(target, {
      duration: 230, easing: Easing.out(Easing.cubic),
    });
  }, [position]);

  const selectCard = (index: number) => {
    if (drag.current !== null) return;
    const current = position.value;
    const target = index + 4 * Math.round((current - index) / 4);
    // Tapping the centered card opens its existing mode-selection flow.
    // Tapping another card still only selects it.
    if (Math.abs(current - target) < 0.08 && SPATIAL_ORDER[index].key === selectedScene) {
      onStart();
      return;
    }
    settle(target);
  };

  // PanResponder owns mutable gestureState. Recreating it on a React render
  // loses accumulated dy while the same finger is still down. Keep exactly
  // one responder across selection, layout and accessibility state changes.
  const pan = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, gesture) =>
      Math.abs(gesture.dy) > 5 && Math.abs(gesture.dy) > Math.abs(gesture.dx) * 1.15,
    onPanResponderGrant: (_, gesture) => {
      dragging.value = true;
      cancelAnimation(position);
      const start = position.value;
      drag.current = {
        start, originDy: gesture.dy, step: gestureConfig.current.step, latest: start,
      };
      onTouchActiveChange(true);
    },
    onPanResponderMove: (_, gesture) => {
      const session = drag.current;
      if (session === null) return;
      session.latest = session.start - (gesture.dy - session.originDy) / session.step;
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
      const velocity = Math.max(-18, Math.min(18, -gesture.vy * 1000 / session.step));
      if (Math.abs(velocity) < 0.35) {
        settle(Math.round(current));
        return;
      }
      position.value = withDecay({ velocity, deceleration: 0.995 }, (finished) => {
        if (finished && !dragging.value) {
          position.value = withTiming(Math.round(position.value), {
            duration: 220, easing: Easing.out(Easing.cubic),
          });
        }
      });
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
  }), [position, dragging, settle, onTouchActiveChange]);

  useEffect(() => () => {
    cancelAnimation(position);
    dragging.value = false;
  }, [position, dragging]);

  return (
    <View
      style={[styles.spatialStage, { width, height }]}
      {...pan.panHandlers}
      onTouchStart={() => onTouchActiveChange(true)}
      onTouchEnd={(event) => {
        if (drag.current === null && event.nativeEvent.touches.length === 0) onTouchActiveChange(false);
      }}
      onTouchCancel={() => {
        if (drag.current === null) onTouchActiveChange(false);
      }}
    >
      {SPATIAL_ORDER.map((scene, index) => (
        <SpatialCard
          key={scene.key} scene={scene} index={index} position={position}
          selected={scene.key === selectedScene}
          cardWidth={cardWidth} cardHeight={cardHeight} stageWidth={width} stageHeight={height}
          compact={cardWidth < 235} reduceMotion={reduceMotion}
          onPress={() => selectCard(index)}
        />
      ))}
    </View>
  );
}

export default function OnboardingScreen() {
  const { t, i18n } = useTranslation("onboarding");
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  const { width, height, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<OnboardingStep>("scene");
  const [selectedScene, setSelectedScene] = useState<SceneKey>("cafe");
  const spatialPosition = useSharedValue(1);
  const selectedSceneRef = useRef<SceneKey>("cafe");
  const modeOpen = useRef(false);
  const [selectedMode, setSelectedMode] = useState<ModeKey>("guided");
  const [reduceMotion, setReduceMotion] = useState(false);
  const [carouselTouchActive, setCarouselTouchActive] = useState(false);
  const [footerHeight, setFooterHeight] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const leaving = useRef(false);

  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduceMotion(enabled);
    }).catch(() => {});
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduceMotion);
    return () => { mounted = false; subscription.remove(); };
  }, []);

  const availableWidth = Math.max(0, width - insets.left - insets.right);
  const horizontalPadding = availableWidth < 360 ? 24 : 32;
  const contentWidth = Math.min(560, Math.max(1, availableWidth - horizontalPadding * 2));
  // Restore the original common, centered content frame for the carousel.
  const stageWidth = contentWidth;
  const viewportHeight = Math.max(0, height - insets.top - insets.bottom);
  const largeText = fontScale > 1.25;
  const compact = availableWidth < 360 || viewportHeight < 660 || largeText;
  const verticalPadding = compact ? 16 : 24;
  // Header measurement includes the introductory copy; footer measures only the Hub action.
  const headerEstimate = headerHeight || (compact ? 152 : 176);
  const footerEstimate = footerHeight || 100;
  const availableStage = viewportHeight - headerEstimate - footerEstimate - verticalPadding * 2 - 16;
  const stageHeight = Math.max(260, Math.min(560, availableStage));
  const needsScroll = availableStage < 260 || largeText;

  const selectedSceneData = useMemo(
    () => SCENES.find((scene) => scene.key === selectedScene) ?? SCENES[0],
    [selectedScene],
  );
  const selectedCopy = t(`scenes.${selectedSceneData.key}`, { returnObjects: true });
  const selectScene = useCallback((scene: SceneKey) => {
    if (!modeOpen.current && scene !== selectedSceneRef.current) {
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
    } finally { leaving.current = false; }
  };

  const openMode = () => {
    cancelAnimation(spatialPosition);
    const target = Math.round(spatialPosition.value);
    spatialPosition.value = target;
    const scene = SPATIAL_ORDER[wrapIndex(target)].key;
    modeOpen.current = true;
    selectedSceneRef.current = scene;
    setSelectedScene(scene);
    setStep("mode");
    void lightTap();
  };

  const finish = async () => {
    if (leaving.current) return;
    leaving.current = true;
    try {
      await lightTap();
      await AsyncStorage.setItem(ONBOARDING_KEY, "true");
      const route = ROUTES[selectedScene][selectedMode];
      const target = selectedMode === "text" ? route : { pathname: route, params: { mode: selectedMode } };
      router.replace(target as any);
    } finally { leaving.current = false; }
  };

  if (step === "mode") {
    const heroHeight = Math.max(112, Math.min(256, contentWidth * 0.52, viewportHeight * (compact ? 0.23 : 0.25)));
    const heroRadius = Math.max(16, Math.min(28, contentWidth * 0.092));
    const glowPaddingX = contentWidth * 0.1625;
    const glowPaddingY = heroHeight * 0.33;
    // Let the bloom extend beyond the content column without clipping at the scroll viewport.
    const modeScrollWidth = Math.min(availableWidth, contentWidth + glowPaddingX * 2);
    const modeScrollPadding = Math.max(0, (modeScrollWidth - contentWidth) / 2);
    return (
      <View style={styles.spatialScreen}>
        <StatusBar hidden />
        <ModeBackground />
        <SafeAreaView style={styles.safe} edges={["top", "bottom", "left", "right"]}>
          <View style={[styles.modePage, { width: contentWidth, paddingVertical: verticalPadding }]}>
            <View style={styles.spatialHeader}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t("flow.back")}
                onPress={() => {
                  modeOpen.current = false;
                  setStep("scene");
                  void lightTap();
                }}
                style={({ pressed }) => [styles.spatialBack, pressed && styles.pressed]}
              >
                <ChevronLeft size={24} color={WHITE} strokeWidth={2} />
              </Pressable>
              <View style={styles.spatialBrand}>
                <View style={styles.spatialBrandIcon}>
                  <LinearGradient
                    colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]}
                    style={StyleSheet.absoluteFill}
                  />
                  <AppText variant="symbol" style={styles.spatialWhite}>{"K"}</AppText>
                </View>
                <AppText variant="welcomeBrand" style={styles.spatialWhite}>{"K-App"}</AppText>
              </View>
              <AppText script="korean" variant="koreanSecondary" style={styles.spatialSeoul}>{"서울"}</AppText>
            </View>
            <ScrollView
              style={[styles.modeScroll, { width: modeScrollWidth }]}
              contentContainerStyle={[styles.modeContent, compact && styles.modeContentCompact, { paddingHorizontal: modeScrollPadding }]}
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
              <View style={styles.modeIntro}>
                <AppText script={uiScript} variant="sectionLabel" style={styles.modeEyebrow}>
                  {t("flow.chosen")}
                </AppText>
                <AppText script={uiScript} accessibilityRole="header"
                  variant={compact ? "spatialSelectionTitleCompact" : "screenTitle"} style={styles.modeTitle}>
                  {selectedCopy.title}
                </AppText>
                <AppText script={uiScript} variant="body" style={styles.spatialSubtitle}>
                  {t("flow.approach")}
                </AppText>
              </View>
              <View style={[styles.modeHero, { height: heroHeight }]}>
                <View pointerEvents="none" style={[
                  styles.spatialCardGlow,
                  { left: -glowPaddingX, top: -glowPaddingY, width: contentWidth + glowPaddingX * 2, height: heroHeight + glowPaddingY * 2 },
                ]}>
                  <Image source={SPATIAL_GLOW_SOURCE} style={StyleSheet.absoluteFill}
                    contentFit="fill" cachePolicy="memory" transition={0} accessible={false} />
                </View>
                <View style={[styles.modeHeroSurface, { borderRadius: heroRadius }]}>
                  <Image source={selectedSceneData.image} style={StyleSheet.absoluteFill}
                    contentFit="cover" contentPosition="center" cachePolicy="memory-disk" />
                  <LinearGradient colors={["transparent", "rgba(11,7,24,0.12)", "rgba(11,7,24,0.85)"]}
                    locations={[0, 0.48, 1]} style={StyleSheet.absoluteFill} />
                  <View pointerEvents="none" style={StyleSheet.absoluteFill}>
                    <Svg width="100%" height="100%" viewBox={`0 0 ${contentWidth} ${heroHeight}`}>
                      <Defs>
                        <SvgLinearGradient id="modeHeroRim" x1="0%" y1="0%" x2="100%" y2="72%">
                          <Stop offset="0" stopColor="#FFE0F4" stopOpacity={0.98} />
                          <Stop offset="0.22" stopColor="#BA96F5" stopOpacity={0.95} />
                          <Stop offset="0.52" stopColor="#8D78AE" stopOpacity={0.65} />
                          <Stop offset="0.82" stopColor="#C28EBB" stopOpacity={0.7} />
                          <Stop offset="1" stopColor="#E4B0D5" stopOpacity={0.85} />
                        </SvgLinearGradient>
                      </Defs>
                      <Rect x={0.55} y={0.55} width={contentWidth - 1.1} height={heroHeight - 1.1}
                        rx={heroRadius - 0.55} fill="none" stroke="url(#modeHeroRim)" strokeWidth={1.1} />
                    </Svg>
                  </View>
                  <View style={[styles.modeHeroCopy, compact && styles.modeHeroCopyCompact]}>
                    <AppText script={uiScript} variant="sectionLabel" style={{ color: selectedSceneData.accent }}>
                      {selectedCopy.eyebrow}
                    </AppText>
                    <AppText script={uiScript} variant="bodySecondary" lineContract="twoLines" style={styles.modeHeroDescription}>
                      {selectedCopy.modeDescription}
                    </AppText>
                  </View>
                </View>
              </View>
              <View style={styles.modeChoices} accessibilityRole="radiogroup">
                {(["guided", "text"] as const).map((mode) => {
                  const active = selectedMode === mode;
                  return (
                    <Pressable key={mode} accessibilityRole="radio" accessibilityState={{ checked: active }}
                      onPress={() => { setSelectedMode(mode); void lightTap(); }}
                      style={({ pressed }) => [styles.modeChoice, compact && styles.modeChoiceCompact,
                        active && styles.modeChoiceActive, pressed && styles.pressed]}>
                      <View style={styles.modeChoiceCopy}>
                        <AppText script={uiScript} variant={compact ? "bodyStrong" : "cardTitle"} style={styles.modeChoiceTitle}>
                          {mode === "guided" ? t("flow.guidedTitle") : t("flow.textTitle")}
                        </AppText>
                        <AppText script={uiScript} variant="bodySecondary" style={styles.modeChoiceText}>
                          {mode === "guided" ? t("flow.guidedDescription") : t("flow.textDescription")}
                        </AppText>
                      </View>
                      <View style={[styles.radio, active && styles.radioActive]} />
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>
            <View style={[styles.modeAction, { paddingBottom: 8 + Math.ceil(16 * Math.max(1, fontScale)) }]}>
              <Pressable accessibilityRole="button" onPress={finish}
                style={({ pressed }) => [styles.spatialContinue, pressed && styles.pressed]}>
                <AppText script={uiScript} variant="welcomeButton" align="center" style={styles.spatialContinueText}>
                  {t("flow.start")}
                </AppText>
                <View pointerEvents="none" style={styles.spatialHubArrow}>
                  <MoveRight size={20} color="#0B0B10" strokeWidth={1.8} />
                </View>
              </Pressable>
            </View>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  const sceneContent = (
    <View
      style={[styles.spatialPage, { width: contentWidth, paddingVertical: verticalPadding }]}
    >
      <View style={[styles.spatialTop, compact && styles.spatialTopCompact]} onLayout={(event) => setHeaderHeight(event.nativeEvent.layout.height)}>
        <View style={styles.spatialHeader}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("flow.returnWelcome")}
          onPress={() => router.replace({ pathname: "/", params: { returnToWelcome: "1" } })}
          style={({ pressed }) => [styles.spatialBack, pressed && styles.pressed]}
        >
          <ChevronLeft size={24} color={WHITE} strokeWidth={2} />
        </Pressable>
        <View style={styles.spatialBrand}>
          <View style={styles.spatialBrandIcon}>
            <LinearGradient
              colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]}
              style={StyleSheet.absoluteFill}
            />
            <AppText variant="symbol" style={styles.spatialWhite}>{"K"}</AppText>
          </View>
          <AppText variant="welcomeBrand" style={styles.spatialWhite}>{"K-App"}</AppText>
        </View>
        <AppText script="korean" variant="koreanSecondary" style={styles.spatialSeoul}>{"서울"}</AppText>
        </View>
        <View style={styles.spatialIntro}>
          <AppText
            script={uiScript} accessibilityRole="header"
            variant={compact ? "spatialSelectionTitleCompact" : contentWidth > 420 ? "spatialSelectionTitleWide" : "spatialSelectionTitle"}
            style={styles.spatialWhite}
          >
            {t("flow.title")}
          </AppText>
          <AppText script={uiScript} variant="body" style={styles.spatialSubtitle}>
            {t("flow.subtitle")}
          </AppText>
        </View>
      </View>
      <View style={styles.spatialCarouselSlot}>
        <View style={[styles.spatialOrbitFrame, { width: stageWidth, height: stageHeight }]}>
          <SpatialOrbit width={stageWidth} height={stageHeight} />
          <SpatialCarousel
          selectedScene={selectedScene} onSelect={selectScene} position={spatialPosition}
          width={stageWidth} height={stageHeight} reduceMotion={reduceMotion}
            onTouchActiveChange={setCarouselTouchActive} onStart={openMode}
          />
        </View>
      </View>
      <View style={styles.spatialFooter} onLayout={(event) => setFooterHeight(event.nativeEvent.layout.height)}>
        <View style={styles.spatialHubAction}>
          <AppText script={uiScript} variant="caption" align="center" style={styles.spatialHubSubtitle}>
            {t("flow.hubAlternative")}
          </AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("flow.hubButton")}
            accessibilityHint={t("flow.hubHint")}
            onPress={openHub}
            style={({ pressed }) => [styles.spatialContinue, pressed && styles.pressed]}
          >
            <AppText script={uiScript} variant="welcomeButton" align="center" style={styles.spatialContinueText}>
              {t("flow.hubButton")}
            </AppText>
            <View pointerEvents="none" style={styles.spatialHubArrow}>
              <MoveRight size={20} color="#0B0B10" strokeWidth={1.8} />
            </View>
          </Pressable>
          <AppText script={uiScript} variant="caption" align="center" style={styles.spatialHubSubtitle}>
            {t("flow.hubButtonDescription")}
          </AppText>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.spatialScreen}>
      <StatusBar hidden />
      {/* Previous violet background remains available through SpatialBackground. */}
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <ResponsiveImmersiveImage
          source={require("../assets/images/hero.jpg")}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="center"
        />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(8,6,20,0.48)" }]} />
      </View>
      <SafeAreaView style={styles.safe} edges={["top", "bottom", "left", "right"]}>
        <ScrollView
          style={styles.spatialScroll}
          contentContainerStyle={styles.spatialScrollContent}
          scrollEnabled={needsScroll && !carouselTouchActive}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {sceneContent}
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
  spatialPage: { flexGrow: 1, alignSelf: "center" },
  spatialHeader: { flexDirection: "row", alignItems: "center", gap: 16, minHeight: 48 },
  spatialTop: { gap: 24 },
  spatialTopCompact: { gap: 16 },
  spatialOrbitFrame: { position: "relative", alignSelf: "center" },
  spatialBack: {
    width: 48, height: 48, borderRadius: 16, borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)", backgroundColor: "rgba(119,103,166,0.15)",
    alignItems: "center", justifyContent: "center",
  },
  spatialBrand: { flexDirection: "row", alignItems: "center", gap: 8, flex: 1 },
  spatialBrandIcon: {
    width: 32, height: 32, borderRadius: 8, overflow: "hidden", borderWidth: 1,
    borderColor: "rgba(198,146,238,0.55)", alignItems: "center", justifyContent: "center",
  },
  spatialSeoul: { color: WHITE, flexShrink: 0 },
  spatialWhite: { color: WHITE },
  spatialCarouselSlot: { flexGrow: 1, justifyContent: "center", paddingVertical: 8 },
  spatialStage: { position: "relative", alignSelf: "center" },
  spatialCard: { position: "absolute" },
  spatialCardGlow: { position: "absolute" },
  spatialCardSurface: {
    flex: 1, overflow: "hidden", borderRadius: 24, backgroundColor: "#1B152A",
    justifyContent: "center",
  },
  spatialCardCopy: { flexDirection: "row", alignItems: "center", gap: 8 },
  spatialSimpleTitle: { ...StyleSheet.absoluteFillObject, justifyContent: "flex-start", alignItems: "center" },
  spatialCardDetails: { position: "absolute", left: 0, right: 0, top: 0, bottom: 0, justifyContent: "center", gap: 6, paddingVertical: 12 },
  spatialCardDetailsCompact: { gap: 3, paddingVertical: 6 },
  spatialDetailIconCompact: { width: 24, height: 24, borderRadius: 8 },
  spatialCardDescription: { color: "rgba(255,255,255,0.87)", flexShrink: 1 },
  spatialCardHint: { color: "rgba(224,195,251,0.65)" },
  spatialIcon: {
    width: 40, height: 40, borderRadius: 12, borderWidth: 1,
    borderColor: "rgba(235,220,255,0.25)", backgroundColor: "rgba(105,86,147,0.30)",
    alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  spatialIconCompact: { width: 32, height: 32, borderRadius: 8 },
  spatialCardTitle: { color: WHITE, flexShrink: 1 },
  spatialFooter: { gap: 16 },
  spatialIntro: { paddingHorizontal: 8, gap: 8 },
  spatialSubtitle: { color: "rgba(235,231,247,0.73)" },
  spatialHubAction: { gap: 8 },
  spatialHubSubtitle: { color: "rgba(235,231,247,0.63)" },
  spatialHubArrow: { position: "absolute", right: 24, top: 0, bottom: 0, justifyContent: "center" },
  spatialContinue: {
    minHeight: 52, width: "100%", paddingVertical: 16, paddingHorizontal: 48,
    backgroundColor: "#FAFAFA", borderRadius: 999, alignItems: "center", justifyContent: "center",
  },
  spatialContinueText: { color: "#0B0B10" },
  pressed: { opacity: 0.88, transform: [{ scale: 0.992 }] },
  modeBackdropPhoto: { opacity: 0.48 },
  modePage: { flex: 1, alignSelf: "center" },
  modeScroll: { flex: 1, alignSelf: "center" },
  modeContent: { flexGrow: 1, justifyContent: "center", gap: 24, paddingVertical: 24 },
  modeContentCompact: { gap: 16, paddingVertical: 16 },
  modeIntro: { paddingHorizontal: 8, gap: 8 },
  modeEyebrow: { color: CYAN },
  modeTitle: { color: WHITE },
  modeHero: { position: "relative", width: "100%" },
  modeHeroSurface: { flex: 1, overflow: "hidden", backgroundColor: "#151222", justifyContent: "flex-end" },
  modeHeroCopy: { padding: 24, gap: 4 },
  modeHeroCopyCompact: { padding: 16 },
  modeHeroDescription: { color: "rgba(255,255,255,0.88)" },
  modeChoices: { gap: 16 },
  modeChoice: {
    minHeight: 76, borderRadius: 24, borderWidth: 1,
    borderColor: "rgba(209,195,244,0.17)", backgroundColor: "rgba(14,10,30,0.32)",
    paddingHorizontal: 16, paddingVertical: 16,
    flexDirection: "row", alignItems: "center", gap: 16,
  },
  modeChoiceCompact: { minHeight: 64, paddingVertical: 8, gap: 8 },
  modeChoiceActive: { borderColor: "rgba(113,200,215,0.48)", backgroundColor: "rgba(73,154,174,0.13)" },
  modeChoiceCopy: { flex: 1 },
  modeChoiceTitle: { color: WHITE },
  modeChoiceText: { color: "rgba(235,231,247,0.73)", marginTop: 4 },
  radio: {
    width: 18, height: 18, borderRadius: 999, borderWidth: 1.4,
    borderColor: "rgba(211,199,244,0.36)", flexShrink: 0,
  },
  radioActive: { borderWidth: 5, borderColor: "#73C8D7", backgroundColor: "rgba(255,255,255,0.90)" },
  modeAction: { paddingTop: 8 },
});
