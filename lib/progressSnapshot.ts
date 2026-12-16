import type { Progress, LearningTrack } from "../_store";
import type {
  HangulDetailedProgress,
  HangulLessonProgress,
  HangulQuestion,
  HangulQuizSession,
  HangulSceneScore,
} from "../data/hangul/types";
import { normalizeGrammarLearningProgress } from "./grammar/learning.ts";
import {
  normalizeDailyStreakState,
  type DailyActivityType,
  type DailyStreakState,
} from "./dailyStreak.ts";
import type { HomeResumeContext, HomeResumeTrack } from "./homeResume.ts";

export const CURRENT_PROGRESS_SCHEMA_VERSION = 2 as const;

export type UserProgressSnapshot = {
  pedagogicalProgress: Progress;
  dailyStreak: DailyStreakState | null;
  homeResume: HomeResumeContext | null;
};

const LEARNING_TRACKS: ReadonlySet<string> = new Set([
  "hangul",
  "grammar",
  "vocab",
  "numbers",
  "classifier",
  "dialogs",
  "listen",
  "immersion",
  "cafe_ia",
  "restaurant_ia",
  "metro_ia",
  "aeroport_ia",
]);

const HANGUL_QUESTION_TYPES = new Set([
  "audio-to-character",
  "character-to-sound",
  "assemble",
  "layout",
  "read",
  "batchim",
  "contrast",
]);

const DAILY_ACTIVITY_TYPES: ReadonlySet<DailyActivityType> = new Set([
  "listen_exercise",
  "ai_mission",
  "voice_immersion",
  "guided_dialogue",
  "hangul_exercise",
  "grammar_exercise",
  "counting_scene",
  "classifier_scene",
  "pedagogical_activity",
]);

const HOME_RESUME_TRACKS: ReadonlySet<HomeResumeTrack> = new Set([
  "hangul",
  "grammar",
  "vocab",
  "numbers",
  "dialogs",
  "listen",
  "cafe_ia",
  "metro_ia",
  "restaurant_ia",
  "aeroport_ia",
]);

export class InvalidProgressSnapshotError extends Error {
  constructor(message: string) {
    super(`Invalid progress snapshot: ${message}`);
    this.name = "InvalidProgressSnapshotError";
  }
}

export class UnsupportedProgressSchemaVersionError extends Error {
  readonly schemaVersion: number;

  constructor(schemaVersion: number) {
    super(
      `Unsupported progress schema version ${schemaVersion}; ` +
        `this app supports ${CURRENT_PROGRESS_SCHEMA_VERSION}.`,
    );
    this.name = "UnsupportedProgressSchemaVersionError";
    this.schemaVersion = schemaVersion;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNonNegativeNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isNonNegativeInteger(value: unknown): value is number {
  return isFiniteNonNegativeNumber(value) && Number.isInteger(value);
}

function isLearningTrack(value: unknown): value is LearningTrack {
  return value === null ||
    (typeof value === "string" &&
      LEARNING_TRACKS.has(value));
}

function isBooleanRecord(value: unknown): value is Record<string, boolean> {
  return isRecord(value) &&
    Object.values(value).every((entry) => typeof entry === "boolean");
}

function isTrueRecord(value: unknown): value is Record<string, true> {
  return isRecord(value) && Object.values(value).every((entry) => entry === true);
}

function isNumberRecord(value: unknown): value is Record<string, number> {
  return isRecord(value) &&
    Object.values(value).every(isFiniteNonNegativeNumber);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) &&
    value.every((entry) => typeof entry === "string");
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === "string";
}

function isValidDateString(value: unknown): value is string {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

function loadDailyStreakV2(value: unknown): DailyStreakState {
  if (!isRecord(value) ||
    !isNonNegativeInteger(value.currentStreak) ||
    !isNonNegativeInteger(value.longestStreak) ||
    !isNullableString(value.lastCompletedDate) ||
    typeof value.isTodayCompleted !== "boolean" ||
    typeof value.todayDate !== "string" ||
    !isNonNegativeInteger(value.totalCompletedDays) ||
    !isRecord(value.completedDates) ||
    !isTrueRecord(value.freezeDates) ||
    !isNonNegativeInteger(value.freezesAvailable) ||
    !isNonNegativeInteger(value.freezesUsed) ||
    !isRecord(value.badges)) {
    throw new InvalidProgressSnapshotError("dailyStreak is invalid.");
  }

  const completedDatesAreValid = Object.values(value.completedDates).every(
    (day) => isRecord(day) &&
      typeof day.date === "string" &&
      isValidDateString(day.completedAt) &&
      Array.isArray(day.activities) &&
      day.activities.every(
        (activity) => typeof activity === "string" &&
          DAILY_ACTIVITY_TYPES.has(activity as DailyActivityType),
      ),
  );
  const badgesAreValid = Object.values(value.badges).every(
    (badge) => isRecord(badge) &&
      isNonNegativeInteger(badge.milestone) &&
      isValidDateString(badge.unlockedAt),
  );

  if (!completedDatesAreValid || !badgesAreValid) {
    throw new InvalidProgressSnapshotError("dailyStreak history is invalid.");
  }

  return normalizeDailyStreakState(value as DailyStreakState);
}

function loadHomeResumeV2(value: unknown): HomeResumeContext | null {
  if (value === null) return null;

  if (!isRecord(value) ||
    typeof value.track !== "string" ||
    !HOME_RESUME_TRACKS.has(value.track as HomeResumeTrack) ||
    typeof value.title !== "string" ||
    typeof value.detail !== "string" ||
    typeof value.route !== "string" ||
    !isValidDateString(value.updatedAt) ||
    (value.routeParams !== undefined && !isRecord(value.routeParams)) ||
    (isRecord(value.routeParams) &&
      !Object.values(value.routeParams).every(
        (entry) => typeof entry === "string",
      ))) {
    throw new InvalidProgressSnapshotError("homeResume is invalid.");
  }

  return value as HomeResumeContext;
}

function isHangulSceneScore(value: unknown): value is HangulSceneScore {
  return isRecord(value) &&
    isFiniteNonNegativeNumber(value.bestScore) &&
    isNonNegativeInteger(value.total) &&
    isNonNegativeInteger(value.attempts) &&
    (value.bestFirstPassScore === undefined ||
      (isNonNegativeInteger(value.bestFirstPassScore) && value.bestFirstPassScore <= value.total));
}

function isHangulQuestion(value: unknown): value is HangulQuestion {
  if (!isRecord(value) ||
    typeof value.id !== "string" ||
    typeof value.type !== "string" ||
    !HANGUL_QUESTION_TYPES.has(value.type) ||
    typeof value.prompt !== "string" ||
    !Array.isArray(value.options) ||
    typeof value.answer !== "string" ||
    typeof value.explanation !== "string" ||
    !isStringArray(value.characters)) {
    return false;
  }

  if (value.display !== undefined && typeof value.display !== "string") {
    return false;
  }
  if (value.audio !== undefined && typeof value.audio !== "string") {
    return false;
  }

  return value.options.every(
    (option) =>
      isRecord(option) &&
      typeof option.value === "string" &&
      typeof option.label === "string" &&
      (option.audio === undefined || typeof option.audio === "string"),
  );
}

function isHangulQuizSession(value: unknown): value is HangulQuizSession {
  return isRecord(value) &&
    typeof value.sceneId === "string" &&
    Array.isArray(value.questions) &&
    value.questions.every(isHangulQuestion) &&
    isNonNegativeInteger(value.questionIndex) &&
    (value.answered === null || typeof value.answered === "string") &&
    isFiniteNonNegativeNumber(value.score) &&
    isTrueRecord(value.correctQuestionIds) &&
    isStringArray(value.roundIncorrectQuestionIds) &&
    isNonNegativeInteger(value.round) &&
    isStringArray(value.originalQuestionIds) &&
    isNonNegativeInteger(value.originalQuestionCount) &&
    (value.firstPassScore === undefined || value.firstPassScore === null ||
      (isNonNegativeInteger(value.firstPassScore) && value.firstPassScore <= value.originalQuestionCount));
}

function isHangulLessonProgress(value: unknown): value is HangulLessonProgress {
  if (!isRecord(value) ||
    !isTrueRecord(value.discovered) ||
    !isTrueRecord(value.completedScenes) ||
    !isTrueRecord(value.masteredScenes) ||
    !isRecord(value.scores) ||
    !Object.values(value.scores).every(isHangulSceneScore) ||
    !isNumberRecord(value.errorsByCharacter)) {
    return false;
  }

  return (value.currentSceneId === undefined ||
      typeof value.currentSceneId === "string") &&
    (value.activeQuiz === undefined || isHangulQuizSession(value.activeQuiz));
}

function isHangulDetailedProgress(
  value: unknown,
): value is HangulDetailedProgress {
  if (!isRecord(value) ||
    !isRecord(value.lessons) ||
    !Object.values(value.lessons).every(isHangulLessonProgress) ||
    !isTrueRecord(value.masteredCharacters)) {
    return false;
  }

  const assessment = value.assessment;
  return assessment === undefined ||
    (isRecord(assessment) &&
      isNonNegativeInteger(assessment.attempts) &&
      isFiniteNonNegativeNumber(assessment.bestScore) &&
      isNonNegativeInteger(assessment.total) &&
      typeof assessment.passed === "boolean" &&
      (assessment.lastQuestionIds === undefined ||
        (isStringArray(assessment.lastQuestionIds) &&
          assessment.lastQuestionIds.length === assessment.total &&
          new Set(assessment.lastQuestionIds).size === assessment.lastQuestionIds.length)));
}

function requireProgressV1Root(data: unknown): Record<string, unknown> {
  if (!isRecord(data)) {
    throw new InvalidProgressSnapshotError("progress_data must be an object.");
  }

  return data;
}

export function loadProgressV1(data: unknown): Progress {
  const raw = requireProgressV1Root(data);

  if (!isLearningTrack(raw.learningTrack)) {
    throw new InvalidProgressSnapshotError("learningTrack is invalid.");
  }
  if (!isFiniteNonNegativeNumber(raw.xp)) {
    throw new InvalidProgressSnapshotError("xp must be a non-negative number.");
  }
  if (!isFiniteNonNegativeNumber(raw.streak)) {
    throw new InvalidProgressSnapshotError(
      "streak must be a non-negative number.",
    );
  }
  if (!isBooleanRecord(raw.completed)) {
    throw new InvalidProgressSnapshotError(
      "completed must be a boolean record.",
    );
  }
  if (!isNonNegativeInteger(raw.hangulLevel)) {
    throw new InvalidProgressSnapshotError(
      "hangulLevel must be a non-negative integer.",
    );
  }
  if (!isHangulDetailedProgress(raw.hangulProgress)) {
    throw new InvalidProgressSnapshotError(
      "hangulProgress has an invalid structure.",
    );
  }
  if (!isRecord(raw.grammarProgress) ||
    raw.grammarProgress.schemaVersion !== 1 ||
    !isRecord(raw.grammarProgress.concepts) ||
    !isRecord(raw.grammarProgress.stages)) {
    throw new InvalidProgressSnapshotError(
      "grammarProgress must be a valid internal schemaVersion 1 envelope.",
    );
  }

  return {
    learningTrack: raw.learningTrack,
    xp: raw.xp,
    streak: raw.streak,
    completed: raw.completed,
    hangulLevel: raw.hangulLevel,
    hangulProgress: raw.hangulProgress,
    grammarProgress: normalizeGrammarLearningProgress(raw.grammarProgress),
  };
}

export function loadProgressV2(data: unknown): UserProgressSnapshot {
  if (!isRecord(data)) {
    throw new InvalidProgressSnapshotError("progress_data must be an object.");
  }
  if (!Object.prototype.hasOwnProperty.call(data, "pedagogicalProgress") ||
    !Object.prototype.hasOwnProperty.call(data, "dailyStreak") ||
    !Object.prototype.hasOwnProperty.call(data, "homeResume")) {
    throw new InvalidProgressSnapshotError(
      "the V2 snapshot envelope is incomplete.",
    );
  }

  return {
    pedagogicalProgress: loadProgressV1(data.pedagogicalProgress),
    dailyStreak: loadDailyStreakV2(data.dailyStreak),
    homeResume: loadHomeResumeV2(data.homeResume),
  };
}

export function migrateProgressSnapshot(
  schemaVersion: number,
  progressData: unknown,
): UserProgressSnapshot {
  if (!Number.isInteger(schemaVersion) || schemaVersion < 1) {
    throw new InvalidProgressSnapshotError(
      "schema_version must be a positive integer.",
    );
  }

  switch (schemaVersion) {
    case 1:
      return {
        pedagogicalProgress: loadProgressV1(progressData),
        dailyStreak: null,
        homeResume: null,
      };
    case 2:
      return loadProgressV2(progressData);
    default:
      throw new UnsupportedProgressSchemaVersionError(schemaVersion);
  }
}
