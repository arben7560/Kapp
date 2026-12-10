import { HangulLessonBackground, HangulLessonBrand, HangulLessonVisual as HV } from "../../../components/hangul/HangulLessonChrome";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import { hangulUiText, type HangulUiKey } from "../../../lib/i18n/hangulDisplay";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { useStore } from "../../../_store";
import { AppText } from "../../../components/app-text";
import { HangulAudioBadge } from "../../../components/hangul/HangulAudioBadge";
import { useHangulAudio } from "../../../hooks/useHangulAudio";
import { useResponsiveLayout } from "../../../hooks/useResponsiveLayout";

const READINGS = [
  {
    text: "아이가 와요",
    audio: "아이가 와요",
    guide: "아이 + 가 + 와요 · sujet + verbe",
    meaning: "L’enfant arrive.",
  },
  {
    text: "여우가 와요",
    audio: "여우가 와요",
    guide: "여우 + 가 + 와요 · sujet + verbe",
    meaning: "Le renard arrive.",
  },
  {
    text: "아이가 집에 가요",
    audio: "아이가 집에 가요",
    guide: "아이 + 가 · 집 + 에 · 가요 · sujet + lieu + verbe",
    meaning: "L’enfant va à la maison.",
  },
  {
    text: "사과와 우유를 먹어요",
    audio: "사과와 우유를 먹어요",
    guide: "사과 + 와 · 우유 + 를 · 먹어요 · objets + verbe",
    meaning: "Je mange une pomme et du lait.",
  },
];

export default function HangulBridgeScreen() {
  const { i18n } = useTranslation("hangul");
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  const l = (key: HangulUiKey) => hangulUiText(i18n, key);
  const { progress } = useStore();
  const { width, height, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isLandscape = width > height;
  const responsive = useResponsiveLayout({ maxWidth: isLandscape ? 1040 : 820 });
  const landscapeGap = height <= 380 ? 20 : 28;
  const safeContentWidth = Math.min(
    responsive.maxWidth,
    Math.max(
      0,
      width -
        insets.left -
        insets.right -
        responsive.horizontalPadding * 2,
    ),
  );
  const useLandscapeLayout = isLandscape && safeContentWidth >= 500;
  const introWidth = Math.min(280, Math.max(170, safeContentWidth * 0.29));
  const readingColumnWidth = Math.max(
    0,
    safeContentWidth - introWidth - landscapeGap,
  );
  const readingColumns =
    useLandscapeLayout && readingColumnWidth >= 290 && fontScale <= 1.3 ? 2 : 1;
  const readingCardWidth =
    readingColumns > 1 ? (readingColumnWidth - 12) / 2 : "100%";
  const iconOnly = readingColumns > 1 && (readingColumnWidth < 740 || fontScale > 1);
  const nextCardWidth = Math.min(safeContentWidth, 820);
  const unlocked = !!progress.hangulProgress.assessment?.passed;
  const { playAudio } = useHangulAudio();

  return (
    <HangulLessonBackground>
      <SafeAreaView style={styles.safe}>
        <ScrollView
          showsVerticalScrollIndicator={!useLandscapeLayout}
          contentContainerStyle={[
            styles.scroll,
            useLandscapeLayout && styles.scrollLandscape,
            { paddingHorizontal: responsive.horizontalPadding },
          ]}
        >
          <View
            style={[
              styles.frame,
              useLandscapeLayout && styles.frameLandscape,
              useLandscapeLayout && { gap: landscapeGap },
              { maxWidth: responsive.maxWidth },
            ]}
          >
            <View
              style={
                useLandscapeLayout
                  ? [styles.introColumn, { width: introWidth }]
                  : undefined
              }
            >
              <View style={[styles.back, useLandscapeLayout && styles.backLandscape]}><HangulLessonBrand /></View>
              <View style={styles.eyebrowRow}><View style={styles.marker} /><AppText script={uiScript} variant="sectionLabel" style={styles.teal}>{l("bridge.eyebrow")}</AppText></View>
              <AppText script={uiScript} variant={responsive.isCompact || useLandscapeLayout ? "welcomeTitleCompact" : "welcomeTitle"} style={[styles.title, useLandscapeLayout && styles.titleLandscape]}>{l("bridge.title")}</AppText>
              <AppText script={uiScript} variant="bodySecondary" tone="muted">{l("bridge.description")}</AppText>
            </View>

            <View style={useLandscapeLayout ? styles.readingColumn : undefined}>
              {unlocked ? <>
              <AppText script={uiScript} variant="sectionLabel" style={[styles.teal, styles.packLabel, useLandscapeLayout && styles.packLabelLandscape]}>{l("bridge.firstPhrases")}</AppText>
              <View style={[styles.readings, useLandscapeLayout && styles.readingsLandscape]}>
                {READINGS.map((item, index) => <Pressable key={item.text} accessibilityRole="button" accessibilityLabel={`${l("bridge.listen")} : ${item.text}`} onPress={() => playAudio(item.audio)} style={{ width: readingCardWidth }}><View style={[styles.readingCard, useLandscapeLayout && styles.readingCardLandscape, readingColumns > 1 && styles.readingCardGrid]}>
                <LinearGradient colors={HV.sceneGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" /><View style={[styles.readingTop, iconOnly && styles.readingTopCompact]}><AppText variant="koreanPrimary" script="korean" style={styles.korean}>{item.text}</AppText><HangulAudioBadge accent={HV.cyan} label={iconOnly ? undefined : l("bridge.listen")} /></View><AppText script={uiScript} variant="bodyStrong">{l(`bridge.readings.r${index}.guide` as HangulUiKey)}</AppText><AppText script={uiScript} variant="bodySecondary" tone="muted">{l(`bridge.readings.r${index}.meaning` as HangulUiKey)}</AppText></View></Pressable>)}
              </View>

              </> : (
              <View style={[styles.transitionCard, useLandscapeLayout && styles.transitionCardLandscape]}>
                <LinearGradient colors={HV.sceneGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
                <AppText script={uiScript} variant="featureTitle">{l("bridge.lockedTitle")}</AppText>
                <AppText script={uiScript} variant="bodySecondary" tone="muted">{l("bridge.lockedDescription")}</AppText>
                <Pressable onPress={() => router.replace("/(tabs)/hangul/assessment" as never)} style={styles.primary}><AppText script={uiScript} variant="button" style={styles.primaryText}>{l("bridge.openAssessment")}</AppText></Pressable>
              </View>
              )}
            </View>
          </View>
          {unlocked && (
            <View style={[styles.transitionCard, useLandscapeLayout && styles.transitionCardLandscape, { width: nextCardWidth, alignSelf: "center" }]}>
                <LinearGradient colors={HV.sceneGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
              <AppText script={uiScript} variant="featureTitle">{l("bridge.nextTitle")}</AppText>
              <AppText script={uiScript} variant="bodySecondary" tone="muted">{l("bridge.nextDescription")}</AppText>
              <Pressable onPress={() => router.push("/(tabs)/grammar" as never)} style={styles.primary}><AppText script={uiScript} variant="button" style={styles.primaryText}>{l("bridge.goGrammar")}</AppText></Pressable>
              <Pressable onPress={() => router.push("/(tabs)" as never)} style={styles.secondary}><AppText script={uiScript} variant="button" style={styles.teal}>{l("bridge.goHome")}</AppText></Pressable>
              </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </HangulLessonBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  eyebrowRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  marker: { width: 3, height: 18, borderRadius: 2, backgroundColor: HV.pink },
  scroll: { paddingTop: 16, paddingBottom: 100 },
  scrollLandscape: { paddingTop: 8, paddingBottom: 36 },
  frame: { width: "100%", alignSelf: "center" },
  frameLandscape: { flexDirection: "row", alignItems: "flex-start" },
  introColumn: { flexShrink: 0, paddingTop: 2 },
  readingColumn: { flex: 1, minWidth: 0 },
  back: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 26 },
  backLandscape: { marginBottom: 18 },
  teal: { color: HV.cyan, flexShrink: 1 },
  title: { marginTop: 15, marginBottom: 18 },
  titleLandscape: { marginTop: 10, marginBottom: 12 },
  packLabel: { marginTop: 24 },
  packLabelLandscape: { marginTop: 2 },
  readings: { marginTop: 10, gap: 12 },
  readingsLandscape: { flexDirection: "row", flexWrap: "wrap", alignItems: "stretch" },
  readingCard: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, borderColor: HV.cyanBorder, backgroundColor: HV.surface, padding: 18, gap: 7, overflow: "hidden" },
  readingCardLandscape: { padding: 12 },
  readingCardGrid: { flex: 1 },
  readingTopCompact: { flexWrap: "nowrap", gap: 6 },
  readingTop: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 },
  korean: { color: HV.cyan, flexShrink: 1, minWidth: 0 },
  transitionCard: { marginTop: 24, borderRadius: 24, borderWidth: StyleSheet.hairlineWidth, borderColor: HV.border, backgroundColor: HV.surface, padding: 20, gap: 12, overflow: "hidden" },
  transitionCardLandscape: { marginTop: 16, padding: 18 },
  primary: { borderRadius: 20, backgroundColor: HV.cyan, padding: 15, alignItems: "center" },
  primaryText: { color: HV.bg },
  secondary: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, borderColor: HV.cyanBorder, padding: 15, alignItems: "center" },
  home: { padding: 10, alignItems: "center" },
});
