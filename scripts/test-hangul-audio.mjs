import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import ts from "typescript";

import { HANGUL_MODULES } from "../data/hangul/curriculum.ts";
import { HANGUL_ASSESSMENT_QUESTIONS } from "../data/hangul/assessment.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const audioFile = join(root, "data/hangul/audio.ts");
const assets = [];
const audio = {};
// Metro assigns numeric IDs to static assets. Resolve those IDs to real files here.
runInNewContext(
  ts.transpileModule(readFileSync(audioFile, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText,
  {
    exports: audio,
    require(path) {
      const file = resolve(dirname(audioFile), path);
      assert.ok(statSync(file).size > 0, `Empty audio: ${path}`);
      return assets.push(file) - 1;
    },
  },
);

const paths = (value, sceneId) => {
  const sequence = audio.getHangulAudioSequence(value, sceneId);
  assert.ok(sequence, `Unresolved audio: ${sceneId ?? "global"}/${value}`);
  return Array.from(sequence, (id) => relative(root, assets[id]).replaceAll("\\", "/").replace(/__[a-f0-9]{12}(?=\.mp3$)/u, ""));
};
const requests = HANGUL_MODULES.flatMap((module) =>
  module.scenes.flatMap((scene) => [
    ...scene.cards.map((card) => ({ value: card.audio, sceneId: scene.id })),
    ...scene.questions.flatMap((question) => [
      { value: question.audio, sceneId: scene.id },
      ...question.options.map((option) => ({ value: option.audio, sceneId: scene.id })),
    ]),
  ]),
);
requests.push(...HANGUL_ASSESSMENT_QUESTIONS.map((question) => ({ value: question.audio })));
const bridge = readFileSync(join(root, "app/(tabs)/hangul/bridge.tsx"), "utf8");
requests.push(...Array.from(bridge.matchAll(/audio: "([^"]+)"/gu), ([, value]) => ({ value })));
const requested = requests.filter(({ value }) => value);

test("every Hangul card, listening choice, assessment and bridge audio resolves", () => {
  for (const { value, sceneId } of requested) paths(value, sceneId);
  assert.equal(audio.getHangulAudioSequence(""), null);
  assert.equal(audio.getHangulAudioSequence("missing-audio"), null);
  assert.equal(audio.getHangulAudioSequence("아|missing-audio"), null);
});

test("every supplied Nouveau Hangul recording is used by its lesson or exercise", () => {
  const listFiles = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(join(directory, entry.name)) : [join(directory, entry.name)],
  );
  const used = new Set(requested.flatMap(({ value, sceneId }) => paths(value, sceneId)));
  const supplied = listFiles(join(root, "assets/audio/Nouveau Hangul")).filter((file) => file.endsWith(".mp3"));
  assert.ok(supplied.length > 0);
  for (const file of supplied) {
    const path = relative(root, file).replaceAll("\\", "/").replace(/__[a-f0-9]{12}(?=\.mp3$)/u, "");
    assert.ok(used.has(path), `Unused new recording: ${path}`);
  }
});

test("repeated sounds use the recording for the active submodule", () => {
  for (const [sceneId, folder, texts] of [
    ["blocks", "Blocs et voyelles/Le bloc syllabique", ["아", "오"]],
    ["core-vowels", "Blocs et voyelles/Les six voyelles repères", ["아", "오"]],
    ["simple-a", "Consonnes et syllabes/Consonne simples 1", ["가", "다", "바"]],
    ["tense-letters", "Consonnes tendues/Les cinq consonnes tendues", ["까", "따", "빠", "짜"]],
    ["three-way", "Consonnes tendues/Simple, tendue ou aspirée", ["가", "까", "카", "다", "따", "타", "바", "빠", "파", "자", "짜", "차"]],
    ["w-vowels", "Voyelles composées/Les autres voyelles composées", ["왜", "위"]],
    ["compound-reading", "Voyelles composées/Lire avec les voyelles composées", ["왜", "위"]],
    ["cvc-structure", "Batchim essentiels/Construire une syllabe avec un batchim", ["각", "간", "갇", "갈", "감", "갑", "강"]],
    ["batchim-reading", "Batchim essentiels/Lire des mots avec un batchim", ["물", "밤", "밥", "옷", "강"]],
  ]) {
    for (const text of texts) {
      assert.deepEqual(paths(text, sceneId), [`assets/audio/Nouveau Hangul/${folder}/${text}.mp3`]);
    }
  }
  const vowels = HANGUL_MODULES.find((module) => module.id === "hangul_vowels_compound");
  assert.equal(vowels.scenes[0].cards.find((card) => card.id === "ye").audio, "예");
  assert.notDeepEqual(paths("애"), paths("에"));
});

test("batchim compilations preserve example order with individual new recordings", () => {
  for (const [key, words] of [
    ["batchim-toolbox-1", ["책", "밖", "부엌"]],
    ["batchim-toolbox-2", ["안"]],
    ["batchim-final-d-닫|batchim-final-d-옷|batchim-final-d-있|batchim-final-d-늦|batchim-final-d-쫓|batchim-final-d-붙|batchim-final-d-놓", ["닫", "옷", "있", "늦", "쫓", "붙", "놓"]],
  ]) {
    assert.deepEqual(paths(key), words.map((word) => `assets/audio/Nouveau Hangul/Batchim essentiels/16 consonnes finales, 7 sons/${word}.mp3`));
  }
});

test("every audio used in the app has a Nouveau Hangul recording", () => {
  const fallback = new Set(requested.filter(({ value, sceneId }) =>
    paths(value, sceneId).some((path) => path.startsWith("assets/audio/hangul/")),
  ).map(({ value }) => value));
  assert.deepEqual([...fallback], []);
});
