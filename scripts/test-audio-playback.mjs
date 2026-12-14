import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";
import * as resources from "../lib/audioPlayerLifecycle.ts";
import { createMediaSessionCoordinator } from "../lib/mediaSessionCore.ts";
import { runIfCurrentGeneration } from "../lib/callbackGeneration.ts";

const tick = () => new Promise((resolve) => setImmediate(resolve));
function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}
function loadModule(path, dependencies) {
  const exports = {};
  runInNewContext(ts.transpileModule(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, {
    exports, __DEV__: false, setTimeout, clearTimeout,
    require(name) {
      assert.ok(name in dependencies, `Unexpected dependency: ${name}`);
      return dependencies[name];
    },
  });
  return exports;
}
function hookHarness(kind, seek = async () => {}) {
  const coordinator = createMediaSessionCoordinator({ async applyMode() {} });
  const events = [];
  const listeners = [];
  const player = {
    replace(source) { events.push(["replace", source]); },
    pause() { events.push(["pause"]); },
    remove() { events.push(["remove"]); },
    play() { events.push(["play"]); },
    seekTo: seek,
    addListener(event, callback) {
      listeners.push(callback);
      return { remove() {} };
    },
  };
  const dependencies = {
    "expo-audio": { createAudioPlayer(source) { events.push(["create", source]); return player; } },
    "expo-router": { useFocusEffect() {} },
    react: { useRef: (current) => ({ current }), useCallback: (callback) => callback, useState: (initial) => [initial, () => {}], useEffect: (callback) => callback() },
    "react-native": { Vibration: { vibrate() {} } },
    "../lib/audioPlayerLifecycle": resources,
    "../lib/mediaSession": { mediaSession: coordinator },
    "../data/hangul/audio": { getHangulAudioSequence: (value) => value.split("|").map(Number), getHangulAudioSequenceGapMs: () => 0, hasHangulAudio: () => true },
  };
  const module = loadModule(`hooks/${kind}.ts`, dependencies);
  return { hook: kind === "useVocAudio" ? module.useVocAudio(() => {}) : module.useHangulAudio(), coordinator, events, listeners };
}

test("an obsolete seek cannot pause a newer vocabulary recording on the reused player", async () => {
  const gate = deferred();
  let seeks = 0;
  const { hook, events } = hookHarness("useVocAudio", () => ++seeks === 1 ? gate.promise : Promise.resolve());
  const first = hook.playAudio(1, "A");
  await tick();
  await hook.playAudio(2, "B");
  const afterB = events.length;
  gate.resolve();
  await first;
  assert.deepEqual(events.slice(afterB), [], "The cancelled request must leave B playing");
});

test("queued vocabulary events from A cannot complete or fail B", async () => {
  const { hook, listeners, events } = hookHarness("useVocAudio");
  let completed = 0;
  let errors = 0;
  await hook.playAudio(1, "A");
  const oldListener = listeners[0];
  await hook.playAudio(2, "B", { onCompleted() { completed++; }, onError() { errors++; } });
  listeners[1]({ playing: true, isLoaded: true, duration: 1, currentTime: 0 });
  const afterB = events.length;
  oldListener({ didJustFinish: true, playing: false, duration: 1, currentTime: 1 });
  oldListener({ error: "late error from A" });
  assert.equal(completed, 0);
  assert.equal(errors, 0);
  assert.deepEqual(events.slice(afterB), []);
  listeners[1]({ didJustFinish: true, playing: false, duration: 1, currentTime: 1 });
  assert.equal(completed, 1);
});

test("queued Hangul events from A cannot pause B", async () => {
  const { hook, listeners, events } = hookHarness("useHangulAudio");
  hook.playAudio("1");
  await tick();
  const oldListener = listeners[0];
  hook.playAudio("2");
  await tick();
  const afterB = events.length;
  oldListener({ didJustFinish: true });
  oldListener({ error: "late error from A" });
  assert.deepEqual(events.slice(afterB), []);
});

test("a repeated Hangul segment completion cannot skip the next segment", async () => {
  const { hook, listeners, events } = hookHarness("useHangulAudio");
  hook.playAudio("1|2|3");
  await tick();
  listeners[0]({ didJustFinish: true });
  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.equal(listeners.length, 2);
  const afterSecondSegment = events.length;
  listeners[0]({ didJustFinish: true });
  listeners[0]({ error: "late error from the first segment" });
  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.deepEqual(events.slice(afterSecondSegment), []);
  listeners[1]({ didJustFinish: true });
  await new Promise((resolve) => setTimeout(resolve, 10));
  assert.equal(listeners.length, 3);
  assert.deepEqual(events.filter(([event]) => event === "replace"), [["replace", 2], ["replace", 3]]);
});

test("TTS cancelled by a video cannot speak after asynchronous voice discovery", async () => {
  const voices = deferred();
  const coordinator = createMediaSessionCoordinator({ async applyMode() {} });
  const spoken = [];
  let unavailable = 0;
  const speech = loadModule("lib/speechPlayback.ts", {
    "expo-speech": { async stop() {}, getAvailableVoicesAsync: () => voices.promise, speak: (text) => spoken.push(text) },
    "./mediaSession": { mediaSession: coordinator },
    "./callbackGeneration": { runIfCurrentGeneration },
    "./koreanReviewVoice": { hasKoreanReviewText: () => true, selectKoreanReviewVoice: (list) => list[0] },
  });
  speech.speakKoreanReview("안녕하세요", { onStart() {}, onUnavailable() { unavailable++; } });
  await tick();
  await coordinator.claim({ id: "video", mode: "videoPlayback", onInterrupt() {} });
  voices.resolve([{ identifier: "ko", language: "ko-KR" }]);
  await tick();
  assert.deepEqual(spoken, []);
  assert.equal(unavailable, 0);
  assert.equal(coordinator.getOwnerId(), "video");
});
