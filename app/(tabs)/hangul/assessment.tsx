import { HangulLessonBackground, HangulLessonBrand, HangulLessonVisual as HV } from "../../../components/hangul/HangulLessonChrome";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { trackHangulExerciseCompleted } from "../../../lib/immersionStreak";

import { useStore } from "../../../_store";
import { AppText } from "../../../components/app-text";
import { HangulReplayButton } from "../../../components/hangul/HangulReplayButton";
import { HANGUL_ASSESSMENT_QUESTIONS, selectHangulAssessmentQuestions } from "../../../data/hangul/assessment";
import {
  HANGUL_ASSESSMENT_PASS_SCORE,
  HANGUL_MODULES,
} from "../../../data/hangul/curriculum";
import { useHangulAudio } from "../../../hooks/useHangulAudio";
import { useResponsiveLayout } from "../../../hooks/useResponsiveLayout";
import { hangulUiText, hangulContentText, type HangulUiKey } from "../../../lib/i18n/hangulDisplay";
import { needsHangulOptionTranslation, originalHangulOptionIndex } from "../../../data/localized/hangulRegistry";
import { shuffleHangulQuestions } from "../../../lib/hangulQuiz";

const createAssessmentQuestions = (previousQuestionIds: readonly string[] = []) =>
  shuffleHangulQuestions(selectHangulAssessmentQuestions(previousQuestionIds), { shuffleQuestions: true });

export default function HangulAssessmentScreen() {
  const { i18n } = useTranslation("hangul");
  const uiScript = i18n.resolvedLanguage === "ja" ? "japanese" : "latin";
  const l = (key: HangulUiKey, values?: Record<string, string | number>) => hangulUiText(i18n, key, values);
  const q = (id: string, field: string, original: string) => hangulContentText(i18n, "question", ["assessment", id], field, original);
  const moduleTitle = (id: string, original: string) => hangulContentText(i18n, "module", [id], "title", original);
  const { progress, updateHangulProgress, complete, isHydrated } = useStore();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isLandscape = width > height;
  const responsive = useResponsiveLayout({ maxWidth: isLandscape ? 1040 : 760 });
  const landscapeGap = height <= 380 ? 20 : 28;
  const safeContentWidth = Math.min(
    responsive.maxWidth,
    Math.max(
      0,
      width -
        insets.left -
        insets.right -
        responsive.horizontalPadding * 2,
    ),
  );
  const useLandscapeLayout = isLandscape && safeContentWidth >= 600;
  const introWidth = Math.min(300, Math.max(220, safeContentWidth * 0.34));
  const assessmentWidth = Math.max(
    0,
    safeContentWidth - introWidth - landscapeGap,
  );
  const useLandscapeOptionGrid =
    useLandscapeLayout && assessmentWidth >= 440;
  const landscapeOptionWidth =
    (assessmentWidth - 36 - 10) / 2;
  const { playAudio } = useHangulAudio();
  const [started, setStarted] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [answered, setAnswered] = React.useState<string | null>(null);
  const [finished, setFinished] = React.useState(false);
  const [questions, setQuestions] = React.useState(() => createAssessmentQuestions());
  const previousAttemptIdsRef = React.useRef<string[] | null>(null);
  const completionReportedRef = React.useRef(false);
  const current = questions[index];
  const correctAnswerLabel = current?.options.find(
    (option) => option.value === current.answer,
  )?.label ?? current?.answer;
  const isCurrentAnswerCorrect = answered !== null && answered === current?.answer;
  const teacherFeedback = current
    ? l(`feedback.${current.type}.${isCurrentAnswerCorrect ? "correct" : "incorrect"}` as HangulUiKey)
    : "";
  const saved = progress.hangulProgress.assessment;
  const missingModule = HANGUL_MODULES.find((module) => !progress.completed[module.id]);
  const curriculumReady = !missingModule || !!saved?.passed;

  React.useEffect(() => {
    if (started && !finished && answered === null && current.audio) {
      const timer = setTimeout(() => playAudio(current.audio!), 250);
      return () => clearTimeout(timer);
    }
  }, [answered, current, finished, playAudio, started]);

  const start = () => {
    if (!isHydrated) return;
    if (missingModule && !saved?.passed) {
      router.replace(missingModule.route as never);
      return;
    }
    setIndex(0);
    setScore(0);
    setAnswered(null);
    setFinished(false);
    const nextQuestions = createAssessmentQuestions(
      previousAttemptIdsRef.current ?? saved?.lastQuestionIds ?? [],
    );
    previousAttemptIdsRef.current = nextQuestions.map(question => question.id);
    setQuestions(nextQuestions);
    completionReportedRef.current = false;
    setStarted(true);
  };

  const answer = (value: string) => {
    if (!isHydrated || answered !== null) return;
    setAnswered(value);
    if (value === current.answer) setScore((value) => value + 1);
    else {
      updateHangulProgress((state) => {
        const lesson = state.lessons.hangul_assessment_errors;
        const errors = { ...(lesson?.errorsByCharacter ?? {}) };
        current.characters.forEach((character) => {
          errors[character] = (errors[character] ?? 0) + 1;
        });
        return {
          ...state,
          lessons: {
            ...state.lessons,
            hangul_assessment_errors: {
              currentSceneId: "assessment",
              discovered: {},
              completedScenes: {},
              masteredScenes: {},
              scores: {},
              errorsByCharacter: errors,
            },
          },
        };
      });
    }
  };

  const next = () => {
    if (!isHydrated || answered === null) return;
    const finalScore = score;
    if (index + 1 < questions.length) {
      setIndex((value) => value + 1);
      setAnswered(null);
      return;
    }
    if (completionReportedRef.current) return;
    completionReportedRef.current = true;
    const passed = finalScore >= HANGUL_ASSESSMENT_PASS_SCORE;
    const progressWrite = updateHangulProgress((state) => ({
      ...state,
      assessment: {
        attempts: (state.assessment?.attempts ?? 0) + 1,
        bestScore: Math.max(state.assessment?.bestScore ?? 0, finalScore),
        total: questions.length,
        passed: state.assessment?.passed || passed,
        lastQuestionIds: questions.map(question => question.id),
      },
    }));
    void Promise.all([
      progressWrite,
      passed ? complete("hangul_assessment") : Promise.resolve(false),
      trackHangulExerciseCompleted("hangul_assessment"),
    ]);
    setFinished(true);
  };

  return (
    <HangulLessonBackground>
      <SafeAreaView style={styles.safe}>
        <ScrollView
          showsVerticalScrollIndicator={!useLandscapeLayout}
          contentContainerStyle={[
            styles.scroll,
            useLandscapeLayout && styles.scrollLandscape,
            { paddingHorizontal: responsive.horizontalPadding },
          ]}
        >
          <View
            style={[
              styles.frame,
              useLandscapeLayout && styles.frameLandscape,
              useLandscapeLayout && { gap: landscapeGap },
              { maxWidth: responsive.maxWidth },
            ]}
          >
            <View
              style={
                useLandscapeLayout
                  ? [styles.introColumn, { width: introWidth }]
                  : undefined
              }
            >
              <View style={[styles.back, useLandscapeLayout && styles.backLandscape]}>
                <HangulLessonBrand />
              </View>
              <View style={styles.eyebrowRow}><View style={styles.marker} /><AppText script={uiScript} variant="sectionLabel" style={styles.gold}>{l("assessment.eyebrow")}</AppText></View>
              <AppText script={uiScript}
                variant={responsive.isCompact || useLandscapeLayout ? "welcomeTitleCompact" : "welcomeTitle"}
                style={[styles.title, useLandscapeLayout && styles.titleLandscape]}
              >
                {l("assessment.title")}
              </AppText>
              <AppText script={uiScript} variant="bodySecondary" tone="muted">
                {l("assessment.description")}
              </AppText>
            </View>

            <View style={useLandscapeLayout ? styles.assessmentColumn : undefined}>
              {!started ? (
              <View
                style={[styles.card, useLandscapeLayout && styles.cardLandscape]}
              >
                <LinearGradient colors={HV.sceneGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
                <AppText script={uiScript} variant="featureTitle">{l("assessment.programTitle")}</AppText>
                <AppText script={uiScript} variant="body">{l("assessment.program")}</AppText>
                {saved ? <AppText script={uiScript} variant="bodySecondary" tone="muted">{l("assessment.best", { score: saved.bestScore, total: saved.total, attempts: saved.attempts })}</AppText> : null}
                {!curriculumReady && missingModule ? <AppText script={uiScript} variant="bodySecondary" style={styles.warning}>{l("assessment.completePrerequisite", { title: moduleTitle(missingModule.id, missingModule.title) })}</AppText> : null}
                <Pressable onPress={start} style={styles.button}><AppText script={uiScript} variant="button" style={styles.buttonText}>{curriculumReady ? l("assessment.start") : l("assessment.openPrerequisite", { title: missingModule ? moduleTitle(missingModule.id, missingModule.title) : "" })}</AppText></Pressable>
              </View>
              ) : finished ? (
              <View
                style={[styles.card, useLandscapeLayout && styles.cardLandscape]}
              >
                <LinearGradient colors={HV.sceneGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
                <AppText script={uiScript} variant="sectionLabel" style={{ color: score >= HANGUL_ASSESSMENT_PASS_SCORE ? HV.success : "#FDE047" }}>{score >= HANGUL_ASSESSMENT_PASS_SCORE ? l("assessment.passed") : l("assessment.failed")}</AppText>
                <AppText script={uiScript} variant="numericValue">{score}/{questions.length}</AppText>
                <AppText script={uiScript} variant="bodySecondary" tone="muted" align="center">{score >= HANGUL_ASSESSMENT_PASS_SCORE ? l("assessment.passedDescription") : l("assessment.failedDescription")}</AppText>
                <Pressable onPress={() => score >= HANGUL_ASSESSMENT_PASS_SCORE ? router.push("/(tabs)/hangul/bridge" as never) : start()} style={styles.button}><AppText script={uiScript} variant="button" style={styles.buttonText}>{score >= HANGUL_ASSESSMENT_PASS_SCORE ? l("assessment.openBridge") : l("assessment.restart")}</AppText></Pressable>
              </View>
              ) : (
              <View
                style={[styles.card, useLandscapeLayout && styles.cardLandscape]}
              >
                <LinearGradient colors={HV.sceneGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
                <View testID={current.id} style={styles.questionHeader}>
                  <AppText script={uiScript} variant="sectionLabel" style={styles.gold}>{l("assessment.question", { current: index + 1, total: questions.length })}</AppText>
                  {current.audio ? <HangulReplayButton accent={HV.cyan} onPress={() => playAudio(current.audio!)} /> : null}
                </View>
                {current.display ? <AppText variant="koreanHero" script="korean" align="center" style={styles.display}>{current.display}</AppText> : null}
                <AppText script={uiScript} variant="featureTitle" align="center">{q(current.id, "prompt", current.prompt)}</AppText>
                <View
                  style={[
                    styles.options,
                    useLandscapeOptionGrid && styles.optionsLandscape,
                  ]}
                >
                  {current.options.map((option) => {
                    const correct = answered !== null && option.value === current.answer;
                    const wrong = answered === option.value && option.value !== current.answer;
                    return <Pressable key={option.value} onPress={() => answer(option.value)} style={[styles.option, useLandscapeOptionGrid && { width: landscapeOptionWidth }, correct && styles.correct, wrong && styles.wrong]}><AppText script={uiScript} variant="bodyStrong" align="center">{needsHangulOptionTranslation(option.label) ? q(current.id, `option${originalHangulOptionIndex(HANGUL_ASSESSMENT_QUESTIONS.find(item => item.id === current.id)!, option.value)}`, option.label) : option.label}</AppText></Pressable>;
                  })}
                </View>
                {answered !== null ? (
                  <View style={styles.feedback}>
                    <AppText script={uiScript} variant="bodyStrong" style={{ color: isCurrentAnswerCorrect ? "#4ADE80" : "#F87171" }}>
                      {isCurrentAnswerCorrect ? l("assessment.correct") : l("assessment.incorrect")}
                    </AppText>
                    <AppText script={uiScript} variant="bodyStrong">{teacherFeedback}</AppText>
                    {!isCurrentAnswerCorrect ? (
                      <AppText script={uiScript} variant="bodySecondary">{l("assessment.remember", { answer: correctAnswerLabel })}</AppText>
                    ) : null}
                    <AppText script={uiScript} variant="bodySecondary">{q(current.id, "explanation", current.explanation)}</AppText>
                    <Pressable onPress={next} style={styles.button}><AppText script={uiScript} variant="button" style={styles.buttonText}>{index + 1 < questions.length ? l("assessment.next") : l("assessment.finish")}</AppText></Pressable>
                  </View>
                ) : null}
              </View>
              )}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </HangulLessonBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  eyebrowRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  marker: { width: 3, height: 18, borderRadius: 2, backgroundColor: HV.pink },
  scroll: { paddingTop: 16, paddingBottom: 100 },
  scrollLandscape: { paddingTop: 8, paddingBottom: 36 },
  frame: { width: "100%", alignSelf: "center" },
  frameLandscape: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  introColumn: { flexShrink: 0, paddingTop: 2 },
  assessmentColumn: { flex: 1, minWidth: 0 },
  back: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 26 },
  backLandscape: { marginBottom: 18 },
  gold: { color: HV.gold, flexShrink: 1 },
  title: { marginTop: 15, marginBottom: 18 },
  titleLandscape: { marginTop: 10, marginBottom: 12 },
  card: { marginTop: 24, borderRadius: 24, borderWidth: StyleSheet.hairlineWidth, borderColor: HV.border, backgroundColor: HV.surface, padding: 22, gap: 16, overflow: "hidden" },
  cardLandscape: { marginTop: 0, padding: 18, gap: 12 },
  button: { marginTop: 8, borderRadius: 20, paddingVertical: 15, paddingHorizontal: 18, alignItems: "center", backgroundColor: HV.cyan },
  buttonText: { color: HV.bg },
  questionHeader: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "space-between", alignItems: "center" },
  display: { color: HV.cyan, marginVertical: 10 },
  options: { gap: 10 },
  optionsLandscape: { flexDirection: "row", flexWrap: "wrap" },
  option: { borderWidth: StyleSheet.hairlineWidth, borderColor: HV.cyanBorder, backgroundColor: HV.surface, borderRadius: 20, padding: 15 },
  correct: { borderColor: "#4ADE80", backgroundColor: "rgba(74,222,128,0.14)" },
  wrong: { borderColor: "#F87171", backgroundColor: "rgba(248,113,113,0.14)" },
  feedback: { gap: 8, borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.12)", paddingTop: 15 },
  warning: { color: "#FDE047" },
});
