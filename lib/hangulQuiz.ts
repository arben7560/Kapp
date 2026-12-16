import type { HangulQuestion, HangulQuizSession } from "../data/hangul/types";
import { shuffleArray, type RandomSource } from "./choiceOrder.ts";

// Audio choices are identified by their visible position, never by the original
// choice value or its translated label (which would expose the correct answer).
export function getHangulAudioChoiceLabel(index: number): string {
  return String.fromCharCode(65 + index);
}

const correctAnswerIndex = (question: HangulQuestion) =>
  question.options.findIndex((option) => option.value === question.answer);

const relabelAudioChoicesByPosition = (
  question: HangulQuestion,
): HangulQuestion => {
  if (
    question.type !== "character-to-sound" ||
    !question.options.every((option) => /^Son \d+$/u.test(option.label))
  ) {
    return question;
  }

  return {
    ...question,
    options: question.options.map((option, index) => ({
      ...option,
      label: `Son ${index + 1}`,
    })),
  };
};

const moveCorrectAnswerAwayFrom = (
  question: HangulQuestion,
  avoidedIndex: number,
  random: RandomSource,
): HangulQuestion => {
  const currentIndex = correctAnswerIndex(question);
  if (
    question.options.length < 2 ||
    currentIndex < 0 ||
    currentIndex !== avoidedIndex
  ) {
    return question;
  }

  const availableIndexes = question.options
    .map((_, index) => index)
    .filter((index) => index !== avoidedIndex);
  const targetIndex =
    availableIndexes[Math.floor(random() * availableIndexes.length)];
  const options = [...question.options];
  [options[currentIndex], options[targetIndex]] = [
    options[targetIndex],
    options[currentIndex],
  ];

  return { ...question, options };
};

export function shuffleHangulQuestions(
  questions: readonly HangulQuestion[],
  {
    random = Math.random,
    shuffleQuestions = false,
  }: {
    random?: RandomSource;
    shuffleQuestions?: boolean;
  } = {},
): HangulQuestion[] {
  let previousCorrectIndex = -1;
  let repeatedPositionCount = 0;
  const orderedQuestions = shuffleQuestions
    ? shuffleArray(questions, random)
    : [...questions];

  return orderedQuestions.map((question) => {
    let shuffledQuestion = {
      ...question,
      options: shuffleArray(question.options, random),
    };
    let nextCorrectIndex = correctAnswerIndex(shuffledQuestion);

    if (
      nextCorrectIndex >= 0 &&
      nextCorrectIndex === previousCorrectIndex &&
      repeatedPositionCount >= 2
    ) {
      shuffledQuestion = moveCorrectAnswerAwayFrom(
        shuffledQuestion,
        previousCorrectIndex,
        random,
      );
      nextCorrectIndex = correctAnswerIndex(shuffledQuestion);
    }

    if (nextCorrectIndex === previousCorrectIndex) {
      repeatedPositionCount += 1;
    } else {
      previousCorrectIndex = nextCorrectIndex;
      repeatedPositionCount = 1;
    }

    return relabelAudioChoicesByPosition(shuffledQuestion);
  });
}

type LegacyHangulQuizSession = HangulQuizSession & {
  retrySourceIds?: Record<string, true>;
};

export type HangulQuizAdvance =
  | { status: "next-question"; session: HangulQuizSession }
  | { status: "next-round"; session: HangulQuizSession }
  | { status: "complete"; session: HangulQuizSession };

const countCorrectQuestions = (correctQuestionIds: Record<string, true>) =>
  Object.keys(correctQuestionIds).length;

export function createHangulQuizSession(
  sceneId: string,
  questions: HangulQuestion[],
): HangulQuizSession {
  const originalQuestionIds = questions.map((question) => question.id);

  return {
    sceneId,
    questions,
    questionIndex: 0,
    answered: null,
    score: 0,
    firstPassScore: 0,
    correctQuestionIds: {},
    roundIncorrectQuestionIds: [],
    round: 1,
    originalQuestionIds,
    originalQuestionCount: originalQuestionIds.length,
  };
}

export function answerHangulQuizQuestion(
  session: HangulQuizSession,
  value: string,
): HangulQuizSession {
  const currentQuestion = session.questions[session.questionIndex];
  if (!currentQuestion || session.answered !== null) return session;

  const isCorrect = value === currentQuestion.answer;
  const correctQuestionIds = isCorrect
    ? { ...session.correctQuestionIds, [currentQuestion.id]: true as const }
    : session.correctQuestionIds;
  const roundIncorrectQuestionIds =
    !isCorrect &&
    !session.roundIncorrectQuestionIds.includes(currentQuestion.id)
      ? [...session.roundIncorrectQuestionIds, currentQuestion.id]
      : session.roundIncorrectQuestionIds;

  return {
    ...session,
    answered: value,
    score: countCorrectQuestions(correctQuestionIds),
    firstPassScore:
      session.firstPassScore === null
        ? null
        : session.round === 1
          ? countCorrectQuestions(correctQuestionIds)
          : session.firstPassScore ?? null,
    correctQuestionIds,
    roundIncorrectQuestionIds,
  };
}

export function advanceHangulQuiz(
  session: HangulQuizSession,
  random: RandomSource = Math.random,
): HangulQuizAdvance {
  if (session.answered === null) {
    return { status: "next-question", session };
  }

  const nextQuestionIndex = session.questionIndex + 1;
  if (nextQuestionIndex < session.questions.length) {
    return {
      status: "next-question",
      session: {
        ...session,
        questionIndex: nextQuestionIndex,
        answered: null,
      },
    };
  }

  if (session.roundIncorrectQuestionIds.length > 0) {
    const incorrectIds = new Set(session.roundIncorrectQuestionIds);
    const retryQuestions = session.questions
      .filter((question) => incorrectIds.has(question.id))
      .map((question) => {
        const previousCorrectIndex = correctAnswerIndex(question);
        const shuffledQuestion = {
          ...question,
          options: shuffleArray(question.options, random),
        };
        return relabelAudioChoicesByPosition(
          moveCorrectAnswerAwayFrom(
            shuffledQuestion,
            previousCorrectIndex,
            random,
          ),
        );
      });

    return {
      status: "next-round",
      session: {
        ...session,
        questions: retryQuestions,
        questionIndex: 0,
        answered: null,
        roundIncorrectQuestionIds: [],
        round: session.round + 1,
      },
    };
  }

  return { status: "complete", session };
}

export function restoreHangulQuizSession(
  session: HangulQuizSession,
  questionBank: HangulQuestion[],
): HangulQuizSession {
  if (
    session.correctQuestionIds &&
    Array.isArray(session.roundIncorrectQuestionIds) &&
    typeof session.round === "number"
  ) {
    const questionBankById = new Map(
      questionBank.map((question) => [question.id, question] as const),
    );

    const hasChangedQuestion = session.questions.some((saved) => {
      const current = questionBankById.get(saved.id);
      if (!current) return true;
      return saved.answer !== current.answer ||
        saved.type !== current.type ||
        saved.prompt !== current.prompt ||
        saved.display !== current.display ||
        saved.audio !== current.audio ||
        saved.options.length !== current.options.length ||
        saved.options.some((option) => !current.options.some(
          (entry) => entry.value === option.value && entry.audio === option.audio,
        ));
    });
    if (hasChangedQuestion) {
      return createHangulQuizSession(
        session.sceneId,
        shuffleHangulQuestions(questionBank, { shuffleQuestions: true }),
      );
    }

    const restoredQuestions = session.questions
      .map((question) => restoreQuestionFromBank(question, questionBankById))
      .filter((question): question is HangulQuestion => question !== null);

    return {
      ...session,
      questions: restoredQuestions,
      questionIndex: Math.min(
        session.questionIndex,
        Math.max(restoredQuestions.length - 1, 0),
      ),
      score: countCorrectQuestions(session.correctQuestionIds),
      firstPassScore: session.firstPassScore !== undefined
        ? session.firstPassScore
        : session.round === 1
          ? countCorrectQuestions(session.correctQuestionIds)
          : session.round === 2
            ? Math.max(0, session.originalQuestionCount - session.questions.length)
            : null,
      correctQuestionIds: { ...session.correctQuestionIds },
      roundIncorrectQuestionIds: [...session.roundIncorrectQuestionIds],
    };
  }

  const legacySession = session as LegacyHangulQuizSession;
  const retrySourceIds = legacySession.retrySourceIds ?? {};
  const correctQuestionIds: Record<string, true> = {};
  const processedQuestions = legacySession.questions.slice(
    0,
    legacySession.questionIndex,
  );

  processedQuestions.forEach((question) => {
    if (
      legacySession.originalQuestionIds.includes(question.id) &&
      !retrySourceIds[question.id]
    ) {
      correctQuestionIds[question.id] = true;
    }
  });

  const currentQuestion = legacySession.questions[legacySession.questionIndex];
  if (
    currentQuestion &&
    legacySession.answered === currentQuestion.answer &&
    legacySession.originalQuestionIds.includes(currentQuestion.id)
  ) {
    correctQuestionIds[currentQuestion.id] = true;
  }

  const pendingQuestions = questionBank.filter(
    (question) => !correctQuestionIds[question.id],
  );

  return {
    sceneId: legacySession.sceneId,
    questions: pendingQuestions,
    questionIndex: 0,
    answered: null,
    score: countCorrectQuestions(correctQuestionIds),
    firstPassScore: null,
    correctQuestionIds,
    roundIncorrectQuestionIds: [],
    round: Object.keys(retrySourceIds).length > 0 ? 2 : 1,
    originalQuestionIds: [...legacySession.originalQuestionIds],
    originalQuestionCount: legacySession.originalQuestionCount,
  };
}

const restoreQuestionFromBank = (
  savedQuestion: HangulQuestion,
  questionBankById: ReadonlyMap<string, HangulQuestion>,
): HangulQuestion | null => {
  const canonicalQuestion = questionBankById.get(savedQuestion.id);
  if (!canonicalQuestion) return null;

  const canonicalOptionsByValue = new Map(
    canonicalQuestion.options.map((option) => [option.value, option] as const),
  );

  const restoredOptions = savedQuestion.options
    .map((option) => canonicalOptionsByValue.get(option.value))
    .filter(
      (option): option is HangulQuestion["options"][number] =>
        option !== undefined,
    );

  return relabelAudioChoicesByPosition({
    ...canonicalQuestion,
    options:
      restoredOptions.length === canonicalQuestion.options.length
        ? restoredOptions
        : canonicalQuestion.options,
  });
};
