import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";
import { hangulUiText } from "../../lib/i18n/hangulDisplay";

import { AppText } from "../app-text";

export function HangulReplayButton({
  accent,
  onPress,
}: {
  accent: string;
  onPress: () => void;
}) {
  const { i18n } = useTranslation("hangul");
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  return (
    <Pressable
      accessibilityLabel={hangulUiText(i18n, "replay.accessibility")}
      accessibilityRole="button"
      hitSlop={6}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          borderColor: `${accent}70`,
          backgroundColor: `${accent}19`,
        },
        pressed && styles.pressed,
      ]}
    >
      <Ionicons name="volume-high" size={17} color={accent} />
      <AppText script={uiScript} variant="caption" style={styles.label}>
        {hangulUiText(i18n, "replay.label")}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    paddingLeft: 12,
    paddingRight: 14,
    paddingVertical: 5,
  },
  label: {
    color: "rgba(255,255,255,0.94)",
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.97 }],
  },
});
