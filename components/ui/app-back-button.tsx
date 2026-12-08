import { Ionicons } from "@expo/vector-icons";
import { type Href, usePathname } from "expo-router";
import { backOrReplace, returnTo } from "../../lib/backNavigation";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { AppText } from "../app-text";
import { useVocabularyText } from "../../lib/i18n/VocabularyTextContext.ts";
import type { AppTextScript } from "../../constants/theme";

const SPEAK_EXPRESSION_ROUTES = new Set([
  "/lesson/cafe",
  "/lesson/metro",
  "/lesson/restaurant",
  "/lesson/airport",
]);

type AppBackButtonProps = {
  accessibilityLabel?: string;
  accessibilityHint?: string;
  label?: string;
  labelScript?: AppTextScript;
  fallbackHref?: Href;
  iconColor?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function AppBackButton({
  accessibilityLabel = "Retour à l’écran précédent",
  accessibilityHint = "Revient à l’écran précédent",
  label,
  labelScript,
  fallbackHref = "/(tabs)",
  iconColor = "#FFFFFF",
  onPress,
  style,
}: AppBackButtonProps) {
  const pathname = usePathname();
  const translate = useVocabularyText();
  const { t } = useTranslation("common");

  const handlePress = () => {
    // Cleanup callbacks (audio, microphone, haptics) must run first.
    if (onPress) {
      onPress();
      return;
    }
    if (pathname === "/speak") {
      returnTo("/(tabs)");
      return;
    }
    if (SPEAK_EXPRESSION_ROUTES.has(pathname)) {
      returnTo("/(tabs)/speak");
      return;
    }
    const module = pathname.split("/").filter(Boolean)[0];
    const isLesson = pathname.split("/").filter(Boolean).length > 1;
    const moduleFallback = isLesson && [ "voc", "comptage", "classificateur", "hangul", "grammar" ].includes(module)
      ? (`/(tabs)/${module}` as Href)
      : fallbackHref;
    backOrReplace(fallbackHref === "/(tabs)" ? moduleFallback : fallbackHref);
  };

  return (
    <View style={[styles.control, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={translate(accessibilityLabel)}
        accessibilityHint={translate(accessibilityHint)}
        hitSlop={8}
        onPress={handlePress}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Ionicons name="chevron-back" size={24} color={iconColor} />
      </Pressable>
      <AppText
        accessible={false}
        variant="caption"
        script={labelScript}
        lineContract="singleLine"
        style={styles.label}
      >
        {label ?? t("navigation.back")}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  control: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.72,
    transform: [{ scale: 0.97 }],
  },
  label: {
    color: "rgba(255,255,255,0.62)",
  },
});
