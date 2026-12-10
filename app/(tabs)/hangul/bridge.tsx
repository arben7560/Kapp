import { HangulLessonBackground, HangulLessonBrand, HangulLessonVisual as HV } from "../../../components/hangul/HangulLessonChrome";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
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
  const landscapeGap = height <= 380 ? 16 : 24;
  const [viewport, setViewport] = useState<{ width: number; height: number } | null>(null);
  const [cardHeights, setCardHeights] = useState<Record<string, number>>({});
  const viewportWidth = viewport?.width ?? Math.max(0, width - insets.left - insets.right);
  const viewportHeight = viewport?.height ?? Math.max(0, height - insets.top - insets.bottom);
  const padding = viewportWidth >= 500 && viewportWidth > viewportHeight ? 16 : responsive.horizontalPadding;
  const safeContentWidth = Math.max(1, Math.min(responsive.maxWidth, viewportWidth - padding * 2));
  const useLandscapeLayout = viewportWidth > viewportHeight && safeContentWidth >= 440;
  const introWidth = Math.min(280, Math.max(146, Math.floor(safeContentWidth * 0.28)));
  const readingColumnWidth = useLandscapeLayout ? safeContentWidth - introWidth - landscapeGap : safeContentWidth;
  const readingColumns = useLandscapeLayout ? 2 : 1;
  const cellWidth = Math.max(1, Math.floor((readingColumnWidth - (readingColumns - 1) * 12) / readingColumns));
  const iconOnly = readingColumns === 2;
  const rows = readingColumns === 2 ? [[0, 1], [2, 3]] : [[0], [1], [2], [3]];
  useEffect(() => {
    if (__DEV__) console.info("[HangulBridge grid-v3]", { viewportWidth, viewportHeight, safeContentWidth, readingColumnWidth, cellWidth, readingColumns });
  }, [viewportWidth, viewportHeight, safeContentWidth, readingColumnWidth, cellWidth, readingColumns]);
  const sizeKey = Math.round(readingColumnWidth) + ":" + fontScale + ":" + uiScript;
  const uniformHeight = Math.max(0, ...READINGS.map((_, index) => cardHeights[sizeKey + ":" + index] || 0));
  const unlocked = !!progress.hangulProgress.assessment?.passed;
  const { playAudio } = useHangulAudio();

  return (
    <HangulLessonBackground>
      <SafeAreaView style={styles.safe}>
        <ScrollView
          style={styles.scrollViewport}
          onLayout={({ nativeEvent: { layout } }) => setViewport(old => old?.width === layout.width && old.height === layout.height ? old : { width: layout.width, height: layout.height })}
          showsVerticalScrollIndicator={!useLandscapeLayout}
          contentContainerStyle={[
            styles.scroll,
            useLandscapeLayout && styles.scrollLandscape,
            { paddingHorizontal: padding },
          ]}
        >
          <View style={[styles.frame, { width: safeContentWidth }]}>
          <View
            style={[
              styles.mainRow,
              useLandscapeLayout && styles.frameLandscape,
              useLandscapeLayout && { gap: landscapeGap },
              { width: safeContentWidth },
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

            <View style={[styles.readingColumn, { width: readingColumnWidth }]}>
              {unlocked ? <>
              <AppText script={uiScript} variant="sectionLabel" style={[styles.teal, styles.packLabel, useLandscapeLayout && styles.packLabelLandscape]}>{l("bridge.firstPhrases")}</AppText>
              <View style={styles.readings}>
                {rows.map((row, rowIndex) => (
                  <View key={rowIndex} style={[styles.readingRow, { width: readingColumnWidth }]}>
                    {row.map(index => {
                      const item = READINGS[index];
                      return (
                        <Pressable key={item.text} accessibilityRole="button"
                          accessibilityLabel={`${l("bridge.listen")} : ${item.text}`}
                          onPress={() => playAudio(item.audio)}
                          style={[styles.readingCell, { width: cellWidth }, iconOnly && uniformHeight > 0 && { minHeight: uniformHeight }]}>
                          <View style={[styles.readingCard, useLandscapeLayout && styles.readingCardLandscape, styles.readingCardGrid]}>
                            <LinearGradient colors={HV.sceneGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
                            <View style={styles.readingContent} onLayout={({ nativeEvent: { layout } }) => {
                              const key = sizeKey + ":" + index;
                              const naturalHeight = Math.ceil(layout.height + (useLandscapeLayout ? 24 : 36) + 2);
                              if (iconOnly) setCardHeights(old => old[key] === naturalHeight ? old : { ...old, [key]: naturalHeight });
                            }}>
                              <View style={[styles.readingTop, iconOnly && styles.readingTopCompact]}>
                                <AppText variant={iconOnly ? "sectionTitle" : "koreanPrimary"} script="korean" style={styles.korean}>{item.text}</AppText>
                                <HangulAudioBadge accent={HV.cyan} label={iconOnly ? undefined : l("bridge.listen")} />
                              </View>
                              <AppText script={uiScript} variant="bodyStrong">{l(`bridge.readings.r${index}.guide` as HangulUiKey)}</AppText>
                              <AppText script={uiScript} variant="bodySecondary" tone="muted">{l(`bridge.readings.r${index}.meaning` as HangulUiKey)}</AppText>
                            </View>
                          </View>
                        </Pressable>
                      );
                    })}
                  </View>
                ))}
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
            <View style={[styles.transitionCard, useLandscapeLayout && styles.transitionCardLandscape, styles.transitionFullWidth, { width: safeContentWidth }]}>
                <LinearGradient colors={HV.sceneGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
              <AppText script={uiScript} variant="featureTitle">{l("bridge.nextTitle")}</AppText>
              <AppText script={uiScript} variant="bodySecondary" tone="muted">{l("bridge.nextDescription")}</AppText>
              <Pressable onPress={() => router.push("/(tabs)/grammar" as never)} style={styles.primary}><AppText script={uiScript} variant="button" style={styles.primaryText}>{l("bridge.goGrammar")}</AppText></Pressable>
              <Pressable onPress={() => router.push("/(tabs)" as never)} style={styles.secondary}><AppText script={uiScript} variant="button" style={styles.teal}>{l("bridge.goHome")}</AppText></Pressable>
              </View>
          )}
          </View>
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
  scrollViewport: { flex: 1, minWidth: 0 },
  frame: { alignSelf: "center", minWidth: 0, flexDirection: "column" },
  mainRow: { minWidth: 0 },
  frameLandscape: { flexDirection: "row", alignItems: "flex-start" },
  introColumn: { flexShrink: 0, paddingTop: 2 },
  readingColumn: { flexShrink: 0, minWidth: 0 },
  back: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 26 },
  backLandscape: { marginBottom: 18 },
  teal: { color: HV.cyan, flexShrink: 1 },
  title: { marginTop: 15, marginBottom: 18 },
  titleLandscape: { marginTop: 10, marginBottom: 12 },
  packLabel: { marginTop: 24 },
  packLabelLandscape: { marginTop: 2 },
  readings: { marginTop: 10, gap: 12 },
  readingRow: { flexDirection: "row", gap: 12, alignItems: "stretch", width: "100%", minWidth: 0 },
  readingCell: { flexShrink: 0, minWidth: 0 },
  readingContent: { gap: 7 },
  readingCard: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, borderColor: HV.cyanBorder, backgroundColor: HV.surface, padding: 18, gap: 7, overflow: "hidden" },
  readingCardLandscape: { padding: 12 },
  readingCardGrid: { flex: 1, minWidth: 0 },
  readingTopCompact: { flexWrap: "nowrap", gap: 6 },
  readingTop: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 },
  korean: { color: HV.cyan, flexShrink: 1, minWidth: 0 },
  transitionCard: { marginTop: 24, borderRadius: 24, borderWidth: StyleSheet.hairlineWidth, borderColor: HV.border, backgroundColor: HV.surface, padding: 20, gap: 12, overflow: "hidden" },
  transitionCardLandscape: { marginTop: 16, padding: 18 },
  transitionFullWidth: { alignSelf: "flex-start", minWidth: 0 },
  primary: { borderRadius: 20, backgroundColor: HV.cyan, padding: 15, alignItems: "center" },
  primaryText: { color: HV.bg },
  secondary: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, borderColor: HV.cyanBorder, padding: 15, alignItems: "center" },
  home: { padding: 10, alignItems: "center" },
});
