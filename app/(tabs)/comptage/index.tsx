import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import {
  ArrowRight,
  ChevronLeft,
  LockKeyhole,
  Sparkles,
} from "lucide-react-native";
import { useCallback, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type ImageSourcePropType,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStore } from "../../../_store";
import { AppText } from "../../../components/app-text";
import { EntitlementBadge } from "../../../components/ui/entitlement-badge";
import { ResponsiveCardBackground } from "../../../components/ui/responsive-card-background";
import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { useResponsiveLayout } from "../../../hooks/useResponsiveLayout";
import { backOrReplace } from "../../../lib/backNavigation";
import {
  readHomeResumeContext,
  saveHomeResumeContext,
  type HomeResumeContext,
} from "../../../lib/homeResume";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext.ts";
import { usePaywall } from "../../../lib/paywall/PaywallProvider";
import { premiumRoute } from "../../../lib/paywall/purchaseIntent";

const MOBILE_BACKGROUND_SOURCE = require("../../../assets/images/comptage-mobile.png");
const TABLET_BACKGROUND_SOURCE = require("../../../assets/images/comptage-tablette.png");
const WHITE = "#F7F6FD";
const MUTED = "rgba(232,232,246,0.82)";
const CYAN = "#8294AF";
const COUNTING_LIGHT = "#B8C6DA";
const PINK = "#E69CCF";
const GOLD = "#F2D28C";

type CountingModule = {
  id: number;
  title: string;
  sub: string;
  route: string;
  isLocked: boolean;
  background: ImageSourcePropType;
};

const MODULES: CountingModule[] = [
  {
    id: 1,
    title: "Nombres de base",
    sub: "Système coréen natif",
    route: "/comptage/base",
    isLocked: false,
    background: require("../../../assets/images/counting-base-card.jpg"),
  },
  {
    id: 2,
    title: "Nombres sino-coréens",
    sub: "Système sino-coréen",
    route: "/comptage/sino",
    isLocked: false,
    background: require("../../../assets/images/counting-sino-card.jpg"),
  },
  {
    id: 3,
    title: "Heures et minutes",
    sub: "Le défi du système mixte",
    route: "/comptage/heures",
    isLocked: true,
    background: require("../../../assets/images/counting-hours-card.jpg"),
  },
  {
    id: 4,
    title: "Magasin et prix",
    sub: "Gérer l'argent au quotidien",
    route: "/comptage/prix",
    isLocked: true,
    background: require("../../../assets/images/counting-prices-card.jpg"),
  },
  {
    id: 5,
    title: "Téléphone et contacts",
    sub: "Numéros, étages et bus",
    route: "/comptage/phone",
    isLocked: true,
    background: require("../../../assets/images/counting-phone-card.jpg"),
  },
  {
    id: 6,
    title: "Dates et calendrier",
    sub: "Jours, mois et années",
    route: "/comptage/dates",
    isLocked: true,
    background: require("../../../assets/images/counting-dates-card.jpg"),
  },
  {
    id: 7,
    title: "Âge et vie",
    sub: "Le système coréen unique",
    route: "/comptage/age",
    isLocked: true,
    background: require("../../../assets/images/counting-age-card.jpg"),
  },
  {
    id: 8,
    title: "Ordinaux",
    sub: "Premier, deuxième, troisième...",
    route: "/comptage/ordinals",
    isLocked: true,
    background: require("../../../assets/images/counting-ordinals-card.jpg"),
  },
];

const INCLUDED_MODULES = MODULES.filter((module) => !module.isLocked);
const PREMIUM_MODULES = MODULES.filter((module) => module.isLocked);

export default function ComptageHub() {
  const { width, height, fontScale } = useWindowDimensions();
  const isLandscape = width > height;

  const responsive = useResponsiveLayout({
    maxWidth: isLandscape ? 1120 : 920,
  });

  const { hasPremiumAccess } = usePaywall();
  const { setTrack } = useStore();

  const [resumeContext, setResumeContext] = useState<HomeResumeContext | null>(
    null,
  );
  const effectiveGap = responsive.isTablet || responsive.isDesktop ? 16 : 12;
  const gridColumns =
    (responsive.isTablet || responsive.isDesktop || isLandscape) &&
    responsive.safeContentWidth >= 680 &&
    fontScale <= 1.3
      ? 2
      : 1;
  const gridItemWidth = responsive.getGridItemWidth(gridColumns, effectiveGap);
  const numericCardWidth =
    gridColumns === 1
      ? responsive.safeContentWidth
      : (responsive.safeContentWidth - effectiveGap) / gridColumns;
  // All eight collection cards share these exact dimensions in each viewport.
  // Reserve extra vertical space for wrapping on compact and large-text screens.
  const textExpansion = Math.max(0, fontScale - 1);
  const compact = numericCardWidth < 310;
  const cardHeight = Math.round(
    Math.max(132, Math.min(160, numericCardWidth * 0.42)) +
      (compact ? 12 : 0) +
      textExpansion * 150,
  );
  const featureHeight = Math.round(
    Math.max(198, Math.min(286, responsive.safeContentWidth * 0.51)) +
      (compact ? 18 : 0) +
      textExpansion * 155,
  );

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;

      void readHomeResumeContext().then((context) => {
        if (!cancelled) {
          setResumeContext(context);
        }
      });

      return () => {
        cancelled = true;
      };
    }, []),
  );

  const resumeModule = useMemo(() => {
    if (resumeContext?.track !== "numbers") {
      return null;
    }

    return (
      MODULES.find((module) => module.route === resumeContext.route) ?? null
    );
  }, [resumeContext]);

  const featuredModule = resumeModule ?? INCLUDED_MODULES[0];

  const isResume = !!resumeModule;

  const openModule = async (module: CountingModule) => {
    if (module.isLocked && !hasPremiumAccess) {
      router.push(premiumRoute(module.route));
      return;
    }

    await Promise.all([
      setTrack("numbers"),
      saveHomeResumeContext({
        track: "numbers",
        title: module.title,
        detail: module.sub,
        route: module.route,
      }),
    ]);

    router.push(module.route as any);
  };

  const translate = useVocabularyText();
  const back = () => backOrReplace();

  const renderModule = (module: CountingModule) => (
    <View key={module.id} style={{ width: gridItemWidth }}>
      <CountingPathCard
        module={module}
        height={cardHeight}
        hasPremiumAccess={hasPremiumAccess}
        isCurrent={resumeModule?.id === module.id}
        onPress={() => void openModule(module)}
      />
    </View>
  );

  return (
    <View style={styles.safe}>
      <ResponsiveImmersiveBackground
        source={
          responsive.isTablet || responsive.isDesktop
            ? TABLET_BACKGROUND_SOURCE
            : MOBILE_BACKGROUND_SOURCE
        }
        style={styles.background}
        imageStyle={{ opacity: 0.65 }}
        resizeMode="cover"
      >
        <View style={styles.backgroundVeil} pointerEvents="none" />
        <LinearGradient
          colors={[
            "rgba(14,17,37,0.46)",
            "rgba(18,19,43,0.66)",
            "rgba(14,17,37,0.94)",
          ]}
          locations={[0, 0.43, 1]}
          style={StyleSheet.absoluteFill}
          imageStyle={{ opacity: 0.65 }}
          pointerEvents="none"
        />
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.scroll,
              { paddingHorizontal: responsive.horizontalPadding },
            ]}
          >
            <View
              style={[styles.contentFrame, { maxWidth: responsive.maxWidth, gap: responsive.safeContentWidth < 380 ? 20 : 24 }]}
            >
              <View style={styles.header}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={translate("Retour à l’écran précédent")}
                  onPress={back}
                  hitSlop={6}
                  style={({ pressed }) => [
                    styles.backButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <ChevronLeft size={24} strokeWidth={2} color={WHITE} />
                </Pressable>
                <View style={styles.brandGroup}>
                  <View style={styles.brandIcon}>
                    <LinearGradient
                      colors={[
                        "rgba(244,114,182,0.26)",
                        "rgba(116,91,255,0.14)",
                        "#141024",
                      ]}
                      style={StyleSheet.absoluteFill}
                      pointerEvents="none"
                    />
                    <AppText variant="symbol" style={styles.white}>
                      {"K"}
                    </AppText>
                  </View>
                  <AppText variant="welcomeBrand" style={styles.white}>
                    {"K-App"}
                  </AppText>
                </View>
              </View>
              <CountingHero compact={responsive.isCompact} />
              <FeaturedPathCard
                module={featuredModule}
                height={featureHeight}
                isResume={isResume}
                hasPremiumAccess={hasPremiumAccess}
                onPress={() => void openModule(featuredModule)}
              />
              <View style={styles.section}>
                <PathSectionHeader
                  title="PARCOURS INCLUS"
                  subtitle={`${INCLUDED_MODULES.length} parcours essentiels`}
                />
                <View style={[styles.grid, { gap: effectiveGap }]}>
                  {INCLUDED_MODULES.map(renderModule)}
                </View>
              </View>
              <View style={styles.section}>
                <PathSectionHeader
                  title="PARCOURS PREMIUM"
                  premium
                  subtitle={
                    hasPremiumAccess
                      ? `${PREMIUM_MODULES.length} parcours Premium · accès actif`
                      : `${PREMIUM_MODULES.length} parcours Premium à débloquer`
                  }
                />
                <View style={[styles.grid, { gap: effectiveGap }]}>
                  {PREMIUM_MODULES.map(renderModule)}
                </View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ResponsiveImmersiveBackground>
    </View>
  );
}

function CountingHero({ compact }: { compact: boolean }) {
  const translate = useVocabularyText();
  return (
    <View style={styles.hero}>
      <View style={styles.eyebrow}>
        <View style={[styles.marker, { backgroundColor: COUNTING_LIGHT }]} />
        <AppText variant="sectionLabel" style={styles.sectionText}>
          PARCOURS · COMPTAGE
        </AppText>
      </View>
      <View style={styles.titleGroup}>
        <AppText variant="koreanPrimary" script="korean" style={styles.white}>
          숫자
        </AppText>
        <AppText
          variant={compact ? "welcomeTitleCompact" : "welcomeTitle"}
          style={styles.white}
        >
          Comptage
        </AppText>
        <AppText variant="bodySecondary" style={styles.muted}>
          Comprends le rythme numérique de la ville.
        </AppText>
      </View>
      <View style={styles.metaRow}>
        <View style={styles.levelPill}>
          <Sparkles size={16} color={COUNTING_LIGHT} strokeWidth={1.8} />
          <AppText variant="sectionLabel" style={styles.countingLight}>
            NIVEAU 1
          </AppText>
        </View>
        <AppText variant="caption" style={[styles.muted, styles.metaCount]}>
          {translate(`${INCLUDED_MODULES.length} inclus`)}
          {" · "}
          {translate(`${PREMIUM_MODULES.length} Premium`)}
        </AppText>
      </View>
    </View>
  );
}

function FeaturedPathCard({
  module,
  height,
  isResume,
  hasPremiumAccess,
  onPress,
}: {
  module: CountingModule;
  height: number;
  isResume: boolean;
  hasPremiumAccess: boolean;
  onPress: () => void;
}) {
  const translate = useVocabularyText();
  const locked = module.isLocked && !hasPremiumAccess;
  return (
    <View style={styles.featureGlow}>
      <LinearGradient
        colors={[COUNTING_LIGHT, "#8294AF", "#B6A1D7"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.featureBorder}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            translate(isResume ? "À continuer" : "Pour commencer") +
            ". " +
            translate(module.title) +
            ". " +
            translate(module.sub)
          }
          accessibilityHint={translate(
            locked ? "Ouvre l'accès Premium" : "Ouvre ce parcours",
          )}
          onPress={onPress}
          style={({ pressed }) => [
            styles.featureCard,
            { minHeight: height },
            pressed && styles.pressed,
          ]}
        >
          <ResponsiveCardBackground
            source={module.background}
            resizeMode="cover"
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          <LinearGradient
            colors={[
              "rgba(19,17,36,0.76)",
              "rgba(19,17,36,0.28)",
              "rgba(19,17,36,0.04)",
            ]}
            locations={[0, 0.36, 1]}
            start={{ x: 0, y: 0.4 }}
            end={{ x: 1, y: 0.4 }}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          <LinearGradient
            colors={[
              "rgba(16,18,37,0.15)",
              "transparent",
              "rgba(16,18,37,0.68)",
            ]}
            locations={[0, 0.42, 1]}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          <View style={styles.featureTop}>
            <View style={styles.kicker}>
              <View style={[styles.dot, { backgroundColor: PINK }]} />
              <AppText variant="sectionLabel" style={[styles.sectionText, { flexShrink: 1 }]}>
                {isResume ? "À CONTINUER" : "POUR COMMENCER"}
              </AppText>
            </View>
            <EntitlementBadge
              requiresPremium={module.isLocked}
              hasPremiumAccess={hasPremiumAccess}
            />
          </View>
          <View style={styles.featureCopy}>
            <AppText variant="featureTitle" style={styles.white}>
              {module.title}
            </AppText>
            <AppText variant="bodySecondary" style={styles.muted}>
              Comptage · {module.sub}
            </AppText>
          </View>
          <View style={styles.featureFooter}>
            <View style={styles.featureFooterCopy}>
              <View style={styles.footerRule} />
              <AppText variant="sectionLabel" style={styles.featureAction}>
                {locked ? "DÉBLOQUER PREMIUM" : "OUVRIR LE PARCOURS"}
              </AppText>
            </View>
            <CardArrow locked={locked} featured />
          </View>
        </Pressable>
      </LinearGradient>
    </View>
  );
}

function PathSectionHeader({
  title,
  subtitle,
  premium = false,
}: {
  title: string;
  subtitle: string;
  premium?: boolean;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.eyebrow}>
        <View
          style={[styles.marker, { backgroundColor: premium ? PINK : CYAN }]}
        />
        <AppText variant="sectionLabel" style={styles.sectionText}>
          {title}
        </AppText>
      </View>
      <View style={styles.sectionSubRow}>
        <AppText
          variant="bodySecondary"
          style={[styles.muted, styles.sectionSub]}
        >
          {subtitle}
        </AppText>
        <View style={styles.sectionLine}>
          <LinearGradient
            colors={["transparent", premium ? PINK : CYAN, "#D5B4ED"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
        </View>
      </View>
    </View>
  );
}

function CountingPathCard({
  module,
  height,
  hasPremiumAccess,
  isCurrent,
  onPress,
}: {
  module: CountingModule;
  height: number;
  hasPremiumAccess: boolean;
  isCurrent: boolean;
  onPress: () => void;
}) {
  const translate = useVocabularyText();
  const locked = module.isLocked && !hasPremiumAccess;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        translate(module.title) +
        ". " +
        translate(module.sub) +
        ". " +
        translate(module.isLocked ? "Premium" : "Inclus") +
        "." +
        (isCurrent ? " " + translate("En cours.") : "")
      }
      accessibilityHint={translate(
        locked ? "Ouvre l'accès Premium" : "Ouvre ce parcours",
      )}
      onPress={onPress}
      style={({ pressed }) => [
        styles.collectionCard,
        { minHeight: height },
        module.isLocked ? styles.premiumCard : styles.includedCard,
        isCurrent && styles.currentCard,
        pressed && styles.pressed,
      ]}
    >
      <ResponsiveCardBackground
        source={module.background}
        resizeMode="cover"
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <LinearGradient
        colors={[
          "rgba(18,22,39,0.78)",
          "rgba(18,22,39,0.30)",
          "rgba(18,22,39,0.04)",
        ]}
        locations={[0, 0.34, 1]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <LinearGradient
        colors={["rgba(12,15,32,0.43)", "transparent", "rgba(12,15,32,0.48)"]}
        locations={[0, 0.48, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <View style={styles.collectionTop}>
        <EntitlementBadge
          requiresPremium={module.isLocked}
          hasPremiumAccess={hasPremiumAccess}
        />
      </View>
      <View style={styles.collectionBottom}>
        <View style={styles.collectionCopy}>
          <AppText variant="sectionTitle" style={styles.white}>
            {module.title}
          </AppText>
          <AppText variant="bodySecondary" style={styles.muted}>
            {module.sub}
          </AppText>
        </View>
        <CardArrow locked={locked} />
      </View>
    </Pressable>
  );
}

function CardArrow({
  locked,
  featured = false,
}: {
  locked: boolean;
  featured?: boolean;
}) {
  return (
    <View style={[styles.arrow, featured && styles.featureArrow]}>
      {locked ? (
        <LockKeyhole size={17} color={GOLD} strokeWidth={1.8} />
      ) : (
        <ArrowRight size={22} color={WHITE} strokeWidth={1.8} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0E1125" },
  background: { flex: 1 },
  backgroundVeil: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.65)",
  },
  safeArea: { flex: 1 },
  scroll: { paddingTop: 12, paddingBottom: 36 },
  contentFrame: { width: "100%", alignSelf: "center", gap: 24 },
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(226,232,248,0.19)",
    backgroundColor: "rgba(118,116,161,0.20)",
    alignItems: "center",
    justifyContent: "center",
  },
  brandGroup: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  brandIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(198,146,238,0.45)",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  white: { color: WHITE },
  muted: { color: MUTED },
  countingLight: { color: COUNTING_LIGHT },
  hero: { gap: 16 },
  eyebrow: { flexDirection: "row", alignItems: "center", gap: 10 },
  marker: { width: 3, height: 18, borderRadius: 2, flexShrink: 0 },
  sectionText: { color: "#E5E3F3", flexShrink: 1 },
  titleGroup: { gap: 4 },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  metaCount: { flexShrink: 1 },
  levelPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(130,148,175,0.55)",
    backgroundColor: "rgba(130,148,175,0.15)",
  },
  featureGlow: {
    borderRadius: 24,
    shadowColor: "#A6B6D0",
    shadowOpacity: 0.28,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 3 },
  },
  featureBorder: { borderRadius: 24, padding: StyleSheet.hairlineWidth },
  featureCard: {
    borderRadius: 23,
    overflow: "hidden",
    backgroundColor: "#20213B",
    padding: 16,
    justifyContent: "space-between",
    gap: 14,
  },
  featureTop: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  kicker: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(219,180,238,0.35)",
    backgroundColor: "rgba(16,16,34,0.76)",
    maxWidth: "100%",
  },
  dot: { width: 6, height: 6, borderRadius: 3, flexShrink: 0 },
  featureCopy: { gap: 5 },
  featureFooter: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  featureFooterCopy: { flex: 1, minWidth: 0, gap: 11 },
  footerRule: { height: 1, backgroundColor: "rgba(222,212,243,0.33)" },
  featureAction: { color: COUNTING_LIGHT },
  section: { gap: 12 },
  sectionHeader: { gap: 5 },
  sectionSubRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingLeft: 13,
  },
  sectionSub: { flexShrink: 1 },
  sectionLine: { flex: 1, minWidth: 12, height: 1, overflow: "hidden" },
  grid: { flexDirection: "row", flexWrap: "wrap", alignItems: "stretch" },
  collectionCard: {
    width: "100%",
    padding: 13,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#1C213C",
    justifyContent: "space-between",
    gap: 6,
  },
  includedCard: { borderColor: "rgba(130,148,175,0.55)" },
  premiumCard: { borderColor: "rgba(230,156,207,0.62)" },
  currentCard: { borderColor: COUNTING_LIGHT },
  collectionTop: { flexDirection: "row", justifyContent: "flex-end" },
  collectionBottom: { flexDirection: "row", alignItems: "center", gap: 9 },
  collectionCopy: { flex: 1, minWidth: 0, gap: 3 },
  accessBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: "rgba(16,17,31,0.88)",
    maxWidth: "100%",
  },
  arrow: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(67,58,87,0.55)",
    borderWidth: 1,
    borderColor: "rgba(222,206,240,0.34)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  featureArrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderColor: "rgba(246,180,226,0.62)",
  },
  pressed: { opacity: 0.78 },
});
