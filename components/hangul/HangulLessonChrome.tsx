import { Image as ExpoImage } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronLeft } from "lucide-react-native";
import React, { type ReactNode } from "react";
import { Image, Pressable, StyleSheet, View, useWindowDimensions, type StyleProp, type ViewStyle } from "react-native";
import { useTranslation } from "react-i18next";
import { ResponsiveImmersiveBackground } from "../ui/responsive-immersive-background";
import { AppText } from "../app-text";
import { backOrReplace } from "../../lib/backNavigation";
import { hangulUiText } from "../../lib/i18n/hangulDisplay";

const ARTWORK = require("../../assets/images/vowelbasic.jpg");

export const HangulLessonVisual = {
  bg: "#0E1125",
  text: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
  soft: "rgba(232,232,246,0.68)",
  cyan: "#74DDEE",
  pink: "#E69CCF",
  lavender: "#B8A0F4",
  gold: "#F2D28C",
  // Hangul-only palette for mastered, completed and correct states.
  success: "#FDBA74",
  successInk: "#422814",
  successSolidBorder: "#A76738",
  successMuted: "rgba(253,186,116,0.88)",
  successBorder: "rgba(253,186,116,0.36)",
  successBorderStrong: "rgba(253,186,116,0.68)",
  successSurface: "rgba(253,186,116,0.18)",
  successSurfaceSoft: "rgba(253,186,116,0.12)",
  successSurfaceStrong: "rgba(253,186,116,0.28)",
  successGradient: ["#4B362C", "#30283A", "#181B30"],
  surface: "#1C213C",
  deep: "#181B30",
  border: "rgba(185,183,227,0.30)",
  cyanBorder: "rgba(116,221,238,0.40)",
  sceneGradient: ["#29263D", "#1C213C", "#181B30"],
  discoveryGradient: ["#253744", "#22243D", "#191D32"],
  idleGradient: ["#25283E", "#1C213C", "#181B30"],
  progressGradient: ["#74DDEE", "#B8A0F4", "#E69CCF"],
  actionGradient: ["#BCEAF5", "#74DDEE"],
} as const;

// Reuse the bundled Hangul lesson photograph. Measure the viewport, not the
// scroll content, and keep the original proportions on narrow/wide displays.
export function HangulLessonBackground({ children, style }: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const window = useWindowDimensions();
  const [frame, setFrame] = React.useState<{ width: number; height: number } | null>(null);
  const width = frame?.width ?? window.width;
  const height = frame?.height ?? window.height;
  const asset = Image.resolveAssetSource(ARTWORK);
  const ratio = asset?.width && asset.height ? asset.width / asset.height : 9 / 16;
  // Fit the complete photograph within the measured viewport on every device.
  // Only the soft ambient extension may be cropped to fill unused space.
  const artWidth = Math.min(width, height * ratio);
  const artHeight = artWidth / ratio;
  const needsExtension = artWidth < width - 1 || artHeight < height - 1;
  return (
    <View style={[styles.background, style]} onLayout={({ nativeEvent: { layout } }) => {
      if (layout.width > 0 && layout.height > 0) setFrame(previous =>
        previous?.width === layout.width && previous.height === layout.height ? previous :
          { width: layout.width, height: layout.height });
    }}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {needsExtension && <ResponsiveImmersiveBackground source={ARTWORK} resizeMode="cover"
          style={StyleSheet.absoluteFill} blurRadius={12} imageStyle={{ opacity: 0.20 }} />}
        <View style={[styles.artwork, { width: artWidth, height: artHeight }]}>
          <ExpoImage source={ARTWORK} contentFit="contain" contentPosition="top center"
            cachePolicy="memory-disk" transition={0} style={StyleSheet.absoluteFill} />
          <LinearGradient colors={["transparent", "rgba(14,17,37,0.36)", HangulLessonVisual.bg]}
            locations={[0, 0.55, 1]} style={StyleSheet.absoluteFill} />
        </View>
        <LinearGradient colors={["rgba(14,17,37,0.30)", "rgba(18,19,43,0.62)", HangulLessonVisual.bg]}
          locations={[0, 0.48, 1]} style={StyleSheet.absoluteFill} />
      </View>
      {children}
    </View>
  );
}

// Same brand treatment as the current Hangul/Grammar/Vocabulary hubs.
export function HangulLessonBrand() {
  const { i18n } = useTranslation("hangul");
  return (
    <View style={styles.brandGroup}>
      <Pressable accessibilityRole="button"
        accessibilityLabel={hangulUiText(i18n, "common.backA11y")}
        accessibilityHint={hangulUiText(i18n, "common.backHint")}
        onPress={() => backOrReplace("/(tabs)/hangul")} hitSlop={6}
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
        <ChevronLeft size={24} strokeWidth={2} color={HangulLessonVisual.text} />
      </Pressable>
      <View style={styles.brandIcon}>
        <LinearGradient colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]}
          style={StyleSheet.absoluteFill} pointerEvents="none" />
        <AppText variant="symbol" style={styles.white}>K</AppText>
      </View>
      <AppText variant="welcomeBrand" style={styles.white}>K-App</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, overflow: "hidden", backgroundColor: HangulLessonVisual.bg },
  artwork: { position: "absolute", top: 0, alignSelf: "center", overflow: "hidden" },
  brandGroup: { flexDirection: "row", alignItems: "center", gap: 10, flexShrink: 0 },
  backButton: { width: 44, height: 44, borderRadius: 16, borderWidth: 1, borderColor: "rgba(226,232,248,0.19)", backgroundColor: "rgba(118,116,161,0.20)", alignItems: "center", justifyContent: "center" },
  brandIcon: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: "rgba(198,146,238,0.45)", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  white: { color: HangulLessonVisual.text },
  pressed: { opacity: 0.75 },
});
