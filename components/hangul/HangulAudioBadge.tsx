import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { useTranslation } from "react-i18next";

import { AppText } from "../app-text";

export function HangulAudioBadge({
  accent,
  label,
}: {
  accent: string;
  label?: string;
}) {
  const { i18n } = useTranslation("hangul");
  const script = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      pointerEvents="none"
      style={[
        styles.badge,
        label && styles.badgeWithLabel,
        {
          borderColor: `${accent}52`,
          backgroundColor: `${accent}19`,
        },
      ]}
    >
      <Ionicons name="volume-medium-outline" size={17} color={accent} />
      {label ? (
        <AppText script={script} variant="caption" style={{ color: accent }}>
          {label}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 19,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 4,
  },
  badgeWithLabel: {
    width: "auto",
    flexDirection: "row",
    gap: 7,
    paddingRight: 12,
  },
});
