import { backOrReplace } from "../../../lib/backNavigation";
import { EntitlementBadge } from "../../../components/ui/entitlement-badge";
import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { Image as ExpoImage } from "expo-image";
import { Asset } from "expo-asset";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import {
  Check,
  ArrowRight,
  ChevronLeft,
  LockKeyhole,
  Sparkles,
} from "lucide-react-native";
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaView,
} from "react-native-safe-area-context";

import { useStore } from "../../../_store";
import { AppText } from "../../../components/app-text";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext";
import { SeoulMidnightGlass } from "../../../constants/theme";
import { GRAMMAR_MOBILE_BACKGROUND, GRAMMAR_TABLET_BACKGROUND } from "../../../constants/grammar-backgrounds";
import {
  CONTENT_REFS,
  GRAMMAR_CHAPTERS,
  GRAMMAR_CONCEPTS,
  GRAMMAR_STAGE_BY_ID,
  GRAMMAR_STAGE_IDS,
  type GrammarPrerequisite,
  type GrammarStageId,
} from "../../../data/grammar";
import { useResponsiveLayout } from "../../../hooks/useResponsiveLayout";
import {
  canAccessGrammarStage,
  getGrammarJourneyCompletion,
  getGrammarStageAccess,
  getGrammarStageState,
} from "../../../lib/grammar";
import { usePaywall } from "../../../lib/paywall/PaywallProvider";
import { premiumRoute } from "../../../lib/paywall/purchaseIntent";

const WHITE = "#F7F6FD";
const MUTED = "rgba(232,232,246,0.82)";
const SOFT = "rgba(232,232,246,0.62)";
const CYAN = "#74DDEE";
const PINK = "#E69CCF";
const GOLD = "#F2D28C";
const GRAMMAR_LIGHT = "#B8B4E2";
const PREMIUM_GOLD = SeoulMidnightGlass.colors.premiumGold;
const COMPLETED_MINT = "#A7D7C4";

function getCompletedContentRefs(completed: Record<string, boolean>) {
  return new Set(
    CONTENT_REFS.filter((contentRef) => {
      const normalizedId = contentRef.id
        .replace(/[^a-zA-Z0-9]+/gu, "_")
        .toLowerCase();
      return completed[contentRef.id] || completed[normalizedId];
    }).map((contentRef) => contentRef.id),
  );
}

function prerequisiteLabel(prerequisite: GrammarPrerequisite): string {
  if (prerequisite.kind === "stage") {
    return GRAMMAR_STAGE_BY_ID[prerequisite.stageId].title;
  }
  if (prerequisite.kind === "concept") {
    return (
      GRAMMAR_CONCEPTS.find((concept) => concept.id === prerequisite.conceptId)
        ?.form ?? prerequisite.conceptId
    );
  }
  return (
    CONTENT_REFS.find(
      (contentRef) => contentRef.id === prerequisite.contentRefId,
    )?.title ?? prerequisite.contentRefId
  );
}

export default function GrammarHubScreen() {
  const translate = useVocabularyText();
  const { progress, setTrack } = useStore();
  const { hasPremiumAccess: isPremium } = usePaywall();
  const { width, height, fontScale } = useWindowDimensions();
  const isLandscape = width > height;
  const responsive = useResponsiveLayout({
    maxWidth: isLandscape ? 1120 : 920,
  });
  const effectiveGap = responsive.isTablet || responsive.isDesktop ? 16 : 12;
  const gridColumns = (responsive.isTablet || responsive.isDesktop || isLandscape) &&
    responsive.safeContentWidth >= 680 && fontScale <= 1.3 ? 2 : 1;
  const gridItemWidth = responsive.getGridItemWidth(gridColumns, effectiveGap);
  const numericCardWidth = gridColumns === 1 ? responsive.safeContentWidth :
    (responsive.safeContentWidth - effectiveGap) / gridColumns;
  const textExpansion = Math.max(0, fontScale - 1);
  const cardHeight = Math.round(Math.max(144, Math.min(174, numericCardWidth * 0.44)) +
    (numericCardWidth < 310 ? 12 : 0) + textExpansion * 150);
  const featureHeight = Math.round(Math.max(198, Math.min(286, responsive.safeContentWidth * 0.51)) +
    (numericCardWidth < 310 ? 18 : 0) + textExpansion * 155);
  // A wide window uses the wider composition, even on a rotated phone.
  const backgroundSource = responsive.isTablet || responsive.isDesktop || isLandscape
    ? GRAMMAR_TABLET_BACKGROUND : GRAMMAR_MOBILE_BACKGROUND;
  // Fit the supplied composition by width on phones in portrait; on wider
  // windows cap the foreground scale so the city and lamp stay in view.
  const artwork = Asset.fromModule(backgroundSource);
  const [loadedArtwork, setLoadedArtwork] = React.useState<{ source: typeof backgroundSource; width: number; height: number } | null>(null);
  const dimensions = loadedArtwork && loadedArtwork.source === backgroundSource ? loadedArtwork : artwork;
  const ratio = dimensions.width && dimensions.height ? dimensions.width / dimensions.height : 9 / 16;
  const [backgroundFrame, setBackgroundFrame] = React.useState<{ width: number; height: number } | null>(null);
  const frameWidth = backgroundFrame?.width ?? width;
  const frameHeight = backgroundFrame?.height ?? height;
  const artWidth = Math.min(frameWidth, frameHeight * ratio / (frameWidth > frameHeight ? 0.48 : 0.90));
  const artHeight = artWidth / ratio;
  const back = () => backOrReplace();

  const grammarProgress = progress.grammarProgress;
  const completedContentRefs = React.useMemo(
    () => getCompletedContentRefs(progress.completed),
    [progress.completed],
  );
  const completion = getGrammarJourneyCompletion(grammarProgress);
  const completedStages = Math.round(completion * GRAMMAR_STAGE_IDS.length);

  const nextStageId = React.useMemo(() => {
    const resumable =
      grammarProgress.lastStageId &&
      grammarProgress.stages[grammarProgress.lastStageId]?.activeSession &&
      !grammarProgress.stages[grammarProgress.lastStageId]?.activeSession
        ?.completedAt
        ? grammarProgress.lastStageId
        : undefined;

    return (
      resumable ??
      GRAMMAR_STAGE_IDS.find((stageId) => {
        const state = getGrammarStageState(grammarProgress, stageId);
        return state !== "practiced" && state !== "mastered";
      }) ??
      GRAMMAR_STAGE_IDS[0]
    );
  }, [grammarProgress]);

  const nextStage = GRAMMAR_STAGE_BY_ID[nextStageId];
  const nextStageAccess = getGrammarStageAccess(
    grammarProgress,
    nextStageId,
    completedContentRefs,
  );
  const nextStagePremiumLocked = !canAccessGrammarStage(nextStage, isPremium);
  const nextStagePrerequisiteLocked = !nextStageAccess.canOpen;
  const nextStageSession = grammarProgress.stages[nextStageId]?.activeSession;
  const isResume = !!nextStageSession && !nextStageSession.completedAt;

  const openStage = React.useCallback(
    (stageId: GrammarStageId, openTheory = false) => {
      if (!canAccessGrammarStage(GRAMMAR_STAGE_BY_ID[stageId], isPremium)) {
        router.push(premiumRoute(`/grammar/${stageId}`, openTheory ? { theory: "open" } : undefined));
        return;
      }
      const access = getGrammarStageAccess(
        grammarProgress,
        stageId,
        completedContentRefs,
      );
      if (!access.canOpen) return;
      setTrack("grammar");
      router.push({
        pathname: "/grammar/[stageId]",
        params: openTheory ? { stageId, theory: "open" } : { stageId },
      } as never);
    },
    [completedContentRefs, grammarProgress, isPremium, setTrack],
  );

  return (
    <View style={styles.safe}>
      <View style={styles.background} onLayout={({ nativeEvent: { layout } }) => {
        if (layout.width > 0 && layout.height > 0) setBackgroundFrame(previous =>
          previous?.width === layout.width && previous.height === layout.height ? previous :
            { width: layout.width, height: layout.height });
      }}>
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          {artWidth < frameWidth - 1 && (
            <ResponsiveImmersiveBackground source={backgroundSource} resizeMode="cover"
              blurRadius={18} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.22 }} />
          )}
          <View style={[styles.artworkFrame, { width: artWidth, height: artHeight }]}>
            <ExpoImage source={backgroundSource} contentFit="contain" contentPosition="top center"
              cachePolicy="memory-disk" transition={0} style={StyleSheet.absoluteFill}
              onLoad={({ source }) => {
                if (source.width > 0 && source.height > 0) {
                  setLoadedArtwork(previous => previous?.source === backgroundSource && previous.width === source.width && previous.height === source.height ? previous : { source: backgroundSource, width: source.width, height: source.height });
                }
              }} />
            <LinearGradient colors={["transparent", "rgba(14,17,37,0.12)", "#0E1125"]}
              locations={[0, 0.65, 1]} style={StyleSheet.absoluteFill} />
          </View>
        </View>
        <LinearGradient colors={["rgba(14,17,37,0.32)", "rgba(18,19,43,0.45)", "rgba(14,17,37,0.88)"]}
          locations={[0, 0.43, 1]} style={StyleSheet.absoluteFill} pointerEvents="none" />
        <SafeAreaView style={styles.safeArea}>
          <ScrollView showsVerticalScrollIndicator={false}
            contentContainerStyle={[styles.scroll, { paddingHorizontal: responsive.horizontalPadding }]}>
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
              <GrammarHero compact={responsive.isCompact} completedStages={completedStages} />
              <FeaturedGrammarCard stageId={nextStageId} isResume={isResume}
                premiumLocked={nextStagePremiumLocked} prerequisiteLocked={nextStagePrerequisiteLocked}
                completion={completion} height={featureHeight} onPress={() => openStage(nextStageId)} />
              <GrammarStartingPointCard onPress={() => openStage("present-actions", true)} />
            {GRAMMAR_CHAPTERS.map((chapter) => (
              <View key={chapter.id} style={styles.section}>
                <GrammarSectionHeader
                  title={`CHAPITRE ${String(chapter.number).padStart(2, "0")} · ${chapter.title}`}
                  subtitle={`${chapter.stageIds.length} étapes · progression A0 → A1`}
                />

                <View
                  style={[
                    styles.grid,
                    { gap: effectiveGap },
                  ]}
                >
                  {chapter.stageIds.map((stageId) => {
                    const stage = GRAMMAR_STAGE_BY_ID[stageId];
                    const state = getGrammarStageState(
                      grammarProgress,
                      stageId,
                    );
                    const access = getGrammarStageAccess(
                      grammarProgress,
                      stageId,
                      completedContentRefs,
                    );
                    const isPremiumStage = stage.access === "premium";
                    const premiumLocked = !canAccessGrammarStage(
                      stage,
                      isPremium,
                    );
                    const prerequisiteLocked = !access.canOpen;
                    const disabled = prerequisiteLocked && !premiumLocked;
                    const completed =
                      state === "practiced" || state === "mastered";
                    const isCurrent = stageId === nextStageId && !completed;
                    const missingRecommended = access.missingRecommended[0];
                    // Resolve each grammar notation before joining: the final
                    // string can mix Korean forms and French editorial labels.
                    // Keep the canonical concept forms untouched.
                    const conceptForms = stage.conceptIds
                      .slice(0, 3)
                      .map(
                        (conceptId) =>
                          GRAMMAR_CONCEPTS.find(
                            (concept) => concept.id === conceptId,
                          )?.form,
                      )
                      .filter((form): form is string => !!form)
                      .map((form) => translate(form))
                      .join(" · ");

                    const status = premiumLocked
                      ? "PREMIUM"
                      : prerequisiteLocked
                        ? "À VENIR"
                        : completed
                          ? state === "mastered"
                            ? "MAÎTRISÉE"
                            : "TERMINÉE"
                          : state === "discovered" || isCurrent
                            ? "EN COURS"
                            : "DISPONIBLE";

                    const helper = premiumLocked
                      ? "Inclus avec K-App Premium"
                      : prerequisiteLocked
                        ? `Requis : ${access.missingBlocking
                            .map((item) => prerequisiteLabel(item.prerequisite))
                            .join(", ")}`
                        : missingRecommended
                          ? `Ordre conseillé : après ${prerequisiteLabel(
                              missingRecommended.prerequisite,
                            )}`
                          : stage.communicativeGoal;

                    return (
                      <View key={stageId} style={{ width: gridItemWidth }}>
                        <GrammarStageCard
                          stageId={stageId}
                          status={status}
                          helper={helper}
                          conceptForms={conceptForms}
                          isPremiumStage={isPremiumStage}
                          premiumLocked={premiumLocked}
                          prerequisiteLocked={prerequisiteLocked}
                          completed={completed}
                          isCurrent={isCurrent}
                          disabled={disabled}
                          height={cardHeight}
                          onPress={() => openStage(stageId, true)}
                        />
                      </View>
                    );
                  })}
                </View>
              </View>
            ))}
          </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    </View>
  );
}

function GrammarHero({ compact, completedStages }: { compact: boolean; completedStages: number }) {
  return (
    <View style={styles.hero}>
      <View style={styles.eyebrow}>
        <View style={[styles.marker, { backgroundColor: PINK }]} />
        <AppText variant="sectionLabel" style={styles.sectionText}>PARCOURS · GRAMMAIRE</AppText>
      </View>
      <View style={styles.titleGroup}>
        <AppText variant="koreanPrimary" script="korean" style={styles.white}>문법</AppText>
        <AppText variant={compact ? "welcomeTitleCompact" : "welcomeTitle"} style={styles.white}>Grammaire</AppText>
        <AppText variant="bodySecondary" style={styles.muted}>Construis des phrases naturelles, étape par étape.</AppText>
      </View>
      <View style={styles.metaRow}>
        <View style={styles.levelPill}>
          <Sparkles size={16} color={GOLD} strokeWidth={1.8} />
          <AppText variant="sectionLabel" style={styles.gold}>A0 → A1</AppText>
        </View>
        <AppText variant="caption" style={[styles.muted, styles.metaCount]}>{`${completedStages} / ${GRAMMAR_STAGE_IDS.length} étapes`}</AppText>
      </View>
    </View>
  );
}

function CardArrow({ locked, featured = false, completed = false, prerequisite = false }: {
  locked: boolean; featured?: boolean; completed?: boolean; prerequisite?: boolean;
}) {
  return (
    <View style={[styles.arrow, featured && styles.featureArrow]}>
      {locked ? <LockKeyhole size={17} color={prerequisite ? SOFT : GOLD} strokeWidth={1.8} /> :
        completed ? <Check size={19} color={COMPLETED_MINT} strokeWidth={1.8} /> :
        <ArrowRight size={22} color={WHITE} strokeWidth={1.8} />}
    </View>
  );
}

function FeaturedGrammarCard({ stageId, isResume, premiumLocked, prerequisiteLocked, completion, height, onPress }: {
  stageId: GrammarStageId; isResume: boolean; premiumLocked: boolean; prerequisiteLocked: boolean;
  completion: number; height: number; onPress: () => void;
}) {
  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  const level = stage.status === "pre-a1" ? "A0" : "A1";
  const percent = Math.max(0, Math.min(100, Math.round(completion * 100)));
  return (
    <View style={styles.featureGlow}>
      <LinearGradient colors={["#F4BAED", "#A58DDF", "#EB9AD4"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.featureBorder}>
        <Pressable accessibilityRole="button" disabled={prerequisiteLocked && !premiumLocked}
          accessibilityState={{ disabled: prerequisiteLocked && !premiumLocked }} onPress={onPress}
          style={({ pressed }) => [styles.featureCard, { minHeight: height }, pressed && styles.pressed]}>
          <LinearGradient colors={["#2B2843", "#1D2037", "#15182D"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill} pointerEvents="none" />
          <LinearGradient colors={["rgba(230,156,207,0.16)", "transparent", "rgba(165,141,223,0.10)"]}
            locations={[0, 0.43, 1]} style={StyleSheet.absoluteFill} pointerEvents="none" />
          <View style={styles.featureTop}>
            <View style={styles.kicker}>
              <View style={[styles.dot, { backgroundColor: PINK }]} />
              <AppText variant="sectionLabel" style={styles.sectionText}>{isResume ? "À CONTINUER" : "PROCHAINE ÉTAPE"}</AppText>
            </View>
            <EntitlementBadge requiresPremium={stage.access === "premium"} />
          </View>
          <View style={styles.featureCopy}>
            <AppText variant="caption" style={styles.stageIndex}>{`ÉTAPE ${String(stage.number).padStart(2, "0")} · NIVEAU ${level}`}</AppText>
            <AppText variant="featureTitle" style={styles.white}>{stage.title}</AppText>
            <AppText variant="bodySecondary" style={styles.muted}>{stage.communicativeGoal}</AppText>
          </View>
          <View style={styles.featureFooter}>
            <View style={styles.featureFooterCopy}>
              <View style={styles.progressRow}>
                <View style={styles.progressTrack}>
                  <LinearGradient colors={["#A58DDF", "#F5B7E9"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                    style={[styles.progressFill, { width: `${percent}%` as `${number}%` }]} />
                </View>
                <AppText variant="caption" style={styles.muted}>{percent}%</AppText>
              </View>
              <AppText variant="sectionLabel" style={styles.featureAction}>{premiumLocked ? "DÉBLOQUER PREMIUM" :
                prerequisiteLocked ? "PRÉREQUIS À TERMINER" : isResume ? "REPRENDRE LA LEÇON" : "COMMENCER LA LEÇON"}</AppText>
            </View>
            <CardArrow locked={premiumLocked || prerequisiteLocked} prerequisite={prerequisiteLocked && !premiumLocked} featured />
          </View>
        </Pressable>
      </LinearGradient>
    </View>
  );
}

function GrammarStartingPointCard({ onPress }: { onPress: () => void }) {
  const translate = useVocabularyText();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={translate("Commencer par une phrase simple")} onPress={onPress}
      style={({ pressed }) => [styles.collectionCard, styles.includedCard, styles.startingCard, pressed && styles.pressed]}>
      <LinearGradient colors={["#263844", "#22243D", "#171B30"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill} pointerEvents="none" />
      <View style={styles.collectionBottom}>
        <View style={styles.startingIcon}><Sparkles size={19} color={CYAN} strokeWidth={1.8} /></View>
        <View style={styles.collectionCopy}>
          <AppText variant="sectionLabel" style={styles.featureAction}>POUR BIEN COMMENCER</AppText>
          <AppText variant="sectionTitle" style={styles.white}>Commencer par une phrase simple</AppText>
          <AppText variant="bodySecondary" style={styles.muted}>Avant d’étudier la grammaire, découvre d’abord la structure de la phrase coréenne.</AppText>
        </View>
        <CardArrow locked={false} />
      </View>
    </Pressable>
  );
}

function GrammarSectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.eyebrow}>
        <View style={[styles.marker, { backgroundColor: CYAN }]} />
        <AppText variant="sectionLabel" style={styles.sectionText}>{title}</AppText>
      </View>
      <View style={styles.sectionSubRow}>
        <AppText variant="bodySecondary" style={[styles.muted, styles.sectionSub]}>{subtitle}</AppText>
        <View style={styles.sectionLine}>
          <LinearGradient colors={["transparent", CYAN, "#D5B4ED"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
        </View>
      </View>
    </View>
  );
}

function GrammarStageCard({ stageId, status, helper, conceptForms, isPremiumStage, premiumLocked, prerequisiteLocked, completed, isCurrent, disabled, height, onPress }: {
  stageId: GrammarStageId; status: string; helper: string; conceptForms: string; isPremiumStage: boolean;
  premiumLocked: boolean; prerequisiteLocked: boolean; completed: boolean; isCurrent: boolean;
  disabled: boolean; height: number; onPress: () => void;
}) {
  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  const level = stage.status === "pre-a1" ? "A0" : "A1";
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [styles.collectionCard, { minHeight: height },
        isPremiumStage ? styles.premiumCard : styles.includedCard,
        completed && styles.completedBorder, isCurrent && styles.currentCard,
        prerequisiteLocked && !premiumLocked && styles.blocked, pressed && styles.pressed]}>
      <LinearGradient colors={premiumLocked ? ["#2D2635", "#1B1B2D"] : ["#29263D", "#1C213C", "#181B30"]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <LinearGradient colors={["rgba(198,146,238,0.13)", "transparent"]} start={{ x: 0, y: 0 }} end={{ x: 0.7, y: 0.8 }}
        style={StyleSheet.absoluteFill} pointerEvents="none" />
      <View style={styles.stageTop}>
        <AppText variant="sectionLabel" style={styles.stageIndex}>{`ÉTAPE ${String(stage.number).padStart(2, "0")} · ${level}`}</AppText>
        <EntitlementBadge requiresPremium={isPremiumStage} />
      </View>
      <View style={styles.collectionBottom}>
        <View style={styles.collectionCopy}>
          <AppText variant="sectionTitle" style={styles.white}>{stage.title}</AppText>
          <AppText variant="bodySecondary" style={styles.muted}>{helper}</AppText>
          {!!conceptForms && <AppText variant="caption" style={styles.conceptForms}>{conceptForms}</AppText>}
          {!premiumLocked && (prerequisiteLocked || completed || isCurrent || status === "EN COURS") &&
            <StatusPill status={status} premiumLocked={premiumLocked} prerequisiteLocked={prerequisiteLocked} completed={completed} isCurrent={isCurrent} />}
        </View>
        <CardArrow locked={premiumLocked || prerequisiteLocked} prerequisite={prerequisiteLocked && !premiumLocked} completed={completed} />
      </View>
    </Pressable>
  );
}

function StatusPill({
  status,
  premiumLocked,
  prerequisiteLocked,
  completed,
  isCurrent,
}: {
  status: string;
  premiumLocked: boolean;
  prerequisiteLocked: boolean;
  completed: boolean;
  isCurrent: boolean;
}) {
  return (
    <View style={styles.statusPill}>
      {premiumLocked || prerequisiteLocked ? (
        <LockKeyhole size={10} color={premiumLocked ? PREMIUM_GOLD : SOFT} />
      ) : completed ? (
        <Check size={10} color={COMPLETED_MINT} />
      ) : (
        <View style={styles.statusDot} />
      )}
      <AppText variant="caption" style={styles.statusText}>
        {premiumLocked
          ? "À DÉBLOQUER"
          : prerequisiteLocked
            ? "À VENIR"
            : isCurrent
              ? "EN COURS"
              : status}
      </AppText>
    </View>
  );
}


const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0E1125" },
  background: { flex: 1, overflow: "hidden", backgroundColor: "#0E1125" },
  artworkFrame: { position: "absolute", top: 0, alignSelf: "center", overflow: "hidden" },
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
  stageIndex: { color: "#C9BCE9", flexShrink: 1 },
  stageTop: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 6 },
  conceptForms: { color: GRAMMAR_LIGHT },
  startingCard: { minHeight: 112, justifyContent: "center" },
  startingIcon: { width: 38, height: 38, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(116,221,238,0.45)", backgroundColor: "rgba(116,221,238,0.10)", alignItems: "center", justifyContent: "center" },
  progressRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  progressTrack: { flex: 1, height: 4, borderRadius: 3, backgroundColor: "rgba(222,212,243,0.25)", overflow: "hidden" },
  progressFill: { height: 4, borderRadius: 3 },
  completedBorder: { borderColor: "rgba(167,215,196,0.32)" },
  blocked: { opacity: 0.60 },
  statusPill: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(184,180,226,0.30)", backgroundColor: "rgba(12,10,22,0.50)" },
  statusDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: GRAMMAR_LIGHT },
  statusText: { color: "rgba(217,214,243,0.84)" },
});
