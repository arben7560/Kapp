import { ResponsiveImmersiveBackground } from "../../components/ui/responsive-immersive-background";
import NativeMaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import {
  ChevronRight,
  CloudUpload,
  CircleCheck,
  Smartphone,
  X,
  Compass,
  Flame,
  Headphones,
  BookOpen,
  Mic,
  Coffee,
  TrainFront,
  Utensils,
  Plane,
  Play,
  UserRound,
} from "lucide-react-native";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AppState,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type ViewProps,
} from "react-native";

import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { useStore, type Progress } from "../../_store";
import { AppText } from "../../components/app-text";
import { HubModuleAccents } from "../../constants/theme";
import { GRAMMAR_STAGE_BY_ID, GRAMMAR_STAGE_IDS } from "../../data/grammar";
import {
  HANGUL_MODULES,
} from "../../data/hangul/curriculum";
import { aeroportMissions } from "../../data/lesson/aeroport/aeroportMissions";
import { cafeMissions } from "../../data/lesson/cafe/cafeMissions";
import { metroMissions } from "../../data/lesson/metro/metroMissions";
import { restaurantMissions } from "../../data/lesson/restaurant/restaurantMissions";
import {
  EXERCISES_BY_KIND,
  TRAINING_ORDER,
  type ExerciseKind,
} from "../../data/listen/activeExercises";
import { useResponsiveLayout } from "../../hooks/useResponsiveLayout";
import { useAuth } from "../../lib/AuthProvider";
import { useDailyStreak } from "../../lib/DailyStreakProvider";
import {
  ACCOUNT_PROTECTION_PROMPT_DELAY_MS,
  getAccountProtectionMilestone,
} from "../../lib/accountProtectionPrompt";
import {
  markAccountProtectionMilestoneShown,
  readAccountProtectionPromptState,
} from "../../lib/accountProtectionPromptStorage";
import {
  getGrammarStageState,
} from "../../lib/grammar";
import {
  readHomeResumeContext,
  type HomeResumeContext,
} from "../../lib/homeResume";
import { subscribeToProgressHydration } from "../../lib/progressSyncEvents";
import { resolveDisplayMessage, type DisplayMessage } from "../../lib/i18n/displayText";
import { resolveAccountText } from "../../lib/i18n/accountText";
import { HomeLocalizationProvider } from "../../lib/i18n/HomeLocalizationProvider";
import { useVocabularyText } from "../../lib/i18n/VocabularyTextContext";
import { DEFAULT_LOCALE, isAppLocale } from "../../lib/i18n/config";
import { buildProgressId } from "../../lib/progressIds";
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, Stop } from "react-native-svg";
import { getHubProgress, getHubMissionCount, HUB_SCENES } from "../../lib/hubProgress";

// masked-view 0.3.2 still types its native ref with the removed NativeMethods API.
const MaskedView = NativeMaskedView as unknown as React.ComponentType<
  ViewProps & {
    maskElement: React.ReactElement;
    androidRenderingMode?: "software" | "hardware";
  }
>;

const BACKGROUND_SOURCE = require("../../assets/images/seoulhub.jpg");

// ──────────────────────────────────────────────
// SEOUL MIDNIGHT GLASS — TEST HOME
// ──────────────────────────────────────────────

const TXT = "#F5F7FA";
const MUTED = "rgba(241,245,249,0.70)";
const CYAN = "#67E8F9";
const PINK = "#F472B6";
const SEOUL_TIME_FORMATTER = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Seoul",
});
function formatSeoulTime(date = new Date()) { return SEOUL_TIME_FORMATTER.format(date); }

type ListeningKey = Extract<DisplayMessage, { namespace: "listening" }>["key"];

// ──────────────────────────────────────────────
// SEQUENCES
// ──────────────────────────────────────────────

const SEQUENCES: any[] = [
  {
    title: "Hangul",
    label: "Hangul",
    hubAccent: HubModuleAccents.hangul,
    route: "/hangul",
    trackKey: "hangul",
    place: "CENTRE D'APPRENTISSAGE",
    narrative: "Décrypte l'âme visuelle de la ville.",
    type: "pedagogical",
  },
  {
    title: "Grammaire",
    label: "Grammaire",
    hubAccent: HubModuleAccents.grammar,
    route: "/grammar",
    trackKey: "grammar",
    place: "NIVEAU • A0 → A1",
    narrative: "Construis des phrases naturelles, étape par étape.",
    type: "pedagogical",
  },
  {
    title: "Vocabulaire",
    label: "Vocabulaire",
    hubAccent: HubModuleAccents.vocabulary,
    route: "/voc",
    trackKey: "vocab",
    place: "SÉOUL • VOCABULAIRE",
    narrative: "Apprends le vocabulaire selon le contexte.",
    type: "pedagogical",
  },
  {
    title: "Comptage",
    label: "Comptage",
    hubAccent: HubModuleAccents.counting,
    route: "/comptage",
    trackKey: "numbers",
    place: "HONGDAE • QUANTITÉS",
    narrative: "Maîtrise les nombres dans le réel.",
    type: "pedagogical",
  },
  {
    title: "Conversation",
    label: "Conversation",
    hubAccent: HubModuleAccents.conversation,
    route: "/speak",
    trackKey: "dialogs",
    place: "IMMERSION",
    narrative: "Parle dans des situations du quotidien.",
    type: "immersion",
  },
  {
    title: "Écoute",
    label: "Écoute",
    hubAccent: HubModuleAccents.listening,
    route: "/listen",
    trackKey: "listen",
    place: "LIGNE 2 • ÉCOUTER",
    narrative: "Affûte ton oreille au rythme de Séoul.",
    type: "immersion",
  },
];

// ──────────────────────────────────────────────
// RESUME CONFIG
// ──────────────────────────────────────────────

const RESUME_SEQUENCES: Record<string, any> = {
  aeroport_ia: {
    title: "Mission aéroport",
    label: "Mission aéroport",
    hubAccent: HubModuleAccents.hangul,
    route: "/lesson/aeroportMissions",
    routeParams: {
      mode: "guided",
    },
    trackKey: "aeroport_ia",
    place: "INCHEON - ARRIVÉE",
    narrative: "Reprends ta dernière mission aéroport.",
    type: "immersion",
  },

  cafe_ia: {
    title: "Mission café",
    label: "Mission café",
    hubAccent: HubModuleAccents.conversation,
    route: "/lesson/cafeMissions",
    routeParams: {
      mode: "guided",
    },
    trackKey: "cafe_ia",
    place: "HONGDAE - CAFÉ",
    narrative: "Reprends ta dernière mission café.",
    type: "immersion",
  },

  metro_ia: {
    title: "Mission métro",
    label: "Mission métro",
    hubAccent: HubModuleAccents.counting,
    route: "/lesson/metroMissions",
    routeParams: {
      mode: "guided",
    },
    trackKey: "metro_ia",
    place: "LIGNE 2 - SE DÉPLACER",
    narrative: "Reprends ta dernière mission métro.",
    type: "immersion",
  },

  restaurant_ia: {
    title: "Mission restaurant",
    label: "Mission restaurant",
    hubAccent: HubModuleAccents.vocabulary,
    route: "/lesson/restaurantMissions",
    routeParams: {
      mode: "guided",
    },
    trackKey: "restaurant_ia",
    place: "ITAEWON - DÎNER",
    narrative: "Reprends ta dernière mission restaurant.",
    type: "immersion",
  },
};

const RESUME_TRACK_LABELS: Record<string, string> = {
  hangul: "Hangul",
  grammar: "Grammaire",
  vocab: "Vocabulaire",
  numbers: "Comptage",
  dialogs: "Conversation",
  listen: "Écoute",
  cafe_ia: "Conversation · Café",
  metro_ia: "Conversation · Métro",
  restaurant_ia: "Conversation · Restaurant",
  aeroport_ia: "Conversation · Aéroport",
};

const LISTEN_KIND_LABELS: Record<ExerciseKind, string> = {
  dictation: "Orthographe",
  situation: "Compréhension",
  gap: "Mot manquant",
  order: "Syntaxe",
  reaction: "Réaction",
};

const MISSION_RESUME_CONFIG: Record<
  string,
  {
    prefix: string;
    place: string;
    route: string;
    missions: readonly {
      id: string;
      title: string;
    }[];
  }
> = {
  cafe_ia: {
    prefix: "cafe",
    place: "Café",
    route: "/lesson/cafeIA",
    missions: cafeMissions,
  },

  metro_ia: {
    prefix: "metro",
    place: "Métro",
    route: "/lesson/metroIA",
    missions: metroMissions,
  },

  restaurant_ia: {
    prefix: "restaurant",
    place: "Restaurant",
    route: "/lesson/restaurantIA",
    missions: restaurantMissions,
  },

  aeroport_ia: {
    prefix: "aeroport",
    place: "Aéroport",
    route: "/lesson/aeroportIA",
    missions: aeroportMissions,
  },
};

// ──────────────────────────────────────────────
// RESUME LOGIC
// ──────────────────────────────────────────────

function getStoredResumeSequence(
  currentTrack: string | null,
  resumeContext: HomeResumeContext | null,
  baseSequence: any,
) {
  if (!currentTrack || resumeContext?.track !== currentTrack) {
    return null;
  }

  const trackLabel = RESUME_TRACK_LABELS[currentTrack] ?? "Parcours";

  return {
    ...baseSequence,
    title: resumeContext.title,
    label: resumeContext.title,
    route: resumeContext.route,
    routeParams: resumeContext.routeParams,
    resumeMeta: `${trackLabel} · ${resumeContext.detail}`,
  };
}

function getHangulResumeSequence(progress: any, baseSequence: any) {
  const lessons = progress.hangulProgress?.lessons ?? {};

  const activeQuizModule = HANGUL_MODULES.find(
    (module) => lessons[module.id]?.activeQuiz,
  );

  const activeSceneModule = [...HANGUL_MODULES]
    .reverse()
    .find(
      (module) =>
        lessons[module.id]?.currentSceneId && !progress.completed?.[module.id],
    );

  const activeModule =
    activeQuizModule ??
    activeSceneModule ??
    HANGUL_MODULES.find((module) => !progress.completed?.[module.id]) ??
    HANGUL_MODULES[HANGUL_MODULES.length - 1];

  if (!activeModule) {
    return null;
  }

  const lesson = lessons[activeModule.id];

  const sceneId = lesson?.activeQuiz?.sceneId ?? lesson?.currentSceneId;

  const activeScene =
    activeModule.scenes.find((scene) => scene.id === sceneId) ??
    activeModule.scenes.find((scene) => !lesson?.completedScenes?.[scene.id]) ??
    activeModule.scenes[activeModule.scenes.length - 1];

  if (!activeScene) {
    return null;
  }

  const activeQuiz =
    lesson?.activeQuiz?.sceneId === activeScene.id
      ? lesson.activeQuiz
      : undefined;

  const questionNumber = activeQuiz
    ? Math.min(activeQuiz.questionIndex + 1, activeQuiz.questions.length)
    : null;

  const detail = questionNumber
    ? `Hangul · ${activeModule.title} · Quiz ${questionNumber} / ${activeQuiz.questions.length}`
    : `Hangul · ${activeModule.title}`;

  return {
    ...baseSequence,
    title: activeScene.title,
    label: activeScene.title,
    route: activeModule.route,
    resumeMeta: detail,
  };
}

function getGrammarResumeSequence(progress: Progress, baseSequence: any) {
  const grammarProgress = progress.grammarProgress;

  const resumableStageId =
    grammarProgress.lastStageId &&
    grammarProgress.stages[grammarProgress.lastStageId]?.activeSession &&
    !grammarProgress.stages[grammarProgress.lastStageId]?.activeSession
      ?.completedAt
      ? grammarProgress.lastStageId
      : undefined;

  const stageId =
    resumableStageId ??
    GRAMMAR_STAGE_IDS.find((candidate) => {
      const state = getGrammarStageState(grammarProgress, candidate);

      return state !== "practiced" && state !== "mastered";
    }) ??
    grammarProgress.lastStageId ??
    GRAMMAR_STAGE_IDS[GRAMMAR_STAGE_IDS.length - 1];

  const stage = GRAMMAR_STAGE_BY_ID[stageId];

  if (!stage) {
    return null;
  }

  const session = grammarProgress.stages[stageId]?.activeSession;

  const questionNumber =
    session && !session.completedAt
      ? Math.min(session.questionIndex + 1, session.questions.length)
      : null;

  const detail = questionNumber && session
    ? `Grammaire · Exercice ${questionNumber} / ${session.questions.length}`
    : `Grammaire · Étape ${stage.number} / ${GRAMMAR_STAGE_IDS.length}`;

  return {
    ...baseSequence,
    title: stage.title,
    label: stage.title,
    route: "/grammar/[stageId]",
    routeParams: {
      stageId,
    },
    resumeMeta: detail,
  };
}

function getListenResumeSequence(progress: any, baseSequence: any) {
  for (
    let trainingIndex = 0;
    trainingIndex < TRAINING_ORDER.length;
    trainingIndex += 1
  ) {
    const kind = TRAINING_ORDER[trainingIndex];

    const exercises = EXERCISES_BY_KIND[kind];

    for (
      let exerciseIndex = 0;
      exerciseIndex < exercises.length;
      exerciseIndex += 1
    ) {
      const exercise = exercises[exerciseIndex];

      const progressId = buildProgressId("listen", exercise.id);

      if (!progress.completed?.[progressId]) {
        return {
          ...baseSequence,

          title: exercise.title,
          label: exercise.title,

          route: "/listen",

          routeParams: {
            training: kind,
            exercise: String(exerciseIndex),
          },

          resumeMeta:
            `Écoute · ${LISTEN_KIND_LABELS[kind]} · ` +
            `${exercise.theme} · ` +
            `Exercice ${exerciseIndex + 1} / ${exercises.length}`,
        };
      }
    }
  }

  return {
    ...baseSequence,
    title: "Révision d'écoute",
    label: "Révision d'écoute",
    route: "/listen",
    resumeMeta: "Écoute · Parcours terminé · Révision libre",
  };
}

function getMissionResumeSequence(
  currentTrack: string | null,
  progress: any,
  baseSequence: any,
) {
  if (!currentTrack) {
    return null;
  }

  const config = MISSION_RESUME_CONFIG[currentTrack];

  if (!config) {
    return null;
  }

  const resumeByProgressId = new Map<
    string,
    {
      mission: {
        id: string;
        title: string;
      };
      mode: "guided" | "real";
    }
  >();

  for (const mission of config.missions) {
    for (const mode of ["guided", "real"] as const) {
      resumeByProgressId.set(buildProgressId(config.prefix, mode, mission.id), {
        mission,
        mode,
      });
    }
  }

  const completedIds = Object.keys(progress.completed ?? {});

  let match:
    | {
        mission: {
          id: string;
          title: string;
        };
        mode: "guided" | "real";
      }
    | undefined;

  for (let index = completedIds.length - 1; index >= 0; index -= 1) {
    const candidate = resumeByProgressId.get(completedIds[index]);

    if (candidate) {
      match = candidate;
      break;
    }
  }

  if (!match) {
    return null;
  }

  return {
    ...baseSequence,

    title: match.mission.title,
    label: match.mission.title,

    route: config.route,

    routeParams: {
      mode: match.mode,
      mission: match.mission.id,
    },

    resumeMeta: `Conversation · ${config.place} · ${
      match.mode === "real" ? "Simulation réelle" : "Simulation guidée"
    }`,
  };
}

function getDerivedResumeSequence(
  currentTrack: string | null,
  progress: any,
  baseSequence: any,
) {
  switch (currentTrack) {
    case "hangul":
      return getHangulResumeSequence(progress, baseSequence);

    case "grammar":
      return getGrammarResumeSequence(progress, baseSequence);

    case "listen":
      return getListenResumeSequence(progress, baseSequence);

    case "cafe_ia":
    case "metro_ia":
    case "restaurant_ia":
    case "aeroport_ia":
      return getMissionResumeSequence(currentTrack, progress, baseSequence);

    default:
      return null;
  }
}

// ──────────────────────────────────────────────
// HERO
// ──────────────────────────────────────────────

function SeoulHero({ compact, wide, dense }: { compact: boolean; wide: boolean; dense: boolean }) {
  const translate = useVocabularyText();
  const { i18n } = useTranslation("navigation");
  const isJapanese = (i18n.resolvedLanguage ?? i18n.language) === "ja";
  const variant = compact ? "welcomeTitleCompact" : wide ? "welcomeTitleWide" : "welcomeTitle";
  return (
    <View style={[styles.hero, dense && styles.heroDense, wide && !dense && styles.heroWide]}>
      <View style={styles.heroEyebrowRow}>
        <View style={styles.heroLiveDot} />
        <AppText variant="sectionLabel" style={styles.heroEyebrow}>SÉOUL</AppText>
      </View>
      <View style={styles.heroTitleRow}>
        <AppText variant={variant} style={styles.white}>{translate("Tu es à")}{isJapanese ? "" : " "}</AppText>
        <MaskedView maskElement={<AppText variant={variant}>{translate("Séoul.")}</AppText>}>
          <LinearGradient colors={[CYAN, "#A3B4E6", PINK]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            <AppText variant={variant} style={{ opacity: 0 }}>{translate("Séoul.")}</AppText>
          </LinearGradient>
        </MaskedView>
      </View>
      <AppText variant={dense && !wide ? "bodySecondary" : "body"} style={styles.heroSubtitle}>Continue ton apprentissage en immersion.</AppText>
    </View>
  );
}

function HomeContent() {
  const { i18n } = useTranslation("listening");
  const listenText = (key: ListeningKey, values?: Record<string, string | number>) =>
    resolveDisplayMessage({ namespace: "listening", key, values }, i18n);
  const { progress, setTrack, isHydrated } = useStore();
  const { width, height, fontScale } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isLandscape = width > height;

  const auth = useAuth();

  const { refreshStreak, streak, isLoading: isStreakLoading } = useDailyStreak();

  const responsive = useResponsiveLayout({
    maxWidth: isLandscape ? 1120 : 900,
  });

  // Home-only layout: cap tile heights independently of the available width.
  const availableHeight = height - insets.top - insets.bottom;
  const wide = responsive.safeContentWidth >= 500;
  const dense = availableHeight < 740 || (!wide && availableHeight < 820);
  const split = isLandscape && responsive.safeContentWidth >= 900 && fontScale <= 1.2;
  const columnGap = 24;
  const leftWidth = split ? Math.round((responsive.safeContentWidth - columnGap) * 0.39) : responsive.safeContentWidth;
  const moduleWidth = split ? responsive.safeContentWidth - columnGap - leftWidth : responsive.safeContentWidth;
  const effectiveGap = moduleWidth < 340 ? 8 : wide ? 12 : 10;
  const tileColumns = fontScale > 1.2 || moduleWidth < 304 ? 2 : 4;
  const tileWidth = Math.max(1, (moduleWidth - effectiveGap * (tileColumns - 1)) / tileColumns);
  const practiceColumns = fontScale > 1.5 || moduleWidth < 270 ? 1 : 2;
  const practiceWidth = Math.max(1, (moduleWidth - effectiveGap * (practiceColumns - 1)) / practiceColumns);
  const hubProgress = getHubProgress(progress);

  const [resumeContext, setResumeContext] = useState<HomeResumeContext | null>(
    null,
  );

  const [seoulTime, setSeoulTime] = useState(formatSeoulTime);

  const [showProtectionPrompt, setShowProtectionPrompt] = useState(false);

  const [hubFocused, setHubFocused] = useState(false);
  const [appActive, setAppActive] = useState(AppState.currentState !== "background" && AppState.currentState !== "inactive");
  const shownMilestoneRef = useRef(0);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      setAppActive(state === "active");
    });
    return () => subscription.remove();
  }, []);

  const currentTrack = progress.learningTrack;

  const baseActiveSeq =
    (currentTrack ? RESUME_SEQUENCES[currentTrack] : undefined) ??
    SEQUENCES.find((sequence) => sequence.trackKey === currentTrack) ??
    SEQUENCES[0];

  const storedResumeSequence = getStoredResumeSequence(
    currentTrack,
    resumeContext,
    baseActiveSeq,
  );

  const derivedResumeSequence = getDerivedResumeSequence(
    currentTrack,
    progress,
    baseActiveSeq,
  );

  const rawActiveSeq = storedResumeSequence ?? derivedResumeSequence ?? baseActiveSeq;
  // Present translated Listen resume labels from stable exercise IDs, without
  // persisting translations or changing the canonical resume destination.
  const activeSeq = currentTrack === "listen"
    ? (() => {
        const training = TRAINING_ORDER.find((kind) => kind === rawActiveSeq.routeParams?.training);
        const exerciseIndex = Number.parseInt(String(rawActiveSeq.routeParams?.exercise ?? ""), 10);
        const exercise = training && Number.isInteger(exerciseIndex)
          ? EXERCISES_BY_KIND[training][exerciseIndex]
          : undefined;
        const hasResume = !!(storedResumeSequence || derivedResumeSequence);
        const title = exercise
          ? listenText(`exercises.${exercise.id}.title` as ListeningKey)
          : listenText(hasResume ? "home.reviewTitle" : "home.title");
        return {
          ...rawActiveSeq,
          title,
          label: title,
          place: listenText("home.place"),
          narrative: listenText("home.narrative"),
          resumeMeta: exercise && training
            ? [
                listenText("home.resumePrefix"),
                listenText(`kinds.${training}.mini` as ListeningKey),
                listenText(`exercises.${exercise.id}.theme` as ListeningKey),
                listenText("ui.exercisePosition", { current: exerciseIndex + 1, total: EXERCISES_BY_KIND[training].length }),
              ].join(" · ")
            : hasResume ? listenText("home.reviewMeta") : undefined,
        };
      })()
    : rawActiveSeq;

  const activeScene = HUB_SCENES.find(scene => scene.track === activeSeq.trackKey);
  const resumeCount = activeScene
    ? getHubMissionCount(progress, activeScene.scene, activeSeq.routeParams?.mode === "real" ? "real" : "guided")
    : hubProgress.rows.find(row => row.key === activeSeq.trackKey);
  const activeSeqProgress = resumeCount && resumeCount.total > 0
    ? resumeCount.completed / resumeCount.total
    : null;
  const activeSeqNarrative = activeSeq.trackKey === "hangul" && (activeSeqProgress ?? 0) > 0
    ? "Reprends ta session Hangul."
    : activeSeq.narrative;
  const discoverySequences = ["hangul", "vocab", "grammar", "numbers"]
    .map(track => SEQUENCES.find(sequence => sequence.trackKey === track)!);
  const practiceSequences = ["dialogs", "listen"]
    .map(track => SEQUENCES.find(sequence => sequence.trackKey === track)!);

  // Seoul time
  useEffect(() => {
    let minuteInterval: ReturnType<typeof setInterval> | undefined;

    let minuteTimeout: ReturnType<typeof setTimeout> | undefined;

    const updateSeoulTime = () => {
      setSeoulTime(formatSeoulTime());
    };

    const delayUntilNextMinute = 60_000 - (Date.now() % 60_000);

    updateSeoulTime();

    minuteTimeout = setTimeout(() => {
      updateSeoulTime();

      minuteInterval = setInterval(updateSeoulTime, 60_000);
    }, delayUntilNextMinute);

    return () => {
      if (minuteTimeout) {
        clearTimeout(minuteTimeout);
      }

      if (minuteInterval) {
        clearInterval(minuteInterval);
      }
    };
  }, []);

  // Refresh streak
  useFocusEffect(
    useCallback(() => {
      let isMounted = true;

      refreshStreak()
        .then(() => {
          if (!isMounted) {
            return;
          }
        })
        .catch(() => null);

      return () => {
        isMounted = false;
      };
    }, [refreshStreak]),
  );

  // Resume context
  useFocusEffect(
    useCallback(() => {
      let isMounted = true;

      const refreshResumeContext = () => {
        void readHomeResumeContext()
          .then((context) => {
            if (isMounted) {
              setResumeContext(context);
            }
          })
          .catch(() => {
            if (isMounted) {
              setResumeContext(null);
            }
          });
      };

      refreshResumeContext();
      const unsubscribe = subscribeToProgressHydration(refreshResumeContext);

      return () => {
        isMounted = false;
        unsubscribe();
      };
    }, []),
  );

  // The hub alone owns this modal; exercise completion screens stay untouched.
  useFocusEffect(
    useCallback(() => {
      setHubFocused(true);
      return () => {
        setHubFocused(false);
        setShowProtectionPrompt(false);
      };
    }, []),
  );

  const currentStreak = streak?.currentStreak ?? 0;
  const isTodayCompleted = streak?.isTodayCompleted ?? false;
  useEffect(() => {
    if (!hubFocused || !appActive || !isHydrated || auth.isLoading ||
        !auth.isAnonymous || isStreakLoading || !isTodayCompleted) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    void readAccountProtectionPromptState().then((promptState) => {
      if (cancelled) return;
      const milestone = getAccountProtectionMilestone({
        isAnonymous: auth.isAnonymous,
        isTodayCompleted,
        currentStreak,
        promptState: {
          ...promptState,
          lastShownMilestone: Math.max(promptState.lastShownMilestone ?? 0, shownMilestoneRef.current),
        },
      });
      if (milestone === null) return;
      timer = setTimeout(() => {
        if (cancelled || AppState.currentState === "background" || AppState.currentState === "inactive") return;
        shownMilestoneRef.current = milestone;
        setShowProtectionPrompt(true);
        void markAccountProtectionMilestoneShown(milestone).catch((error) => {
          console.warn("Impossible d’enregistrer le rappel de protection du compte:", error);
        });
      }, ACCOUNT_PROTECTION_PROMPT_DELAY_MS);
    }).catch((error) => {
      console.warn("Impossible de lire la préférence de protection du compte:", error);
    });

    return () => {
      cancelled = true;
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [hubFocused, appActive, isHydrated, auth.isLoading, auth.isAnonymous, isStreakLoading, isTodayCompleted, currentStreak]);

  const openSequence = (sequence: any) => {
    if (__DEV__ && process.env.EXPO_PUBLIC_DEBUG_OAUTH_NAV === "1") {
      console.info("[kapp:oauth-nav]", "hub.openSequence", {
        track: sequence.trackKey,
        destination: sequence.route,
      });
    }
    setTrack(sequence.trackKey);

    if (sequence.routeParams) {
      router.push({
        pathname: sequence.route,

        params: sequence.routeParams,
      } as any);

      return;
    }

    router.push(sequence.route);
  };

  const dismissProtectionPrompt = useCallback(() => {
    setShowProtectionPrompt(false);
  }, []);

  return (
    <View style={styles.safe}>
      <ResponsiveImmersiveBackground source={BACKGROUND_SOURCE} style={styles.bgImage} resizeMode="cover">
        <LinearGradient
          colors={["rgba(9,8,26,0.34)", "rgba(12,13,28,0.76)", "#0D1420"]}
          locations={[0, 0.38, 0.76]} style={StyleSheet.absoluteFill} pointerEvents="none"
        />
        <SafeAreaView style={styles.safeContent}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[
            styles.scrollContent, (isLandscape || dense) && styles.scrollContentLandscape,
            { paddingHorizontal: responsive.horizontalPadding },
          ]}>
            <View style={[styles.contentFrame, { maxWidth: responsive.maxWidth }]}>
              <GlassHeader cityTime={seoulTime} isProtected={auth.isPermanentAccount}
                onOpenProfile={() => router.push("/account")} />
              <SeoulHero compact={responsive.isCompact || fontScale > 1.2} wide={wide} dense={dense || split} />
              <View style={split && styles.homeColumns}>
                <View style={split ? { width: leftWidth } : undefined}>
                  <HubProgressCard compact={responsive.isCompact || dense} wide={wide} ratio={isHydrated ? hubProgress.ratio : null} onPress={() => router.push("/progression" as any)} />

                  <HubSection title="CONTINUER" accent={PINK} dense={dense || split} />
                  <MainActionCard sequence={activeSeq} narrative={activeSeqNarrative}
                    progress={activeSeqProgress} count={resumeCount} scene={activeScene?.label}
                    wide={wide} dense={dense} onPress={() => openSequence(activeSeq)} />
                </View>

                <View style={split ? { width: moduleWidth } : undefined}>
                  <HubSection title="DÉCOUVRE LA LANGUE" accent={CYAN} dense={dense || split} first={split} />
                  <View style={[styles.tileGrid, { gap: effectiveGap }]}>
                    {discoverySequences.map(item => (
                      <SequenceCard key={item.trackKey} item={item}
                        width={tileWidth} wide={wide} dense={dense} onPress={() => openSequence(item)} />
                    ))}
                  </View>

                  <HubSection title="PRATIQUE LA LANGUE" accent={PINK} dense={dense || split} />
                  <View style={[styles.tileGrid, { gap: effectiveGap }]}>
                    {practiceSequences.map(item => (
                      <PracticeCard key={item.trackKey} item={item}
                        width={practiceWidth} wide={wide} dense={dense} onPress={() => openSequence(item)} />
                    ))}
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ResponsiveImmersiveBackground>
      <AccountProtectionModal
        visible={showProtectionPrompt && hubFocused && auth.isAnonymous && !auth.isLoading}
        onProtect={() => { dismissProtectionPrompt(); router.push("/account"); }}
        onDismiss={dismissProtectionPrompt}
      />
    </View>
  );
}

export default function Home() {
  return (
    <HomeLocalizationProvider>
      <HomeContent />
    </HomeLocalizationProvider>
  );
}

// ──────────────────────────────────────────────
// GLASS HEADER
// ──────────────────────────────────────────────

function GlassHeader({ cityTime, isProtected, onOpenProfile }: {
  cityTime: string; isProtected: boolean; onOpenProfile: () => void;
}) {
  const translate = useVocabularyText();
  return (
    <View style={styles.header}>
      <View style={styles.brandGroup}>
        <View style={styles.brandIcon}>
          <LinearGradient colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]} style={StyleSheet.absoluteFill} />
          <AppText variant="symbol" style={styles.white}>K</AppText>
        </View>
        <AppText variant="welcomeBrand" style={styles.white}>K-App</AppText>
      </View>
      <Pressable accessibilityRole="button"
        accessibilityLabel={translate("Ouvrir mon profil")}
        accessibilityHint={translate("Ouvre la page Mon profil")}
        accessibilityValue={{ text: translate(isProtected ? "Compte protégé" : "Compte local") }}
        onPress={onOpenProfile} style={({ pressed }) => [styles.profileButton, pressed && styles.pressablePressed]}>
        <UserRound size={23} strokeWidth={1.7} color="#EFF0FA" />
        {isProtected && <View style={styles.profileStatusDot} pointerEvents="none" />}
      </Pressable>
      {/* Retain local Seoul time as accessible information without adding visual clutter. */}
      <View accessible accessibilityLabel={translate("Heure à Séoul : {{time}}").replace("{{time}}", cityTime)} style={styles.a11yClock} />
    </View>
  );
}

function AccountProtectionModal({
  visible,
  onProtect,
  onDismiss,
}: {
  visible: boolean;
  onProtect: () => void;
  onDismiss: () => void;
}) {
  const { i18n } = useTranslation("account");
  const activeLanguage = i18n.resolvedLanguage ?? i18n.language;
  const locale = isAppLocale(activeLanguage) ? activeLanguage : DEFAULT_LOCALE;
  const translate = (source: string) => resolveAccountText(source, locale, i18n);
  const script = locale === "ja" ? "japanese" : "latin";
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const benefits = [
    { Icon: CircleCheck, label: translate("Ta progression conservée") },
    { Icon: Flame, label: translate("Ta série de jours sauvegardée") },
    { Icon: Smartphone, label: translate("Ton parcours sur tous tes appareils") },
  ];
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onDismiss}
    >
      <View style={styles.protectionBackdrop}>
        <View
          accessibilityViewIsModal
          style={[styles.protectionDialog, { maxHeight: Math.max(100, height - insets.top - insets.bottom - 32) }]}
        >
          <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={styles.protectionContent}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={translate("Fermer le rappel de sauvegarde")}
              onPress={onDismiss}
              style={styles.protectionClose}
            >
              <X size={23} color={MUTED} />
            </Pressable>
            <View style={styles.protectionIcon}>
              <CloudUpload size={36} strokeWidth={1.8} color="#C3A1F6" />
            </View>
            <AppText script={script} variant="sectionTitle" tone="strong" align="center" style={styles.protectionTitle}>
              {translate("Ton aventure ne fait que commencer.")}
            </AppText>
            <AppText script={script} variant="bodySecondary" align="center" style={styles.protectionBody}>
              {translate("Ta progression est actuellement sauvegardée sur cet appareil. Connecte-toi pour conserver tes acquis, même si tu changes de téléphone.")}
            </AppText>
            <View style={styles.protectionBenefits}>
              {benefits.map(({ Icon, label }) => (
                <View key={label} style={styles.protectionBenefit}>
                  <Icon size={21} color="#8BDCC3" strokeWidth={2} />
                  <AppText script={script} variant="body" tone="strong" style={styles.protectionBenefitText}>{label}</AppText>
                </View>
              ))}
            </View>
            <Pressable accessibilityRole="button" onPress={onProtect} style={({ pressed }) => [styles.protectionPrimary, pressed && styles.protectionPressed]}>
              <AppText script={script} variant="button" align="center" style={styles.protectionPrimaryText}>
                {translate("Se connecter et sauvegarder")}
              </AppText>
            </Pressable>
            <AppText script={script} variant="caption" align="center" style={styles.protectionBody}>
              {translate("Avec Google ou Microsoft")}
            </AppText>
            <Pressable accessibilityRole="button" onPress={onDismiss} style={styles.protectionLater}>
              <AppText script={script} variant="bodySecondary" align="center" style={styles.protectionBody}>
                {translate("Plus tard")}
              </AppText>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function HubIcon({ track, color, size = 28 }: { track: string; color: string; size?: number }) {
  switch (track) {
    case "hangul": return <AppText script="korean" variant="koreanPrimary" style={{ color }}>가</AppText>;
    case "grammar": return <AppText script="korean" variant="koreanPrimary" style={{ color }}>문</AppText>;
    case "numbers": return <AppText variant="symbol" style={{ color }}>123</AppText>;
    case "vocab": return <BookOpen size={size} color={color} strokeWidth={1.65} />;
    case "listen": return <Headphones size={size} color={color} strokeWidth={1.65} />;
    case "dialogs": return <Mic size={size} color={color} strokeWidth={1.65} />;
    case "cafe_ia": return <Coffee size={size} color={color} strokeWidth={1.65} />;
    case "metro_ia": return <TrainFront size={size} color={color} strokeWidth={1.65} />;
    case "restaurant_ia": return <Utensils size={size} color={color} strokeWidth={1.65} />;
    case "aeroport_ia": return <Plane size={size} color={color} strokeWidth={1.65} />;
    default: return <Compass size={size} color={color} strokeWidth={1.65} />;
  }
}

function HubSection({ title, accent, dense, first = false }: { title: string; accent: string; dense: boolean; first?: boolean }) {
  return (
    <View style={[styles.sectionHeader, dense && styles.sectionHeaderDense, first && styles.sectionHeaderFirst]}>
      <View style={[styles.sectionMarker, { backgroundColor: accent }]} />
      <AppText variant="sectionLabel" accessibilityRole="header" style={styles.sectionTitle}>{title}</AppText>
    </View>
  );
}

function HubProgressCard({ ratio, compact, wide, onPress }: { ratio: number | null; compact: boolean; wide: boolean; onPress: () => void }) {
  const translate = useVocabularyText();
  const percent = ratio === null ? "—" : `${Math.round(ratio * 100)} %`;
  const length = 2 * Math.PI * 28;
  const ringSize = compact ? 54 : wide ? 70 : 66;
  return (
    <Pressable accessibilityRole="link" accessibilityLabel={`${translate("Ta progression")}, ${percent}`}
      onPress={onPress} style={({ pressed }) => [styles.glassCard, styles.progressCard, compact && styles.progressCardDense, pressed && styles.pressablePressed]}>
      <View style={[styles.progressRing, { width: ringSize, height: ringSize }]}>
        <View pointerEvents="none" style={StyleSheet.absoluteFillObject}>
        <Svg width={ringSize} height={ringSize} viewBox="0 0 64 64">
          <Defs><SvgLinearGradient id="hubRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0" stopColor={CYAN} /><Stop offset="1" stopColor={PINK} />
          </SvgLinearGradient></Defs>
          <Circle cx={32} cy={32} r={28} fill="none" stroke="rgba(226,232,248,0.20)" strokeWidth={3} />
          {ratio !== null && ratio > 0 && <Circle cx={32} cy={32} r={28} fill="none" stroke="url(#hubRing)" strokeWidth={3.5}
            strokeLinecap="round" strokeDasharray={[length, length]} strokeDashoffset={length * (1 - ratio)} rotation={-90} originX={32} originY={32} />}
        </Svg>
        </View>
        <View style={styles.ringLabel} pointerEvents="none"><AppText variant="bodyStrong" lineContract="singleLine" adjustsFontSizeToFit minimumFontScale={0.75} style={styles.ringText}>{percent}</AppText></View>
      </View>
      <View style={styles.verticalRule} />
      <View style={styles.flexCopy}>
        <AppText variant={wide ? "sectionTitle" : "cardTitle"} style={styles.white}>Ta progression</AppText>
        <AppText variant={wide ? "bodySecondary" : "caption"} style={styles.muted}>Hangul · Grammaire · Écoute · Immersions</AppText>
      </View>
      <ChevronRight size={22} strokeWidth={1.8} color="#CBD2E1" />
    </Pressable>
  );
}

function MainActionCard({ sequence, narrative, progress, count, scene, wide, dense, onPress }: {
  sequence: any; narrative: string; progress: number | null;
  count?: { completed: number; total: number }; scene?: string; wide: boolean; dense: boolean; onPress: () => void;
}) {
  const translate = useVocabularyText();
  const { i18n } = useTranslation("listening");
  const isListening = sequence.trackKey === "listen";
  const listenText = (key: ListeningKey, values?: Record<string, string | number>) =>
    resolveDisplayMessage({ namespace: "listening", key, values }, i18n);
  const displayLabel = sequence.label;
  const accent = scene ? PINK : sequence.hubAccent.base;
  const resumeTitle = scene ?? displayLabel;
  const resumeSubtitle = scene && sequence.route?.endsWith("IA") ? displayLabel : sequence.resumeMeta ?? narrative;
  const resumeAnnouncement = translate("Reprendre {{kind}} {{title}}. {{narrative}}")
    .replace("{{kind}}", translate(scene ? "la mission" : "le parcours"))
    .replace("{{title}}", translate(displayLabel)).replace("{{narrative}}", translate(narrative));
  return (
    <Pressable accessibilityRole="link" onPress={onPress}
      accessibilityLabel={isListening ? listenText("home.resumeA11y", { title: displayLabel, narrative }) : resumeAnnouncement}
      accessibilityHint={isListening ? listenText("home.resumeHint") : translate("Ouvre le parcours actif")}
      style={({ pressed }) => [styles.glassCard, styles.resumeCard, dense && styles.resumeCardDense, pressed && styles.pressablePressed]}>
      <View style={[styles.resumeIcon, dense && styles.resumeIconDense, { backgroundColor: `${accent}28`, borderColor: `${accent}45` }]}>
        <HubIcon track={sequence.trackKey} color="#F1EAF8" size={29} />
      </View>
      <View style={styles.flexCopy}>
        <AppText variant="sectionLabel" style={{ color: accent }}>{scene ? "IMMERSION" : "À CONTINUER"}</AppText>
        <AppText variant={wide ? "spatialCardTitle" : "sectionTitle"} style={styles.white}>{resumeTitle}</AppText>
        <AppText variant={wide ? "body" : "bodySecondary"} style={styles.muted}>{resumeSubtitle}</AppText>
        {progress !== null && count && count.total > 0 && (
          <View style={styles.resumeProgress}>
            <View style={[styles.progressTrack, wide && styles.progressTrackWide]}>
              <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(1, progress)) * 100}%` }]}>
                <LinearGradient colors={[accent, "#F6A2D2"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
              </View>
            </View>
            <AppText variant="caption" style={styles.muted}>{count.completed} / {count.total}</AppText>
          </View>
        )}
      </View>
      <View style={styles.playButton}><Play size={18} color="#F7F6FD" fill="#F7F6FD" /></View>
    </Pressable>
  );
}

function SequenceCard({ item, width, wide, dense, onPress }: { item: any; width: number; wide: boolean; dense: boolean; onPress: () => void }) {
  const translate = useVocabularyText();
  const colors: Record<string, string> = { hangul: "#E38CB7", vocab: "#67CBD4", grammar: "#8BA5E1", numbers: "#90A9D2" };
  const accent = colors[item.trackKey] ?? CYAN;
  const { fontScale } = useWindowDimensions();
  const iconSize = Math.min(wide ? 32 : 28, Math.max(20, width * 0.32));
  const iconSlotHeight = Math.max(34, 34 * fontScale);
  const minHeight = Math.max(wide ? (dense ? 94 : 108) : 74,
    iconSlotHeight + (wide ? 22 : 16) * Math.max(1, fontScale) + 18);
  return (
    <Pressable accessibilityRole="link" accessibilityLabel={`${translate(item.title)}. ${translate(item.narrative)}`}
      accessibilityHint={translate("Ouvre ce parcours")} onPress={onPress}
      style={({ pressed }) => [styles.tile, { width, minHeight, borderColor: `${accent}66` }, pressed && styles.pressablePressed]}>
      <LinearGradient colors={[`${accent}38`, `${accent}0D`]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <View style={[styles.tileIconSlot, { height: iconSlotHeight }]}>
        <HubIcon track={item.trackKey} color="#EDEBF5" size={iconSize} />
      </View>
      <AppText variant={wide ? "bodyStrong" : "caption"} align="center" style={styles.tileLabel}>{item.title}</AppText>
    </Pressable>
  );
}

function PracticeCard({ item, width, wide, dense, onPress }: { item: any; width: number; wide: boolean; dense: boolean; onPress: () => void }) {
  const translate = useVocabularyText();
  const immersion = item.trackKey === "dialogs";
  const label = immersion ? "Immersion" : "Écoute";
  const description = immersion ? "Vis des situations réelles" : "Améliore ta compréhension";
  const accent = immersion ? "#E38CB7" : "#67CBD4";
  return (
    <Pressable accessibilityRole="link" accessibilityLabel={`${translate(item.title)}. ${translate(item.narrative)}`}
      accessibilityHint={translate("Ouvre ce parcours")} onPress={onPress}
      style={({ pressed }) => [styles.practiceTile, dense && styles.practiceTileDense, { width, borderColor: `${accent}55` }, pressed && styles.pressablePressed]}>
      <LinearGradient colors={[`${accent}30`, `${accent}06`]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <View style={styles.practiceIconSlot}>
        <HubIcon track={immersion ? "cafe_ia" : "listen"} color="#EDEBF5" size={29} />
      </View>
      <AppText variant={wide ? "sectionTitle" : "cardTitle"} style={styles.practiceTitle}>{label}</AppText>
      <AppText variant={wide ? "body" : "bodySecondary"} style={styles.practiceDescription}>{description}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0D1420" },
  safeContent: { flex: 1 },
  bgImage: { flex: 1, backgroundColor: "#0D1420" },
  scrollContent: { flexGrow: 1, paddingTop: 16, paddingBottom: 32 },
  scrollContentLandscape: { paddingTop: 12, paddingBottom: 24 },
  contentFrame: { width: "100%", alignSelf: "center" },
  homeColumns: { flexDirection: "row", alignItems: "flex-start", gap: 24 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 44 },
  brandGroup: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandIcon: { width: 36, height: 36, borderRadius: 12, borderWidth: 1, borderColor: "rgba(198,146,238,0.45)", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  profileButton: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: "rgba(226,232,248,0.15)", backgroundColor: "rgba(118,116,161,0.13)", alignItems: "center", justifyContent: "center" },
  profileStatusDot: { position: "absolute", bottom: 3, right: 3, width: 7, height: 7, borderRadius: 4, backgroundColor: "#8BDCC3" },
  a11yClock: { position: "absolute", width: 1, height: 1, opacity: 0 },
  hero: { marginTop: 36, marginBottom: 38, gap: 9, paddingHorizontal: 3 },
  heroDense: { marginTop: 22, marginBottom: 24, gap: 7 },
  heroWide: { marginTop: 28, marginBottom: 28 },
  heroEyebrowRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  heroLiveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: CYAN },
  heroEyebrow: { color: "#DFE7F7" },
  heroTitleRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "baseline" },
  heroSubtitle: { color: "rgba(232,232,246,0.76)", maxWidth: 560 },
  white: { color: "#F7F6FD" },
  muted: { color: "rgba(222,224,238,0.73)" },
  glassCard: { borderWidth: 1, borderColor: "rgba(218,221,242,0.15)", borderRadius: 20, backgroundColor: "rgba(19,23,37,0.76)", overflow: "hidden" },
  progressCard: { flexDirection: "row", alignItems: "center", padding: 14, gap: 11, minHeight: 90 },
  progressCardDense: { minHeight: 76, padding: 10, gap: 8 },
  progressRing: { position: "relative", flexShrink: 0, alignItems: "center", justifyContent: "center" },
  ringLabel: { ...StyleSheet.absoluteFillObject, alignItems: "center", justifyContent: "center", paddingHorizontal: 9 },
  ringText: { color: "#F7F6FD", textAlign: "center", width: "100%" },
  verticalRule: { width: 1, alignSelf: "stretch", marginVertical: 5, backgroundColor: "rgba(226,232,248,0.11)" },
  flexCopy: { flex: 1, minWidth: 0, gap: 3 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 26, marginBottom: 12 },
  sectionHeaderDense: { marginTop: 20, marginBottom: 10 },
  sectionHeaderFirst: { marginTop: 0 },
  sectionMarker: { width: 3, height: 18, borderRadius: 2 },
  sectionTitle: { color: "rgba(237,235,247,0.85)" },
  resumeCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, minHeight: 110 },
  resumeCardDense: { minHeight: 94, padding: 10, gap: 8 },
  resumeIconDense: { width: 44, height: 44 },
  resumeIcon: { width: 56, height: 56, borderRadius: 15, borderWidth: 1, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  playButton: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: "rgba(255,255,255,0.12)", backgroundColor: "rgba(255,255,255,0.05)", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  resumeProgress: { flexDirection: "row", alignItems: "center", gap: 7, marginTop: 5 },
  progressTrack: { flex: 1, height: 4, borderRadius: 4, backgroundColor: "rgba(234,238,250,0.16)", overflow: "hidden" },
  progressTrackWide: { maxWidth: 420 },
  progressFill: { height: "100%", borderRadius: 4, overflow: "hidden" },
  tileGrid: { flexDirection: "row", flexWrap: "wrap", alignItems: "stretch" },
  tile: { borderRadius: 16, borderWidth: 1, paddingHorizontal: 3, paddingVertical: 5, alignItems: "center", justifyContent: "center", gap: 6, overflow: "hidden", backgroundColor: "#151D2C" },
  tileIconSlot: { width: "100%", alignItems: "center", justifyContent: "center" },
  tileLabel: { color: "#EDEBF5", width: "100%", textAlign: "center" },
  practiceTile: { minHeight: 112, borderRadius: 18, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 14, justifyContent: "flex-start", gap: 5, overflow: "hidden", backgroundColor: "#151D2C" },
  practiceTileDense: { minHeight: 96, paddingVertical: 10, gap: 3 },
  practiceIconSlot: { height: 34, alignItems: "flex-start", justifyContent: "center" },
  practiceTitle: { color: "#F7F6FD" },
  practiceDescription: { color: "rgba(232,232,246,0.78)" },
  pressablePressed: { opacity: 0.82, transform: [{ scale: 0.985 }] },
  protectionBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.72)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  protectionDialog: {
    width: "100%",
    maxWidth: 460,
    backgroundColor: "#0D111D",
    borderColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderRadius: 26,
    overflow: "hidden",
    flexShrink: 1,
  },
  protectionContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    gap: 16,
    alignItems: "center",
  },
  protectionClose: {
    alignSelf: "flex-end",
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  protectionIcon: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#27213F",
    alignItems: "center",
    justifyContent: "center",
  },
  protectionTitle: { color: TXT },
  protectionBody: { color: MUTED },
  protectionBenefits: {
    alignSelf: "stretch",
    borderRadius: 18,
    backgroundColor: "#181C29",
    padding: 15,
    gap: 14,
  },
  protectionBenefit: { flexDirection: "row", alignItems: "center", gap: 12 },
  protectionBenefitText: { flex: 1, minWidth: 0 },
  protectionPrimary: {
    alignSelf: "stretch",
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: "#A855F7",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  protectionPrimaryText: { color: "#100B19" },
  protectionPressed: { opacity: 0.82 },
  protectionLater: { alignSelf: "stretch", minHeight: 44, justifyContent: "center" },

});
