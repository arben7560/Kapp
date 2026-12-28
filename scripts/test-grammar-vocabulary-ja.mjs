import "./i18n-node-loader.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const { GRAMMAR_STAGE_IDS } = await import("../data/grammar/types.ts");
const { GRAMMAR_CONCEPTS, GRAMMAR_STAGE_BY_ID } = await import("../data/grammar/index.ts");
const { getGrammarDrillId } = await import("../data/localized/grammarReviewJapanese.ts");
const { getJapaneseGrammarVocabulary } = await import("../data/localized/grammarVocabularyJapanese.ts");
const { buildGrammarPracticeQuestions } = await import("../lib/grammar/exercises.ts");
const { resolveGrammarText } = await import("../lib/i18n/grammarText.ts");
const { resolveVocabularyText } = await import("../lib/i18n/vocabularyText.ts");
const { resolveCountingText } = await import("../lib/i18n/countingText.ts");

test("Ordinary grammar lessons resolve every visible hint directly in Japanese and keep French intact", () => {
  const hints = new Map();
  const friendDrills = new Map();
  for (const stage of GRAMMAR_STAGE_IDS) {
    if (stage === "a1-validation") continue;
    // Each new attempt rotates each concept's pool by one drill.
    const attempts = Math.max(...GRAMMAR_STAGE_BY_ID[stage].conceptIds.map((id) =>
      GRAMMAR_CONCEPTS.find((concept) => concept.id === id).practice.drills.length
    ));
    for (let attempt = 1; attempt <= attempts; attempt++) {
      for (const question of buildGrammarPracticeQuestions(stage, attempt, () => 0.42)) {
        if (!question.vocabulary) continue;
        const original = structuredClone(question.vocabulary);
        const localized = getJapaneseGrammarVocabulary(question);
        assert.deepEqual(question.vocabulary, original);
        assert.equal(localized.length, original.length);
        const drill = getGrammarDrillId(question);
        assert.ok(drill, question.id);
        if (drill === "friend-vowel") friendDrills.set(stage, question);
        // QuestionDisplay separates the label from each Korean section.
        for (const section of question.display.split("\n\n")) {
          const content = section.split("\n").slice(1).join("\n");
          if (!/[가-힣]/u.test(content)) continue;
          original.forEach(({ korean, french }, index) => {
            if (!content.includes(korean)) return;
            const key = [stage, drill, korean].join("/");
            const hint = localized[index];
            assert.ok(content.includes(hint.korean), key);
            assert.equal(resolveGrammarText(stage, french, "fr"), french, key);
            assert.match(hint.french, /[ぁ-ゔァ-ヴ一-龠]/u, key);
            assert.doesNotMatch(hint.french, /\p{Script=Latin}/u, key);
            assert.equal(resolveGrammarText(stage, hint.french, "ja"), hint.french, key);
            hints.set(key, hint);
          });
        }
      }
    }
  }
  assert.ok(hints.size >= 215, "Expected at least the 215 historical exercise/segment pairs");
  for (const [key, expected] of Object.entries({
    "identify-with-copula/doctor-vowel/의사": "医師",
    "information-questions/why-taxi/택시": "タクシー",
    "simple-comparison/coffee-tea/차": "紅茶",
    "introduce-topic/friend-vowel/한국": "韓国",
    "object-actions/meal-batchim/밥": "食事",
    "link-actions/eat-drink/밥": "ご飯",
    "request-quantity/ticket-count/표": "チケット",
    "simple-condition/show-ticket-suffices/표": "切符",
    // The following seven had correct Japanese only through AppText's fallback.
    "identify-with-copula/student-batchim/학생": "学生",
    "polite-register/fine-daily/괜찮다": "大丈夫だ・問題ない",
    "request-quantity/portion-count/삼겹살": "サムギョプサル",
    "sino-number-contexts/duration-ten-minutes/후에": "〜後に",
    "sino-number-contexts/duration-ten-minutes/출발해요": "出発します",
    "simple-condition/get-off-suffices/여기": "ここで",
    "make-suggestion/suggestion-vs-plan/같이": "一緒に",
  })) {
    assert.equal(hints.get(key)?.french, expected, key);
  }
  assert.deepEqual(hints.get("existence/friend-vowel/한국어"), { korean: "한국어", french: "韓国語" });
  assert.ok(!hints.has("existence/friend-vowel/한국"));
  const country = friendDrills.get("introduce-topic");
  const language = friendDrills.get("existence");
  assert.deepEqual(country.vocabulary[1], { korean: "한국", french: "Corée" });
  assert.deepEqual(language.vocabulary[1], { korean: "한국어", french: "coréen (langue)" });
  // Saved sessions may still contain the original country hint.
  const legacy = { ...language, vocabulary: country.vocabulary };
  assert.deepEqual(getJapaneseGrammarVocabulary(legacy)[1], { korean: "한국어", french: "韓国語" });
});

test("Reused A1 drills distinguish the country, language and specific tea in context", () => {
  const questions = Array.from({ length: 10 }, (_, index) =>
    buildGrammarPracticeQuestions("a1-validation", index + 1, () => 0.42)
  ).flat();
  for (const [drill, korean, french] of [
    ["subject-i-ga-friend-vowel", "한국어", "韓国語"],
    ["topic-eun-neun-friend-vowel", "한국", "韓国"],
    ["comparison-boda-deo-jeil-coffee-tea", "차", "紅茶"],
  ]) {
    const question = questions.find(({ id }) => id.includes(`:drill-${drill}-`));
    assert.ok(question, drill);
    assert.ok(question.display.includes(korean), drill);
    assert.ok(getJapaneseGrammarVocabulary(question).some((hint) =>
      hint.korean === korean && hint.french === french
    ), drill);
  }
});

for (const [screen, module, resolve, french, japanese] of [
  ["voc/kdrama", "kdrama", resolveVocabularyText, "Mais tu as bien tenu. Bravo.", "それでもよく乗り切ったね。よく頑張ったよ。"],
  ["comptage/sino", "sino", resolveCountingText, "Pas de souci, j'ai beaucoup de temps l'après-midi du 4.", "大丈夫です。4日の午後は空いています。"],
]) {
  test(`Active ${screen} dialogue resolves in Japanese and keeps its French line`, () => {
    const source = readFileSync(new URL(`../app/(tabs)/${screen}.tsx`, import.meta.url), "utf8");
    assert.ok(source.includes(french));
    assert.equal(resolve(module, french, "ja"), japanese);
    assert.equal(resolve(module, french, "fr"), french);
  });
}
