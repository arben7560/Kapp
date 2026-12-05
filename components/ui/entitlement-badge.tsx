import React from "react";
import { LockKeyhole } from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";
import { AppText } from "../app-text";
import { usePaywall } from "../../lib/paywall/PaywallProvider";

type Props = {
  requiresPremium: boolean;
  hasPremiumAccess?: boolean;
};

// Access is independent of progress: completion and prerequisites belong to
// their own indicators. All subscribers see the same access label.
export function EntitlementBadge({ requiresPremium, hasPremiumAccess }: Props) {
  const paywall = usePaywall();
  const { t } = useTranslation("common");
  const premium = hasPremiumAccess ?? paywall.hasPremiumAccess;
  const locked = requiresPremium && !premium;
  const color = premium ? "#E69CCF" : locked ? "#F2D28C" : "#74DDEE";
  const label = t(premium ? "accessBadge.unlimited" : locked ? "accessBadge.premium" : "accessBadge.free");
  return (
    <View style={[styles.badge, { borderColor: color + "80" }]}>
      {locked ? <LockKeyhole size={11} color={color} strokeWidth={2} /> :
        <View style={[styles.dot, { backgroundColor: color }]} />}
      <AppText variant="caption" style={{ color, flexShrink: 1 }}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 5, maxWidth: "100%", flexShrink: 1, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, backgroundColor: "rgba(16,17,31,0.88)" },
  dot: { width: 6, height: 6, borderRadius: 3, flexShrink: 0 },
});
