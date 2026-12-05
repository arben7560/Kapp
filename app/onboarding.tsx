import { ResponsiveImmersiveImage } from "../components/ui/responsive-immersive-image";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { BookOpen, ChevronLeft, Coffee, MoveRight, Plane, TrainFront, Utensils } from "lucide-react-native";
import { useEffect, useMemo, useRef, useState } from "react";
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
  cancelAnimation, Easing, interpolate, useAnimatedStyle, useSharedValue, withTiming,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import { AppText } from "../components/app-text";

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

function SceneBackground({ dimmed = false }: { dimmed?: boolean }) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <ResponsiveImmersiveImage
        source={SCENE_BACKGROUND}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        contentPosition="center"
      />
      <LinearGradient
        colors={[
          dimmed ? "rgba(2,3,10,0.42)" : "rgba(2,3,10,0.04)",
          dimmed ? "rgba(2,3,10,0.62)" : "rgba(2,3,10,0.06)",
          "rgba(2,3,10,0.28)",
          "rgba(2,3,10,0.64)",
        ]}
        locations={[0, 0.34, 0.68, 1]}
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
  const animatedStyle = useAnimatedStyle(() => {
    const d = (((index - position.value + 1.5) % 4) + 4) % 4 - 1.5;
    const distance = Math.abs(d);
    const y = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5],
      [-0.40, -0.275, 0, 0.285, 0.475, 0.62]) * stageHeight;
    const x = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5],
      [0.065, 0.028, 0, 0.01, 0.05, 0.09]) * stageWidth;
    const scale = interpolate(distance, [0, 1, 2, 2.5], [1, 0.77, 0.62, 0.53]);
    const opacity = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5], [0, 0.66, 1, 0.65, 0.48, 0]);
    const tilt = interpolate(d, [-1.5, -1, 0, 1, 2, 2.5], [9, 6, 3, -4, -5, -7]);
    return {
      opacity,
      zIndex: Math.round(100 - distance * 30),
      transform: [
        { translateX: reduceMotion ? 0 : x },
        { translateY: y },
        { perspective: 900 },
        { rotateX: `${reduceMotion ? 0 : -d * 4}deg` },
        { rotateY: `${reduceMotion ? 0 : -7 + distance * 2}deg` },
        { rotateZ: `${reduceMotion ? 0 : tilt}deg` },
        { scale },
      ],
    };
  });
  const activeStyle = useAnimatedStyle(() => {
    const d = (((index - position.value + 1.5) % 4) + 4) % 4 - 1.5;
    return { opacity: Math.max(0, 1 - Math.abs(d)) };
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
      <Animated.View pointerEvents="none" style={[styles.spatialCardGlow, activeStyle]}>
        <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <Defs>
            <RadialGradient id={`cardGlow${index}`} cx="31%" cy="52%" rx="64%" ry="54%">
              <Stop offset="0" stopColor="#A478FF" stopOpacity={0.62} />
              <Stop offset="0.53" stopColor="#8954DA" stopOpacity={0.34} />
              <Stop offset="1" stopColor="#8954DA" stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Rect width="100" height="100" fill={`url(#cardGlow${index})`} />
        </Svg>
      </Animated.View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("flow.chooseSceneLabel", { scene: copy.title })}
        accessibilityState={{ selected }}
        onPress={onPress}
        style={styles.spatialCardSurface}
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
          colors={["#171226", "rgba(17,13,31,0.93)", "rgba(16,12,25,0.52)", "rgba(13,10,23,0.10)"]}
          locations={[0, 0.31, 0.59, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={["rgba(17,11,30,0.12)", "transparent", "rgba(20,13,39,0.46)"]}
          locations={[0, 0.45, 1]}
          style={StyleSheet.absoluteFill}
        />
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.spatialActiveBorder, activeStyle]}>
          <LinearGradient
            colors={["rgba(218,160,240,0.40)", "transparent", "rgba(133,83,238,0.28)"]}
            locations={[0, 0.31, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.9, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
        <View style={[styles.spatialCardCopy, { paddingHorizontal: compact ? 16 : 24 }]}>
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
        </View>
      </Pressable>
    </Animated.View>
  );
}

function SpatialCarousel({
  selectedScene, onSelect, width, height, reduceMotion,
}: {
  selectedScene: SceneKey; onSelect: (scene: SceneKey) => void;
  width: number; height: number; reduceMotion: boolean;
}) {
  const position = useSharedValue(SPATIAL_ORDER.findIndex((scene) => scene.key === selectedScene));
  const settled = useRef(SPATIAL_ORDER.findIndex((scene) => scene.key === selectedScene));
  const dragStart = useRef(settled.current);
  const step = Math.max(48, height * 0.26);
  const cardWidth = Math.min(width * 0.76, height * 0.76, 420);
  const cardHeight = Math.min(cardWidth * 0.50, height * 0.34);
  const selectAt = (index: number) => {
    settled.current = index;
    position.value = reduceMotion ? index : withTiming(index, {
      duration: 330, easing: Easing.out(Easing.cubic),
    });
    onSelect(SPATIAL_ORDER[wrapIndex(index)].key);
  };
  const selectCard = (index: number) => {
    const delta = wrapIndex(index - wrapIndex(settled.current) + 1) - 1;
    selectAt(settled.current + delta);
  };
  const pan = PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, gesture) =>
      Math.abs(gesture.dy) > 7 && Math.abs(gesture.dy) > Math.abs(gesture.dx) * 1.2,
    onPanResponderGrant: () => {
      cancelAnimation(position);
      dragStart.current = position.value;
    },
    onPanResponderMove: (_, gesture) => {
      position.value = dragStart.current - Math.min(1.25, Math.max(-1.25, gesture.dy / step));
    },
    onPanResponderRelease: (_, gesture) => {
      const travel = -gesture.dy / step;
      const velocity = Math.max(-0.45, Math.min(0.45, -gesture.vy * 0.23));
      const projected = Math.round(dragStart.current + travel + velocity);
      const origin = Math.round(dragStart.current);
      selectAt(Math.max(origin - 1, Math.min(origin + 1, projected)));
    },
    onPanResponderTerminate: () => selectAt(Math.round(position.value)),
    onPanResponderTerminationRequest: () => false,
  });
  return (
    <View style={[styles.spatialStage, { width, height }]} {...pan.panHandlers}>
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
  const [selectedMode, setSelectedMode] = useState<ModeKey>("guided");
  const [reduceMotion, setReduceMotion] = useState(false);
  const [footerHeight, setFooterHeight] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [measuredWidth, setMeasuredWidth] = useState(0);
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
  const stageWidth = measuredWidth || contentWidth;
  const viewportHeight = Math.max(0, height - insets.top - insets.bottom);
  const isHdPlusNarrow = availableWidth <= 370;
  const largeText = fontScale > 1.25;
  const compact = availableWidth < 360 || viewportHeight < 660 || largeText;
  const verticalPadding = compact ? 16 : 24;
  const headerEstimate = headerHeight || 48;
  const footerEstimate = footerHeight || (compact ? 192 : 224);
  const availableStage = viewportHeight - headerEstimate - footerEstimate - verticalPadding * 2 - 16;
  const stageHeight = Math.max(220, Math.min(560, availableStage));
  const needsScroll = availableStage < 220 || largeText;

  const selectedSceneData = useMemo(
    () => SCENES.find((scene) => scene.key === selectedScene) ?? SCENES[0],
    [selectedScene],
  );
  const selectedCopy = t(`scenes.${selectedSceneData.key}`, { returnObjects: true });
  const selectScene = (scene: SceneKey) => {
    if (scene !== selectedScene) {
      setSelectedScene(scene);
      void lightTap();
    }
  };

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
    return (
      <View style={styles.screen}>
        <StatusBar
          barStyle="light-content"
        />
        <SceneBackground dimmed />
        <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
          <View
            style={[styles.modePage, { paddingHorizontal: horizontalPadding }]}
          >
            <ScrollView
              style={styles.modeScroll}
              contentContainerStyle={[
                styles.modeContent,
                isHdPlusNarrow && styles.modeContentCompact,
              ]}
              showsVerticalScrollIndicator={false}
            >
              <AppText script={uiScript} variant="sectionLabel" style={styles.modeEyebrow}>
                {t("flow.chosen")}
              </AppText>
              <AppText
                script={uiScript}
                variant={
                  isHdPlusNarrow ? "onboardingTitleCompact" : "screenTitle"
                }
                style={styles.modeTitle}
              >
                {selectedCopy.title}
              </AppText>
              <AppText script={uiScript} variant="body" style={styles.modeSubtitle}>
                {t("flow.approach")}
              </AppText>

              <View
                style={[
                  styles.modeHero,
                  isHdPlusNarrow && styles.modeHeroCompact,
                ]}
              >
                <Image
                  source={selectedSceneData.image}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                />
                <LinearGradient
                  colors={["transparent", "rgba(2,3,7,0.94)"]}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.modeHeroCopy}>
                  <AppText
                    script={uiScript}
                    variant="sectionLabel"
                    style={{ color: selectedSceneData.accent }}
                  >
                    {selectedCopy.eyebrow}
                  </AppText>
                  <AppText script={uiScript} variant="cardTitle" style={styles.modeHeroTitle}>
                    {selectedCopy.title}
                  </AppText>
                </View>
              </View>

              <View
                style={[
                  styles.modeChoices,
                  isHdPlusNarrow && styles.modeChoicesCompact,
                ]}
              >
                <Pressable
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selectedMode === "guided" }}
                  onPress={async () => {
                    await lightTap();
                    setSelectedMode("guided");
                  }}
                  style={[
                    styles.modeChoice,
                    isHdPlusNarrow && styles.modeChoiceCompact,
                    selectedMode === "guided" && styles.modeChoiceActive,
                  ]}
                >
                  <View style={styles.modeChoiceCopy}>
                    <AppText
                      script={uiScript}
                      variant={isHdPlusNarrow ? "bodyStrong" : "cardTitle"}
                      style={styles.modeChoiceTitle}
                    >
                      {t("flow.guidedTitle")}
                    </AppText>
                    <AppText
                      script={uiScript}
                      variant="bodySecondary"
                      style={styles.modeChoiceText}
                    >
                      {t("flow.guidedDescription")}
                    </AppText>
                  </View>
                  <View
                    style={[
                      styles.radio,
                      selectedMode === "guided" && styles.radioActive,
                    ]}
                  />
                </Pressable>

                <Pressable
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selectedMode === "text" }}
                  onPress={async () => {
                    await lightTap();
                    setSelectedMode("text");
                  }}
                  style={[
                    styles.modeChoice,
                    isHdPlusNarrow && styles.modeChoiceCompact,
                    selectedMode === "text" && styles.modeChoiceActive,
                  ]}
                >
                  <View style={styles.modeChoiceCopy}>
                    <AppText
                      script={uiScript}
                      variant={isHdPlusNarrow ? "bodyStrong" : "cardTitle"}
                      style={styles.modeChoiceTitle}
                    >
                      {t("flow.textTitle")}
                    </AppText>
                    <AppText
                      script={uiScript}
                      variant="bodySecondary"
                      style={styles.modeChoiceText}
                    >
                      {t("flow.textDescription")}
                    </AppText>
                  </View>
                  <View
                    style={[
                      styles.radio,
                      selectedMode === "text" && styles.radioActive,
                    ]}
                  />
                </Pressable>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={finish}
                style={({ pressed }) => [
                  styles.modePrimary,
                  isHdPlusNarrow && styles.modePrimaryCompact,
                  pressed && styles.pressed,
                ]}
              >
                <LinearGradient
                  colors={["#E65D9D", "#8C426C", "#3F263A"]}
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 0.5 }}
                  style={StyleSheet.absoluteFill}
                />
                <AppText script={uiScript} variant="button" style={styles.buttonText}>
                  {t("flow.start")}
                </AppText>
                <MoveRight size={19} color={WHITE} strokeWidth={2.2} />
              </Pressable>

              <Pressable
                accessibilityRole="button"
                onPress={async () => {
                  await lightTap();
                  setStep("scene");
                }}
                style={styles.modeBack}
              >
                <AppText script={uiScript} variant="button" style={styles.modeBackText}>
                  {t("flow.back")}
                </AppText>
              </Pressable>
            </ScrollView>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  const sceneContent = (
    <View
      style={[styles.spatialPage, { width: contentWidth, paddingVertical: verticalPadding }]}
      onLayout={(event) => setMeasuredWidth(event.nativeEvent.layout.width)}
    >
      <View style={styles.spatialHeader} onLayout={(event) => setHeaderHeight(event.nativeEvent.layout.height)}>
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
      <View style={styles.spatialCarouselSlot}>
        <SpatialCarousel
          selectedScene={selectedScene} onSelect={selectScene}
          width={stageWidth} height={stageHeight} reduceMotion={reduceMotion}
        />
      </View>
      <View style={styles.spatialFooter} onLayout={(event) => setFooterHeight(event.nativeEvent.layout.height)}>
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
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t("flow.hubLabel")}
            accessibilityHint={t("flow.hubHint")}
            onPress={openHub}
            style={({ pressed }) => [styles.spatialHub, pressed && styles.pressed]}
          >
            <BookOpen size={20} color={WHITE} strokeWidth={1.7} />
            <AppText script={uiScript} variant="bodyStrong" style={styles.spatialWhite}>
              {t("flow.hubTitle")}
            </AppText>
            <View style={styles.spatialDivider} />
            <AppText script={uiScript} variant="bodySecondary" style={styles.spatialHubSubtitle}>
              {t("flow.hubSubtitle")}
            </AppText>
          </Pressable>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("flow.startSceneLabel", { scene: selectedCopy.title })}
          onPress={openMode}
          style={({ pressed }) => [styles.spatialContinue, pressed && styles.pressed]}
        >
          <AppText script={uiScript} variant="welcomeButton" align="center" style={styles.spatialContinueText}>
            {t("flow.continue")}
          </AppText>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.spatialScreen}>
      <StatusBar hidden />
      <SpatialBackground />
      <SafeAreaView style={styles.safe} edges={["top", "bottom", "left", "right"]}>
        <ScrollView
          style={styles.spatialScroll}
          contentContainerStyle={styles.spatialScrollContent}
          scrollEnabled={needsScroll}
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
  spatialCardGlow: { position: "absolute", left: -32, right: -32, top: -32, bottom: -32 },
  spatialCardSurface: {
    flex: 1, overflow: "hidden", borderRadius: 24, borderWidth: 1,
    borderColor: "rgba(193,175,224,0.15)", backgroundColor: "#1B152A",
    justifyContent: "center",
  },
  spatialActiveBorder: { borderWidth: 1, borderRadius: 23, borderColor: "rgba(219,180,255,0.76)", overflow: "hidden" },
  spatialCardCopy: { flexDirection: "row", alignItems: "center", gap: 8 },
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
  spatialHub: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 48 },
  spatialDivider: { width: 1, height: 16, backgroundColor: "rgba(231,224,248,0.23)" },
  spatialHubSubtitle: { flex: 1, color: "rgba(235,231,247,0.63)" },
  spatialContinue: {
    minHeight: 52, width: "100%", paddingVertical: 16, paddingHorizontal: 16,
    backgroundColor: "#FAFAFA", borderRadius: 999, alignItems: "center", justifyContent: "center",
  },
  spatialContinueText: { color: "#0B0B10" },
  screen: { flex: 1, backgroundColor: "#02030A" },
  pressed: { opacity: 0.88, transform: [{ scale: 0.992 }] },
  modeContentCompact: { paddingTop: 12, paddingBottom: 12 },
  modeHeroCompact: { height: 140, marginTop: 14 },
  modeChoicesCompact: { gap: 8, marginTop: 12 },
  modeChoiceCompact: { minHeight: 76, paddingHorizontal: 14, paddingVertical: 10, gap: 10 },
  modePrimaryCompact: { minHeight: 52, marginTop: 14 },
  buttonText: { color: WHITE, textAlign: "center" },
  modePage: { flex: 1, width: "100%", maxWidth: 620, alignSelf: "center" },
  modeScroll: { flex: 1 },
  modeContent: { paddingTop: 24, paddingBottom: 18 },
  modeEyebrow: { color: CYAN, marginBottom: 10 },
  modeTitle: { color: WHITE },
  modeSubtitle: { color: "rgba(255,255,255,0.66)", marginTop: 7 },
  modeHero: {
    height: 170,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    marginTop: 24,
    justifyContent: "flex-end",
  },
  modeHeroCopy: { padding: 18 },
  modeHeroTitle: { color: WHITE, marginTop: 3 },
  modeChoices: { gap: 12, marginTop: 18 },
  modeChoice: {
    minHeight: 88,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.11)",
    backgroundColor: "rgba(4,6,12,0.72)",
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  modeChoiceActive: {
    borderColor: "rgba(112,174,184,0.62)",
    backgroundColor: "rgba(19,38,46,0.76)",
  },
  modeChoiceCopy: { flex: 1 },
  modeChoiceTitle: { color: WHITE },
  modeChoiceText: { color: "rgba(255,255,255,0.58)", marginTop: 3 },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 999,
    borderWidth: 1.4,
    borderColor: "rgba(255,255,255,0.36)",
  },
  radioActive: {
    borderWidth: 5,
    borderColor: CYAN,
    backgroundColor: "rgba(255,255,255,0.90)",
  },
  modePrimary: {
    minHeight: 58,
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    marginTop: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  modeBack: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
  },
  modeBackText: { color: "rgba(255,255,255,0.58)" },
});
