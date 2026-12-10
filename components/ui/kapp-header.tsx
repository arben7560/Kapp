import { LinearGradient } from "expo-linear-gradient";
import { ChevronLeft } from "lucide-react-native";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, View, useWindowDimensions, type StyleProp, type ViewStyle } from "react-native";
import { AppText } from "../app-text";

export function KappBrand({ compactOnSmallScreen = true }: { compactOnSmallScreen?: boolean } = {}) {
  const { width } = useWindowDimensions();
  return (
    <View style={styles.brand}>
      <AppText variant="welcomeBrand" style={styles.white}>K-App</AppText>
      <View style={[styles.logo, compactOnSmallScreen && width <= 360 && styles.logoCompact]}>
        <LinearGradient colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]} style={StyleSheet.absoluteFill} pointerEvents="none" />
        <AppText variant="symbol" style={styles.white}>K</AppText>
      </View>
    </View>
  );
}

type HeaderProps = {
  onBack: () => void;
  backLabel: string;
  backHint?: string;
  center?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function KappHeader({ onBack, backLabel, backHint, center, style }: HeaderProps) {
  return (
    <View style={[styles.row, style]}>
      <Pressable accessibilityRole="button" accessibilityLabel={backLabel}
        accessibilityHint={backHint} onPress={onBack} hitSlop={6}
        style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
        <ChevronLeft size={24} strokeWidth={2} color="#F7F6FD" />
      </Pressable>
      {center ? <View style={styles.center}>{center}</View> : null}
      <KappBrand />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { width: "100%", minHeight: 44, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  back: { width: 44, height: 44, borderRadius: 16, borderWidth: 1, borderColor: "rgba(226,232,248,0.19)", backgroundColor: "rgba(118,116,161,0.20)", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  brand: { flexDirection: "row", alignItems: "center", gap: 10, flexShrink: 0 },
  logo: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: "rgba(198,146,238,0.45)", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  logoCompact: { width: 35, height: 35 },
  center: { flex: 1, minWidth: 0, alignItems: "center" },
  white: { color: "#F7F6FD" },
  pressed: { opacity: 0.78 },
});
