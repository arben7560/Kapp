# Grammaire coréenne · Cohérence FR/JA après la phase 1

**Version examinée** `e533b3bf272138719a8dc9fc4d690170ddc5f778` sur `main`. Référence éditoriale `2bbb1da4ec84b379a51a7881f9cfbc024880d8b7`. Contrôle en lecture seule. Les formulations proposées ci-dessous ne sont pas intégrées.

## Décision proposée

Traiter en premier **la décomposition de 학생이 아니에요** en L15. La phrase japonaise complète est juste, mais la lecture segment par segment suggère un sujet. Avant la prochaine série d’exercices, préciser le registre en L02 et retirer les indices qui donnent la solution en L13 et L16. Le seul problème de résolution reproduit concerne le libellé numéroté **EXEMPLE**.

| Décision après déduplication | Points |
|---|---:|
| Équivalence satisfaisante, y compris les cas déjà résolus | 25 |
| Adaptation linguistique légitime | 11 |
| Incohérence pédagogique | 16 |
| Erreur linguistique | 1 |
| Problème technique | 1 |
| **Total** | **54** |

**36 points à conserver, 17 anomalies de contenu japonais et 1 anomalie technique.** Pour les 18 interventions proposées, le total est de **1 P0, 9 P1 dont 1 technique, 8 P2**. Les P2 concernent une information utile qui se perd, sans bloquer la réponse. Les points communs à plusieurs exercices sont comptés une seule fois. La présence d’un écart après la phase 1 ne signifie pas que cette phase l’a créé.

### Index des interventions

| Priorité | Point | Origine | Objet |
|---|---|---|---|
| P0 | C31 | FR-244 | Identité niée |
| P1 | C08 | Sans ID · guide | En-têtes des exemples |
| P1 | C11 | FR-020, FR-021 | Registre de la copule |
| P1 | C22 | FR-136, FR-137 | Raccourci vers le présent |
| P1 | C25 | FR-188, FR-189, FR-194 | Limite temporelle et échéance |
| P1 | C29 | FR-213 | Possesseur du sac |
| P1 | C33 | FR-255, FR-256, FR-257, FR-258 | Négation d’identité ou absence |
| P1 | C39 | FR-277 | Commande adoucie |
| P1 | C45 | FR-334 | Passage aux nombres sino-coréens |
| P1 | C49 | FR-349 | Addition et accompagnement |
| P2 | C12 | FR-029 | Confirmer une identité |
| P2 | C16 | FR-070 | Choix de 몇 |
| P2 | C18 | FR-089 | Objectif de la leçon sur l’existence |
| P2 | C20 | FR-120 | Formule de localisation |
| P2 | C27 | FR-197, FR-198 | Variantes orales de destination |
| P2 | C30 | FR-227 | Lieu ou état des toilettes |
| P2 | C36 | FR-273 | Demande indirecte à la caisse |
| P2 | C46 | FR-336 | Valeur des unités de numération |

## Périmètre et preuves

- L’[audit initial](audit-editorial-grammaire-fr-phase-1.md) fixe le contexte et les identifiants. Le [P0](bilan-grammaire-fr-phase-1-p0.md) fournit les risques de sens et le premier signalement d’EXEMPLE. Le [P1-A](bilan-grammaire-fr-phase-1-p1-a.md) précise les aides, la carte du présent et les objectifs. Les 30 lignes marquées « Écart » du [P1-B](bilan-grammaire-fr-phase-1-p1-b.md) sont toutes reprises. Les [P1 transversales](bilan-grammaire-fr-phase-1-p1-transversal.md) et le [P2](bilan-grammaire-fr-phase-1-p2.md) complètent les libellés, les écarts principaux et les nuances signalées dans les tableaux.
- **78 identifiants distincts** répartis dans 52 points, auxquels s’ajoutent le libellé sans ID et un contrôle groupé des trois changements postérieurs sans ID. Les lignes voisines FR-189, 194, 276, 288 et 289 permettent de trancher les écarts entre guide, catalogue et retour affiché. Les occurrences répétées d’un même signalement ne gonflent pas le bilan. Les leçons 5, 10 et 11 ne portent aucun écart individuel retenu dans ces signalements. Le contrôle commun les couvre aussi.
- Consultation des documents de localisation du dépôt dans `docs/`, phases 9 à 12 (L01–20), 17 (A1) et 18 (audit japonais de l’accueil). La phase 11 documente l’ancien partage des consignes de négation, la phase 17 les exercices composés et la phase 18 le choix de 名詞 plutôt que N. Aucune autre livraison autonome de l’audit linguistique japonais identifiée dans les fichiers disponibles. L’historique local antérieur à la phase française est limité.
- Le passage de la référence à la version actuelle ne change dans le code que trois retours français de L02. Le commit de documentation ajoute les six rapports. Vérification mécanique des emplacements antérieurs et des libellés communs. Les 393 corrections restent présentes et FR-283 reste conservé. Pas de nouvelle relecture linguistique exhaustive des corrections stylistiques.

### Résolution et limites

| Contrôle | Constat |
|---|---|
| Registre | `data/localized/grammarRegistry.ts:882–914,1082–1280,1282–1290`. La clé incorpore le module et la source française encodée par `grammarCopyId()`. Les guides sont appariés par champ et position. Une nouvelle valeur japonaise doit rester cohérente entre la carte, la leçon et les alias pertinents. |
| Questions | `lib/i18n/grammarText.ts:19–52,57–94` et `app/(tabs)/grammar/[stageId].tsx:1152–1157`. Consigne par identifiant, puis recours au registre. L’origine du concept est retrouvée en A1. Les anciennes consignes reconnues par ID peuvent donc prendre une future version japonaise sans modifier la session. |
| Retours | `[stageId].tsx:1327–1336,1369–1385,1523–1528`, `data/localized/grammarFeedbackDisplay.ts:16–34,77–110`. En japonais, le retour spécifique prime. L’explication de la question sert de secours. En français, elle suit l’amorce pour L01–14 et A1, ou y est intégrée ensuite (ligne 339). Un contenu du catalogue n’est pas nécessairement lu après la réponse. |
| A1 | `data/localized/grammarReviewJapanese.ts:412–470`. 115 exercices ordinaires et 109 de révision contrôlés techniquement, dont 105 reprises et quatre compositions de contrôle (destination, transport, eau, café et eau). Les séries de L12 et L16 ne sont pas reprises telles quelles. Cinq tentatives par leçon et trente de révision, dédupliquées par notion et exercice. « A1 » désigne un réemploi constaté, « composé » l’absence de reprise directe. Les exercices d’ordre ont leur propre traitement. |
| Branches et tests | 462 réponses ordinaires et 450 de révision avec permutations des exercices d’ordre. Contrôles de résolution, d’absence de texte latin français dans les sorties japonaises testées et de cohérence des verdicts. 658 champs de guides, parcours et notions contrôlés automatiquement. `npm run test:grammar-localization` réussi, 53/53. Ces contrôles ne prouvent pas la qualité linguistique. |
| Reprise | Comparaison des consignes, blocs d’affichage, aides et explications aux instantanés locaux précédant P0, P1-A, P1-B et P2 (125, 220, 224 et 224 questions qui se recoupent). Résolutions japonaises identiques aux références de chaque jeu. Les anciens textes français sérialisés ne sont pas migrés. Le maintien d’un ancien rendu ne garantit pas sa qualité. |
| Composants communs | L01–20 et A1. Les 146 couples leçon-score de zéro au maximum donnent le bon compteur et le bon bilan. Simulation des expressions JSX du guide avec TypeScript, React.Children et la résolution par enfant. Aucun essai visuel, audio ou de restauration sur appareil. Aucun APK. |

**Reproduction d’EXEMPLE.** `components/grammar/GrammarLessonGuide.tsx:317` produit le texte et son numéro séparément. `components/app-text.tsx:83–92,290–292` et `lib/i18n/ContentLocalizationProvider.tsx:39–59` traitent les chaînes une par une. La simulation reproduit **44 en-têtes en français pour L01–20 et 4 en A1**. La chaîne entière donne déjà « 例文 01 ». Le compteur de la ligne 288 ne fuit pas en français grâce à la clé plurielle (R:406), même si « 2 例文 » diffère de « 例文 2つ ». Pour une future intervention, transmettre l’en-tête numéroté complet en un seul enfant à la règle existante. Ne pas modifier le composant de texte commun. Tester le chemin JSX, pas seulement la chaîne entière. Aucune correction de catalogue nécessaire pour le singulier numéroté.

## Fiches de comparaison

Chaque fiche regroupe une fonction pédagogique. Les lignes citent les champs concernés, sans le préfixe générique de rappel du choix. Le repère coréen montre le stimulus ou un exemple de la structure. La flèche indique la réponse attendue. Pour une erreur, le choix testé figure dans la cible. Les citations de catalogue secondaire sont identifiées séparément.

**Repères de fichiers** dans `data/localized/` pour les renvois abrégés du commentaire. G désigne `grammarGuidesJapanese.ts`, D `grammarDrillsJapanese.ts`, F `grammarFeedbackJapanese.ts` et R `grammarRegistry.ts`. Les numéros de ligne sont ceux de la version examinée. Les éventuelles corrections et leurs traductions suivent l’ordre des lignes, sauf mention d’une branche précise.

### C01 · Commun · Décomposition

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-001<br>Décomposition | Repère le rôle de chaque groupe de mots | 一つひとつの役割を確かめよう | `components/grammar/GrammarLessonGuide.tsx:284`<br>`data/localized/grammarRegistry.ts:391`<br>Partagé |

Les groupes sont déjà séparés en cartes. 一つひとつ renvoie sans ambiguïté aux morceaux de la phrase dont on cherche le rôle.

### C02 · Commun · Compteur et bilan

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-002<br>Score | 0 réponse correcte · 0 réponse correcte sur 5. | 0問正解 · 5問中0問正解 | `app/(tabs)/grammar/[stageId].tsx:82–84,1093,1448`<br>`lib/i18n/grammarText.ts:129–132`<br>Partagé |

問 compte les questions. Aucun accord en nombre à reproduire en japonais. Le nombre de bonnes réponses et le total restent distincts.

### C03 · Commun · Correction après erreur

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-003<br>Après erreur | RÉPONSE ATTENDUE | この問題の正解 (leçons) · 正解 (A1) | `app/(tabs)/grammar/[stageId].tsx:1373`<br>`data/localized/grammarRegistry.ts:434–435,882`<br>Partagé · F selon le choix |

Le cadre limite 正解 au corrigé de la question. En révision aussi, la solution dépend de la consigne. Si deux registres sont possibles, il faut préciser la consigne en amont, pas renommer ce cadre.

### C04 · Commun · Méthode en trois étapes

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-004<br>Étapes | Suis ces trois étapes | ３つの手順で組み立てよう | `components/grammar/GrammarLessonGuide.tsx:240`<br>`data/localized/grammarRegistry.ts:388`<br>Partagé |

手順 explicite la succession des opérations. Le nombre correspond aux trois étapes du guide.

### C05 · Commun · Erreurs fréquentes

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-005<br>Erreurs | Compare chaque erreur avec sa correction | 間違いやすい形と正しい形を比べよう | `components/grammar/GrammarLessonGuide.tsx:407`<br>`data/localized/grammarRegistry.ts:394`<br>Partagé |

Les deux colonnes donnent déjà la forme à éviter et sa correction. 比べよう invite à les comparer sans jugement sur l’élève.

### C06 · Commun · Accès à l’explication

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-006<br>Accès au guide | Tu peux revoir l’explication à tout moment pendant les exercices sans perdre ta progression. | 解説はミニレッスンで確認できます。練習の途中で見直しても、続きから再開できます。 | `app/(tabs)/grammar/[stageId].tsx:1026`<br>`data/localized/grammarRegistry.ts:413`<br>Partagé |

ミニレッスン indique où retrouver la règle et 続きから再開できます confirme que la reprise se fait au même point.

### C07 · Commun · Bilan en pourcentage

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-007<br>Bilan | TAUX DE RÉUSSITE | 正答率 | `app/(tabs)/grammar/[stageId].tsx:1458`<br>`data/localized/grammarRegistry.ts:454`<br>Partagé · [stageId].tsx:1410–1412 |

正答率 désigne précisément la proportion de réponses justes. Le pourcentage repose sur le score divisé par le nombre de questions.

### C08 · Commun · En-têtes des exemples

**Problème technique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| Sans ID · guide<br>Exemple numéroté | EXEMPLE 01 | EXEMPLE 01 | `components/grammar/GrammarLessonGuide.tsx:317`<br>`lib/i18n/grammarText.ts:95–96`<br>Partagé |

Le JSX fournit deux enfants. Le fournisseur retire les espaces de bord, cherche EXEMPLE seul puis restaure l’espace. La règle numérotée ne reçoit jamais la chaîne complète. La clé plurielle ne couvre pas le singulier.

**Rendu JA attendu avec la règle existante**　例文 01

**Sens en français**　Exemple 01

### C09 · L01 · Répondre sans répéter le sujet

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-008<br>subject-omission.displayLabel<br>« Je vais à l’école. » → 학교에 가요. | PHRASE À EXPRIMER | 言ってみよう | `data/grammar/practiceDrills.ts:332`<br>`data/localized/grammarRegistry.ts:421`<br>Libellé partagé · ordre en A1 |

言ってみよう invite à produire une réplique complète. La consigne et les choix indiquent comment répondre. En A1, la tâche devient une remise en ordre. Le libellé à trou de L15 n’est pas à réutiliser ici.

### C10 · L01 · Ordre de la phrase

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-018<br>commonMistakes[0].correction<br>커피를 마셔요 | Dans « Je bois du café », le verbe précède l’objet. En coréen, place ici l’objet 커피를 avant le verbe 마셔요. | 커피를 の 를 や 집에 の 에 を見て、それぞれの役割を確かめましょう。動詞は最後です。 | `data/grammar/lessonGuides.ts:100`<br>`data/localized/grammarGuidesJapanese.ts:60`<br>Appariement du guide |

Le japonais place lui aussi normalement l’objet avant le verbe. Pour un japonophone, identifier les marques 를 et 에 puis le verbe final est plus utile que de transposer la comparaison avec le français.

### C11 · L02 · Registre de la copule

**Incohérence pédagogique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-020<br>student-batchim.prompt<br>« 학생__. » → 이에요 | Complète ta présentation avec la terminaison du registre poli courant en -요. | 丁寧な語尾を選んで自己紹介を完成させましょう。 | `data/grammar/practiceDrills.ts:346`<br>`data/localized/grammarDrillsJapanese.ts:35`<br>Consigne par identifiant · A1 · F:30 |
| FR-021<br>doctor-vowel.prompt<br>« 의사__. » → 예요 | Au registre poli courant en -요, comment dis-tu que cette personne est médecin ? | その人が医者だと伝えるとき、どの語尾を使いますか？ | `data/grammar/practiceDrills.ts:357`<br>`data/localized/grammarDrillsJapanese.ts:40`<br>Consigne par identifiant · A1 · F:35 |

Dans les deux listes, 입니다 est grammatical et poli, comme 이에요 ou 예요. Ni la rencontre ni la profession ne suffisent à exclure le style formel. Les retours après 입니다 le reconnaissent déjà (F:30,35). Le critère doit précéder le choix, y compris en A1.

**Proposition JA**　① 普段の会話で使う丁寧な言い方（ヘヨ体）で、自己紹介を完成させましょう。② 普段の会話で使う丁寧な言い方（ヘヨ体）で、その人が医者だと伝えましょう。

**Sens en français**　① Complète ta présentation au registre poli courant (style en -요). ② Dis que cette personne est médecin dans ce même registre.

### C12 · L02 · Confirmer une identité

**Incohérence pédagogique · P2**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-029<br>friend-vowel.prompt<br>« 친구__. » → 예요 | Choisis la terminaison polie pour confirmer que c’est ton ami. | 友達を紹介する、日常の丁寧な語尾を選びましょう。 | `data/grammar/practiceDrills.ts:379`<br>`data/localized/grammarDrillsJapanese.ts:50`<br>Consigne par identifiant · A1 · D:49 |

Le contexte demande 「この人は友達ですか？」. 紹介する annonce une présentation spontanée. Le choix reste identifiable, mais le but de la réplique change. La négation est déjà bien traitée en F:45.

**Proposition JA**　「友達ですか？」と聞かれました。「はい、友達です」と答えるときの丁寧な語尾を選びましょう。

**Sens en français**　On te demande si c’est ton ami. Choisis la terminaison polie pour répondre « Oui, c’est mon ami ».

### C13 · L03 · Accepter une proposition

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-036<br>good-daily · 좋다<br>« 좋다 → ? » → 좋아요 | convenir, plaire | 良い | `data/grammar/vocabularyHints1to9.ts:23`<br>`data/localized/grammarVocabularyJapanese.ts:197`<br>Aide par mot · A1 |

良い donne le sens de dictionnaire de 좋다. Le contexte du restaurant explicite déjà l’accord par 「いいですね」. Il serait réducteur d’imposer cette seule valeur à une aide partagée.

### C14 · L03 · Présent poli courant

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-039<br>eat-daily.correct<br>« 먹다 → ? » → 먹어요 | Oui, 먹어 devient 먹어요 quand tu ajoutes la marque de politesse 요. | 먹다 のヘヨ体は 먹어요。今食べていることを同僚に丁寧に伝える場面に合っています。 | `app/(tabs)/grammar/[stageId].tsx:298`<br>`data/localized/grammarFeedbackJapanese.ts:1180`<br>Retour par exercice et choix · A1 |
| FR-040<br>go-daily.correct<br>« 가다 → ? » → 가요 | Oui, en ajoutant 요 à 가, tu obtiens la forme polie 가요. | そう、가요 です。가다 のヘヨ体で、行き先を丁寧に伝えられます。 | `app/(tabs)/grammar/[stageId].tsx:301`<br>`data/localized/grammarFeedbackJapanese.ts:1181`<br>Retour par exercice et choix · A1 |

Le retour valide la forme et son emploi dans une conversation. ヘヨ体 est un repère pertinent pour le public japonais. Le français isole en plus 요, sans qu’il faille généraliser cet ajout à la forme du dictionnaire.

### C15 · L04 · Contraste ou reprise du thème

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-048<br>coffee-vowel.context<br>« 커피__ 안 마셔요. » → 는 | Tu bois du thé et de l’eau. Le café, tu n’en bois pas. | ほかの飲み物は飲みますが、コーヒーは飲みません。コーヒーを対比します。 | `data/grammar/practiceDrills.ts:599`<br>`data/localized/grammarDrillsJapanese.ts:99`<br>Texte et alias historique · A1 |
| FR-053<br>today-batchim.context<br>« 오늘__ 쉬어요. » → 은 | D’habitude, tu travailles. Aujourd’hui, tu te reposes. | ほかの日とは違って、今日は休みます。「今日」を話題にして伝えましょう。 | `data/grammar/practiceDrills.ts:588`<br>`data/localized/grammarDrillsJapanese.ts:94`<br>Texte et alias historique · A1 |
| FR-054<br>friend-vowel.context<br>« 친구__ 한국 사람이에요. » → 는 | Vous parlez déjà de ton ami. Tu ajoutes qu’il est coréen. | さっき話していた友達について、韓国人だと説明します。「誰が韓国人？」への答えではありません。 | `data/grammar/practiceDrills.ts:621`<br>`data/localized/grammarDrillsJapanese.ts:109`<br>Texte et alias historique · A1 |

Pour le café, ほかの飲み物 suffit à établir le contraste. Pour aujourd’hui, ほかの日 évite de supposer une activité professionnelle. Pour l’ami, la précision sur « qui ? » distingue thème connu et sujet nouveau. Aucune particule à sélectionner n’est donnée telle quelle.

### C16 · L06 · Choix de 몇

**Incohérence pédagogique · P2**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-070<br>what-object · 몇<br>« 이거 __예요? » → 뭐 | 몇 sert à demander un nombre. Comme 몇 se termine par la consonne ㅊ, on ne peut pas y ajouter directement 예요. Pour savoir ce que c’est, demande 이거 뭐예요? | 몇 は数を尋ねるときに使います。品物が何なのか知りたいときは、이거 뭐예요? が自然です。 | `lib/grammar/feedback.ts:444`<br>`data/localized/grammarFeedbackJapanese.ts:137`<br>Retour par exercice et choix · A1 |

La différence de sens entre nombre et identité est juste. Le cadre comporte déjà 예요. Le débutant pourrait croire que 몇예요 est bien formé pour demander un nombre. La finale ㅊ explique la seconde difficulté.

**Proposition JA**　몇 は数を尋ねる言葉です。パッチムが ㅊ なので、そのまま 예요 は付けられません。品物が何かを聞くなら 이거 뭐예요? と言います。

**Sens en français**　몇 sert à demander un nombre. Sa consonne finale ㅊ empêche d’y ajouter directement 예요. Pour savoir ce qu’est l’objet, demande 이거 뭐예요?

### C17 · L07 · Langue et pays

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-088<br>friend-vowel · 한국어<br>« 친구__ 한국어를 공부해요. » → 가 | coréen (langue) | 韓国語 | `data/grammar/vocabularyHints1to9.ts:17`<br>`data/localized/grammarVocabularyJapanese.ts:150,232–238`<br>Aide par mot · A1 |

Le nom complet 한국어 est bien associé à 韓国語. La reprise des anciennes aides sous 한국 est limitée à ce contexte. En L04, 한국 conserve le sens de pays.

### C18 · L07 · Objectif de la leçon sur l’existence

**Incohérence pédagogique · P2**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-089<br>existence.communicativeGoal<br>시간이 없어요 / 버스가 와요 | Marquer le sujet avec 이 ou 가 et dire si quelque chose est disponible | 人や物、時間の有無を伝える | `data/grammar/stages.ts:238`<br>`data/localized/grammarRegistry.ts:91`<br>Étape et accueil |

L’introduction G:383 et la formule G:387 enseignent déjà 이／가, mais l’objectif ne prépare pas aux exercices sur le sujet d’une action, dont 버스가 와요. La carte peut annoncer les deux usages.

**Proposition JA**　이／가 で主語を示し、있어요／없어요 で人や物の有無を伝える

**Sens en français**　Marquer le sujet avec 이 ou 가 et indiquer la présence ou l’absence de quelqu’un ou de quelque chose avec 있어요 ou 없어요.

### C19 · L07 · Manque de temps

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-118<br>time-batchim.correct<br>« 시간__ 없어요. » → 이 | Oui, 시간이 없어요 signifie ici « je n’ai pas le temps ». | はい、시간이 없어요. です。시간 はパッチム ㄴ で終わるため、이 が付きます。 | `app/(tabs)/grammar/[stageId].tsx:212`<br>`data/localized/grammarFeedbackJapanese.ts:1207`<br>Retour par exercice et choix · A1 |

Le contexte fixe le sens de 시간이 없어요. Le retour japonais s’attache au choix évalué, 이 après ㄴ. Il apporte le critère utile sans refaire la traduction.

### C20 · L08 · Formule de localisation

**Incohérence pédagogique · P2**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-120<br>location-e.form<br>학교에 있어요 | nom de lieu + 에 + 있어요 | 名詞＋에 있어요 | `data/grammar/concepts.ts:193`<br>`data/localized/grammarRegistry.ts:550,859–860`<br>Formule et accueil |

名詞 seul peut aussi désigner l’objet à situer. Le guide précise déjà 場所 (G:445–448). Reporter cette restriction dans le raccourci de la carte et de la leçon, en gardant la notation japonaise issue du précédent audit.

**Proposition JA**　場所を表す名詞＋에＋있어요

**Sens en français**　Nom désignant un lieu + 에 + 있어요.

### C21 · L08 · Personnes et objets

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-134<br>locate-thing.title<br>친구가 카페에 있어요 | Situer une personne ou un objet | 人や物の場所を伝える | `data/grammar/stages.ts:253`<br>`data/localized/grammarRegistry.ts:95`<br>Étape et accueil |

人や物 couvre déjà les deux types de référents que l’on situe avec 있어요. L’élargissement du titre français rejoint le titre japonais.

### C22 · L09 · Raccourci vers le présent

**Incohérence pédagogique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-136<br>Description<br>먹어요 / 공부해요 | Apprends à dire ce que tu fais en ce moment ou tous les jours. | 文法に入る前に、まず韓国語の文のしくみを見てみましょう。 | `app/(tabs)/grammar/index.tsx:421`<br>`data/localized/grammarRegistry.ts:340,851–852`<br>Accueil · index.tsx:220 |
| FR-137<br>Raccourci<br>먹어요 / 공부해요 | Commencer par le présent | 簡単な文から始める | `app/(tabs)/grammar/index.tsx:420`<br>`data/localized/grammarRegistry.ts:339,853–854`<br>Accueil · index.tsx:412 |

Le clic ouvre present-actions (index.tsx:220) et le lecteur d’écran reprend le titre (ligne 412). Ni le titre ni la description ne permettent de prévoir la destination. Ne changer que les correspondances du raccourci, sans réaffecter les anciennes clés générales.

**Proposition JA**　① 今していることや、ふだんすることを韓国語で言ってみましょう。② 現在形から始めよう

**Sens en français**　① Apprends à dire en coréen ce que tu fais maintenant ou d’habitude. ② Commencer par le présent.

### C23 · L09 · Former le présent et distinguer les temps

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-145<br>eat-present.explanation<br>« 먹다 → ? » → 먹어요 | La voyelle ㅓ de 먹- explique le choix de -어요. Compare 먹어요 (« je mange »), 먹었어요 (« j’ai mangé ») et 먹을 거예요 (« je vais manger »). | そうです。먹다 の語幹の母音は ㅓ。だから 먹어요 とヘヨ体に活用します。<br>**Secours D:251** 먹다 は語幹に ㅓ があるので、어요 を付けて 먹어요。먹었어요 は過去形、먹을 거예요 は未来の表現です。 | `data/grammar/practiceDrills.ts:984`<br>`data/localized/grammarFeedbackJapanese.ts:1225`<br>Retour de réussite · A1 |
| FR-147<br>go-present.explanation<br>« 가다 → ? » → 가요 | 가- et -아요 se contractent en 가요 (« j’y vais »). Compare avec 갔어요 (« j’y suis allé(e) ») et 갈 거예요 (« j’irai »). | いいですね。가＋아요 が縮約して 가요。現在形の作り方が分かっています。<br>**Secours D:256** 가다 の語幹 가- に 아요 を付けると、母音が縮約して 가요 になります。갔어요 は過去形、갈 거예요 は未来の表現です。 | `data/grammar/practiceDrills.ts:995`<br>`data/localized/grammarFeedbackJapanese.ts:1226`<br>Retour de réussite · A1 |
| FR-148<br>drink-present.explanation<br>« 마시다 → ? » → 마셔요 | Dans 마셔요 (« je bois »), ㅣ et ㅓ se contractent en ㅕ. Ici, tu décris une habitude. Compare avec 마셨어요 (« j’ai bu ») et 마실 거예요 (« je boirai »). | はい、마셔요 です。마시＋어요 が縮約する形ですね。よくできています。<br>**Secours D:261** 마시다 → 마셔요 は、마시- に 어요 が付いて ㅣ＋ㅓ が ㅕ に縮約する形です。마셨어요 は過去形、마실 거예요 は未来の表現です。 | `data/grammar/practiceDrills.ts:1006`<br>`data/localized/grammarFeedbackJapanese.ts:1227`<br>Retour de réussite · A1 |
| FR-149<br>study-present.explanation<br>« 공부하다 → ? » → 공부해요 | Avec 하다 → 해요, tu obtiens 공부해요 (« j’étudie »). Compare avec 공부했어요 (« j’ai étudié ») et 공부할 거예요 (« je vais étudier »). | そのとおり。공부하다 は 공부해요。하다→해요 の活用を使えています。<br>**Secours D:266** 공부하다 は 하다 の部分が 해요 に変わるので 공부해요。공부했어요 は過去形、공부할 거예요 は未来の表現です。 | `data/grammar/practiceDrills.ts:1017`<br>`data/localized/grammarFeedbackJapanese.ts:1228`<br>Retour de réussite · A1 |
| FR-150<br>read-present.explanation<br>« 읽다 → ? » → 읽어요 | La voyelle ㅣ de 읽- explique le choix de -어요. Compare 읽어요 (« je lis »), 읽었어요 (« j’ai lu ») et 읽을 거예요 (« je vais lire »). | ここは 읽어요 ですね。語幹の母音が ㅣ なので 어요 を選びます。<br>**Secours D:271** 읽다 の語幹の最後の母音は ㅣ なので 어요 を付け、읽어요 となります。읽었어요 は過去形、읽을 거예요 は未来の表現です。 | `data/grammar/practiceDrills.ts:1028`<br>`data/localized/grammarFeedbackJapanese.ts:1229`<br>Retour de réussite · A1 |

Le succès japonais rappelle respectivement ㅓ, la contraction de 가, celle de 마시, 하다 → 해요 et ㅣ. Les comparaisons passé et futur figurent dans D et les temps erronés ont leurs retours propres. Ne pas imposer trois traductions à chaque succès.

### C24 · L12 · Heure et destination avec 에

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-183<br>introduction<br>세 시에 서울역에 가요 | Pour savoir si 에 indique une heure ou une destination, regarde le mot qui précède la particule. Dans 세 시에 서울역에 가요, 세 시에 indique l’heure (« à trois heures ») et 서울역에 la destination (« à la gare de Séoul »). | 韓国語の 에 は、行き先を示す「〜に／へ」と、時刻を示す「〜に」の両方に使えます。動詞や名詞を見れば、どちらの意味か分かります。 | `data/grammar/lessonGuides.ts:707`<br>`data/localized/grammarGuidesJapanese.ts:696`<br>Appariement du guide |

Le japonais invite à observer le nom et le verbe, sans affirmer que le verbe suffit. Le parcours donne déjà 세 시에 서울역에 가요 et les deux emplois figurent dans la formule G:698–700. Les équivalents に et へ sont utiles.

### C25 · L12 · Limite temporelle et échéance

**Incohérence pédagogique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-188<br>steps[2].explanation<br>두 시에 친구를 만나요 | 두 시부터 signifie « à partir de deux heures » et 학교까지 와요 « venir jusqu’à l’école ». Avec 일어나요 (« se lever »), 여덟 시까지 signifie « au plus tard à huit heures ». Compare avec la particule d’objet 을/를. Dans 두 시에 친구를 만나요, 를 marque la personne que tu retrouves et 에 indique l’heure. | 두 시부터 は「２時から」、여덟 시까지 は「８時まで」。학교까지 와요. は「学校まで来ます」。特定の時刻や目的地を表す 에 とは意味が違います。 | `data/grammar/lessonGuides.ts:729`<br>`data/localized/grammarGuidesJapanese.ts:713`<br>Appariement du guide |
| FR-189<br>commonMistakes[1].correction<br>여덟 시까지 일어나요 | Compare 두 시에 (« à deux heures ») et 두 시부터 (« à partir de deux heures »). 여덟 시까지 peut signifier « jusqu’à huit heures » ou, avec 일어나요, « au plus tard à huit heures ». | ２時に会うなら 두 시에、２時からなら 두 시부터、８時までなら 여덟 시까지。時間の意味に合わせて選びましょう。 | `data/grammar/lessonGuides.ts:759`<br>`data/localized/grammarGuidesJapanese.ts:759`<br>Appariement du guide |
| FR-194<br>morning-time.explanation<br>« 아침 여덟 시__ 일어나요. » → 에 | 아침 여덟 시에 일어나요 signifie « je me lève à huit heures du matin ». Avec 여덟 시까지 일어나요, tu te lèves au plus tard à huit heures. | はい、아침 여덟 시에 일어나요. です。「８時まで」ではなく「８時に」と正しく伝わります。<br>**Secours D:352** 아침 여덟 시에 일어나요. は「朝８時に起きます」。起きる時刻には 에 を付けます。여덟 시까지 일어나요. なら「８時までに起きます」という意味です。 | `data/grammar/practiceDrills.ts:971`<br>`data/localized/grammarFeedbackJapanese.ts:1250`<br>Retour de réussite · A1 composé |

８時まで convient pour une limite isolée. Avec 일어나요, événement ponctuel, on attend ８時までに. D:352 et le retour d’erreur F:344 l’expliquent déjà. Le succès F:1250 revient à まで. Harmoniser le contraste sans remplacer systématiquement まで. L’exemple avec 를 peut figurer dans l’étape.

**Proposition JA**　① 두 시부터 は「２時から」、학교까지 와요 は「学校まで来ます」。여덟 시까지 일어나요 は「８時までに起きます」。두 시에 친구를 만나요 では 에 は時刻、를 は会う相手を示します。② 여덟 시까지 は「８時まで」。여덟 시까지 일어나요 なら「８時までに起きます」。③ 正解です。여덟 시에 일어나요 は「８時に起きます」。８時までに起きるなら 여덟 시까지 일어나요 と言います。

**Sens en français**　① 두 시부터 signifie « à partir de deux heures », 학교까지 와요 « venir jusqu’à l’école », 여덟 시까지 일어나요 « se lever au plus tard à huit heures ». Dans 두 시에 친구를 만나요, 에 indique l’heure et 를 la personne rencontrée. ② 여덟 시까지 signifie « jusqu’à huit heures ». Avec 일어나요, « se lever au plus tard à huit heures ». ③ Bonne réponse. 여덟 시에 일어나요 signifie « je me lève à huit heures ». Pour dire « au plus tard à huit heures », emploie 여덟 시까지 일어나요.

### C26 · L12 · Consigne de destination

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-191<br>seoul-destination.prompt<br>« 서울__ 가요. » → 에 | Complète avec la particule de destination étudiée dans cette leçon. | ソウルを行き先として示す助詞を選びましょう。 | `data/grammar/practiceDrills.ts:930`<br>`data/localized/grammarDrillsJapanese.ts:331`<br>Consigne par identifiant · A1 composé |
| FR-193<br>school-destination.prompt<br>« 학교__ 와요. » → 에 | Utilise la particule de destination étudiée dans cette leçon pour dire que la personne vient à l’école. | 学校を到着先として示す助詞を選びましょう。 | `data/grammar/practiceDrills.ts:941`<br>`data/localized/grammarDrillsJapanese.ts:336`<br>Consigne par identifiant · A1 composé |

行き先 et 到着先 désignent précisément la fonction étudiée, distincte du départ et de la limite. Le japonais oriente vers la particule de destination sans la dévoiler. La nuance des variantes orales concerne le retour suivant.

### C27 · L12 · Variantes orales de destination

**Incohérence pédagogique · P2**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-197<br>seoul-destination · 을<br>« 서울__ 가요. » → 에 | On peut entendre 서울을 가요 à l’oral. Pour indiquer simplement la destination dans cet exercice, emploie 에 dans 서울에 가요. | 을 は「〜を」に近い目的格助詞です。ソウルへ行くという目的地には 서울에 가요. と 에 を付けます。 | `lib/grammar/feedback.ts:843`<br>`data/localized/grammarFeedbackJapanese.ts:324`<br>Retour par exercice et choix · A1 composé |
| FR-198<br>school-destination · 를<br>« 학교__ 와요. » → 에 | On peut aussi entendre 학교를 와요. Ici, on travaille la particule de destination 에, comme dans 학교에 와요. | 를 は目的語の助詞。「学校へ来る」の学校は行き先なので 학교에 와요. が合います。 | `lib/grammar/feedback.ts:848`<br>`data/localized/grammarFeedbackJapanese.ts:329`<br>Retour par exercice et choix · A1 composé |

Les retours indiquent correctement le modèle neutre en 에. Résumer 을／를 à l’objet masque les emplois oraux possibles avec certains verbes de déplacement. Citer les deux cas sans en faire des variantes librement interchangeables.

**Proposition JA**　① 会話では 서울을 가요 とも言います。ここでは行き先を 에 で示す形を練習しているので、서울에 가요 を選びましょう。② 会話では 학교를 와요 と言うこともあります。ここでは到着先に 에 を付けて 학교에 와요 とします。

**Sens en français**　① À l’oral, on entend aussi 서울을 가요. Ici, choisis 서울에 가요 pour t’entraîner à marquer la destination avec 에. ② On entend aussi 학교를 와요. Ici, marque l’arrivée avec 에 dans 학교에 와요.

### C28 · L13 · Possessif et politesse

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-207<br>my-ticket-employee · 내<br>« 이건 __ 표예요. » → 제 | Dans 내 표예요, la terminaison -예요 est polie. Tu emploierais plutôt 내 avec un proche. Pour dire « mon billet » au contrôleur, préfère 제 dans 이건 제 표예요. | 내 표 なら親しい人に話すときの「私のチケット」です。係員には丁寧な 제 표 を使いましょう。 | `lib/grammar/feedback.ts:895`<br>`data/localized/grammarFeedbackJapanese.ts:350`<br>Retour par exercice et choix · A1 |
| FR-208<br>my-passport-agent · 내<br>« __ 여권이에요. » → 제 | Dans 내 여권이에요, la terminaison -이에요 est polie. Pour dire « mon » à un agent que tu ne connais pas, préfère 제 à 내, comme dans 제 여권이에요. | 내 여권 は親しい人との会話に向く形です。係員に丁寧に示すなら 제 여권이에요. とします。 | `lib/grammar/feedback.ts:905`<br>`data/localized/grammarFeedbackJapanese.ts:360`<br>Retour par exercice et choix · A1 |
| FR-215<br>my-name-professor · 내<br>« __ 이름은 마크예요. » → 제 | 내 이름은 마크예요 est grammatical. La terminaison -예요 est polie, mais 내 est plus familier. Pour te présenter à ton professeur, préfère 제 dans 제 이름은 마크예요. | 내 이름 は親しい相手への「私の名前」です。先生には丁寧な 제 이름은 마크예요. が自然ですね。 | `lib/grammar/feedback.ts:900`<br>`data/localized/grammarFeedbackJapanese.ts:355`<br>Retour par exercice et choix · A1 |

Les trois retours rattachent 내 au lien avec l’interlocuteur et recommandent 제 au contrôleur, à l’agent et au professeur. Ils ne dénient pas la politesse de -예요 ou -이에요. G:765–769 distingue les possessifs. Inutile d’ajouter trois rappels identiques.

### C29 · L13 · Possesseur du sac

**Incohérence pédagogique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-213<br>friends-bag.context<br>« 친구__ 가방이에요. » → 의 | Tu expliques que le sac appartient à un ami. | かばんの持ち主は友達です。今回は「友達の」を 의 で明示する練習です。 | `data/grammar/practiceDrills.ts:1087`<br>`data/localized/grammarDrillsJapanese.ts:377`<br>Texte et alias historique · A1 · D:378, F:1257 |

La scène cite 의, une des quatre options, avant la réponse. La consigne donne déjà le lien avec の. Retirer seulement l’indice coréen de la scène, y compris dans le réemploi A1.

**Proposition JA**　このかばんは友達のものです。誰のかばんかを伝えましょう。

**Sens en français**　Ce sac appartient à ton ami. Dis à qui il appartient.

### C30 · L14 · Lieu ou état des toilettes

**Incohérence pédagogique · P2**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-227<br>where-toilet.explanation<br>« 화장실이 __예요? » → 어디 | « 화장실이 어디예요? » signifie « Où sont les toilettes ? » Pour demander dans quel état elles sont, tu pourrais dire 화장실이 어때요? | はい、어디 ですね。화장실이 어디예요? でトイレの場所を丁寧に尋ねられます。<br>**Secours D:386** 화장실이 어디예요? は「トイレはどこですか？」。場所を尋ねるので 어디。언제 は時、왜 は理由、어떻게 は方法や状態を聞く語です。 | `data/grammar/practiceDrills.ts:1098`<br>`data/localized/grammarFeedbackJapanese.ts:1260`<br>Retour de réussite · A1 |
| Branche liée · 어떻게 | 어떻게 demande « comment ». Pour demander l’état des toilettes, on dirait plutôt 화장실이 어때요? Ici, tu cherches le lieu : 화장실이 어디예요? | 어떻게 は「どうやって」「どんな状態で」などを尋ねます。「トイレはどこ？」なら 어디예요? です。 | `lib/grammar/feedback.ts:951`<br>`data/localized/grammarFeedbackJapanese.ts:379` |

Le succès est juste. En revanche, après 어떻게, F:379 décrit le sens sans expliquer pourquoi on ne peut pas compléter __예요 par 어떻게. Viser ce retour précis, pas le succès. D:386 n’est pas le texte de réussite normalement affiché.

**Proposition JA**　場所を聞くなら 화장실이 어디예요? です。トイレの様子を聞きたいときは 어떻게예요? ではなく、화장실이 어때요? と言います。

**Sens en français**　Pour demander où sont les toilettes, dis 화장실이 어디예요? Pour demander comment elles sont, dis 화장실이 어때요? et non 어떻게예요?

### C31 · L15 · Identité niée

**Erreur linguistique · P0**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-244<br>examples[1].parts[0].french<br>학생이 아니에요 | étudiant + particule 이 · identité niée | 学生が · 否定する名詞＋主格助詞 | `data/grammar/lessonGuides.ts:924`<br>`data/localized/grammarGuidesJapanese.ts:925–926`<br>Appariement du guide · G:922–930 |

La traduction de la phrase entière est juste. En revanche, découper 学生が puis 〜ではありません suggère une reconstruction fautive et 主格助詞 fait lire 학생 comme celui dont on parle. Dans cette analyse de 학생이 아니에요, c’est la qualité niée. Décrire la fonction devant 아니에요. Conserver deux libellés courts dans la carte de décomposition (GrammarLessonGuide.tsx:358–361). Le guide G:904 explique déjà le choix phonétique de 이.

**Proposition JA**　① 学生＋助詞 이　② 아니에요 で否定する名詞

**Sens en français**　① Étudiant + particule 이. ② Nom désignant ce que l’on nie avec 아니에요.

### C32 · L15 · Erreur 가 아니에요

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-245<br>not-student · 가 아니에요<br>« 학생__. » → 이 아니에요 | C’est 아니에요 qui exprime la négation. Devant 아니에요, 가 suit une voyelle et 이 suit une consonne finale. Comme 학생 se termine par ㅇ, dis 학생이 아니에요. | 학생 にはパッチム ㅇ があります。名詞の否定には 이 아니에요 を付けて 학생이 아니에요. とします。 | `lib/grammar/feedback.ts:1029`<br>`data/localized/grammarFeedbackJapanese.ts:429`<br>Retour par exercice et choix · A1 |

La finale ㅇ et le modèle 이 아니에요 suffisent pour rectifier le choix de 가. Le retour n’attribue pas à 이 la valeur négative. G:903–904 nomme explicitement 아니에요.

### C33 · L15 · Négation d’identité ou absence

**Incohérence pédagogique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-255<br>not-student.prompt<br>« 학생__. » → 이 아니에요 | Complète pour dire « Je ne suis pas étudiant. » | 名詞の最後の音に合わせて、이／가 아니에요 の形を選びましょう。 | `data/grammar/practiceDrills.ts:1216`<br>`data/localized/grammarDrillsJapanese.ts:436`<br>Consigne par identifiant · A1 |
| FR-256<br>not-doctor.prompt<br>« 의사__. » → 가 아니에요 | Complète pour dire « Je ne suis pas médecin. » | 名詞の最後の音に合わせて、이／가 아니에요 の形を選びましょう。 | `data/grammar/practiceDrills.ts:1227`<br>`data/localized/grammarDrillsJapanese.ts:440`<br>Consigne par identifiant · A1 |
| FR-257<br>not-coffee.prompt<br>« 커피__. » → 가 아니에요 | Complète pour dire « Ce n’est pas du café. » | 名詞の最後の音に合わせて、이／가 아니에요 の形を選びましょう。 | `data/grammar/practiceDrills.ts:1238`<br>`data/localized/grammarDrillsJapanese.ts:444`<br>Consigne par identifiant · A1 |
| FR-258<br>not-book.prompt<br>« 책__. » → 이 아니에요 | Complète pour dire « Ce n’est pas un livre. » | 名詞の最後の音に合わせて、이／가 아니에요 の形を選びましょう。 | `data/grammar/practiceDrills.ts:1249`<br>`data/localized/grammarDrillsJapanese.ts:448`<br>Consigne par identifiant · A1 |

Aucune scène n’accompagne ces quatre noms à trou. Le japonais livre les deux formes candidates et ne donne pas le message à exprimer. Cela écarte 없어요 par lecture de la consigne, sans comprendre la différence. Les anciens prompts communs documentés en phase 11 sont désormais dissociables par identifiant.

**Proposition JA**　① 「私は学生ではありません」と言ってみましょう。② 「私は医者ではありません」と言ってみましょう。③ 「これはコーヒーではありません」と伝えましょう。④ 「これは本ではありません」と伝えましょう。

**Sens en français**　① Dis « Je ne suis pas étudiant ». ② Dis « Je ne suis pas médecin ». ③ Dis « Ce n’est pas du café ». ④ Dis « Ce n’est pas un livre ».

### C34 · L15 · Distracteur 안 예요

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-261<br>not-doctor · 안 예요<br>« 의사__. » → 가 아니에요 | On ne met pas 안 devant 예요. Comme 의사 finit par la voyelle ㅏ, ajoute 가 puis 아니에요. Tu obtiens 의사가 아니에요 (« je ne suis pas médecin »). | 안 예요 というつなげ方では名詞を否定できません。「医者ではありません」なら 의사가 아니에요. です。 | `lib/grammar/feedback.ts:1035`<br>`data/localized/grammarFeedbackJapanese.ts:435`<br>Retour par exercice et choix · A1 |
| FR-263<br>not-book · 안 예요<br>« 책__. » → 이 아니에요 | On ne met pas 안 devant 예요. Comme 책 finit par la consonne ㄱ, ajoute 이 puis 아니에요. Tu obtiens 책이 아니에요 (« ce n’est pas un livre »). | 안 예요 では「本ではありません」という名詞の否定になりません。책이 아니에요. が合います。 | `lib/grammar/feedback.ts:1045`<br>`data/localized/grammarFeedbackJapanese.ts:445`<br>Retour par exercice et choix · A1 |

Le choix montre une confusion entre négation verbale et nominale. Le retour écarte 안 et donne la bonne construction. La finale du nom est traitée pour les erreurs de particule et dans G:904. Ce n’est pas une omission bloquante.

### C35 · L15 · Guillemets du stimulus

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-265<br>absence-vs-identity.stimulus<br>« Ce n’est pas mon sac. » → 제 가방이 아니에요. | Ce n’est pas mon sac. | 「これは私のかばんではありません。」 | `data/grammar/practiceDrills.ts:1254`<br>`data/localized/grammarDrillsJapanese.ts:452`<br>Texte et alias historique · A1 |

Le nouveau rendu ne contient qu’une paire de guillemets. La traduction japonaise nie l’appartenance au locuteur, sans suggérer l’absence du sac. Conserver la clé historique, y compris pour les anciennes questions à ponctuation doublée.

### C36 · L16 · Demande indirecte à la caisse

**Incohérence pédagogique · P2**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-273<br>commonMistakes[2].correction<br>봉투 있어요? / 봉투 주세요 | Avec « 봉투 있어요? », tu demandes si le magasin a des sacs. La caissière peut comprendre que tu en voudrais un. Pour en demander un directement, dis 봉투 주세요. | 봉투 있어요? は有無の確認、봉투 주세요. は袋を受け取る依頼です。 | `data/grammar/lessonGuides.ts:961`<br>`data/localized/grammarGuidesJapanese.ts:1007`<br>Appariement du guide |
| Branche liée · 봉투 있어요? | Cette question est naturelle pour vérifier si le magasin a des sacs ; elle peut même servir de demande indirecte. Mais ici, tu dois demander directement qu’on t’en donne un : 봉투 주세요. | 봉투 있어요? は「袋はありますか？」と在庫を聞いています。袋をもらう依頼なら 봉투 주세요. にしましょう。 | `lib/grammar/feedback.ts:1094`<br>`data/localized/grammarFeedbackJapanese.ts:471` |

La différence entre disponibilité et demande directe est exacte. Il manque la lecture pragmatique de la question, naturelle à la caisse. Le retour après 봉투 있어요? (F:471) est à aligner sur le même principe. Garder la demande directe comme cible.

**Proposition JA**　봉투 있어요? は「袋はありますか？」です。レジでは、袋が欲しいという気持ちが伝わることもあります。直接頼むなら 봉투 주세요 と言いましょう。

**Sens en français**　봉투 있어요? signifie « Avez-vous des sacs ? ». À la caisse, cela peut aussi faire comprendre que tu en voudrais un. Pour en demander un directement, dis 봉투 주세요.

### C37 · L16 · Commande directe du sac

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-276<br>bag-direct.explanation<br>« Un sac, s’il vous plaît. » → 봉투 주세요. | Avec 봉투 주세요, tu demandes directement un sac. Avec « 봉투 있어요? », tu demandes si le magasin en a. Avec 봉투 보여 주세요, tu demandes à en voir un. Avec 봉투 필요해요, tu dis que tu en as besoin. | そのとおり。봉투 주세요. と言えば、袋を直接渡してほしいと伝えられます。<br>**Secours D:483** 봉투 주세요. は「袋をください」。봉투 있어요? は在庫の確認、봉투 보여 주세요. は「見せてください」、봉투 필요해요. は「袋が必要です」です。 | `data/grammar/practiceDrills.ts:1308`<br>`data/localized/grammarFeedbackJapanese.ts:1282`<br>Retour de réussite · A1 composé |

Après une réussite, 直接 explicite le geste attendu. Les autres possibilités sont traitées dans les retours après erreur. La nuance indirecte relève de FR-273.

### C38 · L16 · Commander de l’eau ou inviter à boire

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-275<br>water-item.explanation<br>« 물 __. » → 주세요 | Avec 물 주세요, tu demandes de l’eau. Avec 물 마셔 주세요, tu demandes à quelqu’un d’en boire. 물 마시세요 est plutôt une invitation ou une consigne polie. | そうです。물 주세요. なら、店員さんにお水を持ってきてもらう依頼になります。<br>**Secours D:461** 물 주세요. は「お水をください」です。주세요 は水を受け取るための依頼。마셔 주세요. や 마시세요. は相手に「飲んでください」と頼む表現です。 | `data/grammar/practiceDrills.ts:1269`<br>`data/localized/grammarFeedbackJapanese.ts:1279`<br>Retour de réussite · A1 composé · F:456–457 |
| FR-288<br>water-item · 마셔 주세요<br>« 물 __. » → 주세요 | Avec 물 마셔 주세요, tu demandes à la personne de boire de l’eau. Pour qu’elle t’en apporte, dis 물 주세요. | 마셔 주세요 は「飲んでください」。相手に水を飲んでもらうお願いになります。水を持ってきてもらうなら 물 주세요. です。 | `lib/grammar/feedback.ts:1079`<br>`data/localized/grammarFeedbackJapanese.ts:456`<br>Retour par exercice et choix · A1 composé |
| FR-289<br>water-item · 마시세요<br>« 물 __. » → 주세요 | Avec 물 마시세요, tu invites la personne à boire de l’eau ou tu lui donnes une consigne polie. Pour qu’on te serve de l’eau, dis 물 주세요. | 마시세요 も相手に「飲んでください」と勧める形です。水を注文したいなら 주세요 を付けましょう。 | `lib/grammar/feedback.ts:1080`<br>`data/localized/grammarFeedbackJapanese.ts:457`<br>Retour par exercice et choix · A1 composé |

Le commentaire D:461 regroupe sous 飲んでください deux formes traduisibles ainsi. Le succès affiché confirme la commande, et les retours réels distinguent お願い (service demandé) et 勧める (invitation). Ne pas réécrire ces retours sur la seule foi du catalogue.

### C39 · L16 · Commande adoucie

**Incohérence pédagogique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-277<br>item-request-softened.context<br>« Un café, s’il vous plaît. » → 커피 좀 주세요. | Au café, tu commandes une boisson et tu veux adoucir ta demande. | カフェで飲み物を注文します。좀 を使った少し柔らかな依頼を選びましょう。 | `data/grammar/practiceDrills.ts:1323`<br>`data/localized/grammarDrillsJapanese.ts:487`<br>Texte et alias historique · A1 composé · D:488 |

Seule une option contient 좀. La scène permet donc de répondre par simple repérage. La consigne mentionne déjà la demande adoucie. Garder le terme coréen pour l’explication après le choix.

**Proposition JA**　カフェでコーヒーを注文します。店員さんに少しやわらかい言い方で頼みましょう。

**Sens en français**　Tu commandes un café. Adresse-toi au personnel en adoucissant un peu ta demande.

### C40 · L16 · Périmètre du titre

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-282<br>request-item.title<br>영수증 주세요 / 물 주세요 | Demander un article ou passer commande | 品物を注文する | `data/grammar/stages.ts:441`<br>`data/localized/grammarRegistry.ts:135`<br>Étape et accueil · R:136 |

Le titre privilégie l’acte principal de commande. L’objectif voisin contient 頼む et le guide applique la même structure au reçu et au sac. Le titre court n’interdit aucune de ces demandes.

### C41 · L17 · Portions et unités

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-297<br>memoryTip<br>삼겹살 2인분 주세요 | Pour compter à voix haute, dis 하나, 둘, 셋, 넷. Devant 잔, 명, 개 ou 장, dis 한, 두, 세, 네. Pour deux portions, dis 이 인분 (2인분). 첫 signifie « premier ». | 固有数詞は助数詞の前で 한・두・세・네。単独なら 하나・둘・셋・넷。料理の人前は 2인분＝이 인분 と読みます。 | `data/grammar/lessonGuides.ts:996`<br>`data/localized/grammarGuidesJapanese.ts:1108`<br>Appariement du guide |
| FR-298<br>portion-count · 개<br>« 삼겹살 2__ 주세요. » → 인분 | 삼겹살 2개 peut désigner deux articles ou deux paquets. Pour commander deux portions au total, dis 삼겹살 2인분 주세요. | 개 は品物の個数です。料理の「２人前」は 인분 を付けて 2인분 と言います。 | `lib/grammar/feedback.ts:1174`<br>`data/localized/grammarFeedbackJapanese.ts:528`<br>Retour par exercice et choix · A1 |

２人前 désigne la quantité commandée. Rien n’impose un partage entre deux convives. G:1018 et 1021 donnent la lecture et les compteurs. Après 개, le contraste entre articles et portions porte bien sur l’erreur.

### C42 · L17 · Nom du plat

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-303<br>examples[2].parts[0].french<br>삼겹살 | samgyeopsal (poitrine de porc) | サムギョプサル | `data/grammar/lessonGuides.ts:984`<br>`data/localized/grammarGuidesJapanese.ts:1076`<br>Appariement du guide |
| FR-317<br>portion-count · 삼겹살<br>« 삼겹살 2__ 주세요. » → 인분 | poitrine de porc | サムギョプサル | `data/grammar/vocabularyHints10to19.ts:150`<br>`data/localized/grammarVocabularyJapanese.ts:194`<br>Aide par mot · A1 |

サムギョプサル est un emprunt courant qui désigne le plat en japonais. La question porte sur la quantité commandée. Une traduction limitée à la pièce de viande pourrait suggérer de la viande crue à peser. Conserver le nom du plat dans le guide et l’aide.

### C43 · L17 · Lecture de la quantité

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-315<br>portion-count.context<br>« 삼겹살 2__ 주세요. » → 인분 | Au restaurant, tu commandes deux portions de samgyeopsal en tout. | レストランでサムギョプサルを２人前注文します。２は 이 と読む漢数詞です。 | `data/grammar/practiceDrills.ts:2170`<br>`data/localized/grammarDrillsJapanese.ts:540`<br>Texte et alias historique · A1 · D:541 |

La scène fournit 이 pour le chiffre 2 déjà écrit. Aucune option ne propose une lecture du chiffre. Le choix reste à faire entre 개, 인분, 잔 et 장. La lecture soutient la prononciation sans livrer le classificateur.

### C44 · L18 · Ordre de lecture et zéro

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-332<br>mainRule<br>오천 원 / 십 분 / 010 | Repère d’abord l’unité. À voix haute, dis le nombre puis l’unité. Compare 오천 원 (5 000 wons), 십 분 (dix minutes), 3월 (삼월, mars) et 2호선 (이호선, ligne 2). Dans un numéro de téléphone, lis chaque chiffre séparément. Ainsi, 010 se lit 공일공. | 오천 원 は5,000ウォン、십 분 は10分、3월（삼월）は３月、2호선（이호선）は地下鉄２号線です。電話番号 010 はひと続きの整数として読まず、공・일・공 と１桁ずつ読みます。 | `data/grammar/lessonGuides.ts:1003`<br>`data/localized/grammarGuidesJapanese.ts:1112`<br>Appariement du guide |
| FR-333<br>formula.explanation<br>010 / 2호선 | 원 désigne le won, 분 la minute, 월 le mois du calendrier et 호선 une ligne numérotée. Distingue 2호선 (ligne 2 du métro), 2번 출구 (sortie 2) et 2번 버스 (bus n° 2). Dans 010, le zéro se lit généralement 공. La lecture 영 est aussi possible. | 원（ウォン）、분（分）、월（月）、호선（号線）を見分けます。2호선 は２号線、2번 출구 は２番出口、2번 버스 は２番バス。電話番号の０は 공 と読むのが一般的で、영 も使われます。 | `data/grammar/lessonGuides.ts:1007`<br>`data/localized/grammarGuidesJapanese.ts:1115`<br>Appariement du guide |

Les exemples suivent bien l’ordre nombre puis unité. L’étape G:1119 invite à repérer l’unité, sans la prononcer en premier. La règle distingue aussi la lecture chiffre par chiffre et le choix habituel de 공, sans interdire 영.

### C45 · L18 · Passage aux nombres sino-coréens

**Incohérence pédagogique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-334<br>introduction<br>하나, 둘, 셋 / 일, 이, 삼 | Tu connais déjà 하나, 둘, 셋 pour compter. Une autre série, 일, 이, 삼, sert notamment à lire les prix, les minutes, les mois, les lignes de métro et les numéros de téléphone. Ce sont les nombres sino-coréens. | 韓国語の漢数詞は、日本語の漢数字と似たしくみで、値段・分・月・地下鉄の路線番号などに使います。数字だけでなく、その後ろにある単位を見ましょう。 | `data/grammar/lessonGuides.ts:1001`<br>`data/localized/grammarGuidesJapanese.ts:1111`<br>Appariement du guide |

L’analogie avec les kanjis aide à comprendre la structure, mais ne permet pas de déduire les sons coréens. Après 하나, 둘, 셋 en L17, donner les premiers termes de la nouvelle série avant de lire les prix. Garder le rapprochement japonais.

**Proposition JA**　前のレッスンでは 하나、둘、셋 と数えましたね。値段や時間の「分」、月、路線番号などには、일、이、삼 と数える漢数詞を使います。日本語の漢数字と似たしくみです。

**Sens en français**　À la leçon précédente, tu as compté avec 하나, 둘, 셋. Pour les prix, les minutes, les mois et les numéros de ligne, entre autres, on utilise les nombres sino-coréens 일, 이, 삼. Leur organisation ressemble à celle des nombres écrits en kanjis.

### C46 · L18 · Valeur des unités de numération

**Incohérence pédagogique · P2**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-336<br>steps[1].explanation<br>오백 원 / 오천 원 / 오만 원 | Dans 오백 원 (500 wons), 오천 원 (5 000 wons) et 오만 원 (50 000 wons), 오 vaut cinq. C’est 백 (cent), 천 (mille) ou 만 (dix mille) qui change. Compare aussi 구 분 (9 minutes), 십 분 (10 minutes) et 십일 분 (11 minutes). | 오백 원＝500ウォン、오천 원＝5,000ウォン、오만 원＝50,000ウォン。구 분＝９分、십 분＝10分、십일 분＝11分です。 | `data/grammar/lessonGuides.ts:1018`<br>`data/localized/grammarGuidesJapanese.ts:1124`<br>Appariement du guide |

Les trois prix sont exacts. Isoler la partie qui varie aide à lire un autre prix que les trois exemples mémorisés. Les caractères 百, 千 et 万 apportent un appui propre au japonais.

**Proposition JA**　오 は「五」です。백（百）、천（千）、만（万）を付けると、오백 원 は500ウォン、오천 원 は5,000ウォン、오만 원 は50,000ウォンです。時間も 구 분（９分）、십 분（10分）、십일 분（11分）と読み比べましょう。

**Sens en français**　오 vaut cinq. Avec 백 (cent), 천 (mille) ou 만 (dix mille), on obtient 500, 5 000 ou 50 000 wons. Compare aussi la lecture de neuf, dix et onze minutes.

### C47 · L18 · Minutes et personnes

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-337<br>commonMistakes[0].correction<br>십 분 / 열 분 | Dis 오천 원 pour 5 000 wons et 십 분 pour dix minutes. Dans 열 분, le mot 분 sert à compter les personnes avec une marque de respect. Tu parles alors de dix personnes. | 5,000ウォンは 오천 원、10分は 십 분。単位によって漢数詞を選びます。 | `data/grammar/lessonGuides.ts:1058`<br>`data/localized/grammarGuidesJapanese.ts:1183`<br>Appariement du guide |
| FR-340<br>duration-ten-minutes · 열<br>« __ 분 후에 출발해요. » → 십 | 열 signifie « dix » dans la série des nombres natifs. 열 분 peut désigner dix personnes avec respect. Pour parler de minutes, utilise le nombre sino-coréen 십. On dit 십 분. | 열 は固有数詞の10です。時間の「分」には漢数詞を使うので 십 분 と言います。 | `lib/grammar/feedback.ts:1211`<br>`data/localized/grammarFeedbackJapanese.ts:540`<br>Retour par exercice et choix · A1 |

時間の「分」 limite explicitement la règle aux minutes. 열 est reconnu comme un nombre natif. Le retour n’affirme pas que 열 분 serait toujours impossible. Le sens honorifique « dix personnes » n’est pas nécessaire pour lire un délai avant le départ.

### C48 · L18 · Mois et date

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-345<br>sino-number-contexts.communicativeGoal<br>3월 / 삼 개월 | Lire un prix, une durée, un mois ou un numéro | 値段・時間・日付・番号を正しく読む | `data/grammar/stages.ts:490`<br>`data/localized/grammarRegistry.ts:146`<br>Étape et accueil · G:1128 |

L’exercice cible mars, mais le guide G:1128 oppose aussi 3월 à 삼 개월 et les deux lectures de sens de 3일. 日付 est donc défendable comme objectif de la leçon dans son ensemble.

### C49 · L19 · Addition et accompagnement

**Incohérence pédagogique · P1**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-349<br>coordinate-items.communicativeGoal<br>커피하고 케이크 주세요 / 친구랑 가요 | Commander plusieurs produits et dire avec qui tu vas quelque part | 複数の品物を一緒に注文する | `data/grammar/stages.ts:512`<br>`data/localized/grammarRegistry.ts:151`<br>Étape et accueil |

Le titre et l’objectif de la carte se limitent à la commande. Deux exercices sur cinq demandent avec qui on se déplace. Le même marqueur correspond à deux emplois de と, que l’objectif peut annoncer sans changer le titre.

**Proposition JA**　複数の品物をまとめて注文したり、誰と一緒に行くかを伝えたりする

**Sens en français**　Commander plusieurs articles ensemble et dire avec qui on va quelque part.

### C50 · L19 · Accompagnant, sujet et restriction

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-355<br>commonMistakes[3].mistake<br>친구랑 가요 / 친구가 가요 / 친구만 가요 | Confondre « J’y vais avec un ami », « L’ami y va » et « Seul l’ami y va ». | 친구랑 가요 と 친구가 가요 を同じ意味だと思う。 | `data/grammar/lessonGuides.ts:1147`<br>`data/localized/grammarGuidesJapanese.ts:1280`<br>Appariement du guide · F:574 |

Le bloc oppose les deux lectures les plus proches, avec un ami et l’ami comme sujet. Le distracteur 만 est traité dans l’exercice sur l’ami. Son absence du seul intitulé ne rend pas le contraste faux.

### C51 · L20 · Présenter un choix

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-374<br>choose-alternative.title<br>커피나 차 있어요? | Proposer un choix | 「または」を使って選ぶ | `data/grammar/stages.ts:530`<br>`data/localized/grammarRegistry.ts:155`<br>Étape et accueil · R:156 |

Le titre court évoque le choix. L’objectif voisin ２つの選択肢を示す précise que l’élève propose deux possibilités. Il ne faut pas lire le titre indépendamment de cette précision.

### C52 · L20 · Nom qui commande la variante

**Équivalence satisfaisante**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-379<br>steps[1].title<br>커피나 차 / 빵이나 케이크 | Regarde la fin du premier nom | 名詞の最後を見て 이나／나 を選ぶ | `data/grammar/lessonGuides.ts:1173`<br>`data/localized/grammarGuidesJapanese.ts:1299`<br>Appariement du guide · G:1290,1300 |
| FR-383<br>memoryTip<br>버스나 지하철 / 물이나 차 | Regarde le premier nom. Après une voyelle, ajoute 나. Après une consonne finale (받침), ajoute 이나. Entre deux questions, emploie 아니면 (« ou alors »). Retiens aussi 하고 (« et »), 만 (« seulement ») et 그리고 (« et puis »). | ２つの名詞なら母音＋나／パッチム＋이나。２つの質問なら 아니면。「と」は 하고／(이)랑、「だけ」は 만 と区別します。 | `data/grammar/lessonGuides.ts:1234`<br>`data/localized/grammarGuidesJapanese.ts:1374`<br>Appariement du guide · G:1290,1300 |

La formule G:1290 et les exemples G:1300 accolent la particule au premier nom, celui qui la précède. Le titre et le mémo fonctionnent avec ces repères. Aucun exemple n’invite à regarder la finale du second nom.

### C53 · L20 · Portée du marqueur d’objet

**Adaptation linguistique légitime**

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| FR-382<br>examples[1].parts[1].role<br>빵이나 케이크를 먹어요 | second aliment · 를 marque le groupe entier comme objet | ２つ目の候補 (segment ケーキを) | `data/grammar/lessonGuides.ts:1197`<br>`data/localized/grammarGuidesJapanese.ts:1330`<br>Appariement du guide |

Dans パンかケーキを食べます, を se place comme 를 à droite du groupe de deux candidats. ２つ目の候補 décrit la fonction du second nom sans dire que lui seul est objet. La construction parallèle est directement exploitable par un japonophone.

### C54 · L02 · Retours précisés après la clôture

**Équivalence satisfaisante**. Aucun nouvel identifiant FR. Contrôle associé à la copule de FR-020, FR-021 et FR-029, distinct de leurs consignes. Commits `2fc1cee` et `afdb90a`.

| Origine et cible | Français actuel | Japonais actuel | Emplacements et dépendances |
|---|---|---|---|
| doctor-vowel · 이에요<br>« 의사__. » → 예요 | Le mot 의사 se termine par la voyelle ㅏ. Après une voyelle, on utilise 예요, et non 이에요. La forme correcte est donc 의사예요. | 名詞の最後を見てみましょう。의사 は母音で終わるので、이에요 ではなく 예요 を使います。의사예요. ですね。 | `lib/grammar/feedback.ts:201`<br>`data/localized/grammarFeedbackJapanese.ts:33`<br>Choix en leçon et A1 |
| book-batchim · 예요<br>« 책__. » → 이에요 | Le mot 책 se termine par une consonne finale ㄱ (받침). Après une consonne finale, on utilise 이에요, et non 예요. La forme correcte est donc 책이에요 (« C'est un livre »). | ここはパッチムに注目です。책 の最後にはパッチム ㄱ があるので、예요 ではなく 이에요 を付けて 책이에요. とします。 | `lib/grammar/feedback.ts:208`<br>`data/localized/grammarFeedbackJapanese.ts:38`<br>Choix en leçon et A1 |
| friend-vowel · 이에요<br>« 친구__. » → 예요 | Le mot 친구 se termine par la voyelle ㅜ. Après une voyelle, on utilise 예요, et non 이에요. Pour confirmer que c'est ton ami, dis 친구예요. | 名詞の最後を見てみましょう。친구 は母音で終わるので、이에요 ではなく 예요 を使います。친구예요. ですね。 | `lib/grammar/feedback.ts:216`<br>`data/localized/grammarFeedbackJapanese.ts:43`<br>Choix en leçon et A1 |

Après 의사 et 친구, le retour japonais identifie une voyelle et recommande 예요. Après 책, il désigne le 받침 ㄱ et recommande 이에요. La lettre exacte de chaque voyelle et la retraduction du livre n’ajoutent aucun critère de choix indispensable.

---

Aucune intervention sur les sources, les réponses, les contenus linguistiques, la progression, les audios ou le design. Aucune proposition appliquée. Validation du rapport requise avant toute correction.
