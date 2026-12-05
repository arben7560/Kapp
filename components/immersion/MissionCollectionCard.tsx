import { LinearGradient } from "expo-linear-gradient";
import {
  ChevronRight,
  LockKeyhole,
  Mic2,
  Sparkles,
} from "lucide-react-native";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { SeoulMidnightGlass } from "../../constants/theme";
import type { ImmersionMission } from "../../lib/immersion/missions";
import { useVocabularyText } from "../../lib/i18n/VocabularyTextContext";
import { AppText } from "../app-text";

const TXT = "rgba(255,255,255,0.98)";
const MUTED = "rgba(241,245,249,0.82)";
const PREMIUM_GOLD = SeoulMidnightGlass.colors.premiumGold;
const PREMIUM_LIGHT = "#FFF1A8";
const PREMIUM_SOFT = "#D8C89A";
const VOCAL_VIOLET = "#A78BFA";

type MissionCollectionCardProps = {
  mission: ImmersionMission;
  order: number;
  hasPremiumAccess: boolean;
  accent: string;
  background: ImageSourcePropType;
  onPress: () => void;
  isVocal?: boolean;
  isComingSoon?: boolean;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function MissionCollectionCard({
  mission,
  order,
  hasPremiumAccess,
  accent,
  background,
  onPress,
  isVocal = false,
  isComingSoon = false,
  compact = false,
  style,
}: MissionCollectionCardProps) {
  const translate = useVocabularyText();
  const isPremium = mission.access === "premium";
  const premiumLocked = isPremium && !hasPremiumAccess && !isComingSoon;
  const premiumActive = isPremium && hasPremiumAccess && !isComingSoon;


  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${translate(mission.title)}. ${translate(
        isComingSoon
          ? "Mission prochainement disponible"
          : premiumLocked
            ? "Mission premium verrouillée"
            : premiumActive
              ? "Mission premium incluse"
              : isVocal
                ? "Mission vocale incluse"
                : "Mission incluse"
      )}. ${translate(mission.subtitle)}`}
      accessibilityHint={translate(
        isComingSoon
          ? "Cette mission sera disponible prochainement"
          : premiumLocked
            ? "Ouvre l'offre Premium"
            : "Prépare le lancement de cette mission"
      )}
      accessibilityState={{ disabled: isComingSoon }}
      aria-disabled={isComingSoon}
      disabled={isComingSoon}
      hitSlop={6}
      onPress={onPress}
      style={({ pressed }) => [
        styles.wrap,
        premiumLocked && styles.wrapPremiumLocked,
        !premiumLocked && !isComingSoon && { borderColor: `${accent}55` },
        isComingSoon && styles.wrapComingSoon,
        style,
        pressed && !isComingSoon && styles.pressed,
      ]}
    >
      <View style={[styles.card, compact && styles.cardCompact]}>
        <ImageBackground source={background} resizeMode="cover" style={StyleSheet.absoluteFill} imageStyle={styles.image} />
        <LinearGradient
          colors={["rgba(10,7,23,0.87)", "rgba(12,9,24,0.57)", "rgba(12,9,24,0.16)"]}
          locations={[0, 0.53, 1]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill} pointerEvents="none"
        />
        <LinearGradient
          colors={["rgba(12,8,24,0.38)", "transparent", "rgba(11,7,23,0.64)"]}
          locations={[0, 0.40, 1]} style={StyleSheet.absoluteFill} pointerEvents="none"
        />
        <View style={styles.topRow}>
          <AppText variant="sectionLabel" style={styles.index}>
            MISSION {String(order).padStart(2, "0")}
          </AppText>
          <View style={styles.missionBadgesRow}>
            {isComingSoon || premiumLocked ? (
              <View style={[styles.accessBadge, premiumLocked && styles.accessBadgePremiumLocked]}>
                {premiumLocked && <LockKeyhole size={12} color={PREMIUM_GOLD} strokeWidth={1.8} />}
                <AppText variant="caption" style={[styles.accessBadgeText, premiumLocked && styles.accessBadgeTextPremiumLocked]}>
                  {isComingSoon ? "PROCHAINEMENT" : "PREMIUM"}
                </AppText>
              </View>
            ) : null}
            {isVocal ? (
              <View style={styles.vocalLabel}>
                <Mic2 size={12} color={VOCAL_VIOLET} strokeWidth={1.8} />
                <AppText variant="caption" style={styles.vocalText}>VOCAL</AppText>
              </View>
            ) : null}
          </View>
        </View>

        <View style={styles.copy}>
          <AppText variant="cardTitle" style={[styles.title, isComingSoon && styles.comingSoonCopy]}>
            {mission.title}
          </AppText>
          <AppText variant="bodySecondary" style={[styles.subtitle, isComingSoon && styles.comingSoonCopy]}>
            {mission.subtitle}
          </AppText>
        </View>
        <View style={styles.footer}>
          <View style={styles.footerSpace} />
          <View style={[styles.arrow, { borderColor: `${accent}38`, backgroundColor: "rgba(18,12,34,0.48)" }]}>
            {premiumLocked || isComingSoon ? (
              <LockKeyhole size={16} strokeWidth={1.8} color={premiumLocked ? PREMIUM_GOLD : "rgba(255,255,255,0.55)"} />
            ) : (
              <ChevronRight size={19} strokeWidth={2} color={accent} />
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
}

type MissionCollectionSectionHeaderProps = {
  title: string;
  subtitle: string;
  accent: string;
  premium?: boolean;
  premiumActive?: boolean;
  first?: boolean;
  landscape?: boolean;
};

export function MissionCollectionSectionHeader({
  title,
  subtitle,
  accent,
  premium = false,
  premiumActive = false,
  first = false,
  landscape = false,
}: MissionCollectionSectionHeaderProps) {
  const headerAccent = premiumActive ? PREMIUM_SOFT : PREMIUM_GOLD;

  return (
    <View
      style={[
        styles.sectionHeader,
        first && styles.sectionHeaderFirst,
        landscape && styles.sectionHeaderLandscape,
        first && landscape && styles.sectionHeaderFirstLandscape,
      ]}
    >
      <View style={styles.sectionCopy}>
        <View style={styles.sectionTitleRow}>
          {premium ? (
            <Sparkles size={15} strokeWidth={2} color={headerAccent} />
          ) : null}

          <AppText
            variant="cardTitle"
            style={[
              styles.sectionTitle,
              premium && styles.sectionTitlePremium,
              premiumActive && styles.sectionTitlePremiumActive,
            ]}
          >
            {title}
          </AppText>
        </View>

        <AppText
          variant="caption"
          style={[
            styles.sectionSubtitle,
            premium && styles.sectionSubtitlePremium,
            premiumActive && styles.sectionSubtitlePremiumActive,
          ]}
        >
          {subtitle}
        </AppText>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { minHeight: 168, borderRadius: 24, overflow: "hidden", borderWidth: 1, borderColor: "rgba(198,146,238,0.36)", backgroundColor: "#151222" },
  wrapPremiumLocked: { borderColor: "rgba(253,224,71,0.40)" },
  wrapComingSoon: { borderColor: "rgba(255,255,255,0.13)", opacity: 0.76 },
  pressed: { opacity: 0.87, transform: [{ scale: 0.992 }] },
  card: { flex: 1, minHeight: 168, padding: 16, gap: 12, position: "relative", overflow: "hidden" },
  cardCompact: { minHeight: 156 },
  image: { borderRadius: 24 },
  topRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 },
  index: { color: "rgba(241,235,255,0.76)" },
  missionBadgesRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8 },
  accessBadge: { minHeight: 24, flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, borderWidth: 1, borderColor: "rgba(255,255,255,0.18)", backgroundColor: "rgba(9,7,19,0.48)" },
  accessBadgePremiumLocked: { borderColor: "rgba(253,224,71,0.36)", backgroundColor: "rgba(78,61,17,0.30)" },
  accessBadgeText: { color: "rgba(241,245,249,0.78)" },
  accessBadgeTextPremiumLocked: { color: PREMIUM_LIGHT },
  vocalLabel: { flexDirection: "row", alignItems: "center", gap: 4 },
  vocalText: { color: "#D6C7FF" },
  copy: { gap: 4, paddingRight: 4 },
  title: { color: TXT },
  subtitle: { color: MUTED },
  comingSoonCopy: { opacity: 0.7 },
  footer: { marginTop: "auto", flexDirection: "row", alignItems: "center", gap: 8, minHeight: 32 },
  footerSpace: { flex: 1 },
  arrow: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center", borderWidth: 1 },
  sectionHeader: { marginTop: 32, marginBottom: 16 },
  sectionHeaderFirst: { marginTop: 0 },
  sectionHeaderLandscape: { marginTop: 24, marginBottom: 12 },
  sectionHeaderFirstLandscape: { marginTop: 0 },
  sectionCopy: { width: "100%" },
  sectionTitleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  sectionTitle: { color: "rgba(241,235,255,0.90)" },
  sectionTitlePremium: { color: PREMIUM_LIGHT },
  sectionTitlePremiumActive: { color: PREMIUM_SOFT },
  sectionSubtitle: { marginTop: 4, color: "rgba(241,235,255,0.66)" },
  sectionSubtitlePremium: { color: "rgba(255,241,168,0.64)" },
  sectionSubtitlePremiumActive: { color: "rgba(216,200,154,0.64)" },
});
