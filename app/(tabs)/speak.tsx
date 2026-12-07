import { Image } from "expo-image";
import NativeMaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import { ChevronLeft, ChevronRight, Coffee, Plane, Sparkles, TrainFront, Utensils } from "lucide-react-native";
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type ReactElement } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo, PanResponder, Pressable, ScrollView, StyleSheet, useWindowDimensions, View,
  type ImageSourcePropType, type ViewProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  cancelAnimation, Easing, interpolate, runOnJS, useAnimatedReaction, useAnimatedStyle, useSharedValue, withDecay, withTiming,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { Defs, LinearGradient as SvgLinearGradient, RadialGradient, Ellipse, G, Mask, Path, Rect, Stop } from "react-native-svg";

import { AppText } from "../../components/app-text";
import { ResponsiveImmersiveBackground } from "../../components/ui/responsive-immersive-background";
import { SPATIAL_GLOW_SOURCE } from "../../components/ui/spatial-glow-texture";
import { ContentLocalizationProvider } from "../../lib/i18n/ContentLocalizationProvider";
import { useVocabularyText } from "../../lib/i18n/VocabularyTextContext";
import { useResponsiveLayout } from "../../hooks/useResponsiveLayout";

const PeripheralMaskedView = NativeMaskedView as unknown as ComponentType<ViewProps & {
  maskElement: ReactElement;
  androidRenderingMode?: "software" | "hardware";
}>;

const BACKGROUND_SOURCE = require("../../assets/images/speak.jpg");
const WHITE = "#F7F6FD";
const MUTED = "rgba(232,232,246,0.82)";
const PINK = "#F472B6";
const CYAN = "#22D3EE";
const ORANGE = "#FB923C";

type ThemeKey = "cafe" | "metro" | "restaurant" | "airport";
type GuidedLessonRoute =
  | "/lesson/cafeMissions"
  | "/lesson/metroMissions"
  | "/lesson/restaurantMissions"
  | "/lesson/aeroportMissions";
type ThemeConfig = {
  title: string;
  korean: string;
  sub: string;
  image: ImageSourcePropType;
  accent: string;
  guidedRoute: GuidedLessonRoute;
  guidedParams: { mode: "guided" };
};
const THEME_CONFIG: Record<ThemeKey, ThemeConfig> = {
  cafe: {
    title: "Café", korean: "카페", sub: "Hongdae • 14:00",
    image: require("../../assets/images/cafeIA.jpg"),
    accent: PINK, guidedRoute: "/lesson/cafeMissions", guidedParams: { mode: "guided" },
  },
  metro: {
    title: "Métro", korean: "지하철", sub: "Ligne 2 • Gangnam",
    image: require("../../assets/images/metroIA.jpg"),
    accent: CYAN, guidedRoute: "/lesson/metroMissions", guidedParams: { mode: "guided" },
  },
  restaurant: {
    title: "Restaurant", korean: "식당", sub: "Itaewon • Dîner",
    image: require("../../assets/images/restaurantIA.jpg"),
    accent: ORANGE, guidedRoute: "/lesson/restaurantMissions", guidedParams: { mode: "guided" },
  },
  airport: {
    title: "Aéroport", korean: "공항", sub: "Incheon • Arrivée",
    image: require("../../assets/images/airport.jpg"),
    accent: CYAN, guidedRoute: "/lesson/aeroportMissions", guidedParams: { mode: "guided" },
  },
};
// Café in the middle, Métro on the left and Restaurant on the right at entry.
const PUBLIC_THEME_KEYS: readonly ThemeKey[] = ["cafe", "restaurant", "airport", "metro"];
const ICONS = { cafe: Coffee, metro: TrainFront, restaurant: Utensils, airport: Plane };
const wrapIndex = (index: number) => ((index % PUBLIC_THEME_KEYS.length) + PUBLIC_THEME_KEYS.length) % PUBLIC_THEME_KEYS.length;

function circularDistance(index: number, position: number) {
  "worklet";
  // The opposite card is already invisible when it wraps to the other side.
  return (((index - position + 2) % 4) + 4) % 4 - 2;
}

export default function SpeakScreen() {
  return (
    <ContentLocalizationProvider pathname="/speak">
      <SpeakScreenContent />
    </ContentLocalizationProvider>
  );
}

function SpeakScreenContent() {
  const translate = useVocabularyText();
  const responsive = useResponsiveLayout({ maxWidth: 920 });
  const { fontScale } = useWindowDimensions();
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [carouselTouchActive, setCarouselTouchActive] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const leaving = useRef(false);

  useFocusEffect(useCallback(() => {
    leaving.current = false;
    return () => setCarouselTouchActive(false);
  }, []));

  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (mounted) setReduceMotion(value);
    }).catch(() => undefined);
    const listener = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduceMotion);
    return () => { mounted = false; listener.remove(); };
  }, []);

  const back = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)");
  };

  const openTheme = useCallback((theme: ThemeKey) => {
    if (leaving.current) return;
    leaving.current = true;
    const config = THEME_CONFIG[theme];
    // Guided missions already contain the Expressions utiles tab.
    try {
      router.push({ pathname: config.guidedRoute, params: config.guidedParams });
    } catch (error) {
      leaving.current = false;
      throw error;
    }
  }, []);

  const layout = getSpeakLayout(viewport.width, viewport.height, responsive.isLandscape, fontScale);
  const stageWidth = layout.stageWidth;
  const compact = responsive.isCompact || fontScale > 1.2 || responsive.isLandscape;
  return (
    <View style={styles.safe}>
      <ResponsiveImmersiveBackground source={BACKGROUND_SOURCE} style={styles.background} resizeMode="cover">
        <LinearGradient
          colors={["rgba(14,17,37,0.40)", "rgba(18,19,43,0.57)", "rgba(14,17,37,0.94)"]}
          locations={[0, 0.45, 1]} style={StyleSheet.absoluteFill} pointerEvents="none"
        />
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            scrollEnabled={!carouselTouchActive}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.scroll, responsive.isLandscape && styles.scrollLandscape]}
            onLayout={event => {
              const { width, height } = event.nativeEvent.layout;
              setViewport(previous => previous.width === width && previous.height === height ? previous : { width, height });
            }}
          >
            <View style={[styles.contentFrame, { maxWidth: responsive.maxWidth }, layout.split && styles.contentFrameLandscape]}>
              <View style={[styles.introFrame, { paddingHorizontal: layout.split ? 16 : responsive.horizontalPadding }, layout.split && { width: layout.introWidth, gap: 12, flexShrink: 0 }]}>
                <View style={styles.header}>
                  <Pressable accessibilityRole="button"
                    accessibilityLabel={translate("Retour à l’écran précédent")}
                    onPress={back} hitSlop={6}
                    style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
                    <ChevronLeft size={24} strokeWidth={2} color={WHITE} />
                  </Pressable>
                  <View style={styles.brandGroup}>
                    <View style={styles.brandIcon}>
                      <LinearGradient colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]} style={StyleSheet.absoluteFill} pointerEvents="none" />
                      <AppText variant="symbol" style={styles.white}>{"K"}</AppText>
                    </View>
                    <AppText variant="welcomeBrand" style={styles.white}>{"K-App"}</AppText>
                  </View>
                </View>
                <SpeakHero compact={compact} landscape={responsive.isLandscape} />
              </View>
              <View style={[styles.carouselSlot, responsive.isLandscape && styles.carouselSlotLandscape, layout.split && styles.carouselSlotSplit]}>
                {stageWidth > 0 && <Scenes
                  width={stageWidth}
                  viewportHeight={viewport.height}
                  landscape={responsive.isLandscape}
                  fontScale={fontScale}
                  reduceMotion={reduceMotion}
                  onSelectTheme={openTheme}
                  onTouchActiveChange={setCarouselTouchActive}
                />}
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ResponsiveImmersiveBackground>
    </View>
  );
}

function SpeakHero({ compact, landscape }: { compact: boolean; landscape: boolean }) {
  const translate = useVocabularyText();
  return (
    <View style={[styles.hero, landscape && { gap: 9 }]}>
      <View style={styles.eyebrow}>
        <View style={styles.marker} />
        <AppText variant="sectionLabel" style={styles.sectionText}>IMMERSION · CONVERSATION</AppText>
      </View>
      <View style={styles.titleGroup}>
        <AppText variant={landscape ? "koreanSecondary" : "koreanPrimary"} script="korean" style={styles.white}>대화</AppText>
        <AppText variant={landscape ? "spatialSelectionTitleCompact" : compact ? "welcomeTitleCompact" : "welcomeTitle"} accessibilityRole="header" style={styles.white}>Scène guidée</AppText>
        <AppText variant="bodySecondary" style={styles.muted}>Choisis un lieu, vis la situation, parle coréen.</AppText>
      </View>
      <View style={styles.heroMetaRow}>
        <View style={[styles.practicePill, landscape && { paddingVertical: 5, paddingHorizontal: 9 }]}>
          <Sparkles size={15} strokeWidth={1.8} color={PINK} />
          <AppText variant="sectionLabel" style={styles.practiceText}>PRATIQUE ORALE</AppText>
        </View>
        <View style={styles.metaRule} />
        <AppText variant="caption" style={styles.muted}>{PUBLIC_THEME_KEYS.length}{" "}{translate("scènes")}</AppText>
      </View>
    </View>
  );
}

// The safe ScrollView viewport is measured after system bars and insets.
// Wide landscape screens use two columns; narrow or enlarged-text layouts
// retain vertical scrolling rather than squeezing the introduction.
function getSpeakLayout(width: number, height: number, landscape: boolean, fontScale: number) {
  const frameWidth = Math.min(width, 920);
  const split = landscape && frameWidth >= 560 && fontScale <= 1.3;
  const introWidth = split ? Math.min(320, Math.max(195, frameWidth * 0.34)) : frameWidth;
  const availableWidth = split ? frameWidth - introWidth : frameWidth;
  const stageWidth = landscape ? Math.min(availableWidth, Math.max(280, height * 1.65)) : availableWidth;
  return { split, introWidth, stageWidth };
}

/** Size the landscape panel against the usable height, including the halo,
 * pagination and scroll padding. Very short viewports keep a readable
 * minimum and can scroll vertically instead of cropping the panel. */
function getSceneCarouselMetrics(width: number, fontScale: number, viewportHeight: number, landscape: boolean) {
  const baseWidth = Math.min(440, width * 0.60);
  const extraText = Math.max(0, fontScale - 1) * 145;
  const heightBudget = Math.max(0, Math.min((viewportHeight - 71) / 1.16, viewportHeight - 103));
  const cardHeight = landscape
    ? Math.max(230 + extraText, Math.min(420, baseWidth * 1.22, heightBudget))
    : Math.max(310, Math.min(540, baseWidth * 1.34), 310 + extraText);
  const cardWidth = landscape ? Math.min(baseWidth, cardHeight * 1.24) : baseWidth;
  const sideWidth = Math.min(204, width * 0.245, cardWidth * 0.43);
  const sideHeight = cardHeight * 0.76;
  const step = Math.max(92, width * 0.48);
  const padY = landscape ? Math.max(16, cardHeight * 0.08) : Math.max(24, cardHeight * 0.10);
  const stageHeight = cardHeight + 2 * padY;
  return { cardWidth, sideWidth, cardHeight, sideHeight, step, stageHeight, padY, compactLandscape: landscape && cardHeight < 320 };
}

type SceneMetrics = ReturnType<typeof getSceneCarouselMetrics>;

// Both the shell and its detailed content use the same local panel dimensions.
function getProjectedPanelSize(distance: number, cardWidth: number, cardHeight: number, sideWidth: number, sideHeight: number) {
  "worklet";
  return {
    width: interpolate(distance, [0, 1, 2], [cardWidth, sideWidth, sideWidth * 0.7]),
    height: interpolate(distance, [0, 1, 2], [cardHeight, sideHeight, sideHeight * 0.8]),
  };
}

const INNER_EDGE_PROFILE = [
  [0, 1], [0.10, 0.83], [0.23, 0.58], [0.40, 0.32],
  [0.60, 0.115], [0.80, 0.025], [1, 0],
] as const;

function SpatialInnerEdge({ width, height, radius, index }: {
  width: number; height: number; radius: number; index: number;
}) {
  const r = Math.min(radius, width / 2, height / 2);
  const id = (name: string) => `spatialEdge-${index}-${name}`;
  const paint = (name: string) => `url(#${id(name)})`;
  const sides = [
    { name: "top", x: r, y: 0, width: width - 2 * r, height: r, x1: 0, y1: 0, x2: 0, y2: r },
    { name: "right", x: width - r, y: r, width: r, height: height - 2 * r, x1: width, y1: 0, x2: width - r, y2: 0 },
    { name: "bottom", x: r, y: height - r, width: width - 2 * r, height: r, x1: 0, y1: height, x2: 0, y2: height - r },
    { name: "left", x: 0, y: r, width: r, height: height - 2 * r, x1: 0, y1: 0, x2: r, y2: 0 },
  ];
  const corners = [
    { name: "tl", cx: r, cy: r, d: `M ${r} 0 A ${r} ${r} 0 0 0 0 ${r} L ${r} ${r} Z` },
    { name: "tr", cx: width - r, cy: r, d: `M ${width - r} 0 A ${r} ${r} 0 0 1 ${width} ${r} L ${width - r} ${r} Z` },
    { name: "br", cx: width - r, cy: height - r, d: `M ${width} ${height - r} A ${r} ${r} 0 0 1 ${width - r} ${height} L ${width - r} ${height - r} Z` },
    { name: "bl", cx: r, cy: height - r, d: `M ${r} ${height} A ${r} ${r} 0 0 1 0 ${height - r} L ${r} ${height - r} Z` },
  ];
  // Broad, overlapping reflections from the reference, not discrete spots.
  // The lower-left arc is intentionally violet and the lower-right pearl pink.
  const lights = [
    { name: "pearlTL", cx: r * 0.65, cy: r * 0.35, rx: width * 0.32, ry: height * 0.42, color: "#FFD9F0", strength: 0.43 },
    { name: "topSoft", cx: width * 0.66, cy: 0, rx: width * 0.43, ry: height * 0.30, color: "#F5C8DF", strength: 0.19 },
    { name: "leftSoft", cx: 0, cy: height * 0.46, rx: width * 0.19, ry: height * 0.36, color: "#D8B7EE", strength: 0.13 },
    { name: "violetBL", cx: r * 0.68, cy: height - r * 0.35, rx: width * 0.37, ry: height * 0.49, color: "#C49AF8", strength: 0.53 },
    { name: "bottomSoft", cx: width * 0.52, cy: height, rx: width * 0.41, ry: height * 0.31, color: "#AFA8F0", strength: 0.16 },
    { name: "pearlBR", cx: width - r * 0.63, cy: height - r * 0.36, rx: width * 0.34, ry: height * 0.45, color: "#FFD5E3", strength: 0.46 },
    { name: "rightSoft", cx: width, cy: height * 0.31, rx: width * 0.20, ry: height * 0.40, color: "#DDB8E4", strength: 0.12 },
  ];
  return (
    <Svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} style={StyleSheet.absoluteFill}>
      <Defs>
        {sides.map(({ name, x1, y1, x2, y2 }) => (
          <SvgLinearGradient key={name} id={id(name)} gradientUnits="userSpaceOnUse"
            x1={x1} y1={y1} x2={x2} y2={y2}>
            {INNER_EDGE_PROFILE.map(([offset, opacity]) => (
              <Stop key={offset} offset={offset} stopColor="#FFFFFF" stopOpacity={opacity} />
            ))}
          </SvgLinearGradient>
        ))}
        {corners.map(({ name, cx, cy }) => (
          <RadialGradient key={name} id={id(name)} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} rx={r} ry={r}>
            {[...INNER_EDGE_PROFILE].reverse().map(([offset, opacity]) => (
              <Stop key={offset} offset={1 - offset} stopColor="#FFFFFF" stopOpacity={opacity} />
            ))}
          </RadialGradient>
        ))}
        <Mask id={id("distance")} x={0} y={0} width={width} height={height} maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
          {sides.map(({ name, x, y, width: w, height: h }) => (
            <Rect key={name} x={x} y={y} width={w} height={h} fill={paint(name)} />
          ))}
          {corners.map(({ name, d }) => <Path key={name} d={d} fill={paint(name)} />)}
        </Mask>
        {lights.map(({ name, cx, cy, rx, ry, color, strength }) => (
          <RadialGradient key={name} id={id(name)} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} rx={rx} ry={ry}>
            <Stop offset={0} stopColor={color} stopOpacity={strength} />
            <Stop offset={0.28} stopColor={color} stopOpacity={strength * 0.73} />
            <Stop offset={0.56} stopColor={color} stopOpacity={strength * 0.31} />
            <Stop offset={0.81} stopColor={color} stopOpacity={strength * 0.065} />
            <Stop offset={1} stopColor={color} stopOpacity={0} />
          </RadialGradient>
        ))}
      </Defs>
      <G mask={paint("distance")}>
        <Rect width={width} height={height} fill="#C5ADEB" opacity={0.075} />
        {lights.map(({ name }) => <Rect key={name} width={width} height={height} fill={paint(name)} />)}
      </G>
    </Svg>
  );
}

// A static alpha mask softens the actual silhouette, not just the photo.
// Its straight edges and corner arcs share the same inward falloff.
function SpatialPeripheralMask({ width, height, radius, index }: {
  width: number; height: number; radius: number; index: number;
}) {
  const r = Math.min(radius, width / 2, height / 2);
  const feather = Math.min(7.5, r * 0.42);
  const edge = (name: string) => `peripheral-${index}-${name}`;
  const paint = (name: string) => `url(#${edge(name)})`;
  const sides = [
    { name: "top", x: r, y: 0, w: width - 2 * r, h: r, x1: 0, y1: 0, x2: 0, y2: r },
    { name: "right", x: width - r, y: r, w: r, h: height - 2 * r, x1: width, y1: 0, x2: width - r, y2: 0 },
    { name: "bottom", x: r, y: height - r, w: width - 2 * r, h: r, x1: 0, y1: height, x2: 0, y2: height - r },
    { name: "left", x: 0, y: r, w: r, h: height - 2 * r, x1: 0, y1: 0, x2: r, y2: 0 },
  ];
  const corners = [
    { name: "tl", cx: r, cy: r, d: `M ${r} 0 A ${r} ${r} 0 0 0 0 ${r} L ${r} ${r} Z` },
    { name: "tr", cx: width - r, cy: r, d: `M ${width - r} 0 A ${r} ${r} 0 0 1 ${width} ${r} L ${width - r} ${r} Z` },
    { name: "br", cx: width - r, cy: height - r, d: `M ${width} ${height - r} A ${r} ${r} 0 0 1 ${width - r} ${height} L ${width - r} ${height - r} Z` },
    { name: "bl", cx: r, cy: height - r, d: `M ${r} ${height} A ${r} ${r} 0 0 1 0 ${height - r} L ${r} ${height - r} Z` },
  ];
  const profile = [[0, 0], [0.20, 0.10], [0.44, 0.41], [0.72, 0.82], [1, 1]] as const;
  const fraction = feather / r;
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Defs>
        {sides.map(({ name, x1, y1, x2, y2 }) => (
          <SvgLinearGradient key={name} id={edge(name)} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
            {profile.map(([offset, opacity]) => <Stop key={offset} offset={offset * fraction} stopColor="#FFFFFF" stopOpacity={opacity} />)}
            <Stop offset={1} stopColor="#FFFFFF" />
          </SvgLinearGradient>
        ))}
        {corners.map(({ name, cx, cy }) => (
          <RadialGradient key={name} id={edge(name)} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} rx={r} ry={r}>
            <Stop offset={0} stopColor="#FFFFFF" />
            {[...profile].reverse().map(([offset, opacity]) => <Stop key={offset} offset={1 - offset * fraction} stopColor="#FFFFFF" stopOpacity={opacity} />)}
          </RadialGradient>
        ))}
      </Defs>
      <Rect x={r} y={r} width={width - 2 * r} height={height - 2 * r} fill="#FFFFFF" />
      {sides.map(({ name, x, y, w, h }) => <Rect key={name} x={x} y={y} width={w} height={h} fill={paint(name)} />)}
      {corners.map(({ name, d }) => <Path key={name} d={d} fill={paint(name)} />)}
    </Svg>
  );
}

function SceneCard({ theme, index, position, width, metrics, selected, reduceMotion, onPress }: {
  theme: ThemeKey; index: number; position: SharedValue<number>; width: number;
  metrics: SceneMetrics; selected: boolean; reduceMotion: boolean; onPress: () => void;
}) {
  const config = THEME_CONFIG[theme];
  const translate = useVocabularyText();
  const { t } = useTranslation("onboarding");
  const Icon = ICONS[theme];
  const { cardWidth, cardHeight, sideWidth, sideHeight, stageHeight, padY, compactLandscape } = metrics;
  const radius = Math.max(19, Math.min(32, cardWidth * 0.095));
  const padX = Math.max(28, cardWidth * 0.15);
  const compact = cardWidth < 230;
  const glowPaddingX = padX, glowPaddingY = padY;
  const glowWidth = cardWidth + 2 * padX, glowHeight = cardHeight + 2 * padY;
  const cornerX = radius * 0.36, cornerY = radius * 0.25;
  const rimWidth = 0.5, rimInset = 0.48;

  // Rotate the entire panel once, including its content. Its detailed face
  // also contracts with the shell in local coordinates before the 3D rotation.
  const projection = useAnimatedStyle(() => {
    const d = circularDistance(index, position.value);
    const distance = Math.abs(d);
    const { width: w, height: h } = getProjectedPanelSize(distance, cardWidth, cardHeight, sideWidth, sideHeight);
    const x = interpolate(d, [-2, -1, 0, 1, 2], [-width * 0.83, -width * 0.39, 0, width * 0.39, width * 0.83]);
    return {
      width: w, height: h,
      left: (width - w) / 2 + x,
      top: (stageHeight - h) / 2 + Math.min(distance, 1) * 7,
      opacity: interpolate(distance, [0, 1, 1.65, 2], [1, 0.78, 0, 0]),
      zIndex: Math.round(100 - distance * 30),
      transform: [
        { perspective: Math.max(480, cardWidth * 2.2) },
        { rotateY: `${reduceMotion ? 0 : interpolate(d, [-2, -1, 0, 1, 2], [34, 30, 0, -30, -34])}deg` },
        { rotateZ: `${reduceMotion ? 0 : interpolate(d, [-2, -1, 0, 1, 2], [7, 5, 0, -5, -7])}deg` },
      ],
    };
  });
  const glowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(Math.abs(circularDistance(index, position.value)), [0, 0.22, 0.72, 2], [1, 0.85, 0, 0]),
  }));
  const detailStyle = useAnimatedStyle(() => {
    const distance = Math.abs(circularDistance(index, position.value));
    const panel = getProjectedPanelSize(distance, cardWidth, cardHeight, sideWidth, sideHeight);
    // Keep the full face laid out once. React Native scales around its center;
    // the translation aligns that center with the shrinking shell. This keeps
    // both edges inside the panel and prevents reflow or clipping mid-swipe.
    return {
      opacity: interpolate(distance, [0, 0.10, 0.43, 2], [1, 1, 0, 0]),
      transform: [
        { translateX: (panel.width - cardWidth) / 2 },
        { translateY: (panel.height - cardHeight) / 2 },
        { scaleX: panel.width / cardWidth },
        { scaleY: panel.height / cardHeight },
      ],
    };
  });
  // The simplified label appears only once the detailed face has faded out.
  // It inherits the shell perspective without the detailed face compression.
  const foldedCopyStyle = useAnimatedStyle(() => ({
    opacity: interpolate(Math.abs(circularDistance(index, position.value)), [0, 0.43, 0.76, 2], [0, 0, 1, 1]),
  }));
  const peripheralStyle = useAnimatedStyle(() => ({
    opacity: interpolate(Math.abs(circularDistance(index, position.value)), [0, 0.12, 0.65, 1, 2], [0, 0, 0.72, 1, 1]),
  }));
  const sharpSurfaceStyle = useAnimatedStyle(() => ({
    opacity: 1 - interpolate(Math.abs(circularDistance(index, position.value)), [0, 0.12, 0.65, 1, 2], [0, 0, 0.72, 1, 1]),
  }));
  // Scale a static mask and its image together with the folding panel.
  const featheredPanelStyle = useAnimatedStyle(() => {
    const panel = getProjectedPanelSize(Math.abs(circularDistance(index, position.value)), cardWidth, cardHeight, sideWidth, sideHeight);
    return { transform: [
      { translateX: (panel.width - cardWidth) / 2 },
      { translateY: (panel.height - cardHeight) / 2 },
      { scaleX: panel.width / cardWidth },
      { scaleY: panel.height / cardHeight },
    ] };
  });
  const peripheralMask = useMemo(() => (
    <View style={{ width: cardWidth, height: cardHeight }}>
      <SpatialPeripheralMask width={cardWidth} height={cardHeight} radius={radius} index={index} />
    </View>
  ), [cardWidth, cardHeight, radius, index]);
  return (
    <Animated.View style={[styles.sceneShell, projection]}>
      <Animated.View pointerEvents="none" style={[
        styles.glow,
        { left: -glowPaddingX, top: -glowPaddingY, width: glowWidth, height: glowHeight },
        glowStyle,
      ]}>
        <Image
          source={SPATIAL_GLOW_SOURCE}
          style={[StyleSheet.absoluteFill, { opacity: 0.28 }]}
          contentFit="fill"
          cachePolicy="memory"
          transition={0}
          accessible={false}
        />
        {/* A soft, localized bloom rather than another uniform outline. */}
        <Svg width="100%" height="100%" viewBox={`0 0 ${glowWidth} ${glowHeight}`} style={StyleSheet.absoluteFill}>
          <Defs>
            <RadialGradient id={`outerFlash${index}`} cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor="#F8B5EA" stopOpacity={0.37} />
              <Stop offset="0.22" stopColor="#E4A4E8" stopOpacity={0.24} />
              <Stop offset="0.48" stopColor="#C18AF1" stopOpacity={0.105} />
              <Stop offset="0.76" stopColor="#AA80E8" stopOpacity={0.026} />
              <Stop offset="1" stopColor="#AA80E8" stopOpacity={0} />
            </RadialGradient>
            <RadialGradient id={`outerReflection${index}`} cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor="#F2B1CC" stopOpacity={0.16} />
              <Stop offset="0.35" stopColor="#D994BF" stopOpacity={0.085} />
              <Stop offset="0.70" stopColor="#C48CBC" stopOpacity={0.022} />
              <Stop offset="1" stopColor="#C48CBC" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Ellipse cx={glowPaddingX + cornerX} cy={glowPaddingY + cornerY}
            rx={glowPaddingX + cornerX - 1} ry={glowPaddingY * 0.87 + cornerY}
            fill={`url(#outerFlash${index})`} />
          <Ellipse cx={glowPaddingX + cardWidth - cornerX} cy={glowPaddingY + cardHeight - cornerY}
            rx={glowPaddingX + cornerX - 1} ry={glowPaddingY * 0.78 + cornerY}
            fill={`url(#outerReflection${index})`} />
        </Svg>
      </Animated.View>
      <Pressable accessibilityRole="button"
        accessibilityLabel={t("flow.startSceneLabel", { scene: t(`scenes.${theme}.title`) })}
        accessibilityHint={translate(config.sub)}
        accessibilityState={{ selected }}
        onPress={onPress}
        style={[styles.sceneSurface, { borderRadius: radius }]}
      >
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.sharpSurface, sharpSurfaceStyle]}>
          <Image
            source={config.image}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            contentPosition="center"
            cachePolicy="memory-disk"
          />
          <LinearGradient
            colors={["rgba(17,11,30,0.08)", "transparent", "rgba(20,13,39,0.28)"]}
            locations={[0, 0.45, 1]}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, peripheralStyle]}>
          <Animated.View style={[styles.featheredPanel, { width: cardWidth, height: cardHeight }, featheredPanelStyle]}>
          <PeripheralMaskedView style={StyleSheet.absoluteFill} maskElement={peripheralMask} androidRenderingMode="hardware">
            <Image source={config.image} style={StyleSheet.absoluteFill} contentFit="cover"
              contentPosition="center" cachePolicy="memory-disk" blurRadius={2.5} />
            <LinearGradient
              colors={["rgba(17,11,30,0.14)", "rgba(18,16,35,0.10)", "rgba(20,13,39,0.33)"]}
              locations={[0, 0.45, 1]} style={StyleSheet.absoluteFill}
            />
          </PeripheralMaskedView>
          </Animated.View>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[styles.featheredPanel, { width: cardWidth, height: cardHeight }, featheredPanelStyle, glowStyle]}>
          <SpatialInnerEdge width={cardWidth} height={cardHeight} radius={radius} index={index} />
          <Svg width="100%" height="100%" viewBox={`0 0 ${cardWidth} ${cardHeight}`}>
            <Defs>
              <SvgLinearGradient id={`rim${index}`} x1="0%" y1="0%" x2="100%" y2="72%">
                <Stop offset="0" stopColor="#FFDDF2" stopOpacity={0.76} />
                <Stop offset="0.16" stopColor="#C6A7ED" stopOpacity={0.64} />
                <Stop offset="0.34" stopColor="#B49BD9" stopOpacity={0.48} />
                <Stop offset="0.55" stopColor="#BFA6E5" stopOpacity={0.66} />
                <Stop offset="0.72" stopColor="#B498CA" stopOpacity={0.42} />
                <Stop offset="0.90" stopColor="#E8B4D3" stopOpacity={0.73} />
                <Stop offset="1" stopColor="#F3C4DC" stopOpacity={0.80} />
              </SvgLinearGradient>
              {/* Gaussian-like falloff: the corner reflects light into the photo. */}
              <RadialGradient id={`innerFlash${index}`} gradientUnits="userSpaceOnUse"
                cx={cornerX} cy={cornerY} rx={cardWidth * 0.25} ry={cardHeight * 0.40}>
                <Stop offset="0" stopColor="#F4B5E4" stopOpacity={0.19} />
                <Stop offset="0.20" stopColor="#E6AFE9" stopOpacity={0.12} />
                <Stop offset="0.48" stopColor="#BF93E8" stopOpacity={0.065} />
                <Stop offset="0.76" stopColor="#A987DA" stopOpacity={0.016} />
                <Stop offset="1" stopColor="#A987DA" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient id={`innerViolet${index}`} gradientUnits="userSpaceOnUse"
                cx={radius * 0.28} cy={cardHeight - radius * 0.28} rx={cardWidth * 0.20} ry={cardHeight * 0.32}>
                <Stop offset="0" stopColor="#C697F9" stopOpacity={0.12} />
                <Stop offset="0.40" stopColor="#A985E6" stopOpacity={0.065} />
                <Stop offset="0.75" stopColor="#A985E6" stopOpacity={0.014} />
                <Stop offset="1" stopColor="#A985E6" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient id={`innerRose${index}`} gradientUnits="userSpaceOnUse"
                cx={cardWidth - cornerX} cy={cardHeight - cornerY} rx={cardWidth * 0.22} ry={cardHeight * 0.34}>
                <Stop offset="0" stopColor="#F6C0D4" stopOpacity={0.13} />
                <Stop offset="0.36" stopColor="#E7A8C9" stopOpacity={0.074} />
                <Stop offset="0.75" stopColor="#C998C0" stopOpacity={0.014} />
                <Stop offset="1" stopColor="#C998C0" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient id={`rimFlash${index}`} gradientUnits="userSpaceOnUse"
                cx={cornerX} cy={cornerY} rx={cardWidth * 0.20} ry={cardHeight * 0.32}>
                <Stop offset="0" stopColor="#FFF1FA" stopOpacity={0.99} />
                <Stop offset="0.23" stopColor="#F9D8F4" stopOpacity={0.83} />
                <Stop offset="0.52" stopColor="#E6B8FA" stopOpacity={0.34} />
                <Stop offset="0.82" stopColor="#D7B3F5" stopOpacity={0.06} />
                <Stop offset="1" stopColor="#D7B3F5" stopOpacity={0} />
              </RadialGradient>
              <RadialGradient id={`rimRose${index}`} gradientUnits="userSpaceOnUse"
                cx={cardWidth - cornerX} cy={cardHeight - cornerY} rx={cardWidth * 0.19} ry={cardHeight * 0.30}>
                <Stop offset="0" stopColor="#FFE3EB" stopOpacity={0.78} />
                <Stop offset="0.38" stopColor="#F0B9D7" stopOpacity={0.40} />
                <Stop offset="0.76" stopColor="#E1A4CE" stopOpacity={0.07} />
                <Stop offset="1" stopColor="#E1A4CE" stopOpacity={0} />
              </RadialGradient>
            </Defs>
            {[`innerFlash${index}`, `innerViolet${index}`, `innerRose${index}`].map(id => (
              <Rect key={id} x={0} y={0} width={cardWidth} height={cardHeight}
                rx={radius} fill={`url(#${id})`} />
            ))}
            {/* The thin base stays geometrically clean. Only local light
                changes its apparent thickness, with no stacked solid rims. */}
            <Rect x={rimInset} y={rimInset} width={cardWidth - rimInset * 2} height={cardHeight - rimInset * 2}
              rx={radius - rimInset} fill="none" stroke={`url(#rim${index})`} strokeWidth={rimWidth} />
            <Rect x={rimInset} y={rimInset} width={cardWidth - rimInset * 2} height={cardHeight - rimInset * 2}
              rx={radius - rimInset} fill="none" stroke={`url(#rimFlash${index})`} strokeWidth={0.92} />
            <Rect x={rimInset} y={rimInset} width={cardWidth - rimInset * 2} height={cardHeight - rimInset * 2}
              rx={radius - rimInset} fill="none" stroke={`url(#rimRose${index})`} strokeWidth={0.78} />
          </Svg>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[
          styles.details, { width: cardWidth, height: cardHeight, padding: compactLandscape ? 10 : compact ? 14 : 20 }, detailStyle,
        ]}>
          <View style={[styles.kicker, compactLandscape && { paddingVertical: 3, paddingHorizontal: 8 }]}>
            <View style={[styles.dot, { backgroundColor: config.accent }]} />
            <AppText variant="sectionLabel" style={[styles.white, styles.cardTextShadow]}>{translate("SCÈNE")}{" "}{String(index + 1).padStart(2, "0")}</AppText>
          </View>
          <View style={[styles.detailBottom, compactLandscape && { gap: 2 }]}>
            <AppText script="korean" variant={compactLandscape ? "onboardingKoreanCompact" : "koreanSecondary"} style={[{ color: config.accent }, styles.cardTextShadow]}>{config.korean}</AppText>
            <AppText variant={compactLandscape ? "spatialCardTitleCompact" : "spatialCardTitle"} style={[styles.white, styles.cardTextShadow]}>{config.title}</AppText>
            <AppText variant={compactLandscape ? "caption" : "bodySecondary"} style={[styles.muted, styles.cardTextShadow]}>{config.sub}</AppText>
            <AppText variant={compactLandscape ? "caption" : "bodySecondary"} style={[styles.description, styles.cardTextShadow, compactLandscape && { marginTop: 1 }]}>{t(`scenes.${theme}.subtitle`)}</AppText>
            <View style={[styles.actionRow, compactLandscape && { marginTop: 5 }]}>
              <View style={[styles.actionCopy, compactLandscape && { gap: 4 }]}>
                <AppText variant={compactLandscape ? "button" : "bodyStrong"} style={[styles.white, styles.cardTextShadow]}>{t("flow.guidedTitle")}</AppText>
                <LinearGradient colors={[config.accent, `${config.accent}00`]}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.actionLine} />
              </View>
              <View style={[styles.arrow, compactLandscape && { width: 28, height: 28, borderRadius: 14 }, { borderColor: `${config.accent}80`, backgroundColor: `${config.accent}24` }]}>
                <ChevronRight size={compactLandscape ? 17 : 22} strokeWidth={2} color={config.accent} />
              </View>
            </View>
          </View>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[styles.foldedCopy, compactLandscape && { bottom: 10, gap: 4 }, foldedCopyStyle]}>
          <View style={[styles.foldedIcon, compactLandscape && { width: 28, height: 28 }]}><Icon size={compactLandscape ? 17 : 20} strokeWidth={1.7} color={WHITE} /></View>
          <AppText variant="caption" lineContract="twoLines" align="center" maxFontSizeMultiplier={1.3} style={[styles.white, styles.cardTextShadow]}>{config.title}</AppText>
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

function Scenes({ width, fontScale, viewportHeight, landscape, reduceMotion, onSelectTheme, onTouchActiveChange }: {
  width: number; fontScale: number; viewportHeight: number; landscape: boolean; reduceMotion: boolean;
  onSelectTheme: (theme: ThemeKey) => void; onTouchActiveChange: (active: boolean) => void;
}) {
  const { t } = useTranslation("onboarding");
  const position = useSharedValue(0);
  const dragging = useSharedValue(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const metrics = getSceneCarouselMetrics(width, fontScale, viewportHeight, landscape);
  const config = useRef({ step: metrics.step, reduceMotion });
  config.current = { step: metrics.step, reduceMotion };
  const drag = useRef<{ start: number; originX: number; step: number; latest: number } | null>(null);
  const notifyIndex = useCallback((index: number) => setActiveIndex(wrapIndex(index)), []);

  useAnimatedReaction(
    () => Math.round(position.value),
    (current, previous) => { if (current !== previous) runOnJS(notifyIndex)(current); },
    [notifyIndex],
  );

  const settle = useCallback((target: number) => {
    cancelAnimation(position);
    position.value = config.current.reduceMotion ? target : withTiming(target, { duration: 230, easing: Easing.out(Easing.cubic) });
  }, [position]);

  // Keep the responder stable even when the visible index or layout changes.
  const pan = useMemo(() => PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, gesture) =>
      Math.abs(gesture.dx) > 5 && Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.2,
    onPanResponderGrant: (_, gesture) => {
      dragging.value = true;
      cancelAnimation(position);
      const start = position.value;
      drag.current = { start, originX: gesture.dx, step: config.current.step, latest: start };
      onTouchActiveChange(true);
    },
    onPanResponderMove: (_, gesture) => {
      const session = drag.current;
      if (!session) return;
      session.latest = session.start - (gesture.dx - session.originX) / session.step;
      position.value = session.latest;
    },
    onPanResponderRelease: (_, gesture) => {
      const session = drag.current;
      drag.current = null;
      dragging.value = false;
      onTouchActiveChange(false);
      if (!session) return;
      const current = session.latest;
      position.value = current;
      const velocity = Math.max(-7, Math.min(7, -gesture.vx * 1000 / session.step));
      if (config.current.reduceMotion || Math.abs(velocity) < 0.35) {
        settle(Math.round(current));
        return;
      }
      position.value = withDecay({ velocity, deceleration: 0.99 }, finished => {
        if (finished && !dragging.value) {
          position.value = withTiming(Math.round(position.value), { duration: 220, easing: Easing.out(Easing.cubic) });
        }
      });
    },
    onPanResponderTerminate: () => {
      const session = drag.current;
      drag.current = null;
      dragging.value = false;
      onTouchActiveChange(false);
      if (session) settle(Math.round(session.latest));
    },
    onPanResponderTerminationRequest: () => false,
    onShouldBlockNativeResponder: () => true,
  }), [position, dragging, settle, onTouchActiveChange]);

  useEffect(() => () => {
    cancelAnimation(position);
    dragging.value = false;
  }, [position, dragging]);

  const targetFor = (index: number) => index + 4 * Math.round((position.value - index) / 4);
  const openCard = (index: number, theme: ThemeKey) => {
    if (drag.current !== null) return;
    // A tap on any visible card opens its mission list immediately.
    cancelAnimation(position);
    position.value = targetFor(index);
    onSelectTheme(theme);
  };

  return (
    <View style={styles.carousel}>
      <View style={[styles.stage, { width, height: metrics.stageHeight }]} {...pan.panHandlers}>
        {PUBLIC_THEME_KEYS.map((theme, index) => (
          <SceneCard key={theme} theme={theme} index={index} width={width}
            position={position} metrics={metrics} selected={activeIndex === index}
            reduceMotion={reduceMotion} onPress={() => openCard(index, theme)} />
        ))}
      </View>
      <View style={styles.pagination}>
        {PUBLIC_THEME_KEYS.map((theme, index) => (
          <Pressable key={theme} accessibilityRole="button"
            accessibilityLabel={t("flow.chooseSceneLabel", { scene: t(`scenes.${theme}.title`) })}
            accessibilityState={{ selected: activeIndex === index }}
            onPress={() => settle(targetFor(index))}
            style={styles.paginationTouch}>
            <View style={[styles.paginationDot, activeIndex === index && { backgroundColor: THEME_CONFIG[theme].accent, width: 9, height: 9 }]} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0E1125" },
  background: { flex: 1 },
  safeArea: { flex: 1 },
  scroll: { flexGrow: 1, paddingTop: 12, paddingBottom: 32 },
  scrollLandscape: { paddingTop: 12, paddingBottom: 12 },
  contentFrame: { flexGrow: 1, width: "100%", alignSelf: "center" },
  contentFrameLandscape: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
  introFrame: { gap: 24 },
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  backButton: { width: 44, height: 44, borderRadius: 16, borderWidth: 1, borderColor: "rgba(226,232,248,0.19)", backgroundColor: "rgba(118,116,161,0.20)", alignItems: "center", justifyContent: "center" },
  brandGroup: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  brandIcon: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: "rgba(198,146,238,0.45)", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  pressed: { opacity: 0.78 },
  white: { color: WHITE },
  muted: { color: MUTED },
  hero: { gap: 16 },
  eyebrow: { flexDirection: "row", alignItems: "center", gap: 10 },
  marker: { width: 3, height: 18, borderRadius: 2, backgroundColor: PINK, flexShrink: 0 },
  sectionText: { color: "#E5E3F3", flexShrink: 1 },
  titleGroup: { gap: 4 },
  heroMetaRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 12 },
  practicePill: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 8, paddingHorizontal: 13, borderRadius: 22, borderWidth: 1, borderColor: "rgba(244,114,182,0.45)", backgroundColor: "rgba(244,114,182,0.10)", maxWidth: "100%" },
  practiceText: { color: "#F5B7E9", flexShrink: 1 },
  metaRule: { width: 1, height: 18, backgroundColor: "rgba(226,232,248,0.23)" },
  carouselSlot: { flexGrow: 1, justifyContent: "center", paddingTop: 20, paddingBottom: 12 },
  carouselSlotLandscape: { paddingTop: 0, paddingBottom: 0, alignItems: "center" },
  carouselSlotSplit: { flex: 1, minWidth: 0 },
  carousel: { width: "100%", alignItems: "center" },
  stage: { position: "relative", overflow: "hidden" },
  sceneShell: { position: "absolute", overflow: "visible" },
  glow: { position: "absolute" },
  sceneSurface: { flex: 1, overflow: "hidden", backgroundColor: "transparent" },
  sharpSurface: { backgroundColor: "#1B152A" },
  featheredPanel: { position: "absolute", left: 0, top: 0 },
  cardTextShadow: { textShadowColor: "rgba(0,0,0,0.78)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2.5 },
  details: { position: "absolute", top: 0, left: 0, justifyContent: "space-between", flexShrink: 0 },
  kicker: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 7, borderWidth: 1, borderColor: "rgba(226,232,248,0.28)", backgroundColor: "rgba(15,13,28,0.60)", borderRadius: 20, paddingVertical: 6, paddingHorizontal: 10 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  detailBottom: { gap: 4 },
  description: { color: "#E1DDEA", marginTop: 4 },
  actionRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 12 },
  actionCopy: { flex: 1, minWidth: 0, gap: 8 },
  actionLine: { height: 2, borderRadius: 2 },
  arrow: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  foldedCopy: { position: "absolute", left: 5, right: 5, bottom: 20, gap: 6, alignItems: "center" },
  foldedIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: "rgba(120,116,161,0.24)", borderColor: "rgba(226,232,248,0.24)", borderWidth: 1, alignItems: "center", justifyContent: "center" },
  pagination: { flexDirection: "row", alignItems: "center", justifyContent: "center", marginTop: 3 },
  paginationTouch: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  paginationDot: { width: 7, height: 7, borderRadius: 5, backgroundColor: "rgba(185,180,216,0.42)" },
});
