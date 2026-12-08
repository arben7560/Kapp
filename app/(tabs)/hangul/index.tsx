import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import type { i18n } from "i18next";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
  Play,
} from "lucide-react-native";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, {
  Circle,
  Defs,
  Stop,
  LinearGradient as SvgLinearGradient,
} from "react-native-svg";
import { useStore } from "../../../_store";
import { AppText } from "../../../components/app-text";
import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { HANGUL_MODULES as HANGUL_CURRICULUM_MODULES } from "../../../data/hangul/curriculum";
import { useResponsiveLayout } from "../../../hooks/useResponsiveLayout";
import { backOrReplace } from "../../../lib/backNavigation";
import {
  hangulContentText,
  hangulUiText,
  type HangulUiKey,
} from "../../../lib/i18n/hangulDisplay";

const MOBILE_BACKGROUND_SOURCE = require("../../../assets/images/hangul-mobile.png");
const TABLET_BACKGROUND_SOURCE = require("../../../assets/images/hangul-tablette.png");
const CYAN = "#74DDEE";
const PINK = "#E69CCF";
const LAVENDER = "#B8A0F4";
const SUCCESS = "#4BE5AE";
const WHITE = "#F7F6FD";
const MUTED = "rgba(232,232,246,0.78)";

type HangulHubModule = {
  id: string;
  title: string;
  sub: string;
  icon: string;
  href: string;
  isLocked?: boolean;
  kind?: "lesson" | "assessment" | "bridge";
};

type Requirement = {
  title: string;
  route: string;
};

// ──────────────────────────────────────────────
// MODULES
// ──────────────────────────────────────────────

const HANGUL_MODULES: HangulHubModule[] = [
  ...HANGUL_CURRICULUM_MODULES.map((module) => ({
    id: module.id,
    title: module.title,
    sub: module.subtitle,
    href: module.route,
    icon: module.icon,
    isLocked: false,
    kind: "lesson" as const,
  })),

  {
    id: "hangul_assessment",
    title: "Évaluation Hangul",
    sub: "Décodage cumulatif sans romanisation",
    href: "/(tabs)/hangul/assessment",
    icon: "한",
    isLocked: false,
    kind: "assessment",
  },

  {
    id: "hangul_bridge",
    title: "Lecture guidée",
    sub: "Lecture guidée, vocabulaire et écoute lente",
    href: "/(tabs)/hangul/bridge",
    icon: "읽",
    isLocked: false,
    kind: "bridge",
  },
];

// ──────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────

function getModuleCompletion(
  module: HangulHubModule,
  progress: any,
  assessmentPassed: boolean,
) {
  if (module.id === "hangul_assessment") {
    return assessmentPassed;
  }

  return !!progress.completed?.[module.id];
}

function getModuleProgress(
  module: HangulHubModule,
  progress: any,
  assessmentPassed: boolean,
) {
  if (getModuleCompletion(module, progress, assessmentPassed)) {
    return 1;
  }

  if (module.kind !== "lesson") {
    return 0;
  }

  const curriculumModule = HANGUL_CURRICULUM_MODULES.find(
    (candidate) => candidate.id === module.id,
  );

  if (!curriculumModule || curriculumModule.scenes.length === 0) {
    return 0;
  }

  const lesson = progress.hangulProgress?.lessons?.[module.id];

  const completedScenes = curriculumModule.scenes.filter(
    (scene) => !!lesson?.completedScenes?.[scene.id],
  ).length;

  return Math.min(1, completedScenes / curriculumModule.scenes.length);
}

function getCurrentSceneTitle(
  module: HangulHubModule,
  progress: any,
  instance: i18n,
) {
  if (module.kind !== "lesson") {
    return null;
  }

  const curriculumModule = HANGUL_CURRICULUM_MODULES.find(
    (candidate) => candidate.id === module.id,
  );

  if (!curriculumModule) {
    return null;
  }

  const lesson = progress.hangulProgress?.lessons?.[module.id];

  const sceneId = lesson?.activeQuiz?.sceneId ?? lesson?.currentSceneId;

  if (sceneId) {
    const currentScene = curriculumModule.scenes.find(
      (scene) => scene.id === sceneId,
    );

    if (currentScene) {
      return hangulContentText(
        instance,
        "scene",
        [module.id, currentScene.id],
        "title",
        currentScene.title,
      );
    }
  }

  const nextScene = curriculumModule.scenes.find(
    (scene) => !lesson?.completedScenes?.[scene.id],
  );

  return nextScene
    ? hangulContentText(
        instance,
        "scene",
        [module.id, nextScene.id],
        "title",
        nextScene.title,
      )
    : null;
}

export default function HangulHub() {
  const { i18n } = useTranslation("hangul");
  const l = (key: HangulUiKey, values?: Record<string, string | number>) =>
    hangulUiText(i18n, key, values);
  const moduleTitle = (id: string, original: string, field: string = "title") =>
    hangulContentText(i18n, "module", [id], field, original);
  const { progress } = useStore();
  const { width, height, fontScale } = useWindowDimensions();
  const isLandscape = width > height;

  const responsive = useResponsiveLayout({
    maxWidth: isLandscape ? 1120 : 920,
  });
  const gap = responsive.safeContentWidth < 340 ? 8 : 10;
  const columns =
    fontScale > 1.6
      ? 1
      : fontScale > 1.2 || responsive.safeContentWidth < 300
        ? 2
        : 4;
  const tileWidth = responsive.getGridItemWidth(columns, gap);
  // Near-square tiles on phones; grow only when accessibility text requires it.
  const tileHeight =
    columns === 4
      ? Math.max(tileWidth * 0.96, 76 * fontScale)
      : Math.max(100, Math.min(154, tileWidth * 0.96), 76 * fontScale);
  const stacked = fontScale > 1.3 || responsive.safeContentWidth < 285;
  const scrollRef = useRef<ScrollView>(null);
  const journeyOffset = useRef(0);

  const assessmentPassed = !!progress.hangulProgress?.assessment?.passed;

  const requiredBefore = (index: number): Requirement | undefined => {
    if (index === 0) {
      return undefined;
    }

    if (index < HANGUL_CURRICULUM_MODULES.length) {
      const previous = HANGUL_CURRICULUM_MODULES[index - 1];

      return progress.completed?.[previous.id]
        ? undefined
        : {
            title: moduleTitle(previous.id, previous.title),
            route: previous.route,
          };
    }

    // Assessment
    if (index === HANGUL_CURRICULUM_MODULES.length) {
      const missing = HANGUL_CURRICULUM_MODULES.find(
        (module) => !progress.completed?.[module.id],
      );

      return missing
        ? {
            title: moduleTitle(missing.id, missing.title),
            route: missing.route,
          }
        : undefined;
    }

    // Guided reading
    return assessmentPassed
      ? undefined
      : {
          title: l("hub.assessmentRequirement"),
          route: "/(tabs)/hangul/assessment",
        };
  };

  const moduleStates = HANGUL_MODULES.map((module, index) => ({
    module: {
      ...module,
      title:
        module.kind === "lesson"
          ? moduleTitle(module.id, module.title)
          : l(
              module.kind === "assessment"
                ? "hub.assessmentTitle"
                : "hub.bridgeTitle",
            ),
      sub:
        module.kind === "lesson"
          ? moduleTitle(module.id, module.sub, "subtitle")
          : l(
              module.kind === "assessment"
                ? "hub.assessmentSubtitle"
                : "hub.bridgeSubtitle",
            ),
    },
    requirement: requiredBefore(index),
    completed: getModuleCompletion(module, progress, assessmentPassed),
    progress: getModuleProgress(module, progress, assessmentPassed),
  }));

  const completedCount = moduleStates.filter((state) => state.completed).length;

  const overallProgress =
    HANGUL_MODULES.length > 0 ? completedCount / HANGUL_MODULES.length : 0;

  const firstIncompleteIndex = moduleStates.findIndex(
    (state) => !state.completed,
  );

  const journeyCompleted = firstIncompleteIndex === -1;

  const continueIndex = journeyCompleted
    ? HANGUL_MODULES.length - 1
    : firstIncompleteIndex;

  const continueState = moduleStates[continueIndex];

  const continueModule = continueState.module;

  const currentSceneTitle = getCurrentSceneTitle(
    continueModule,
    progress,
    i18n,
  );

  const continueTitle = journeyCompleted
    ? continueModule.title
    : (currentSceneTitle ?? continueModule.title);

  const continueSubtitle = journeyCompleted
    ? l("hub.finishedSubtitle")
    : currentSceneTitle
      ? l("hub.resumeSubtitle", { title: continueModule.title })
      : continueModule.sub;

  const continueProgress = journeyCompleted ? 1 : continueState.progress;

  const openModule = (module: HangulHubModule, requirement?: Requirement) => {
    router.push((requirement?.route ?? module.href) as never);
  };

  const percentage = Math.round(overallProgress * 100);
  const continueValue = Math.round(continueProgress * 100);
  const ringSize = responsive.isCompact ? 72 : 80;
  const ringLength = 2 * Math.PI * 28;
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  const back = () => backOrReplace();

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
            "rgba(13,15,37,0.08)",
            "rgba(16,18,42,0.18)",
            "rgba(15,17,37,0.92)",
            "#0E1125",
          ]}
          locations={[0, 0.24, 0.49, 0.85]}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              styles.scroll,
              { paddingHorizontal: responsive.horizontalPadding },
            ]}
          >
            <View
              style={[styles.contentFrame, { maxWidth: responsive.maxWidth }]}
            >
              <View style={styles.header}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={l("common.backA11y")}
                  accessibilityHint={l("common.backHint")}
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
                      K
                    </AppText>
                  </View>
                  <AppText variant="welcomeBrand" style={styles.white}>
                    K-App
                  </AppText>
                </View>
              </View>

              <View style={styles.hero}>
                <View style={styles.eyebrowRow}>
                  <View style={styles.dot} />
                  <AppText
                    script={uiScript}
                    variant="sectionLabel"
                    style={styles.sectionText}
                  >
                    {l("hub.heroEyebrow")}
                  </AppText>
                </View>
                <AppText
                  script={uiScript}
                  variant={
                    responsive.isCompact
                      ? "welcomeTitleCompact"
                      : "welcomeTitle"
                  }
                  style={styles.white}
                >
                  {l("hub.brand")}
                </AppText>
                <AppText
                  script={uiScript}
                  variant="bodySecondary"
                  style={styles.muted}
                >
                  {l("hub.heroSubtitle")}
                </AppText>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel={l("hub.progress") + ", " + percentage + "%"}
                accessibilityHint={l("hub.journeyTitle")}
                onPress={() =>
                  scrollRef.current?.scrollTo({
                    y: journeyOffset.current,
                    animated: true,
                  })
                }
                style={({ pressed }) => [
                  styles.glass,
                  styles.progressCard,
                  stacked && styles.stacked,
                  pressed && styles.pressed,
                ]}
              >
                <View
                  style={[styles.ring, { width: ringSize, height: ringSize }]}
                >
                  <Svg
                    width={ringSize}
                    height={ringSize}
                    viewBox="0 0 64 64"
                    style={StyleSheet.absoluteFill}
                  >
                    <Defs>
                      <SvgLinearGradient
                        id="hangulRing"
                        x1="0%"
                        y1="100%"
                        x2="100%"
                        y2="0%"
                      >
                        <Stop offset="0" stopColor={CYAN} />
                        <Stop offset="1" stopColor={PINK} />
                      </SvgLinearGradient>
                    </Defs>
                    <Circle
                      cx={32}
                      cy={32}
                      r={28}
                      fill="none"
                      stroke="rgba(226,232,248,0.20)"
                      strokeWidth={4}
                    />
                    {overallProgress > 0 && (
                      <Circle
                        cx={32}
                        cy={32}
                        r={28}
                        fill="none"
                        stroke="url(#hangulRing)"
                        strokeWidth={4.5}
                        strokeLinecap="round"
                        strokeDasharray={[ringLength, ringLength]}
                        strokeDashoffset={ringLength * (1 - overallProgress)}
                        rotation={-90}
                        originX={32}
                        originY={32}
                      />
                    )}
                  </Svg>
                  <AppText
                    variant="bodyStrong"
                    align="center"
                    lineContract="singleLine"
                    adjustsFontSizeToFit
                    minimumFontScale={0.65}
                    style={styles.ringText}
                  >
                    {percentage} %
                  </AppText>
                </View>
                {!stacked && <View style={styles.rule} />}
                <View style={[styles.copy, stacked && styles.stackedCopy]}>
                  <AppText
                    script={uiScript}
                    variant="cardTitle"
                    style={styles.white}
                  >
                    {l("hub.progress")}
                  </AppText>
                  <AppText
                    script={uiScript}
                    variant="bodySecondary"
                    style={styles.muted}
                  >
                    {l("hub.journeyCount", {
                      completed: completedCount,
                      total: HANGUL_MODULES.length,
                    })}
                  </AppText>
                  <GradientBar progress={overallProgress} />
                </View>
                <ChevronRight size={20} color={WHITE} strokeWidth={1.8} />
              </Pressable>

              <View style={styles.sectionHeader}>
                <View style={[styles.marker, { backgroundColor: PINK }]} />
                <AppText
                  script={uiScript}
                  variant="sectionLabel"
                  style={styles.sectionText}
                >
                  {l(
                    journeyCompleted ? "hub.journeyCompleted" : "hub.continue",
                  )}
                </AppText>
              </View>
              <LinearGradient
                colors={["#EDACCF", "#A88BE9", "#F1A194"]}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={styles.featureBorder}
              >
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={l("hub.continueA11y", {
                    title: continueTitle,
                    subtitle: continueSubtitle,
                  })}
                  accessibilityHint={l("hub.continueHint")}
                  onPress={() =>
                    openModule(continueModule, continueState.requirement)
                  }
                  style={({ pressed }) => [
                    styles.featureCard,
                    stacked && styles.stacked,
                    pressed && styles.pressed,
                  ]}
                >
                  <LinearGradient
                    colors={[
                      "rgba(177,111,214,0.26)",
                      "rgba(33,31,66,0.12)",
                      "rgba(244,154,139,0.20)",
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                    pointerEvents="none"
                  />
                  <View style={styles.featureIcon}>
                    <ModuleIcon module={continueModule} />
                  </View>
                  <View style={[styles.copy, stacked && styles.stackedCopy]}>
                    <AppText
                      script={uiScript}
                      variant="sectionLabel"
                      style={styles.featureKicker}
                    >
                      {l("hub.stepLabel", { number: continueIndex + 1 })}
                    </AppText>
                    <AppText
                      script={uiScript}
                      variant="cardTitle"
                      style={styles.white}
                    >
                      {continueTitle}
                    </AppText>
                    <AppText
                      script={uiScript}
                      variant="bodySecondary"
                      style={styles.muted}
                    >
                      {continueSubtitle}
                    </AppText>
                    <View style={styles.featureProgress}>
                      <View style={styles.barFlex}>
                        <GradientBar progress={continueProgress} />
                      </View>
                      <AppText variant="caption" style={styles.muted}>
                        {continueValue} %
                      </AppText>
                    </View>
                  </View>
                  <View style={styles.playButton}>
                    <Play
                      size={22}
                      strokeWidth={1.5}
                      color="#FFCCBF"
                      fill="#FFCCBF"
                    />
                  </View>
                </Pressable>
              </LinearGradient>

              <View
                onLayout={(event) => {
                  journeyOffset.current = event.nativeEvent.layout.y;
                }}
                style={styles.journey}
              >
                <View style={styles.sectionHeader}>
                  <View style={[styles.marker, { backgroundColor: CYAN }]} />
                  <AppText
                    script={uiScript}
                    variant="sectionLabel"
                    style={[styles.sectionText, styles.sectionGrow]}
                  >
                    {l("hub.journeyTitle")}
                  </AppText>
                  <AppText variant="bodySecondary" style={styles.muted}>
                    {completedCount} / {HANGUL_MODULES.length}
                  </AppText>
                </View>
                <View style={[styles.grid, { gap }]}>
                  {moduleStates.map(
                    (
                      {
                        module,
                        requirement,
                        completed,
                        progress: moduleProgress,
                      },
                      index,
                    ) => {
                      const active =
                        !journeyCompleted && index === continueIndex;
                      const locked = !completed && !!requirement;
                      const status = l(
                        completed
                          ? "hub.stepDone"
                          : locked
                            ? "hub.stepUpcoming"
                            : moduleProgress > 0
                              ? "hub.stepActive"
                              : "hub.stepNew",
                      );
                      return (
                        <Pressable
                          key={module.id}
                          accessibilityRole="button"
                          accessibilityLabel={
                            index + 1 + ". " + module.title + ". " + status
                          }
                          accessibilityHint={
                            locked
                              ? l("hub.openPrerequisiteHint", {
                                  title: requirement?.title ?? "",
                                })
                              : l("hub.openHint")
                          }
                          onPress={() =>
                            openModule(
                              module,
                              completed ? undefined : requirement,
                            )
                          }
                          style={({ pressed }) => [
                            styles.tile,
                            { width: tileWidth, minHeight: tileHeight },
                            active && styles.tileActive,
                            pressed && styles.pressed,
                          ]}
                        >
                          <LinearGradient
                            colors={
                              active
                                ? [
                                    "rgba(201,119,197,0.42)",
                                    "rgba(122,98,208,0.32)",
                                    "rgba(244,153,140,0.30)",
                                  ]
                                : [
                                    "rgba(157,157,212,0.19)",
                                    "rgba(108,120,165,0.08)",
                                  ]
                            }
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={StyleSheet.absoluteFill}
                            pointerEvents="none"
                          />
                          {completed ? (
                            <View style={[styles.badge, styles.badgeDone]}>
                              <Check
                                size={12}
                                color="#07372C"
                                strokeWidth={3}
                              />
                            </View>
                          ) : active ? (
                            <View style={[styles.badge, styles.badgeActive]}>
                              <Play size={10} color="#42263F" fill="#42263F" />
                            </View>
                          ) : locked ? (
                            <View style={[styles.badge, styles.badgeLocked]}>
                              <LockKeyhole size={10} color="#C6C5DA" />
                            </View>
                          ) : null}
                          <View
                            style={[
                              styles.tileIcon,
                              { minHeight: Math.max(34, 34 * fontScale) },
                            ]}
                          >
                            <ModuleIcon module={module} />
                          </View>
                          <AppText
                            script={uiScript}
                            variant="caption"
                            align="center"
                            lineContract={columns === 4 ? "twoLines" : "fluid"}
                            adjustsFontSizeToFit={columns === 4}
                            minimumFontScale={0.78}
                            style={styles.tileLabel}
                          >
                            {index + 1}. {module.title}
                          </AppText>
                        </Pressable>
                      );
                    },
                  )}
                </View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ResponsiveImmersiveBackground>
    </View>
  );
}

function ModuleIcon({ module }: { module: HangulHubModule }) {
  return module.kind === "bridge" ? (
    <BookOpen size={29} strokeWidth={1.7} color={WHITE} />
  ) : (
    <AppText
      script="korean"
      variant="koreanPrimary"
      align="center"
      style={styles.white}
    >
      {module.icon}
    </AppText>
  );
}

function GradientBar({ progress }: { progress: number }) {
  const ratio = Math.max(0, Math.min(1, progress));
  return (
    <View style={styles.track}>
      {ratio > 0 && (
        <View
          style={[styles.fill, { width: (ratio * 100 + "%") as `${number}%` }]}
        >
          <LinearGradient
            colors={[CYAN, LAVENDER, PINK]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0E1125" },
  background: { flex: 1 },
  backgroundVeil: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.56)",
  },
  safeArea: { flex: 1 },
  scroll: { paddingTop: 12, paddingBottom: 36 },
  contentFrame: { width: "100%", alignSelf: "center", gap: 20 },
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(226,232,248,0.19)",
    backgroundColor: "rgba(118,116,161,0.20)",
    alignItems: "center",
    justifyContent: "center",
  },
  brandGroup: { flexDirection: "row", alignItems: "center", gap: 9, flex: 1 },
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
  hero: { gap: 8, paddingTop: 6, paddingBottom: 12 },
  eyebrowRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: CYAN },
  sectionText: { color: "#E5E3F3", flexShrink: 1 },
  sectionGrow: { flex: 1 },
  glass: {
    borderWidth: 1,
    borderColor: "rgba(185,183,227,0.28)",
    borderRadius: 22,
    backgroundColor: "rgba(26,27,51,0.91)",
    overflow: "hidden",
  },
  progressCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    minHeight: 104,
  },
  ring: { flexShrink: 0, alignItems: "center", justifyContent: "center" },
  ringText: { color: WHITE, width: "78%" },
  rule: {
    width: 1,
    alignSelf: "stretch",
    backgroundColor: "rgba(226,232,248,0.15)",
    marginVertical: 3,
  },
  copy: { flex: 1, minWidth: 0, gap: 5 },
  stacked: { flexDirection: "column", alignItems: "stretch" },
  stackedCopy: { flex: 0, width: "100%" },
  track: {
    height: 5,
    borderRadius: 4,
    backgroundColor: "rgba(216,218,246,0.19)",
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 4, overflow: "hidden" },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    minHeight: 18,
  },
  marker: { width: 3, height: 18, borderRadius: 2, flexShrink: 0 },
  featureBorder: { borderRadius: 24, padding: 1.2 },
  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    padding: 14,
    minHeight: 118,
    borderRadius: 23,
    backgroundColor: "#24213F",
    overflow: "hidden",
  },
  featureIcon: {
    width: 54,
    minHeight: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(215,160,241,0.38)",
    backgroundColor: "rgba(181,116,218,0.25)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  featureKicker: { color: "#E9B1DB" },
  playButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E8A6A9",
    backgroundColor: "rgba(241,161,160,0.13)",
    flexShrink: 0,
  },
  featureProgress: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  barFlex: { flex: 1, minWidth: 0 },
  journey: { gap: 12 },
  grid: { flexDirection: "row", flexWrap: "wrap", alignItems: "stretch" },
  tile: {
    paddingHorizontal: 3,
    paddingTop: 9,
    paddingBottom: 7,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "rgba(170,177,223,0.30)",
    backgroundColor: "#1C213C",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    overflow: "hidden",
  },
  tileActive: { borderColor: "#F1A6C0", backgroundColor: "#352748" },
  tileIcon: { width: "100%", alignItems: "center", justifyContent: "center" },
  tileLabel: { color: WHITE, width: "100%", textAlign: "center" },
  badge: {
    position: "absolute",
    right: 5,
    top: 5,
    width: 17,
    height: 17,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  badgeDone: {
    backgroundColor: SUCCESS,
    borderWidth: 1,
    borderColor: "#183A42",
  },
  badgeActive: { backgroundColor: "#FFC0B4" },
  badgeLocked: { backgroundColor: "rgba(14,17,37,0.75)" },
  pressed: { opacity: 0.78 },
});
