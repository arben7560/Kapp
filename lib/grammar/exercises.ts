import {
  GRAMMAR_CONCEPTS,
  GRAMMAR_STAGE_BY_ID,
} from "../../data/grammar/index.ts";
import type {
  GrammarConcept,
  GrammarConceptId,
  GrammarExample,
  GrammarPracticeAnswer,
  GrammarPracticeDrill,
  GrammarPracticeQuestion,
  GrammarPracticeSession,
  GrammarStageId,
} from "../../data/grammar/types";
import { GRAMMAR_VOCABULARY_HINTS_10_TO_19 } from "../../data/grammar/vocabularyHints10to19.ts";
import { shuffleArray, type RandomSource } from "../choiceOrder.ts";
import { toIsoTimestamp, type TimestampInput } from "./progress.ts";

function hash(value: string): number {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) {
    result = (result * 31 + value.charCodeAt(index)) >>> 0;
  }
  return result;
}

function unique(values: readonly string[]): string[] {
  return [...new Set(values.filter((value) => value.trim().length > 0))];
}

function rotate<T>(values: readonly T[], amount: number): T[] {
  if (values.length === 0) return [];
  const offset = amount % values.length;
  return [...values.slice(offset), ...values.slice(0, offset)];
}

function buildOptions(
  answer: string,
  candidates: readonly string[],
  seed: string,
  random: RandomSource,
): string[] {
  const distractors = rotate(
    unique(candidates).filter((candidate) => candidate !== answer),
    hash(seed),
  ).slice(0, 3);
  return shuffleArray(unique([answer, ...distractors]), random);
}

/** Une banque de mots doit toujours demander une manipulation, même si le tirage aléatoire tombe sur l’ordre correct. */
function shuffleDrillOrderTokens(
  answer: readonly string[],
  random: RandomSource,
): string[] {
  const shuffled = shuffleArray(answer, random);
  if (
    shuffled.length > 1 &&
    shuffled.every((token, index) => token === answer[index])
  ) {
    return rotate(shuffled, 1);
  }
  return shuffled;
}

function getConcepts(stageId: GrammarStageId): GrammarConcept[] {
  return GRAMMAR_STAGE_BY_ID[stageId].conceptIds.map((conceptId) => {
    const concept = GRAMMAR_CONCEPTS.find((item) => item.id === conceptId);
    if (!concept) {
      throw new RangeError(`Unknown grammar concept: ${conceptId}`);
    }
    return concept;
  });
}

function getExample(concepts: readonly GrammarConcept[], index: number) {
  const examples = concepts.flatMap((concept) =>
    concept.examples.map((example) => ({ concept, example })),
  );
  return examples[index % examples.length];
}

function isSimpleSentence(example: GrammarExample): boolean {
  if (example.format === "dialogue" || /[\r\n]/u.test(example.korean))
    return false;
  return (example.korean.match(/[.!?]/gu) ?? []).length <= 1;
}

function getOrderSource(
  concepts: readonly GrammarConcept[],
  attemptNumber: number,
) {
  const candidates = concepts.flatMap((concept) =>
    concept.examples
      .filter(
        (example) =>
          isSimpleSentence(example) &&
          example.korean.split(/\s+/u).filter(Boolean).length > 1,
      )
      .map((example) => ({ concept, example })),
  );
  if (candidates.length === 0) return undefined;
  return candidates[(attemptNumber - 1) % candidates.length];
}

function formatPromptBlock(
  context: string | undefined,
  label: string,
  phrase: string,
) {
  return `${context ? `${context}\n\n` : ""}${label}\n« ${phrase} »`;
}

function formatScenario(scenario: string, label: string, phrase: string) {
  return formatPromptBlock(`CONTEXTE\n${scenario}`, label, phrase);
}

function formatExample(example: GrammarExample, label: string, phrase: string) {
  return formatPromptBlock(example.note, label, phrase);
}

function getConcept(conceptId: GrammarConceptId): GrammarConcept {
  const concept = GRAMMAR_CONCEPTS.find(({ id }) => id === conceptId);
  if (!concept) throw new RangeError(`Unknown grammar concept: ${conceptId}`);
  return concept;
}

function resolveDrillVocabulary(conceptId: GrammarConceptId, drill: GrammarPracticeDrill) {
  // Un même exercice peut employer 한국 ou 한국어 selon la notion, y compris au bilan A1.
  return GRAMMAR_VOCABULARY_HINTS_10_TO_19[`${conceptId}:${drill.id}`] ??
    GRAMMAR_VOCABULARY_HINTS_10_TO_19[drill.id] ?? drill.vocabulary;
}

function buildDrillQuestion(
  stageId: GrammarStageId,
  attemptNumber: number,
  concept: GrammarConcept,
  drill: GrammarPracticeDrill,
  index: number,
  phase: "manipulation" | "review",
  random: RandomSource,
): GrammarPracticeQuestion {
  const seed = `${stageId}:${attemptNumber}:drill-${concept.id}-${drill.id}`;
  const vocabulary = resolveDrillVocabulary(concept.id, drill);
  const options =
    drill.kind === "order"
      ? shuffleDrillOrderTokens(drill.answer, random)
      : buildOptions(drill.answer, drill.distractors, seed, random);
  return {
    id: `${seed}-${index + 1}`,
    stageId,
    conceptIds: [concept.id],
    phase,
    kind: drill.kind,
    criterion:
      drill.kind === "scene" ? "P" : drill.kind === "choice" ? "R" : "M",
    prompt: stageId === "sentence-structure" ||
      stageId === "identify-with-copula" ||
      stageId === "polite-register" ||
      stageId === "introduce-topic" ||
      stageId === "demonstratives" ||
      stageId === "nominal-questions" ||
      stageId === "existence" ||
      stageId === "locate-thing" ||
      stageId === "present-actions" ||
      stageId === "object-actions" ||
      stageId === "action-location" ||
      stageId === "destination-and-time" ||
      stageId === "possession" ||
      stageId === "information-questions"
      ? drill.prompt
      : drill.prompt,
    display: drill.context
      ? formatScenario(
          drill.context,
          stageId === "polite-register" && drill.kind === "scene"
            ? "PHRASE À EXPRIMER"
            : stageId === "add-item" && drill.kind === "scene"
              ? "PHRASE À EXPRIMER"
              : stageId === "demonstratives" && drill.kind === "scene"
              ? "QUESTION À COMPLÉTER"
              : stageId === "existence" && drill.kind === "scene"
                ? drill.stimulus.trim().endsWith("?")
                  ? "QUESTION À COMPLÉTER"
                  : "PHRASE À COMPLÉTER"
                : drill.displayLabel,
          drill.stimulus,
        )
      : formatPromptBlock(undefined, drill.displayLabel, drill.stimulus),
    options,
    answer: drill.answer,
    explanation: drill.explanation,
    skill: drill.skill,
    ...(drill.ruleAspect ? { ruleAspect: drill.ruleAspect } : {}),
    ...(drill.contrastFamily ? { contrastFamily: drill.contrastFamily } : {}),
    ...(drill.exerciseGroup ? { exerciseGroup: drill.exerciseGroup } : {}),
    ...(vocabulary ? { vocabulary } : {}),
  };
}

function getInterleavedDrills(
  concepts: readonly GrammarConcept[],
  attemptNumber: number,
) {
  if (concepts.some(({ practice }) => practice.drills.length < 5)) return [];

  const pools = concepts.map((concept) => ({
    concept,
    drills: rotate(concept.practice.drills, Math.max(0, attemptNumber - 1)),
  }));
  const result: { concept: GrammarConcept; drill: GrammarPracticeDrill }[] = [];
  const maximum = Math.max(...pools.map(({ drills }) => drills.length));

  for (let drillIndex = 0; drillIndex < maximum; drillIndex += 1) {
    for (const pool of pools) {
      const drill = pool.drills[drillIndex];
      if (drill) result.push({ concept: pool.concept, drill });
    }
  }
  return result;
}

/**
 * Évaluation transversale propre à l'étape 41.
 * Chaque tentative balaie les 25 compétences ci-dessous ; les binômes
 * alternent à chaque essai pour réviser les 40 leçons sur plusieurs passages.
 * Les autres étapes continuent d'utiliser leurs propres exercices, sans changement.
 */
const A1_REVIEW_BLUEPRINT: readonly {
  family: string;
  conceptIds: readonly GrammarConceptId[];
}[] = [
  { family: "Fondations", conceptIds: ["sentence-order"] },
  { family: "Fondations", conceptIds: ["copula-ieyo-yeyo", "copula-negation-anieyo"] },
  { family: "Fondations", conceptIds: ["present-a-eoyo", "polite-style-yo"] },
  { family: "Fondations", conceptIds: ["question-mwo-nugu-myeot", "interrogatives-basic"] },
  { family: "Fondations", conceptIds: ["demonstratives-i-geu-jeo", "possession-ui-je-nae"] },
  { family: "Construire la phrase", conceptIds: ["topic-eun-neun", "subject-i-ga"] },
  { family: "Construire la phrase", conceptIds: ["object-eul-reul"] },
  { family: "Construire la phrase", conceptIds: ["location-e", "action-location-eseo"] },
  { family: "Construire la phrase", conceptIds: ["destination-time-e", "direction-means-ro-euro"] },
  { family: "Construire la phrase", conceptIds: ["existence-isseoyo-eopseoyo"] },
  { family: "Quantités et échanges", conceptIds: ["native-numbers", "classifiers-basic"] },
  { family: "Quantités et échanges", conceptIds: ["sino-korean-numbers", "range-buteo-kkaji"] },
  { family: "Quantités et échanges", conceptIds: ["noun-link-hago-irang", "alternative-ina-animyeon"] },
  { family: "Quantités et échanges", conceptIds: ["request-n-juseyo"] },
  { family: "Quantités et échanges", conceptIds: ["request-v-a-eo-juseyo", "polite-instruction-euseyo"] },
  { family: "Choix et intentions", conceptIds: ["desire-go-sipeoyo", "ability-eul-su-isseoyo"] },
  { family: "Choix et intentions", conceptIds: ["permission-a-eodo-dwaeyo", "obligation-a-eoya-haeyo"] },
  { family: "Choix et intentions", conceptIds: ["negation-an", "inability-mot"] },
  { family: "Choix et intentions", conceptIds: ["additive-do", "restrictive-man"] },
  { family: "Choix et intentions", conceptIds: ["past-ass-eosseoyo", "future-eul-geoyeyo"] },
  { family: "Temps, liens et nuances", conceptIds: ["intention-eulgeyo", "suggestion-eulkkayo"] },
  { family: "Temps, liens et nuances", conceptIds: ["sequence-go", "reason-a-eoseo"] },
  { family: "Temps, liens et nuances", conceptIds: ["contrast-jiman", "condition-eumyeon"] },
  { family: "Temps, liens et nuances", conceptIds: ["honorific-si"] },
  { family: "Temps, liens et nuances", conceptIds: ["comparison-boda-deo-jeil"] },
] as const;

/** Quatre phrases intégrées supplémentaires, réservées au bilan A1. */
const A1_COMPOSED_REVIEW_DRILLS: Readonly<Record<number, readonly GrammarPracticeDrill[]>> = {
  8: [
    {
      id: "review-destination-order",
      kind: "order",
      skill: "particles",
      prompt: "Reconstruis la phrase entière : moment, destination, puis verbe.",
      stimulus: "Demain, je vais à la gare de Séoul.",
      context: "Tu indiques ton programme de demain et la destination du trajet.",
      displayLabel: "PHRASE À FORMER",
      answer: ["내일", "서울역에", "가요."],
      explanation: "내일 indique demain, 서울역에 la destination et 가요 le verbe final : 내일 서울역에 가요.",
    },
    {
      id: "review-transport-order",
      kind: "order",
      skill: "particles",
      prompt: "Reconstruis la phrase entière en indiquant le moyen et la destination.",
      stimulus: "Je vais à la gare de Séoul en métro.",
      context: "Tu précises comment tu rejoins la gare de Séoul.",
      displayLabel: "PHRASE À FORMER",
      answer: ["지하철로", "서울역에", "가요."],
      explanation: "지하철로 indique le moyen et 서울역에 la destination : 지하철로 서울역에 가요.",
    },
  ],
  13: [
    {
      id: "review-water-order",
      kind: "order",
      skill: "modality",
      prompt: "Construis une demande polie en précisant la quantité.",
      stimulus: "Un verre d’eau, s’il vous plaît.",
      context: "Au café, tu commandes un verre d’eau.",
      displayLabel: "PHRASE À FORMER",
      answer: ["물", "한 잔", "주세요."],
      explanation: "물 est l’eau demandée, 한 잔 précise un verre et 주세요 formule la demande : 물 한 잔 주세요.",
    },
    {
      id: "review-coffee-water-order",
      kind: "order",
      skill: "modality",
      prompt: "Construis une commande avec une quantité et un ajout.",
      stimulus: "Deux cafés et de l’eau aussi, s’il vous plaît.",
      context: "Au café, tu commandes deux cafés et ajoutes de l’eau.",
      displayLabel: "PHRASE À FORMER",
      answer: ["커피 두 잔하고", "물도", "주세요."],
      explanation: "두 잔 compte les cafés, 하고 relie les éléments, 도 ajoute l’eau : 커피 두 잔하고 물도 주세요.",
    },
  ],
  19: [
    {
      id: "review-past-order",
      kind: "order",
      skill: "conjugation",
      prompt: "Construis une phrase complète au passé.",
      stimulus: "Hier, j’ai regardé un film.",
      context: "Tu racontes ce que tu as fait hier.",
      displayLabel: "PHRASE À FORMER",
      answer: ["어제", "영화를", "봤어요."],
      explanation: "어제 situe l’action hier, 영화를 désigne l’objet et 봤어요 le passé : 어제 영화를 봤어요.",
    },
    {
      id: "review-future-order",
      kind: "order",
      skill: "conjugation",
      prompt: "Construis une phrase complète au futur.",
      stimulus: "Demain, je regarderai un film.",
      context: "Tu annonces un projet prévu pour demain.",
      displayLabel: "PHRASE À FORMER",
      answer: ["내일", "영화를", "볼 거예요."],
      explanation: "내일 annonce demain, 영화를 l’objet et 볼 거예요 le futur prévu : 내일 영화를 볼 거예요.",
    },
  ],
  21: [
    {
      id: "review-sequence-order",
      kind: "order",
      skill: "connectors",
      prompt: "Construis une phrase avec deux actions qui s’enchaînent.",
      stimulus: "Je mange, puis je bois un café.",
      context: "Tu décris simplement deux actions successives.",
      displayLabel: "PHRASE À FORMER",
      answer: ["밥을", "먹고", "커피를", "마셔요."],
      explanation: "먹고 relie les actions avec -고, puis 마셔요 ferme la phrase : 밥을 먹고 커피를 마셔요.",
    },
    {
      id: "review-reason-order",
      kind: "order",
      skill: "connectors",
      prompt: "Construis une phrase en reliant une raison et sa conséquence.",
      stimulus: "Comme il pleut, je prends un taxi.",
      context: "Tu expliques pourquoi tu prends un taxi.",
      displayLabel: "PHRASE À FORMER",
      answer: ["비가 와서", "택시를", "타요."],
      explanation: "비가 와서 donne la cause, 택시를 l’objet et 타요 l’action : 비가 와서 택시를 타요.",
    },
  ],
};

function buildReviewQuestions(
  stageId: GrammarStageId,
  attemptNumber: number,
  random: RandomSource,
): readonly GrammarPracticeQuestion[] {
  const zeroBasedAttempt = Math.max(0, attemptNumber - 1);
  return A1_REVIEW_BLUEPRINT.map((slot, questionIndex) => {
    const concept = getConcept(
      slot.conceptIds[zeroBasedAttempt % slot.conceptIds.length],
    );
    // Le premier exercice fait réellement construire une phrase différente
    // à chaque tentative (et ne transforme pas les 40 leçons originales).
    // Les 24 autres mélangent réponses contextualisées, particules et conjugaisons.
    const candidates = concept.practice.drills.filter((drill) =>
      questionIndex === 0 || drill.kind !== "order",
    );
    if (candidates.length === 0) {
      throw new RangeError(`No suitable A1 review drill for ${concept.id}`);
    }
    const selected = candidates[
      (Math.floor(zeroBasedAttempt / slot.conceptIds.length) + questionIndex) %
        candidates.length
    ];
    const composedDrills = A1_COMPOSED_REVIEW_DRILLS[questionIndex];
    const drill: GrammarPracticeDrill = composedDrills
      ? composedDrills[zeroBasedAttempt % composedDrills.length]
      : questionIndex === 0 && selected.kind !== "order"
        ? {
            ...selected,
            kind: "order",
            answer: selected.answer.split(/\s+/u).filter(Boolean),
            displayLabel: "PHRASE À FORMER",
            context: selected.context ??
              "Reconstitue une phrase neutre, sans placer de complément après le verbe.",
          }
        : selected;
    const question = buildDrillQuestion(
      stageId,
      attemptNumber,
      concept,
      drill,
      questionIndex,
      "review",
      random,
    );
    return {
      ...question,
      prompt: `BILAN A1 · ${slot.family.toUpperCase()}\n${drill.prompt}`,
    };
  });
}

export function areGrammarAnswersEqual(
  answer: GrammarPracticeAnswer,
  expected: GrammarPracticeAnswer,
): boolean {
  if (Array.isArray(answer) || Array.isArray(expected)) {
    return (
      Array.isArray(answer) &&
      Array.isArray(expected) &&
      answer.length === expected.length &&
      answer.every((value, index) => value === expected[index])
    );
  }
  return answer === expected;
}

export function buildGrammarPracticeQuestions(
  stageId: GrammarStageId,
  attemptNumber = 1,
  random: RandomSource = Math.random,
): readonly GrammarPracticeQuestion[] {
  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  if (stage.mode === "review") {
    return buildReviewQuestions(stageId, attemptNumber, random);
  }

  const concepts = getConcepts(stageId);
  const drillEntries = getInterleavedDrills(concepts, attemptNumber);
  const drillLimit = stage.practiceQuestionCount ?? 5;
  if (drillEntries.length >= drillLimit) {
    return drillEntries
      .slice(0, drillLimit)
      .map(({ concept, drill }, index) =>
        buildDrillQuestion(
          stageId,
          attemptNumber,
          concept,
          drill,
          index,
          "manipulation",
          random,
        ),
      );
  }

  const first = getExample(concepts, Math.max(0, attemptNumber - 1));
  const second = getExample(concepts, attemptNumber);
  const formConcept = concepts[(attemptNumber - 1) % concepts.length];
  const sceneConcept = concepts[attemptNumber % concepts.length];
  const order = getOrderSource(concepts, attemptNumber);
  const orderTokens = order?.example.korean.split(/\s+/u).filter(Boolean) ?? [];
  const seed = `${stageId}:${attemptNumber}`;

  const questions: GrammarPracticeQuestion[] = [
    {
      id: `${seed}:meaning-fr`,
      stageId,
      conceptIds: [first.concept.id],
      phase: "manipulation",
      kind: "matching",
      criterion: "R",
      prompt: "Choisis la traduction exacte dans le contexte indiqué.",
      display: formatExample(
        first.example,
        "PHRASE CORÉENNE",
        first.example.korean,
      ),
      french: first.example.french,
      korean: first.example.korean,
      options: buildOptions(
        first.example.french,
        [
          ...first.concept.examples.map((example) => example.french),
          first.concept.practice.scene.french,
        ],
        `${seed}:fr`,
        random,
      ),
      answer: first.example.french,
      explanation: `Ici, « ${first.example.korean} » signifie « ${first.example.french} ».`,
      ...(first.example.note ? { memo: first.example.note } : {}),
    },
    {
      id: `${seed}:meaning-ko`,
      stageId,
      conceptIds: [second.concept.id],
      phase: "manipulation",
      kind: "choice",
      criterion: "R",
      prompt:
        "Choisis la phrase coréenne qui exprime exactement le sens indiqué.",
      display: formatExample(
        second.example,
        "PHRASE À TRADUIRE",
        second.example.french,
      ),
      korean: second.example.korean,
      french: second.example.french,
      options: buildOptions(
        second.example.korean,
        [
          ...second.concept.examples.map((example) => example.korean),
          second.concept.practice.scene.korean,
        ],
        `${seed}:ko`,
        random,
      ),
      answer: second.example.korean,
      explanation: `Dans ce contexte, on dit « ${second.example.korean} ».`,
      ...(second.example.note ? { memo: second.example.note } : {}),
    },
    {
      id: `${seed}:form`,
      stageId,
      conceptIds: [formConcept.id],
      phase: "manipulation",
      kind: "transformation",
      criterion: "M",
      prompt: "Choisis la forme qui exprime précisément cette phrase.",
      display: formatScenario(
        formConcept.practice.scenario,
        "PHRASE À EXPRIMER",
        formConcept.practice.scene.french,
      ),
      options: buildOptions(
        formConcept.practice.focusForm,
        formConcept.practice.formDistractors,
        `${seed}:form`,
        random,
      ),
      answer: formConcept.practice.focusForm,
      explanation: `Ici, retiens surtout la forme « ${formConcept.practice.focusForm} ».`,
    },
    order && orderTokens.length > 1
      ? {
          id: `${seed}:order`,
          stageId,
          conceptIds: [order.concept.id],
          phase: "manipulation",
          kind: "order",
          criterion: "M",
          prompt:
            "Remets les éléments dans l’ordre pour former la phrase coréenne indiquée.",
          display: formatExample(
            order.example,
            "PHRASE À FORMER",
            order.example.french,
          ),
          korean: order.example.korean,
          french: order.example.french,
          options: shuffleArray(orderTokens, random),
          answer: orderTokens,
          explanation: `L’ordre naturel est « ${order.example.korean} ».`,
          ...(order.example.note ? { memo: order.example.note } : {}),
        }
      : {
          id: `${seed}:order-fallback`,
          stageId,
          conceptIds: [first.concept.id],
          phase: "manipulation",
          kind: "gap",
          criterion: "M",
          prompt:
            "Choisis la phrase coréenne qui exprime exactement le sens indiqué.",
          display: formatExample(
            first.example,
            "PHRASE À TRADUIRE",
            first.example.french,
          ),
          options: buildOptions(
            first.example.korean,
            [
              ...first.concept.examples.map((example) => example.korean),
              first.concept.practice.scene.korean,
            ],
            `${seed}:gap`,
            random,
          ),
          answer: first.example.korean,
          explanation: `Dans ce contexte, on dit « ${first.example.korean} ».`,
        },
    {
      id: `${seed}:context`,
      stageId,
      conceptIds: [sceneConcept.id],
      phase: "production",
      kind: "scene",
      criterion: "P",
      prompt: "Choisis l’unique phrase coréenne adaptée à la situation.",
      display: formatScenario(
        sceneConcept.practice.scenario,
        "PHRASE À EXPRIMER",
        sceneConcept.practice.scene.french,
      ),
      korean: sceneConcept.practice.scene.korean,
      french: sceneConcept.practice.scene.french,
      options: buildOptions(
        sceneConcept.practice.scene.korean,
        sceneConcept.examples.map((example) => example.korean),
        `${seed}:context`,
        random,
      ),
      answer: sceneConcept.practice.scene.korean,
      explanation: `Dans cette situation, « ${sceneConcept.practice.scene.korean} » est la formulation naturelle.`,
    },
  ];

  return questions;
}

export function createGrammarPracticeSession(
  stageId: GrammarStageId,
  attemptNumber: number,
  startedAt: TimestampInput = Date.now(),
): GrammarPracticeSession {
  const startedAtIso = toIsoTimestamp(startedAt);
  return {
    id: `${stageId}:${startedAtIso}:${attemptNumber}`,
    stageId,
    attemptNumber,
    questions: buildGrammarPracticeQuestions(stageId, attemptNumber),
    questionIndex: 0,
    responses: [],
    score: 0,
    startedAt: startedAtIso,
  };
}

export function answerGrammarPracticeQuestion(
  session: GrammarPracticeSession,
  answer: GrammarPracticeAnswer,
): GrammarPracticeSession {
  if (session.completedAt) return session;
  const question = session.questions[session.questionIndex];
  if (
    !question ||
    session.responses.some((item) => item.questionId === question.id)
  ) {
    return session;
  }
  const correct = areGrammarAnswersEqual(answer, question.answer);
  return {
    ...session,
    responses: [
      ...session.responses,
      { questionId: question.id, answer, correct },
    ],
    draftAnswer: answer,
    score: session.score + (correct ? 1 : 0),
  };
}

export function setGrammarPracticeDraft(
  session: GrammarPracticeSession,
  answer: GrammarPracticeAnswer,
): GrammarPracticeSession {
  if (session.completedAt) return session;
  const question = session.questions[session.questionIndex];
  if (
    !question ||
    session.responses.some((item) => item.questionId === question.id)
  ) {
    return session;
  }
  return { ...session, draftAnswer: answer };
}

export function advanceGrammarPracticeSession(
  session: GrammarPracticeSession,
  completedAt: TimestampInput = Date.now(),
): GrammarPracticeSession {
  if (session.completedAt) return session;
  const question = session.questions[session.questionIndex];
  if (
    !question ||
    !session.responses.some((item) => item.questionId === question.id)
  ) {
    return session;
  }
  if (session.questionIndex < session.questions.length - 1) {
    return {
      ...session,
      questionIndex: session.questionIndex + 1,
      draftAnswer: undefined,
    };
  }
  return { ...session, completedAt: toIsoTimestamp(completedAt) };
}
