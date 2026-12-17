import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

import AsyncStorageModule from "@react-native-async-storage/async-storage";

const persistedValues = new Map();

Object.assign(AsyncStorageModule, {
  async getItem(key) {
    return persistedValues.get(key) ?? null;
  },
  async setItem(key, value) {
    persistedValues.set(key, value);
  },
});

const {
  completeDailyActivity,
  applyStreakFreeze,
  grantStreakFreeze,
  getDailyStreakState,
  getStreakDateKey,
  resetDailyStreak,
} = await import("../lib/dailyStreak.ts");
const { saveHomeResumeContext } = await import("../lib/homeResume.ts");
const { subscribeToLocalProgressMutations } = await import(
  "../lib/progressSyncEvents.ts"
);

const JULY_21 = new Date(2026, 6, 21, 12);

beforeEach(async () => {
  persistedValues.clear();
  await resetDailyStreak();
});

test("la première activité valide exactement un jour", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });

  const state = await completeDailyActivity("grammar_exercise");

  assert.equal(state.currentStreak, 1);
  assert.equal(state.totalCompletedDays, 1);
  assert.equal(state.isTodayCompleted, true);
  assert.equal(state.lastCompletionResult, "completed");
  assert.deepEqual(state.completedDates["2026-07-21"].activities, [
    "grammar_exercise",
  ]);
});

test("plusieurs activités simultanées le même jour ne comptent qu'un jour", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });

  await Promise.all([
    completeDailyActivity("hangul_exercise"),
    completeDailyActivity("voice_immersion"),
    completeDailyActivity("hangul_exercise"),
  ]);
  const state = await getDailyStreakState();

  assert.equal(state.currentStreak, 1);
  assert.equal(state.totalCompletedDays, 1);
  assert.equal(Object.keys(state.completedDates).length, 1);
  assert.deepEqual(
    [...state.completedDates["2026-07-21"].activities].sort(),
    ["hangul_exercise", "voice_immersion"],
  );
  assert.equal(state.lastCompletionResult, "already_completed");
});

test("la même activité Hangul répétée le jour suivant prolonge la série", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
  await completeDailyActivity("hangul_exercise");

  t.mock.timers.setTime(new Date(2026, 6, 22, 12).getTime());
  const beforeActivity = await getDailyStreakState();
  assert.equal(beforeActivity.todayDate, "2026-07-22");
  assert.equal(beforeActivity.isTodayCompleted, false);

  const state = await completeDailyActivity("hangul_exercise");
  assert.equal(state.currentStreak, 2);
  assert.equal(state.totalCompletedDays, 2);
  assert.equal(state.lastCompletionResult, "completed");
});

test("l'état persisté est restauré après une fermeture logique", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
  const completed = await completeDailyActivity("hangul_exercise");

  const restored = await getDailyStreakState();

  assert.notEqual(restored, completed);
  assert.equal(restored.currentStreak, 1);
  assert.equal(restored.lastCompletedDate, "2026-07-21");
  assert.deepEqual(restored.completedDates, completed.completedDates);
});

test("une ancienne série conserve son total et son objectif du jour", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
  persistedValues.clear();
  persistedValues.set(
    "kapp:immersion-streak:v1",
    JSON.stringify({
      currentStreak: 4,
      lastValidatedDate: "2026-07-21",
      longestStreak: 7,
      totalImmersionDays: 12,
    }),
  );

  const restored = await getDailyStreakState();

  assert.equal(restored.currentStreak, 4);
  assert.equal(restored.longestStreak, 7);
  assert.equal(restored.totalCompletedDays, 12);
  assert.equal(restored.isTodayCompleted, true);
  assert.deepEqual(restored.completedDates["2026-07-21"].activities, [
    "pedagogical_activity",
  ]);
});

test("un jour manqué utilise la protection disponible sans double comptage", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
  await completeDailyActivity("hangul_exercise");

  t.mock.timers.setTime(new Date(2026, 6, 23, 12).getTime());
  const state = await completeDailyActivity("voice_immersion");

  assert.equal(state.currentStreak, 3);
  assert.equal(state.totalCompletedDays, 2);
  assert.equal(state.freezesAvailable, 0);
  assert.equal(state.freezesUsed, 1);
  assert.equal(state.freezeDates["2026-07-22"], true);
  assert.equal(state.lastCompletionResult, "completed_with_freeze");
});

test("une interruption trop longue redémarre la série", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
  await completeDailyActivity("hangul_exercise");

  t.mock.timers.setTime(new Date(2026, 6, 24, 12).getTime());
  const state = await completeDailyActivity("grammar_exercise");

  assert.equal(state.currentStreak, 1);
  assert.equal(state.longestStreak, 1);
  assert.equal(state.totalCompletedDays, 2);
  assert.equal(state.lastCompletionResult, "restarted");
});

test("la journée de streak bascule à 4 h, comme auparavant", () => {
  assert.equal(getStreakDateKey(new Date(2026, 6, 22, 3, 59)), "2026-07-21");
  assert.equal(getStreakDateKey(new Date(2026, 6, 22, 4, 0)), "2026-07-22");
});

test("les mutations streak et Home Resume déclenchent l’auto-sync cloud", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
  const areas = [];
  const unsubscribe = subscribeToLocalProgressMutations((area) => {
    areas.push(area);
  });

  try {
    await completeDailyActivity("grammar_exercise");
    await saveHomeResumeContext({
      track: "grammar",
      title: "Continuer la grammaire",
      detail: "Structure de phrase",
      route: "/(tabs)/grammar",
    });
  } finally {
    unsubscribe();
  }

  assert.ok(areas.includes("streak"));
  assert.ok(areas.includes("resume"));
});

for (const balance of [1, 2]) {
  test(`une journée protégée manuellement avec un solde de ${balance} ne coûte qu’un jeton`, async (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
    await completeDailyActivity("grammar_exercise");
    if (balance === 2) await grantStreakFreeze();
    t.mock.timers.setTime(new Date(2026, 6, 23, 12).getTime());
    await applyStreakFreeze();
    await applyStreakFreeze("2026-07-22");
    const saved = await getDailyStreakState();
    assert.equal(saved.freezesAvailable, balance - 1);
    assert.deepEqual(saved.freezeDates, { "2026-07-22": true });
    const resumed = await completeDailyActivity("listen_exercise");
    assert.equal(resumed.lastCompletionResult, "completed_with_freeze");
    assert.equal(resumed.currentStreak, 3);
    assert.equal(resumed.longestStreak, 3);
    assert.equal(resumed.totalCompletedDays, 2);
    const repeated = await completeDailyActivity("grammar_exercise");
    assert.equal(repeated.currentStreak, 3);
    assert.equal(repeated.freezesUsed, 1);
    assert.equal(repeated.freezesAvailable, balance - 1);
  });
}

test("une protection manuelle ne couvre pas deux jours manqués", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
  await completeDailyActivity();
  await grantStreakFreeze();
  t.mock.timers.setTime(new Date(2026, 6, 24, 12).getTime());
  await applyStreakFreeze("2026-07-22");
  const resumed = await completeDailyActivity();
  assert.equal(resumed.lastCompletionResult, "restarted");
  assert.equal(resumed.currentStreak, 1);
  assert.equal(resumed.freezesUsed, 1);
  assert.equal(resumed.freezesAvailable, 1);
});

test("une nouvelle absence sans jeton ne réutilise pas la protection passée", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: JULY_21 });
  await completeDailyActivity();
  t.mock.timers.setTime(new Date(2026, 6, 23, 12).getTime());
  await completeDailyActivity();
  t.mock.timers.setTime(new Date(2026, 6, 25, 12).getTime());
  const state = await completeDailyActivity();
  assert.equal(state.currentStreak, 1);
  assert.equal(state.freezesUsed, 1);
  assert.equal(state.lastCompletionResult, "restarted");
});
