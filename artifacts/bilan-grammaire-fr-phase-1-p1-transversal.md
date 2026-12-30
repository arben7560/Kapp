# K-App · Grammaire FR · Phase 1 · P1 transversales

**3 corrections sur 3.** Les trois anomalies étaient présentes sur la base P1-B `5e08ddaba3c33b848acd499c1433c9820f823d53`. Le commit local `ffbb50b731924d92766be5fb18623f628ebf3161` contient les corrections et leurs tests. Le bilan reste dans `artifacts/` hors commit. Aucun push.

| ID | Avant | Après | Emplacement final |
|---|---|---|---|
| FR-001 | Lis la phrase comme une architecture | Repère le rôle de chaque groupe de mots | `components/grammar/GrammarLessonGuide.tsx:284`, exemples décomposés des 41 guides |
| FR-002 | 0 réponses correctes · 0 réponses correctes sur 5. | 0 réponse correcte · 0 réponse correcte sur 5. | `app/(tabs)/grammar/[stageId].tsx:82–84`, compteur ligne 1093 et bilan ligne 1448 |
| FR-003 | POUR CET EXERCICE | RÉPONSE ATTENDUE | `app/(tabs)/grammar/[stageId].tsx:1373`, encadré après une erreur. La révision A1 utilisait déjà ce libellé. |

## Couverture et japonais

- Le compteur et le bilan appellent la même fonction. Zéro et un prennent le singulier, les valeurs à partir de deux le pluriel. Les deux affichages ont été vérifiés pour les **268 couples leçon-score** possibles, bornes incluses. 39 leçons vont de 0 à 5, la leçon 25 de 0 à 7 et la révision A1 de 0 à 25. La fraction numérique et le calcul du score restent inchangés.
- Dans `data/localized/grammarRegistry.ts:389–390`, la nouvelle clé partagée produite par `grammarCopyId()` reprend 一つひとつの役割を確かめよう. Le japonais laisse implicite le groupe de mots, identifiable dans la décomposition. L’ancienne clé reste disponible.
- Dans ce même fichier, ligne 878, le libellé de correction reprend この問題の正解 pour les 40 leçons ordinaires. A1 conserve 正解 via la clé partagée. Les deux formulations japonaises désignent la bonne réponse, avec une nuance plus catégorique que « réponse attendue » quand une autre option serait grammaticale dans un autre contexte. Aucune réécriture japonaise.
- Les règles de `lib/i18n/grammarText.ts:129–132` reconnaissent déjà les deux accords et l’ancien pluriel à zéro. Les **618 sorties japonaises** testées (536 scores et 82 libellés) sont identiques avant et après. Aucune nouvelle fuite de français constatée sur ces sorties.
- Les tests modifiés sont `scripts/test-grammar-experience.mjs` (dix assertions sur le libellé) et `scripts/test-grammar-localization.mjs` (41 leçons, scores et compatibilité). Un contrôle temporaire a exécuté le formatage réel de l’écran et comparé 30 générations par leçon, soit 1 230 séances. Les identifiants, réponses et options sont identiques. Les 273 corrections précédentes ont été retrouvées à leurs emplacements (15 P0, 118 P1-A, 140 P1-B).

## Tests

| Commande | Base P1-B | Après |
|---|---|---|
| `npm run test:grammar` | 111/111 | 111/111 |
| `npm run test:grammar-localization` | 51/51 | 52/52 |
| `npm run test:localization-paths` | 6/6 | 6/6 |
| `npm run test:i18n` | 72/73 | 72/73 |
| `npm run validate:i18n` | 15 validés, 6 différés | 15 validés, 6 différés |
| `npm run validate:i18n:release-ja` (complément) | Bloqué | Bloqué |
| `npx --no-install tsc --noEmit --pretty false` | Réussi | Réussi |
| `git diff --check` | — | Réussi, index et commit également vérifiés |

L’échec i18n préexistant concerne la navigation vers les missions guidées dans `scripts/test-i18n-first-run.mjs:527`. L’assertion et les valeurs comparées sont identiques. La publication japonaise complète reste bloquée par `japaneseReleaseReady` et les six domaines différés. Aucune nouvelle régression détectée.

Contrôles logiciels, sans validation visuelle sur smartphone ni génération d’APK. Aucun changement de design, d’audio, d’exercice, de notation ou de progression. Aucune P2 traitée.
