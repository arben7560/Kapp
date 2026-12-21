# Corrections japonaises ciblées — 21 décembre 2026

Révision de départ : `a3623231ed4530539ae9b363e4203e35bf9f50a2`, branche `main`, arbre propre.

Les corrections P0/P1/P2 (`0496c974`, `84b1020f`, `4604afc9`), phases 4/5
(`b37babe0`, `6c172214`), les documents de localisation antérieurs et les
référentiels vocabulaire/étape 29/bilan A1 ont été consultés. Aucun commit ou
document explicitement nommé « phase 6 bis » n'a été trouvé dans cet historique.
Pas d'audit linguistique général.

| Anomalie | Cause vérifiée | Correction japonaise |
| --- | --- | --- |
| 감기약 / 소화제 | Même source française « Utile pour demander un traitement simple. », donc même clé. P0 avait remplacé cette clé par une explication regroupant les deux médicaments. | Clés distinctes par identité coréenne. 감기약 : `風邪薬` / `風邪の症状を和らげる薬です。` ; 소화제 : `消化薬` / `消化を助ける薬です。` (anciennement `胃腸薬`). |
| Étape 29 et bilan Q19, `meaning-bread-only` | La traduction du stimulus existait déjà. Mais `formatPromptBlock` ajoutait des guillemets autour d'un stimulus déjà cité ; `QuestionDisplay` découpait ensuite la chaîne pour les gloses, avant sa résolution i18n. La traduction exacte n'était donc jamais atteinte. | Résolution avant découpage, par identifiant du drill commun : `「빵만 있어요.」` puis `この文はどんな意味ですか？` à la place des guillemets français imbriqués et de `Quel sens exprime cette phrase ?`. |
| Bilan Q24, `honorific-si/repeat-respectfully` | La phase 4 résolvait les consignes par ID pour les étapes sources, mais `getA1ReviewSourceStage` exclut volontairement les exercices honorifiques propres au bilan. Repli sur une clé française partagée avec les promesses, d'où `相手への申し出・約束に合う -(으)ㄹ게요 を選びましょう。`. Le test antérieur comparait le résultat au même repli erroné. | Résolution par ID dans le catalogue honorifique existant : `相手に丁寧に聞き返す表現を選びましょう。`. En-tête de famille conservé. |

Les défauts sont reproductibles depuis les sources actuelles : une ancienne APK
n'est pas nécessaire pour les expliquer. La révision de l'APK installée sur le
téléphone n'a toutefois pas été vérifiée. Les sessions sauvegardées conservent
leurs questions françaises et leurs IDs ; les corrections s'appliquent au rendu,
sans migration ni remise à zéro. Les tests parcourent dix tentatives, puis
sérialisent et restaurent les questions avec le véritable normaliseur de
progression. La glose `빵` → `パン`, les réponses, les choix et les feedbacks sont
préservés. Les cartes de vocabulaire sont définies par l'écran, sans instantané
de texte localisé persistant.

Fichiers modifiés : les deux écrans `grammar/[stageId].tsx` et `voc/sante.tsx`,
les trois catalogues `grammarDrillsJapanese.ts`, `grammarReviewJapanese.ts`,
`vocabularyRegistryExtra.ts`, les résolveurs `grammarText.ts`, `vocabularyText.ts`,
les tests `test-grammar-localization.mjs`, `test-vocabulary-localization.mjs` et ce rapport.

Validation :

- `test:vocabulary` : 5/5 ; `test:grammar-localization` : 48/48.
- `test:grammar` : 110/110 ; `test:localization-paths` : 6/6.
- `npx tsc --noEmit` : réussi.
- `validate:i18n` : réussi, 15 namespaces vérifiés, 6 différés ; distribution japonaise toujours bloquée.
- `git diff --check` : réussi.
- Contrôle supplémentaire `test:i18n` : 72/73. L'unique échec porte sur une
  ancienne assertion de navigation de l'onboarding (`test-i18n-first-run.mjs:527`).
  L'écran et le test sont inchangés ; la même expression régulière échoue sur
  `git show HEAD:app/onboarding.tsx`. Échec préexistant, hors périmètre, conservé.

Aucune modification du design, des audios, de la romanisation, des données
françaises, du moteur de validation ou du verrou de distribution. Aucun APK
généré. Validation automatisée ; pas de nouvelle vérification sur Android réel.
