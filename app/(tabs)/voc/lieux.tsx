import { usePedagogicalLayout } from "../../../hooks/usePedagogicalLayout";
import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { Volume2 } from "lucide-react-native";
import { AppBackButton } from "../../../components/ui/app-back-button";
import * as Speech from "@/lib/speechPlayback";
import React, { useEffect, useRef, useState } from "react";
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
import { AppMixedText, AppText } from "../../../components/app-text";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSpeechLifecycle } from "../../../hooks/useSpeechLifecycle";
import { ABSOLUTE_FILL } from "../../../constants/layout";

const BACKGROUND_SOURCE = require("../../../assets/images/seoul-hub-bg.jpg");

// --- DESIGN SYSTEM ---
const PINK = "#E69CCF";
const CYAN = "#74DDEE";
const AMBER = "#F1BE89";
const MUTED = "rgba(232,232,246,0.82)";

// --- DATA ---
const ESSENTIALS = [
  { id: "1", kr: "건물", roman: "geonmul", fr: "bâtiment" },
  { id: "2", kr: "가게", roman: "gage", fr: "magasin" },
  { id: "3", kr: "카페", roman: "kape", fr: "café" },
  { id: "4", kr: "식당", roman: "sikdang", fr: "restaurant" },
  { id: "5", kr: "편의점", roman: "pyeonuijeom", fr: "supérette" },
  { id: "6", kr: "병원", roman: "byeongwon", fr: "hôpital" },
  { id: "7", kr: "약국", roman: "yakguk", fr: "pharmacie" },
  { id: "8", kr: "호텔", roman: "hotel", fr: "hôtel" },
];

const PHRASES = [
  { id: "p1", kr: "여기 어디예요?", fr: "On est où, ici ?", accent: PINK },
  {
    id: "p2",
    kr: "화장실이 어디예요?",
    fr: "Où sont les toilettes ?",
    accent: CYAN,
  },
  { id: "p3", kr: "이 건물 1층에 있어요.", fr: "C’est au RDC.", accent: AMBER },
];

const QUIZ_ITEMS = [
  {
    id: "q1",
    prompt: "Quel mot veut dire “sous-sol” ?",
    say: "지하",
    choices: ["지하", "2층"],
    correctIndex: 0,
  },
];

// --- UTILS ---
const triggerHaptic = () =>
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
const speakKo = (text: string) => {
  Speech.stop();
  Speech.speak(text, { language: "ko-KR", rate: 0.9 });
};

export default function BuildingsCyber() {
  const pedagogicalFrame = usePedagogicalLayout();
  useSpeechLifecycle();
  const [wordIndex, setWordIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const scanAnim = useRef(new Animated.Value(0)).current;

  const currentWord = ESSENTIALS[wordIndex];

  // Animation du scanner
  useEffect(() => {
    const startScan = () => {
      scanAnim.setValue(0);
      Animated.loop(
        Animated.sequence([
          Animated.timing(scanAnim, {
            toValue: 1,
            duration: 3000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      ).start();
    };
    startScan();
  }, []);

  const translateYScan = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-10, 120],
  });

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
        setWordIndex((prev) => (prev + 1) % ESSENTIALS.length);
      else
        setWordIndex(
          (prev) => (prev - 1 + ESSENTIALS.length) % ESSENTIALS.length,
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
            {/* Navigation Header */}
            <View style={styles.topNav}>
              <AppBackButton />
              <View style={styles.navTitleWrap}>
                <AppText variant="cardTitle" style={styles.navTitle}>Exploration</AppText>
              </View>
            </View>

            <View style={styles.heroSection}>
              <AppText variant="welcomeTitle" style={styles.heroTitle}>Lieux</AppText>
              <View style={styles.neonBar} />
            </View>

            {/* --- MAIN INTERACTIVE WORD CARD --- */}
            <View style={styles.mainCardContainer}>
              <BlurView intensity={20} tint="dark" style={styles.glassCard}>
                <LinearGradient
                  colors={["rgba(255,255,255,0.12)", "transparent"]}
                  style={ABSOLUTE_FILL}
                />

                <View style={styles.cardHeader}>
                  <View style={styles.liveTag}>
                    <View style={styles.liveDot} />
                    <AppText variant="label" style={styles.liveText}>URBAN SCANNER</AppText>
                  </View>
                  <AppText variant="caption" style={styles.counterText}>
                    {wordIndex + 1} / {ESSENTIALS.length}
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

                  {/* Word Area with Scanner Effect */}
                  <View style={styles.wordArea}>
                    {/* Scanner Visual Brackets */}
                    <View style={[styles.corner, styles.topLeft]} />
                    <View style={[styles.corner, styles.topRight]} />
                    <View style={[styles.corner, styles.bottomLeft]} />
                    <View style={[styles.corner, styles.bottomRight]} />

                    {/* Animated Scan Line */}
                    <Animated.View
                      style={[
                        styles.scanLine,
                        { transform: [{ translateY: translateYScan }] },
                      ]}
                    />

                    <Animated.View
                      style={[
                        styles.wordContent,
                        {
                          opacity: fadeAnim,
                          transform: [{ translateX: slideAnim }],
                        },
                      ]}
                    >
                      <AppText variant="koreanPrimary" script="korean" style={styles.krBig}>{currentWord.kr}</AppText>
                      <AppText variant="caption" style={styles.romanBig}>{currentWord.roman}</AppText>
                      <AppText variant="cardTitle" style={styles.frBig}>{currentWord.fr}</AppText>
                    </Animated.View>
                  </View>

                  <Pressable
                    style={styles.navBtn}
                    onPress={() => animateChange(1)}
                  >
                    <BlurView intensity={20} style={styles.navBtnBlur}>
                      <AppText variant="symbol" style={styles.navBtnText}>›</AppText>
                    </BlurView>
                  </Pressable>
                </View>

                {/* Harmonized Premium CTA */}
                <Pressable
                  style={({ pressed }) => [
                    styles.bigPlayBtn,
                    pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] },
                  ]}
                  onPress={() => {
                    triggerHaptic();
                    speakKo(currentWord.kr);
                  }}
                >
                  <LinearGradient
                    colors={["rgba(244,114,182,0.9)", "rgba(147,51,234,0.9)"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.playGradient}
                  >
                    <AppText variant="button" style={styles.playBtnText}>ÉCOUTER</AppText>
                    <View style={styles.btnGlow} />
                  </LinearGradient>
                </Pressable>
              </BlurView>
            </View>

            {/* --- INSIGHT CARD --- */}
            <BlurView intensity={20} tint="dark" style={styles.insightCard}>
              <View
                style={[styles.insightAccent, { backgroundColor: AMBER }]}
              />
              <AppText variant="sectionTitle" style={styles.insightTitle}>Astuce Urbaine</AppText>
              <AppMixedText variant="body" style={styles.insightText} segments={[
                { text: "À Séoul, les numéros d'étages sont cruciaux. \"", script: "latin" },
                { text: "1층", script: "korean" },
                { text: "\" est souvent le niveau de la rue, mais attention aux \"", script: "latin" },
                { text: "지하", script: "korean" },
                { text: "\" (sous-sols) très animés.", script: "latin" },
              ]} />
            </BlurView>

            {/* --- PHRASES SECTION --- */}
            <AppText variant="sectionLabel" style={styles.sectionLabel}>CONTEXTE RÉEL</AppText>
            {PHRASES.map((item) => (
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
    backgroundColor: CYAN,
    borderRadius: 2,
    shadowColor: CYAN,
    shadowRadius: 12,
    shadowOpacity: 0.8,
  },

  // Main Card
  mainCardContainer: { marginBottom: 30 },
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
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(34,211,238,0.3)",
  },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: CYAN },
  liveText: { color: CYAN},
  counterText: { color: MUTED},

  cardBody: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 15,
  },
  wordArea: {
    flex: 1,
    height: 150,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 10,
    position: "relative",
  },

  // SCANNER EFFECT
  scanLine: {
    position: "absolute",
    left: "10%",
    right: "10%",
    height: 2,
    backgroundColor: CYAN,
    shadowColor: CYAN,
    shadowRadius: 10,
    shadowOpacity: 1,
    zIndex: 10,
  },
  corner: {
    position: "absolute",
    width: 15,
    height: 15,
    borderColor: "rgba(34,211,238,0.4)",
  },
  topLeft: { top: 0, left: 0, borderTopWidth: 2, borderLeftWidth: 2 },
  topRight: { top: 0, right: 0, borderTopWidth: 2, borderRightWidth: 2 },
  bottomLeft: { bottom: 0, left: 0, borderBottomWidth: 2, borderLeftWidth: 2 },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },

  navBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(185,183,227,0.32)",
  },
  navBtnBlur: { flex: 1, alignItems: "center", justifyContent: "center" },
  navBtnText: { color: "#fff"},

  wordContent: { maxWidth: "100%", alignItems: "center" },
  krBig: {
    color: "#fff",
  },
  romanBig: {
    color: CYAN,
    marginTop: 4,
  },
  frBig: { color: MUTED, marginTop: 4, fontStyle: "italic" },

  // HARMONIZED CTA
  bigPlayBtn: {
    height: 62,
    borderRadius: 24,
    overflow: "hidden",
    marginTop: 30,
    // Ombre de bouton
    shadowColor: PINK,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  playGradient: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  playBtnText: {
    color: "#fff",
    zIndex: 2,
  },
  btnGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  // Insight Card
  insightCard: {
    padding: 16,
    backgroundColor: "rgba(22,25,46,0.84)",
    borderRadius: 20,
    marginBottom: 40,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(185,183,227,0.32)",
    overflow: "hidden",
  },
  insightAccent: {
    position: "absolute",
    left: 0,
    top: 25,
    bottom: 25,
    width: 4,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  insightTitle: {
    color: AMBER,
    marginBottom: 8,
  },
  insightText: { color: MUTED},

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
    height: "60%",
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
