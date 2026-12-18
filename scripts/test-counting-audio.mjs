import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const root = resolve(import.meta.dirname, "..");
const comptageAppDirectory = join(root, "app", "(tabs)", "comptage");
const comptageComponent = join(
  root,
  "components",
  "comptage",
  "CountingImmersionScreen.tsx",
);
const audioDirectory = join(root, "assets", "audio", "comptage");
const lessonFiles = [
  "age.tsx",
  "base.tsx",
  "dates.tsx",
  "heures.tsx",
  "ordinals.tsx",
  "phone.tsx",
  "prix.tsx",
  "sino.tsx",
].map((fileName) => join(comptageAppDirectory, fileName));

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

function normalize(path) {
  return relative(root, path).replaceAll("\\", "/");
}

function getRequiredAudioPaths(source, sourceFile) {
  return [...source.matchAll(/require\("([^"]+\.mp3)"\)/gu)].map(
    ([, requestedPath]) => normalize(resolve(dirname(sourceFile), requestedPath)),
  );
}

function getLessonScenes(sourceFile) {
  const source = readFileSync(sourceFile, "utf8");
  // Evaluate only the lesson constants, with require returning asset paths.
  // React Native and the screen component are never imported or rendered.
  const data = source.slice(0, source.indexOf("export default"))
    .replace(/^import .*;\r?\n/gmu, "");
  const context = {
    require: (requestedPath) => resolve(dirname(sourceFile), requestedPath),
  };
  const { outputText } = ts.transpileModule(data + "\nglobalThis.scenes = SCENES;", {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  });
  runInNewContext(outputText, context);
  return context.scenes;
}

function phraseFileName(text) {
  return text.normalize("NFC").replaceAll("/", " - ")
    .replace(/[<>:"\\|?*\u0000-\u001f]/gu, "")
    .replace(/\s+/gu, " ").trim().replace(/[. ]+$/gu, "");
}

test("Comptage n’utilise aucune synthèse expo-speech", () => {
  const sources = [comptageComponent, ...lessonFiles]
    .map((file) => readFileSync(file, "utf8"))
    .join("\n");

  for (const forbidden of [
    /expo-speech/u,
    /speechPlayback/u,
    /useSpeechLifecycle/u,
    /Speech\./u,
    /fallbackToSpeech/u,
    /speakFallback/u,
    /playOrSpeak/u,
  ]) {
    assert.doesNotMatch(sources, forbidden);
  }

  assert.match(readFileSync(comptageComponent, "utf8"), /playRecordedAudio/u);
});

test("chaque dialogue et chaque carte Comptage référence son MP3 intégré", () => {
  const assets = listFiles(audioDirectory)
    .filter((path) => path.endsWith(".mp3"))
    .filter((path) => relative(audioDirectory, path).split(/[\\/]/u)[0] !== "_archives")
    .map(normalize)
    .sort();
  const requiredAssets = lessonFiles
    .flatMap((file) => getRequiredAudioPaths(readFileSync(file, "utf8"), file))
    .sort();

  // Unidentified legacy recordings live in _archives and are never bundled.
  assert.equal(requiredAssets.length, 247); // 24 scenes: 96 dialogue clips + 151 expression clips.
  assert.equal(new Set(requiredAssets).size, requiredAssets.length);
  assert.deepEqual(requiredAssets, assets, "Active assets must exactly match lesson MP3 references");
});

test("les 24 scènes associent chaque audio à sa phrase coréenne et au bon dossier", () => {
  let dialogueCount = 0;
  let expressionCount = 0;
  const missing = [];

  for (const lessonFile of lessonFiles) {
    const scenes = getLessonScenes(lessonFile);
    assert.equal(scenes.length, 3, basename(lessonFile));

    for (const scene of scenes) {
      // The date-of-birth lesson kept its original recording directory.
      const birthday = basename(lessonFile) === "dates.tsx" && scene.id === "birthday";
      if (birthday) assert.equal(scene.title, "La date de naissance");
      const recordingFolder = birthday ? "L’anniversaire" : scene.title;
      assert.equal(scene.dialogue.length, 4, scene.title);
      for (const [kind, items] of [["Dialogue", scene.dialogue], ["Expressions", scene.expressions]]) {
        items.forEach((item, index) => {
          const phrase = kind === "Dialogue" ? item.kr : item.word;
          if (!item.audio) {
            missing.push(`${basename(lessonFile)}:${scene.id}:${phrase}`);
            return;
          }
          const parts = relative(audioDirectory, item.audio).split(/[\\/]/u);
          assert.equal(parts.length, 4, item.audio);
          assert.equal(parts[1], recordingFolder, item.audio);
          assert.equal(parts[2], kind, item.audio);
          const prefix = kind === "Dialogue" ? `${String(index + 1).padStart(2, "0")} - ` : "";
          assert.equal(parts[3].replace(/__[a-f0-9]{12}(?=\.mp3$)/u, ""), `${prefix}${phraseFileName(phrase)}.mp3`);
          if (kind === "Dialogue") dialogueCount++;
          else expressionCount++;
        });
      }
    }
  }

  assert.equal(dialogueCount, 96);
  assert.equal(expressionCount, 151);
  assert.deepEqual(missing, []);
});

test("les chemins audio Comptage sont des fichiers MP3 valides et non vides", () => {
  for (const lessonFile of lessonFiles) {
    const source = readFileSync(lessonFile, "utf8");
    assert.doesNotMatch(source, /audio\w*:\s*undefined/u, basename(lessonFile));

    for (const audioPath of getRequiredAudioPaths(source, lessonFile)) {
      const absolutePath = join(root, audioPath);
      assert.ok(statSync(absolutePath).isFile(), audioPath);
      assert.ok(statSync(absolutePath).size > 0, audioPath);
    }
  }
});

test("la nouvelle présentation sépare l’avance du dialogue de la réécoute et conserve les MP3", () => {
  const component = readFileSync(comptageComponent, "utf8");
  assert.match(component, /onPress=\{advanceDialogue\} disabled=\{isTyping\}/u);
  assert.match(component, /event\.stopPropagation\(\)/u);
  assert.match(component, /playRecordedAudio\(chat\.audio, `\$\{activeScene\.id\}-dialogue-\$\{idx\}`\)/u);
  assert.equal((component.match(/playAudio\(nextMessage\.audio, nextMessageId\)/gu) ?? []).length, 2);
  assert.match(component, /onPress=\{\(\) => playRecordedAudio\(exp\.audio, cardId\)\}/u);
  assert.match(component, /advanceButton: \{ alignSelf: "center", maxWidth: "100%"/u);
  assert.doesNotMatch(component, /advanceButton: \{[^}]*backgroundColor/u);
  for (const lessonFile of lessonFiles) {
    assert.match(readFileSync(lessonFile, "utf8"), /<CountingImmersionScreen\b/u);
  }
});

test("la carte de répétition reprend 세 번만 더 et son propre extrait du dialogue", () => {
  const scene = getLessonScenes(join(comptageAppDirectory, "base.tsx")).find((item) => item.title === "Entraînement");
  const card = scene.expressions[3];
  assert.equal(card.word, "세 번만 더");
  assert.equal(card.rom, "Se beonman deo");
  assert.match(card.mean, /trois fois/u);
  assert.ok(scene.dialogue[2].kr.startsWith(card.word + " "));
  assert.equal(basename(card.audio), card.word + ".mp3");
  assert.ok(statSync(card.audio).size > 0);
});
