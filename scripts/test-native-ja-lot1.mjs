import "./i18n-node-loader.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const { createAppI18n } = await import("../lib/i18n/instance.ts");
const { resolveHomeText } = await import("../lib/i18n/homeText.ts");
const { resolveImmersionText } = await import("../lib/i18n/immersionText.ts");
const { resolveStreakText, formatStreakText, resolveStreakDayLabel, resolveStreakProtectionHeading } =
  await import("../lib/i18n/streakText.ts");
const { createDailyStreakState, completeDailyStreakState, normalizeDailyStreakState } =
  await import("../lib/dailyStreak.ts");

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const corrections = JSON.parse(read("artifacts/phase7-native-lot1-2026-12-22/corrections.json"));
const i18n = createAppI18n("ja");
const streak = source => resolveStreakText(source, "ja", i18n);

function render({ kind, source }, locale) {
  if (kind === "home") return resolveHomeText(source, locale, i18n);
  if (kind === "streak") return resolveStreakText(source, locale, i18n);
  if (kind === "streakDays") return source + resolveStreakDayLabel(Number(source), locale, i18n);
  if (kind === "streakHeading") return resolveStreakProtectionHeading(locale);
  if (kind === "streakToday") return [source, "Aujourd'hui"]
    .map(value => resolveStreakText(value, locale, i18n)).join("／");
  if (kind === "common" || kind === "onboarding") return i18n.t(source, { lng: locale, ns: kind });
  return resolveImmersionText(kind, source, locale, i18n);
}

test("All 37 spreadsheet rows are covered once, in the requested module distribution", () => {
  assert.deepEqual(corrections.map(c => c.row), Array.from({ length: 37 }, (_, i) => i + 3));
  const counts = {};
  for (const { module } of corrections) counts[module] = (counts[module] ?? 0) + 1;
  assert.deepEqual(counts, { Accueil: 1, Progression: 6, Série: 7, Café: 10, Métro: 6, Restaurant: 4, Aéroport: 3 });
});

for (const correction of corrections) {
  test(`Native review Sheet1 row ${correction.row}: ${correction.module}`, () => {
    assert.equal(render(correction, "ja"), correction.implemented);
    if (["home", "streak", "cafe", "metro", "restaurant", "aeroport", "streakHeading"].includes(correction.kind)) {
      assert.equal(render(correction, "fr"), correction.source, "French display stays canonical");
    }
  });
}

test("Streak copy follows completed activity state, never an unfulfilled goal", () => {
  const now = new Date(2026, 11, 22, 12);
  const fresh = createDailyStreakState(now);
  const todayDisplay = state => ({
    status: streak(state.isTodayCompleted ? "Valide" : "À faire"),
    message: streak(state.isTodayCompleted ? "Jour valide. Ta série est conservée." : "Une petite activité suffit pour conserver ta série."),
    days: state.currentStreak + resolveStreakDayLabel(state.currentStreak, "ja", i18n),
  });
  assert.deepEqual(todayDisplay(fresh), {
    status: "未完了", message: "練習を一つ終えて、今日の学習を記録しましょう。", days: "0日間",
  });
  const completed = completeDailyStreakState(fresh, "grammar_exercise", now);
  assert.deepEqual(todayDisplay(completed), {
    status: "完了", message: "今日の学習も完了しました。", days: "1日間連続学習中",
  });
  const repeated = completeDailyStreakState(completed, "guided_dialogue", now);
  assert.equal(todayDisplay(repeated).days, "1日間連続学習中");
  const tomorrow = new Date(2026, 11, 23, 12);
  const beforeNextActivity = normalizeDailyStreakState(repeated, tomorrow);
  assert.equal(todayDisplay(beforeNextActivity).status, "未完了");
  const twice = completeDailyStreakState(beforeNextActivity, "guided_dialogue", tomorrow);
  assert.equal(todayDisplay(twice).days, "2日間連続学習中");
  for (const count of [0, 1, 2, 35, 365]) {
    assert.equal(count + resolveStreakDayLabel(count, "fr", i18n), count + (count > 1 ? "jours de suite" : "jour de suite"));
    const accessible = formatStreakText("{{label}} : {{value}}", {
      label: streak("Protection de série"), value: count,
    }, "ja", i18n);
    assert.equal(accessible, `保護アイテム残数：${count}`);
  }
  const screen = read("app/streak.tsx");
  assert.ok(screen.includes("{resolveStreakDayLabel(currentStreak, locale)}"));
  assert.ok(screen.includes("{resolveStreakProtectionHeading(locale)}"));
  assert.ok(screen.includes('value={isTodayCompleted ? "Valide" : "À faire"}'));
  assert.ok(screen.includes('value={`${streak?.freezesAvailable ?? 0}`}'));
});

test("Shared mission progress preserves all dynamic counts and distinguishes success from mastery", () => {
  for (const module of ["cafe", "metro", "restaurant", "aeroport"]) {
    for (const [done, total] of [[0, 3], [1, 3], [2, 3], [3, 3], [5, 6], [12, 24]]) {
      for (const [source, expected] of [
        [`${total} situations à pratiquer`, `${total}つの場面で会話を練習`],
        [`${done} missions maîtrisées sur ${total}`, `全${total}ミッション中、${done}ミッションクリア済み`],
        [`${done} / ${total} maîtrisées`, `${total}件中${done}件クリア済み`],
      ]) {
        assert.equal(resolveImmersionText(module, source, "ja", i18n), expected);
        assert.equal(resolveImmersionText(module, source, "fr", i18n), source);
      }
    }
    assert.equal(resolveImmersionText(module, "MAÎTRISÉE", "ja", i18n), "クリア済み");
    assert.equal(resolveImmersionText(module, "SCÈNE GUIDÉE", "ja", i18n), "ガイド付き会話練習");
    assert.equal(resolveImmersionText(module, "MAÎTRISE", "ja", i18n), "学習進捗");
    assert.equal(resolveImmersionText(module, "missions maîtrisées", "ja", i18n), "ミッションクリア済み");
    assert.equal(resolveImmersionText(module, "NOUVELLE MAÎTRISE", "ja", i18n), "新しくクリア！");
    for (const korean of ["강남에 어떻게 가요?", "카드로 할게요."]) {
      assert.equal(resolveImmersionText(module, korean, "ja", i18n), korean);
    }
  }
});

test("Access badge follows entitlement, keeping free and locked labels distinct", () => {
  const badge = read("components/ui/entitlement-badge.tsx");
  assert.ok(badge.includes('premium ? "accessBadge.unlimited" : locked ? "accessBadge.premium" : "accessBadge.free"'));
  for (const [premium, requiresPremium, expected] of [
    [false, false, "無料アクセス"], [false, true, "プレミアム"],
    [true, false, "プレミアムで利用可能"], [true, true, "プレミアムで利用可能"],
  ]) {
    const key = premium ? "unlimited" : requiresPremium ? "premium" : "free";
    assert.equal(i18n.t(`accessBadge.${key}`, { ns: "common" }), expected);
  }
  const header = read("components/immersion/GuidedMissionsHeader.tsx");
  assert.ok(header.includes('t("flow.immersionTab")'));
  assert.ok(read("lib/i18n/ContentLocalizationProvider.tsx").includes('resolveImmersionText(scope.module, core, locale, i18n)'));
  for (const module of ["cafe", "metro", "restaurant", "aeroport"]) {
    assert.ok(read(`app/lesson/${module}Missions.tsx`).includes(`ContentLocalizationProvider pathname="/lesson/${module}Missions"`));
  }
});
