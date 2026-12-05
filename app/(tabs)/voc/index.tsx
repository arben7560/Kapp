import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import { useTranslation } from "react-i18next";
import { ArrowRight, Check, ChevronLeft, LockKeyhole, Sparkles } from "lucide-react-native";
import React, { useCallback, useMemo, useState } from "react";
import {
  type ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { ResponsiveCardBackground } from "../../../components/ui/responsive-card-background";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStore } from "../../../_store";
import { AppText } from "../../../components/app-text";
import { useResponsiveLayout } from "../../../hooks/useResponsiveLayout";
import { readHomeResumeContext, saveHomeResumeContext, type HomeResumeContext } from "../../../lib/homeResume";
import { usePaywall } from "../../../lib/paywall/PaywallProvider";
import { premiumRoute } from "../../../lib/paywall/purchaseIntent";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext.ts";

const BACKGROUND_SOURCE = require("../../../assets/images/vocabulaire.jpg");
const WHITE = "#F7F6FD";
const MUTED = "rgba(232,232,246,0.82)";
const CYAN = "#74DDEE";
const PINK = "#E69CCF";
const GOLD = "#F2D28C";

type VocabularyTheme = {
  id: number;
  title: string;
  sub: string;
  route: string;
  isLocked: boolean;
  background: ImageSourcePropType;
};

const THEMES: VocabularyTheme[] = [
  {
    id: 1,
    title: "Gastronomie",
    sub: "Restaurants et cuisine de rue",
    route: "/voc/gastronomie",
    isLocked: false,
    background: require("../../../assets/images/bbq-card.jpg"),
  },
  {
    id: 2,
    title: "Premiers pas",
    sub: "Salutations et survie",
    route: "/voc/basics",
    isLocked: false,
    background: require("../../../assets/images/meet-card.jpg"),
  },
  {
    id: 6,
    title: "Transports et ville",
    sub: "S'orienter dans Séoul",
    route: "/voc/transport",
    isLocked: false,
    background: require("../../../assets/images/transport-card.jpg"),
  },
  {
    id: 3,
    title: "Culture des K-dramas",
    sub: "Expressions cultes et argot",
    route: "/voc/kdrama",
    isLocked: true,
    background: require("../../../assets/images/love.jpg"),
  },
  {
    id: 4,
    title: "Rencontres",
    sub: "Sentiments et rencontres",
    route: "/voc/romance",
    isLocked: true,
    background: require("../../../assets/images/sogeting.jpg"),
  },
  {
    id: 5,
    title: "Vie nocturne",
    sub: "Sorties, bars et soju",
    route: "/voc/nuit",
    isLocked: true,
    background: require("../../../assets/images/pocha2-card.jpg"),
  },
  {
    id: 7,
    title: "Urgences et santé",
    sub: "Hôpital et pharmacie",
    route: "/voc/sante",
    isLocked: true,
    background: require("../../../assets/images/safety.jpg"),
  },
  {
    id: 8,
    title: "Vie professionnelle",
    sub: "Travail et réseautage",
    route: "/voc/work",
    isLocked: true,
    background: require("../../../assets/images/businessmeeting-card.jpg"),
  },
];

const INCLUDED_THEMES = THEMES.filter((theme) => !theme.isLocked);

const PREMIUM_THEMES = THEMES.filter((theme) => theme.isLocked);

export default function VocabHub() {
  const { width, height, fontScale } = useWindowDimensions();
  const isLandscape = width > height;

  const responsive = useResponsiveLayout({
    maxWidth: isLandscape ? 1120 : 920,
  });

  const { hasPremiumAccess } = usePaywall();
  const { t } = useTranslation("vocabulary");
  const { setTrack } = useStore();

  const [resumeContext, setResumeContext] = useState<HomeResumeContext | null>(
    null,
  );
  const effectiveGap = responsive.isTablet || responsive.isDesktop ? 16 : 12;
  const gridColumns = (responsive.isTablet || responsive.isDesktop || isLandscape) &&
    responsive.safeContentWidth >= 680 && fontScale <= 1.3 ? 2 : 1;
  const gridItemWidth = responsive.getGridItemWidth(gridColumns, effectiveGap);
  const numericCardWidth = gridColumns === 1
    ? responsive.safeContentWidth
    : (responsive.safeContentWidth - effectiveGap) / gridColumns;
  // All eight collection cards share these exact dimensions in each viewport.
  // Reserve extra vertical space for wrapping on compact and large-text screens.
  const textExpansion = Math.max(0, fontScale - 1);
  const compact = numericCardWidth < 310;
  const cardHeight = Math.round(
    Math.max(132, Math.min(160, numericCardWidth * 0.42)) +
    (compact ? 12 : 0) + textExpansion * 150
  );
  const featureHeight = Math.round(
    Math.max(198, Math.min(286, responsive.safeContentWidth * 0.51)) +
    (compact ? 18 : 0) + textExpansion * 155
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

  const resumeTheme = useMemo(() => {
    if (resumeContext?.track !== "vocab") {
      return null;
    }

    return THEMES.find((theme) => theme.route === resumeContext.route) ?? null;
  }, [resumeContext]);

  const featuredTheme = resumeTheme ?? INCLUDED_THEMES[0];

  const isResume = !!resumeTheme;

  const openTheme = async (theme: VocabularyTheme) => {
    if (theme.isLocked && !hasPremiumAccess) {
      router.push(premiumRoute(theme.route));
      return;
    }

    await Promise.all([
      setTrack("vocab"),
      saveHomeResumeContext({
        track: "vocab",
        title: theme.title,
        detail: theme.sub,
        route: theme.route,
      }),
    ]);

    router.push(theme.route as any);
  };

  const translate = useVocabularyText();
  const back = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(tabs)");
  };

  const renderCollection = (theme: VocabularyTheme) => (
    <View key={theme.id} style={{ width: gridItemWidth }}>
      <VocabularyCollectionCard
        theme={theme}
        height={cardHeight}
        hasPremiumAccess={hasPremiumAccess}
        isCurrent={resumeTheme?.id === theme.id}
        onPress={() => void openTheme(theme)}
      />
    </View>
  );

  return (
    <View style={styles.safe}>
      <ResponsiveImmersiveBackground source={BACKGROUND_SOURCE} style={styles.background} resizeMode="cover">
        <LinearGradient
          colors={["rgba(14,17,37,0.46)", "rgba(18,19,43,0.66)", "rgba(14,17,37,0.94)"]}
          locations={[0, 0.43, 1]}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.scroll, { paddingHorizontal: responsive.horizontalPadding }]}
          >
            <View style={[styles.contentFrame, { maxWidth: responsive.maxWidth }]}>
              <View style={styles.header}>
                <Pressable accessibilityRole="button"
                  accessibilityLabel={translate("Retour à l’écran précédent")}
                  onPress={back} hitSlop={6}
                  style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
                  <ChevronLeft size={24} strokeWidth={2} color={WHITE} />
                </Pressable>
                <View style={styles.brandGroup}>
                  <View style={styles.brandIcon}>
                    <LinearGradient colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]} style={StyleSheet.absoluteFill} pointerEvents="none" />
                    <AppText variant="symbol" style={styles.white}>{"K"}</AppText>
                  </View>
                  <AppText variant="welcomeBrand" style={styles.white}>{"K-App"}</AppText>
                </View>
              </View>
              <VocabularyHero compact={responsive.isCompact} />
              <FeaturedCollectionCard
                theme={featuredTheme}
                height={featureHeight}
                isResume={isResume}
                hasPremiumAccess={hasPremiumAccess}
                onPress={() => void openTheme(featuredTheme)}
              />
              <View style={styles.section}>
                <CollectionSectionHeader title="COLLECTIONS INCLUSES"
                  subtitle={t("hub.includedCollections", { count: INCLUDED_THEMES.length })} />
                <View style={[styles.grid, { gap: effectiveGap }]}>{INCLUDED_THEMES.map(renderCollection)}</View>
              </View>
              <View style={styles.section}>
                <CollectionSectionHeader title="COLLECTIONS PREMIUM" premium
                  subtitle={t(hasPremiumAccess ? "hub.premiumActiveCollections" : "hub.premiumLockedCollections", { count: PREMIUM_THEMES.length })} />
                <View style={[styles.grid, { gap: effectiveGap }]}>{PREMIUM_THEMES.map(renderCollection)}</View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ResponsiveImmersiveBackground>
    </View>
  );
}

function VocabularyHero({ compact }: { compact: boolean }) {
  const { t } = useTranslation("vocabulary");
  return (
    <View style={styles.hero}>
      <View style={styles.eyebrow}>
        <View style={[styles.marker, { backgroundColor: PINK }]} />
        <AppText variant="sectionLabel" style={styles.sectionText}>COLLECTIONS · VOCABULAIRE</AppText>
      </View>
      <View style={styles.titleGroup}>
        <AppText variant="koreanPrimary" script="korean" style={styles.white}>어휘</AppText>
        <AppText variant={compact ? "welcomeTitleCompact" : "welcomeTitle"} style={styles.white}>Vocabulaire</AppText>
        <AppText variant="bodySecondary" style={styles.muted}>Apprends les mots dans leur contexte.</AppText>
      </View>
      <View style={styles.metaRow}>
        <View style={styles.levelPill}>
          <Sparkles size={16} color={GOLD} strokeWidth={1.8} />
          <AppText variant="sectionLabel" style={styles.gold}>NIVEAU 1</AppText>
        </View>
        <AppText variant="caption" style={[styles.muted, styles.metaCount]}>
          {t("hub.includedCount", { count: INCLUDED_THEMES.length })}{" · "}{t("hub.premiumCount", { count: PREMIUM_THEMES.length })}
        </AppText>
      </View>
    </View>
  );
}

function FeaturedCollectionCard({ theme, height, isResume, hasPremiumAccess, onPress }: {
  theme: VocabularyTheme; height: number; isResume: boolean; hasPremiumAccess: boolean; onPress: () => void;
}) {
  const translate = useVocabularyText();
  const locked = theme.isLocked && !hasPremiumAccess;
  return (
    <View style={styles.featureGlow}>
      <LinearGradient colors={["#F4BAED", "#A58DDF", "#EB9AD4"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.featureBorder}>
        <Pressable accessibilityRole="button"
          accessibilityLabel={translate(isResume ? "À continuer" : "Pour commencer") + ". " + translate(theme.title) + ". " + translate(theme.sub)}
          accessibilityHint={translate(locked ? "Ouvre l'accès Premium" : "Ouvre cette collection")}
          onPress={onPress}
          style={({ pressed }) => [styles.featureCard, { minHeight: height }, pressed && styles.pressed]}>
          <ResponsiveCardBackground source={theme.background} resizeMode="cover" style={StyleSheet.absoluteFill} pointerEvents="none" />
          <LinearGradient colors={["rgba(19,17,36,0.76)", "rgba(19,17,36,0.28)", "rgba(19,17,36,0.04)"]}
            locations={[0, 0.36, 1]} start={{ x: 0, y: 0.4 }} end={{ x: 1, y: 0.4 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
          <LinearGradient colors={["rgba(16,18,37,0.15)", "transparent", "rgba(16,18,37,0.68)"]}
            locations={[0, 0.42, 1]} style={StyleSheet.absoluteFill} pointerEvents="none" />
          <View style={styles.featureTop}>
            <View style={styles.kicker}>
              <View style={[styles.dot, { backgroundColor: PINK }]} />
              <AppText variant="sectionLabel" style={styles.sectionText}>{isResume ? "À CONTINUER" : "POUR COMMENCER"}</AppText>
            </View>
            {theme.isLocked && <AccessBadge theme={theme} hasPremiumAccess={hasPremiumAccess} isCurrent={false} />}
          </View>
          <View style={styles.featureCopy}>
            <AppText variant="featureTitle" style={styles.white}>{theme.title}</AppText>
            <AppText variant="bodySecondary" style={styles.muted}>Vocabulaire · {theme.sub}</AppText>
          </View>
          <View style={styles.featureFooter}>
            <View style={styles.featureFooterCopy}>
              <View style={styles.footerRule} />
              <AppText variant="sectionLabel" style={styles.featureAction}>{locked ? "DÉBLOQUER PREMIUM" : "OUVRIR LA COLLECTION"}</AppText>
            </View>
            <CardArrow locked={locked} featured />
          </View>
        </Pressable>
      </LinearGradient>
    </View>
  );
}

function CollectionSectionHeader({ title, subtitle, premium = false }: { title: string; subtitle: string; premium?: boolean }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.eyebrow}>
        <View style={[styles.marker, { backgroundColor: premium ? PINK : CYAN }]} />
        <AppText variant="sectionLabel" style={styles.sectionText}>{title}</AppText>
      </View>
      <View style={styles.sectionSubRow}>
        <AppText variant="bodySecondary" style={[styles.muted, styles.sectionSub]}>{subtitle}</AppText>
        <View style={styles.sectionLine}>
          <LinearGradient colors={["transparent", premium ? PINK : CYAN, "#D5B4ED"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
        </View>
      </View>
    </View>
  );
}

function VocabularyCollectionCard({ theme, height, hasPremiumAccess, isCurrent, onPress }: {
  theme: VocabularyTheme; height: number; hasPremiumAccess: boolean; isCurrent: boolean; onPress: () => void;
}) {
  const translate = useVocabularyText();
  const locked = theme.isLocked && !hasPremiumAccess;
  return (
    <Pressable accessibilityRole="button"
      accessibilityLabel={translate(theme.title) + ". " + translate(theme.sub) + ". " + translate(theme.isLocked ? "Premium" : "Incluse") + "." + (isCurrent ? " " + translate("En cours.") : "")}
      accessibilityHint={translate(locked ? "Ouvre l'accès Premium" : "Ouvre cette collection")}
      onPress={onPress}
      style={({ pressed }) => [
        styles.collectionCard, { height },
        theme.isLocked ? styles.premiumCard : styles.includedCard,
        isCurrent && styles.currentCard, pressed && styles.pressed,
      ]}>
      <ResponsiveCardBackground source={theme.background} resizeMode="cover" style={StyleSheet.absoluteFill} pointerEvents="none" />
      <LinearGradient colors={["rgba(18,22,39,0.78)", "rgba(18,22,39,0.30)", "rgba(18,22,39,0.04)"]}
        locations={[0, 0.34, 1]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <LinearGradient colors={["rgba(12,15,32,0.43)", "transparent", "rgba(12,15,32,0.48)"]} locations={[0, 0.48, 1]} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <View style={styles.collectionTop}>
        <AccessBadge theme={theme} hasPremiumAccess={hasPremiumAccess} isCurrent={isCurrent} />
      </View>
      <View style={styles.collectionBottom}>
        <View style={styles.collectionCopy}>
          <AppText variant="sectionTitle" style={styles.white}>{theme.title}</AppText>
          <AppText variant="bodySecondary" style={styles.muted}>{theme.sub}</AppText>
        </View>
        <CardArrow locked={locked} />
      </View>
    </Pressable>
  );
}

function AccessBadge({ theme, hasPremiumAccess, isCurrent }: { theme: VocabularyTheme; hasPremiumAccess: boolean; isCurrent: boolean }) {
  const locked = theme.isLocked && !hasPremiumAccess;
  const active = theme.isLocked && hasPremiumAccess;
  const color = isCurrent && !locked ? CYAN : active ? PINK : GOLD;
  return (
    <View style={[styles.accessBadge, { borderColor: color + "80" }]}>
      {locked ? <LockKeyhole size={11} color={color} strokeWidth={2} /> :
        active && !isCurrent ? <Check size={12} color={color} strokeWidth={2.2} /> :
        <View style={[styles.dot, { backgroundColor: color }]} />}
      <AppText variant="caption" style={{ color, flexShrink: 1 }}>
        {locked ? "À DÉBLOQUER" : isCurrent ? "EN COURS" : active ? "ACCÈS ACTIF" : "INCLUSE"}
      </AppText>
    </View>
  );
}

function CardArrow({ locked, featured = false }: { locked: boolean; featured?: boolean }) {
  return (
    <View style={[styles.arrow, featured && styles.featureArrow]}>
      {locked ? <LockKeyhole size={17} color={GOLD} strokeWidth={1.8} /> : <ArrowRight size={22} color={WHITE} strokeWidth={1.8} />}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0E1125" },
  background: { flex: 1 },
  safeArea: { flex: 1 },
  scroll: { paddingTop: 12, paddingBottom: 36 },
  contentFrame: { width: "100%", alignSelf: "center", gap: 24 },
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  backButton: { width: 44, height: 44, borderRadius: 16, borderWidth: 1, borderColor: "rgba(226,232,248,0.19)", backgroundColor: "rgba(118,116,161,0.20)", alignItems: "center", justifyContent: "center" },
  brandGroup: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  brandIcon: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: "rgba(198,146,238,0.45)", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  white: { color: WHITE },
  muted: { color: MUTED },
  gold: { color: GOLD },
  hero: { gap: 16 },
  eyebrow: { flexDirection: "row", alignItems: "center", gap: 10 },
  marker: { width: 3, height: 18, borderRadius: 2, flexShrink: 0 },
  sectionText: { color: "#E5E3F3", flexShrink: 1 },
  titleGroup: { gap: 4 },
  metaRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10 },
  metaCount: { flexShrink: 1 },
  levelPill: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 8, paddingHorizontal: 13, borderRadius: 22, borderWidth: 1, borderColor: "rgba(242,210,140,0.55)", backgroundColor: "rgba(74,54,30,0.28)" },
  featureGlow: { borderRadius: 24, shadowColor: "#CF8BEF", shadowOpacity: 0.28, shadowRadius: 14, shadowOffset: { width: 0, height: 3 } },
  featureBorder: { borderRadius: 24, padding: StyleSheet.hairlineWidth },
  featureCard: { borderRadius: 23, overflow: "hidden", backgroundColor: "#20213B", padding: 16, justifyContent: "space-between", gap: 14 },
  featureTop: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 },
  kicker: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 11, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: "rgba(219,180,238,0.35)", backgroundColor: "rgba(16,16,34,0.76)", maxWidth: "100%" },
  dot: { width: 6, height: 6, borderRadius: 3, flexShrink: 0 },
  featureCopy: { gap: 5 },
  featureFooter: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  featureFooterCopy: { flex: 1, minWidth: 0, gap: 11 },
  footerRule: { height: 1, backgroundColor: "rgba(222,212,243,0.33)" },
  featureAction: { color: "#F5B7E9" },
  section: { gap: 12 },
  sectionHeader: { gap: 5 },
  sectionSubRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingLeft: 13 },
  sectionSub: { flexShrink: 1 },
  sectionLine: { flex: 1, minWidth: 12, height: 1, overflow: "hidden" },
  grid: { flexDirection: "row", flexWrap: "wrap", alignItems: "stretch" },
  collectionCard: { width: "100%", padding: 13, borderWidth: StyleSheet.hairlineWidth, borderRadius: 20, overflow: "hidden", backgroundColor: "#1C213C", justifyContent: "space-between", gap: 6 },
  includedCard: { borderColor: "rgba(116,221,238,0.45)" },
  premiumCard: { borderColor: "rgba(230,156,207,0.62)" },
  currentCard: { borderColor: "#D8B3F5" },
  collectionTop: { flexDirection: "row", justifyContent: "flex-end" },
  collectionBottom: { flexDirection: "row", alignItems: "center", gap: 9 },
  collectionCopy: { flex: 1, minWidth: 0, gap: 3 },
  accessBadge: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 4, paddingHorizontal: 9, borderRadius: 20, borderWidth: 1, backgroundColor: "rgba(16,17,31,0.88)", maxWidth: "100%" },
  arrow: { width: 38, height: 38, borderRadius: 19, backgroundColor: "rgba(67,58,87,0.55)", borderWidth: 1, borderColor: "rgba(222,206,240,0.34)", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  featureArrow: { width: 44, height: 44, borderRadius: 22, borderColor: "rgba(246,180,226,0.62)" },
  pressed: { opacity: 0.78 },
});
