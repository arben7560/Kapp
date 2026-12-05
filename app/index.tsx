import { ResponsiveImmersiveImage } from "../components/ui/responsive-immersive-image";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient as ExpoLinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  RadialGradient,
  Stop,
} from "react-native-svg";

import { AppText } from "../components/app-text";
import { LanguageSelectionScreen } from "../components/language-selection-screen";
import { useAppLanguage } from "../lib/i18n/LanguageProvider";
import { shouldOfferLanguageSelection } from "../lib/i18n/firstRun";

const HERO_IMAGE = require("../assets/images/hero.jpg");

const BACKGROUND = "#000000";
const CYAN = "#39DDF2";
const BLUE = "#3994F6";
const VIOLET = "#745BFF";
const HERO_BG = "#050508";
const HERO_TEXT = "rgba(255,255,255,0.98)";

const AnimatedView = Animated.View;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function LogoGradientDefs() {
  return (
    <Defs>
      <LinearGradient id="kGradient" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor={CYAN} />
        <Stop offset="0.5" stopColor={BLUE} />
        <Stop offset="1" stopColor={VIOLET} />
      </LinearGradient>
    </Defs>
  );
}

function GlowLayer() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 120 132">
      <Defs>
        <RadialGradient id="glow" cx="50%" cy="72%" r="50%">
          <Stop offset="0" stopColor="#377EFF" stopOpacity={0.34} />
          <Stop offset="0.42" stopColor="#315DEB" stopOpacity={0.15} />
          <Stop offset="1" stopColor="#315DEB" stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Ellipse cx="55" cy="99" rx="48" ry="31" fill="url(#glow)" />
    </Svg>
  );
}

function VerticalBarLayer() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 120 132">
      <LogoGradientDefs />
      <Path d="M16 8 H34 V124 H16 Z" fill="url(#kGradient)" />
    </Svg>
  );
}

function UpperBranchLayer() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 120 132">
      <LogoGradientDefs />
      <Path
        d="M45 58 L78 9 H102 L63 58 L50 69 L45 68 Z"
        fill="url(#kGradient)"
      />
    </Svg>
  );
}

function LowerBranchLayer() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 120 132">
      <LogoGradientDefs />
      <Path
        d="M45 60
           C61 61 77 67 88 77
           C100 88 106 104 107 124
           H84
           C83 106 78 93 69 84
           C62 77 54 74 45 73
           Z"
        fill="url(#kGradient)"
      />
    </Svg>
  );
}

function DotLayer() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 120 132">
      <LogoGradientDefs />
      <Circle cx="47" cy="91" r="9.5" fill="url(#kGradient)" />
    </Svg>
  );
}

type KSymbolProps = {
  size: number;
  glowOpacity: Animated.Value;
  barOpacity: Animated.Value;
  barTranslate: Animated.Value;
  upperOpacity: Animated.Value;
  upperTranslate: Animated.Value;
  lowerOpacity: Animated.Value;
  lowerTranslate: Animated.Value;
  dotOpacity: Animated.Value;
  dotScale: Animated.Value;
};

function KSymbol({
  size,
  glowOpacity,
  barOpacity,
  barTranslate,
  upperOpacity,
  upperTranslate,
  lowerOpacity,
  lowerTranslate,
  dotOpacity,
  dotScale,
}: KSymbolProps) {
  const symbolHeight = size * 1.1;

  return (
    <View
      collapsable={false}
      style={[
        styles.symbolContainer,
        {
          width: size,
          height: symbolHeight,
        },
      ]}
    >
      <AnimatedView
        pointerEvents="none"
        style={[styles.symbolLayer, { opacity: glowOpacity }]}
      >
        <GlowLayer />
      </AnimatedView>

      <AnimatedView
        pointerEvents="none"
        style={[
          styles.symbolLayer,
          {
            opacity: barOpacity,
            transform: [{ translateY: barTranslate }],
          },
        ]}
      >
        <VerticalBarLayer />
      </AnimatedView>

      <AnimatedView
        pointerEvents="none"
        style={[
          styles.symbolLayer,
          {
            opacity: upperOpacity,
            transform: [{ translateX: upperTranslate }],
          },
        ]}
      >
        <UpperBranchLayer />
      </AnimatedView>

      <AnimatedView
        pointerEvents="none"
        style={[
          styles.symbolLayer,
          {
            opacity: lowerOpacity,
            transform: [{ translateX: lowerTranslate }],
          },
        ]}
      >
        <LowerBranchLayer />
      </AnimatedView>

      <AnimatedView
        pointerEvents="none"
        style={[
          styles.symbolLayer,
          {
            opacity: dotOpacity,
            transform: [{ scale: dotScale }],
          },
        ]}
      >
        <DotLayer />
      </AnimatedView>
    </View>
  );
}

function HeroBackground() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <ResponsiveImmersiveImage
        source={HERO_IMAGE}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        contentPosition="center"
      />
      <ExpoLinearGradient
        colors={[
          "rgba(8,10,20,0.28)",
          "rgba(8,10,20,0.20)",
          "rgba(8,10,20,0.08)",
          "rgba(8,10,20,0.26)",
          "rgba(8,10,20,0.78)",
        ]}
        locations={[0, 0.28, 0.63, 0.82, 1]}
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

function HeroEntryScreen({
  onboardingCompleted: _onboardingCompleted,
}: {
  onboardingCompleted: boolean;
}) {
  const { t, i18n } = useTranslation("onboarding");
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  const continueLabel = t("hero.choose");
  const continueHint = t("hero.chooseHint");
  const { width, height, fontScale } = useWindowDimensions();

  // Layout in logical units; no device-specific reference or pixel density.
  const horizontalPadding = Math.round(Math.min(32, Math.max(20, width * 0.065)));
  const contentWidth = Math.min(520, Math.max(0, width - horizontalPadding * 2));
  const compact = contentWidth < 310 || height < 620;
  const titleVariant = compact
    ? "welcomeTitleCompact"
    : contentWidth >= 400
      ? "welcomeTitleWide"
      : "welcomeTitle";
  const titleWidth = compact ? 218 : contentWidth >= 400 ? 310 : 254;
  const compactHeight = height < 620 || fontScale > 1.3;
  const fade = useMemo(() => new Animated.Value(0), []);
  const translateY = useMemo(() => new Animated.Value(12), []);
  const isLeaving = useRef(false);

  useEffect(() => {
    const entrance = Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 760,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: Platform.OS !== "web",
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 760,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: Platform.OS !== "web",
      }),
    ]);
    entrance.start();
    return () => entrance.stop();
  }, [fade, translateY]);

  const openOnboarding = () => {
    if (isLeaving.current) return;
    isLeaving.current = true;
    Animated.sequence([
      Animated.timing(fade, {
        toValue: 0,
        duration: 420,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: Platform.OS !== "web",
      }),
      Animated.delay(80),
    ]).start(({ finished }) => {
      if (finished) {
        router.replace("/onboarding");
      } else {
        isLeaving.current = false;
      }
    });
  };

  return (
    <View style={styles.heroScreen}>
      <StatusBar hidden />
      <HeroBackground />
      <SafeAreaView
        style={[styles.heroSafe, { paddingHorizontal: horizontalPadding }]}
        edges={["top", "bottom", "left", "right"]}
      >
        <AnimatedView
          style={[
            styles.heroPage,
            { opacity: fade, transform: [{ translateY }] },
          ]}
        >
          <ScrollView
            style={styles.heroScroll}
            contentContainerStyle={[
              styles.heroScrollContent,
              {
                paddingTop: compactHeight ? 20 : Math.round(Math.min(54, height * 0.065)),
                paddingBottom: compactHeight ? 18 : Math.round(Math.min(34, height * 0.04)),
              },
            ]}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={styles.heroTopRow}>
              <View style={styles.heroBrandIcon}>
                <ExpoLinearGradient
                  colors={["rgba(244,114,182,0.28)", "rgba(12,15,28,0.68)"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.heroBrandGradient}
                />
                <AppText variant="symbol" style={styles.heroBrandLetter}>
                  {"K"}
                </AppText>
              </View>
              <AppText variant="welcomeBrand" style={styles.heroBrandName}>
                {"K-App"}
              </AppText>
            </View>

            <View style={[styles.heroUpperSpace, compactHeight && styles.heroSpaceCompact]} />

            <View style={styles.heroCopy}>
              <View style={styles.heroEyebrowRow}>
                <View style={styles.heroAccent} />
                <AppText
                  script={uiScript}
                  variant="sectionLabel"
                  style={styles.heroEyebrow}
                >
                  {t("hero.badge")}
                </AppText>
              </View>
              <AppText
                script={uiScript}
                accessibilityRole="header"
                variant={titleVariant}
                lineContract="fluid"
                style={[styles.heroBigTitle, uiScript === "latin" && fontScale <= 1.15 && { maxWidth: titleWidth }]}
              >
                {t("hero.welcome")}
              </AppText>
              <AppText
                script={uiScript}
                variant="body"
                style={styles.heroSubtitle}
              >
                {t("hero.subtitle")}
              </AppText>
            </View>

            <View style={[styles.heroLowerSpace, compactHeight && styles.heroSpaceCompact]} />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={continueLabel}
              accessibilityHint={continueHint}
              hitSlop={6}
              onPress={openOnboarding}
              style={({ pressed }) => [
                styles.heroPrimaryButton,
                pressed && styles.heroPressed,
              ]}
            >
              <AppText
                script={uiScript}
                variant="welcomeButton"
                align="center"
                style={styles.heroPrimaryText}
              >
                {continueLabel}
              </AppText>
            </Pressable>
          </ScrollView>
        </AnimatedView>
      </SafeAreaView>
    </View>
  );
}

export default function SplashScreenPage() {
  const { preference } = useAppLanguage();
  const { returnToWelcome } = useLocalSearchParams<{ returnToWelcome?: string }>();
  const isWelcomeReturn = returnToWelcome === "1";
  const [devLanguageConfirmed, setDevLanguageConfirmed] = useState(isWelcomeReturn);
  const [onboardingCompleted, setOnboardingCompleted] = useState<
    boolean | null
  >(null);

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem("kapp_onboarding_completed")
      .then((value) => {
        if (active) setOnboardingCompleted(value === "true");
      })
      .catch((error) => {
        console.warn("Unable to read the onboarding state.", error);
        // A failed read must not impose a new first-run flow on an existing user.
        if (active) setOnboardingCompleted(true);
      });
    return () => {
      active = false;
    };
  }, []);
  const { width, height } = useWindowDimensions();
  const hasShownHero = useRef(false);
  const [showHero, setShowHero] = useState(isWelcomeReturn);

  const contentOpacity = useMemo(() => new Animated.Value(1), []);
  const glowOpacity = useMemo(() => new Animated.Value(0), []);
  const barOpacity = useMemo(() => new Animated.Value(0), []);
  const barTranslate = useMemo(() => new Animated.Value(12), []);
  const upperOpacity = useMemo(() => new Animated.Value(0), []);
  const upperTranslate = useMemo(() => new Animated.Value(16), []);
  const lowerOpacity = useMemo(() => new Animated.Value(0), []);
  const lowerTranslate = useMemo(() => new Animated.Value(18), []);
  const dotOpacity = useMemo(() => new Animated.Value(0), []);
  const dotScale = useMemo(() => new Animated.Value(0.45), []);
  const wordmarkOpacity = useMemo(() => new Animated.Value(0), []);
  const wordmarkTranslate = useMemo(() => new Animated.Value(12), []);
  const taglineOpacity = useMemo(() => new Animated.Value(0), []);
  const taglineTranslate = useMemo(() => new Animated.Value(7), []);

  const isTablet = width >= 768;
  const contentWidth = isTablet
    ? clamp(width * 0.46, 390, 520)
    : clamp(width * 0.78, 290, 430);

  const symbolSize = clamp(contentWidth * 0.214, 70, 103);
  const wordmarkSize = clamp(contentWidth * 0.132, 38, 56);
  const taglineSize = clamp(contentWidth * 0.0263, 8.0, 11.4);
  const isShortScreen = height < 650;

  useEffect(() => {
    if (isWelcomeReturn) {
      setShowHero(true);
      setDevLanguageConfirmed(true);
      return;
    }
    let mounted = true;
    let animation: Animated.CompositeAnimation | null = null;
    let reducedMotionTimer: ReturnType<typeof setTimeout> | null = null;

    const revealHero = () => {
      if (!mounted || hasShownHero.current) return;
      hasShownHero.current = true;
      setShowHero(true);
    };

    const run = async () => {
      const reduceMotion =
        await AccessibilityInfo.isReduceMotionEnabled().catch(() => false);

      if (!mounted) return;

      if (reduceMotion) {
        glowOpacity.setValue(0.65);
        barOpacity.setValue(1);
        barTranslate.setValue(0);
        upperOpacity.setValue(1);
        upperTranslate.setValue(0);
        lowerOpacity.setValue(1);
        lowerTranslate.setValue(0);
        dotOpacity.setValue(1);
        dotScale.setValue(1);
        wordmarkOpacity.setValue(1);
        wordmarkTranslate.setValue(0);
        taglineOpacity.setValue(1);
        taglineTranslate.setValue(0);

        reducedMotionTimer = setTimeout(revealHero, 900);
        return;
      }

      animation = Animated.sequence([
        Animated.delay(140),

        Animated.parallel([
          Animated.timing(glowOpacity, {
            toValue: 0.82,
            duration: 500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.timing(barOpacity, {
            toValue: 1,
            duration: 390,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.timing(barTranslate, {
            toValue: 0,
            duration: 430,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
        ]),

        Animated.parallel([
          Animated.timing(upperOpacity, {
            toValue: 1,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.timing(upperTranslate, {
            toValue: 0,
            duration: 460,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.sequence([
            Animated.delay(55),
            Animated.parallel([
              Animated.timing(lowerOpacity, {
                toValue: 1,
                duration: 430,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: Platform.OS !== "web",
              }),
              Animated.timing(lowerTranslate, {
                toValue: 0,
                duration: 470,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: Platform.OS !== "web",
              }),
            ]),
          ]),
        ]),

        Animated.parallel([
          Animated.timing(dotOpacity, {
            toValue: 1,
            duration: 220,
            easing: Easing.out(Easing.quad),
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.spring(dotScale, {
            toValue: 1,
            damping: 13,
            stiffness: 180,
            mass: 0.72,
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.timing(wordmarkOpacity, {
            toValue: 1,
            duration: 500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.timing(wordmarkTranslate, {
            toValue: 0,
            duration: 500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
        ]),

        Animated.parallel([
          Animated.timing(taglineOpacity, {
            toValue: 1,
            duration: 400,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.timing(taglineTranslate, {
            toValue: 0,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: Platform.OS !== "web",
          }),
          Animated.timing(glowOpacity, {
            toValue: 0.48,
            duration: 650,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: Platform.OS !== "web",
          }),
        ]),

        Animated.delay(560),

        Animated.timing(contentOpacity, {
          toValue: 0,
          duration: 420,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: Platform.OS !== "web",
        }),
        // Keep the black canvas visible for a few frames before the hero screen
        // takes over, preventing a bright intermediate frame.
        Animated.delay(80),
      ]);

      animation.start(({ finished }) => {
        if (finished) revealHero();
      });
    };

    void run();

    return () => {
      mounted = false;
      animation?.stop();
      if (reducedMotionTimer) clearTimeout(reducedMotionTimer);
    };
  }, [
    isWelcomeReturn,
    barOpacity,
    barTranslate,
    dotOpacity,
    dotScale,
    glowOpacity,
    lowerOpacity,
    lowerTranslate,
    contentOpacity,
    taglineOpacity,
    taglineTranslate,
    upperOpacity,
    upperTranslate,
    wordmarkOpacity,
    wordmarkTranslate,
  ]);

  if (showHero) {
    if (
      (__DEV__ && !devLanguageConfirmed) ||
      shouldOfferLanguageSelection({ preference })
    ) {
      return (
        <LanguageSelectionScreen
          onComplete={() => setDevLanguageConfirmed(true)}
        />
      );
    }
    if (onboardingCompleted === null) return <View style={styles.screen} />;
    return <HeroEntryScreen onboardingCompleted={onboardingCompleted} />;
  }

  return (
    <View style={styles.screen}>
      <StatusBar hidden />

      <AnimatedView
        pointerEvents="none"
        accessible
        accessibilityRole="image"
        accessibilityLabel="K-App. Learn Korean. Experience Korea."
        style={[
          styles.brandBlock,
          { opacity: contentOpacity },
          {
            width: contentWidth,
            transform: [{ translateY: isShortScreen ? -8 : -16 }],
          },
        ]}
      >
        <View style={styles.brandRow}>
          <KSymbol
            size={symbolSize}
            glowOpacity={glowOpacity}
            barOpacity={barOpacity}
            barTranslate={barTranslate}
            upperOpacity={upperOpacity}
            upperTranslate={upperTranslate}
            lowerOpacity={lowerOpacity}
            lowerTranslate={lowerTranslate}
            dotOpacity={dotOpacity}
            dotScale={dotScale}
          />

          <AnimatedView
            style={[
              styles.wordmarkWrap,
              {
                opacity: wordmarkOpacity,
                transform: [{ translateX: wordmarkTranslate }],
              },
            ]}
          >
            <Text
              numberOfLines={1}
              allowFontScaling={false}
              style={[
                styles.wordmark,
                {
                  fontSize: wordmarkSize,
                  lineHeight: wordmarkSize * 1.08,
                },
              ]}
            >
              K-App
            </Text>
          </AnimatedView>
        </View>

        <AnimatedView
          style={[
            styles.tagline,
            {
              opacity: taglineOpacity,
              transform: [{ translateY: taglineTranslate }],
            },
          ]}
        >
          <Text
            allowFontScaling={false}
            numberOfLines={1}
            style={[
              styles.taglineText,
              styles.taglineCyan,
              { fontSize: taglineSize },
            ]}
          >
            LEARN KOREAN.
          </Text>
          <Text
            allowFontScaling={false}
            numberOfLines={1}
            style={[
              styles.taglineText,
              styles.taglineViolet,
              { fontSize: taglineSize },
            ]}
          >
            EXPERIENCE KOREA.
          </Text>
        </AnimatedView>
      </AnimatedView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BACKGROUND,
    alignItems: "center",
    justifyContent: "center",
  },
  brandBlock: {
    alignItems: "center",
    justifyContent: "center",
  },
  brandRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  symbolContainer: {
    position: "relative",
    flexShrink: 0,
    overflow: "visible",
  },
  symbolLayer: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  wordmarkWrap: {
    marginLeft: 12,
    flexShrink: 1,
    justifyContent: "center",
    alignSelf: "center",
  },
  wordmark: {
    color: "#FFFFFF",
    fontFamily: "Outfit_300Light",
    fontWeight: "300",
    letterSpacing: -1.15,
  },
  tagline: {
    marginTop: 7,
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  taglineText: {
    fontFamily: "Outfit_500Medium",
    letterSpacing: 2.15,
    lineHeight: 16,
  },
  taglineCyan: {
    color: "#43D7E9",
  },
  taglineViolet: {
    color: "#977BFF",
  },

  heroScreen: {
    flex: 1,
    backgroundColor: HERO_BG,
  },
  heroSafe: {
    flex: 1,
  },
  heroPage: {
    flex: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
  },
  heroScroll: {
    flex: 1,
  },
  heroScrollContent: {
    flexGrow: 1,
    width: "100%",
  },
  heroTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  heroBrandIcon: {
    width: 32,
    height: 32,
    borderRadius: 9,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(244,174,205,0.54)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroBrandGradient: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  heroBrandLetter: {
    color: HERO_TEXT,
  },
  heroBrandName: {
    color: HERO_TEXT,
  },
  heroUpperSpace: {
    flex: 0.30,
    minHeight: 32,
  },
  heroCopy: {
    paddingHorizontal: 8,
    alignItems: "flex-start",
  },
  heroEyebrowRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
  },
  heroAccent: {
    width: 2,
    height: 14,
    borderRadius: 1,
    backgroundColor: "#F472B6",
  },
  heroEyebrow: {
    color: "rgba(255,255,255,0.76)",
    flexShrink: 1,
  },
  heroBigTitle: {
    color: HERO_TEXT,
  },
  heroSubtitle: {
    color: "rgba(255,255,255,0.78)",
    marginTop: 12,
    maxWidth: 390,
  },
  heroLowerSpace: {
    flex: 0.70,
    minHeight: 32,
  },
  heroSpaceCompact: {
    minHeight: 16,
  },
  heroPrimaryButton: {
    width: "100%",
    minHeight: 52,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: 999,
    backgroundColor: "#FAFAFA",
    alignItems: "center",
    justifyContent: "center",
  },
  heroPrimaryText: {
    color: "#0B0B10",
  },
  heroPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.99 }],
  },
});
