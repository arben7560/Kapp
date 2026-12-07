import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import { ChevronLeft, ChevronRight, Coffee, Plane, Sparkles, TrainFront, Utensils } from "lucide-react-native";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo, PanResponder, Pressable, ScrollView, StyleSheet, useWindowDimensions, View,
  type ImageSourcePropType,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  cancelAnimation, Easing, interpolate, runOnJS, useAnimatedReaction, useAnimatedStyle, useSharedValue, withDecay, withTiming,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { Defs, LinearGradient as SvgLinearGradient, Rect, Stop } from "react-native-svg";

import { AppText } from "../../components/app-text";
import { ResponsiveImmersiveBackground } from "../../components/ui/responsive-immersive-background";
import { ResponsiveCardBackground } from "../../components/ui/responsive-card-background";
import { SPATIAL_GLOW_SOURCE } from "../../components/ui/spatial-glow-texture";
import { ContentLocalizationProvider } from "../../lib/i18n/ContentLocalizationProvider";
import { useVocabularyText } from "../../lib/i18n/VocabularyTextContext";
import { useResponsiveLayout } from "../../hooks/useResponsiveLayout";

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
  const foldedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(Math.abs(circularDistance(index, position.value)), [0, 0.30, 0.68, 2], [0, 0, 1, 1]),
  }));
  return (
    <Animated.View style={[styles.sceneShell, projection]}>
      <Animated.View pointerEvents="none" style={[
        styles.glow, { width: cardWidth + 2 * padX, height: cardHeight + 2 * padY, left: -padX, top: -padY }, glowStyle,
      ]}>
        <Image source={SPATIAL_GLOW_SOURCE}
          style={[StyleSheet.absoluteFill, { opacity: 0.72 }]}
          contentFit="fill" cachePolicy="memory" transition={0} accessible={false} />
      </Animated.View>
      <Pressable accessibilityRole="button"
        accessibilityLabel={t("flow.startSceneLabel", { scene: t(`scenes.${theme}.title`) })}
        accessibilityHint={translate(config.sub)}
        accessibilityState={{ selected }}
        onPress={onPress}
        style={[styles.sceneSurface, { borderRadius: radius }]}
      >
        <ResponsiveCardBackground source={config.image} resizeMode="cover" style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={["rgba(12,10,26,0.12)", "rgba(14,11,28,0.08)", "rgba(14,11,28,0.55)", "#151222"]}
          locations={[0, 0.37, 0.66, 1]} style={StyleSheet.absoluteFill} pointerEvents="none"
        />
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, foldedStyle]}>
          <LinearGradient colors={["rgba(17,19,39,0.30)", "rgba(17,19,39,0.10)", "rgba(17,19,39,0.78)"]}
            locations={[0, 0.38, 1]} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, styles.foldedRim, { borderRadius: radius, borderColor: `${config.accent}58` }]} />
        </Animated.View>
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, glowStyle]}>
          <Svg width="100%" height="100%" viewBox={`0 0 ${cardWidth} ${cardHeight}`} preserveAspectRatio="none">
            <Defs>
              <SvgLinearGradient id={`speakRim${index}`} x1="0%" y1="0%" x2="100%" y2="72%">
                <Stop offset="0" stopColor="#FFE0F4" stopOpacity={0.98} />
                <Stop offset="0.22" stopColor="#BA96F5" stopOpacity={0.95} />
                <Stop offset="0.52" stopColor="#8D78AE" stopOpacity={0.65} />
                <Stop offset="0.82" stopColor={config.accent} stopOpacity={0.78} />
                <Stop offset="1" stopColor="#E4B0D5" stopOpacity={0.85} />
              </SvgLinearGradient>
            </Defs>
            <Rect x={0.325} y={0.325} width={cardWidth - 0.65} height={cardHeight - 0.65}
              rx={radius - 0.325} fill="none" stroke={`url(#speakRim${index})`} strokeWidth={0.65} />
          </Svg>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[
          styles.details, { width: cardWidth, height: cardHeight, padding: compactLandscape ? 10 : compact ? 14 : 20 }, detailStyle,
        ]}>
          <View style={[styles.kicker, compactLandscape && { paddingVertical: 3, paddingHorizontal: 8 }]}>
            <View style={[styles.dot, { backgroundColor: config.accent }]} />
            <AppText variant="sectionLabel" style={styles.white}>{translate("SCÈNE")}{" "}{String(index + 1).padStart(2, "0")}</AppText>
          </View>
          <View style={[styles.detailBottom, compactLandscape && { gap: 2 }]}>
            <AppText script="korean" variant={compactLandscape ? "onboardingKoreanCompact" : "koreanSecondary"} style={{ color: config.accent }}>{config.korean}</AppText>
            <AppText variant={compactLandscape ? "sectionTitle" : "featureTitle"} style={styles.white}>{config.title}</AppText>
            <AppText variant={compactLandscape ? "caption" : "bodySecondary"} style={styles.muted}>{config.sub}</AppText>
            <AppText variant={compactLandscape ? "caption" : "bodySecondary"} style={[styles.description, compactLandscape && { marginTop: 1 }]}>{t(`scenes.${theme}.subtitle`)}</AppText>
            <View style={[styles.actionRow, compactLandscape && { marginTop: 5 }]}>
              <View style={[styles.actionCopy, compactLandscape && { gap: 4 }]}>
                <AppText variant={compactLandscape ? "button" : "bodyStrong"} style={styles.white}>{t("flow.guidedTitle")}</AppText>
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
          <AppText variant="caption" lineContract="twoLines" align="center" maxFontSizeMultiplier={1.3} style={styles.white}>{config.title}</AppText>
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
  sceneSurface: { flex: 1, overflow: "hidden", backgroundColor: "#151222" },
  foldedRim: { borderWidth: StyleSheet.hairlineWidth },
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
