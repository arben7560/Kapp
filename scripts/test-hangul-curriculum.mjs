import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { HANGUL_ASSESSMENT_QUESTIONS, HANGUL_ASSESSMENT_SIZE, HANGUL_ASSESSMENT_SLOTS, selectHangulAssessmentQuestions } from "../data/hangul/assessment.ts";
import {
  ALL_HANGUL_CONSONANTS,
  ALL_HANGUL_VOWELS,
  ESSENTIAL_FINAL_SOUNDS,
  HANGUL_ASSESSMENT_PASS_SCORE,
  HANGUL_MASTERY_THRESHOLD,
  HANGUL_MODULES,
  HANGUL_PROGRESS_IDS,
  HANGUL_ROUTE_ORDER,
  SIMPLE_FINAL_GROUPS,
  isHangulCurriculumComplete,
  validateHangulCurriculum,
} from "../data/hangul/curriculum.ts";
import { createEmptyHangulProgress } from "../data/hangul/types.ts";
import { applyHangulEditorialOverrides } from "../data/hangul/editorialOverrides.ts";
import { buildHangulFrenchCopy, hangulCopyId, needsHangulOptionTranslation, originalHangulOptionIndex } from "../data/localized/hangulRegistry.ts";
import { japaneseHangulContent } from "../data/localized/ja/hangul.ts";
import {
  advanceHangulQuiz,
  answerHangulQuizQuestion,
  createHangulQuizSession,
  getHangulAudioChoiceLabel,
  restoreHangulQuizSession,
  shuffleHangulQuestions,
} from "../lib/hangulQuiz.ts";
import { PREMIUM_ROUTE_PATHS } from "../lib/paywall/config.ts";
import { createRestartableSpeechController } from "../lib/restartableSpeech.ts";

applyHangulEditorialOverrides();

const QUIZ_TEST_QUESTIONS = ["q1", "q2", "q3"].map((id) => ({
  id,
  type: "read",
  prompt: `Question ${id}`,
  options: [
    { value: `${id}-correct`, label: "Correct" },
    { value: `${id}-wrong`, label: "Incorrect" },
  ],
  answer: `${id}-correct`,
  explanation: `Explication ${id}`,
  characters: [id],
}));

const answerAndAdvance = (session, value) =>
  advanceHangulQuiz(answerHangulQuizQuestion(session, value));

test("the curriculum covers the complete modern Hangul inventory", () => {
  assert.equal(new Set(ALL_HANGUL_VOWELS).size, 21);
  assert.equal(new Set(ALL_HANGUL_CONSONANTS).size, 19);
  assert.equal(new Set(ESSENTIAL_FINAL_SOUNDS).size, 7);
});

test("Hangul replay waits for stop and keeps only the latest rapid request", async () => {
  const events = [];
  const speechController = createRestartableSpeechController({
    async stop() {
      events.push("stop");
    },
    speak(value) {
      events.push(`speak:${value}`);
    },
  });

  const firstPlayback = speechController.speak("아", {
    language: "ko-KR",
    rate: 0.72,
  });
  const latestPlayback = speechController.speak("오|우", {
    language: "ko-KR",
    rate: 0.72,
  });

  await Promise.all([firstPlayback, latestPlayback]);

  assert.deepEqual(events, ["stop", "stop", "speak:오", "speak:우"]);
});

test("every Hangul listening exercise exposes a playable audio source", () => {
  const questions = [
    ...HANGUL_MODULES.flatMap((module) =>
      module.scenes.flatMap((scene) => scene.questions),
    ),
    ...HANGUL_ASSESSMENT_QUESTIONS,
  ];

  for (const question of questions) {
    if (!question.prompt.toLocaleLowerCase("fr").includes("écoute")) continue;

    assert.ok(
      question.audio || question.options.some((option) => option.audio),
      `${question.id} has no playable audio source`,
    );
  }
});

test("the silent initial ieung discovery card has no audio", () => {
  const guardianCard = HANGUL_MODULES.flatMap((module) => module.scenes)
    .flatMap((scene) => scene.cards)
    .find((card) => card.id === "guardian");

  assert.ok(guardianCard);
  assert.equal(guardianCard.glyph, "ㅇ");
  assert.equal(guardianCard.audio, undefined);
});

test("every consonant discovery explains the model vowel sound", () => {
  const consonantScenes = HANGUL_MODULES.flatMap((module) => module.scenes)
    .filter(
      (scene) =>
        scene.cards.length > 0 &&
        scene.cards.every((card) => card.kind === "consonant") &&
        scene.questions.some(
          (question) => question.type === "character-to-sound",
        ),
    );

  assert.ok(consonantScenes.length >= 4);
  for (const scene of consonantScenes) {
    const soundQuestions = scene.questions.filter(
      (question) => question.type === "character-to-sound" || question.type === "audio-to-character",
    );
    assert.ok(soundQuestions.length > 0, scene.id);
    for (const question of soundQuestions) {
      assert.match(question.prompt, /consonne.*ㅏ|ㅏ.*consonne/u, `${scene.id}.${question.id}`);
    }
  }
});

test("Hangul answer positions are randomized without long same-position streaks", () => {
  const questions = Array.from({ length: 9 }, (_, index) => ({
    id: `position-${index}`,
    type: "read",
    prompt: `Position ${index}`,
    options: [
      { value: `correct-${index}`, label: "Correct" },
      { value: `wrong-a-${index}`, label: "Incorrect A" },
      { value: `wrong-b-${index}`, label: "Incorrect B" },
    ],
    answer: `correct-${index}`,
    explanation: "Test",
    characters: ["ㅏ"],
  }));

  const shuffled = shuffleHangulQuestions(questions, { random: () => 0 });
  const positions = shuffled.map((question) =>
    question.options.findIndex((option) => option.value === question.answer),
  );

  assert.deepEqual(
    shuffled.map((question) => question.id),
    questions.map((question) => question.id),
  );
  assert.ok(new Set(positions).size > 1);
  for (let index = 2; index < positions.length; index += 1) {
    assert.equal(
      positions[index] === positions[index - 1] &&
        positions[index] === positions[index - 2],
      false,
    );
  }
});

test("a repeated Hangul question moves its correct answer", () => {
  const initialSession = createHangulQuizSession("scene", [
    QUIZ_TEST_QUESTIONS[0],
  ]);
  const previousPosition = initialSession.questions[0].options.findIndex(
    (option) => option.value === QUIZ_TEST_QUESTIONS[0].answer,
  );
  const answered = answerHangulQuizQuestion(initialSession, "q1-wrong");
  const catchUp = advanceHangulQuiz(answered, () => 0);
  const nextPosition = catchUp.session.questions[0].options.findIndex(
    (option) => option.value === QUIZ_TEST_QUESTIONS[0].answer,
  );

  assert.equal(catchUp.status, "next-round");
  assert.notEqual(nextPosition, previousPosition);
});

test("a Hangul exercise completed without error finishes after the first round", () => {
  let session = createHangulQuizSession("scene", QUIZ_TEST_QUESTIONS);

  for (const [index, question] of QUIZ_TEST_QUESTIONS.entries()) {
    const advancement = answerAndAdvance(session, question.answer);
    if (index < QUIZ_TEST_QUESTIONS.length - 1) {
      assert.equal(advancement.status, "next-question");
      session = advancement.session;
    } else {
      assert.equal(advancement.status, "complete");
      assert.equal(advancement.session.score, QUIZ_TEST_QUESTIONS.length);
      assert.equal(advancement.session.round, 1);
    }
  }
});

test("one Hangul error creates a catch-up round containing only that question", () => {
  let session = createHangulQuizSession("scene", QUIZ_TEST_QUESTIONS);

  session = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[0].answer).session;
  session = answerAndAdvance(session, "q2-wrong").session;
  const catchUp = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[2].answer);

  assert.equal(catchUp.status, "next-round");
  assert.deepEqual(
    catchUp.session.questions.map((question) => question.id),
    ["q2"],
  );
  assert.deepEqual(Object.keys(catchUp.session.correctQuestionIds).sort(), [
    "q1",
    "q3",
  ]);

  const completed = answerAndAdvance(
    catchUp.session,
    QUIZ_TEST_QUESTIONS[1].answer,
  );
  assert.equal(completed.status, "complete");
  assert.equal(completed.session.score, QUIZ_TEST_QUESTIONS.length);
});

test("multiple Hangul errors keep only the incorrect questions", () => {
  let session = createHangulQuizSession("scene", QUIZ_TEST_QUESTIONS);

  session = answerAndAdvance(session, "q1-wrong").session;
  session = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[1].answer).session;
  const catchUp = answerAndAdvance(session, "q3-wrong");

  assert.equal(catchUp.status, "next-round");
  assert.deepEqual(
    catchUp.session.questions.map((question) => question.id),
    ["q1", "q3"],
  );
  assert.deepEqual(Object.keys(catchUp.session.correctQuestionIds), ["q2"]);
});

test("an error repeated during catch-up remains alone in the next round", () => {
  const initialSession = createHangulQuizSession("scene", [
    QUIZ_TEST_QUESTIONS[0],
  ]);
  const firstCatchUp = answerAndAdvance(initialSession, "q1-wrong");
  const secondCatchUp = answerAndAdvance(firstCatchUp.session, "q1-wrong");

  assert.equal(firstCatchUp.status, "next-round");
  assert.equal(secondCatchUp.status, "next-round");
  assert.deepEqual(
    secondCatchUp.session.questions.map((question) => question.id),
    ["q1"],
  );
  assert.equal(secondCatchUp.session.round, 3);

  const completed = answerAndAdvance(
    secondCatchUp.session,
    QUIZ_TEST_QUESTIONS[0].answer,
  );
  assert.equal(completed.status, "complete");
});

test("a paused Hangul catch-up round survives closing and reopening", () => {
  let session = createHangulQuizSession("scene", QUIZ_TEST_QUESTIONS);

  session = answerAndAdvance(session, "q1-wrong").session;
  session = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[1].answer).session;
  const catchUp = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[2].answer);
  const answeredCatchUp = answerHangulQuizQuestion(
    catchUp.session,
    "q1-wrong",
  );
  const serialized = JSON.stringify(answeredCatchUp);
  const restored = restoreHangulQuizSession(
    JSON.parse(serialized),
    QUIZ_TEST_QUESTIONS,
  );

  assert.equal(JSON.stringify(restored), serialized);
  assert.equal(restored.round, 2);
  assert.equal(restored.answered, "q1-wrong");
  assert.deepEqual(restored.roundIncorrectQuestionIds, ["q1"]);
  assert.deepEqual(Object.keys(restored.correctQuestionIds).sort(), [
    "q2",
    "q3",
  ]);

  const nextCatchUp = advanceHangulQuiz(restored);
  assert.equal(nextCatchUp.status, "next-round");
  assert.deepEqual(
    nextCatchUp.session.questions.map((question) => question.id),
    ["q1"],
  );
});

test("the next Hangul stage stays locked until every error is corrected", () => {
  const initialSession = createHangulQuizSession("scene", [
    QUIZ_TEST_QUESTIONS[0],
  ]);
  const firstCatchUp = answerAndAdvance(initialSession, "q1-wrong");
  const secondCatchUp = answerAndAdvance(firstCatchUp.session, "q1-wrong");

  assert.notEqual(firstCatchUp.status, "complete");
  assert.notEqual(secondCatchUp.status, "complete");
  assert.equal(firstCatchUp.session.score, 0);
  assert.equal(secondCatchUp.session.score, 0);

  const completed = answerAndAdvance(
    secondCatchUp.session,
    QUIZ_TEST_QUESTIONS[0].answer,
  );
  assert.equal(completed.status, "complete");
  assert.equal(completed.session.score, 1);
  assert.equal(
    completed.session.score,
    completed.session.originalQuestionCount,
  );
});

test("the 16 simple final spellings map exactly to the seven final sounds", () => {
  assert.deepEqual(Object.keys(SIMPLE_FINAL_GROUPS), [...ESSENTIAL_FINAL_SOUNDS]);
  const spellings = Object.values(SIMPLE_FINAL_GROUPS).flat();
  assert.equal(spellings.length, 16);
  assert.equal(new Set(spellings).size, 16);
});

test("every scene respects the progressive character sequence", () => {
  assert.deepEqual(validateHangulCurriculum(), []);
});

test("progress identifiers and route transitions remain unique", () => {
  assert.equal(new Set(HANGUL_PROGRESS_IDS).size, HANGUL_PROGRESS_IDS.length);
  assert.equal(new Set(HANGUL_ROUTE_ORDER).size, HANGUL_ROUTE_ORDER.length);
  assert.equal(HANGUL_ROUTE_ORDER.at(-2), "/(tabs)/hangul/assessment");
  assert.equal(HANGUL_ROUTE_ORDER.at(-1), "/(tabs)/hangul/bridge");
});

test("every declared Hangul route resolves to an Expo Router screen", () => {
  const projectRoot = fileURLToPath(new URL("..", import.meta.url));
  for (const route of HANGUL_ROUTE_ORDER) {
    const relativeRoute = route.replace(/^\//, "");
    assert.equal(
      existsSync(join(projectRoot, "app", `${relativeRoute}.tsx`)),
      true,
      `${route} does not resolve to a screen`,
    );
  }
});

test("the final assessment is substantial and does not expose romanization", () => {
  assert.equal(HANGUL_ASSESSMENT_QUESTIONS.length, 36);
  assert.equal(HANGUL_ASSESSMENT_SIZE, 12);
  const source = JSON.stringify(HANGUL_ASSESSMENT_QUESTIONS);
  assert.doesNotMatch(source, /romanization/i);
  assert.ok(HANGUL_ASSESSMENT_QUESTIONS.some((question) => question.type === "audio-to-character"));
  assert.ok(HANGUL_ASSESSMENT_QUESTIONS.some((question) => question.type === "assemble"));
  assert.ok(HANGUL_ASSESSMENT_QUESTIONS.some((question) => question.type === "layout"));
});

test("mastery and final-assessment boundaries use the intended thresholds", () => {
  assert.equal(5 / 6 >= HANGUL_MASTERY_THRESHOLD, false);
  assert.equal(6 / 7 >= HANGUL_MASTERY_THRESHOLD, true);
  assert.equal(HANGUL_ASSESSMENT_PASS_SCORE, 11);
  assert.equal(10 >= HANGUL_ASSESSMENT_PASS_SCORE, false);
  assert.equal(11 >= HANGUL_ASSESSMENT_PASS_SCORE, true);
});

test("the final assessment unlocks only after all five modules", () => {
  const completed = Object.fromEntries(HANGUL_MODULES.map((module) => [module.id, true]));
  assert.equal(isHangulCurriculumComplete({}), false);
  assert.equal(isHangulCurriculumComplete({ ...completed, [HANGUL_MODULES.at(-1).id]: false }), false);
  assert.equal(isHangulCurriculumComplete(completed), true);
});

test("detailed progression, including a paused quiz, survives serialization", () => {
  const progress = createEmptyHangulProgress();
  const question = HANGUL_MODULES[0].scenes[0].questions[0];
  progress.lessons[HANGUL_MODULES[0].id] = {
    currentSceneId: HANGUL_MODULES[0].scenes[0].id,
    discovered: { [HANGUL_MODULES[0].scenes[0].cards[0].id]: true },
    completedScenes: {},
    masteredScenes: {},
    scores: {},
    errorsByCharacter: { "ㅇ": 2 },
    activeQuiz: {
      sceneId: HANGUL_MODULES[0].scenes[0].id,
      questions: [question],
      questionIndex: 0,
      answered: question.options[0].value,
      score: 1,
      correctQuestionIds: { [question.id]: true },
      roundIncorrectQuestionIds: [],
      round: 1,
      originalQuestionIds: [question.id],
      originalQuestionCount: 1,
    },
  };
  progress.masteredCharacters["ㅏ"] = true;

  const serialized = JSON.stringify(progress);
  const restored = JSON.parse(serialized);
  assert.equal(JSON.stringify(restored), serialized);
  assert.equal(restored.lessons.hangul_vowels_basic.activeQuiz.questionIndex, 0);
  assert.equal(restored.lessons.hangul_vowels_basic.activeQuiz.score, 1);
  assert.equal(restored.lessons.hangul_vowels_basic.errorsByCharacter["ㅇ"], 2);
  assert.equal(restored.masteredCharacters["ㅏ"], true);
});

test("card identifiers are unique inside each persisted lesson and question identifiers are global", () => {
  for (const module of HANGUL_MODULES) {
    const cardIds = module.scenes.flatMap((scene) => scene.cards.map((card) => card.id));
    assert.equal(new Set(cardIds).size, cardIds.length, `${module.id} reuses a persisted card id`);
  }
  const questionIds = HANGUL_MODULES.flatMap((module) => module.scenes.flatMap((scene) => scene.questions.map((question) => question.id)));
  assert.equal(new Set(questionIds).size, questionIds.length);
});

test("every module contains a real practice volume", () => {
  for (const module of HANGUL_MODULES) {
    assert.ok(module.scenes.length >= 3, `${module.id} needs at least three scenes`);
    for (const scene of module.scenes) {
      assert.ok(scene.questions.length >= 6, `${module.id}/${scene.id} needs at least six questions`);
    }
  }
});

test("the complete reading foundation remains outside the premium paywall", () => {
  for (const route of HANGUL_ROUTE_ORDER) {
    assert.equal(PREMIUM_ROUTE_PATHS.has(route), false, `${route} must remain free`);
    assert.equal(PREMIUM_ROUTE_PATHS.has(route.replace("/(tabs)", "")), false, `${route} must remain free`);
  }
});

// Phase 5: display-only Japanese content must not alter canonical Korean/audio,
 // scoring, progress keys or shuffled option identities.
test("Hangul FR/JA copy covers every module, scene, card, quiz and assessment field", () => {
  const fr = buildHangulFrenchCopy();
  const ja = japaneseHangulContent;
  assert.deepEqual(Object.keys(ja).sort(), Object.keys(fr).sort());
  let itemCount = 0;
  let exerciseCount = 0;
  for (const [id, fields] of Object.entries(fr)) {
    assert.deepEqual(Object.keys(ja[id]).sort(), Object.keys(fields).sort(), id);
    for (const [field, french] of Object.entries(fields)) {
      assert.equal(typeof french, "string", id + " " + field);
      assert.ok(ja[id][field].trim().length > 0, id + " " + field);
    }
    itemCount++;
  }
  for (const module of HANGUL_MODULES) {
    const translatedTitle = ja[hangulCopyId("module", module.id)]?.title;
    assert.ok(translatedTitle);
    for (const scene of module.scenes) {
      assert.ok(ja[hangulCopyId("scene", module.id, scene.id)].instruction);
      for (const card of scene.cards) {
        assert.equal(typeof card.glyph, "string");
        assert.ok(ja[hangulCopyId("card", module.id, scene.id, card.id)].explanation);
      }
      for (const question of scene.questions) {
        exerciseCount++;
        const originalAnswer = question.answer;
        const originalOptions = question.options.map(({value, audio}) => ({value, audio}));
        const translated = ja[hangulCopyId("question", module.id, scene.id, question.id)];
        assert.ok(translated.prompt && translated.explanation);
        question.options.forEach((option, index) => {
          if (needsHangulOptionTranslation(option.label)) assert.ok(translated[`option${index}`]);
          assert.equal(originalHangulOptionIndex(question, option.value), index);
        });
        assert.equal(question.answer, originalAnswer);
        assert.deepEqual(question.options.map(({value, audio}) => ({value, audio})), originalOptions);
      }
    }
  }
  for (const question of HANGUL_ASSESSMENT_QUESTIONS) {
    exerciseCount++;
    const translated = ja[hangulCopyId("question", "assessment", question.id)];
    assert.ok(translated?.prompt && translated?.explanation);
  }
  assert.equal(HANGUL_MODULES.length, 5);
  assert.equal(HANGUL_ASSESSMENT_QUESTIONS.length, 36);
  assert.equal(HANGUL_ASSESSMENT_SIZE, 12);
  assert.ok(itemCount > 100, "all canonical content has entries");
  assert.ok(exerciseCount > 100, "all canonical quiz questions have entries");
});

test("all seven Hangul screens use localized UI without modifying grading and audio", () => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const ja = JSON.parse(readFileSync(join(root, "locales/ja/hangul.json"), "utf8"));
  const fr = JSON.parse(readFileSync(join(root, "locales/fr/hangul.json"), "utf8"));
  const flatten = (value, path = "", result = {}) => {
    for (const [key, child] of Object.entries(value)) {
      const id = path ? path + "." + key : key;
      if (typeof child === "string") result[id] = child;
      else flatten(child, id, result);
    }
    return result;
  };
  const jpCopy = flatten(ja), frCopy = flatten(fr);
  assert.deepEqual(Object.keys(jpCopy).sort(), Object.keys(frCopy).sort());
  for (const key of Object.keys(jpCopy)) {
    assert.ok(jpCopy[key].trim());
    assert.deepEqual((jpCopy[key].match(/\{\{[^}]+\}\}/gu) ?? []).sort(), (frCopy[key].match(/\{\{[^}]+\}\}/gu) ?? []).sort(), key);
  }
  for (const path of [
    "components/hangul/HangulLessonScreen.tsx",
    "app/(tabs)/hangul/index.tsx",
    "app/(tabs)/hangul/assessment.tsx",
    "app/(tabs)/hangul/bridge.tsx",
  ]) {
    const source = readFileSync(join(root, path), "utf8");
    assert.match(source, /hangulUiText\(/u, path);
    assert.match(source, /useTranslation\("hangul"\)/u, path);
  }
  const lesson = readFileSync(join(root, "components/hangul/HangulLessonScreen.tsx"), "utf8");
  assert.match(lesson, /answerQuestion\(item\.value\)/u);
  assert.match(lesson, /originalQuestion\?\.options\.findIndex/u);
  assert.match(lesson, /qc\(currentQuestion\.id/u);
  assert.match(lesson, /createHangulQuizSession/u);
  assert.match(lesson, /restoreHangulQuizSession/u);
  assert.match(lesson, /playAudio\(currentQuestion\.audio!/u);
});


test("Hangul questions have distinct choices and exactly one correct answer", () => {
  const questions = [
    ...HANGUL_MODULES.flatMap(module => module.scenes.flatMap(scene => scene.questions)),
    ...HANGUL_ASSESSMENT_QUESTIONS,
  ];
  for (const question of questions) {
    const values = question.options.map(option => option.value);
    assert.equal(new Set(values).size, values.length, question.id);
    assert.equal(values.filter(value => value === question.answer).length, 1, question.id);
  }
});

test("compound vowels use auditory contrasts without forcing merged vowel distinctions", () => {
  const module = HANGUL_MODULES.find(item => item.id === "hangul_vowels_compound");
  const questions = module.scenes.flatMap(scene => scene.questions);
  assert.equal(questions.length, 21);
  const mergedGroups = [["ㅐ", "ㅔ"], ["ㅒ", "ㅖ"], ["ㅙ", "ㅚ", "ㅞ"]];
  const listening = questions.filter(question => question.type === "audio-to-character");
  assert.ok(listening.length >= 5);
  for (const question of listening) {
    assert.ok(question.audio && !question.display, question.id);
    for (const group of mergedGroups) {
      if (group.includes(question.answer)) {
        assert.equal(question.options.filter(option => group.includes(option.value)).length, 1, question.id);
      }
    }
  }
  for (const id of ["cr-oe", "cr-segye", "cr-wae"]) {
    const question = questions.find(item => item.id === id);
    assert.ok(!question.audio && !question.display && !question.prompt.includes(question.answer), id);
  }
});

test("recognition exercises compare newly taught consonants with close known sounds", () => {
  for (const [moduleId, sceneId, questionId, expected] of [
    ["hangul_vowels_basic", "y-vowels", "y-vowels-yeo-audio", ["ㅕ", "ㅓ"]],
    ["hangul_consonants_basic", "aspirated", "aspirated-k-audio", ["ㅋ", "ㄱ"]],
    ["hangul_consonants_tense", "tense-letters", "tense-letters-kk-audio", ["ㄲ", "ㄱ", "ㅋ"]],
  ]) {
    const question = HANGUL_MODULES.find(module => module.id === moduleId)
      .scenes.find(scene => scene.id === sceneId).questions.find(item => item.id === questionId);
    assert.ok(question, questionId);
    for (const value of expected) assert.ok(question.options.some(option => option.value === value), questionId);
  }
});

test("the final assessment balances listening, spelling, assembly and phonological rules", () => {
  const seen = new Set();
  for (let seed = 1; seed <= 120; seed++) {
    let state = Math.imul(seed, 2654435761) >>> 0;
    const random = () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
    const questions = selectHangulAssessmentQuestions([], random);
    assert.equal(questions.length, 12);
    assert.equal(new Set(questions.map(q => q.id)).size, 12);
    assert.equal(questions.filter(q => q.type === "assemble").length, 1);
    assert.equal(questions.filter(q => q.audio).length, 7);
    assert.equal(questions.filter(q => q.type === "audio-to-character").length, 2);
    assert.equal(questions.filter(q => q.type === "contrast").length, 2);
    assert.equal(questions.filter(q => q.type === "layout").length, 1);
    assert.equal(questions.filter(q => q.type === "batchim").length, 2);
    assert.equal(questions.filter(q => q.type === "read" && q.display).length, 2);
    assert.equal(questions.filter(q => q.type === "read" && q.audio).length, 2);
    for (const slot of HANGUL_ASSESSMENT_SLOTS) {
      assert.equal(questions.filter(q => slot.includes(q.id)).length, 1);
    }
    for (const question of questions) {
      seen.add(question.id);
      if (question.audio) assert.equal(question.display, undefined, question.id);
    }
    const next = selectHangulAssessmentQuestions(questions.map(q => q.id), random);
    assert.ok(next.every(q => !questions.some(previous => previous.id === q.id)));
  }
  assert.equal(seen.size, 36);
  assert.equal(new Set(HANGUL_ASSESSMENT_SLOTS.flat()).size, 36);
  assert.deepEqual([...HANGUL_ASSESSMENT_SLOTS.flat()].sort(), HANGUL_ASSESSMENT_QUESTIONS.map(q => q.id).sort());
});

test("final assessment completion keeps the existing streak and bridge contract", () => {
  const source = readFileSync(new URL("../app/(tabs)/hangul/assessment.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(source, /HANGUL_ASSESSMENT_QUESTIONS\.length/u);
  assert.match(source, /if \(completionReportedRef\.current\) return;/u);
  assert.equal((source.match(/trackHangulExerciseCompleted\("hangul_assessment"\)/gu) ?? []).length, 1);
  assert.match(source, /passed \? complete\("hangul_assessment"\) : Promise\.resolve\(false\)/u);
  assert.match(source, /lastQuestionIds: questions\.map/u);
  assert.match(source, /saved\?\.lastQuestionIds/u);
});

test("a saved quiz with a revised answer or choice bank restarts the affected scene", () => {
  const old = QUIZ_TEST_QUESTIONS[0];
  const saved = answerHangulQuizQuestion(createHangulQuizSession("scene", [old]), old.answer);
  const revised = { ...old, options: [old.options[0], { value: "new-wrong", label: "New" }] };
  const restored = restoreHangulQuizSession(saved, [revised]);
  assert.equal(restored.score, 0);
  assert.equal(restored.answered, null);
  assert.equal(restored.round, 1);
  assert.ok(restored.questions[0].options.some(option => option.value === "new-wrong"));
});


test("first-pass mastery is not inflated by correction rounds", () => {
  let session = createHangulQuizSession("scene", QUIZ_TEST_QUESTIONS);
  session = answerAndAdvance(session, "q1-wrong").session;
  session = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[1].answer).session;
  session = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[2].answer).session;
  assert.equal(session.firstPassScore, 2);
  assert.equal(session.round, 2);
  const completed = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[0].answer);
  assert.equal(completed.status, "complete");
  assert.equal(completed.session.firstPassScore, 2);
  assert.equal(completed.session.score, 3);
});

test("first-pass score persists through multiple retries and resume", () => {
  let session = createHangulQuizSession("scene", QUIZ_TEST_QUESTIONS);
  for (const q of QUIZ_TEST_QUESTIONS) session = answerAndAdvance(session, q.id + "-wrong").session;
  session = answerAndAdvance(session, "q1-wrong").session;
  session = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[1].answer).session;
  session = answerAndAdvance(session, QUIZ_TEST_QUESTIONS[2].answer).session;
  assert.equal(session.round, 3);
  const restored = restoreHangulQuizSession(JSON.parse(JSON.stringify(session)), QUIZ_TEST_QUESTIONS);
  assert.equal(restored.firstPassScore, 0);
  const completed = answerAndAdvance(restored, QUIZ_TEST_QUESTIONS[0].answer);
  assert.equal(completed.session.firstPassScore, 0);
  assert.equal(completed.session.score, 3);
});

test("older quiz attempts with unrecoverable first-pass score remain unknown", () => {
  let session = createHangulQuizSession("scene", [QUIZ_TEST_QUESTIONS[0]]);
  session = answerAndAdvance(session, "q1-wrong").session;
  session = answerAndAdvance(session, "q1-wrong").session;
  delete session.firstPassScore;
  const restored = restoreHangulQuizSession(session, [QUIZ_TEST_QUESTIONS[0]]);
  assert.equal(restored.firstPassScore, null);
  const completed = answerAndAdvance(restored, QUIZ_TEST_QUESTIONS[0].answer);
  assert.equal(completed.session.firstPassScore, null);
  assert.equal(completed.session.score, 1);
});

test("six revised Hangul questions require listening or applying a rule", () => {
  const questions = HANGUL_MODULES.flatMap(module => module.scenes.flatMap(scene => scene.questions));
  for (const id of ["read-yeou", "cv-gicha", "tr-ttada", "cvc-l"]) {
    const question = questions.find(q => q.id === id);
    assert.ok(question.audio && !question.display, id);
    assert.ok(!question.prompt.includes(question.answer), id);
  }
  for (const id of ["fs-seven", "link-rule"]) {
    const question = questions.find(q => q.id === id);
    assert.ok(!question.display && !question.prompt.includes(question.answer), id);
  }
});


test("Japanese pronunciation guidance targets native-language interference", () => {
  const ja = japaneseHangulContent;
  const card = (module, scene, id) => ja[hangulCopyId("card", module, scene, id)];
  const question = (module, scene, id) => ja[hangulCopyId("question", module, scene, id)];
  const scene = (module, id) => ja[hangulCopyId("scene", module, id)];
  assert.equal(card("hangul_vowels_basic", "core-vowels", "u").romanization, "u");
  assert.equal(card("hangul_vowels_basic", "y-vowels", "yu").romanization, "yu");
  assert.equal(card("hangul_vowels_basic", "blocks", "guardian").romanization, "無音");
  assert.equal(buildHangulFrenchCopy()[hangulCopyId("card", "hangul_vowels_basic", "core-vowels", "u")].romanization, "u = ou");
  assert.match(scene("hangul_vowels_basic", "core-vowels").instruction, /어・오、오・우、우・으/u);
  assert.match(card("hangul_vowels_basic", "y-vowels", "yeo").explanation, /여 と 요/u);
  assert.match(scene("hangul_consonants_basic", "aspirated").description, /母音の高さ/u);
  assert.match(scene("hangul_consonants_tense", "tense-letters").instruction, /「っ」/u);
  assert.match(scene("hangul_batchim", "cvc-structure").instruction, /간 は舌先、감 は唇、강 は舌の奥/u);
  assert.match(card("hangul_batchim", "cvc-structure", "l").explanation, /舌の横/u);
  assert.match(question("hangul_batchim", "cvc-structure", "cvc-layout").explanation, /강 の終声は ㅇ/u);
  assert.match(card("hangul_vowels_compound", "w-vowels", "ui").explanation, /一音節/u);
});

test("shared phonetic exercises reinforce Japanese high-risk contrasts without new audio", () => {
  const byId = new Map(HANGUL_MODULES.flatMap(m => m.scenes.flatMap(s => s.questions)).map(q => [q.id, q]));
  assert.ok(byId.get("read-yeou").options.some(o => o.value === "요우"));
  for (const id of ["cvc-layout", "cvc-ng", "br-gang"]) {
    assert.deepEqual(byId.get(id).options.map(o => o.value).sort(), ["ㄴ", "ㅁ", "ㅇ"].sort());
  }
  assert.equal(byId.get("br-gang").audio, "감");
  assert.equal(byId.get("br-gang").answer, "ㅁ");
  assert.ok(!byId.get("br-bam").prompt.includes("밤"));
  assert.ok(byId.get("br-bam").options.some(o => o.value === "방"));
  const assessment = new Map(HANGUL_ASSESSMENT_QUESTIONS.map(q => [q.id, q]));
  for (const id of ["assessment-audio-yeo", "assessment-audio-yo"]) {
    assert.ok(assessment.get(id).options.some(o => o.value === "ㅕ"));
    assert.ok(assessment.get(id).options.some(o => o.value === "ㅛ"));
  }
  assert.equal(assessment.get("assessment-audio-eo").answer, "ㅓ");
  assert.equal(assessment.get("assessment-audio-ba").answer, "ㅂ");
  assert.equal(assessment.get("assessment-audio-da").answer, "ㄷ");
  for (const id of ["assessment-final-gan", "assessment-final-gam"]) {
    assert.deepEqual(assessment.get(id).options.map(o => o.value).sort(), ["ㄴ", "ㅁ", "ㅇ"].sort());
  }
});


test("audio answer markers are positional, never translated canonical answer identities", () => {
  const fr = buildHangulFrenchCopy();
  const ja = japaneseHangulContent;
  const observed = new Set();
  const permutations = (items) => items.length === 0 ? [[]] :
    items.flatMap((item, index) => permutations(items.filter((_, i) => i !== index))
      .map(rest => [item, ...rest]));
  const questions = HANGUL_MODULES.flatMap(module => module.scenes.flatMap(scene =>
    scene.questions.filter(q => q.type === "character-to-sound").map(q => ({ module, scene, q }))));
  assert.equal(questions.length, 28);
  for (const { module, scene, q } of questions) {
    assert.equal(q.options.length, 4);
    const key = hangulCopyId("question", module.id, scene.id, q.id);
    for (const option of q.options) assert.equal(needsHangulOptionTranslation(option.label), false);
    assert.ok(!Object.keys(fr[key]).some(field => field.startsWith("option")));
    assert.ok(!Object.keys(ja[key]).some(field => field.startsWith("option")));
    const correctMarkers = new Set();
    for (const options of permutations(q.options)) {
      const session = createHangulQuizSession(scene.id, [{ ...q, options }]);
      const restored = restoreHangulQuizSession(JSON.parse(JSON.stringify(session)), [q]);
      const current = restored.questions[0];
      assert.deepEqual(current.options.map(o => o.value), options.map(o => o.value));
      const markers = current.options.map((_, index) => getHangulAudioChoiceLabel(index));
      assert.deepEqual(markers, ["A", "B", "C", "D"]);
      const correctIndex = current.options.findIndex(o => o.value === current.answer);
      correctMarkers.add(markers[correctIndex]);
      observed.add(markers[correctIndex]);
      assert.equal(answerHangulQuizQuestion(restored, current.options[correctIndex].value).score, 1);
      const wrong = current.options.find(o => o.value !== current.answer);
      const failed = answerHangulQuizQuestion(restored, wrong.value);
      const retry = advanceHangulQuiz(failed, () => 0.5).session;
      assert.equal(retry.firstPassScore, 0);
      assert.notEqual(retry.questions[0].options.findIndex(o => o.value === q.answer), correctIndex);
      assert.equal(answerHangulQuizQuestion(retry, q.answer).score, 1);
    }
    assert.equal(correctMarkers.size, 4, q.id);
  }
  assert.equal(observed.size, 4);
});

test("audio choice UI uses positional markers and independent listening and selection controls", () => {
  const source = readFileSync(new URL("../components/hangul/HangulLessonScreen.tsx", import.meta.url), "utf8");
  const display = source.slice(source.indexOf("const displayedOption"), source.indexOf("const correctAnswerOption"));
  assert.match(display, /if \(currentQuestion && option\.audio\)[\s\S]*getHangulAudioChoiceLabel\([\s\S]*currentQuestion\.options\.findIndex/u);
  assert.ok(display.indexOf("getHangulAudioChoiceLabel") < display.indexOf("qc("));
  assert.match(source, /playAudio\(option\.audio, \(segment\) =>/u);
  assert.match(source, /segment === null/u);
  assert.match(source, /hasAudioChoices && !heardAudioChoices\.includes\(value\)/u);
  assert.match(source, /disabled=\{!canChoose\}/u);
  assert.match(source, /onPress=\{\(\) => playAudioChoice\(item\)\}/u);
  assert.match(source, /onPress=\{\(\) => answerQuestion\(item\.value\)\}/u);
  assert.match(source, /lesson\.audioChoiceListen/u);
  assert.match(source, /lesson\.audioChoiceSelect/u);
  assert.match(source, /isPlaying && answered === null && styles\.audioOptionPlaying/u);
  assert.match(source, /trackHangulExerciseCompleted\(`\$\{module\.id\}_\$\{activeScene\.id\}`\)/u);
});
