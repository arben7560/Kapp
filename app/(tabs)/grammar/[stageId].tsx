import { returnTo } from "../../../lib/backNavigation";
import { EntitlementBadge } from "../../../components/ui/entitlement-badge";
import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import type { ScrollViewInstance } from "react-native";
import { Image as ExpoImage } from "expo-image";
import { ChevronLeft } from "lucide-react-native";
import { GRAMMAR_MOBILE_BACKGROUND, GRAMMAR_TABLET_BACKGROUND } from "../../../constants/grammar-backgrounds";
import { grammarVisual as GV, grammarLessonAccent as GRAMMAR_ACCENT } from "../../../components/grammar/grammarVisualTheme";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { useTranslation } from "react-i18next";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Vibration,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { QuestionDisplay } from "../../../components/grammar/QuestionDisplay";

import { useStore } from "../../../_store";
import { AppText } from "../../../components/app-text";
import { resolveGrammarDisplay, resolveGrammarPrompt } from "../../../lib/i18n/grammarText";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext";
import { GrammarLessonGuideModal } from "../../../components/grammar/GrammarLessonGuideModal";
import { isGrammarQuickGuideStage } from "../../../data/grammar/lessonGuides";
import { getJapaneseGrammarFeedbackOrFallback } from "../../../data/localized/grammarFeedbackDisplay";
import { getJapaneseGrammarVocabulary } from "../../../data/localized/grammarVocabularyJapanese";
import { useGrammarModalLayout } from "../../../components/grammar/useGrammarModalLayout";
import { StatusBadge } from "../../../components/ui/status-badge";
import { ABSOLUTE_FILL } from "../../../constants/layout";
import { SeoulMidnightGlass } from "../../../constants/theme";
import {
  CONTENT_REFS,
  GRAMMAR_CONCEPTS,
  GRAMMAR_STAGE_BY_ID,
  GRAMMAR_STAGE_IDS,
  getGrammarLessonExamples,
  getGrammarLessonGuide,
  type GrammarConcept,
  type GrammarPracticeAnswer,
  type GrammarPracticeQuestion,
  type GrammarPracticeSession,
  type GrammarStageId,
} from "../../../data/grammar";
import { useResponsiveLayout } from "../../../hooks/useResponsiveLayout";
import { useDailyStreak } from "../../../lib/DailyStreakProvider";
import {
  GRAMMAR_PRACTICE_PASS_RATIO,
  advanceGrammarPracticeSession,
  answerGrammarPracticeQuestion,
  canAccessGrammarStage,
  canRepeatGrammarPractice,
  createGrammarPracticeSession,
  getGrammarIncorrectFeedback,
  getGrammarStageAccess,
  markGrammarSessionStreakRecorded,
  recordGrammarSessionCompletion,
  setGrammarActiveSession,
  setGrammarPracticeDraft,
} from "../../../lib/grammar";
import { usePaywall } from "../../../lib/paywall/PaywallProvider";
import { premiumRoute } from "../../../lib/paywall/purchaseIntent";
import { buildProgressId } from "../../../lib/progressIds";

const SUCCESS = "#86EFAC";
const ERROR = "#FDA4AF";
const COLORS = SeoulMidnightGlass.colors;

function isGrammarStageId(value: string | undefined): value is GrammarStageId {
  return !!value && GRAMMAR_STAGE_IDS.includes(value as GrammarStageId);
}

function answerLabel(answer: GrammarPracticeAnswer) {
  return Array.isArray(answer) ? answer.join(" ") : answer;
}

function scoreLabel(score: number) {
  const plural = score === 1 ? "" : "s";
  return `${score} réponse${plural} correcte${plural}`;
}

function getCorrectFeedbackLead(question: GrammarPracticeQuestion) {
  if (question.stageId === "information-questions") {
    if (question.id.includes("where-toilet")) {
      return "Oui, 어디 demande où sont les toilettes, sans interroger un horaire.";
    }
    if (question.id.includes("when-train")) {
      return "Oui, 언제 demande le moment où le train arrive.";
    }
    if (question.id.includes("why-taxi")) {
      return "Oui, 왜 demande la raison pour laquelle ton ami prend le taxi.";
    }
    if (question.id.includes("how-go")) {
      return "Oui, 어떻게 demande comment il va à Séoul, notamment par quel moyen.";
    }
    if (question.id.includes("how-much-item")) {
      return "Oui, 얼마예요? demande le prix de l’article que tu montres.";
    }
  }
  if (question.stageId === "possession") {
    if (question.id.includes("my-ticket-employee")) {
      return "Oui, 제 표 désigne ton billet en registre poli devant le contrôleur.";
    }
    if (question.id.includes("my-name-professor")) {
      return "Oui, 제 이름은 마크예요 emploie « mon » au registre poli.";
    }
    if (question.id.includes("my-passport-agent")) {
      return "Oui, 제 여권이에요 désigne poliment ton propre passeport.";
    }
    if (question.id.includes("my-bag-close-friend")) {
      return "Oui, 내 가방 est la forme familière naturelle avec 가방이야.";
    }
    if (question.id.includes("friends-bag")) {
      return "Oui, 친구의 가방 relie l’ami à ce qui lui appartient avec 의.";
    }
  }
  if (question.stageId === "destination-and-time") {
    if (question.id.includes("seoul-destination")) {
      return "Oui, 서울에 가요 marque Séoul comme destination, pas comme point de départ.";
    }
    if (question.id.includes("school-destination")) {
      return "Oui, 학교에 와요 indique l’école comme point d’arrivée de la personne.";
    }
    if (question.id.includes("two-time")) {
      return "Oui, 두 시에 fixe la rencontre à deux heures précises.";
    }
    if (question.id.includes("monday-time")) {
      return "Oui, 월요일에 fixe le départ au lundi, sans indiquer une période.";
    }
    if (question.id.includes("morning-time")) {
      return "Oui, 아침 여덟 시에 fixe le réveil à huit heures exactes.";
    }
  }
  if (question.stageId === "action-location") {
    if (question.id.includes("cafe-action")) {
      return "Oui, 카페에서 situe l’activité d’étudier au café, et non un déplacement.";
    }
    if (question.id.includes("school-static")) {
      return "Oui, 학교에 있어요 situe une personne déjà à l’école, sans décrire une activité.";
    }
    if (question.id.includes("home-action")) {
      return "Oui, 집에서 밥을 먹어요 situe le repas chez toi, là où tu manges.";
    }
    if (question.id.includes("library-static")) {
      return "Oui, 도서관에 있어요 indique où se trouve le livre, sans action.";
    }
    if (question.id.includes("restaurant-action")) {
      return "Oui, 식당에서 친구를 만나요 indique où se déroule la rencontre.";
    }
  }
  if (question.stageId === "object-actions") {
    if (question.id.includes("book-batchim")) {
      return "Oui, 책 finit par ㄱ : 책을 읽어요 marque bien le livre comme objet.";
    }
    if (question.id.includes("coffee-vowel")) {
      return "Oui, 커피 finit par ㅣ : 커피를 마셔요 marque ce que tu bois.";
    }
    if (question.id.includes("meal-batchim")) {
      return "Oui, 밥 finit par ㅂ : 밥을 먹어요 désigne ce que tu manges.";
    }
    if (question.id.includes("korean-vowel")) {
      return "Oui, 한국어를 공부해요 marque le coréen comme langue étudiée.";
    }
    if (question.id.includes("film-vowel")) {
      return "Oui, 영화를 봐요 marque le film comme objet de l’action.";
    }
  }
  if (question.stageId === "present-actions") {
    if (question.id.includes("eat-present")) {
      return "Oui, 먹어요 prend -어요 après le radical 먹-, dont la voyelle est ㅓ.";
    }
    if (question.id.includes("go-present")) {
      return "Oui, 가- + -아요 se contracte en 가요 au présent poli courant.";
    }
    if (question.id.includes("drink-present")) {
      return "Oui, 마시- + -어요 se contracte en 마셔요 : ㅣ + ㅓ devient ㅕ.";
    }
    if (question.id.includes("study-present")) {
      return "Oui, 공부하다 suit la conjugaison 하다 → 해요 : 공부해요.";
    }
    if (question.id.includes("read-present")) {
      return "Oui, pour former 읽어요, tu ajoutes 어요 au radical 읽-.";
    }
  }
  if (question.stageId === "locate-thing") {
    if (question.id.includes("cafe-existence")) {
      return "Oui, 카페에 있어요 situe ton ami au café, sans décrire une action.";
    }
    if (question.id.includes("school-existence")) {
      return "Oui, 학교에 있어요 indique où se trouve le professeur.";
    }
    if (question.id.includes("bag-existence")) {
      return "Oui, 가방에 있어요 indique que la carte est dans le sac.";
    }
    if (question.id.includes("floor-existence")) {
      return "Oui, dans 2층에, la particule 에 indique le lieu.";
    }
    if (question.id.includes("home-existence")) {
      return "Oui, 집에 있어요 indique où est Minsu, pas où il va.";
    }
  }
  if (question.stageId === "existence") {
    if (question.id.includes("rain-vowel")) {
      return "Oui, 비 finit par une voyelle : 비가 와요 annonce simplement qu’il pleut.";
    }
    if (question.id.includes("time-batchim")) {
      return "Oui, 시간이 없어요 annonce le manque de temps avec 이 après ㄴ.";
    }
    if (question.id.includes("bus-vowel")) {
      return "Oui, 가 indique ici que c’est le bus qui arrive.";
    }
    if (question.id.includes("book-batchim")) {
      return "Oui, 책이 있어요 annonce la présence d’un livre sans le mettre en contraste.";
    }
    if (question.id.includes("friend-vowel")) {
      return "Oui, 친구가 répond directement à « qui étudie le coréen ? ».";
    }
    if (question.id.includes("menu-available")) {
      return "Oui, avec « 있어요? », tu demandes si le restaurant propose un menu végétarien.";
    }
    if (question.id.includes("menu-unavailable")) {
      return "Oui, le serveur indique qu’il n’y a pas de menu végétarien aujourd’hui.";
    }
    if (question.id.includes("time-have")) {
      return "Oui, 시간이 있어요 confirme que tu as du temps disponible.";
    }
    if (question.id.includes("time-none")) {
      return "Oui, 시간이 없어요 indique que tu n’as pas le temps.";
    }
    if (question.id.includes("identity-vs-existence")) {
      return "Oui, avec 아니에요, tu corriges la personne qui a pris ta boisson pour du café.";
    }
  }
  if (question.stageId === "nominal-questions") {
    if (question.id.includes("what-object")) {
      return "Oui, dans « 이거 뭐예요? », 뭐 signifie « quoi ».";
    }
    if (question.id.includes("who-person")) {
      return "Oui, 누구 demande l’identité de la personne, et non son emplacement.";
    }
    if (question.id.includes("how-many-people")) {
      return "Oui, pour demander combien de personnes viennent, place 몇 devant 명.";
    }
    if (question.id.includes("how-many-tickets")) {
      return "Oui, 몇 précède 장 pour compter les billets, et non demander leur prix.";
    }
    if (question.id.includes("what-food")) {
      return "Oui, 뭐 demande quel aliment ton ami mange, pas où ni combien.";
    }
  }
  if (question.stageId === "demonstratives") {
    if (question.id.includes("this-bag")) {
      return "Oui, 이 가방 désigne le sac tout près de toi : 이 est le déterminant adapté.";
    }
    if (question.id.includes("that-shoes")) {
      return "Oui, 그 신발 désigne les chaussures proches de la vendeuse.";
    }
    if (question.id.includes("far-building")) {
      return "Oui, 저 건물 montre le bâtiment éloigné de vous deux.";
    }
    if (question.id.includes("this-object-pronoun")) {
      return "Oui, 이거 pointe directement l'objet que tu tiens, sans ajouter de nom.";
    }
    if (question.id.includes("far-object-pronoun")) {
      return "Oui, 저거 désigne directement l'objet loin de vous deux, et non le lieu.";
    }
  }
  if (question.stageId === "introduce-topic") {
    if (question.id.includes("je-vowel")) {
      return "Oui, 저 se termine par une voyelle : 저는 annonce naturellement « quant à moi ».";
    }
    if (question.id.includes("today-batchim")) {
      return "Oui, 오늘 se termine par ㄹ : 오늘은 souligne le contraste avec les autres jours.";
    }
    if (question.id.includes("coffee-vowel")) {
      return "Oui, 커피는 met le café en contraste avec les autres boissons.";
    }
    if (question.id.includes("book-batchim")) {
      return "Oui, 책은 reprend le livre déjà évoqué comme thème, sans le présenter comme une découverte.";
    }
    if (question.id.includes("friend-vowel")) {
      return "Oui, 친구는 reprend ton ami comme thème déjà connu dans la conversation.";
    }
  }
  if (question.stageId === "polite-register") {
    if (question.id.includes("good-daily")) {
      return "Oui, 좋아요 exprime bien ton avis au présent poli courant.";
    }
    if (question.id.includes("fine-daily")) {
      return "Oui, 괜찮아요 répond poliment à la question « ça va ? » au présent.";
    }
    if (question.id.includes("eat-daily")) {
      return "Oui, 먹어요 est le présent poli courant de 먹다.";
    }
    if (question.id.includes("go-daily")) {
      return "Oui, 가요 est le présent poli courant de 가다, sans registre formel.";
    }
    if (question.id.includes("daily-vs-formal")) {
      return "Oui, 학생이에요 te présente poliment au présent, sans passer au style formel.";
    }
  }
  if (question.stageId === "identify-with-copula") {
    if (question.id.includes("student-batchim")) {
      return "Oui, 학생 finit par un 받침 (ㅇ), donc 이에요 convient.";
    }
    if (question.id.includes("doctor-vowel")) {
      return "Oui, 의사 se termine par une voyelle (ㅏ), donc on choisit 예요.";
    }
    if (question.id.includes("book-batchim")) {
      return "Oui, 책 finit par le 받침 ㄱ : tu as bien choisi 이에요.";
    }
    if (question.id.includes("friend-vowel")) {
      return "Oui, 친구 finit par une voyelle (ㅜ) : 예요 est la bonne forme.";
    }
    if (question.id.includes("name-batchim")) {
      return "Oui, 수진 finit par ㄴ et tu as choisi le poli courant, pas le style formel.";
    }
  }
  if (question.stageId === "sentence-structure") {
    if (question.ruleAspect === "neutral-order") {
      return "Oui, tu as placé le thème, l’objet et le verbe dans l’ordre neutre demandé.";
    }
    if (question.ruleAspect === "subject-omission") {
      return "Oui, même sans 저는, on comprend que tu parles de toi.";
    }
    return "Oui, tu as gardé le verbe à la fin, comme demandé dans cette phrase neutre.";
  }
  // À partir de l’étape 15, chaque validation reprend la règle propre
  // à l’exercice au lieu d’une formule de félicitation passe-partout.
  if (
    question.stageId !== "a1-validation" &&
    !GRAMMAR_STAGE_IDS.slice(0, 14).includes(question.stageId)
  ) {
    return "Oui. " + question.explanation;
  }
  if (question.ruleAspect === "short-negation") {
    return "Oui, c’est bien la négation courte avec 안.";
  }

  switch (question.skill) {
    case "particles":
      return "Oui, bonne particule ici.";
    case "conjugation":
      return "Oui, la conjugaison est juste.";
    case "modality":
      return "Oui, tu as choisi la bonne nuance.";
    case "connectors":
      return "Oui, le lien entre les deux idées est bon.";
    case "syntax":
      return "Oui, la construction est correcte ici.";
    case "register":
      return "Oui, le registre convient bien ici.";
    case "forms":
      return "Oui, c’est la bonne forme.";
    default:
      return "Oui, c’est ça.";
  }
}

function getRemainingTokens(
  options: readonly string[],
  draft: readonly string[],
) {
  const used = new Set<number>();
  for (const token of draft) {
    const matchIndex = options.findIndex(
      (option, index) => option === token && !used.has(index),
    );
    if (matchIndex >= 0) used.add(matchIndex);
  }
  return options
    .map((token, index) => ({ token, index }))
    .filter(({ index }) => !used.has(index));
}

function EditorialNote({
  note,
  boxed = false,
}: {
  note: string;
  boxed?: boolean;
}) {
  const [label, ...contentParts] = note.split("\n");
  const content = contentParts.join("\n");

  return (
    <View style={boxed ? styles.memoBox : styles.editorialNote}>
      <AppText variant="sectionLabel" style={styles.accentText}>
        {label}
      </AppText>
      {content ? (
        <AppText variant="caption" tone="muted">
          {content}
        </AppText>
      ) : null}
    </View>
  );
}

export default function GrammarLessonScreen() {
  const translate = useVocabularyText();
  const params = useLocalSearchParams<{
    stageId?: string | string[];
    theory?: string | string[];
  }>();
  const rawStageId = Array.isArray(params.stageId)
    ? params.stageId[0]
    : params.stageId;
  const rawTheory = Array.isArray(params.theory)
    ? params.theory[0]
    : params.theory;
  const validStageId = isGrammarStageId(rawStageId) ? rawStageId : undefined;
  const stageId = validStageId ?? GRAMMAR_STAGE_IDS[0];
  const theoryEntryRequested = rawTheory === "open";
  const { progress, updateGrammarProgress, complete, setTrack, isHydrated } =
    useStore();
  const { hasPremiumAccess: isPremium, isLoading: isPaywallLoading } =
    usePaywall();
  const { completeDailyActivity } = useDailyStreak();
  const responsive = useResponsiveLayout({ maxWidth: 900 });
  const { width, height, fontScale } = useWindowDimensions();
  const landscape = width > height;
  const backgroundSource = responsive.isTablet || responsive.isDesktop || landscape ? GRAMMAR_TABLET_BACKGROUND : GRAMMAR_MOBILE_BACKGROUND;
  const artwork = Image.resolveAssetSource(backgroundSource);
  const artworkRatio = artwork?.width && artwork.height ? artwork.width / artwork.height : 9 / 16;
  const artworkWidth = Math.min(width, height * artworkRatio / (landscape ? 0.48 : 0.90));
  const artworkHeight = artworkWidth / artworkRatio;
  const completionInFlight = React.useRef(new Set<string>());
  const scrollRef = React.useRef<ScrollViewInstance>(null);
  const [dismissedTheoryStageId, setDismissedTheoryStageId] =
    React.useState<GrammarStageId>();
  const [requestedTheoryStageId, setRequestedTheoryStageId] =
    React.useState<GrammarStageId>();

  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  const stageProgress = progress.grammarProgress.stages[stageId];
  const session = stageProgress?.activeSession;
  const lessonGuide = getGrammarLessonGuide(stageId);
  const isQuickGuide = isGrammarQuickGuideStage(stageId);
  const premiumLocked = !canAccessGrammarStage(stage, isPremium);
  const completedContentRefs = new Set(
    CONTENT_REFS.filter((contentRef) => {
      const normalizedId = contentRef.id
        .replace(/[^a-zA-Z0-9]+/gu, "_")
        .toLowerCase();
      return (
        progress.completed[contentRef.id] || progress.completed[normalizedId]
      );
    }).map((contentRef) => contentRef.id),
  );
  const access = getGrammarStageAccess(
    progress.grammarProgress,
    stageId,
    completedContentRefs,
  );
  const completionRecorded =
    !!session && stageProgress?.completedSessionIds.includes(session.id);
  const streakRecorded =
    !!session && stageProgress?.streakSessionIds.includes(session.id);
  const theoryModalVisible =
    isHydrated &&
    !premiumLocked &&
    access.canOpen &&
    (theoryEntryRequested ||
      requestedTheoryStageId === stageId ||
      (!session && dismissedTheoryStageId !== stageId));
  const contentState = premiumLocked
    ? "premium-locked"
    : !access.canOpen
      ? "locked"
      : session?.completedAt
        ? "result"
        : session
          ? "practice"
          : "lesson";

  React.useEffect(() => {
    if (isPaywallLoading || !premiumLocked) return;
    router.replace(premiumRoute(`/grammar/${stageId}`, theoryEntryRequested ? { theory: "open" } : undefined));
  }, [isPaywallLoading, premiumLocked, stageId, theoryEntryRequested]);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [contentState, stageId]);

  React.useEffect(() => {
    if (
      !session?.completedAt ||
      !isHydrated ||
      !completionRecorded ||
      streakRecorded ||
      premiumLocked ||
      completionInFlight.current.has(session.id)
    ) {
      return;
    }

    completionInFlight.current.add(session.id);
    const ratio =
      session.questions.length > 0
        ? session.score / session.questions.length
        : 0;
    Promise.all([
      ratio >= GRAMMAR_PRACTICE_PASS_RATIO
        ? complete(buildProgressId("grammar", stageId))
        : Promise.resolve(false),
      completeDailyActivity("grammar_exercise"),
    ])
      .then(() => {
        return updateGrammarProgress((current) =>
          markGrammarSessionStreakRecorded(current, stageId, session.id),
        );
      })
      .catch((error) => {
        console.warn("Impossible de valider la pratique grammaticale:", error);
      })
      .finally(() => {
        completionInFlight.current.delete(session.id);
      });
  }, [
    complete,
    completeDailyActivity,
    completionRecorded,
    isHydrated,
    premiumLocked,
    session,
    stageId,
    streakRecorded,
    updateGrammarProgress,
  ]);

  const replaceSession = React.useCallback(
    (nextSession: GrammarPracticeSession) => {
      updateGrammarProgress((current) =>
        setGrammarActiveSession(current, nextSession),
      );
    },
    [updateGrammarProgress],
  );

  const startPractice = React.useCallback(() => {
    if (!isHydrated) return;
    if (!canRepeatGrammarPractice(stage, isPremium)) {
      router.push(premiumRoute(`/grammar/${stageId}`));
      return;
    }
    const attemptNumber = (stageProgress?.attempts ?? 0) + 1;
    const nextSession = createGrammarPracticeSession(stageId, attemptNumber);
    setTrack("grammar");
    updateGrammarProgress((current) =>
      setGrammarActiveSession(current, nextSession),
    );
  }, [
    isPremium,
    isHydrated,
    setTrack,
    stage,
    stageId,
    stageProgress?.attempts,
    updateGrammarProgress,
  ]);

  const dismissTheory = React.useCallback(() => {
    setDismissedTheoryStageId(stageId);
    setRequestedTheoryStageId(undefined);
    if (theoryEntryRequested) {
      router.setParams({ theory: "closed" } as never);
    }
  }, [stageId, theoryEntryRequested]);

  const closeTheory = React.useCallback(() => {
    dismissTheory();
    // Les 40 leçons suivent le même parcours : la fermeture n'ouvre pas les exercices.
    // La révision finale conserve son comportement de navigation.
    if (!isQuickGuide && stageId !== "a1-validation" && !session) startPractice();
  }, [dismissTheory, isQuickGuide, session, stageId, startPractice]);

  const accessExercises = React.useCallback(() => {
    dismissTheory();
    // Une session existante doit être reprise, jamais remplacée.
    if (!session) startPractice();
  }, [dismissTheory, session, startPractice]);

  const openStage = React.useCallback(
    (nextStageId: GrammarStageId) => {
      const nextStage = GRAMMAR_STAGE_BY_ID[nextStageId];
      if (!canAccessGrammarStage(nextStage, isPremium)) {
        router.push(premiumRoute(`/grammar/${nextStageId}`));
        return;
      }
      router.replace({
        pathname: "/grammar/[stageId]",
        params: { stageId: nextStageId },
      } as never);
    },
    [isPremium],
  );

  const chooseAnswer = React.useCallback(
    (answer: GrammarPracticeAnswer) => {
      if (!isHydrated || !session) return;
      const next = answerGrammarPracticeQuestion(session, answer);
      if (next === session) return;
      Vibration.vibrate(next.score > session.score ? 12 : [0, 45]);
      replaceSession(next);
    },
    [isHydrated, replaceSession, session],
  );

  const updateDraft = React.useCallback(
    (answer: GrammarPracticeAnswer) => {
      if (!isHydrated || !session) return;
      replaceSession(setGrammarPracticeDraft(session, answer));
    },
    [isHydrated, replaceSession, session],
  );

  const continuePractice = React.useCallback(() => {
    if (!isHydrated || !session) return;
    const next = advanceGrammarPracticeSession(session);
    if (next === session) return;
    if (next.completedAt) {
      updateGrammarProgress((current) =>
        recordGrammarSessionCompletion(current, next),
      );
    } else {
      replaceSession(next);
    }
  }, [isHydrated, replaceSession, session, updateGrammarProgress]);

  const renderContent = () => {
    if (premiumLocked) {
      return <PremiumLockedLesson stageId={stageId} />;
    }
    if (!access.canOpen) {
      return <LockedLesson stageId={stageId} />;
    }
    if (session?.completedAt) {
      return (
        <LessonResult
          session={session}
          onRetry={startPractice}
          onOpenStage={openStage}
        />
      );
    }
    if (session) {
      return (
        <PracticePanel
          session={session}
          useWideOptions={responsive.safeContentWidth >= 700 && fontScale <= 1.3}
          onAnswer={chooseAnswer}
          onDraft={updateDraft}
          onContinue={continuePractice}
          onReviewExplanation={() => setRequestedTheoryStageId(stageId)}
        />
      );
    }
    return (
      <LessonOverview
        hasDetailedGuide={!!lessonGuide}
        onOpenExplanation={() => setRequestedTheoryStageId(stageId)}
        onStartExercises={isQuickGuide || stageId === "a1-validation" ? startPractice : undefined}
      />
    );
  };

  if (!validStageId) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.centeredState}>
          <AppText variant="sectionTitle">Cette leçon n’existe pas.</AppText>
          <PrimaryButton
            label="RETOUR AU PARCOURS"
            onPress={() => returnTo("/(tabs)/grammar")}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.safe}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {artworkWidth < width - 1 && <ResponsiveImmersiveBackground source={backgroundSource} resizeMode="cover"
          blurRadius={18} style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.18 }} />}
        <View style={[styles.artworkFrame, { width: artworkWidth, height: artworkHeight }]}>
          <ExpoImage source={backgroundSource} contentFit="contain" contentPosition="top center"
            cachePolicy="memory-disk" transition={0} style={StyleSheet.absoluteFill} />
          <LinearGradient colors={["transparent", "rgba(14,17,37,0.38)", GV.bg]} locations={[0, 0.58, 1]} style={StyleSheet.absoluteFill} />
        </View>
        <LinearGradient colors={["rgba(14,17,37,0.54)", "rgba(18,19,43,0.74)", GV.bg]}
          locations={[0, 0.48, 1]} style={StyleSheet.absoluteFill} />
      </View>
      <SafeAreaView style={styles.safeArea}>
      <ScrollView ref={scrollRef} style={styles.background} showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, styles.backgroundContent, { paddingHorizontal: responsive.horizontalPadding }]}>
          <View style={[styles.frame, { maxWidth: responsive.maxWidth }]}>
            <View style={styles.navRow}>
              <View style={styles.brandGroup}>
                <Pressable accessibilityRole="button" accessibilityLabel={translate("Retour au parcours Grammaire")} hitSlop={8}
                  onPress={() => returnTo("/(tabs)/grammar")}
                  style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
                  <ChevronLeft size={24} strokeWidth={2} color={GV.text} />
                </Pressable>
                <View style={styles.brandIcon}>
                  <LinearGradient colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]} style={StyleSheet.absoluteFill} pointerEvents="none" />
                  <AppText variant="symbol" style={styles.white}>K</AppText>
                </View>
                <AppText variant="welcomeBrand" style={styles.white}>K-App</AppText>
              </View>
              <AppText variant="caption" tone="soft">
                {stage.number} / {GRAMMAR_STAGE_IDS.length}
              </AppText>
            </View>

            <View style={styles.lessonHeader}>
              <View style={styles.lessonMetaRow}>
                <AppText
                  variant="sectionLabel"
                  style={
                    stage.access === "premium"
                      ? styles.premiumText
                      : styles.accentText
                  }
                >
                  {`NIVEAU ${stage.status === "pre-a1" ? "A0" : "A1"} · ÉTAPE ${stage.number}`}
                </AppText>
                <EntitlementBadge requiresPremium={stage.access === "premium"} hasPremiumAccess={isPremium} />
              </View>
              <AppText
                accessibilityRole="header"
                variant={responsive.isCompact ? "welcomeTitleCompact" : "welcomeTitle"}
                style={styles.white}
              >
                {stage.title}
              </AppText>
              <AppText variant="bodySecondary" style={styles.muted}>
                {stage.communicativeGoal}
              </AppText>
              <View style={styles.headerProgressTrack}>
                <LinearGradient colors={["#A58DDF", GV.action]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                  style={[
                    styles.headerProgressFill,
                    {
                      width: `${(stage.number / GRAMMAR_STAGE_IDS.length) * 100}%`,
                    },
                  ]}
                />
              </View>
            </View>

            {renderContent()}
          </View>
      </ScrollView>

      <GrammarLessonGuideModal
        visible={theoryModalVisible}
        title={stage.title}
        communicativeGoal={stage.communicativeGoal}
        guide={lessonGuide}
        onRequestClose={closeTheory}
        onAccessExercises={accessExercises}
      >
        {!lessonGuide ? (
          <GrammarLessonTheory
            stageId={stageId}
            isPremium={isPremium}
            onOpenPremium={() => router.push(premiumRoute(`/grammar/${stageId}`))}
          />
        ) : null}
      </GrammarLessonGuideModal>
      </SafeAreaView>
    </View>
  );
}

function GrammarLessonTheory({
  stageId,
  isPremium,
  onOpenPremium,
}: {
  stageId: GrammarStageId;
  isPremium: boolean;
  onOpenPremium: () => void;
}) {
  const modalLayout = useGrammarModalLayout();
  const translate = useVocabularyText();
  const { i18n } = useTranslation("grammar");
  const japanese = (i18n.resolvedLanguage ?? i18n.language).startsWith("ja");
  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  const concepts = stage.conceptIds
    .map((conceptId) =>
      GRAMMAR_CONCEPTS.find((concept) => concept.id === conceptId),
    )
    .filter((concept): concept is GrammarConcept => !!concept);
  const receptiveConcepts = (stage.receptiveConceptIds ?? [])
    .map((conceptId) =>
      GRAMMAR_CONCEPTS.find((concept) => concept.id === conceptId),
    )
    .filter((concept): concept is GrammarConcept => !!concept);
  const lessonExamples = getGrammarLessonExamples(stageId);
  const detailExamples = lessonExamples.slice(stage.canonicalExamples.length);
  const isGeneralReview = stage.mode === "review";
  const advancedForms = isGeneralReview
    ? []
    : concepts.flatMap((concept) => concept.advancedRecognitionForms ?? []);
  const visibleAdvancedForms = isPremium ? advancedForms : [];

  return (
    <View style={styles.contentStack}>
      <View
        style={[
          styles.explanationGrid,
          modalLayout.useWideLayout && styles.explanationGridTablet,
        ]}
      >
        <View
          style={[
            styles.explanationColumn,
            modalLayout.useWideLayout && styles.explanationColumnTablet,
          ]}
        >
          <AppText variant="sectionLabel" tone="soft">
            {isGeneralReview ? "REPÈRES DE RÉVISION" : "LA RÈGLE"}
          </AppText>
          {isGeneralReview ? (
            <View style={styles.ruleCard}>
              <LinearGradient
                colors={[
                  GRAMMAR_ACCENT.surfaceStrong,
                  "rgba(255,255,255,0.02)",
                ]}
                style={ABSOLUTE_FILL}
              />
              <AppText variant="sectionTitle">
                Observe, choisis, puis construis
              </AppText>
              <AppText variant="bodySecondary" tone="muted">
                Repère la particule ou la terminaison utile, vérifie sa place,
                puis lis la phrase entière avant de répondre.
              </AppText>
            </View>
          ) : (
            concepts.map((concept) => (
              <View
                key={concept.id}
                style={styles.ruleCard}
              >
                <LinearGradient
                  colors={[
                    GRAMMAR_ACCENT.surfaceStrong,
                    "rgba(255,255,255,0.02)",
                  ]}
                  style={ABSOLUTE_FILL}
                />
                <AppText
                  variant="koreanPrimary"
                  script={japanese ? "japanese" : "korean"}
                  style={styles.accentText}
                >
                  {concept.form}
                </AppText>
                <AppText variant="bodySecondary">{concept.rule}</AppText>
                {concept.ruleParts?.length ? (
                  <View style={styles.ruleParts}>
                    {concept.ruleParts.map((part) => (
                      <View key={part.form} style={styles.rulePart}>
                        <AppText variant="bodyStrong">{part.form}</AppText>
                        <AppText variant="bodySecondary" tone="muted">
                          {part.explanation}
                        </AppText>
                      </View>
                    ))}
                  </View>
                ) : null}
                <AppText variant="caption" tone="soft">
                  {concept.a1Usage === "productive"
                    ? "À comprendre et à utiliser"
                    : "À reconnaître"}
                </AppText>
              </View>
            ))
          )}
        </View>

        <View
          style={[
            styles.explanationColumn,
            modalLayout.useWideLayout && styles.explanationColumnTablet,
          ]}
        >
          <AppText variant="sectionLabel" tone="soft">
            EXEMPLES
          </AppText>
          {stage.canonicalExamples.map((example, index) => (
            <View
              key={`${example.korean}-${index}`}
              style={styles.exampleCard}
            >
              <AppText
                variant={
                  example.format === "dialogue"
                    ? "koreanSecondary"
                    : "koreanPrimary"
                }
                script="korean"
              >
                {example.korean}
              </AppText>
              <AppText variant="bodySecondary" tone="muted">
                {example.french}
              </AppText>
              {example.note ? (
                <EditorialNote note={example.note} boxed />
              ) : null}
            </View>
          ))}
          {!isGeneralReview
            ? detailExamples.map((example, index) => (
                <View
                  key={`${example.korean}-detail-${index}`}
                  style={styles.exampleLine}
                >
                  <AppText variant="koreanSecondary" script="korean">
                    {example.korean}
                  </AppText>
                  <AppText variant="bodySecondary" tone="muted">
                    {example.french}
                  </AppText>
                  {example.note ? <EditorialNote note={example.note} /> : null}
                </View>
              ))
            : null}
        </View>
      </View>

      {receptiveConcepts.length > 0 || visibleAdvancedForms.length > 0 ? (
        <View style={styles.receptiveBox}>
          <AppText variant="sectionLabel" style={styles.pinkText}>
            À RECONNAÎTRE
          </AppText>
          {receptiveConcepts.map((concept) => (
            <View key={concept.id} style={styles.receptiveRow}>
              <AppText variant="bodyStrong">{concept.form}</AppText>
              <AppText variant="bodySecondary" tone="muted">
                {concept.shortFunction}
              </AppText>
            </View>
          ))}
          {visibleAdvancedForms.map((form) => (
            <View key={form.form} style={styles.receptiveRow}>
              <AppText variant="bodyStrong">{form.form}</AppText>
              <AppText variant="bodySecondary" tone="muted">
                {form.shortFunction}
              </AppText>
            </View>
          ))}
        </View>
      ) : null}

      {!isPremium && advancedForms.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={translate("Repères A2 Premium verrouillés. Ouvre l’offre Premium")}
          accessibilityHint={translate("Ouvre l’offre Premium")}
          onPress={onOpenPremium}
          style={({ pressed }) => [
            styles.advancedLockedCard,
            pressed && styles.pressed,
          ]}
        >
          <StatusBadge
            label="A2 · PREMIUM"
            tone="premium"
            appearance="soft"
            size="compact"
          />
          <View style={styles.advancedLockedCopy}>
            <AppText variant="bodyStrong">
              Repères avancés à reconnaître
            </AppText>
            <AppText variant="bodySecondary" tone="muted">
              Débloque les nuances A2 réceptives et leurs exemples.
            </AppText>
          </View>
          <AppText aria-hidden variant="symbol" style={styles.premiumText}>
            ⌁
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

function LessonOverview({
  hasDetailedGuide,
  onOpenExplanation,
  onStartExercises,
}: {
  hasDetailedGuide: boolean;
  onOpenExplanation: () => void;
  onStartExercises?: () => void;
}) {
  const translate = useVocabularyText();
  return (
    <View style={styles.practiceLaunchCard}>
      <LinearGradient
        colors={[GRAMMAR_ACCENT.surfaceStrong, "rgba(255,255,255,0.02)"]}
        style={ABSOLUTE_FILL}
      />
      <AppText variant="sectionLabel" style={styles.accentText}>
        AVANT DE COMMENCER
      </AppText>
      <AppText variant="sectionTitle">
        {hasDetailedGuide
          ? "Comprends la logique, puis entraîne-toi"
          : "Relis les repères de cette leçon"}
      </AppText>
      <AppText variant="bodySecondary" tone="muted">
        L’explication s’ouvre dans une mini-leçon dédiée. Tu pourras la
        consulter à nouveau pendant les exercices sans perdre ta progression.
      </AppText>
      {onStartExercises ? (
        <>
          <PrimaryButton
            label="COMMENCER LES EXERCICES"
            onPress={onStartExercises}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={translate("Revoir l’explication avant de commencer")}
            onPress={onOpenExplanation}
            style={({ pressed }) => [
              styles.reviewTheoryButton,
              pressed && styles.pressed,
            ]}
          >
            <AppText variant="bodyStrong" style={styles.accentText}>
              Revoir l’explication
            </AppText>
          </Pressable>
        </>
      ) : (
        <PrimaryButton label="OUVRIR L’EXPLICATION" onPress={onOpenExplanation} />
      )}
    </View>
  );
}

function PracticePanel({
  session,
  useWideOptions,
  onAnswer,
  onDraft,
  onContinue,
  onReviewExplanation,
}: {
  session: GrammarPracticeSession;
  useWideOptions: boolean;
  onAnswer: (answer: GrammarPracticeAnswer) => void;
  onDraft: (answer: GrammarPracticeAnswer) => void;
  onContinue: () => void;
  onReviewExplanation: () => void;
}) {
  const translate = useVocabularyText();
  const { i18n } = useTranslation("grammar");
  const japanese = (i18n.resolvedLanguage ?? i18n.language).startsWith("ja");
  const question = session.questions[session.questionIndex];
  const response = session.responses.find(
    (item) => item.questionId === question.id,
  );
  const draft = Array.isArray(session.draftAnswer) ? session.draftAnswer : [];
  const remainingTokens =
    question.kind === "order"
      ? getRemainingTokens(question.options, draft)
      : [];
  const isLast = session.questionIndex === session.questions.length - 1;

  return (
    <View style={styles.practiceStack}>
      <View style={styles.practiceMetaRow}>
        <AppText variant="sectionLabel" style={styles.accentText}>
          {`EXERCICE ${session.questionIndex + 1} / ${session.questions.length}`}
        </AppText>
        <View style={styles.practiceMetaActions}>
          <AppText variant="caption" tone="soft">
            {scoreLabel(session.score)}
          </AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={translate("Revoir l’explication sans quitter les exercices")}
            onPress={onReviewExplanation}
            style={({ pressed }) => [
              styles.reviewTheoryButton,
              pressed && styles.pressed,
            ]}
          >
            <AppText variant="caption" style={styles.accentText}>
              Revoir l’explication
            </AppText>
          </Pressable>
        </View>
      </View>
      <View style={styles.exerciseProgressTrack}>
        <LinearGradient colors={["#A58DDF", GV.action]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
          style={[
            styles.exerciseProgressFill,
            {
              width: `${((session.questionIndex + (response ? 1 : 0)) / session.questions.length) * 100}%`,
            },
          ]}
        />
      </View>

      <View
        style={[
          styles.questionCard,
          question.stageId === "sentence-structure" && styles.questionCardStageOne,
          question.stageId === "identify-with-copula" && styles.questionCardStageTwo,
          question.stageId === "polite-register" && styles.questionCardStageThree,
          question.stageId === "introduce-topic" && styles.questionCardStageFour,
          question.stageId === "demonstratives" && styles.questionCardStageFive,
          question.stageId === "nominal-questions" && styles.questionCardStageSix,
          question.stageId === "existence" && styles.questionCardStageSeven,
          question.stageId === "locate-thing" && styles.questionCardStageEight,
          question.stageId === "present-actions" && styles.questionCardStageNine,
          question.stageId === "object-actions" && styles.questionCardStageTen,
          question.stageId === "action-location" && styles.questionCardStageEleven,
          question.stageId === "destination-and-time" && styles.questionCardStageTwelve,
          question.stageId === "possession" && styles.questionCardStageThirteen,
          question.stageId === "information-questions" && styles.questionCardStageFourteen,
          GRAMMAR_STAGE_IDS.slice(14, 40).includes(question.stageId) && styles.questionCardStageFourteen,
        ]}
      >
        <LinearGradient colors={GV.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill} pointerEvents="none" />
        {question.exerciseGroup ? (
          <AppText variant="sectionLabel" style={styles.accentText}>
            {exerciseGroupLabel(question.exerciseGroup)}
          </AppText>
        ) : null}
        <AppText variant="sectionLabel" tone="soft">
          {exerciseKindLabel(question)}
        </AppText>
        <AppText variant="sectionTitle">
          {resolveGrammarPrompt(question, japanese ? "ja" : "fr")}
        </AppText>
        {question.display ? (
          <QuestionDisplay
            value={resolveGrammarDisplay(question, japanese ? "ja" : "fr")}
            vocabulary={japanese ? getJapaneseGrammarVocabulary(question) : question.vocabulary}
            compactFrench={
              question.stageId === "sentence-structure" ||
              question.stageId === "identify-with-copula" ||
              question.stageId === "polite-register" ||
              question.stageId === "introduce-topic" ||
              question.stageId === "demonstratives" ||
              question.stageId === "nominal-questions" ||
              question.stageId === "existence" ||
              question.stageId === "locate-thing" ||
              question.stageId === "present-actions" ||
              question.stageId === "object-actions" ||
              question.stageId === "action-location" ||
              question.stageId === "destination-and-time" ||
              question.stageId === "possession" ||
              question.stageId === "information-questions" ||
              question.stageId !== "a1-validation"
            }
          />
        ) : null}
      </View>

      {question.kind === "order" ? (
        <OrderAnswer
          draft={draft}
          remainingTokens={remainingTokens}
          answered={!!response}
          onDraft={onDraft}
          onValidate={() => onAnswer(draft)}
          expectedLength={
            Array.isArray(question.answer) ? question.answer.length : 0
          }
          stripTokenPunctuation={question.stageId === "sentence-structure"}
        />
      ) : (
        <View style={[styles.optionGrid, useWideOptions && styles.optionGridTablet]}>
          {question.options.map((option) => {
            const isSelected = response?.answer === option;
            const isCorrectOption = response && question.answer === option;
            return (
              <Pressable
                key={option}
                accessibilityRole="button"
                accessibilityState={{
                  disabled: !!response,
                  selected: isSelected,
                }}
                disabled={!!response}
                onPress={() => onAnswer(option)}
                style={({ pressed }) => [
                  styles.optionButton,
                  useWideOptions && styles.optionButtonTablet,
                  isSelected &&
                    (response.correct
                      ? styles.optionCorrect
                      : styles.optionWrong),
                  isCorrectOption && styles.optionCorrect,
                  pressed && styles.pressed,
                ]}
              >
                <AppText
                  variant={
                    option.match(/[가-힣]/u) ? "koreanSecondary" : "bodyStrong"
                  }
                  script={option.match(/[가-힣]/u) ? "korean" : "latin"}
                  align="center"
                >
                  {option}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      )}

      {response ? (
        <FeedbackCard
          question={question}
          response={response}
          onContinue={onContinue}
          isLast={isLast}
        />
      ) : null}
    </View>
  );
}

function OrderAnswer({
  draft,
  remainingTokens,
  answered,
  expectedLength,
  stripTokenPunctuation,
  onDraft,
  onValidate,
}: {
  draft: readonly string[];
  remainingTokens: readonly { token: string; index: number }[];
  answered: boolean;
  expectedLength: number;
  stripTokenPunctuation: boolean;
  onDraft: (answer: GrammarPracticeAnswer) => void;
  onValidate: () => void;
}) {
  const displayToken = (token: string) =>
    stripTokenPunctuation ? token.replace(/[.!?]+$/u, "") : token;

  return (
    <View style={styles.orderStack}>
      <View style={styles.orderAnswerZone}>
        {draft.length === 0 ? (
          <AppText variant="bodySecondary" tone="soft">
            Touche les éléments dans le bon ordre.
          </AppText>
        ) : (
          draft.map((token, index) => (
            <Pressable
              key={`${token}-draft-${index}`}
              disabled={answered}
              onPress={() =>
                onDraft(draft.filter((_, draftIndex) => draftIndex !== index))
              }
              style={styles.tokenSelected}
            >
              <AppText variant="koreanSecondary" script="korean">
                {displayToken(token)}
              </AppText>
            </Pressable>
          ))
        )}
      </View>
      <View style={styles.tokenBank}>
        {remainingTokens.map(({ token, index }) => (
          <Pressable
            key={`${token}-${index}`}
            disabled={answered}
            onPress={() => onDraft([...draft, token])}
            style={styles.tokenButton}
          >
            <AppText variant="koreanSecondary" script="korean">
              {displayToken(token)}
            </AppText>
          </Pressable>
        ))}
      </View>
      {!answered ? (
        <PrimaryButton
          label="VALIDER LA PHRASE"
          disabled={draft.length !== expectedLength}
          onPress={onValidate}
        />
      ) : null}
    </View>
  );
}

function FeedbackCard({
  question,
  response,
  onContinue,
  isLast,
}: {
  question: GrammarPracticeQuestion;
  response: GrammarPracticeSession["responses"][number];
  onContinue: () => void;
  isLast: boolean;
}) {
  const { i18n } = useTranslation("grammar");
  const translate = useVocabularyText();
  const japanese = (i18n.resolvedLanguage ?? i18n.language).startsWith("ja");
  const displayedFeedback = japanese
    ? getJapaneseGrammarFeedbackOrFallback(
        question,
        response.answer,
        response.correct,
        translate(question.explanation),
      )
    : response.correct
      ? getCorrectFeedbackLead(question)
      : getGrammarIncorrectFeedback(question, response.answer);

  return (
    <View
      style={[
        styles.feedbackCard,
        response.correct ? styles.feedbackCorrect : styles.feedbackWrong,
      ]}
    >
      <AppText
        variant="sectionLabel"
        style={response.correct ? styles.successText : styles.errorText}
      >
        {response.correct
          ? "BONNE RÉPONSE"
          : question.stageId === "sentence-structure" ||
              question.stageId === "identify-with-copula" ||
              question.stageId === "polite-register" ||
              question.stageId === "introduce-topic" ||
              question.stageId === "demonstratives" ||
              question.stageId === "nominal-questions" ||
              question.stageId === "existence" ||
              question.stageId === "locate-thing" ||
              question.stageId === "present-actions" ||
              question.stageId === "object-actions" ||
              question.stageId === "action-location" ||
              question.stageId === "destination-and-time" ||
              question.stageId === "possession" ||
              question.stageId === "information-questions" ||
              question.stageId !== "a1-validation"
            ? "TON CHOIX EXPLIQUÉ"
            : "TON CHOIX EXPLIQUÉ"}
      </AppText>
      <AppText variant="bodyStrong">{displayedFeedback}</AppText>
      {!response.correct ? (
        <View style={styles.correctAnswerBox}>
          <AppText variant="caption" tone="soft">
            {question.stageId === "sentence-structure" ||
            question.stageId === "identify-with-copula" ||
            question.stageId === "polite-register" ||
            question.stageId === "introduce-topic" ||
            question.stageId === "demonstratives" ||
            question.stageId === "nominal-questions" ||
            question.stageId === "existence" ||
            question.stageId === "locate-thing" ||
            question.stageId === "present-actions" ||
            question.stageId === "object-actions" ||
            question.stageId === "action-location" ||
            question.stageId === "destination-and-time" ||
            question.stageId === "possession" ||
            question.stageId === "information-questions" ||
            question.stageId !== "a1-validation"
              ? "POUR CET EXERCICE"
              : "RÉPONSE ATTENDUE"}
          </AppText>
          <AppText variant="bodyStrong">{answerLabel(question.answer)}</AppText>
        </View>
      ) : null}
      {response.correct && !japanese && (
        question.stageId === "a1-validation" ||
        GRAMMAR_STAGE_IDS.slice(0, 14).includes(question.stageId)
      ) ? (
        <AppText variant="bodySecondary" tone="muted">
          {question.explanation}
        </AppText>
      ) : null}
      {question.memo ? <EditorialNote note={question.memo} /> : null}
      <PrimaryButton
        label={isLast ? "VOIR MON BILAN" : "CONTINUER"}
        onPress={onContinue}
      />
    </View>
  );
}

function LessonResult({
  session,
  onRetry,
  onOpenStage,
}: {
  session: GrammarPracticeSession;
  onRetry: () => void;
  onOpenStage: (stageId: GrammarStageId) => void;
}) {
  const { i18n } = useTranslation("grammar");
  const translate = useVocabularyText();
  const japanese = (i18n.resolvedLanguage ?? i18n.language).startsWith("ja");
  const stage = GRAMMAR_STAGE_BY_ID[session.stageId];
  const stageIndex = GRAMMAR_STAGE_IDS.indexOf(session.stageId);
  const nextStageId = GRAMMAR_STAGE_IDS[stageIndex + 1];
  const ratio =
    session.questions.length > 0 ? session.score / session.questions.length : 0;
  const passed = ratio >= GRAMMAR_PRACTICE_PASS_RATIO;
  const wrongResponses = session.responses.filter(
    (response) => !response.correct,
  );
  const isGeneralReview = stage.mode === "review";
  const hasFamilyScores = isGeneralReview && session.questions.some((question) =>
    question.prompt.startsWith("BILAN A1 · "),
  );

  return (
    <View style={styles.resultStack}>
      <View
        style={[
          styles.resultCard,
          passed ? styles.resultPassed : styles.resultRetry,
        ]}
      >
        <AppText
          variant="sectionLabel"
          style={passed ? styles.successText : styles.pinkText}
        >
          {passed
            ? isGeneralReview
              ? "BILAN A1 VALIDÉ"
              : "ÉTAPE TERMINÉE"
            : isGeneralReview
              ? "RÉVISION À REPRENDRE"
              : "ÉTAPE À REPRENDRE"}
        </AppText>
        <AppText
          variant="numericValue"
          style={passed ? styles.successText : styles.pinkText}
        >
          {session.score}/{session.questions.length}
        </AppText>
        <AppText variant="sectionTitle">
          {`${scoreLabel(session.score)} sur ${session.questions.length}.`}
        </AppText>
        <AppText variant="bodySecondary" tone="muted">
          {passed
            ? isGeneralReview
              ? `Tu as validé un échantillon de ${session.questions.length} questions de grammaire A1. Une nouvelle tentative proposera d’autres notions : ce bilan ne remplace pas un test de compréhension orale.`
              : "Objectif atteint. Tu peux poursuivre ou refaire la leçon."
            : "Revois les corrections ci-dessous, puis essaie de nouveau."}
        </AppText>
        <View style={styles.resultMetrics}>
          <Metric value={`${Math.round(ratio * 100)}%`} label="PRÉCISION" />
          <Metric value={`${wrongResponses.length}`} label="POINTS À REVOIR" />
          <Metric value={`${session.attemptNumber}`} label="TENTATIVE" />
        </View>
      </View>

      {hasFamilyScores ? (
        <View style={styles.reviewBox}>
          <AppText variant="sectionLabel" tone="soft">
            RÉSULTATS PAR FAMILLE
          </AppText>
          {[
            "FONDATIONS",
            "CONSTRUIRE LA PHRASE",
            "QUANTITÉS ET ÉCHANGES",
            "CHOIX ET INTENTIONS",
            "TEMPS, LIENS ET NUANCES",
          ].map((family) => {
            const familyQuestions = session.questions.filter((question) =>
              question.prompt.startsWith(`BILAN A1 · ${family}\n`),
            );
            const correctCount = familyQuestions.filter((question) =>
              session.responses.some(
                (response) => response.questionId === question.id && response.correct,
              ),
            ).length;
            return (
              <View key={family} style={styles.reviewRow}>
                <AppText variant="bodyStrong">
                  {translate(family)} · {correctCount}/{familyQuestions.length}
                </AppText>
              </View>
            );
          })}
          <AppText variant="bodySecondary" tone="muted">
            Chaque tentative évalue cinq familles de compétences. Les variantes
            changent pour approfondir les notions non encore rencontrées.
          </AppText>
        </View>
      ) : null}

      {isGeneralReview && !hasFamilyScores ? (
        <AppText variant="bodySecondary" tone="muted">
          Cette session date de l’ancienne révision A1. Refais le bilan pour
          retrouver les 25 questions et les résultats par famille.
        </AppText>
      ) : null}

      {wrongResponses.length > 0 ? (
        <View style={styles.reviewBox}>
          <AppText variant="sectionLabel" tone="soft">
            TES POINTS À REVOIR
          </AppText>
          {wrongResponses.map((response) => {
            const question = session.questions.find(
              (item) => item.id === response.questionId,
            );
            if (!question) return null;
            return (
              <View key={response.questionId} style={styles.reviewRow}>
                <AppText variant="bodyStrong">
                  {answerLabel(question.answer)}
                </AppText>
                <AppText variant="bodySecondary" tone="muted">
                  {japanese
                    ? getJapaneseGrammarFeedbackOrFallback(
                        question,
                        response.answer,
                        false,
                        translate(question.explanation),
                      )
                    : getGrammarIncorrectFeedback(question, response.answer)}
                </AppText>
              </View>
            );
          })}
        </View>
      ) : null}

      <View style={styles.resultActions}>
        <PrimaryButton
          label={isGeneralReview ? "REFAIRE UN BILAN VARIÉ" : passed ? "REFAIRE LA LEÇON" : "RÉESSAYER"}
          onPress={onRetry}
        />
        {passed && nextStageId ? (
          <SecondaryButton
            label="ÉTAPE SUIVANTE"
            onPress={() => onOpenStage(nextStageId)}
          />
        ) : null}
        <Pressable
          onPress={() => returnTo("/(tabs)/grammar")}
          style={styles.textButton}
        >
          <AppText variant="button" tone="muted">
            RETOUR AU PARCOURS
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

function LockedLesson({ stageId }: { stageId: GrammarStageId }) {
  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  return (
    <View style={styles.lockedCard}>
      <AppText variant="sectionLabel" tone="soft">
        ÉTAPE VERROUILLÉE
      </AppText>
      <AppText variant="sectionTitle">
        Cette étape n’est pas encore accessible.
      </AppText>
      <AppText variant="bodySecondary" tone="muted">
        {`Termine d’abord les étapes requises pour ouvrir « ${stage.title} ».`}
      </AppText>
      <PrimaryButton
        label="VOIR LE PARCOURS"
        onPress={() => returnTo("/(tabs)/grammar")}
      />
    </View>
  );
}

function PremiumLockedLesson({ stageId }: { stageId: GrammarStageId }) {
  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  return (
    <View
      style={[styles.lockedCard, styles.premiumLockedCard]}
    >
      <EntitlementBadge requiresPremium hasPremiumAccess={false} />
      <AppText variant="sectionTitle">{stage.title}</AppText>
      <AppText variant="bodySecondary" tone="muted">
        {`Cette leçon ${stage.status === "a1" ? "A1" : "avancée"} et ses exercices approfondis sont inclus dans K-App Premium.`}
      </AppText>
      <PrimaryButton
        label="DÉCOUVRIR PREMIUM"
        onPress={() => router.replace(premiumRoute(`/grammar/${stage.id}`))}
        premium
      />
    </View>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.metric}>
      <AppText variant="sectionTitle" align="center">
        {value}
      </AppText>
      <AppText variant="caption" tone="soft" align="center">
        {label}
      </AppText>
    </View>
  );
}

function PrimaryButton({
  label,
  onPress,
  disabled = false,
  premium = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  premium?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        premium && styles.primaryButtonPremium,
        disabled && styles.buttonDisabled,
        pressed && styles.pressed,
      ]}
    >
      <AppText
        variant="button"
        style={[
          styles.primaryButtonText,
          premium && styles.primaryButtonPremiumText,
        ]}
      >
        {label}
      </AppText>
    </Pressable>
  );
}

function SecondaryButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.secondaryButton,
        pressed && styles.pressed,
      ]}
    >
      <AppText variant="button" style={styles.accentText}>
        {label}
      </AppText>
    </Pressable>
  );
}

function exerciseKindLabel(question: GrammarPracticeQuestion) {
  switch (question.kind) {
    case "order":
      return "CONSTRUCTION";
    case "matching":
      return "COMPRÉHENSION";
    case "transformation":
      return "FORME";
    case "scene":
      return "MISE EN SITUATION";
    default:
      return "CHOIX GUIDÉ";
  }
}

function exerciseGroupLabel(
  group: NonNullable<GrammarPracticeQuestion["exerciseGroup"]>,
) {
  return group === "capacity"
    ? "CAPACITÉ PERSONNELLE"
    : "FAISABILITÉ DANS CETTE SITUATION";
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: GV.bg, overflow: "hidden" },
  safeArea: { flex: 1 },
  background: { flex: 1 },
  artworkFrame: { position: "absolute", top: 0, alignSelf: "center", overflow: "hidden" },
  white: { color: GV.text },
  muted: { color: GV.muted },
  scroll: { flexGrow: 1 },
  backgroundContent: {
    flexGrow: 1,
    width: "100%",
    paddingTop: 12,
    paddingBottom: 32,
  },
  frame: { width: "100%", alignSelf: "center" },
  centeredState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 18,
  },
  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 24,
  },
  brandGroup: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  backButton: { width: 44, height: 44, borderRadius: 16, borderWidth: 1, borderColor: "rgba(226,232,248,0.19)", backgroundColor: "rgba(118,116,161,0.20)", alignItems: "center", justifyContent: "center" },
  brandIcon: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: "rgba(198,146,238,0.45)", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  lessonHeader: { gap: 7, marginBottom: 26 },
  lessonMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 8,
  },
  accentText: { color: GV.lilac },
  premiumText: { color: COLORS.premiumGold },
  successText: { color: SUCCESS },
  errorText: { color: ERROR },
  pinkText: { color: "#F9A8D4" },
  headerProgressTrack: {
    height: 3,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 999,
    marginTop: 8,
    overflow: "hidden",
  },
  headerProgressFill: {
    height: "100%",
    backgroundColor: GV.pink,
    borderRadius: 999,
  },
  contentStack: { gap: 22 },
  explanationGrid: { gap: 22 },
  explanationGridTablet: { flexDirection: "row", alignItems: "flex-start" },
  explanationColumn: { gap: 10 },
  explanationColumnTablet: { flex: 1 },
  ruleCard: {
    backgroundColor: GV.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: GRAMMAR_ACCENT.featuredShadow,
    padding: 18,
    gap: 7,
    overflow: "hidden",
  },
  ruleParts: { gap: 10 },
  rulePart: { gap: 3, paddingTop: 2 },
  exampleCard: {
    backgroundColor: GV.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: GV.border,
    padding: 18,
    gap: 7,
    overflow: "hidden",
  },
  exampleLine: {
    borderLeftWidth: 2,
    borderLeftColor: GRAMMAR_ACCENT.iconBorder,
    paddingLeft: 14,
    gap: 3,
  },
  editorialNote: { marginTop: 4, gap: 2 },
  memoBox: {
    marginTop: 4,
    borderRadius: 10,
    padding: 10,
    backgroundColor: GRAMMAR_ACCENT.surface,
  },
  receptiveBox: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(244,114,182,0.2)",
    backgroundColor: "rgba(244,114,182,0.06)",
    padding: 18,
    gap: 12,
  },
  receptiveRow: { gap: 2 },
  advancedLockedCard: {
    minHeight: 84,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.premiumBorder,
    backgroundColor: COLORS.premiumSurface,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  advancedLockedCopy: { flex: 1, minWidth: 0, gap: 3 },
  practiceLaunchCard: {
    backgroundColor: GV.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: GRAMMAR_ACCENT.cardBorder,
    padding: 20,
    gap: 10,
    overflow: "hidden",
  },
  practiceStack: { gap: 16 },
  practiceMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
  },
  practiceMetaActions: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    justifyContent: "flex-end",
    gap: 8,
  },
  reviewTheoryButton: {
    minHeight: 36,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: GRAMMAR_ACCENT.iconBorder,
    backgroundColor: GRAMMAR_ACCENT.iconSurface,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  exerciseProgressTrack: {
    height: 5,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.09)",
    overflow: "hidden",
  },
  exerciseProgressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: GRAMMAR_ACCENT.base,
  },
  questionCardStageOne: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageTwo: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageThree: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageFour: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageFive: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageSix: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageSeven: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageEight: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageNine: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageTen: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageEleven: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageTwelve: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageThirteen: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCardStageFourteen: {
    minHeight: 156,
    padding: 16,
    gap: 10,
  },
  questionCard: {
    minHeight: 190,
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: GV.border,
    backgroundColor: GV.surface,
    padding: 20,
    justifyContent: "center",
    gap: 12,
    overflow: "hidden",
  },

  optionGrid: { gap: 10 },
  optionGridTablet: { flexDirection: "row", flexWrap: "wrap" },
  optionButton: {
    minHeight: 62,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: GV.cyanBorder,
    backgroundColor: GV.surface,
    alignItems: "center",
    justifyContent: "center",
    padding: 14,
  },
  optionButtonTablet: { width: "49%", flexGrow: 1 },
  optionCorrect: {
    borderColor: "rgba(134,239,172,0.7)",
    backgroundColor: "#203D3A",
  },
  optionWrong: {
    borderColor: "rgba(253,164,175,0.7)",
    backgroundColor: "#412B3E",
  },
  orderStack: { gap: 12 },
  orderAnswerZone: {
    minHeight: 92,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: GRAMMAR_ACCENT.featuredShadow,
    backgroundColor: GRAMMAR_ACCENT.decorative,
    padding: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  },
  tokenBank: { minHeight: 54, flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tokenButton: {
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    backgroundColor: "rgba(255,255,255,0.06)",
    paddingVertical: 9,
    paddingHorizontal: 13,
  },
  tokenSelected: {
    borderRadius: 13,
    borderWidth: 1,
    borderColor: GRAMMAR_ACCENT.featuredBorder,
    backgroundColor: GRAMMAR_ACCENT.surface,
    paddingVertical: 9,
    paddingHorizontal: 13,
  },
  feedbackCard: {
    backgroundColor: GV.surface,
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 10,
    overflow: "hidden",
  },
  feedbackCorrect: { borderColor: "rgba(134,239,172,0.36)" },
  feedbackWrong: { borderColor: "rgba(253,164,175,0.36)" },
  correctAnswerBox: {
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.055)",
    padding: 12,
    gap: 3,
  },
  resultStack: { gap: 18 },
  resultCard: {
    backgroundColor: GV.surface,
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 24,
    gap: 10,
    overflow: "hidden",
  },
  resultPassed: { borderColor: "rgba(134,239,172,0.38)" },
  resultRetry: { borderColor: "rgba(244,114,182,0.34)" },
  resultMetrics: { flexDirection: "row", gap: 8, marginTop: 8 },
  metric: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.045)",
    padding: 12,
    gap: 2,
  },
  reviewBox: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(255,255,255,0.035)",
    padding: 18,
    gap: 14,
  },
  reviewRow: {
    gap: 3,
    borderLeftWidth: 2,
    borderLeftColor: "rgba(253,164,175,0.42)",
    paddingLeft: 12,
  },
  resultActions: { gap: 10 },
  lockedCard: {
    backgroundColor: GV.surface,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: GV.border,
    padding: 22,
    gap: 12,
    overflow: "hidden",
  },
  premiumLockedCard: {
    borderColor: COLORS.premiumBorder,
    backgroundColor: COLORS.premiumSurface,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: 22,
    backgroundColor: GV.action,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    marginTop: 6,
  },
  primaryButtonText: { color: GV.bg },
  primaryButtonPremium: { backgroundColor: COLORS.premiumGold },
  primaryButtonPremiumText: { color: COLORS.premiumInk },
  secondaryButton: {
    minHeight: 52,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: GRAMMAR_ACCENT.featuredBorder,
    backgroundColor: GV.surface,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  textButton: { alignItems: "center", justifyContent: "center", padding: 14 },
  buttonDisabled: { opacity: 0.35 },
  pressed: { opacity: 0.86, transform: [{ scale: 0.995 }] },
});
