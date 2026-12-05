import { usePedagogicalLayout } from "../../../hooks/usePedagogicalLayout";
import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { Volume2 } from "lucide-react-native";
import { AppBackButton } from "../../../components/ui/app-back-button";
import * as Speech from "@/lib/speechPlayback";
import React, { useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  Platform,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { AppText } from "../../../components/app-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSpeechLifecycle } from "../../../hooks/useSpeechLifecycle";
import { ABSOLUTE_FILL } from "../../../constants/layout";

const BACKGROUND_SOURCE = require("../../../assets/images/seoul-hub-bg.jpg");

// --- DESIGN SYSTEM ---
const PINK = "#E69CCF";
const CYAN = "#74DDEE";
const PURPLE = "#B8A0F4";
const MUTED = "rgba(232,232,246,0.82)";

// --- DATA ---
const MOOD_ESSENTIALS = [
  {
    id: "1",
    kr: "기분이 좋아요",
    roman: "gibuni joayo",
    fr: "Je me sens bien",
  },
  {
    id: "2",
    kr: "조금 피곤해요",
    roman: "jogeum pigonhaeyo",
    fr: "Je suis fatigué",
  },
  { id: "3", kr: "긴장돼요", roman: "ginjangdwaeyo", fr: "Je suis nerveux" },
  {
    id: "4",
    kr: "마음이 편해요",
    roman: "maeumi pyeonhaeyo",
    fr: "Je suis apaisé",
  },
];

const PERSONALITY = [
  { id: "p1", kr: "차분한 편이에요", fr: "Plutôt calme", accent: PURPLE },
  { id: "p2", kr: "조용한 편이에요", fr: "Plutôt discret", accent: CYAN },
  { id: "p3", kr: "낯을 좀 가려요", fr: "Un peu réservé", accent: PINK },
];

const CONTEXT_PHRASES = [
  {
    id: "c1",
    kr: "오늘은 기분이 좀 좋아요",
    fr: "Aujourd'hui je me sens bien.",
    accent: CYAN,
  },
  {
    id: "c2",
    kr: "처음에는 좀 긴장돼요",
    fr: "Au début je suis nerveux.",
    accent: PURPLE,
  },
  {
    id: "c3",
    kr: "낯을 좀 가리지만 친해지면 괜찮아요",
    fr: "Réservé, mais ça va après.",
    accent: PINK,
  },
];

// --- UTILS ---
const triggerHaptic = () =>
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
const speakKo = (text: string) => {
  Speech.stop();
  Speech.speak(text, { language: "ko-KR", rate: 0.9 });
};

export default function EmotionCyber() {
  const pedagogicalFrame = usePedagogicalLayout();
  useSpeechLifecycle();
  const [wordIndex, setWordIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const currentMood = MOOD_ESSENTIALS[wordIndex];

  const animateChange = (direction: number) => {
    triggerHaptic();
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: direction * 25,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (direction === 1)
        setWordIndex((prev) => (prev + 1) % MOOD_ESSENTIALS.length);
      else
        setWordIndex(
          (prev) =>
            (prev - 1 + MOOD_ESSENTIALS.length) % MOOD_ESSENTIALS.length,
        );

      slideAnim.setValue(direction * -25);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          easing: Easing.out(Easing.back(1)),
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
      />
      <ResponsiveImmersiveBackground
        source={BACKGROUND_SOURCE}
        style={ABSOLUTE_FILL}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
        <SafeAreaView style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.scrollContent, Platform.OS === "web" && pedagogicalFrame]}
          >
            {/* Header Navigation */}
            <View style={styles.topNav}>
              <AppBackButton />
              <View style={styles.navTitleWrap}>
                <AppText variant="cardTitle" style={styles.navTitle}>Neural Mood Map</AppText>
              </View>
            </View>

            <View style={styles.heroSection}>
              <AppText variant="welcomeTitle" style={styles.heroTitle}>Émotions</AppText>
              <View style={styles.neonBar} />
            </View>

            {/* --- MAIN INTERACTIVE EMOTION CARD --- */}
            <View style={styles.mainCardContainer}>
              <BlurView intensity={20} tint="dark" style={styles.glassCard}>
                <LinearGradient
                  colors={["rgba(168,85,247,0.15)", "transparent"]}
                  style={ABSOLUTE_FILL}
                />

                <View style={styles.cardHeader}>
                  <View style={styles.liveTag}>
                    <View style={styles.liveDot} />
                    <AppText variant="label" style={styles.liveText}>EMOTIVE SCANNER</AppText>
                  </View>
                  <AppText variant="caption" style={styles.counterText}>
                    {wordIndex + 1} / {MOOD_ESSENTIALS.length}
                  </AppText>
                </View>

                <View style={styles.cardBody}>
                  <Pressable
                    style={styles.navBtn}
                    onPress={() => animateChange(-1)}
                  >
                    <BlurView intensity={20} style={styles.navBtnBlur}>
                      <AppText variant="symbol" style={styles.navBtnText}>‹</AppText>
                    </BlurView>
                  </Pressable>

                  <Animated.View
                    style={[
                      styles.wordContent,
                      {
                        opacity: fadeAnim,
                        transform: [{ translateX: slideAnim }],
                      },
                    ]}
                  >
                    <AppText variant="koreanPrimary" script="korean" style={styles.krBig}>{currentMood.kr}</AppText>
                    <AppText variant="caption" style={styles.romanBig}>{currentMood.roman}</AppText>
                    <AppText variant="cardTitle" style={styles.frBig}>{currentMood.fr}</AppText>
                  </Animated.View>

                  <Pressable
                    style={styles.navBtn}
                    onPress={() => animateChange(1)}
                  >
                    <BlurView intensity={20} style={styles.navBtnBlur}>
                      <AppText variant="symbol" style={styles.navBtnText}>›</AppText>
                    </BlurView>
                  </Pressable>
                </View>

                <Pressable
                  style={({ pressed }) => [
                    styles.bigPlayBtn,
                    pressed && { opacity: 0.8 },
                  ]}
                  onPress={() => {
                    triggerHaptic();
                    speakKo(currentMood.kr);
                  }}
                >
                  <LinearGradient
                    colors={[PURPLE, PINK]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.playGradient}
                  >
                    <AppText variant="button" style={styles.playBtnText}>ÉCOUTER</AppText>
                  </LinearGradient>
                </Pressable>
              </BlurView>
            </View>

            {/* --- TAGS PILLS --- */}
            <View style={styles.pillsRow}>
              <View style={[styles.pill, { borderColor: PINK }]}>
                <AppText variant="label" style={[styles.pillText, { color: PINK }]}>Premium</AppText>
              </View>
              <View style={[styles.pill, { borderColor: CYAN }]}>
                <AppText variant="label" style={[styles.pillText, { color: CYAN }]}>
                  Oral Naturel
                </AppText>
              </View>
              <View style={[styles.pill, { borderColor: PURPLE }]}>
                <AppText variant="label" style={[styles.pillText, { color: PURPLE }]}>
                  Introspectif
                </AppText>
              </View>
            </View>

            {/* --- PERSONALITY SECTION --- */}
            <AppText variant="sectionLabel" style={styles.sectionLabel}>PERSONNALITÉ & TENDANCES</AppText>
            {PERSONALITY.map((item) => (
              <Pressable
                key={item.id}
                style={styles.phraseItem}
                onPress={() => {
                  triggerHaptic();
                  speakKo(item.kr);
                }}
              >
                <BlurView intensity={14} tint="dark" style={styles.phraseBlur}>
                  <View
                    style={[
                      styles.phraseAccentLine,
                      { backgroundColor: item.accent },
                    ]}
                  />
                  <View style={styles.phraseTextContainer}>
                    <AppText variant="koreanSecondary" script="korean" style={styles.phraseKr}>{item.kr}</AppText>
                    <AppText variant="bodySecondary" style={styles.phraseFr}>{item.fr}</AppText>
                  </View>
                  <View
                    style={[styles.miniPlayIcon, { borderColor: item.accent }]}
                  >
                    <Volume2 size={20} color={item.accent} strokeWidth={1.8} />
                  </View>
                </BlurView>
              </Pressable>
            ))}

            {/* --- CONTEXT PHRASES SECTION --- */}
            <AppText variant="sectionLabel" style={[styles.sectionLabel, { marginTop: 20 }]}>
              MINI PHRASES RÉELLES
            </AppText>
            {CONTEXT_PHRASES.map((item) => (
              <Pressable
                key={item.id}
                style={styles.phraseItem}
                onPress={() => {
                  triggerHaptic();
                  speakKo(item.kr);
                }}
              >
                <BlurView intensity={14} tint="dark" style={styles.phraseBlur}>
                  <View
                    style={[
                      styles.phraseAccentLine,
                      { backgroundColor: item.accent },
                    ]}
                  />
                  <View style={styles.phraseTextContainer}>
                    <AppText variant="koreanSecondary" script="korean" style={styles.phraseKr}>
                      {item.kr}
                    </AppText>
                    <AppText variant="bodySecondary" style={styles.phraseFr}>{item.fr}</AppText>
                  </View>
                </BlurView>
              </Pressable>
            ))}

            <View style={{ height: 80 }} />
          </ScrollView>
        </SafeAreaView>
      </ResponsiveImmersiveBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0E1125" },
  overlay: {
    ...ABSOLUTE_FILL,
    backgroundColor: "rgba(14,17,37,0.62)",
  },
  scrollContent: { paddingHorizontal: 20, paddingTop: 12 },

  // Header
  topNav: {
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 30,
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(185,183,227,0.32)",
  },
  backArrow: { color: "#fff", marginTop: -2 },
  navEyebrow: {
    color: PINK,
  },
  navTitleWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  navTitle: { color: "#fff", opacity: 0.8 },

  // Hero
  heroSection: { marginBottom: 24 },
  heroTitle: {
    color: "#fff",
  },
  neonBar: {
    width: 50,
    height: 4,
    backgroundColor: PURPLE,
    borderRadius: 2,
    shadowColor: PURPLE,
    shadowRadius: 12,
    shadowOpacity: 0.8,
  },

  // Main Card
  mainCardContainer: { marginBottom: 25 },
  glassCard: {
    borderRadius: 24,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(185,183,227,0.32)",
    backgroundColor: "rgba(21,24,44,0.75)",
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  liveTag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: PURPLE },
  liveText: { color: "#fff"},
  counterText: { color: MUTED},

  cardBody: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 15,
  },
  navBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(185,183,227,0.32)",
  },
  navBtnBlur: { flex: 1, alignItems: "center", justifyContent: "center" },
  navBtnText: { color: "#fff"},

  wordContent: { flex: 1, minWidth: 0, alignItems: "center" },
  krBig: {
    color: "#fff",
    textAlign: "center",
  },
  romanBig: {
    color: PURPLE,
    marginTop: 6,
  },
  frBig: { color: MUTED, marginTop: 4, textAlign: "center" },

  bigPlayBtn: {
    height: 58,
    borderRadius: 20,
    overflow: "hidden",
    marginTop: 25,
  },
  playGradient: { flex: 1, alignItems: "center", justifyContent: "center" },
  playBtnText: {
    color: "#fff",
  },

  // Pills
  pillsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 40,
    flexWrap: "wrap",
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    backgroundColor: "rgba(255,255,255,0.03)",
  },
  pillText: { },

  // Phrases
  sectionLabel: {
    color: "rgba(255,255,255,0.3)",
    marginBottom: 15,
  },
  phraseItem: {
    marginBottom: 12,
    borderRadius: 20,
    backgroundColor: "rgba(22,25,46,0.84)",
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(185,183,227,0.32)",
  },
  phraseBlur: { flexDirection: "row", alignItems: "center", padding: 14, gap: 8 },
  phraseAccentLine: {
    width: StyleSheet.hairlineWidth,
    height: "100%",
    borderRadius: 2,
    position: "absolute",
    left: 0,
  },
  phraseTextContainer: { flex: 1, minWidth: 0 },
  phraseKr: { color: "#fff"},
  phraseFr: { color: MUTED, marginTop: 3 },
  miniPlayIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    flexShrink: 0,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(185,160,235,0.12)",
  },
});
