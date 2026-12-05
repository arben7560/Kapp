import type { Progress } from "../_store";
import { HANGUL_PROGRESS_IDS } from "../data/hangul/curriculum";
import { GRAMMAR_STAGE_IDS } from "../data/grammar";
import { EXERCISES_BY_KIND, TRAINING_ORDER } from "../data/listen/activeExercises";
import { getGrammarJourneyCompletion } from "./grammar";
import { getMissionMasteryProgress, type MissionMasteryScene, type MissionMasteryMode } from "./immersion/missionMastery";
import { buildProgressId } from "./progressIds";

export const HUB_SCENES = [
  { scene: "cafe", label: "Café", route: "/lesson/cafeMissions", track: "cafe_ia", accent: "#F472B6" },
  { scene: "metro", label: "Métro", route: "/lesson/metroMissions", track: "metro_ia", accent: "#67E8F9" },
  { scene: "restaurant", label: "Restaurant", route: "/lesson/restaurantMissions", track: "restaurant_ia", accent: "#F5A65B" },
  { scene: "aeroport", label: "Aéroport", route: "/lesson/aeroportMissions", track: "aeroport_ia", accent: "#93B9ED" },
] as const;

export type HubProgressCount = { completed: number; total: number };

export function getHubMissionCount(progress: Progress, scene: MissionMasteryScene, mode: MissionMasteryMode = "guided"): HubProgressCount {
  const result = getMissionMasteryProgress(progress.completed, scene, mode);
  return { completed: result.completedCount, total: result.total };
}

export function getHubProgress(progress: Progress) {
  const hangul = {
    completed: HANGUL_PROGRESS_IDS.filter(id => Boolean(progress.completed[id])).length,
    total: HANGUL_PROGRESS_IDS.length,
  };
  const grammar = {
    completed: Math.round(getGrammarJourneyCompletion(progress.grammarProgress) * GRAMMAR_STAGE_IDS.length),
    total: GRAMMAR_STAGE_IDS.length,
  };
  const listeningIds = TRAINING_ORDER.flatMap(kind => EXERCISES_BY_KIND[kind].map(exercise => buildProgressId("listen", exercise.id)));
  const listening = {
    completed: listeningIds.filter(id => Boolean(progress.completed[id])).length,
    total: listeningIds.length,
  };
  const scenes = HUB_SCENES.map(scene => ({ ...scene, ...getHubMissionCount(progress, scene.scene) }));
  const guided = scenes.reduce((acc, scene) => ({
    completed: acc.completed + scene.completed,
    total: acc.total + scene.total,
  }), { completed: 0, total: 0 });
  const rows = [
    { key: "hangul", title: "Hangul", route: "/hangul", accent: "#F472B6", ...hangul },
    { key: "grammar", title: "Grammaire", route: "/grammar", accent: "#B7A1E8", ...grammar },
    { key: "listen", title: "Écoute", route: "/listen", accent: "#67E8F9", ...listening },
    { key: "guided", title: "Immersions guidées", route: "/speak", accent: "#F5A65B", ...guided },
  ] as const;
  const completed = rows.reduce((sum, row) => sum + row.completed, 0);
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  return { rows, scenes, completed, total, ratio: total ? Math.max(0, Math.min(1, completed / total)) : 0 };
}
