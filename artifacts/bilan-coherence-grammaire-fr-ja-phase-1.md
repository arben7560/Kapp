# Grammaire · Bilan des corrections ciblées FR/JA · Phase 1

**18 interventions validées sur 18**, dont 1 P0, 9 P1 et 8 P2. Les 36 autres points de l’[audit de cohérence](audit-coherence-grammaire-fr-ja-phase-1.md) sont préservés.

- Base vérifiée avant modification, `e533b3bf272138719a8dc9fc4d690170ddc5f778`.
- Commit local `5a3f5308dd61ac6caca4f0f14da368894f14a8ba` — `fix(grammar): align Japanese pedagogical content after French editorial audit`.
- Seules les corrections et leurs tests sont dans le commit. Les deux rapports FR/JA restent hors commit. Aucun push.

## Résultats avant et après

| Vérification | Base | Version livrée |
|---|---|---|
| `npm run test:grammar` | 111/111 | 111/111 |
| `npm run test:grammar-localization` | 53/53 | 56/56 |
| `npm run test:localization-paths` | 6/6 | 6/6 |
| `npm run test:i18n` | 72/73 | 72/73, même échec |
| `npm run validate:i18n` | Réussi | Réussi, 15 espaces vérifiés et 6 différés |
| `npx --no-install tsc --noEmit --pretty false` | Réussi | Réussi |
| `git diff --check` | — | Réussi, index et commit également vérifiés |
| `npm run validate:i18n:release-ja` (supplément) | Bloqué | Verrou inchangé |

**Échec préexistant.** Dans `scripts/test-i18n-first-run.mjs:527`, le test d’ouverture des missions guidées attend un appel direct à `router.push` avec le mode guided. La valeur obtenue et l’assertion attendue sont identiques sur les deux versions. Le contrôle complémentaire de publication reste bloqué par `japaneseReleaseReady` et les six domaines différés, dont grammar. Aucune modification de ces mécanismes.

## Contrôle du périmètre

- Les 18 anomalies ont été retrouvées sur la base de l’audit. Les 29 lignes de production modifiées se répartissent entre un en-tête JSX et 28 emplacements japonais. Les nouvelles assertions vérifient les rendus, les consignes, le contexte avant réponse et les branches spécifiques après réponse. Trois attentes devenues obsolètes ont été actualisées pour C20, C22 et C33. Aucun test désactivé.
- **Français et coréen préservés.** Les 390 corrections françaises non communes au lot P1 transversal et le maintien de FR-283 ont été contrôlés à leurs emplacements. Les trois P1 transversales ont été vérifiées par les tests de rendu et de score. Les 393 corrections françaises et les trois retours ultérieurs de L02 sont conservés. Aucun changement de phrase coréenne autonome, de réponse, de distracteur, d’identifiant, de verdict, de score ou de progression.
- **Comparaison avant/après.** Les 658 champs français contrôlés restent identiques. Les 115 exercices ordinaires et 109 exercices A1 du périmètre représentent 912 essais de réponse, dont les permutations de remise en ordre. Les 25 variantes de question touchées en japonais se répartissent entre 15 exercices ordinaires et 10 réemplois A1. Les seules différences observées portent sur les textes approuvés. Aucun autre changement dans les retours ou les aides contrôlés.
- **Correspondances.** Ensemble de clés inchangé dans le registre. Les variantes par champ, carte, leçon et alias représentent 37 valeurs de registre modifiées. La fonction `grammarCopyId()` et les sources françaises constituant les clés restent intactes. Les retours réels passent par `grammarFeedbackDisplay.ts` et `grammarReviewJapanese.ts`. Les contrôles de C25, C27, C30 et C36 visent notamment ces branches, indépendamment des explications de secours.
- **Sessions enregistrées.** Relecture logicielle de quatre jeux de questions antérieurs à P0, P1-A, P1-B et P2 (125, 220, 224 et 224 entrées avec recoupements). Les consignes et les contextes concernés retrouvent les nouveaux textes par identifiant ou alias. Les autres blocs, aides et explications gardent leur traduction. Aucun texte français inattendu dans les sorties japonaises testées.
- **C08.** Le test compile les enfants JSX de l’en-tête réel et vérifie que React fournit une seule chaîne au résolveur. Les 90 en-têtes des 41 guides conservent le français et produisent le japonais avec le numéro sur deux chiffres. Le contrôle au-delà de L20 se limite au composant partagé et aux réemplois A1. Aucun audit linguistique intégral.
- **Limites.** Tests automatisés et comparaison de données sérialisées. Aucune validation visuelle ni restauration de session sur smartphone. Aucun APK. Aucun changement de design, d’audio ou de module extérieur.

## Fichiers du commit

- `components/grammar/GrammarLessonGuide.tsx`
- `data/localized/grammarDrillsJapanese.ts`
- `data/localized/grammarFeedbackJapanese.ts`
- `data/localized/grammarGuidesJapanese.ts`
- `data/localized/grammarRegistry.ts`
- `scripts/test-grammar-localization.mjs`

## Suivi individuel

Les numéros de ligne désignent le commit livré. Les traductions françaises ci-dessous expliquent les nouvelles formulations japonaises. Elles ne remplacent aucun texte de l’application. Pour C08, la colonne « Avant » reproduit la fuite dans l’interface japonaise.

### C31 · P0 · Identité niée

**Validé** · FR-244

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 学生が | 学生＋助詞 이 | Étudiant + particule 이. | `data/localized/grammarGuidesJapanese.ts:925` |
| 否定する名詞＋主格助詞 | 아니에요 で否定する名詞 | Nom désignant ce que l’on nie avec 아니에요. | `data/localized/grammarGuidesJapanese.ts:926` |

Deux libellés courts remplacent la glose 学生が et l’étiquette de sujet. Le premier montre la particule, le second précise le rôle du nom devant 아니에요. La traduction de la phrase complète est conservée.

**Dépendances et réemplois** — L15, deuxième exemple, premier groupe 학생이. Appariement des deux champs par grammarRegistry.ts:901–909. Aucune modification du coréen.

### C08 · P1 · En-têtes des exemples

**Validé** · Sans ID · guide

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| EXEMPLE 01 | 例文 01 | Exemple 01 | `components/grammar/GrammarLessonGuide.tsx:317` |

La chaîne numérotée arrive en un seul enfant JSX. La règle existante traite ainsi le singulier et conserve le zéro initial. Le texte français rendu est identique.

**Dépendances et réemplois** — Guide détaillé des 41 étapes, A1 comprise. AppText et grammarText.ts:95–96 inchangés.

### C11 · P1 · Registre de la copule

**Validé** · FR-020, FR-021

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 丁寧な語尾を選んで自己紹介を完成させましょう。 | 普段の会話で使う丁寧な言い方（ヘヨ体）で、自己紹介を完成させましょう。 | Complète ta présentation au registre poli courant (style en -요). | `data/localized/grammarDrillsJapanese.ts:35` |
| その人が医者だと伝えるとき、どの語尾を使いますか？ | 普段の会話で使う丁寧な言い方（ヘヨ体）で、その人が医者だと伝えましょう。 | Dis que cette personne est médecin au registre poli courant (style en -요). | `data/localized/grammarDrillsJapanese.ts:40` |

La mention ヘヨ体 distingue le registre demandé de 입니다, également poli et grammatical. Aucun distracteur n’est révélé.

**Dépendances et réemplois** — L02 et A1, student-batchim et doctor-vowel. Consigne courante et sauvegardée par ID.

### C22 · P1 · Raccourci vers le présent

**Validé** · FR-136, FR-137

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 文法に入る前に、まず韓国語の文のしくみを見てみましょう。 | 今していることや、ふだんすることを韓国語で言ってみましょう。 | Essaie de dire en coréen ce que tu fais maintenant ou d’habitude. | `data/localized/grammarRegistry.ts:852` |
| 簡単な文から始める | 現在形から始めよう | Commençons par le présent. | `data/localized/grammarRegistry.ts:854` |

Le raccourci désigne maintenant la leçon réellement ouverte. La description couvre l’activité immédiate et l’habitude.

**Dépendances et réemplois** — Accueil vers present-actions, index.tsx:220,412,420–421. Titre visuel et accessibilité communs. Les deux anciennes formulations générales restent disponibles.

### C25 · P1 · Limite temporelle et échéance

**Validé** · FR-188, FR-189, FR-194

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 두 시부터 は「２時から」、여덟 시까지 は「８時まで」。학교까지 와요. は「学校まで来ます」。特定の時刻や目的地を表す 에 とは意味が違います。 | 두 시부터 は「２時から」、학교까지 와요 は「学校まで来ます」。여덟 시까지 일어나요 は「８時までに起きます」。두 시에 친구를 만나요 では、에 は時刻を、를 は会う相手を示します。 | 두 시부터 signifie « à partir de deux heures », 학교까지 와요 « venir jusqu’à l’école » et 여덟 시까지 일어나요 « se lever au plus tard à huit heures ». Dans 두 시에 친구를 만나요, 에 indique l’heure et 를 la personne rencontrée. | `data/localized/grammarGuidesJapanese.ts:713` |
| ２時に会うなら 두 시에、２時からなら 두 시부터、８時までなら 여덟 시까지。時間の意味に合わせて選びましょう。 | 두 시에 は「２時に」、두 시부터 は「２時から」です。여덟 시까지 は「８時まで」。여덟 시까지 일어나요 なら「８時までに起きます」という意味です。 | 두 시에 signifie « à deux heures », 두 시부터 « à partir de deux heures ». 여덟 시까지 signifie « jusqu’à huit heures ». Avec 일어나요, on se lève au plus tard à huit heures. | `data/localized/grammarGuidesJapanese.ts:759` |
| はい、아침 여덟 시에 일어나요. です。「８時まで」ではなく「８時に」と正しく伝わります。 | 正解です。여덟 시에 일어나요 は「８時に起きます」。８時までに起きるなら 여덟 시까지 일어나요 と言います。 | Bonne réponse. 여덟 시에 일어나요 signifie « je me lève à huit heures ». Pour dire « je me lève au plus tard à huit heures », emploie 여덟 시까지 일어나요. | `data/localized/grammarFeedbackJapanese.ts:1250` |

L’étape distingue heure, limite et échéance. Le rappel garde aussi le contraste entre 두 시에 et 두 시부터 pour ne pas perdre l’explication de départ. Le succès présente までに avec le lever ponctuel.

**Dépendances et réemplois** — L12, étape 3, erreur fréquente 2 et réussite de morning-time après 에. Retour après 까지 et secours déjà justes. Pas de reprise directe du quiz en A1.

### C29 · P1 · Possesseur du sac

**Validé** · FR-213

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| かばんの持ち主は友達です。今回は「友達の」を 의 で明示する練習です。 | このかばんは友達のものです。誰のかばんかを伝えましょう。 | Ce sac appartient à ton ami. Dis à qui il appartient. | `data/localized/grammarDrillsJapanese.ts:377` |

Le contexte établit le possesseur sans montrer 의. La consigne garde l’appui sur le japonais の.

**Dépendances et réemplois** — L13 et A1, friends-bag. Les anciennes scènes passent aussi par l’alias du registre aux lignes 1133–1134.

### C33 · P1 · Négation d’identité ou absence

**Validé** · FR-255, FR-256, FR-257, FR-258

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 名詞の最後の音に合わせて、이／가 아니에요 の形を選びましょう。 | 「私は学生ではありません」と言ってみましょう。 | Dis « Je ne suis pas étudiant ». | `data/localized/grammarDrillsJapanese.ts:436` |
| 名詞の最後の音に合わせて、이／가 아니에요 の形を選びましょう。 | 「私は医者ではありません」と言ってみましょう。 | Dis « Je ne suis pas médecin ». | `data/localized/grammarDrillsJapanese.ts:440` |
| 名詞の最後の音に合わせて、이／가 아니에요 の形を選びましょう。 | 「これはコーヒーではありません」と伝えましょう。 | Dis « Ce n’est pas du café ». | `data/localized/grammarDrillsJapanese.ts:444` |
| 名詞の最後の音に合わせて、이／가 아니에요 の形を選びましょう。 | 「これは本ではありません」と伝えましょう。 | Dis « Ce n’est pas un livre ». | `data/localized/grammarDrillsJapanese.ts:448` |

L’intention à exprimer distingue identité niée et absence. Le choix de la construction et de la particule revient à l’élève. Les formes coréennes ne figurent plus dans la consigne.

**Dépendances et réemplois** — L15 et A1, not-student, not-doctor, not-coffee et not-book. Même une ancienne consigne française commune retrouve le bon énoncé grâce à l’identifiant.

### C39 · P1 · Commande adoucie

**Validé** · FR-277

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| カフェで飲み物を注文します。좀 を使った少し柔らかな依頼を選びましょう。 | カフェでコーヒーを注文します。店員さんに少しやわらかい言い方で頼みましょう。 | Tu commandes un café. Adresse-toi au personnel en adoucissant un peu ta demande. | `data/localized/grammarDrillsJapanese.ts:487` |

La commande est formulée comme une situation au café. Aucune mention de 좀 avant le choix. L’explication après réponse peut toujours le nommer.

**Dépendances et réemplois** — L16, item-request-softened. Ancienne scène reliée par grammarRegistry.ts:1157–1158. Registre A1 sans reprise directe de cet exercice.

### C45 · P1 · Passage aux nombres sino-coréens

**Validé** · FR-334

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 韓国語の漢数詞は、日本語の漢数字と似たしくみで、値段・分・月・地下鉄の路線番号などに使います。数字だけでなく、その後ろにある単位を見ましょう。 | 前のレッスンでは 하나、둘、셋 と数えましたね。値段や時間の「分」、月、路線番号などには、일、이、삼 と数える漢数詞を使います。日本語の漢数字と似たしくみです。数字の後ろの単位に注目しましょう。 | À la leçon précédente, tu as compté avec 하나, 둘, 셋. Pour les prix, les minutes, les mois et les numéros de ligne, entre autres, on utilise les nombres sino-coréens 일, 이, 삼. Leur organisation ressemble à celle des nombres écrits en kanjis. Repère l’unité qui suit le nombre. | `data/localized/grammarGuidesJapanese.ts:1111` |

Les deux séries sont nommées dans l’ordre d’apprentissage. L’analogie avec les kanjis et le repérage de l’unité sont conservés, y compris dans la dernière phrase ajoutée à la proposition.

**Dépendances et réemplois** — L18, introduction du guide. Les exercices sur les prix et les minutes ne changent pas.

### C49 · P1 · Addition et accompagnement

**Validé** · FR-349

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 複数の品物を一緒に注文する | 複数の品物をまとめて注文したり、誰と一緒に行くかを伝えたりする | Commander plusieurs articles ensemble et dire avec qui on va quelque part. | `data/localized/grammarRegistry.ts:151` |

La formulation annonce les deux emplois illustrés, relier des articles et indiquer avec qui on se déplace. Le titre reste inchangé.

**Dépendances et réemplois** — L19, objectif de la leçon et de sa carte. Les exercices sur 친구 et 학생 restent inchangés.

### C12 · P2 · Confirmer une identité

**Validé** · FR-029

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 友達を紹介する、日常の丁寧な語尾を選びましょう。 | 「友達です」と答えるときの丁寧な語尾を選びましょう。 | Choisis la terminaison polie pour répondre « C’est mon ami ». | `data/localized/grammarDrillsJapanese.ts:50` |

La scène contient déjà la question. La consigne se limite à la confirmation et omet はい, absent de la phrase à compléter.

**Dépendances et réemplois** — L02 et A1, friend-vowel du concept copula-ieyo-yeyo. Les usages homonymes des L04 et L07 restent distincts.

### C16 · P2 · Choix de 몇

**Validé** · FR-070

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 몇 は数を尋ねるときに使います。品物が何なのか知りたいときは、이거 뭐예요? が自然です。 | 몇 は数を尋ねる言葉です。몇 にはパッチム ㅊ があるので、直接 예요 は付けられません。品物が何かを聞くなら 이거 뭐예요? と尋ねます。 | 몇 sert à demander un nombre. Sa consonne finale ㅊ empêche d’y ajouter directement 예요. Pour savoir ce que c’est, demande 이거 뭐예요? | `data/localized/grammarFeedbackJapanese.ts:137` |

Le mot 몇 est répété devant la finale ㅊ pour que l’élève sache quel bloc regarder. Le sens et la contrainte de forme expliquent ensemble le rejet de 몇.

**Dépendances et réemplois** — L06 et A1, what-object, sélection 몇. Retour d’erreur spécifique.

### C18 · P2 · Objectif de la leçon sur l’existence

**Validé** · FR-089

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 人や物、時間の有無を伝える | 이／가 で主語を示し、있어요／없어요 で人や物、時間の有無を伝える | Marquer le sujet avec 이 ou 가 et indiquer avec 있어요 ou 없어요 si quelqu’un ou quelque chose est présent ou si l’on a du temps. | `data/localized/grammarRegistry.ts:91` |

Conservation de 時間 pour inclure le manque de temps enseigné dans 시간이 없어요, en plus du marquage du sujet.

**Dépendances et réemplois** — L07, objectif de la carte et de la leçon. Clé française commune dans deux espaces.

### C20 · P2 · Formule de localisation

**Validé** · FR-120

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 名詞＋에 있어요 | 場所を表す名詞＋에＋있어요 | Nom désignant un lieu + 에 + 있어요. | `data/localized/grammarRegistry.ts:550,860` |

La précision de lieu porte sur le nom qui précède 에. La notation japonaise reste cohérente avec le guide.

**Dépendances et réemplois** — L08 et accueil. L’ancienne clé N에 있어요 garde sa valeur historique.

### C27 · P2 · Variantes orales de destination

**Validé** · FR-197, FR-198

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 을 は「〜を」に近い目的格助詞です。ソウルへ行くという目的地には 서울에 가요. と 에 を付けます。 | 会話では 서울을 가요 とも言います。ここでは行き先を 에 で示す形を練習しているので、서울에 가요 を選びましょう。 | À l’oral, on entend aussi 서울을 가요. Ici, choisis 서울에 가요 pour t’entraîner à marquer la destination avec 에. | `data/localized/grammarFeedbackJapanese.ts:324` |
| 를 は目的語の助詞。「学校へ来る」の学校は行き先なので 학교에 와요. が合います。 | 会話では 학교를 와요 と言うこともあります。ここでは到着先に 에 を付けて 학교에 와요 とします。 | On entend aussi 학교를 와요 à l’oral. Ici, marque le lieu d’arrivée avec 에 dans 학교에 와요. | `data/localized/grammarFeedbackJapanese.ts:329` |

Les deux phrases orales sont reconnues sans présenter 을 ou 를 comme interchangeables avec 에 dans tous les cas. La cible de la leçon reste la destination avec 에.

**Dépendances et réemplois** — L12, seoul-destination après 을 et school-destination après 를. A1 utilise une composition distincte.

### C30 · P2 · Lieu ou état des toilettes

**Validé** · FR-227

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 어떻게 は「どうやって」「どんな状態で」などを尋ねます。「トイレはどこ？」なら 어디예요? です。 | ここでは 어떻게 に 예요 を付けることはできません。場所を聞くなら「화장실이 어디예요?」、トイレの様子を聞くなら「화장실이 어때요?」と言います。 | Ici, on ne peut pas ajouter 예요 à 어떻게. Pour demander où sont les toilettes, dis 화장실이 어디예요? Pour demander comment elles sont, dis 화장실이 어때요? | `data/localized/grammarFeedbackJapanese.ts:379` |

L’explication vise le trou devant 예요 et indique pourquoi 어떻게 ne s’y insère pas. Les deux questions valides illustrent le lieu et l’état sans imprimer une forme fautive.

**Dépendances et réemplois** — L14 et A1, where-toilet après 어떻게. La réussite et le commentaire de secours restent inchangés.

### C36 · P2 · Demande indirecte à la caisse

**Validé** · FR-273

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 봉투 있어요? は有無の確認、봉투 주세요. は袋を受け取る依頼です。 | 봉투 있어요? は「袋はありますか？」です。レジでは、袋が欲しいという気持ちが伝わることもあります。直接頼むなら 봉투 주세요 と言いましょう。 | 봉투 있어요? signifie « Avez-vous des sacs ? ». À la caisse, cela peut aussi faire comprendre que tu en voudrais un. Pour en demander un directement, dis 봉투 주세요. | `data/localized/grammarGuidesJapanese.ts:1007` |
| 봉투 있어요? は「袋はありますか？」と在庫を聞いています。袋をもらう依頼なら 봉투 주세요. にしましょう。 | 봉투 있어요? は「袋はありますか？」という質問です。レジでは袋が欲しいと察してもらえることもありますが、ここでは 봉투 주세요 と直接頼みましょう。 | 봉투 있어요? demande « Avez-vous des sacs ? ». À la caisse, on peut comprendre que tu en veux un. Ici, demande-le directement avec 봉투 주세요. | `data/localized/grammarFeedbackJapanese.ts:471` |

Le guide présente la valeur indirecte possible de la question. Le retour après erreur reconnaît cette intention et recentre la réponse sur la demande directe attendue à la caisse.

**Dépendances et réemplois** — L16, erreur fréquente 3 et bag-direct après 봉투 있어요?. Réussite et secours inchangés. Pas de reprise directe en A1.

### C46 · P2 · Valeur des unités de numération

**Validé** · FR-336

| Avant en JA | Texte final JA | Sens en français | Fichier et ligne |
|---|---|---|---|
| 오백 원＝500ウォン、오천 원＝5,000ウォン、오만 원＝50,000ウォン。구 분＝９分、십 분＝10分、십일 분＝11分です。 | 오 は「五」です。백（百）、천（千）、만（万）を付けると、오백 원 は500ウォン、오천 원 は5,000ウォン、오만 원 は50,000ウォンです。時間も 구 분（９分）、십 분（10分）、십일 분（11分）と読み比べましょう。 | 오 vaut cinq. Avec 백 (cent), 천 (mille) ou 만 (dix mille), on obtient 500, 5 000 ou 50 000 wons. Compare aussi la lecture de neuf, dix et onze minutes. | `data/localized/grammarGuidesJapanese.ts:1124` |

La partie commune 오 et les valeurs 百, 千 et 万 facilitent la lecture d’un prix inédit. Les exemples de minutes restent présents.

**Dépendances et réemplois** — L18, deuxième étape du guide. Aucun prix coréen autonome modifié.
