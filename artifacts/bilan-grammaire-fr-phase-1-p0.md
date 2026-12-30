# K-App · Grammaire FR · Phase 1 · Bilan du lot P0

**Les 15 anomalies étaient présentes sur la version de départ. Les 15 corrections ont été appliquées et vérifiées.** Aucune anomalie P1 ou P2 n’a été traitée. Les tests de Grammaire et TypeScript passent. Deux contrôles i18n globaux échouent à l’identique avant et après le lot.

- Rapport de référence [Audit éditorial des leçons 1 à 20](audit-editorial-grammaire-fr-phase-1.md)
- Version de départ `a6922bef0da239f528451b24c998a98435c8191b`
- Commit local `7161f678fd3a814d80172eedcb9546649202980b` sur `main`, sans envoi distant
- Le commit contient uniquement les corrections, leur raccordement à la localisation et les tests associés. Les deux rapports restent dans `artifacts/`, hors commit.

## Suivi individuel

Les numéros de ligne désignent le commit corrigé. Les lignes de feedback reprennent le motif qui suit le rappel du choix de l’élève. Ce rappel est inchangé. Pour FR-088, la première colonne de texte indique aussi le mot coréen auquel l’aide était rattachée. La validation porte sur le contenu et la résolution logicielle dans les deux langues.

| Anomalie | Leçon et cible | Avant | Texte final | Fichier et ligne | Dépendance japonaise | Validation |
|---|---|---|---|---|---|---|
| FR-008 | L01 · L’ordre de la phrase<br>`subject-omission.displayLabel` | RÉPLIQUE À COMPLÉTER | PHRASE À EXPRIMER | `data/grammar/practiceDrills.ts:332` | Libellé partagé déjà traduit par 言ってみよう. L15 garde 返答を完成させよう. | Validé · 4 choix |
| FR-020 | L02 · Dire ce que c’est<br>`student-batchim.prompt` | Tu te présentes : choisis la terminaison polie correcte. | Complète ta présentation avec la terminaison du registre poli courant en -요. | `data/grammar/practiceDrills.ts:346` | Consigne JA par identifiant, clé FR recalculée en L02 et en A1. | Validé · 4 choix + A1 |
| FR-021 | L02 · Dire ce que c’est<br>`doctor-vowel.prompt` | Tu identifies cette personne : choisis la terminaison polie correcte. | Au registre poli courant en -요, comment dis-tu que cette personne est médecin ? | `data/grammar/practiceDrills.ts:357` | Consigne JA par identifiant, clé FR recalculée en L02 et en A1. | Validé · 4 choix + A1 |
| FR-070 | L06 · Demander qui ou quoi<br>`what-object · 몇` | 몇 sert à demander un nombre, souvent devant un compteur comme 개. « 이거 몇예요? » ne demande pas naturellement la nature de l’objet : 이거 뭐예요? | 몇 sert à demander un nombre. Comme 몇 se termine par la consonne ㅊ, on ne peut pas y ajouter directement 예요. Pour savoir ce que c’est, demande 이거 뭐예요? | `lib/grammar/feedback.ts:444` | Réponse 몇, entrée japonaise de what-object conservée. | Validé · 4 choix |
| FR-088 | L07 · Dire ce qui existe<br>`subject-i-ga:friend-vowel` | 한국 → Corée | 한국어 → coréen (langue) | `data/grammar/vocabularyHints1to9.ts:17` | 한국어 → 韓国語 en L07 et en A1. 한국 → 韓国 reste en L04. | Validé · 4 choix + A1 |
| FR-136 | L09 · Parler au présent<br>`accès à present-actions` | Avant d’étudier la grammaire, découvre d’abord la structure de la phrase coréenne. | Apprends à dire ce que tu fais en ce moment ou tous les jours. | `app/(tabs)/grammar/index.tsx:421` | Nouvelle clé du hub reliée à la traduction existante, ancienne clé conservée. | Validé · FR et JA |
| FR-183 | L12 · Indiquer destination ou heure<br>`introduction` | 에 peut marquer un point vers lequel on se déplace ou un moment précis. Le verbe qui suit permet de savoir si 에 signifie « à destination de » ou « à telle heure ». | Pour savoir si 에 indique une heure ou une destination, regarde le mot qui précède la particule. Dans 세 시에 서울역에 가요, 세 시에 indique l’heure (« à trois heures ») et 서울역에 la destination (« à la gare de Séoul »). | `data/grammar/lessonGuides.ts:707` | Clé du guide recalculée, même introduction JA. | Validé · FR et JA |
| FR-207 | L13 · Exprimer l’appartenance<br>`my-ticket-employee · 내` | 내 표예요 signifie aussi « c’est mon billet », mais dans un registre familier. Tu parles à un contrôleur : préfère la forme polie 이건 제 표예요. | Dans 내 표예요, la terminaison -예요 est polie. Tu emploierais plutôt 내 avec un proche. Pour dire « mon billet » au contrôleur, préfère 제 dans 이건 제 표예요. | `lib/grammar/feedback.ts:895` | Réponse 내, entrée JA du billet conservée. | Validé · 4 choix |
| FR-208 | L13 · Exprimer l’appartenance<br>`my-passport-agent · 내` | 내 여권이에요 signifie bien « c’est mon passeport », mais s’emploie au registre familier. Face à un agent, utilise la forme polie 제 여권이에요. | Dans 내 여권이에요, la terminaison -이에요 est polie. Pour dire « mon » à un agent que tu ne connais pas, préfère 제 à 내, comme dans 제 여권이에요. | `lib/grammar/feedback.ts:905` | Réponse 내, entrée JA du passeport conservée. | Validé · 4 choix |
| FR-244 | L15 · Dire « ne pas »<br>`examples[1].parts[0].french` | étudiant + sujet | étudiant + particule 이 | `data/grammar/lessonGuides.ts:924` | Clé du guide recalculée, même segment JA 学生が. | Validé · FR et JA |
| FR-245 | L15 · Dire « ne pas »<br>`not-student · 가 아니에요` | 가 marque la négation de la copule après une voyelle. 학생 se termine par le 받침 ㅇ : 학생이 아니에요. | C’est 아니에요 qui exprime la négation. Devant 아니에요, 가 suit une voyelle et 이 suit une consonne finale. Comme 학생 se termine par ㅇ, dis 학생이 아니에요. | `lib/grammar/feedback.ts:1029` | Réponse 가 아니에요, résolution JA inchangée en L15 et en A1. | Validé · 4 choix + A1 |
| FR-297 | L17 · Commander une quantité<br>`memoryTip` | Avec un classificateur natif : 한·두·세·네 + 잔/명/개/장. Sans unité : 하나·둘·셋·넷. Pour une portion : 2인분, prononcé 이 인분. 첫 veut dire « premier ». | Pour compter à voix haute, dis 하나, 둘, 셋, 넷. Devant 잔, 명, 개 ou 장, dis 한, 두, 세, 네. Pour deux portions, dis 이 인분 (2인분). 첫 signifie « premier ». | `data/grammar/lessonGuides.ts:996` | Clé du guide recalculée, même astuce JA. | Validé · FR et JA |
| FR-298 | L17 · Commander une quantité<br>`portion-count · 개` | 삼겹살 2개 pourrait désigner deux articles ou paquets, non deux portions par personne. Pour deux portions de repas, dis 삼겹살 2인분 주세요. | 삼겹살 2개 peut désigner deux articles ou deux paquets. Pour commander deux portions au total, dis 삼겹살 2인분 주세요. | `lib/grammar/feedback.ts:1174` | Réponse 개, entrée JA de portion-count conservée. | Validé · 4 choix |
| FR-332 | L18 · Comprendre les nombres du quotidien<br>`mainRule` | Lis l’unité avant le nombre : 오천 원 = 5 000 wons, 십 분 = dix minutes, 3월 (삼월) = mars, 2호선 (이호선) = ligne 2. Pour 010, prononce chaque chiffre : 공일공 (0-1-0), pas un nombre entier. | Repère d’abord l’unité. À voix haute, dis le nombre puis l’unité. Compare 오천 원 (5 000 wons), 십 분 (dix minutes), 3월 (삼월, mars) et 2호선 (이호선, ligne 2). Dans un numéro de téléphone, lis chaque chiffre séparément. Ainsi, 010 se lit 공일공. | `data/grammar/lessonGuides.ts:1003` | Clé du guide recalculée, même règle JA. | Validé · FR et JA |
| FR-333 | L18 · Comprendre les nombres du quotidien<br>`formula.explanation` | 원 indique un prix, 분 une durée en minutes, 월 un mois et 호선 une ligne de métro. Pour 2호선, ne confonds pas avec 2번 출구 (sortie 2) ou 2번 버스 (bus n° 2). Pour 010, 공 se prononce « zéro » ; 영 existe aussi. | 원 désigne le won, 분 la minute, 월 le mois du calendrier et 호선 une ligne numérotée. Distingue 2호선 (ligne 2 du métro), 2번 출구 (sortie 2) et 2번 버스 (bus n° 2). Dans 010, le zéro se lit généralement 공. La lecture 영 est aussi possible. | `data/grammar/lessonGuides.ts:1007` | Clé du guide recalculée, même explication JA. | Validé · FR et JA |

## Décisions pédagogiques

Sept propositions sont reprises telles quelles (FR-008, 021, 136, 208, 244, 245 et 297). Les huit autres comportent les ajustements précisés ci-dessous.

- **FR-008** — L’élève choisit une réponse complète. Le libellé est fixé sur le seul exercice `subject-omission`. Le libellé par défaut reste disponible pour les répliques à trous de la leçon 15.
- **FR-020 et FR-021** — 입니다 est aussi une forme polie, de registre formel. Les deux consignes délimitent donc le registre en -요. Pour FR-020, l’ajout de « avec la terminaison » précise ce que l’élève doit compléter.
- **FR-070** — Le choix 몇 pose deux problèmes. Il porte sur le nombre et sa consonne finale empêche d’ajouter directement 예요. L’ajout de la lettre ㅊ permet au débutant de la repérer dans le bloc 몇.
- **FR-088** — La mention « sous 한국어 uniquement » de l’audit est une instruction de ciblage. L’élève voit « coréen (langue) » sous 한국어. La clé composée de la notion et de l’exercice évite d’étendre cette aide aux autres usages de `friend-vowel` en L02 et L04. Aucun stimulus coréen ni choix de réponse n’a changé.
- **FR-136** — Le bouton ouvre la leçon sur le présent. La description annonce des actions en cours ou habituelles. Le titre reste inchangé.
- **FR-183** — Un seul verbe peut accompagner les deux emplois de 에. La première phrase explique pourquoi regarder le mot précédent, puis l’exemple oppose l’heure à la destination.
- **FR-207 et FR-208** — La terminaison reste polie dans les deux exemples. Le choix du possessif dépend de l’interlocuteur. Pour FR-207, le texte nomme explicitement 제 dans la phrase proposée au contrôleur.
- **FR-244 et FR-245** — Dans 학생이 아니에요, l’étiquette identifie la particule sans attribuer à 학생 le rôle de sujet. Le feedback distingue le choix de 이 après ㅇ et le rôle de 아니에요 dans la négation.
- **FR-297 et FR-298** — 2인분 désigne deux portions en tout. Pour FR-298, la précision « une par personne » a été retirée. La commande ne fixe pas le partage du repas.
- **FR-332 et FR-333** — L’élève peut repérer l’unité avant de prononcer le nombre suivi de cette unité. FR-332 isole la lecture du numéro de téléphone dans un exemple distinct. FR-333 distingue la valeur du chiffre de sa lecture coréenne. « La lecture 영 est aussi possible » conserve la variante et la formulation attendue par les tests existants.

## Correspondances françaises et japonaises

- **Guides** — Dans `data/localized/grammarRegistry.ts`, `grammarCopyId()` associe le module à la chaîne française encodée. Le registre associe les champs du guide français à ceux de `grammarGuidesJapanese.ts`. Les cinq nouvelles chaînes ont été recherchées avec leur nouvelle clé puis comparées à la valeur japonaise d’origine. Les cinq valeurs sont identiques.
- **Écran d’accès** — Dans `data/localized/grammarRegistry.ts:843–844`, une entrée du module `hub` reprend la valeur japonaise existante de `SHARED_COPY`. L’ancienne correspondance reste disponible.
- **Exercices** — `lib/i18n/grammarText.ts` privilégie l’identité de l’exercice pour la consigne. Les deux nouvelles consignes de L02 et les anciennes consignes de sessions enregistrées retrouvent les mêmes entrées de `grammarDrillsJapanese.ts`. Pour FR-008, seul le libellé sélectionné change en japonais, de 返答を完成させよう à 言ってみよう. Ces deux traductions existaient déjà. Aucun texte de catalogue japonais n’a été réécrit.
- **Aides lexicales** — `lib/grammar/exercises.ts:127–131` cherche d’abord la clé spécifique, puis la clé ordinaire et enfin l’aide de l’exercice. `grammarVocabularyJapanese.ts` reconnaît aussi l’ancien indice 한국 dans une session de L07 enregistrée et affiche 韓国語. Aucune migration des sessions françaises déjà enregistrées n’a été effectuée. Elles peuvent conserver leurs anciennes chaînes jusqu’au renouvellement des questions.
- **Feedbacks** — Les cinq motifs modifiés ont été vérifiés avec le distracteur correspondant. `grammarFeedbackDisplay.ts` et `grammarFeedbackJapanese.ts` utilisent le contexte de la question et la réponse sélectionnée. Les textes japonais n’ont pas changé.
- **Révision générale A1** — Avec `grammarReviewJapanese.ts`, les exercices réutilisés retrouvent leur leçon d’origine. Quatre changements français apparaissent aussi en A1, les deux consignes de L02, l’aide de L07 et le feedback de FR-245. FR-008 devient un exercice de remise en ordre avec « PHRASE À FORMER ». Les quatre autres feedbacks de révision conservent leurs formulations propres. Aucun changement de résultat japonais en A1.

### Points japonais à examiner séparément

Aucune des 15 corrections n’a introduit de chaîne française dans les sorties japonaises testées. Les points ci-dessous demeurent hors du lot.

| Repère | Constat |
|---|---|
| FR-020 et FR-021 · `data/localized/grammarDrillsJapanese.ts:33–41` | Les consignes japonaises ne précisent pas le registre en -요. L’ambiguïté sur le degré de politesse subsiste. |
| FR-136 · `data/localized/grammarRegistry.ts` | La traduction conservée « 文法に入る前に、まず韓国語の文のしくみを見てみましょう。 » invite à découvrir la structure de la phrase alors que la destination est le présent. |
| FR-244 · `data/localized/grammarGuidesJapanese.ts:923–926` | « 学生が » et la mention de 主格助詞 peuvent suggérer une lecture de 학생 comme sujet. À examiner dans le cadre pédagogique japonais. |
| Libellé commun aux guides · `components/grammar/GrammarLessonGuide.tsx:317` | Risque antérieur reproduit par simulation logicielle. La chaîne complète « EXEMPLE 01 » donne « 例文 01 » dans `lib/i18n/grammarText.ts:95`. Lorsque `components/app-text.tsx:290` traite séparément « EXEMPLE » et le numéro, la règle ne reconnaît plus l’ensemble. « EXEMPLE 01 » peut rester en français. Aucune modification du composant partagé. |

## Contrôles effectués

La comparaison avant et après couvre **569 champs textuels de guides**, le texte d’accès à L09 et **115 exercices distincts** des leçons 1 à 20. Sur cinq tentatives de génération par leçon, les questions ont été dédupliquées par leçon, notion et exercice. Les **462 réponses** testées comprennent les choix corrects, les distracteurs et les permutations des exercices d’ordre. Pour la révision A1, douze tentatives de génération ont permis de vérifier **10 exercices** concernés ou témoins et **38 réponses** supplémentaires.

La comparaison a retrouvé les 15 changements attendus en leçon et les quatre reprises attendues en A1. Les identifiants générés, les options, les réponses attendues, la réussite ou l’échec de chaque réponse et le score correspondant sont inchangés. Les contrôles ponctuels de comparaison ont été exécutés hors dépôt. Les tests de non-régression sur le ciblage et la localisation figurent dans le commit.

| Commande | Avant | Après | Conclusion |
|---|---|---|---|
| `npm run test:grammar` | 110/110 | 110/110 | Réussi |
| `npm run test:grammar-localization` | 48/48 | 49/49 | Réussi, un nouveau test et des assertions renforcées |
| `npm run test:localization-paths` | 6/6 | 6/6 | Réussi |
| `npm run test:i18n` | 72/73 | 72/73 | Même échec hors Grammaire |
| `npm run validate:i18n` | 15 validés, 6 différés | 15 validés, 6 différés | Réussi selon le périmètre déclaré |
| `npm run validate:i18n:release-ja` | Bloqué | Bloqué | Même condition de publication |
| `npx --no-install tsc --noEmit --pretty false` | Réussi | Réussi | Aucune erreur TypeScript |
| `git diff --check`, contrôle de l’index et `git diff HEAD^ HEAD --check` | — | Réussi | Aucun défaut d’espacement signalé |

**Échecs préexistants.** Le test de `scripts/test-i18n-first-run.mjs:527` sur l’ouverture des missions guidées depuis le parcours initial échoue avec la même assertion de navigation avant et après le lot. La publication japonaise complète reste bloquée car `japaneseReleaseReady` n’est pas à `true`. Les six espaces de noms différés sont `navigation`, `premium`, `grammar`, `missions`, `speechFeedback` et `immersion`.

**Limites.** Les vérifications portent sur les sources, les fonctions de résolution et les scénarios automatisés. Aucune validation visuelle sur smartphone, aucune génération d’APK et aucun envoi distant. Les formulations signalées dans d’autres lots restent inchangées, y compris les autres mentions de 2인분 en L17.

## Fichiers du commit

| Fichier | Motif |
|---|---|
| `app/(tabs)/grammar/index.tsx` | FR-136, texte d’accès |
| `data/grammar/lessonGuides.ts` | FR-183, 244, 297, 332 et 333 |
| `data/grammar/practiceDrills.ts` | FR-008, 020 et 021 |
| `data/grammar/vocabularyHints1to9.ts` | FR-088, aide ciblée |
| `data/localized/grammarRegistry.ts` | FR-136, correspondance japonaise |
| `lib/grammar/exercises.ts` | FR-088, sélection de l’aide par notion et exercice |
| `lib/grammar/feedback.ts` | FR-070, 207, 208, 245 et 298 |
| `scripts/test-grammar-localization.mjs` | FR-008 et 136, libellés des leçons et de l’écran d’accès |
| `scripts/test-grammar-vocabulary-ja.mjs` | FR-088, distinction entre pays et langue et compatibilité des sessions sauvegardées |

Le contrôle du diff a confirmé ce périmètre de neuf fichiers, avec 51 lignes ajoutées et 19 supprimées. Aucun autre module, fichier audio, élément de design ou mécanisme de notation et de progression n’a changé.
