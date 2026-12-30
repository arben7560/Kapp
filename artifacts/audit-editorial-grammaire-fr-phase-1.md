# K-App · Audit éditorial de la grammaire française

**Phase 1 · Leçons 1 à 20 · Propositions en attente de validation**

Dépôt [arben7560/Kapp](https://github.com/arben7560/Kapp/tree/a6922bef0da239f528451b24c998a98435c8191b) · branche observée `main` · commit `a6922bef0da239f528451b24c998a98435c8191b`. Les numéros de ligne se rapportent à cette révision.

**1088 formulations sources sur 1476 peuvent rester telles quelles (73,71 %).** Les 388 autres demandent une intervention dans au moins un contexte. Le registre comporte **394 constats ciblés**, dont **15 P0**, **261 P1** et **118 P2**. Aucune correction n’a été appliquée.

Les premières corrections à valider concernent les consignes qui admettent plusieurs réponses, les règles de particules et les nombres. Le reste du travail consiste surtout à rendre les situations plus naturelles et à mieux répartir l’information entre la validation et son explication.

1. [Bilan et méthode de comptage](#bilan)
2. [Résultats par leçon](#lecons)
3. [Résultats par catégorie](#categories)
4. [Décisions éditoriales et charte](#charte)
5. [Dépendances japonaises](#japonais)
6. [Tableaux de correction](#corrections)
7. [Contrôle des sources et limites](#controle)
8. [Registre de vérification des 20 leçons](#registre)

<a id="bilan"></a>
## 1. Bilan et méthode de comptage

| Unité | Examinées | Conservées | À corriger | Conservées en % | P0 | P1 | P2 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Formulations sources distinctes | 1476 | 1088 | 388 | 73,71 % | 15 | 258 | 115 |
| Formulations affichées distinctes | 1593 | 1205 | 388 | 75,64 % | 15 | 258 | 115 |

Une **source** est le texte français exact d’un champ ou d’un libellé, ou le patron d’un texte calculé. On conserve les différences de casse et de ponctuation. On compte chaque sous-titre, étape, glose et rôle séparément. Les citations, la partie française des formules mixtes et les seules options de réponse en français sont incluses. Les indices, symboles, nombres isolés, identifiants, expressions entièrement coréennes et préfixes d’assemblage seuls ne constituent pas des textes français supplémentaires.

Une **formulation affichée** est la valeur visible de cette unité après substitution. Les deux décomptes sont indépendants. On ne les additionne pas. Le choix de l’élève est réinséré dans le retour, le stimulus reçoit ses guillemets, le score change selon le résultat. Les réaffichages identiques dans le guide, la fiche de correction et le bilan ne créent aucun nouvel exemplaire. L’ordre visuel des options et la position d’une question dans une séance ne multiplient pas les textes.

Une source est classée à corriger si au moins un usage le demande. Sa priorité statistique est la plus haute de ses usages. Un **constat** correspond à une cible d’intervention. Une même formulation peut exiger plusieurs interventions locales. Inversement, le même accord après zéro affecte deux patrons et se corrige à un seul endroit. Les tableaux par leçon ou catégorie dédoublonnent dans leur propre périmètre. Un texte partagé peut donc figurer dans plusieurs lignes. Seule la ligne globale dédoublonne sur tout le corpus.

**Passage de 394 constats à 388 sources.** Les quatre emplois de « ticket », les quatre occurrences de la consigne d’identification négative et les deux emplois de « samgyeopsal » ramènent dix cibles à trois formulations. L’accord après zéro ajoute un second patron pour un seul constat. On obtient donc 394 − 7 + 1 = 388. Le total de 388 rendus à corriger est identique par coïncidence. Les cinq permutations erronées développent trois patrons conservés. Les scores de 1 à 5 restent corrects.

**P0** signale un sens faux, une consigne trompeuse ou un risque d’apprendre une règle erronée. **P1** couvre un obstacle de compréhension ou une explication peu naturelle. **P2** vise un gain précis de fluidité, de concision ou de cohérence. Les avis purement stylistiques ont été écartés.

### Les 15 constats critiques

| Référence | Leçon | Cible | Risque pour l’élève |
| --- | --- | --- | --- |
| FR-008 | L01 · L’ordre de la phrase | subject-omission.displayLabel | La réplique française est entière et il faut choisir une phrase coréenne. Restreindre le changement à cet exercice, via son libellé propre. Conserver le libellé de la leçon 15, où la réplique comporte bien un blanc. |
| FR-020 | L02 · Dire ce que c’est | student-batchim.prompt | 입니다 est également une terminaison polie correcte, classée fausse dans ce QCM. Il faut spécifier le registre courant. |
| FR-021 | L02 · Dire ce que c’est | doctor-vowel.prompt | 의사입니다 est aussi poli et grammatical. Seule la consigne de registre permet de l’écarter. |
| FR-070 | L06 · Demander qui ou quoi | what-object · 몇 | La forme citée « 이거 몇예요? » comporte une erreur que le commentaire présente comme un simple problème de sens. 몇 finit par ㅊ et ne prend pas directement 예요. |
| FR-088 | L07 · Dire ce qui existe | friend-vowel · 한국 | QuestionDisplay.tsx repère 한국 dans 한국어를. L’élève étudie le coréen. La glose doit viser 한국어 en L7 seulement. Garder « Corée » pour 한국 dans 한국 사람 en L4. |
| FR-136 | L09 · Parler au présent | index.421 | La carte annonce la structure de la phrase, alors qu’elle ouvre la leçon 9 sur le présent. La proposition suit la destination existante. |
| FR-183 | L12 · Indiquer destination ou heure | introduction | Le même verbe 가요 accompagne ici deux occurrences de 에 de fonctions différentes. Le verbe seul ne permet donc pas de décider. |
| FR-207 | L13 · Exprimer l’appartenance | my-ticket-employee · 내 | Classer toute la phrase comme familière malgré la terminaison polie -예요 confond le choix du possessif et le niveau de langue de la phrase. |
| FR-208 | L13 · Exprimer l’appartenance | my-passport-agent · 내 | La phrase reste au style poli en -이에요. Le choix de 내 au lieu de 제 convient moins à la situation. |
| FR-244 | L15 · Dire « ne pas » | examples[1].parts[0].french | Dans (저는) 학생이 아니에요, 학생 est ce qu’on nie être, et non le sujet qui parle. 이 marque ici le complément de 아니다. |
| FR-245 | L15 · Dire « ne pas » | not-student · 가 아니에요 | 가 est une particule. Lui attribuer la négation enseigne une règle erronée. |
| FR-297 | L17 · Commander une quantité | memoryTip | La fiche associe une portion à 2인분, soit deux portions. « Classificateur natif » peut aussi faire croire à tort que 명 et 장 sont d’origine coréenne. |
| FR-298 | L17 · Commander une quantité | portion-count · 개 | « Deux portions par personne » doublerait la quantité pour deux convives. 2인분 désigne deux portions en tout. |
| FR-332 | L18 · Comprendre les nombres du quotidien | mainRule | « Lis l’unité avant le nombre » peut faire inverser l’ordre oral. Il faut distinguer repérage visuel et lecture à voix haute. |
| FR-333 | L18 · Comprendre les nombres du quotidien | formula.explanation | « 공 se prononce “zéro” » confond la traduction française et la prononciation coréenne. |

<a id="lecons"></a>
## 2. Résultats par leçon

Les colonnes P0 à P2 portent sur les sources distinctes à corriger, libellés communs inclus. Les deux dernières colonnes isolent le rendu. Le registre de la section 8 permet de retrouver chaque exercice et les réponses vérifiées.

| Leçon | Sources | Gardées | À corriger | Gardées en % | P0 | P1 | P2 | Rendus | Rendus à corriger |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [L01 · L’ordre de la phrase](#l01) | 139 | 119 | 20 | 85,61 % | 1 | 13 | 6 | 157 | 20 |
| [L02 · Dire ce que c’est](#l02) | 135 | 117 | 18 | 86,67 % | 2 | 9 | 7 | 150 | 18 |
| [L03 · Parler avec politesse](#l03) | 132 | 111 | 21 | 84,09 % | 0 | 13 | 8 | 147 | 21 |
| [L04 · Dire ce dont on parle](#l04) | 141 | 120 | 21 | 85,11 % | 0 | 14 | 7 | 157 | 21 |
| [L05 · Montrer et identifier](#l05) | 138 | 116 | 22 | 84,06 % | 0 | 16 | 6 | 153 | 22 |
| [L06 · Demander qui ou quoi](#l06) | 136 | 110 | 26 | 80,88 % | 1 | 19 | 6 | 152 | 26 |
| [L07 · Dire ce qui existe](#l07) | 177 | 137 | 40 | 77,40 % | 1 | 30 | 9 | 192 | 40 |
| [L08 · Situer une chose](#l08) | 143 | 119 | 24 | 83,22 % | 0 | 18 | 6 | 158 | 24 |
| [L09 · Parler au présent](#l09) | 139 | 114 | 25 | 82,01 % | 1 | 10 | 14 | 155 | 25 |
| [L10 · Agir sur un objet](#l10) | 136 | 111 | 25 | 81,62 % | 0 | 16 | 9 | 152 | 25 |
| [L11 · Situer une action](#l11) | 139 | 118 | 21 | 84,89 % | 0 | 7 | 14 | 156 | 21 |
| [L12 · Indiquer destination ou heure](#l12) | 142 | 110 | 32 | 77,46 % | 1 | 22 | 9 | 158 | 32 |
| [L13 · Exprimer l’appartenance](#l13) | 137 | 114 | 23 | 83,21 % | 2 | 13 | 8 | 152 | 23 |
| [L14 · Poser une question simple](#l14) | 136 | 106 | 30 | 77,94 % | 0 | 15 | 15 | 157 | 30 |
| [L15 · Dire « ne pas »](#l15) | 159 | 132 | 27 | 83,02 % | 2 | 20 | 5 | 175 | 27 |
| [L16 · Commander une chose](#l16) | 144 | 105 | 39 | 72,92 % | 0 | 20 | 19 | 160 | 39 |
| [L17 · Commander une quantité](#l17) | 177 | 136 | 41 | 76,84 % | 2 | 29 | 10 | 193 | 41 |
| [L18 · Comprendre les nombres du quotidien](#l18) | 149 | 124 | 25 | 83,22 % | 2 | 15 | 8 | 165 | 25 |
| [L19 · Commander plusieurs éléments](#l19) | 145 | 112 | 33 | 77,24 % | 0 | 14 | 19 | 164 | 33 |
| [L20 · Choisir une alternative](#l20) | 153 | 124 | 29 | 81,05 % | 0 | 21 | 8 | 171 | 29 |
| **Ensemble** | 1476 | 1088 | 388 | 73,71 % | 15 | 258 | 115 | 1593 | 388 |

### Couverture des exercices et constats par cible

Chaque exercice comporte une branche juste. La colonne « Erreurs » couvre chaque distracteur et chaque ordre incorrect validable. Les constats communs sont isolés sur une seule ligne.

| L | Exemples | Groupes | Exercices | Gloses visibles | Justes | Erreurs | P0 | P1 | P2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 | 5 | 5 | 0 | 5 | 17 | 1 | 9 | 2 |
| 2 | 2 | 4 | 5 | 5 | 5 | 15 | 2 | 5 | 3 |
| 3 | 2 | 4 | 5 | 4 | 5 | 15 | 0 | 9 | 4 |
| 4 | 2 | 5 | 5 | 7 | 5 | 15 | 0 | 10 | 3 |
| 5 | 2 | 4 | 5 | 5 | 5 | 15 | 0 | 12 | 2 |
| 6 | 2 | 5 | 5 | 4 | 5 | 15 | 1 | 15 | 2 |
| 7 | 2 | 4 | 10 | 11 | 10 | 30 | 1 | 26 | 5 |
| 8 | 2 | 6 | 5 | 9 | 5 | 15 | 0 | 14 | 2 |
| 9 | 2 | 4 | 5 | 5 | 5 | 15 | 1 | 6 | 10 |
| 10 | 2 | 4 | 5 | 5 | 5 | 15 | 0 | 12 | 5 |
| 11 | 2 | 4 | 5 | 7 | 5 | 15 | 0 | 3 | 10 |
| 12 | 2 | 6 | 5 | 7 | 5 | 15 | 1 | 18 | 5 |
| 13 | 2 | 4 | 5 | 6 | 5 | 15 | 2 | 9 | 4 |
| 14 | 2 | 4 | 5 | 4 | 5 | 15 | 0 | 11 | 11 |
| 15 | 2 | 4 | 10 | 11 | 10 | 30 | 2 | 19 | 1 |
| 16 | 2 | 4 | 5 | 2 | 5 | 15 | 0 | 16 | 15 |
| 17 | 3 | 9 | 10 | 7 | 10 | 30 | 2 | 26 | 7 |
| 18 | 3 | 8 | 5 | 3 | 5 | 15 | 2 | 11 | 4 |
| 19 | 3 | 8 | 5 | 2 | 5 | 15 | 0 | 10 | 15 |
| 20 | 3 | 8 | 5 | 4 | 5 | 15 | 0 | 17 | 4 |
| Partagés | — | — | — | — | — | — | 0 | 3 | 4 |
| **Total** | 44 | 104 | 115 | 108 | 115 | 347 | 15 | 261 | 118 |

<a id="categories"></a>
## 3. Résultats par catégorie

| Catégorie | Sources | Gardées | À corriger | Gardées en % | P0 | P1 | P2 | Rendus | Rendus à corriger |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Titre | 20 | 13 | 7 | 65,00 % | 0 | 3 | 4 | 20 | 7 |
| Objectif | 20 | 12 | 8 | 60,00 % | 0 | 6 | 2 | 20 | 8 |
| Notation | 3 | 0 | 3 | 0,00 % | 0 | 3 | 0 | 3 | 3 |
| Introduction | 20 | 13 | 7 | 65,00 % | 1 | 6 | 0 | 20 | 7 |
| Règle | 20 | 9 | 11 | 45,00 % | 1 | 10 | 0 | 20 | 11 |
| Formule | 20 | 17 | 3 | 85,00 % | 0 | 3 | 0 | 20 | 3 |
| Explication | 20 | 10 | 10 | 50,00 % | 1 | 7 | 2 | 20 | 10 |
| Étape · titre | 59 | 48 | 11 | 81,36 % | 0 | 7 | 4 | 59 | 11 |
| Étape · méthode | 60 | 32 | 28 | 53,33 % | 0 | 22 | 6 | 60 | 28 |
| Traduction | 43 | 41 | 2 | 95,35 % | 0 | 2 | 0 | 43 | 2 |
| Décomposition | 88 | 82 | 6 | 93,18 % | 1 | 5 | 0 | 88 | 6 |
| Rôle | 74 | 68 | 6 | 91,89 % | 0 | 6 | 0 | 74 | 6 |
| Erreur fréquente | 49 | 41 | 8 | 83,67 % | 0 | 5 | 3 | 49 | 8 |
| Correction | 49 | 30 | 19 | 61,22 % | 0 | 13 | 6 | 49 | 19 |
| Astuce | 20 | 7 | 13 | 35,00 % | 1 | 11 | 1 | 20 | 13 |
| Consigne | 108 | 86 | 22 | 79,63 % | 2 | 17 | 3 | 108 | 22 |
| Contexte | 107 | 65 | 42 | 60,75 % | 0 | 21 | 21 | 107 | 42 |
| Énoncé | 19 | 17 | 2 | 89,47 % | 0 | 1 | 1 | 19 | 2 |
| Choix français | 4 | 4 | 0 | 100,00 % | 0 | 0 | 0 | 4 | 0 |
| Aide lexicale | 59 | 54 | 5 | 91,53 % | 1 | 3 | 1 | 59 | 5 |
| Amorce juste | 73 | 53 | 20 | 72,60 % | 0 | 13 | 7 | 73 | 20 |
| Explication juste | 115 | 63 | 52 | 54,78 % | 0 | 27 | 25 | 115 | 52 |
| Retour incorrect | 345 | 252 | 93 | 73,04 % | 5 | 63 | 25 | 347 | 93 |
| Encouragement | 2 | 2 | 0 | 100,00 % | 0 | 0 | 0 | 2 | 0 |
| Carte de leçon | 13 | 11 | 2 | 84,62 % | 1 | 1 | 0 | 67 | 2 |
| Accès et navigation | 18 | 17 | 1 | 94,44 % | 0 | 0 | 1 | 37 | 1 |
| Guide · repérage | 26 | 23 | 3 | 88,46 % | 0 | 1 | 2 | 48 | 3 |
| Libellé exercice | 19 | 18 | 1 | 94,74 % | 1 | 0 | 0 | 19 | 1 |
| Retour · repérage | 3 | 2 | 1 | 66,67 % | 0 | 1 | 0 | 3 | 1 |
| Progression | 3 | 1 | 2 | 33,33 % | 0 | 2 | 0 | 17 | 2 |
| Bilan | 10 | 9 | 1 | 90,00 % | 0 | 0 | 1 | 10 | 1 |
| **Ensemble** | 1476 | 1088 | 388 | 73,71 % | 15 | 258 | 115 | 1593 | 388 |

« Explication » désigne le commentaire de la formule. « Explication juste » désigne le texte du champ `explanation` après validation. Les 104 groupes des exemples comportent 104 traductions et 103 rôles français. Le rôle `하다 → 해요` de la leçon 9 a été vérifié en contexte et écarté du compte français. Les notes utiles des guides figurent dans les rubriques correspondantes. Aucun des 115 exercices actifs ne fournit de note `memo` autonome.

<a id="charte"></a>
## 4. Décisions éditoriales et charte

### Ce qui revient dans les leçons

- **Préciser le critère du choix.** En leçon 2, 입니다 et 이에요 peuvent tous deux être polis. Le registre courant en -요 rend la réponse attendue identifiable. En leçon 12, la destination et le moment peuvent partager la même particule dans une seule phrase.
- **Donner une situation crédible.** Les leçons 10, 12, 14 et 19 énumèrent parfois les intentions que le personnage n’a pas. Garder la précision qui écarte une autre lecture plausible. Déplacer la comparaison des autres choix dans le retour.
- **Réserver la réponse à la correction.** En leçons 13 et 17, le contexte nomme directement 의 ou 인분. Demander le sens ou le rôle de la forme suffit dans ces deux exercices.
- **Distinguer ce que la phrase veut dire de la façon dont elle se construit.** Les gloses de 학생이, de 두 장 et de 한국어 doivent rendre visible le rôle des éléments coréens. Pour 2층, « niveau 2 » évite de décaler d’un étage un lecteur habitué au rez-de-chaussée français.
- **Donner une fonction à chaque ligne.** En leçons 1 à 14, la validation courte et le paragraphe suivant sont lus ensemble. La première peut nommer l’indice bien repéré, la seconde montrer un contraste. À partir de la leçon 15, « Oui. » introduit directement l’explication. Le retirer partout n’apporterait pas en soi d’information utile.
- **Préserver les cas déjà réussis.** La traduction « Je bois du café. » pour 커피를 마셔요, la règle de localisation avec 에 et 있어요 en leçon 8 et l’explication de la consonne finale dans le retour sur 이나 après 커피 en leçon 20 remplissent leur fonction. La répétition du premier exemple dans le détail permet d’en étudier les groupes.

### Rapprochement des trois lectures

Les agents ont traité respectivement les leçons 1–8, 9–15 et 16–20. Ils ont remis 118, 122 et 106 observations. Les 346 entrées ont été rapprochées des champs actifs. Une notation exclusivement coréenne de la carte 12 (`concepts.ts:256`, `에 가요 ; 에 만나요`) reste hors du compte français. Elle illustre la dépendance au libellé de la carte. Les 345 autres cibles étaient distinctes. La coordination a ajouté 49 constats, dont sept communs.

Les arbitrages ont porté sur la gravité et les usages partagés. « Le café, je le bois » en leçon 10 et la ponctuation du retour sur 봉투 보여 주세요 en leçon 16 sont classés P1. Le contexte permet de retrouver le sens malgré l’ambiguïté. La même glose « ticket » a été harmonisée en « billet » pour les leçons 6, 13 et 17. On conserve « Corée » en leçon 4 et « est-ce ? » dans 누구예요? en leçon 6. Leurs autres emplois demandent une correction locale. Les deux champs de la ligne 925 de `lessonGuides.ts` ont chacun leur fonction.

### Charte courte pour la suite

1. Tutoyer l’élève et commencer la consigne par une action observable. Dans un dialogue traduit, choisir le pronom français qui convient à la relation entre les interlocuteurs.
2. Présenter l’intention, puis une phrase, puis l’indice qui permet de la construire. Définir les termes spécialisés à la première rencontre. Employer « consonne finale (받침) », « radical », « particule », « thème », « sujet » et « classificateur » avec un exemple.
3. Réserver « thème » à ce dont on parle. Distinguer sujet, objet et complément de 아니다. Garder les formes coréennes attachées ou espacées conformément à la construction étudiée.
4. Distinguer registre poli courant, registre formel et registre familier. La déférence d’un pronom et la terminaison de la phrase sont deux indices distincts.
5. Dire quand une règle s’applique. Si une autre réponse est possible ailleurs, expliquer ce qu’elle exprime puis revenir à l’intention de la consigne.
6. En cas de réussite, nommer l’indice pertinent. En cas d’erreur, expliquer le choix réel et montrer comment le corriger. Relire le tout avec l’encadré de réponse et le bilan.
7. Traduire la phrase entière en français naturel. Réserver aux gloses les précisions de construction. Ne conserver une image mnémotechnique que si elle aide à retrouver la règle.
8. Avant toute modification future, relever la clé japonaise et les réemplois. Vérifier ensuite guide, exercice, retour et bilan dans les deux langues.

<a id="japonais"></a>
## 5. Dépendances japonaises

La colonne **JA** indique le mécanisme concerné par chaque proposition. La présence d’une traduction a été contrôlée. La qualité linguistique du japonais ne fait pas partie de cette phase.

Dans `data/localized/grammarRegistry.ts:1065–1082`, `grammarCopyId(module, sourceText)` construit la clé avec le nom du module, deux tirets bas et le texte encodé par `encodeURIComponent`, en remplaçant aussi les points par `%2E`. Par exemple, « POUR CET EXERCICE » est associé à `shared__POUR%20CET%20EXERCICE`. La proposition FR-003 dispose déjà de la clé `shared__R%C3%89PONSE%20ATTENDUE` dans le même catalogue (lignes 430–431). Modifier une apostrophe, une espace interne ou un point peut changer la clé.

Le périmètre est déterminé par `app/(tabs)/grammar/_layout.tsx:9–17` et `lib/i18n/contentLocalizationScope.ts`. Le fournisseur `lib/i18n/ContentLocalizationProvider.tsx:39–61` laisse le français intact et isole les espaces extérieures avant résolution en japonais. `components/app-text.tsx:280–292,332–337` applique ce traitement aux chaînes et aux libellés accessibles. `lib/i18n/grammarText.ts:75–94` cherche dans la leçon, puis dans `shared`, puis traite les guillemets. Un échec peut laisser apparaître le français. Les fichiers JSON Grammaire ne suffisent donc pas à établir les dépendances.

| Code | Source et résolution | À vérifier lors d’une correction future |
| --- | --- | --- |
| H | Titre et objectif · grammarRegistry.ts:865–870 | Clés de leçon et hub reconstruites depuis stages.ts. Vérifier également l’intitulé accessible de la fenêtre et les recommandations qui citent le titre. |
| C | Carte · grammarRegistry.ts:486,842–851,901–905 | Clés françaises explicites du hub et, selon la chaîne, de CONCEPT_COPY. Vérifier aussi la version shared du raccourci et son libellé accessible. |
| G | Guide · grammarRegistry.ts:872–900 et grammarGuidesJapanese.ts | Clé reconstruite à partir du texte français. L’équivalent est apparié par champ et indice. Garder alignés exemples, parties et erreurs. Vérifier le sens et les collisions avec un autre champ. |
| D | Consigne · grammarText.ts:19–53 et grammarDrillsJapanese.ts | Priorité à l’identifiant stable du drill. Revoir aussi la clé reconstruite et le repli en cas de session antérieure. |
| L | Exercice · grammarRegistry.ts:908–930 | Contexte, stimulus ou consigne par correspondance exacte dans la leçon. Vérifier la clé reconstruite, les guillemets et toute ancienne session enregistrée. |
| S | Texte commun · grammarRegistry.ts:317–481 | Correspondance française explicite. Mettre à jour la clé et vérifier les réemplois. Si seul un exercice est concerné, laisser le libellé par défaut intact. |
| T | Résolution de patron · grammarText.ts:95–150 | Contrôler le motif et les substitutions. Les motifs des lignes 129 et 131 admettent déjà le singulier et le pluriel. |
| X | Explication · grammarRegistry.ts:917–922 et grammarFeedbackDisplay.ts | Clé reconstruite et traduction de secours. La réponse juste japonaise utilise en priorité sa propre table de retours. |
| F | Retour direct · grammarFeedbackDisplay.ts:16–76 et grammarFeedbackJapanese.ts | Le texte français de l’amorce ou de la raison ne sert pas de clé directe. Contrôler la même branche japonaise par leçon, exercice et réponse. |
| V | Options françaises · grammarDrillsJapanese.ts:468–477 et grammarFeedbackJapanese.ts:465–469 | Valeurs utilisées pour le score et comme clés littérales, y compris dans feedback.ts:1089–1091. Les quatre options sont conservées. V/F signale un retour indexé par un distracteur français. |
| A | Aide · grammarVocabularyJapanese.ts:226–241 | La clé principale est coréenne, avec adaptations par étape ou exercice. Le français peut servir de repli. Conserver la portée de la glose et le découpage. |
| B | Badge · components/ui/entitlement-badge.tsx:15–26 et locales/fr/common.json:15–18 | Clé sémantique accessBadge dans common. Seuls les libellés rendus sur ces leçons ont été inclus. |
| +R | Réemploi · grammarRegistry.ts:987–1044 | La révision partagée réutilise des consignes préfixées et des champs de ces exercices. Vérifier l’association lors de la modification. Aucun audit de la révision elle-même. |

**Points de vigilance vérifiés**

- Les 115 consignes ont un chemin de résolution. 111 ont une consigne japonaise par identifiant. En L1, `coffee-order` utilise le texte commun et `home-order`, `book-order`, `friend-order` utilisent le catalogue de la leçon. Les 115 consignes sont aussi référencées dans le catalogue préfixé de révision.
- En L19, `friend-with-context` et `student-with-context` partagent la consigne `Complète avec la forme de (이)랑 qui signifie « avec ».` Les lignes 587–596 de `grammarDrillsJapanese.ts` distinguent 친구 et 학생. Une recherche fondée uniquement sur la phrase française perd cette distinction.
- En L7, `grammarVocabularyJapanese.ts:232–235` adapte déjà 한국 à 한국어 dans `friend-vowel`. Le même ID apparaît aux leçons 2 et 4. En L15, le stimulus de `absence-vs-identity` et sa traduction ont des guillemets propres. Contrôler les guillemets réellement ajoutés autour du stimulus.
- En L16, les valeurs françaises de `iced-americano-meaning` sont à préserver jusque dans leur ponctuation. Des propositions sur les explications ne changent aucune de ces valeurs.
- Une clé générée de nouveau au chargement peut suivre la nouvelle chaîne tout en gardant une traduction devenue sémantiquement inexacte. À l’inverse, la clé d’un texte sauvegardé avant la modification peut disparaître. Rejouer ces deux cas après validation.

<a id="corrections"></a>
## 6. Tableaux de correction

Les tableaux donnent le **champ source actuel** à rechercher, puis le texte proposé pour ce champ. Les identifiants entre crochets commencent à zéro. Pour un choix erroné, l’identifiant après le point médian est la réponse sélectionnée. Le préfixe calculé et l’encadré ne sont pas à recopier dans le champ. La section 8 restitue les retours complets et l’ordre des éléments à l’écran. Les chemins sont relatifs à la racine du dépôt.

Les sept lignes communes s’appliquent aux vingt titres du tableau 2. Elles visent les textes visibles dans ces leçons. Les autres écrans qui réemploient les composants n’ont pas fait l’objet d’une revue indépendante.

<a id="l00"></a>
### Éléments communs aux leçons 1 à 20

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-001 | P1 | L01 à L20 · titres au tableau 2 | components/grammar/GrammarLessonGuide.tsx:284 | GrammarLessonGuide.284 | Guide · repérage | Lis la phrase comme une architecture | Repère le rôle de chaque groupe de mots | La métaphore architecturale ne dit pas quoi observer dans les étiquettes sous la phrase. | S |
| FR-002 | P1 | L01 à L20 · titres au tableau 2 | app/(tabs)/grammar/[stageId].tsx:83–84,1093,1464 | scoreLabel · 0 | Progression | 0 réponses correctes · 0 réponses correctes sur 5. | 0 réponse correcte · 0 réponse correcte sur 5. | Après zéro, le français emploie le singulier. Corriger la même flexion au début de la séance et dans « 0 réponse correcte sur 5. » au bilan. Les résultats de 1 à 5 restent inchangés. | T |
| FR-003 | P1 | L01 à L20 · titres au tableau 2 | app/(tabs)/grammar/[stageId].tsx:1388 | [stageId].1388 | Retour · repérage | POUR CET EXERCICE | RÉPONSE ATTENDUE | Au-dessus de la réponse correcte, « Pour cet exercice » ne précise pas ce que montre l’encadré. Cette formulation reste valable si un autre choix est grammatical. | S |
| FR-004 | P2 | L01 à L20 · titres au tableau 2 | components/grammar/GrammarLessonGuide.tsx:240 | GrammarLessonGuide.240 | Guide · repérage | Une construction en trois mouvements | Suis ces trois étapes | « Mouvements » décrit mal les trois opérations que l’élève va effectuer. | S |
| FR-005 | P2 | L01 à L20 · titres au tableau 2 | components/grammar/GrammarLessonGuide.tsx:407 | GrammarLessonGuide.407 | Guide · repérage | Compare le réflexe et la forme juste | Compare chaque erreur avec sa correction | Le « réflexe » peut être une hypothèse grammaticale ou une construction. Les deux colonnes donnent une erreur et sa correction. | S |
| FR-006 | P2 | L01 à L20 · titres au tableau 2 | app/(tabs)/grammar/[stageId].tsx:1026 | [stageId].1026 | Accès et navigation | L’explication s’ouvre dans une mini-leçon dédiée. Tu pourras la consulter à nouveau pendant les exercices sans perdre ta progression. | Tu peux revoir l’explication à tout moment pendant les exercices sans perdre ta progression. | La première phrase décrit le contenant. La seconde donne l’information utile avant de commencer. | S |
| FR-007 | P2 | L01 à L20 · titres au tableau 2 | app/(tabs)/grammar/[stageId].tsx:1474 | [stageId].1474 | Bilan | PRÉCISION | TAUX DE RÉUSSITE | Le pourcentage indique la proportion de réponses justes. « Précision » pourrait désigner la qualité des formulations. | S |

<a id="l01"></a>
### L01 · L’ordre de la phrase

Étape `sentence-structure` · [Vérifier les textes et branches](#v01)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-008 | P0 | L01 · L’ordre de la phrase | data/grammar/practiceDrills.ts:233,323–330 | subject-omission.displayLabel | Libellé exercice | RÉPLIQUE À COMPLÉTER | PHRASE À EXPRIMER | La réplique française est entière et il faut choisir une phrase coréenne. Restreindre le changement à cet exercice, via son libellé propre. Conserver le libellé de la leçon 15, où la réplique comporte bien un blanc. | S |
| FR-009 | P1 | L01 · L’ordre de la phrase | data/grammar/concepts.ts:32 | sentence-order.form | Notation | prédicat final ; sujet souvent omis | verbe ou adjectif à la fin · sujet souvent omis | Le premier aperçu emploie « prédicat » avant toute définition. Les deux catégories de mots donnent un repère concret. | C |
| FR-010 | P1 | L01 · L’ordre de la phrase | data/grammar/lessonGuides.ts:55 | mainRule | Règle | Pour construire la phrase neutre demandée dans les exercices, place d'abord le thème, puis l'objet, le lieu ou le moment, et termine par le verbe. Tu peux omettre le sujet s'il est déjà compris. | Dans ces exercices, commence par le thème si tu le précises. Ajoute les compléments utiles, par exemple le lieu et l’objet. Termine par le verbe. Tu peux omettre le sujet si on sait déjà de qui tu parles. | L’énumération peut faire croire que l’objet doit précéder le lieu. Dans book-order et friend-order, le lieu ou le moment précède l’objet. | G |
| FR-011 | P1 | L01 · L’ordre de la phrase | data/grammar/lessonGuides.ts:59 | formula.explanation | Explication | Dans 저는 커피를 마셔요, 저는 présente la personne, 커피를 indique ce qu'elle boit et 마셔요 exprime l'action. Dans 집에 가요, le sujet n'est pas écrit. | Dans 저는 커피를 마셔요, 저는 indique de qui on parle et 커피를 ce qu’on boit. Le verbe 마셔요 exprime l’action. C’est le prédicat de cette phrase. Dans 집에 가요, le sujet est sous-entendu. | Définir « prédicat » avant les deux étiquettes des exemples et la correction, puis rappeler que le sujet peut aussi rester implicite à l’oral. | G |
| FR-012 | P1 | L01 · L’ordre de la phrase | data/grammar/lessonGuides.ts:108 | memoryTip | Astuce | Imagine une phrase comme une scène qui garde son action pour la fin : tout se prépare, puis le prédicat tombe. | Repère l’action et garde le verbe pour la fin. Pour « je bois du café », termine par 마셔요. | « Le prédicat tombe » impose une image opaque au premier contact avec l’ordre des mots. | G |
| FR-013 | P1 | L01 · L’ordre de la phrase | data/grammar/practiceDrills.ts:327 | subject-omission.explanation | Explication juste | Puisque la question indique déjà qui répond, 학교에 가요 suffit. 저는 학교에 가요. est grammatical, mais répète inutilement le sujet dans ce contexte. | On sait déjà que tu parles de toi. 학교에 가요 suffit donc. Tu pourrais aussi dire « 저는 학교에 가요 », mais la consigne demande de laisser le sujet sous-entendu. | Le point interne interrompt la phrase française. Présenter l’omission comme le choix demandé sans juger 저는 incorrect. | X+R |
| FR-014 | P1 | L01 · L’ordre de la phrase | data/grammar/practiceDrills.ts:330 | subject-omission.prompt | Consigne | Choisis une réponse brève, sans « moi » répété, et garde le verbe à la fin. | Choisis la réponse qui laisse le sujet sous-entendu et se termine par le verbe. | « Moi » ne figure pas dans la question. Il s’agit d’omettre un sujet compris grâce au contexte. | D+R |
| FR-015 | P1 | L01 · L’ordre de la phrase | app/(tabs)/grammar/[stageId].tsx:329 | subject-omission.correct | Amorce juste | Oui, ta réponse va directement au lieu puis au verbe, sans répéter « moi ». | Oui, même sans 저는, on comprend que tu parles de toi. | « Ta réponse va directement au lieu » est maladroit. La raison de l’omission est le contexte. | F |
| FR-016 | P1 | L01 · L’ordre de la phrase | lib/grammar/feedback.ts:84 | home-order · 저는 가요 집에. | Retour incorrect | 집에, la destination, est placé après 가요. Dans cette phrase neutre, il doit précéder le verbe. | Tu as placé la destination 집에 après 가요. Dans l’ordre neutre demandé, place 집에 avant le verbe. | Évite l’accord hésitant de « placé » et « il » après l’apposition féminine « la destination ». | F |
| FR-017 | P1 | L01 · L’ordre de la phrase | lib/grammar/feedback.ts:106 | subject-omission · 저는 학교에 가요. | Retour incorrect | Cette phrase est grammaticale, mais 저는 répète « moi » alors que la question indique déjà qui répond. On demandait une réponse sans sujet répété. | Cette phrase est correcte. Comme on sait déjà que tu parles de toi, la consigne te demande de laisser le sujet sous-entendu. Tu peux donc omettre 저는. | La phrase proposée ne répète pas littéralement « moi ». Elle explicite qui répond. | F |
| FR-018 | P2 | L01 · L’ordre de la phrase | data/grammar/lessonGuides.ts:100 | commonMistakes[0].correction | Correction | Regroupe d'abord le contexte et les compléments, puis place le prédicat à la fin. | Pars de « Je bois du café ». En coréen, place d’abord ce que tu bois, 커피를, puis l’action, 마셔요. | Face à l’ordre français, montrer précisément quels éléments permuter aide davantage qu’un rappel abstrait. | G |
| FR-019 | P2 | L01 · L’ordre de la phrase | data/grammar/practiceDrills.ts:329 | subject-omission.context | Contexte | On te demande « Où allez-vous ? ». Réponds naturellement sans répéter « je » : la personne qui parle est déjà connue. | On te demande « Où allez-vous ? » On sait donc déjà que tu parles de toi. | La consigne voisine précise déjà la brièveté et l’omission, et le pronom de la question est « vous ». | L+R |

<a id="l02"></a>
### L02 · Dire ce que c’est

Étape `identify-with-copula` · [Vérifier les textes et branches](#v02)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-020 | P0 | L02 · Dire ce que c’est | data/grammar/practiceDrills.ts:344 | student-batchim.prompt | Consigne | Tu te présentes : choisis la terminaison polie correcte. | Complète ta présentation au registre poli courant en -요. | 입니다 est également une terminaison polie correcte, classée fausse dans ce QCM. Il faut spécifier le registre courant. | D+R |
| FR-021 | P0 | L02 · Dire ce que c’est | data/grammar/practiceDrills.ts:355 | doctor-vowel.prompt | Consigne | Tu identifies cette personne : choisis la terminaison polie correcte. | Au registre poli courant en -요, comment dis-tu que cette personne est médecin ? | 의사입니다 est aussi poli et grammatical. Seule la consigne de registre permet de l’écarter. | D+R |
| FR-022 | P1 | L02 · Dire ce que c’est | data/grammar/lessonGuides.ts:135 | steps[2].explanation | Étape · méthode | La copule forme un seul bloc avec le nom : 학생이에요 et 마크예요. | 이에요 et 예요 sont deux formes de la copule, qui correspond ici au verbe « être ». Écris-les directement après le nom, comme dans 학생이에요 et 마크예요. | Introduire le sens du terme « copule » avant de le réutiliser dans les décompositions et les corrections. | G |
| FR-023 | P1 | L02 · Dire ce que c’est | data/grammar/lessonGuides.ts:163 | commonMistakes[1].correction | Correction | Écoute seulement le dernier son du nom coréen : consonne ou voyelle. | Regarde la dernière syllabe du nom coréen écrit. Y a-t-il une consonne finale ? | Dans 학생이에요 ou 책이에요, la liaison peut masquer la frontière à l’oreille. Le nom écrit est visible dans chaque exercice. | G |
| FR-024 | P1 | L02 · Dire ce que c’est | data/grammar/lessonGuides.ts:167 | memoryTip | Astuce | Une consonne finale demande le petit pont 이 avant 에요 ; après une voyelle, 예요 suffit. | Compare 책이에요 et 친구예요. Après la consonne ㄱ de 책, tu vois 이 au début de 이에요. Après la voyelle ㅜ de 친구, écris directement 예요. | Le « petit pont » favorise une reconstruction en 에요 ou 이예요, précisément l’un des pièges proposés. | G |
| FR-025 | P1 | L02 · Dire ce que c’est | data/grammar/practiceDrills.ts:366 | book-batchim.prompt | Consigne | Confirme son identité en choisissant la bonne terminaison. | Choisis la terminaison qui confirme que c’est un livre. | Le possessif « son » peut renvoyer à l’ami. « Identité » convient mal à un livre. | D+R |
| FR-026 | P1 | L02 · Dire ce que c’est | lib/grammar/feedback.ts:220 | friend-vowel · 아니에요 | Retour incorrect | « 친구아니에요 » n'est pas une négation complète : on dirait 친구가 아니에요. Or, ici, tu confirmes que c'est ton ami : 친구예요. | 아니에요 sert à nier. Pour dire « ce n’est pas mon ami », on écrirait 친구가 아니에요, avec un espace avant 아니에요. Ici, tu confirmes que c’est ton ami. Dis 친구예요. | « Pas une négation complète » n’explicite ni l’espace ni le rôle de la négation. La particule peut s’omettre à l’oral. | F |
| FR-027 | P2 | L02 · Dire ce que c’est | data/grammar/lessonGuides.ts:119 | formula.explanation | Explication | Applique ce choix au nom coréen, et non à sa traduction : 학생이에요, 의사예요, 책이에요 et 친구예요. Ce sont les mêmes formes que tu dois reconnaître dans les exercices. | Regarde la fin du nom coréen. Compare 학생이에요 et 책이에요 après une consonne, puis 의사예요 et 친구예요 après une voyelle. | Regrouper les exemples par terminaison rend le critère visible. La dernière phrase n’aide pas à choisir. | G |
| FR-028 | P2 | L02 · Dire ce que c’est | data/grammar/lessonGuides.ts:130 | steps[1].explanation | Étape · méthode | Après une consonne, emploie 이에요. Après une voyelle, emploie la forme plus légère 예요. | Après une consonne finale, emploie 이에요. Après une voyelle, emploie 예요. | « Plus légère » ne désigne aucun critère de choix et peut suggérer une différence de registre. | G |
| FR-029 | P2 | L02 · Dire ce que c’est | data/grammar/practiceDrills.ts:377 | friend-vowel.prompt | Consigne | Présente ton ami avec la bonne terminaison polie. | Au registre poli courant, confirme que c’est ton ami. | Le contexte appelle une confirmation et non une présentation spontanée. | D+R |

<a id="l03"></a>
### L03 · Parler avec politesse

Étape `polite-register` · [Vérifier les textes et branches](#v03)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-030 | P1 | L03 · Parler avec politesse | data/grammar/stages.ts:133 | polite-register.communicativeGoal | Objectif | Employer le niveau poli attendu | Employer le registre poli courant en -요 | « Attendu » laisse le but implicite. Plusieurs réponses possibles sont polies, une seule correspond au registre étudié. | H |
| FR-031 | P1 | L03 · Parler avec politesse | data/grammar/lessonGuides.ts:174 | mainRule | Règle | Dans les exercices, choisis la forme au présent poli courant : 좋아요, 괜찮아요, 먹어요 ou 가요. Ne colle pas simplement 요 à la forme du dictionnaire. | Dans ces exemples, pars de la forme familière au présent et ajoute 요. Ainsi, 먹어 devient 먹어요. Pour te présenter, choisis 학생이에요. 학생입니다 est aussi poli, mais plus formel. | Le guide rapide donne directement quatre solutions et laisse de côté l’exercice d’identification. Le contraste entre les deux registres explique le choix. | G |
| FR-032 | P1 | L03 · Parler avec politesse | data/grammar/lessonGuides.ts:189 | steps[1].explanation | Étape · méthode | Transforme le verbe ou l'adjectif dans sa forme polie courante, par exemple 괜찮다 devient 괜찮아요. | Avec 괜찮다, enlève 다 et ajoute 아 pour obtenir 괜찮아. Ajoute ensuite 요 pour dire 괜찮아요. | « Transforme […] dans » est maladroit et ne montre pas la forme intermédiaire exigée par la formule. | G |
| FR-033 | P1 | L03 · Parler avec politesse | data/grammar/lessonGuides.ts:218 | commonMistakes[0].correction | Correction | Conjugue d'abord la base : 괜찮아요. | Passe d’abord de 괜찮다 à 괜찮아. Ajoute ensuite 요 pour obtenir 괜찮아요. | La correction demandait de commencer par la base, mais ne montrait que le résultat final. | G |
| FR-034 | P1 | L03 · Parler avec politesse | data/grammar/lessonGuides.ts:226 | memoryTip | Astuce | Entends 요 comme un atterrissage en douceur : il se place tout à la fin et rend la phrase socialement sûre. | Compare 좋아 et 좋아요. Pour répondre poliment à une personne que tu connais peu, garde le 요 final de 좋아요. | L’image de l’atterrissage et la promesse de convenir à toute situation masquent le choix de registre selon l’interlocuteur. | G |
| FR-035 | P1 | L03 · Parler avec politesse | data/grammar/practiceDrills.ts:423 | eat-daily.context | Contexte | Pendant le déjeuner, tu parles de ce que tu manges maintenant à un collègue. | Au déjeuner, tu dis à un collègue ce que tu es en train de manger. | Le complément « à un collègue » se rattache trop tard à « parles », après « manges ». | L+R |
| FR-036 | P1 | L03 · Parler avec politesse | data/grammar/vocabularyHints1to9.ts:19 | good-daily · 좋다 | Aide lexicale | être bon | convenir, plaire | Dans la scène au restaurant, la personne accepte une proposition. « Être bon » suggère à tort un jugement sur un plat. | A |
| FR-037 | P1 | L03 · Parler avec politesse | lib/grammar/feedback.ts:260 | good-daily · 좋습니다 | Retour incorrect | 좋습니다 signifie « c'est bien » au présent, mais au registre formel. Ici, avec le serveur, on demande le poli courant 좋아요. | 좋습니다 exprime ton accord au registre formel. Pour dire « ça me convient » au registre poli courant, choisis 좋아요. | Le sens visé est l’acceptation d’une proposition. « C’est bien » laisse entendre une évaluation. | F |
| FR-038 | P1 | L03 · Parler avec politesse | lib/grammar/feedback.ts:261 | good-daily · 좋아 | Retour incorrect | 좋아 dit bien « c'est bien », mais au registre familier. Pour répondre poliment au serveur, on dit 좋아요. | 좋아 exprime ton accord sur un ton familier. Pour dire « ça me va » poliment, choisis 좋아요. | Le tour « dit bien “c’est bien” » répète le même adverbe et n’exprime pas clairement l’accord. | F |
| FR-039 | P2 | L03 · Parler avec politesse | app/(tabs)/grammar/[stageId].tsx:298 | eat-daily.correct | Amorce juste | Oui, 먹어요 est le présent poli courant de 먹다. | Oui, 먹어 devient 먹어요 quand tu ajoutes la marque de politesse 요. | La ligne suivante répète la correspondance 먹다 → 먹어요. Montrer la base permet d’appliquer la formule. | F |
| FR-040 | P2 | L03 · Parler avec politesse | app/(tabs)/grammar/[stageId].tsx:301 | go-daily.correct | Amorce juste | Oui, 가요 est le présent poli courant de 가다, sans registre formel. | Oui, pour dire poliment que tu y vas maintenant, ajoute 요 à 가. | La seconde ligne développe déjà le contraste entre les registres. La première peut montrer directement comment former 가요. | F |
| FR-041 | P2 | L03 · Parler avec politesse | lib/grammar/feedback.ts:275 | eat-daily · 먹습니다 | Retour incorrect | 먹습니다 parle de manger au présent, mais au registre formel. Pour cette conversation ordinaire entre collègues, dis 먹어요. | 먹습니다 est le présent formel de 먹다, « manger ». Avec ton collègue, la consigne demande le présent poli courant 먹어요. | « Parle de manger » décrit maladroitement une conjugaison et le contexte professionnel n’exclut pas le style formel en soi. | F |
| FR-042 | P2 | L03 · Parler avec politesse | lib/grammar/feedback.ts:285 | go-daily · 갔어요 | Retour incorrect | 갔어요 veut dire « je suis allé(e) » au passé. Ici, tu parles d'où tu vas maintenant : 가요. | 갔어요 signifie « je suis allé(e) ». Ici, tu dis où tu vas maintenant. Choisis 가요. | La formule « tu parles d’où tu vas » peut évoquer le point de départ. Le contraste passé et présent reste explicite. | F |

<a id="l04"></a>
### L04 · Dire ce dont on parle

Étape `introduce-topic` · [Vérifier les textes et branches](#v04)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-043 | P1 | L04 · Dire ce dont on parle | data/grammar/stages.ts:165 | introduce-topic.communicativeGoal | Objectif | Se présenter et annoncer son sujet | Se présenter et indiquer le thème de la phrase | « Sujet » est ambigu ici, puisque la leçon 7 présente ensuite la particule de sujet 이/가. | H |
| FR-044 | P1 | L04 · Dire ce dont on parle | data/grammar/lessonGuides.ts:253 | steps[2].explanation | Étape · méthode | Dis ensuite ce que tu veux apprendre ou affirmer sur ce thème. La particule ne se traduit pas toujours mot à mot. | Dis ensuite ce que tu veux préciser à propos de ce thème. Tu n’as pas toujours besoin de traduire 은 ou 는 en français. | « Ce que tu veux apprendre » suggère une demande d’information alors que l’élève apporte une précision. | G |
| FR-045 | P1 | L04 · Dire ce dont on parle | data/grammar/lessonGuides.ts:286 | memoryTip | Astuce | 은/는 ouvre un dossier : « à propos de ceci… ». Tout ce qui suit vient remplir ce dossier. | Essaie de commencer par « quant à… ». Dans 오늘은 쉬어요, « aujourd’hui » est le thème. Selon le contexte, on peut ainsi l’opposer aux autres jours. | L’image du dossier ajoute une étape mentale sans aider à repérer le contraste. | G |
| FR-046 | P1 | L04 · Dire ce dont on parle | data/grammar/practiceDrills.ts:575 | je-vowel.context | Contexte | Tu te présentes à une nouvelle connaissance : 'Quant à moi, je suis étudiant. | Tu te présentes à une nouvelle connaissance. Tu dis « Moi, je suis étudiant. » | Une apostrophe ouvre la citation sans la fermer. « Moi, je » correspond à la présentation orale, « quant à moi » reste le repère de la consigne. | L+R |
| FR-047 | P1 | L04 · Dire ce dont on parle | data/grammar/practiceDrills.ts:587 | today-batchim.prompt | Consigne | Marque explicitement aujourd’hui comme thème contrastif avec 은/는. | Choisis 은 ou 는 pour opposer aujourd’hui aux autres jours. | « Thème contrastif » n’a pas été défini. L’action attendue suffit à rendre la notion compréhensible. | D+R |
| FR-048 | P1 | L04 · Dire ce dont on parle | data/grammar/practiceDrills.ts:597 | coffee-vowel.context | Contexte | Tu bois d’autres boissons, mais tu veux opposer explicitement le café, que tu ne bois pas. | Tu bois du thé et de l’eau. Le café, tu n’en bois pas. | « Opposer explicitement le café » est abstrait. La scène donne un contraste concret. | L+R |
| FR-049 | P1 | L04 · Dire ce dont on parle | data/grammar/practiceDrills.ts:598 | coffee-vowel.prompt | Consigne | Marque explicitement le café comme thème contrastif avec 은/는. | Choisis 은 ou 는 pour opposer le café aux autres boissons. | Même notion qu’avec 오늘. La consigne rend la fonction de la particule plus accessible. | D+R |
| FR-050 | P1 | L04 · Dire ce dont on parle | data/grammar/practiceDrills.ts:617 | friend-vowel.explanation | Explication juste | 친구 finit par la voyelle ㅜ. Comme vous parlez déjà de ton ami, 친구는 한국 사람이에요 reprend ce thème ; 친구가 focaliserait plutôt « qui est coréen ? ». | 친구 finit par la voyelle ㅜ et prend 는 pour reprendre le thème. 친구는 한국 사람이에요 ajoute une information sur ton ami. Avec 친구가, tu répondrais plutôt à « Qui est coréen ? » | Le verbe « focaliserait » porte sur la réponse à la question, et non sur la question elle-même. La reformulation donne les deux usages. | X+R |
| FR-051 | P1 | L04 · Dire ce dont on parle | lib/grammar/feedback.ts:334 | today-batchim · 을 | Retour incorrect | 을 marque normalement l’objet d’une action. Ici, tu ne fais pas quelque chose à « aujourd’hui » : tu le mets en contraste avec les autres jours. Dis 오늘은 쉬어요. | 을 peut marquer un complément d’objet. Ici, tu veux opposer aujourd’hui aux autres jours. Comme 오늘 finit par ㄹ, choisis 은 dans 오늘은 쉬어요. | L’image d’une action faite à « aujourd’hui » induit une définition trop étroite de 을 et n’explique pas le choix de 은. | F |
| FR-052 | P1 | L04 · Dire ce dont on parle | lib/grammar/feedback.ts:350 | friend-vowel · 가 | Retour incorrect | « 친구가 한국 사람이에요 » est grammatical si tu soulignes « qui est coréen ? ». Ici, vous parlez déjà de ton ami : pour ajouter une information à ce thème, dis 친구는 한국 사람이에요. | 친구가 한국 사람이에요 convient si tu réponds à « Qui est coréen ? » Ici, ton ami est déjà le thème. Reprends-le avec 는 dans 친구는 한국 사람이에요. | On met en relief la réponse à une question. « Souligner qui est coréen ? » prête à confusion. | F |
| FR-053 | P2 | L04 · Dire ce dont on parle | data/grammar/practiceDrills.ts:586 | today-batchim.context | Contexte | Tu te reposes aujourd’hui, contrairement aux autres jours : tu mets précisément aujourd’hui en contraste. | D’habitude, tu travailles. Aujourd’hui, tu te reposes. | Le contraste se comprend dans la situation, sans répéter la consigne. | L+R |
| FR-054 | P2 | L04 · Dire ce dont on parle | data/grammar/practiceDrills.ts:619 | friend-vowel.context | Contexte | Vous parlez déjà de ton ami : tu précises simplement qu’il est coréen, sans répondre à « qui est coréen ? ». | Vous parlez déjà de ton ami. Tu ajoutes qu’il est coréen. | La mention de la question écartée anticipe le mauvais choix. La première phrase suffit à établir le thème. | L+R |
| FR-055 | P2 | L04 · Dire ce dont on parle | app/(tabs)/grammar/[stageId].tsx:284 | book-batchim.correct | Amorce juste | Oui, 책은 reprend le livre déjà évoqué comme thème, sans le présenter comme une découverte. | Oui, 책은 reprend le livre dont vous parliez. | « Sans le présenter comme une découverte » double une explication également présente en dessous. | F |

<a id="l05"></a>
### L05 · Montrer et identifier

Étape `demonstratives` · [Vérifier les textes et branches](#v05)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-056 | P1 | L05 · Montrer et identifier | data/grammar/lessonGuides.ts:303 | steps[0].explanation | Étape · méthode | Quand tu parles, prends ton propre point de vue : 이 pour ce que tu tiens, 그 pour ce qui est près de la personne en face et 저 pour ce qui est éloigné des deux. | Demande-toi de qui l’objet est le plus proche. S’il est près de toi, choisis 이. Près de l’autre personne, choisis 그. Loin de vous deux, choisis 저. | « Ce que tu tiens » peut faire croire qu’il faut toucher l’objet pour utiliser 이. | G |
| FR-057 | P1 | L05 · Montrer et identifier | data/grammar/lessonGuides.ts:311 | steps[2].title | Étape · titre | Complète normalement | Pose une question ou nomme l’objet | « Normalement » n’indique pas l’opération attendue. | G |
| FR-058 | P1 | L05 · Montrer et identifier | data/grammar/lessonGuides.ts:313 | steps[2].explanation | Étape · méthode | Ajoute ensuite la question ou l'identification, souvent avec 뭐예요? ou 이에요/예요. | Pour demander ce que c’est, dis par exemple 이거 뭐예요? Pour répondre, ajoute 이에요 ou 예요 au nom, comme dans 저 가방이에요. | L’expression « ajoute la question ou l’identification » ne montre pas où attacher la copule. | G |
| FR-059 | P1 | L05 · Montrer et identifier | data/grammar/lessonGuides.ts:319 | examples[0].french | Traduction | Qu'est-ce que cet objet-ci ? | Ça, qu’est-ce que c’est ? | La tournure « cet objet-ci » est peu spontanée dans un magasin. La décomposition d’이거 conserve la proximité du locuteur. | G |
| FR-060 | P1 | L05 · Montrer et identifier | data/grammar/lessonGuides.ts:345 | memoryTip | Astuce | Trace trois halos : 이 ici avec moi, 그 de ton côté, 저 là-bas au loin. | Imagine trois sacs. Celui que tu tiens se dit 이 가방, celui près de ton interlocuteur 그 가방 et celui au loin 저 가방. | L’image des halos et le changement de point de vue entre « moi » et « toi » compliquent la mémorisation. Conserver le locuteur comme repère. | G |
| FR-061 | P1 | L05 · Montrer et identifier | data/grammar/practiceDrills.ts:457 | this-bag.explanation | Explication juste | 이 se place devant un nom proche de la personne qui parle : ce sac, dans ta main, est 이 가방. 그 ou 저 changeraient la distance désignée. | Le sac est dans ta main, tout près de toi. Place donc 이 devant 가방 pour dire 이 가방. Ici, 그 désignerait un sac près de l’autre personne et 저 un sac loin de vous deux. | C’est l’objet qui est proche, et non le nom. La distinction spatiale devient concrète. | X+R |
| FR-062 | P1 | L05 · Montrer et identifier | data/grammar/practiceDrills.ts:468 | that-shoes.explanation | Explication juste | 그 se place devant un nom proche de ton interlocutrice : les chaussures sont près de la vendeuse, donc 그 신발. 이 viserait près de toi, 저 loin de vous deux. | Les chaussures sont près de la vendeuse à qui tu parles. Dis donc 그 신발. Ici, 이 désignerait des chaussures près de toi et 저 des chaussures loin de vous deux. | « Un nom proche » confond le mot et l’objet. « Viserait près de toi » est peu idiomatique. | X+R |
| FR-063 | P1 | L05 · Montrer et identifier | data/grammar/practiceDrills.ts:479 | far-building.explanation | Explication juste | 저 est le déterminant à placer devant un nom éloigné des deux personnes : 저 건물. 저기 désignerait plutôt un endroit là-bas, pas directement ce bâtiment. | Le bâtiment est loin de vous deux. Place 저 devant 건물 pour dire 저 건물. 저기 signifie « là-bas » et indique un lieu. | La distance concerne le bâtiment, et non le nom. La comparaison avec 저기 reste utile. | X+R |
| FR-064 | P1 | L05 · Montrer et identifier | lib/grammar/feedback.ts:387 | this-bag · 거기 | Retour incorrect | 거기 désigne un endroit proche de ton interlocuteur, pas un déterminant devant 가방. Pour le sac que tu tiens, dis 이 가방이에요. | 거기 désigne un lieu près de la personne à qui tu parles. Pour montrer le sac que tu tiens, place 이 devant 가방 et dis 이 가방이에요. | La phrase donne l’impression que 거기 pourrait désigner un déterminant. Il faut distinguer le rôle et le sens des deux mots. | F |
| FR-065 | P1 | L05 · Montrer et identifier | lib/grammar/feedback.ts:396 | far-building · 그 | Retour incorrect | 그 건물 pourrait désigner un bâtiment déjà évoqué ou proche de l'autre personne. Ici, il est loin de vous deux et nouveau : 저 건물이에요. | 그 건물 pourrait désigner un bâtiment déjà évoqué ou près de l’autre personne. Ici, tu le montres pour la première fois et il est loin de vous deux. Dis 저 건물이에요. | « Nouveau » peut désigner un bâtiment neuf. Ce qui compte est la première mention. | F |
| FR-066 | P1 | L05 · Montrer et identifier | lib/grammar/feedback.ts:400 | this-object-pronoun · 그거 | Retour incorrect | 그거 pourrait désigner un objet près de l'autre personne ou déjà évoqué. Tu tiens cet objet nouveau dans ta main : 이거 뭐예요? | 그거 peut désigner un objet près de l’autre personne ou déjà évoqué. Tu montres pour la première fois l’objet que tu tiens. Demande 이거 뭐예요? | L’objet n’est pas nécessairement neuf. La première mention explique le choix en contexte. | F |
| FR-067 | P1 | L05 · Montrer et identifier | lib/grammar/feedback.ts:406 | far-object-pronoun · 그거 | Retour incorrect | 그거 désignerait plutôt un objet près de l'autre personne ou déjà évoqué. Celui-ci est nouveau et loin de vous deux : 저거 뭐예요? | 그거 peut désigner un objet près de l’autre personne ou déjà évoqué. Vous n’avez encore jamais parlé de cet objet et il est loin de vous deux. Demande 저거 뭐예요? | « Nouveau » peut suggérer une propriété de l’objet au lieu d’un repère dans la conversation. | F |
| FR-068 | P2 | L05 · Montrer et identifier | data/grammar/lessonGuides.ts:306 | steps[1].title | Étape · titre | Regarde si le nom est dit | Vérifie si un nom suit | « Si le nom est dit » est peu naturel et n’indique pas où regarder dans la phrase à trous. | G |
| FR-069 | P2 | L05 · Montrer et identifier | lib/grammar/feedback.ts:395 | far-building · 이 | Retour incorrect | 이 건물 désignerait un bâtiment près de toi. Celui dont vous parlez est au loin, loin de vous deux : 저 건물이에요. | 이 건물 désignerait un bâtiment près de toi. Celui que tu montres est loin de vous deux. Dis 저 건물이에요. | « Au loin, loin » répète la même précision. | F |

<a id="l06"></a>
### L06 · Demander qui ou quoi

Étape `nominal-questions` · [Vérifier les textes et branches](#v06)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-070 | P0 | L06 · Demander qui ou quoi | lib/grammar/feedback.ts:444 | what-object · 몇 | Retour incorrect | 몇 sert à demander un nombre, souvent devant un compteur comme 개. « 이거 몇예요? » ne demande pas naturellement la nature de l’objet : 이거 뭐예요? | 몇 sert à demander un nombre. Il se termine par une consonne et tu ne peux pas lui ajouter directement 예요. Pour savoir ce que c’est, demande 이거 뭐예요? | La forme citée « 이거 몇예요? » comporte une erreur que le commentaire présente comme un simple problème de sens. 몇 finit par ㅊ et ne prend pas directement 예요. | F |
| FR-071 | P1 | L06 · Demander qui ou quoi | data/grammar/stages.ts:203 | nominal-questions.title | Titre | Demander qui ou quoi | Demander qui, quoi ou combien | Le titre omet 몇, pourtant au cœur de deux exercices sur cinq. | H |
| FR-072 | P1 | L06 · Demander qui ou quoi | data/grammar/lessonGuides.ts:352 | mainRule | Règle | Choisis 뭐 pour « quoi », 누구 pour « qui » et 몇 pour « combien ». Pour compter, mets 몇 devant le mot adapté : 몇 명 (personnes) ou 몇 장 (billets, feuilles). | Choisis 뭐 pour « quoi », 누구 pour « qui » ou 몇 pour « combien ». Après 몇, ajoute un classificateur, un mot qui précise ce qu’on compte. Dis 몇 명 pour des personnes et 몇 장 pour des billets ou des feuilles. | Le terme employé dans les décompositions et corrections mérite une définition avant le premier exercice. | G |
| FR-073 | P1 | L06 · Demander qui ou quoi | data/grammar/lessonGuides.ts:362 | steps[0].explanation | Étape · méthode | Choisis 뭐/무엇 pour une chose, 누구 pour une personne et 몇 pour demander combien. | Pour une chose, emploie 뭐, la forme courte de 무엇. Pour une personne, choisis 누구. Pour demander un nombre, emploie 몇. | Le doublet 뭐/무엇 apparaît sans expliquer pourquoi les exercices proposent une seule des deux formes. | G |
| FR-074 | P1 | L06 · Demander qui ou quoi | data/grammar/lessonGuides.ts:390 | examples[1].parts[2].french | Décomposition | est-ce ? | êtes-vous ? (ici) | Dans la phrase traduite « Combien de personnes êtes-vous ? », le lecteur doit pouvoir relier 이에요? au verbe conjugué. La colonne de rôle indique déjà la copule. | G |
| FR-075 | P1 | L06 · Demander qui ou quoi | data/grammar/lessonGuides.ts:396 | commonMistakes[0].mistake | Erreur fréquente | Placer systématiquement le mot interrogatif au tout début comme en français. | Toujours placer le mot interrogatif au début de la question. | Le français courant permet aussi « Tu manges quoi ? » La comparaison générale introduit un faux repère. | G |
| FR-076 | P1 | L06 · Demander qui ou quoi | data/grammar/lessonGuides.ts:405 | memoryTip | Astuce | Construis d'abord la réponse, puis remplace seulement le morceau inconnu par 뭐, 누구 ou 몇. | Pars d’une réponse comme 커피예요. Pour demander ce que c’est, remplace 커피 par 뭐 et dis 뭐예요? Pense à adapter la terminaison si la dernière syllabe change. | Un remplacement mécanique peut donner 학생이에요 → 누구이에요. La terminaison doit s’accorder avec la fin du nouveau mot. | G |
| FR-077 | P1 | L06 · Demander qui ou quoi | data/grammar/practiceDrills.ts:537 | how-many-people.explanation | Explication juste | 몇 명이에요? demande le nombre de personnes. 몇 signifie « combien » et précède 명, le compteur courant des personnes. | Dans « 몇 명이에요? », 몇 signifie « combien » et 명 est le classificateur qui sert à compter les personnes. | « Compteur » introduit inutilement un synonyme de « classificateur » dans la même leçon. | X+R |
| FR-078 | P1 | L06 · Demander qui ou quoi | data/grammar/practiceDrills.ts:540 | how-many-people.prompt | Consigne | Choisis le mot pour demander un nombre de personnes devant 명. | Quel mot placer devant 명 pour demander combien de personnes viennent ? | « Devant 명 » semble se rattacher à « personnes » dans la consigne actuelle. | D+R |
| FR-079 | P1 | L06 · Demander qui ou quoi | data/grammar/practiceDrills.ts:548 | how-many-tickets.explanation | Explication juste | 표 몇 장이에요? porte sur le nombre de billets : 몇 est placé devant 장, le compteur utilisé ici pour les billets. Pour le prix, on demanderait plutôt 표 얼마예요? | Dans « 표 몇 장이에요? », 장 est le classificateur qui sert à compter les billets. Avec 몇 장, tu demandes combien il y en a. Pour connaître le prix, on demanderait 표 얼마예요? | Employer le terme du guide et distinguer le nombre du prix. | X+R |
| FR-080 | P1 | L06 · Demander qui ou quoi | data/grammar/practiceDrills.ts:551 | how-many-tickets.prompt | Consigne | Choisis le mot pour demander un nombre de billets devant 장. | Quel mot placer devant 장 pour demander combien de billets il faut ? | Le complément « devant 장 » doit indiquer la place du mot à choisir. | D+R |
| FR-081 | P1 | L06 · Demander qui ou quoi | app/(tabs)/grammar/[stageId].tsx:241 | what-object.correct | Amorce juste | Oui, 뭐 demande la nature de l’objet dans 이거 뭐예요?. | Oui, dans « 이거 뭐예요? », 뭐 signifie « quoi ». | Supprime la collision finale « ?. » et relie la forme à son sens. | F |
| FR-082 | P1 | L06 · Demander qui ou quoi | app/(tabs)/grammar/[stageId].tsx:247 | how-many-people.correct | Amorce juste | Oui, 몇 vient devant le compteur 명 pour demander un nombre de personnes. | Oui, pour demander combien de personnes viennent, place 몇 devant 명. | Le guide appelle 명 un classificateur et la ligne suivante en décrit le rôle. Éviter un deuxième terme. | F |
| FR-083 | P1 | L06 · Demander qui ou quoi | lib/grammar/feedback.ts:453 | how-many-people · 뭐 | Retour incorrect | 뭐 veut dire « quoi », pas « combien ». Devant le compteur de personnes 명, il faut 몇 pour demander la taille du groupe : 몇 명이에요? | 뭐 veut dire « quoi ». Pour demander combien de personnes viennent, place 몇 devant le classificateur 명 dans 몇 명이에요? | Aligne la terminologie sur la règle et explique précisément le choix. | F |
| FR-084 | P1 | L06 · Demander qui ou quoi | lib/grammar/feedback.ts:459 | how-many-tickets · 누구 | Retour incorrect | 누구 demande « qui », par exemple à qui appartient quelque chose. Ici, tu vérifies la quantité avec le compteur 장 : 표 몇 장이에요? | 누구 demande « qui ». Pour demander le nombre de billets, place 몇 devant le classificateur 장 dans 표 몇 장이에요? | L’exemple de possession détourne du contraste entre personne et quantité. Le terme rejoint celui du guide. | F |
| FR-085 | P1 | L06 · Demander qui ou quoi | lib/grammar/feedback.ts:464 | what-food · 몇 | Retour incorrect | 몇 demande un nombre, mais il faudrait un compteur, par exemple 몇 개 먹어요? Ici, tu demandes quel aliment ton ami mange : 뭐 먹어요? | 몇 sert à demander un nombre, par exemple avec le classificateur 개 dans 몇 개 먹어요? Ici, tu veux savoir ce que ton ami mange. Demande 뭐 먹어요? | Harmonise « classificateur » et « compteur » et conserve la question témoin sur le nombre. | F |
| FR-086 | P2 | L06 · Demander qui ou quoi | data/grammar/lessonGuides.ts:360 | steps[0].title | Étape · titre | Identifie l'inconnue | Repère ce que tu veux savoir | « L’inconnue » est abstrait pour une question de la vie quotidienne. | G |
| FR-087 | P2 | L06 · Demander qui ou quoi | data/grammar/vocabularyHints1to9.ts:59 | how-many-tickets · 표 | Aide lexicale | ticket | billet | Le contexte et le groupe 표 몇 장 emploient « billet », terme également retenu aux leçons 13 et 17. | A |

<a id="l07"></a>
### L07 · Dire ce qui existe

Étape `existence` · [Vérifier les textes et branches](#v07)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-088 | P0 | L07 · Dire ce qui existe | data/grammar/vocabularyHints1to9.ts:13 | friend-vowel · 한국 | Aide lexicale | Corée | coréen (langue) sous 한국어 uniquement | QuestionDisplay.tsx repère 한국 dans 한국어를. L’élève étudie le coréen. La glose doit viser 한국어 en L7 seulement. Garder « Corée » pour 한국 dans 한국 사람 en L4. | A |
| FR-089 | P1 | L07 · Dire ce qui existe | data/grammar/stages.ts:238 | existence.communicativeGoal | Objectif | Dire qu’une chose existe ou manque | Marquer le sujet avec 이 ou 가 et dire si quelque chose est disponible | L’objectif actuel laisse de côté 이/가 avec 와요 ou 공부해요. Cinq exercices sur dix portent sur le choix de la particule du sujet. | H |
| FR-090 | P1 | L07 · Dire ce qui existe | data/grammar/lessonGuides.ts:412 | mainRule | Règle | Attache 이 après une consonne finale (시간이, 책이) et 가 après une voyelle (메뉴가, 버스가). Utilise 있어요 si quelque chose est présent, 없어요 s'il manque. | Pour marquer le sujet, ajoute 이 après une consonne finale (시간이, 책이) et 가 après une voyelle (메뉴가, 버스가). Pour dire que quelque chose est disponible, emploie 있어요. S’il manque, emploie 없어요. | Le guide rapide indique comment choisir la particule sans dire qu’elle marque le sujet, alors que les exercices la nomment ainsi. | G |
| FR-091 | P1 | L07 · Dire ce qui existe | data/grammar/lessonGuides.ts:416 | formula.explanation | Explication | 이/가 marque aussi ce qui arrive : 버스가 와요 (le bus arrive). Pour nier une identité, emploie 아니에요, pas 없어요. | Dans 버스가 와요 (« le bus arrive »), 가 marque le sujet 버스. Dans 커피가 아니에요 (« ce n’est pas du café »), tu précises ce que la boisson n’est pas. 커피가 없어요 signifie « il n’y a pas de café ». | Le bus et la boisson permettent de relier les deux notions de la leçon et d’éclairer le dernier exercice. | G |
| FR-092 | P1 | L07 · Dire ce qui existe | data/grammar/lessonGuides.ts:420 | steps[0].title | Étape · titre | Nomme ce qui compte | Repère ce qui est là ou ce qui manque | « Ce qui compte » évoque l’importance de la chose et ne précise pas le critère à chercher. | G |
| FR-093 | P1 | L07 · Dire ce qui existe | data/grammar/lessonGuides.ts:425 | steps[1].title | Étape · titre | Marque avec 이/가 | Marque le sujet avec 이 ou 가 | Le verbe « marque » reste sans complément. Nommer le rôle aide à distinguer 이/가 du thème 은/는. | G |
| FR-094 | P1 | L07 · Dire ce qui existe | data/grammar/lessonGuides.ts:456 | commonMistakes[0].correction | Correction | Pense plutôt : « du temps existe / n'existe pas » dans la situation. | Pour dire « je n’ai pas le temps », pars de 시간, « le temps ». Avec 이 et 없어요, tu obtiens 시간이 없어요. | Le calque « du temps existe » n’est pas une formulation française naturelle. Construire l’exemple montre quoi faire. | G |
| FR-095 | P1 | L07 · Dire ce qui existe | data/grammar/lessonGuides.ts:464 | memoryTip | Astuce | Pose une question très concrète à la scène : « Est-ce que cet élément est là ? » 있어요 oui, 없어요 non. | Le menu est-il disponible ? S’il l’est, dis 메뉴가 있어요. S’il ne l’est pas, dis 메뉴가 없어요. | « Pose une question à la scène » est artificiel et juxtaposer 있어요 à « oui » peut laisser croire qu’il s’agit d’une traduction. | G |
| FR-096 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:633 | rain-vowel.context | Contexte | En regardant dehors, tu annonces simplement qu’il pleut maintenant, sans opposer la pluie à une autre météo. | Tu regardes dehors et tu annonces tout simplement qu’il pleut. | « Une autre météo » est maladroit. La consigne précise déjà qu’il s’agit d’une annonce neutre. | L+R |
| FR-097 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:655 | bus-vowel.context | Contexte | Quelqu’un demande « Qu’est-ce qui arrive ? ». Tu identifies le bus comme réponse nouvelle, sans le comparer à un autre véhicule. | À l’arrêt, on te demande quel véhicule arrive. Tu vois le bus et tu réponds. | « Réponse nouvelle » relève du commentaire grammatical. Une scène concrète suffit à faire comprendre la question. | L+R |
| FR-098 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:664 | book-batchim.explanation | Explication juste | 책 se termine par le 받침 ㄱ : 책이 있어요 annonce la présence d’un livre. 책은 있어요 pourrait signifier « quant au livre, il y en a », avec contraste. | 책 se termine par ㄱ. Pour annoncer qu’il y a un livre, dis 책이 있어요. Avec 책은 있어요, tu pourrais préciser « Le livre, lui, est disponible ». | « Quant au livre, il y en a » mêle le défini singulier et une quantité indéfinie. L’exemple français doit rendre le contraste. | X+R |
| FR-099 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:666 | book-batchim.context | Contexte | Quelqu’un demande ce qui est disponible. Tu annonces pour la première fois qu’un livre est présent, sans opposer ce livre à d’autres objets. | On te demande ce qui est disponible. Tu indiques pour la première fois qu’il y a un livre. | Le contexte donne un repère concret pour comprendre la présentation d’un nouvel élément. | L+R |
| FR-100 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:677 | friend-vowel.context | Contexte | On te demande précisément « Qui étudie le coréen ? ». Tu identifies ton ami comme réponse nouvelle, et non comme thème déjà connu. | On te demande « Qui étudie le coréen ? » Tu réponds que c’est ton ami. | « Réponse nouvelle » et « thème déjà connu » expliquent l’exercice à la place de la scène. | L+R |
| FR-101 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:691 | menu-available.context | Contexte | Au restaurant, tu demandes de façon neutre si un menu végétarien est proposé, sans présupposer qu’il manque. | Au restaurant, tu ignores si la carte propose un menu végétarien. Tu poses la question au serveur. | La formulation « sans présupposer qu’il manque » alourdit une simple demande de renseignement. | L+R |
| FR-102 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:733 | identity-vs-existence.explanation | Explication juste | 이건 커피가 아니에요 nie l’identité de la boisson : « ce n’est pas du café ». 커피가 없어요 parlerait plutôt de l’absence de café. | Dans 이건 커피가 아니에요, 아니에요 correspond à « ce n’est pas ». Avec 커피가 없어요, tu dirais « il n’y a pas de café ». | Distinguer ce que la boisson est de ce qui est disponible par deux traductions directement comparables. | X+R |
| FR-103 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:735 | identity-vs-existence.context | Contexte | On t’a servi une boisson dans un verre. Elle est bien présente, mais ce n’est pas du café : tu corriges son identité, pas sa disponibilité. | On te sert une boisson. Quelqu’un pense que c’est du café et tu le corriges. | « Corriger son identité » s’emploie mal à propos d’une boisson. La scène doit faire comprendre la rectification. | L+R |
| FR-104 | P1 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:736 | identity-vs-existence.prompt | Consigne | Nie l’identité de cette boisson, sans dire qu’elle manque. | Complète la phrase pour dire « Ce n’est pas du café ». | « Nie l’identité » oblige à décoder une abstraction avant de choisir la forme attendue. | D+R |
| FR-105 | P1 | L07 · Dire ce qui existe | app/(tabs)/grammar/[stageId].tsx:215 | bus-vowel.correct | Amorce juste | Oui, 버스가 와요 identifie le bus comme nouvelle information. | Oui, 가 indique ici que c’est le bus qui arrive. | La formule « identifie le bus comme nouvelle information » cache la réponse à la question sur ce qui arrive. | F |
| FR-106 | P1 | L07 · Dire ce qui existe | app/(tabs)/grammar/[stageId].tsx:224 | menu-available.correct | Amorce juste | Oui, 채식 메뉴가 있어요? demande neutrement si le menu existe. | Oui, tu demandes au serveur s’il propose un menu végétarien. | « Demande neutrement si le menu existe » est artificiel. La ligne suivante explique la nuance entre 있어요 et 없어요. | F |
| FR-107 | P1 | L07 · Dire ce qui existe | app/(tabs)/grammar/[stageId].tsx:227 | menu-unavailable.correct | Amorce juste | Oui, 채식 메뉴가 없어요 annonce que le menu manque. | Oui, le serveur indique qu’il n’y a pas de menu végétarien aujourd’hui. | « Le menu manque » peut signifier que la carte est introuvable. Le choix porte sur la disponibilité d’une option. | F |
| FR-108 | P1 | L07 · Dire ce qui existe | app/(tabs)/grammar/[stageId].tsx:236 | identity-vs-existence.correct | Amorce juste | Oui, 이건 커피가 아니에요 nie l’identité de la boisson, pas son existence. | Oui, tu précises que la boisson servie n’est pas du café. | « Nier l’identité » est abstrait et répété dans l’explication voisine. | F |
| FR-109 | P1 | L07 · Dire ce qui existe | lib/grammar/feedback.ts:507 | time-batchim · 가 | Retour incorrect | 시간 se termine par le 받침 ㄴ : « 시간가 없어요 » ne convient pas. Avec un sujet après consonne, dis 시간이 없어요. | 시간 finit par la consonne ㄴ. Pour marquer le sujet après cette consonne, choisis 이 et dis 시간이 없어요. | « Un sujet après consonne » inverse la relation syntaxique. C’est la particule qui suit la consonne finale du nom. | F |
| FR-110 | P1 | L07 · Dire ce qui existe | lib/grammar/feedback.ts:518 | book-batchim · 은 | Retour incorrect | 책은 있어요 est grammatical si tu opposes le livre à d’autres objets (« le livre, au moins, est là »). Ici, tu annonces un livre nouveau : 책이 있어요. | 책은 있어요 peut marquer un contraste, comme dans « le livre, au moins, est là ». Ici, tu mentionnes pour la première fois la présence d’un livre. Dis 책이 있어요. | « Livre nouveau » peut suggérer une nouveauté éditoriale. C’est la première mention qui importe. | F |
| FR-111 | P1 | L07 · Dire ce qui existe | lib/grammar/feedback.ts:533 | menu-available · 없어요 | Retour incorrect | 채식 메뉴가 없어요? est une question possible, mais elle suppose plutôt que le menu manque. Ici, tu demandes neutrement s’il est disponible : 채식 메뉴가 있어요? | 채식 메뉴가 없어요? peut exprimer la surprise qu’il n’y ait pas de menu végétarien. Pour demander simplement si le restaurant en propose un, dis 채식 메뉴가 있어요? | « Neutrement » est peu idiomatique. Donner une interprétation possible de la question négative permet de nuancer la règle. | F |
| FR-112 | P1 | L07 · Dire ce qui existe | lib/grammar/feedback.ts:544 | menu-unavailable · 안 해요 | Retour incorrect | 안 해요 nie l’action de faire, mais le sujet 채식 메뉴가 ne décrit pas un serveur qui cuisine. Pour signaler l’absence de menu : 채식 메뉴가 없어요. | 안 해요 signifie « ne pas faire ». Ici, 채식 메뉴가 désigne ce qui manque. Pour dire qu’il n’y a pas de menu végétarien, emploie 채식 메뉴가 없어요. | L’allusion au serveur qui cuisine détourne de la distinction entre absence et action niée. | F |
| FR-113 | P1 | L07 · Dire ce qui existe | lib/grammar/feedback.ts:555 | time-none · 있어요 | Retour incorrect | 시간이 있어요 signifie que tu as du temps, mais la réunion t’en empêche. Pour dire « je n’ai pas le temps » : 시간이 없어요. | 시간이 있어요 signifie « j’ai le temps ». Ta réunion t’empêche de venir. Pour dire « je n’ai pas le temps », choisis 시간이 없어요. | Le pronom « en » de « la réunion t’en empêche » n’a pas d’antécédent naturel dans la phrase. | F |
| FR-114 | P1 | L07 · Dire ce qui existe | lib/grammar/feedback.ts:565 | identity-vs-existence · 가 있어요 | Retour incorrect | 이건 커피가 있어요 pourrait évoquer la présence de café dans quelque chose, pas nier l’identité du verre servi. Ici : 이건 커피가 아니에요. | 커피가 있어요 indique qu’il y a du café. Pour dire que la boisson servie n’est pas du café, emploie 이건 커피가 아니에요. | La phrase parle de la boisson, et non de « l’identité du verre ». La comparaison explicite le sens de 있어요. | F |
| FR-115 | P2 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:653 | bus-vowel.explanation | Explication juste | 버스 finit par une voyelle : 버스가 와요 répond naturellement à « qu’est-ce qui arrive ? ». 버스는 와요 ferait du bus un thème ou marquerait un contraste. | 버스 se termine par une voyelle. Dans 버스가 와요, 가 indique ce qui arrive. 버스는 와요 pourrait servir à opposer le bus à un autre véhicule. | La question déjà posée dans le contexte alourdit le retour. Le contraste entre les véhicules illustre le rôle de 는. | X+R |
| FR-116 | P2 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:675 | friend-vowel.explanation | Explication juste | 친구 se termine par une voyelle : 친구가 한국어를 공부해요 répond directement à « qui étudie ? ». 친구는 serait grammatical si ton ami était le thème déjà connu. | 친구 finit par une voyelle. Pour dire qui étudie le coréen, ajoute 가 dans 친구가 한국어를 공부해요. Avec 친구는, tu parlerais de ton ami comme d’un thème déjà établi. | La réponse doit expliquer la fonction de 가 tout en montrant pourquoi 는 reste possible dans un autre contexte. | X+R |
| FR-117 | P2 | L07 · Dire ce qui existe | data/grammar/practiceDrills.ts:678 | friend-vowel.prompt | Consigne | Complète pour répondre directement à « qui étudie le coréen ? ». | Complète la réponse à la question « Qui étudie le coréen ? » | La question citée est une phrase complète. La majuscule et un seul signe final la rendent plus lisible. | D+R |
| FR-118 | P2 | L07 · Dire ce qui existe | app/(tabs)/grammar/[stageId].tsx:212 | time-batchim.correct | Amorce juste | Oui, 시간이 없어요 annonce le manque de temps avec 이 après ㄴ. | Oui, 시간 se termine par ㄴ. On ajoute donc 이 dans 시간이 없어요. | Le groupe « annonce le manque de temps avec 이 après ㄴ » mêle le sens et le choix de la particule. | F |
| FR-119 | P2 | L07 · Dire ce qui existe | app/(tabs)/grammar/[stageId].tsx:221 | friend-vowel.correct | Amorce juste | Oui, 친구가 répond directement à « qui étudie le coréen ? ». | Oui, avec 친구가, tu précises qui étudie le coréen. | La reprise de la question ajoute une double ponctuation sans expliciter la réponse. | F |

<a id="l08"></a>
### L08 · Situer une chose

Étape `locate-thing` · [Vérifier les textes et branches](#v08)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-120 | P1 | L08 · Situer une chose | data/grammar/concepts.ts:193 | location-e.form | Notation | N에 있어요 | nom de lieu + 에 + 있어요 | La lettre N de la carte n’est pas définie. Préciser le type de nom aide à lire la formule. | C |
| FR-121 | P1 | L08 · Situer une chose | data/grammar/lessonGuides.ts:475 | formula.explanation | Explication | Dans 화장실은 2층에 있어요, 2층 est le deuxième étage et 에 marque le lieu. Les exercices opposent 에 à 에서, qui sert notamment quand une action se déroule sur place. | Dans 화장실은 2층에 있어요, 에 indique où se trouvent les toilettes. En Corée, le rez-de-chaussée est généralement le niveau 1 (1층). Le niveau 2 (2층) est donc juste au-dessus. Pour situer une action, on emploie souvent 에서. | La numérotation des étages varie selon les pays francophones. Le repère 1층 évite de monter un étage de trop en Corée. | G |
| FR-122 | P1 | L08 · Situer une chose | data/grammar/lessonGuides.ts:486 | steps[1].explanation | Étape · méthode | Attache 에 directement au lieu : 2층에 « au deuxième étage », 가방에 « dans le sac ». | Attache 에 au nom du lieu. 2층에 signifie « au niveau 2 » et 가방에 « dans le sac ». | Aligner la glose avec la numérotation coréenne présentée dans la formule. | G |
| FR-123 | P1 | L08 · Situer une chose | data/grammar/lessonGuides.ts:497 | examples[0].french | Traduction | Les toilettes sont au deuxième étage. | Les toilettes sont au niveau 2. | La numérotation du bâtiment demeure visible, même pour un élève qui ne compte pas le rez-de-chaussée comme premier étage. | G |
| FR-124 | P1 | L08 · Situer une chose | data/grammar/lessonGuides.ts:500 | examples[0].parts[1].french | Décomposition | au deuxième étage | au niveau 2 | Conserver la correspondance avec 2층 et la traduction de la phrase. | G |
| FR-125 | P1 | L08 · Situer une chose | data/grammar/practiceDrills.ts:780 | floor-existence.explanation | Explication juste | 화장실은 2층에 있어요 situe les toilettes au deuxième étage. 2층으로 signifierait « vers le deuxième étage » avec un déplacement, pas leur position. | 화장실은 2층에 있어요 indique que les toilettes sont au niveau 2. Avec un verbe de déplacement, 2층으로 signifierait « vers le niveau 2 ». | Distinguer clairement position et direction tout en conservant la numérotation coréenne. | X+R |
| FR-126 | P1 | L08 · Situer une chose | data/grammar/practiceDrills.ts:782 | floor-existence.context | Contexte | Dans un magasin, un client demande où sont les toilettes. Elles se trouvent au deuxième étage ; tu donnes leur position, pas un itinéraire. | Dans un magasin, un client demande où sont les toilettes. Elles se trouvent au niveau 2. | Le repère affiché dans le magasin est 2층, généralement juste au-dessus du rez-de-chaussée. | L+R |
| FR-127 | P1 | L08 · Situer une chose | data/grammar/vocabularyHints1to9.ts:99 | floor-existence · 2층 | Aide lexicale | 2e étage | niveau 2 | L’aide doit donner la même indication que le guide, indépendamment de la convention locale sur les étages. | A |
| FR-128 | P1 | L08 · Situer une chose | app/(tabs)/grammar/[stageId].tsx:201 | floor-existence.correct | Amorce juste | Oui, 2층에 있어요 situe les toilettes au deuxième étage. | Oui, 에 indique ici que les toilettes se trouvent au niveau 2. | La valeur locative est mise en avant, avec le même repère que dans le guide. | F |
| FR-129 | P1 | L08 · Situer une chose | lib/grammar/feedback.ts:616 | bag-existence · 를 | Retour incorrect | 를 marque un objet direct, par exemple 가방을 들다 (porter un sac) avec 을 après 가방. Ici, le sac est un lieu : 카드가 가방에 있어요. | 를 marque un objet direct après une voyelle. Après la consonne finale ㅇ de 가방, on aurait 을, comme dans 가방을 들다 (« porter un sac »). Ici, le sac indique un lieu. Dis 카드가 가방에 있어요. | L’exemple contient 을 alors que l’élève a choisi 를. Expliquer l’alternance avant de revenir au rôle locatif. | F |
| FR-130 | P1 | L08 · Situer une chose | lib/grammar/feedback.ts:619 | floor-existence · 에서 | Retour incorrect | 2층에서 situe une action au deuxième étage. Ici, les toilettes s’y trouvent : on marque cette position avec 에, donc 화장실은 2층에 있어요. | 2층에서 indique qu’une action a lieu au niveau 2. Pour dire où se trouvent les toilettes, choisis 에 dans 화장실은 2층에 있어요. | Le lieu de l’action reste le même niveau du bâtiment que dans la situation. | F |
| FR-131 | P1 | L08 · Situer une chose | lib/grammar/feedback.ts:620 | floor-existence · 으로 | Retour incorrect | 2층으로 signifie « vers le deuxième étage », notamment avec 가요. Tu donnes leur emplacement, pas une direction : 화장실은 2층에 있어요. | Avec 가요, 2층으로 signifie « vers le niveau 2 ». Ici, tu précises où se trouvent les toilettes. Dis 화장실은 2층에 있어요. | Évite à la fois le changement de numérotation et le possessif « leur » dépourvu de référent dans le bilan. | F |
| FR-132 | P1 | L08 · Situer une chose | lib/grammar/feedback.ts:625 | home-existence · 으로 | Retour incorrect | 집으로 indique une direction « vers la maison », avec un verbe de mouvement. Minsu est déjà chez elle : 민수는 집에 있어요. | Avec un verbe de mouvement, 집으로 signifie « vers la maison ». Minsu est déjà chez lui. Dis 민수는 집에 있어요. | Le contexte, la consigne et l’explication emploient « lui ». Le féminin introduit un changement de référent sans appui dans le coréen. | F |
| FR-133 | P1 | L08 · Situer une chose | lib/grammar/feedback.ts:626 | home-existence · 를 | Retour incorrect | 집을 pourrait marquer l’objet d’une action, comme 집을 청소해요. Ici, la maison est le lieu où est Minsu : 민수는 집에 있어요. | 를 marque un objet direct après une voyelle. Après le ㅂ de 집, on emploierait 을, comme dans 집을 청소해요 (« je nettoie la maison »). Ici, tu indiques où se trouve Minsu. Dis 민수는 집에 있어요. | Le distracteur est 를, mais le commentaire passe directement à 집을 sans expliquer le changement de particule. | F |
| FR-134 | P2 | L08 · Situer une chose | data/grammar/stages.ts:253 | locate-thing.title | Titre | Situer une chose | Situer une personne ou un objet | Trois exercices sur cinq situent une personne. « Une chose » s’accorde mal avec les exemples sur le professeur et Minsu. | H |
| FR-135 | P2 | L08 · Situer une chose | data/grammar/lessonGuides.ts:489 | steps[2].title | Étape · titre | Ferme avec 있어요 | Termine par 있어요 | « Ferme » est peu naturel pour décrire la dernière position d’un mot. | G |

<a id="l09"></a>
### L09 · Parler au présent

Étape `present-actions` · [Vérifier les textes et branches](#v09)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-136 | P0 | L09 · Parler au présent | app/(tabs)/grammar/index.tsx:421,220 | index.421 | Carte de leçon | Avant d’étudier la grammaire, découvre d’abord la structure de la phrase coréenne. | Apprends à dire ce que tu fais en ce moment ou tous les jours. | La carte annonce la structure de la phrase, alors qu’elle ouvre la leçon 9 sur le présent. La proposition suit la destination existante. | S |
| FR-137 | P1 | L09 · Parler au présent | app/(tabs)/grammar/index.tsx:420,412 | index.420 | Carte de leçon | Commencer par une phrase simple | Commencer par le présent | Le raccourci de la ligne 220 ouvre present-actions. Nommer la notion donne un repère distinct de la première leçon. Répercuter aussi sur le libellé accessible de la ligne 412. | C |
| FR-138 | P1 | L09 · Parler au présent | data/grammar/lessonGuides.ts:532 | mainRule | Règle | Pour les verbes réguliers de cette leçon, enlève 다 ; si la dernière voyelle du radical est ㅏ ou ㅗ, utilise 아요, sinon 어요. Les verbes en 하다 deviennent 해요. | Si le verbe se termine par 하다, remplace 하다 par 해요. Pour les autres verbes de la leçon, enlève 다 pour trouver le radical. Ajoute 아요 si sa dernière voyelle est ㅏ ou ㅗ. Sinon, ajoute 어요. | Dans le guide court, l’élève rencontre « radical » avant sa définition. Traiter 하다 en premier évite d’appliquer la règle de ㅏ à 공부하-. | G |
| FR-139 | P1 | L09 · Parler au présent | data/grammar/lessonGuides.ts:547 | steps[1].explanation | Étape · méthode | Avec ㅏ ou ㅗ, choisis 아요 : 가다 → 가요. Avec une autre voyelle, choisis 어요 : 먹다 → 먹어요, 마시다 → 마셔요. | Pour les verbes de cette leçon qui ne finissent pas en 하다, regarde la dernière voyelle du radical. Avec ㅏ ou ㅗ, choisis 아요 (가다 → 가요). Sinon, choisis 어요 (먹다 → 먹어요, 마시다 → 마셔요). | 마시- contient aussi un ㅏ. Le critère de la dernière voyelle manque à l’étape où l’élève choisit. | G |
| FR-140 | P1 | L09 · Parler au présent | data/grammar/practiceDrills.ts:1017 | study-present.context | Contexte | Tu expliques à une connaissance que tu étudies tous les jours, poliment et au présent. | Tu dis à une connaissance que tu étudies tous les jours. | « Poliment et au présent » semble qualifier la manière d’étudier. La consigne précise les deux critères. | L+R |
| FR-141 | P1 | L09 · Parler au présent | app/(tabs)/grammar/[stageId].tsx:187 | read-present.correct | Amorce juste | Oui, 읽어요 prend -어요 après la voyelle ㅣ du radical 읽-. | Oui, dans 읽-, la voyelle ㅣ indique qu’il faut ajouter 어요. | -어요 s’ajoute après 읽-, et non directement après ㅣ. Ce détail explique l’intérêt de chercher la voyelle. | F |
| FR-142 | P1 | L09 · Parler au présent | lib/grammar/feedback.ts:689 | study-present · 공부할 거예요 | Retour incorrect | 공부할 거예요 annonce des études futures : « je vais étudier ». Ici, tu décris ton habitude au présent : 공부해요. | 공부할 거예요 signifie « je vais étudier ». Pour une habitude actuelle, utilise 공부해요. | « Des études futures » évoque un cursus à venir alors que le verbe peut désigner une simple séance de travail. | F |
| FR-143 | P2 | L09 · Parler au présent | data/grammar/lessonGuides.ts:552 | steps[2].explanation | Étape · méthode | Un verbe en 하다 devient 해요 : 공부하다 → 공부해요. Le prédicat conjugué reste à la fin de la phrase. | Pour les verbes en 하다, remplace 하다 par 해요, comme dans 공부하다 → 공부해요. Place le verbe conjugué en fin de phrase. | « Le prédicat » élargit inutilement la notion dans une série limitée aux verbes d’action. | G |
| FR-144 | P2 | L09 · Parler au présent | data/grammar/lessonGuides.ts:584 | memoryTip | Astuce | Commence par enlever 다, puis écoute la dernière voyelle : ㅏ/ㅗ appellent 아요, les autres appellent 어요, et 하다 devient 해요. | Retiens d’abord 하다 → 해요. Pour les autres verbes de la leçon, enlève 다 et regarde la dernière voyelle. Avec ㅏ ou ㅗ, choisis 아요. Sinon, choisis 어요. | Les exercices montrent les verbes écrits. « Repère » renvoie directement à la voyelle que l’on voit dans le radical. | G |
| FR-145 | P2 | L09 · Parler au présent | data/grammar/practiceDrills.ts:982 | eat-present.explanation | Explication juste | 먹다 donne 먹어요 au présent poli courant : le radical 먹- contient ㅓ, donc il prend -어요. 먹었어요 indique le passé et 먹을 거예요 le futur. | Compare les trois temps de 먹다. 먹어요 signifie « je mange », 먹었어요 « j’ai mangé » et 먹을 거예요 « je vais manger ». | La première ligne de réussite explique déjà la conjugaison. La seconde peut montrer la différence de sens entre les trois temps. | X+R |
| FR-146 | P2 | L09 · Parler au présent | data/grammar/practiceDrills.ts:984 | eat-present.context | Contexte | À table, tu dis à une connaissance ce que tu manges maintenant, au présent et poliment, sans évoquer hier ni demain. | À table, tu expliques à une connaissance ce que tu es en train de manger. | La consigne voisine précise déjà le temps et le registre. « Hier ni demain » reformule la même opposition sans enrichir la scène. | L+R |
| FR-147 | P2 | L09 · Parler au présent | data/grammar/practiceDrills.ts:993 | go-present.explanation | Explication juste | 가다 donne 가요 au présent poli courant : 가- suivi de -아요 se contracte en 가요. 갔어요 est au passé et 갈 거예요 au futur. | 가요 signifie ici « j’y vais ». Au passé, on dit 갔어요 et au futur, 갈 거예요. | La première ligne de réussite explique déjà la conjugaison. La seconde peut montrer la différence de sens entre les trois temps. | X+R |
| FR-148 | P2 | L09 · Parler au présent | data/grammar/practiceDrills.ts:1004 | drink-present.explanation | Explication juste | 마시다 devient 마셔요 : le radical 마시- prend -어요 et ㅣ + ㅓ se contracte en ㅕ. 마셨어요 indique le passé et 마실 거예요 le futur. | Ici, 마셔요 (« je bois ») exprime une habitude. Compare avec 마셨어요 (« j’ai bu ») et 마실 거예요 (« je boirai »). | La première ligne de réussite explique déjà la conjugaison. La seconde peut montrer la différence de sens entre les trois temps. | X+R |
| FR-149 | P2 | L09 · Parler au présent | data/grammar/practiceDrills.ts:1015 | study-present.explanation | Explication juste | 공부하다 donne 공부해요 au présent poli courant : 하다 se conjugue en 해요. 공부했어요 désigne le passé et 공부할 거예요 le futur. | 공부해요 (« j’étudie ») convient pour une activité quotidienne. Compare avec 공부했어요 (« j’ai étudié ») et 공부할 거예요 (« je vais étudier »). | La première ligne de réussite explique déjà la conjugaison. La seconde peut montrer la différence de sens entre les trois temps. | X+R |
| FR-150 | P2 | L09 · Parler au présent | data/grammar/practiceDrills.ts:1026 | read-present.explanation | Explication juste | 읽다 donne 읽어요 au présent poli courant : la dernière voyelle du radical est ㅣ, donc la terminaison est -어요. 읽었어요 est au passé et 읽을 거예요 au futur. | 읽어요 signifie « je lis ». Compare avec 읽었어요 (« j’ai lu ») et 읽을 거예요 (« je vais lire »). | La première ligne de réussite explique déjà la conjugaison. La seconde peut montrer la différence de sens entre les trois temps. | X+R |
| FR-151 | P2 | L09 · Parler au présent | lib/grammar/feedback.ts:669 | go-present · 가어요 | Retour incorrect | 가어요 n’est pas la conjugaison standard : 가- contient ㅏ, prend -아요 et se contracte en 가요. Ici, choisis 가요. | Le radical 가- contient ㅏ. Il prend donc -아요, et les deux ㅏ se fondent en un seul dans 가요. | La deuxième injonction répète la réponse juste avant l’encadré de correction. La contraction explique l’écart avec 가어요. | F |
| FR-152 | P2 | L09 · Parler au présent | lib/grammar/feedback.ts:687 | study-present · 공부했어요 | Retour incorrect | 공부했어요 est le passé poli : « j’ai étudié ». Pour dire que tu étudies tous les jours au présent : 공부해요. | 공부했어요 signifie « j’ai étudié ». Pour décrire ton habitude actuelle, utilise 공부해요. | « Tu étudies tous les jours au présent » confond l’habitude et le temps grammatical. | F |

<a id="l10"></a>
### L10 · Agir sur un objet

Étape `object-actions` · [Vérifier les textes et branches](#v10)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-153 | P1 | L10 · Agir sur un objet | data/grammar/stages.ts:296 | object-actions.title | Titre | Agir sur un objet | Indiquer ce que l’on lit, boit ou étudie | La leçon concerne aussi ce qu’on étudie ou regarde. « Agir sur un objet » évoque la manipulation d’une chose. | H |
| FR-154 | P1 | L10 · Agir sur un objet | data/grammar/stages.ts:297 | object-actions.communicativeGoal | Objectif | Dire ce que l’on fait à un objet | Marquer le complément d’objet direct avec 을 ou 를 | Les exemples montrent ce que l’on lit ou étudie. Ils ne décrivent pas une transformation de l’objet. | H |
| FR-155 | P1 | L10 · Agir sur un objet | data/grammar/lessonGuides.ts:589 | introduction | Introduction | Pour dire ce que tu bois, lis, manges, regardes ou étudies, le coréen ajoute une particule au nom qui reçoit directement l'action. | Dans 커피를 마셔요 (« je bois du café »), 커피 désigne ce que tu bois. C’est le complément d’objet direct du verbe. Tu vas apprendre à le marquer avec 을 ou 를. | Le nom ne « reçoit » pas littéralement une action. Définir l’objet à partir du premier exemple prépare les consignes. | G |
| FR-156 | P1 | L10 · Agir sur un objet | data/grammar/lessonGuides.ts:595 | formula.explanation | Explication | La particule suit l'objet, sans espace. Dans 책을 읽어요, 책 est ce que l'on lit. Les exercices distinguent cet objet neutre d'un thème marqué par 은/는. | Écris la particule juste après le nom, sans espace. Dans 책을 읽어요, 책 désigne ce que tu lis. Avec 책은, tu ferais du livre le thème de la phrase, par exemple pour le comparer à autre chose. | « Objet neutre » n’est pas défini et risque d’évoquer le genre grammatical. La comparaison montre l’effet du choix. | G |
| FR-157 | P1 | L10 · Agir sur un objet | data/grammar/lessonGuides.ts:611 | steps[2].explanation | Étape · méthode | Après l’objet marqué, ajoute l’action conjuguée : 커피를 마셔요 signifie littéralement « le café, je le bois ». | Place ensuite le verbe conjugué. Dans 커피를 마셔요 (« je bois du café »), 커피를 indique ce que tu bois et 마셔요 signifie « je bois ». | La reprise « le café, je le bois » détache le café comme thème en français alors que cette leçon distingue précisément l’objet sans contraste du thème. | G |
| FR-158 | P1 | L10 · Agir sur un objet | data/grammar/lessonGuides.ts:619 | examples[0].parts[0].role | Rôle | objet après voyelle | objet · 를 après une voyelle | C’est la particule qui suit la finale du nom, et non l’objet qui suit une lettre. | G |
| FR-159 | P1 | L10 · Agir sur un objet | data/grammar/lessonGuides.ts:627 | examples[1].parts[0].role | Rôle | objet après consonne | objet · 을 après une consonne | C’est la particule qui suit la finale du nom, et non l’objet qui suit une lettre. | G |
| FR-160 | P1 | L10 · Agir sur un objet | data/grammar/lessonGuides.ts:635 | commonMistakes[0].correction | Correction | Dans les exercices, l'objet direct neutre reçoit 을/를 : 책을 읽어요, 커피를 마셔요. | Dans ces réponses sans contraste, marque ce que tu lis ou bois avec 을 ou 를, comme dans 책을 읽어요 et 커피를 마셔요. | Remplace le terme abstrait « objet direct neutre » par le critère utile dans la réponse. | G |
| FR-161 | P1 | L10 · Agir sur un objet | data/grammar/lessonGuides.ts:643 | memoryTip | Astuce | Avant de conjuguer, pose la question « quoi ? » au verbe : la réponse prend 을 ou 를, puis l’action ferme la phrase. | Pose la question « quoi ? » après le verbe. Tu lis quoi ? Un livre, 책. Ajoute 을 après la consonne finale et place le verbe en dernier pour former 책을 읽어요. | « L’action ferme la phrase » est une métaphore imprécise. L’exemple montre la place du verbe et de la particule. | G |
| FR-162 | P1 | L10 · Agir sur un objet | lib/grammar/feedback.ts:733 | book-batchim · 은 | Retour incorrect | 책은 읽어요 est grammatical si tu mets le livre en thème ou en contraste, par exemple « les livres, j’en lis ». Ici, tu réponds sans contraste à « Que lis-tu ? » : 책을 읽어요. | Avec 책은 읽어요, tu pourrais préciser « Les livres, j’en lis ». Ici, tu réponds simplement à la question « Que lis-tu ? » avec 책을 읽어요. | Le tour « mets le livre en thème » reste abstrait. Le contraste entre deux réponses suffit à expliquer le choix. | F |
| FR-163 | P1 | L10 · Agir sur un objet | lib/grammar/feedback.ts:743 | meal-batchim · 은 | Retour incorrect | 밥은 먹어요 est grammatical si tu mets le repas en thème ou en contraste (« au moins, je mange »). Ici, tu indiques seulement ce que tu manges : 밥을 먹어요. | Avec 밥은 먹어요, tu peux opposer le repas à autre chose ou dire « Au moins, je mange ». Ici, tu précises simplement ce que tu manges avec 밥을 먹어요. | « Mettre le repas en thème » ne donne pas de critère pour choisir entre 은 et 을. | F |
| FR-164 | P1 | L10 · Agir sur un objet | lib/grammar/feedback.ts:753 | film-vowel · 는 | Retour incorrect | 영화는 봐요 est possible pour mettre les films en thème ou en contraste avec d’autres contenus. Ici, tu dis simplement ce que tu regardes : 영화를 봐요. | 영화는 봐요 peut vouloir dire « Les films, j’en regarde », par exemple si tu ne regardes pas de séries. Pour répondre simplement à « Que regardes-tu ? », dis 영화를 봐요. | Un exemple de contraste rend « mettre les films en thème » compréhensible. | F |
| FR-165 | P2 | L10 · Agir sur un objet | data/grammar/practiceDrills.ts:805 | book-batchim.explanation | Explication juste | 책을 읽어요 indique ce que tu lis. 책 finit par le 받침 ㄱ, donc l’objet direct prend 을. 책은 읽어요 est possible si tu mets le livre en thème ou en contraste. | Avec 을, 책 désigne ce que tu lis. Tu pourrais dire 책은 읽어요 pour parler des livres en particulier, par exemple « Les livres, j’en lis ». | La ligne précédente explique déjà la consonne finale. « Mettre en thème » demande une explication pour un débutant. | X+R |
| FR-166 | P2 | L10 · Agir sur un objet | data/grammar/practiceDrills.ts:807 | book-batchim.context | Contexte | Une connaissance te demande « Que lis-tu ? ». Tu réponds que tu lis un livre, sans opposer le livre à d’autres choses. | On te demande ce que tu lis. Tu réponds simplement que tu lis un livre. | La réponse à une question ouverte suffit à établir une situation sans contraste. Le commentaire sur la comparaison répète la consigne. | L+R |
| FR-167 | P2 | L10 · Agir sur un objet | data/grammar/practiceDrills.ts:818 | coffee-vowel.context | Contexte | Une connaissance te demande « Que bois-tu ? ». Tu réponds que tu bois du café, sans le comparer à d’autres boissons. | On te demande ce que tu bois. Tu réponds simplement que tu bois du café. | La réponse à une question ouverte suffit à établir une situation sans contraste. Le commentaire sur la comparaison répète la consigne. | L+R |
| FR-168 | P2 | L10 · Agir sur un objet | data/grammar/practiceDrills.ts:840 | korean-vowel.context | Contexte | Une connaissance te demande « Qu’étudies-tu ? ». Tu réponds « le coréen », sans le comparer à d’autres langues. | On te demande ce que tu étudies. Tu réponds simplement que tu étudies le coréen. | La réponse à une question ouverte suffit à établir une situation sans contraste. Le commentaire sur la comparaison répète la consigne. | L+R |
| FR-169 | P2 | L10 · Agir sur un objet | data/grammar/practiceDrills.ts:851 | film-vowel.context | Contexte | Une connaissance te demande « Que regardes-tu ? ». Tu réponds que tu regardes un film, sans le comparer à d’autres contenus. | On te demande ce que tu regardes. Tu réponds simplement que tu regardes un film. | « D’autres contenus » introduit un vocabulaire de plateforme sans rapport avec la conversation. « Simplement » conserve l’absence de contraste. | L+R |

<a id="l11"></a>
### L11 · Situer une action

Étape `action-location` · [Vérifier les textes et branches](#v11)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-170 | P1 | L11 · Situer une action | data/grammar/lessonGuides.ts:648 | introduction | Introduction | 에서 indique le lieu où une action se déroule. Il ne sert pas à dire où une chose se trouve immobile : cette position statique se construit avec 에 + 있어요. | Pour dire où tu fais quelque chose, ajoute 에서 au lieu. Pour dire où se trouve une personne ou une chose, utilise le lieu suivi de 에 et de 있어요. | « Se trouve immobile » et « position statique » font croire que le choix dépend du mouvement physique. On peut étudier sans bouger. | G |
| FR-171 | P1 | L11 · Situer une action | data/grammar/lessonGuides.ts:670 | steps[2].explanation | Étape · méthode | Ne confonds pas avec 로/으로 (« vers », direction) ni 까지 (« jusqu’à », limite). Avec 가요/와요, 에 peut aussi indiquer la destination : 학교에 가요 n’équivaut pas à 학교에서 공부해요. | Compare 학교에 가요 (« je vais à l’école ») et 학교에서 공부해요 (« j’étudie à l’école »). Avec 가요 ou 와요, 에 peut marquer la destination. Pour la direction, retiens 로/으로 (« vers ») et pour la limite, 까지 (« jusqu’à »). | « Ne confonds pas » laisse le premier terme implicite. Traduire les deux exemples rend la distinction immédiatement visible. | G |
| FR-172 | P1 | L11 · Situer une action | app/(tabs)/grammar/[stageId].tsx:141 | cafe-action.correct | Amorce juste | Oui, 카페에서 situe l’activité d’étudier au café, et non un déplacement. | Oui, 에서 indique où tu étudies. | « L’activité d’étudier » est artificiel. La ligne suivante donne déjà la phrase complète et sa traduction. | F |
| FR-173 | P2 | L11 · Situer une action | data/grammar/lessonGuides.ts:660 | steps[0].explanation | Étape · méthode | 공부해요, 먹어요 et 만나요 sont des activités ; 있어요 indique une présence ou une position. Regarde le verbe avant de choisir la particule. | Regarde le verbe. Avec 공부해요, 먹어요 ou 만나요, tu dis où l’activité a lieu. Avec 있어요, tu dis ici où se trouve quelqu’un ou quelque chose. | La première version reformule le titre à la fin et désigne les verbes eux-mêmes comme des activités. | G |
| FR-174 | P2 | L11 · Situer une action | data/grammar/lessonGuides.ts:697 | commonMistakes[1].mistake | Erreur fréquente | Employer 에서 pour une position, ou 로/으로 ou 까지 pour situer une activité. | Choisir 에서 pour une simple présence. Utiliser 로/으로 ou 까지 pour situer une activité. | Les « ou » en série brouillent les deux erreurs. Une personne et une activité donnent des repères distincts. | G |
| FR-175 | P2 | L11 · Situer une action | data/grammar/practiceDrills.ts:863 | cafe-action.explanation | Explication juste | 카페에서 공부해요 signifie « j’étudie au café ». 에서 situe l’action d’étudier ; 에 servirait plutôt à situer quelqu’un avec 있어요. | 카페에서 공부해요 signifie « j’étudie au café ». Pour dire simplement « je suis au café », tu dirais 카페에 있어요. | Un exemple comparable explique mieux le contraste que « situer l’action d’étudier ». | X+R |
| FR-176 | P2 | L11 · Situer une action | data/grammar/practiceDrills.ts:877 | school-static.context | Contexte | On te demande où est ton ami : il se trouve déjà à l’école, sans indication d’activité ni de déplacement. | Ton ami est à l’école. On te demande où il se trouve. | « Sans indication d’activité ni de déplacement » reprend la consigne au lieu de situer la scène. | L+R |
| FR-177 | P2 | L11 · Situer une action | data/grammar/practiceDrills.ts:899 | library-static.explanation | Explication juste | 도서관에 있어요 indique que le livre se trouve à la bibliothèque. Pour cette position avec 있어요, utilise 에, pas le 에서 d’une action sur place. | Avec 있어요, on indique la position du livre avec 에. Avec 에서, on pourrait décrire une activité, par exemple 도서관에서 책을 읽어요 (« je lis un livre à la bibliothèque »). | « Le 에서 d’une action » est peu idiomatique. La première ligne situe déjà le livre. | X+R |
| FR-178 | P2 | L11 · Situer une action | data/grammar/practiceDrills.ts:901 | library-static.context | Contexte | On te demande où est un livre : il se trouve déjà à la bibliothèque. Tu ne décris ni lecture ni déplacement. | On te demande où est le livre. Tu réponds qu’il est à la bibliothèque. | La lecture et le déplacement n’ont pas à être exclus d’une scène où l’on situe un livre. | L+R |
| FR-179 | P2 | L11 · Situer une action | app/(tabs)/grammar/[stageId].tsx:147 | home-action.correct | Amorce juste | Oui, 집에서 밥을 먹어요 situe le repas chez toi, là où tu manges. | Oui, 에서 marque le lieu du repas. | « Chez toi, là où tu manges » répète la phrase complète et la traduction données juste en dessous. | F |
| FR-180 | P2 | L11 · Situer une action | lib/grammar/feedback.ts:788 | cafe-action · 에 | Retour incorrect | 카페에 있어요 signifie « je suis au café » : 에 situe une présence. Mais 공부해요 décrit l’activité d’étudier ; pour dire où tu étudies, utilise 카페에서 공부해요. | 카페에 있어요 signifie « je suis au café ». Ici, tu dis où tu étudies. Ajoute 에서 pour former 카페에서 공부해요. | Évite « décrit l’activité d’étudier » et compare les deux constructions sur le même lieu. | F |
| FR-181 | P2 | L11 · Situer une action | lib/grammar/feedback.ts:790 | cafe-action · 까지 | Retour incorrect | 카페까지 marque une limite ou un point d’arrivée, « jusqu’au café ». Ici, tu précises où se déroule l’étude : 카페에서 공부해요. | 카페까지 signifie « jusqu’au café ». Ici, tu précises où tu étudies avec 카페에서 공부해요. | « Où se déroule l’étude » évoque une recherche ou une séance scolaire et alourdit le retour. | F |
| FR-182 | P2 | L11 · Situer une action | lib/grammar/feedback.ts:805 | library-static · 까지 | Retour incorrect | 도서관까지 marque « jusqu’à la bibliothèque », une limite de déplacement ou d’étendue. Tu situes simplement le livre : 도서관에 있어요. | 도서관까지 signifie « jusqu’à la bibliothèque ». Pour dire où est le livre, utilise 에 dans 도서관에 있어요. | La « limite de déplacement ou d’étendue » ajoute une notion abstraite sans aider à situer le livre. | F |

<a id="l12"></a>
### L12 · Indiquer destination ou heure

Étape `destination-and-time` · [Vérifier les textes et branches](#v12)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-183 | P0 | L12 · Indiquer destination ou heure | data/grammar/lessonGuides.ts:707 | introduction | Introduction | 에 peut marquer un point vers lequel on se déplace ou un moment précis. Le verbe qui suit permet de savoir si 에 signifie « à destination de » ou « à telle heure ». | Regarde le mot juste avant 에. Dans 세 시에 서울역에 가요, 세 시에 indique l’heure (« à trois heures ») et 서울역에 la destination (« à la gare de Séoul »). | Le même verbe 가요 accompagne ici deux occurrences de 에 de fonctions différentes. Le verbe seul ne permet donc pas de décider. | G |
| FR-184 | P1 | L12 · Indiquer destination ou heure | data/grammar/lessonGuides.ts:709 | mainRule | Règle | 에 indique la destination avec 가요/와요 (서울에 가요, 학교에 와요) ou l’heure et le jour précis (두 시에 만나요, 월요일에 출발해요). Distingue-le de 에서 (origine), 부터 (début) et 까지 (limite). | Avec 가요 ou 와요, ajoute 에 à la destination (서울에 가요, 학교에 와요). Ajoute aussi 에 à l’heure ou au jour de la semaine (두 시에 만나요, 월요일에 출발해요). Compare avec 에서 pour le lieu de départ, 부터 pour le début et 까지 pour la limite. | « Jour précis » pourrait inciter à ajouter 에 à 오늘, 내일 ou 어제. Le jour de la semaine correspond exactement à l’exercice. | G |
| FR-185 | P1 | L12 · Indiquer destination ou heure | data/grammar/lessonGuides.ts:711 | formula.pattern | Formule | destination + 에 + 가요/와요  ·  heure ou jour + 에 + action | destination + 에 + 가요/와요  ·  heure ou jour de la semaine + 에 + verbe | « Jour » inclut des mots comme 오늘 qui se construisent normalement sans 에. « Verbe » décrit l’élément de la phrase. | G |
| FR-186 | P1 | L12 · Indiquer destination ou heure | data/grammar/lessonGuides.ts:724 | steps[1].explanation | Étape · méthode | Pour une heure ou un jour précis : 두 시에 친구를 만나요, 월요일에 출발해요, 아침 여덟 시에 일어나요. À ce niveau, retiens 두 시 et 여덟 시 avec les nombres natifs. | Avec une heure ou un jour de la semaine, utilise 에, comme dans 두 시에 친구를 만나요, 월요일에 출발해요 et 아침 여덟 시에 일어나요. Retiens les formes coréennes 두 시 (« deux heures ») et 여덟 시 (« huit heures »). | Le système des « nombres natifs » n’a pas encore été étudié. Donner le sens des deux formes suffit pour les reconnaître sans généraliser à tous les jours. | G |
| FR-187 | P1 | L12 · Indiquer destination ou heure | data/grammar/lessonGuides.ts:727 | steps[2].title | Étape · titre | Distingue origine, limite et objet | Distingue le début, la limite et l’objet | L’étape développe 부터, 까지 et 을/를. « Origine » suggère la particule 에서, déjà expliquée à l’étape 1. | G |
| FR-188 | P1 | L12 · Indiquer destination ou heure | data/grammar/lessonGuides.ts:729 | steps[2].explanation | Étape · méthode | 부터 marque un début (두 시부터) et 까지 une limite : 학교까지 와요 signifie « venir jusqu’à l’école », 여덟 시까지 « au plus tard à huit heures ». Ces expressions peuvent être grammaticales mais ne donnent pas simplement une destination ou une heure exacte. 을/를 marque un objet, pas l’heure ou la destination visée ici. | 두 시부터 signifie « à partir de deux heures ». 학교까지 와요 signifie « venir jusqu’à l’école ». Avec un verbe comme 일어나요 (« se lever »), 여덟 시까지 veut dire « au plus tard à huit heures ». Dans 두 시에 친구를 만나요, 를 marque la personne que tu retrouves et 에 indique l’heure. | « Au plus tard » dépend du verbe. Avec une activité qui dure, 까지 peut signifier « jusqu’à ». La phrase gagne à distinguer chaque emploi sans commentaire abstrait. | G |
| FR-189 | P1 | L12 · Indiquer destination ou heure | data/grammar/lessonGuides.ts:759 | commonMistakes[1].correction | Correction | Deux heures exactement → 두 시에 ; à partir de deux heures → 두 시부터 ; au plus tard à huit heures → 여덟 시까지. Le sens change selon la particule. | Compare 두 시에 (« à deux heures ») et 두 시부터 (« à partir de deux heures »). 여덟 시까지 peut signifier « jusqu’à huit heures » ou, avec 일어나요, « au plus tard à huit heures ». | Sans verbe, 여덟 시까지 ne signifie pas nécessairement « au plus tard ». | G |
| FR-190 | P1 | L12 · Indiquer destination ou heure | data/grammar/lessonGuides.ts:763 | memoryTip | Astuce | 에 pointe vers un lieu d’arrivée ou vers une heure exacte. 에서 / 부터 partent d’un point ; 까지 indique une limite. | Regarde ce qui précède 에. Avec 가요 ou 와요, 서울에 indique la destination et 두 시에 l’heure. Compare 서울에서 (« de Séoul »), 두 시부터 (« dès deux heures ») et 서울까지 (« jusqu’à Séoul »). | « Partent d’un point » confond le lieu de départ et le début d’une période. La leçon précédente emploie aussi 에서 pour une activité. | G |
| FR-191 | P1 | L12 · Indiquer destination ou heure | data/grammar/practiceDrills.ts:928 | seoul-destination.prompt | Consigne | Complète avec la particule qui indique ta destination, Séoul. | Complète avec la particule de destination étudiée dans cette leçon. | 서울을 가요 peut également se dire. La consigne doit borner le choix à la forme enseignée sans la dévoiler. | D+R |
| FR-192 | P1 | L12 · Indiquer destination ou heure | data/grammar/practiceDrills.ts:938 | school-destination.context | Contexte | Tu attends à l’école. Une personne vient te rejoindre ici ; l’école est son point d’arrivée, pas son point de départ ni une limite de trajet. | Tu es à l’école. Quelqu’un vient t’y rejoindre. Indique simplement sa destination, sans insister sur la distance parcourue. | Un point d’arrivée peut aussi être une limite de trajet. La nuance dépend de ce que la personne souhaite souligner. | L+R |
| FR-193 | P1 | L12 · Indiquer destination ou heure | data/grammar/practiceDrills.ts:939 | school-destination.prompt | Consigne | Complète pour indiquer que la personne vient à l’école. | Indique que la personne vient à l’école avec la particule de destination étudiée dans cette leçon. | Une autre particule peut aussi s’employer avec un verbe de mouvement. Cibler la forme étudiée lève l’ambiguïté. | D+R |
| FR-194 | P1 | L12 · Indiquer destination ou heure | data/grammar/practiceDrills.ts:969 | morning-time.explanation | Explication juste | 아침 여덟 시에 일어나요 fixe le réveil à huit heures du matin. 여덟 시까지 일어나요 voudrait plutôt dire qu’on se lève au plus tard à huit heures. | 아침 여덟 시에 일어나요 signifie « je me lève à huit heures du matin ». Avec 여덟 시까지 일어나요, tu te lèves au plus tard à huit heures. | Le contraste porte sur l’heure du lever et sa limite. « Fixe le réveil » suggère le réglage d’une alarme. | X+R |
| FR-195 | P1 | L12 · Indiquer destination ou heure | data/grammar/practiceDrills.ts:972 | morning-time.prompt | Consigne | Complète avec la particule qui marque l’heure précise du réveil. | Complète avec la particule qui indique l’heure précise à laquelle tu te lèves. | Le contexte et 일어나요 concernent le lever. Le réveil peut avoir lieu avant. | D+R |
| FR-196 | P1 | L12 · Indiquer destination ou heure | app/(tabs)/grammar/[stageId].tsx:136 | morning-time.correct | Amorce juste | Oui, 아침 여덟 시에 fixe le réveil à huit heures exactes. | Oui, 에 indique à quelle heure tu te lèves. | 일어나요 signifie ici « se lever ». Le réveil peut précéder le lever. | F |
| FR-197 | P1 | L12 · Indiquer destination ou heure | lib/grammar/feedback.ts:843 | seoul-destination · 을 | Retour incorrect | 을 marque généralement un objet direct ou certains parcours, pas simplement la ville visée avec 가요. Pour dire que tu vas à Séoul : 서울에 가요. | On peut entendre 서울을 가요 à l’oral. Pour indiquer simplement la destination dans cet exercice, emploie 에 dans 서울에 가요. | Avec un verbe de mouvement, 을/를 peut aussi marquer un lieu visé. Le présenter comme réservé aux objets ou aux parcours écarte cet usage. | F |
| FR-198 | P1 | L12 · Indiquer destination ou heure | lib/grammar/feedback.ts:848 | school-destination · 를 | Retour incorrect | 를 marque normalement un objet direct, pas le lieu où l’on vient. Dans cette phrase, l’école est le point d’arrivée : 학교에 와요. | On peut aussi entendre 학교를 와요. Ici, on travaille la particule de destination 에, comme dans 학교에 와요. | L’emploi de 를 avec un verbe de mouvement est possible. L’élève doit savoir quelle construction est travaillée. | F |
| FR-199 | P1 | L12 · Indiquer destination ou heure | lib/grammar/feedback.ts:859 | monday-time · 를 | Retour incorrect | 를 est une particule d’objet direct ; lundi n’est pas ce qu’on fait partir. C’est le jour fixé pour le départ : 월요일에 출발해요. | 를 marque généralement un objet direct. 월요일 indique ici le jour du départ et prend 에 dans 월요일에 출발해요. | « Lundi n’est pas ce qu’on fait partir » prête une valeur causative au verbe intransitif 출발하다 et détourne de la fonction temporelle. | F |
| FR-200 | P1 | L12 · Indiquer destination ou heure | lib/grammar/feedback.ts:862 | morning-time · 에서 | Retour incorrect | 에서 peut indiquer le lieu d’une activité ou un point de départ, pas l’heure exacte du réveil dans cette phrase. Ici : 아침 여덟 시에 일어나요. | 에서 peut indiquer le lieu d’une activité ou le point de départ. Pour dire à quelle heure tu te lèves, utilise 에 dans 아침 여덟 시에 일어나요. | L’exercice demande l’heure du lever, qui peut différer de celle du réveil. | F |
| FR-201 | P1 | L12 · Indiquer destination ou heure | lib/grammar/feedback.ts:864 | morning-time · 를 | Retour incorrect | 를 marque un objet direct, tandis que 아침 여덟 시 précise le moment du réveil. Pour une heure exacte, utilise 에 : 아침 여덟 시에 일어나요. | 를 marque généralement un objet direct. 아침 여덟 시 indique ici à quelle heure tu te lèves. Utilise 에 dans 아침 여덟 시에 일어나요. | L’exercice demande l’heure du lever, qui peut différer de celle du réveil. | F |
| FR-202 | P2 | L12 · Indiquer destination ou heure | data/grammar/stages.ts:340 | destination-and-time.title | Titre | Indiquer destination ou heure | Indiquer une destination ou un horaire | Les articles rendent le titre naturel et « horaire » couvre aussi le jour du départ. | H |
| FR-203 | P2 | L12 · Indiquer destination ou heure | data/grammar/stages.ts:341 | destination-and-time.communicativeGoal | Objectif | Préciser où l’on va ou à quel moment | Dire où tu vas et quand tu pars | « À quel moment » reste en suspens. Deux actions concrètes illustrent les emplois de 에. | H |
| FR-204 | P2 | L12 · Indiquer destination ou heure | data/grammar/practiceDrills.ts:925 | seoul-destination.explanation | Explication juste | 서울에 가요 situe Séoul comme destination. 서울에서 가요 pourrait décrire un départ depuis Séoul, mais ce n’est pas le sens demandé ; 에 désigne ici le lieu vers lequel on va. | Avec 에, tu dis où tu vas. Pour parler du lieu de départ, tu pourrais employer 에서, par exemple dans 서울에서 출발해요 (« je pars de Séoul »). | La première ligne énonce déjà la destination. Un verbe de départ explicite évite l’exemple peu autonome 서울에서 가요. | X+R |
| FR-205 | P2 | L12 · Indiquer destination ou heure | data/grammar/practiceDrills.ts:947 | two-time.explanation | Explication juste | 두 시에 친구를 만나요 fixe la rencontre à deux heures précises. 두 시부터 situerait plutôt le début d’une période, pas l’heure ponctuelle du rendez-vous. | Compare 두 시에 (« à deux heures ») et 두 시부터 (« à partir de deux heures »). Avec 에, tu donnes l’heure du rendez-vous. | Évite la répétition de l’heure de la rencontre et l’expression peu naturelle « heure ponctuelle ». | X+R |
| FR-206 | P2 | L12 · Indiquer destination ou heure | data/grammar/practiceDrills.ts:960 | monday-time.context | Contexte | Ton départ est prévu lundi. Tu précises le jour de cet événement, et non le début d’une période de départs. | On te demande quel jour tu pars. Ton départ est prévu lundi. | « Une période de départs » introduit une opposition peu naturelle qui relève de la correction. | L+R |

<a id="l13"></a>
### L13 · Exprimer l’appartenance

Étape `possession` · [Vérifier les textes et branches](#v13)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-207 | P0 | L13 · Exprimer l’appartenance | lib/grammar/feedback.ts:895 | my-ticket-employee · 내 | Retour incorrect | 내 표예요 signifie aussi « c’est mon billet », mais dans un registre familier. Tu parles à un contrôleur : préfère la forme polie 이건 제 표예요. | Dans 내 표예요, la terminaison -예요 est polie. Tu emploierais plutôt 내 avec un proche. Face au contrôleur, préfère 이건 제 표예요. | Classer toute la phrase comme familière malgré la terminaison polie -예요 confond le choix du possessif et le niveau de langue de la phrase. | F |
| FR-208 | P0 | L13 · Exprimer l’appartenance | lib/grammar/feedback.ts:905 | my-passport-agent · 내 | Retour incorrect | 내 여권이에요 signifie bien « c’est mon passeport », mais s’emploie au registre familier. Face à un agent, utilise la forme polie 제 여권이에요. | Dans 내 여권이에요, la terminaison -이에요 est polie. Pour dire « mon » à un agent que tu ne connais pas, préfère 제 à 내, comme dans 제 여권이에요. | La phrase reste au style poli en -이에요. Le choix de 내 au lieu de 제 convient moins à la situation. | F |
| FR-209 | P1 | L13 · Exprimer l’appartenance | data/grammar/lessonGuides.ts:774 | formula.explanation | Explication | 친구의 가방 signifie « le sac de l’ami ». 제 est la forme contractée de 저의 et 내 celle de 나의. 저 ou 제가 sont des pronoms, pas « mon » ; 저 devant 표 peut aussi désigner « ce billet là-bas ». | 친구의 가방 signifie « le sac d’un ami ». 제 est la forme courte de 저의 et 내 celle de 나의. Pour dire « moi » comme sujet, on peut employer 제가, formé de 저 et de la particule 가. Dans 저 표 (« ce billet là-bas »), 저 sert à montrer le billet. | 제가 contient déjà la particule de sujet. Les deux sens de 저 deviennent plus faciles à distinguer en contexte. | G |
| FR-210 | P1 | L13 · Exprimer l’appartenance | data/grammar/lessonGuides.ts:798 | examples[0].parts[0].role | Rôle | possesseur contracté + thème | 제 (mon) + 이름 (nom) + 은 (thème) | « Possesseur contracté » ne correspond pas à la structure. C’est 저의 qui se contracte en 제, puis 은 marque le groupe 제 이름 comme thème. | G |
| FR-211 | P1 | L13 · Exprimer l’appartenance | data/grammar/lessonGuides.ts:818 | commonMistakes[1].correction | Correction | Pour dire « le sac de l’ami », relie 친구 au sac par 의 : 친구의 가방. 친구가 marque le sujet et ne remplace pas « de ». | Dans 친구의 가방, 의 relie 친구 (« ami ») à 가방 (« sac »). Dans 친구가, 가 marque le sujet. | L’ancienne formulation attribue à tout le groupe 친구가 la fonction de la seule particule 가. | G |
| FR-212 | P1 | L13 · Exprimer l’appartenance | data/grammar/practiceDrills.ts:1083 | friends-bag.explanation | Explication juste | 친구의 가방이에요 signifie « c’est le sac de l’ami ». 의 relie le possesseur 친구 au nom possédé 가방 ; à l’oral, on peut aussi omettre 의 dans certains contextes. | 친구의 가방이에요 signifie « c’est le sac d’un ami ». À l’oral, si le lien est clair, on peut aussi omettre 의. | « Nom possédé » s’applique maladroitement au mot lui-même. La première ligne explique déjà le rôle de 의. | X+R |
| FR-213 | P1 | L13 · Exprimer l’appartenance | data/grammar/practiceDrills.ts:1085 | friends-bag.context | Contexte | Tu expliques à qui appartient le sac : il est à un ami, et non à toi. Dans cet exercice, on demande explicitement la construction avec la particule possessive 의. | Tu expliques que le sac appartient à un ami. | Le contexte donne la réponse 의. La consigne suffit pour demander la particule qui relie les deux noms. | L+R |
| FR-214 | P1 | L13 · Exprimer l’appartenance | app/(tabs)/grammar/[stageId].tsx:116 | my-bag-close-friend.correct | Amorce juste | Oui, 내 가방 est la forme familière naturelle avec 가방이야. | Oui, avec un ami proche, 내 convient bien dans 이건 내 가방이야. | La juxtaposition de 내 가방 et 가방이야 suggère de répéter 가방. La terminaison est l’indice utile. | F |
| FR-215 | P1 | L13 · Exprimer l’appartenance | lib/grammar/feedback.ts:900 | my-name-professor · 내 | Retour incorrect | 내 이름은 마크예요 serait grammatical, mais 내 signifie « mon » en style familier. Pour te présenter poliment à ton professeur : 제 이름은 마크예요. | Dans 내 이름은 마크예요, la terminaison -예요 est polie. Devant ton professeur, préfère la forme plus respectueuse 제 pour dire « mon ». | Le choix du possessif varie avec la relation. Distinguer ce choix de la politesse déjà exprimée par la terminaison, comme pour le billet et le passeport. | F |
| FR-216 | P1 | L13 · Exprimer l’appartenance | lib/grammar/feedback.ts:910 | my-bag-close-friend · 제 | Retour incorrect | 제 가방 est un possessif poli grammaticalement correct, mais ta phrase finit en -이야 et s’adresse à un proche. Pour garder le style familier : 이건 내 가방이야. | 제 est une forme respectueuse de « mon ». Avec un ami proche et la terminaison familière -이야, choisis 내 dans 이건 내 가방이야. | Seul 제 est le possessif. 제 가방 désigne le sac et ne constitue pas un possessif. | F |
| FR-217 | P1 | L13 · Exprimer l’appartenance | lib/grammar/feedback.ts:912 | my-bag-close-friend · 제가 | Retour incorrect | 제가 signifie « moi » comme sujet poli, pas « mon ». Pour parler de ton sac à un ami proche, utilise 내 : 이건 내 가방이야. | 제가 signifie « je » et comprend la particule de sujet 가. Pour dire « mon » à un proche, utilise 내 dans 이건 내 가방이야. | « Sujet poli » confond la fonction grammaticale et la politesse du locuteur. | F |
| FR-218 | P2 | L13 · Exprimer l’appartenance | data/grammar/practiceDrills.ts:1041 | my-ticket-employee.context | Contexte | Tu présentes ton propre billet à un contrôleur que tu ne connais pas. Tu veux dire poliment « c’est mon billet », pas désigner un billet éloigné. | Tu présentes ton billet au contrôleur. Tu lui dis poliment qu’il est à toi. | Le « billet éloigné » anticipe artificiellement le distracteur 저, qui sera expliqué si l’élève le choisit. | L+R |
| FR-219 | P2 | L13 · Exprimer l’appartenance | data/grammar/practiceDrills.ts:1052 | my-name-professor.context | Contexte | Tu te présentes à un professeur qui ne te connaît pas. Tu donnes ton propre prénom dans une conversation polie, sans parler familièrement. | Tu te présentes à un professeur qui ne te connaît pas et tu lui donnes ton prénom. | « Conversation polie » et « sans parler familièrement » se répètent. La consigne précise déjà le registre. | L+R |
| FR-220 | P2 | L13 · Exprimer l’appartenance | data/grammar/vocabularyHints10to19.ts:57 | my-ticket-employee · 표 | Aide lexicale | ticket | billet | Le contexte, la consigne et les corrections du contrôleur emploient tous « billet » pour 표. | A |
| FR-221 | P2 | L13 · Exprimer l’appartenance | app/(tabs)/grammar/[stageId].tsx:107 | my-ticket-employee.correct | Amorce juste | Oui, 제 표 désigne ton billet en registre poli devant le contrôleur. | Oui, avec un contrôleur que tu ne connais pas, 제 convient pour dire « mon ». | « En registre poli devant le contrôleur » alourdit le message. L’explication suivante donne la traduction complète. | F |

<a id="l14"></a>
### L14 · Poser une question simple

Étape `information-questions` · [Vérifier les textes et branches](#v14)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-222 | P1 | L14 · Poser une question simple | data/grammar/lessonGuides.ts:829 | mainRule | Règle | Choisis l’information recherchée : 어디 (où), 언제 (quand), 왜 (pourquoi), 어떻게 (comment) ou 얼마 (prix). Conserve la phrase coréenne : 기차가 언제 와요?, 왜 택시를 타요?, 서울에 어떻게 가요?. | Choisis le mot selon ce que tu cherches. 어디 signifie « où », 언제 « quand », 왜 « pourquoi » et 어떻게 « comment ». Pour demander un prix, utilise 얼마. Remplace l’information manquante par ce mot, comme dans 기차가 언제 와요? (« Quand arrive le train ? »). | « Conserve la phrase coréenne » ne dit pas où placer le mot. Un seul exemple traduit illustre la règle sans succession de ponctuations. | G |
| FR-223 | P1 | L14 · Poser une question simple | data/grammar/lessonGuides.ts:831 | formula.pattern | Formule | sujet ou contexte + question + verbe ?  ·  pourquoi : 왜 + phrase ? | (sujet) + mot interrogatif + verbe ?  ·  왜 + phrase ?  ·  어디예요? (où ?) / 얼마예요? (quel prix ?) | « Question » désigne la phrase entière, pas le mot à insérer. Les deux exemples détaillés emploient la copule, absente du modèle initial. | G |
| FR-224 | P1 | L14 · Poser une question simple | data/grammar/lessonGuides.ts:839 | steps[0].explanation | Étape · méthode | Pour les toilettes : où ? → 어디. Pour le train : quand ? → 언제. Pour le taxi : pourquoi ? → 왜. Pour aller à Séoul : comment ? → 어떻게. Pour le prix d’un article : combien ? → 얼마. 얼마나 interroge plutôt le degré ou l’intensité. | Demande-toi ce qui te manque. Un lieu ? 어디. Un moment ? 언제. Une raison ? 왜. Un moyen ? 어떻게. Un prix ? 얼마. Pour demander « à quel point », on emploie plutôt 얼마나. | « Pour le train : quand ? » risque d’associer chaque nom à une seule question alors que la leçon oppose plusieurs questions sur le même sujet. | G |
| FR-225 | P1 | L14 · Poser une question simple | data/grammar/lessonGuides.ts:849 | steps[2].explanation | Étape · méthode | Une autre question peut être correcte mais chercher autre chose : 기차가 왜 와요? (pourquoi ?) ne donne pas l’heure ; 서울에 언제 가요? (quand ?) ne demande pas le moyen. 어디 peut recevoir 에 ou 에서 ; 무슨 précède un nom : 무슨 일. | 기차가 왜 와요? demande pourquoi le train arrive. Pour demander quand, choisis 언제. Dans 서울에 언제 가요?, tu demandes quand la personne part pour Séoul. Pour connaître son moyen de transport, choisis 어떻게. | « Ne donne pas l’heure » confond question et réponse. Les remarques finales sur les particules et 무슨 détournent de la vérification proposée. | G |
| FR-226 | P1 | L14 · Poser une question simple | data/grammar/lessonGuides.ts:877 | commonMistakes[1].correction | Correction | 서울에 언제 가요? signifie « quand ? », et 서울에 어떻게 가요? « comment ? ». Pour demander un prix : 이거 얼마예요? ; 무슨 exige un nom derrière, comme 무슨 물건. | 서울에 언제 가요? signifie « Quand allez-vous à Séoul ? » et 서울에 어떻게 가요? « Comment allez-vous à Séoul ? ». Pour demander le prix, dis 이거 얼마예요? Le mot 무슨 précède un nom, comme dans 무슨 물건 (« quel objet »). | Les phrases complètes sont réduites à un seul mot français. Les traduire permet de repérer l’élément qui change. | G |
| FR-227 | P1 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1096 | where-toilet.explanation | Explication juste | 화장실이 어디예요? demande où sont les toilettes : 어디 remplace un lieu inconnu. 언제 vise un moment, 왜 une raison et 어떻게 une manière ou un état, avec une construction adaptée. | 화장실이 어디예요? signifie « Où sont les toilettes ? ». Pour demander dans quel état elles sont, tu pourrais dire 화장실이 어때요? | La version initiale rapproche 어떻게 d’un état sans montrer la tournure requise. L’exemple évite de valider 어떻게예요. | X+R |
| FR-228 | P1 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1098 | where-toilet.context | Contexte | Dans un établissement, tu cherches les toilettes. Tu demandes leur emplacement, pas leur horaire, leur état ni la raison de leur présence. | Tu cherches les toilettes dans un restaurant et tu demandes à un employé où elles se trouvent. | La liste de ce que l’on ne demande pas, notamment « la raison de leur présence », ne correspond pas à une conversation plausible. | L+R |
| FR-229 | P1 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1120 | why-taxi.context | Contexte | Ton ami a choisi de prendre un taxi plutôt que le métro. Tu veux comprendre sa raison, pas savoir où, quand ni comment il monte dedans. | Ton ami a choisi le taxi plutôt que le métro. Tu lui demandes pourquoi. | « Comprendre sa raison » et « comment il monte dedans » sont maladroits. Le choix du transport suffit à expliquer l’intention. | L+R |
| FR-230 | P1 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1121 | why-taxi.prompt | Consigne | Complète la question qui demande la raison de prendre un taxi. | Complète pour demander à ton ami pourquoi il prend un taxi. | « La question qui demande la raison de prendre » cumule les tournures abstraites. L’action demandée est plus claire. | D+R |
| FR-231 | P1 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1129 | how-go.explanation | Explication juste | 서울에 어떻게 가요? demande comment la personne se rend à Séoul, notamment par quel moyen. 언제 questionnerait le moment, 왜 la raison, et 어디 demanderait un autre lieu avec une formulation adaptée. | 서울에 어떻게 가요? signifie « Comment allez-vous à Séoul ? ». Tu pourrais répondre en indiquant un moyen de transport, par exemple le train. | « Questionnerait le moment » et « un autre lieu avec une formulation adaptée » restent vagues. Une réponse plausible confirme l’information demandée. | X+R |
| FR-232 | P1 | L14 · Poser une question simple | app/(tabs)/grammar/[stageId].tsx:90 | where-toilet.correct | Amorce juste | Oui, 어디 demande où sont les toilettes, sans interroger un horaire. | Oui, 어디 remplace le lieu que tu cherches. | « Interroger un horaire » est impropre, et le commentaire suivant explique déjà 언제. | F |
| FR-233 | P2 | L14 · Poser une question simple | data/grammar/lessonGuides.ts:842 | steps[1].title | Étape · titre | Remplace le bon bloc | Place le mot interrogatif | « Le bon bloc » ne nomme pas l’élément à déplacer ou à remplacer. | G |
| FR-234 | P2 | L14 · Poser une question simple | data/grammar/lessonGuides.ts:844 | steps[1].explanation | Étape · méthode | Ne place pas systématiquement le mot au début : 화장실이 어디예요?, 기차가 언제 와요?, 서울에 어떻게 가요?. 왜 peut se placer naturellement avant l’action : 왜 택시를 타요?. | Le mot interrogatif reste souvent à la place de la réponse. Compare 기차가 언제 와요? et 기차가 두 시에 와요. 왜 peut aussi se placer au début, comme dans 왜 택시를 타요? | Remplace la nouvelle énumération par une question et sa réponse, qui montrent quelle information a été remplacée. | G |
| FR-235 | P2 | L14 · Poser une question simple | data/grammar/lessonGuides.ts:873 | commonMistakes[0].correction | Correction | Remplace seulement l’information inconnue à sa place coréenne : 기차가 언제 와요? « Quand arrive le train ? ». | Dans 기차가 언제 와요? (« Quand arrive le train ? »), 언제 se place après 기차가, à l’endroit où tu donnerais l’heure. | « À sa place coréenne » est opaque. La position dans l’exemple fournit un repère vérifiable. | G |
| FR-236 | P2 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1099 | where-toilet.prompt | Consigne | Complète la question qui demande où se trouvent les toilettes. | Complète pour demander où se trouvent les toilettes. | Évite l’emboîtement de « la question qui demande » et reprend le modèle des autres consignes. | D+R |
| FR-237 | P2 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1107 | when-train.explanation | Explication juste | 기차가 언제 와요? demande à quel moment le train arrive. 어디 viserait son lieu d’arrivée, 왜 la raison de sa venue et 어떻게 sa manière de venir. | 기차가 언제 와요? signifie « Quand arrive le train ? ». Si tu remplaces 언제 par 왜, tu demandes pourquoi le train arrive. | La liste de « sa manière de venir » et de « la raison de sa venue » sonne artificielle. Un contraste suffit ici, les autres choix ont leur propre retour. | X+R |
| FR-238 | P2 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1109 | when-train.context | Contexte | À la gare, tu connais déjà le quai d’arrivée, mais tu ne sais pas à quelle heure le train arrive. Tu demandes le moment, pas la destination ou la cause. | À la gare, tu connais le quai d’arrivée du train. Il te manque l’heure. | La dernière phrase répète le besoin et oppose artificiellement l’heure à une « cause ». | L+R |
| FR-239 | P2 | L14 · Poser une question simple | data/grammar/practiceDrills.ts:1142 | how-much-item.context | Contexte | Dans un magasin, tu montres un article à la vendeuse. Tu veux connaître son prix, pas son emplacement, sa date ni sa catégorie. | Dans un magasin, tu montres un article à la vendeuse pour en connaître le prix. | La date et la catégorie d’un article non précisé reproduisent artificiellement les distracteurs. | L+R |
| FR-240 | P2 | L14 · Poser une question simple | lib/grammar/feedback.ts:956 | when-train · 어떻게 | Retour incorrect | 기차가 어떻게 와요? peut demander comment le train arrive, pas à quelle heure. Pour demander son moment d’arrivée : 기차가 언제 와요? | Avec 어떻게, tu demandes comment le train arrive. Pour demander à quelle heure il arrive, choisis 언제 dans 기차가 언제 와요? | « Demander son moment d’arrivée » est peu idiomatique. | F |
| FR-241 | P2 | L14 · Poser une question simple | lib/grammar/feedback.ts:961 | why-taxi · 어떻게 | Retour incorrect | 어떻게 택시를 타요? peut demander comment prendre un taxi. Mais tu veux la raison de ce choix plutôt que sa méthode : 왜 택시를 타요? | 어떻게 택시를 타요? peut servir à demander comment prendre un taxi. Pour savoir pourquoi ton ami a choisi le taxi, demande 왜 택시를 타요? | Dans « sa méthode », le possesseur est ambigu. Les deux questions clarifient le contraste. | F |
| FR-242 | P2 | L14 · Poser une question simple | lib/grammar/feedback.ts:965 | how-go · 언제 | Retour incorrect | 서울에 언제 가요? est correct, mais demande « quand vas-tu à Séoul ? ». Ici, tu cherches le moyen de transport : 서울에 어떻게 가요? | Avec 언제, tu demandes quand la personne va à Séoul. Pour connaître son moyen de transport, demande 서울에 어떻게 가요? | La reformulation montre ce que change le mot choisi et évite la ponctuation redoublée de la question citée. | F |
| FR-243 | P2 | L14 · Poser une question simple | lib/grammar/feedback.ts:966 | how-go · 왜 | Retour incorrect | 서울에 왜 가요? est correct, mais demande « pourquoi vas-tu à Séoul ? ». Ici, tu demandes comment s’y rendre : 서울에 어떻게 가요? | Avec 왜, tu demandes pourquoi la personne va à Séoul. Pour connaître son moyen de transport, demande 서울에 어떻게 가요? | La reformulation montre ce que change le mot choisi et évite la ponctuation redoublée de la question citée. | F |

<a id="l15"></a>
### L15 · Dire « ne pas »

Étape `simple-negation` · [Vérifier les textes et branches](#v15)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-244 | P0 | L15 · Dire « ne pas » | data/grammar/lessonGuides.ts:924 | examples[1].parts[0].french | Décomposition | étudiant + sujet | étudiant + particule 이 | Dans (저는) 학생이 아니에요, 학생 est ce qu’on nie être, et non le sujet qui parle. 이 marque ici le complément de 아니다. | G |
| FR-245 | P0 | L15 · Dire « ne pas » | lib/grammar/feedback.ts:1029 | not-student · 가 아니에요 | Retour incorrect | 가 marque la négation de la copule après une voyelle. 학생 se termine par le 받침 ㅇ : 학생이 아니에요. | C’est 아니에요 qui exprime la négation. Devant 아니에요, 가 suit une voyelle et 이 suit une consonne finale. Comme 학생 se termine par ㅇ, dis 학생이 아니에요. | 가 est une particule. Lui attribuer la négation enseigne une règle erronée. | F |
| FR-246 | P1 | L15 · Dire « ne pas » | data/grammar/stages.ts:418 | simple-negation.communicativeGoal | Objectif | Dire « ne pas » et corriger une identité | Dire « je ne fais pas », « je ne suis pas » ou « ce n’est pas » | « Corriger une identité » évoque la rectification d’un état civil et couvre mal les boissons ou les objets. | H |
| FR-247 | P1 | L15 · Dire « ne pas » | data/grammar/lessonGuides.ts:890 | formula.pattern | Formule | action / adjectif : 안 + prédicat  ·  identité : nom + 이/가 아니에요 | 안 + verbe ou adjectif  ·  공부하다 → 공부 안 해요  ·  nom + 이/가 아니에요 | Le mot « prédicat » masque le cas de 공부하다. Rendre ce modèle visible prévient la construction erronée 안 공부해요 dans l’exercice. | G |
| FR-248 | P1 | L15 · Dire « ne pas » | data/grammar/lessonGuides.ts:908 | steps[2].explanation | Étape · méthode | Après un 받침, choisis 이 : 학생이 아니에요, 책이 아니에요. Après une voyelle, choisis 가 : 의사가 아니에요, 커피가 아니에요. 제 가방이 아니에요 nie l’identité ; 제 가방이 없어요 indique l’absence du sac. | Après une consonne finale (받침), choisis 이, comme dans 학생이 아니에요 et 책이 아니에요. Après une voyelle, choisis 가, comme dans 의사가 아니에요 et 커피가 아니에요. Compare 제 가방이 아니에요 (« ce n’est pas mon sac ») et 제 가방이 없어요 (« je n’ai pas mon sac »). | Les deux traductions montrent la différence entre identifier un sac et signaler son absence. « Nie l’identité » obligeait à la reconstruire. | G |
| FR-249 | P1 | L15 · Dire « ne pas » | data/grammar/lessonGuides.ts:925 | examples[1].parts[1].french | Décomposition | n’est pas | ne suis pas | La phrase traduite est « Je ne suis pas étudiant ». La troisième personne contredit ce choix dans la décomposition. | G |
| FR-250 | P1 | L15 · Dire « ne pas » | data/grammar/lessonGuides.ts:925 | examples[1].parts[1].role | Rôle | copule négative | forme négative du verbe « être » | Une explication française rend « copule négative » accessible sans confondre 아니에요 et 안. | G |
| FR-251 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1164 | not-drink-choice.explanation | Explication juste | La forme courte volontaire est 안 마셔요. | Dans 안 마셔요, 안 se place devant le verbe. Ici, tu choisis de ne pas boire de café. Avec 못 마셔요, tu dirais que tu ne peux pas en boire. | « Forme courte volontaire » risque de faire passer la volonté pour un sens obligatoire de 안. C’est le contexte qui indique le choix. | X+R |
| FR-252 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1177 | not-spicy-short.context | Contexte | Décris le plat avec la forme négative courte étudiée. | On te demande si le plat est épicé. Tu réponds qu’il ne l’est pas. | Le « contexte » répète la consigne et ne précise même pas quelle qualité nier. | L+R |
| FR-253 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1186 | not-buy-choice.explanation | Explication juste | Le refus volontaire en négation courte se dit 안 사요. | Pour dire « je n’achète pas », place 안 devant 사요. Ici, tu as décidé de ne pas acheter de pain. | 안 사요 peut décrire une simple absence d’achat. Rien n’impose un refus dans la forme elle-même. | X+R |
| FR-254 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1211 | not-student.explanation | Explication juste | 학생 possède un 받침 : la négation de la copule se construit avec 이 아니에요. | 학생 se termine par la consonne ㅇ. Ajoute 이 devant 아니에요 pour former 학생이 아니에요. | « Négation de la copule » et « possède un 받침 » cachent la consonne qui détermine le choix de 이. | X+R |
| FR-255 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1214 | not-student.prompt | Consigne | Complète l’identification négative avec la forme de 아니에요 correcte. | Complète pour dire « Je ne suis pas étudiant. » | « Identification négative » est abstrait. Les options changent la particule ou le sens, sans faire varier la conjugaison de 아니에요. Le français fixe l’intention en l’absence de contexte. | D+R |
| FR-256 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1225 | not-doctor.prompt | Consigne | Complète l’identification négative avec la forme de 아니에요 correcte. | Complète pour dire « Je ne suis pas médecin. » | « Identification négative » est abstrait. Les options changent la particule ou le sens, sans faire varier la conjugaison de 아니에요. Le français fixe l’intention en l’absence de contexte. | D+R |
| FR-257 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1236 | not-coffee.prompt | Consigne | Complète l’identification négative avec la forme de 아니에요 correcte. | Complète pour dire « Ce n’est pas du café. » | « Identification négative » est abstrait. Les options changent la particule ou le sens, sans faire varier la conjugaison de 아니에요. Le français fixe l’intention en l’absence de contexte. | D+R |
| FR-258 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1247 | not-book.prompt | Consigne | Complète l’identification négative avec la forme de 아니에요 correcte. | Complète pour dire « Ce n’est pas un livre. » | « Identification négative » est abstrait. Les options changent la particule ou le sens, sans faire varier la conjugaison de 아니에요. Le français fixe l’intention en l’absence de contexte. | D+R |
| FR-259 | P1 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1255 | absence-vs-identity.explanation | Explication juste | 제 가방이 아니에요. nie l’identité ; 없어요 exprimerait l’absence du sac. | Avec 제 가방이 아니에요, tu dis que le sac n’est pas à toi. Avec 제 가방이 없어요, tu dis que tu n’as pas ton sac. | Le point au milieu de la phrase brise la syntaxe. Les traductions opposent de façon concrète appartenance et absence. | X+R |
| FR-260 | P1 | L15 · Dire « ne pas » | lib/grammar/feedback.ts:1006 | not-go-choice · 아니에요 | Retour incorrect | 아니에요 nie l’identité d’un nom. Pour nier l’action d’aller, utilise 안 devant 가요. | 아니에요 s’emploie après un nom, comme dans 학생이 아니에요 (« je ne suis pas étudiant »). Pour dire « je n’y vais pas », place 안 devant 가요. | « L’identité d’un nom » ne distingue pas clairement les deux constructions. | F |
| FR-261 | P1 | L15 · Dire « ne pas » | lib/grammar/feedback.ts:1035 | not-doctor · 안 예요 | Retour incorrect | 안 예요 n’est pas une négation correcte de la copule. On dit 의사가 아니에요. | On ne met pas 안 devant 예요. Pour dire « je ne suis pas médecin », ajoute 가 après la voyelle finale de 의사, puis 아니에요. | Déclarer la forme incorrecte sans expliquer la construction ne donne aucun critère réutilisable. | F |
| FR-262 | P1 | L15 · Dire « ne pas » | lib/grammar/feedback.ts:1036 | not-doctor · 가 없어요 | Retour incorrect | 없어요 dirait qu’il n’y a pas de médecin. Tu nies ici la profession d’une personne : 의사가 아니에요. | 의사가 없어요 signifie « il n’y a pas de médecin ». Pour dire « je ne suis pas médecin », utilise 의사가 아니에요. | « Tu nies ici la profession » est abstrait et le stimulus n’apporte aucun contexte. Les deux traductions montrent la différence. | F |
| FR-263 | P1 | L15 · Dire « ne pas » | lib/grammar/feedback.ts:1045 | not-book · 안 예요 | Retour incorrect | 안 예요 n’est pas la négation de la copule. Après 책, on utilise 이 아니에요. | On ne met pas 안 devant 예요. Pour dire « ce n’est pas un livre », ajoute 이 après la consonne finale ㄱ de 책, puis 아니에요. | Le mot « copule » n’explique ni le choix de 이 ni l’impossibilité de placer 안 ici. | F |
| FR-264 | P1 | L15 · Dire « ne pas » | lib/grammar/feedback.ts:1046 | not-book · 이 없어요 | Retour incorrect | 책이 없어요 indique l’absence de livre. Tu corriges ici l’identité de l’objet : 책이 아니에요. | 책이 없어요 signifie « il n’y a pas de livre ». Pour dire « ce n’est pas un livre », utilise 책이 아니에요. | « Corriger l’identité de l’objet » est peu idiomatique. Les sens des deux phrases éclairent l’erreur. | F |
| FR-265 | P2 | L15 · Dire « ne pas » | data/grammar/practiceDrills.ts:1252 · lib/grammar/exercises.ts:110 | absence-vs-identity.stimulus | Énoncé | « Ce n’est pas mon sac. » | Ce n’est pas mon sac. | formatPromptBlock (lib/grammar/exercises.ts, ligne 110) ajoute les guillemets. Le rendu actuel est « « Ce n’est pas mon sac. » ». Ne garder qu’une paire à l’écran. En japonais, la traduction du stimulus comporte déjà ses propres guillemets (grammarDrillsJapanese.ts, l. 452). | L+R |

<a id="l16"></a>
### L16 · Commander une chose

Étape `request-item` · [Vérifier les textes et branches](#v16)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-266 | P1 | L16 · Commander une chose | data/grammar/concepts.ts:339 | request-n-juseyo.form | Notation | N 주세요 | nom + 주세요 | La lettre N n’est pas expliquée sur la carte. Écrire « nom » comme dans la règle et dans la proposition de la leçon 8. | C |
| FR-267 | P1 | L16 · Commander une chose | data/grammar/lessonGuides.ts:945 | introduction | Introduction | Au café, au restaurant ou en magasin, nom + 주세요 demande qu’on te donne un objet, un plat ou une boisson. C’est une commande directe : elle diffère de « en avez-vous ? », « j’en ai besoin » ou « faites cette action ». | Au café, au restaurant ou en magasin, tu peux demander ce que tu veux en ajoutant 주세요 après le nom. Pour obtenir le reçu, par exemple, dis 영수증 주세요. | La structure est présentée comme une personne qui demande. Les trois contre-exemples arrivent avant le premier modèle et reviennent dans la règle. | G |
| FR-268 | P1 | L16 · Commander une chose | data/grammar/lessonGuides.ts:947 | mainRule | Règle | Pour recevoir une chose, utilise nom + (좀) 주세요 : 물 주세요, 영수증 주세요, 커피 좀 주세요. 좀 adoucit sans être obligatoire. Distingue 있어요? (disponibilité) et verbe + 아/어 주세요 (action demandée). | Place le nom avant 주세요, comme dans 물 주세요 ou 영수증 주세요. Pour adoucir ta demande, tu peux ajouter 좀 avant 주세요, comme dans 커피 좀 주세요. Avec 있어요?, tu demandes si on en a. Avec un verbe en -아/어 주세요, tu demandes à quelqu’un de faire quelque chose. | « Distingue » laisse l’élève reconstruire les deux intentions. La règle doit être utilisable sans ouvrir les détails. | G |
| FR-269 | P1 | L16 · Commander une chose | data/grammar/lessonGuides.ts:951 | steps[1].explanation | Étape · méthode | Nom + 주세요 signifie « donnez-moi… » : 물 주세요, 영수증 주세요. 있어요? vérifie une disponibilité ; 필요해요 exprime « j’en ai besoin », sans commander directement. | Pour obtenir de l’eau, dis 물 주세요. Avec 물 있어요?, tu vérifies si on en a. Avec 물이 필요해요, tu dis que tu as besoin d’eau. | « Vérifie une disponibilité » est abstrait. Garder le même nom fait ressortir les trois intentions. | G |
| FR-270 | P1 | L16 · Commander une chose | data/grammar/lessonGuides.ts:952 | steps[2].explanation | Étape · méthode | 커피 좀 주세요 adoucit la commande, mais 좀 n’est pas obligatoire. 마셔 주세요 (« buvez ») et 보여 주세요 (« montrez ») demandent une action : ce n’est pas la même chose que recevoir le café ou le reçu. | Dans 커피 좀 주세요, 좀 adoucit la demande. Attention au verbe avant 주세요. Avec 마셔 주세요, tu demandes à quelqu’un de boire. Avec 보여 주세요, tu lui demandes de te montrer quelque chose. | La formulation attribue l’effet de 좀 à la phrase entière et termine par une comparaison sans correspondance explicite. | G |
| FR-271 | P1 | L16 · Commander une chose | data/grammar/lessonGuides.ts:952 | steps[2].title | Étape · titre | Différencie les actions et nuance le ton | Adoucis ta demande avec 좀 | « Différencie les actions » ne dit pas ce que l’élève doit repérer. Le premier exemple porte sur 좀. | G |
| FR-272 | P1 | L16 · Commander une chose | data/grammar/lessonGuides.ts:960 | commonMistakes[1].correction | Correction | Pour une action, conjugue le verbe : 문을 열어 주세요. | Pour demander une action, utilise la forme du verbe en -아/어 suivie de 주세요. Avec 열다 (« ouvrir »), tu obtiens 문을 열어 주세요 (« Ouvrez la porte, s’il vous plaît »). | « Conjugue le verbe » ne précise ni la forme à employer ni le sens de l’exemple. | G |
| FR-273 | P1 | L16 · Commander une chose | data/grammar/lessonGuides.ts:961 | commonMistakes[2].correction | Correction | 봉투 있어요? vérifie la disponibilité du sac ; 봉투 주세요. demande qu’on te le donne. Les deux peuvent être naturels, mais ne remplissent pas exactement la même intention. | Avec 봉투 있어요?, tu demandes si le magasin a des sacs. On peut comprendre que tu en souhaites un. Pour en demander un directement, dis 봉투 주세요. | « Remplir une intention » est peu idiomatique. La nuance de demande indirecte est déjà reconnue dans le retour de bag-direct. | G |
| FR-274 | P1 | L16 · Commander une chose | data/grammar/lessonGuides.ts:964 | memoryTip | Astuce | Pour recevoir la chose : nom + (좀) 주세요. Pour vérifier si elle existe : 있어요? Pour demander qu’on fasse quelque chose : verbe + 아/어 주세요. | Pour demander un article, ajoute (좀) 주세요 à son nom. Pour savoir si on en a, utilise 있어요? Pour demander une action, utilise le verbe en -아/어 suivi de 주세요. | À la caisse, on vérifie si le sac est disponible. « Si elle existe » suggère une question sur son existence en général. | G |
| FR-275 | P1 | L16 · Commander une chose | data/grammar/practiceDrills.ts:1267 | water-item.explanation | Explication juste | 물 주세요. signifie « De l’eau, s’il vous plaît ». 주세요 sert à demander la boisson ; 마셔 주세요 et 마시세요 demandent de la boire. | Avec 물 주세요, tu demandes de l’eau. Avec 물 마셔 주세요, tu demandes à quelqu’un d’en boire. 물 마시세요 est plutôt une invitation ou une consigne polie. | Les deux distracteurs ne portent pas exactement la même intention. Distinguer une demande de service d’une invitation. | X+R |
| FR-276 | P1 | L16 · Commander une chose | data/grammar/practiceDrills.ts:1306 | bag-direct.explanation | Explication juste | 봉투 주세요. demande directement un sac. 봉투 있어요? vérifie sa disponibilité, 봉투 보여 주세요. demande à en voir un et 봉투 필요해요. exprime un besoin. | Avec 봉투 주세요, tu demandes un sac directement. 봉투 있어요? sert à vérifier si on en a. Avec 봉투 보여 주세요, tu demandes à en voir un. Avec 봉투 필요해요, tu dis que tu en as besoin. | Les points devant les verbes français interrompent la lecture des quatre possibilités. | X+R |
| FR-277 | P1 | L16 · Commander une chose | data/grammar/practiceDrills.ts:1321 | item-request-softened.context | Contexte | Tu passes commande au café. Tu veux que le serveur t’apporte une boisson, avec une demande légèrement adoucie. | Au café, tu commandes une boisson et tu veux adoucir ta demande. | « T’apporte une boisson, avec une demande » rattache la nuance au serveur plutôt qu’au client. | L+R |
| FR-278 | P1 | L16 · Commander une chose | lib/grammar/feedback.ts:1090 | iced-americano-meaning · Je bois un americano glacé. | Retour incorrect | Cette affirmation décrirait l’action de boire : 아이스 아메리카노 마셔요. Ici, 주세요 demande qu’on te serve la boisson : « Un americano glacé, s’il vous plaît. ». | Pour dire que tu bois un americano glacé, tu dirais 아이스 아메리카노 마셔요. Ici, le client demande qu’on lui serve la boisson. | Le contexte dit que tu écoutes un client. Ce n’est donc pas toi que l’on sert. | V/F |
| FR-279 | P1 | L16 · Commander une chose | lib/grammar/feedback.ts:1095 | bag-direct · 봉투 보여 주세요. | Retour incorrect | Cette phrase correcte demande à la caissière de te montrer un sac, sans lui demander de te le remettre : 봉투 주세요. | Avec 봉투 보여 주세요, tu demandes à voir un sac. Pour que la caissière t’en donne un, dis 봉투 주세요. | Après les deux-points, la bonne réponse semble illustrer la demande de montrer un sac, ce qui inverse la distinction évaluée. | F |
| FR-280 | P1 | L16 · Commander une chose | lib/grammar/feedback.ts:1099 | item-request-softened · 커피 있어요? | Retour incorrect | Tu demandes « Avez-vous du café ? ». Cette question est naturelle, mais ne passe pas directement commande. Pour recevoir le café : 커피 좀 주세요. | Avec 커피 있어요?, tu demandes si le café est disponible. Pour en commander en adoucissant ta demande, dis 커피 좀 주세요. | La question de disponibilité peut être une demande indirecte. Rappeler ici le rôle de 좀, qui distingue la commande visée. | F |
| FR-281 | P1 | L16 · Commander une chose | lib/grammar/feedback.ts:1100 | item-request-softened · 커피 마셔요. | Retour incorrect | Cette phrase décrit le fait de boire du café ; elle ne sollicite aucune boisson auprès du serveur. Pour commander : 커피 좀 주세요. | 커피 마셔요 peut vouloir dire « Je bois du café ». Pour qu’on t’en serve, dis 커피 좀 주세요. Ici, 좀 adoucit la demande. | « Ne sollicite aucune boisson » est administratif. Le retour doit aussi expliquer la nuance visée par la consigne. | F |
| FR-282 | P2 | L16 · Commander une chose | data/grammar/stages.ts:441 | request-item.title | Titre | Commander une chose | Demander un article ou passer commande | « Commander une chose » sonne peu naturel et couvre mal le reçu et le sac demandés en caisse. | H |
| FR-283 | P2 | L16 · Commander une chose | data/grammar/lessonGuides.ts:959 | commonMistakes[0].mistake | Erreur fréquente | Confondre l’objet à recevoir et l’action de l’autre. | Demander à quelqu’un de boire l’eau au lieu de te l’apporter. | « L’action de l’autre » reste vague. Le cas concret distingue cet encadré de celui sur la formation verbale. | G |
| FR-284 | P2 | L16 · Commander une chose | data/grammar/lessonGuides.ts:962 | commonMistakes[3].correction | Correction | 커피 주세요. et 커피 좀 주세요. sont tous les deux corrects ; 좀 adoucit la demande sans changer l’objet demandé. | Tu peux dire 커피 주세요 ou 커피 좀 주세요. Avec 좀, ta demande est un peu plus douce. | Les points coupent les exemples avant la coordination, et le rappel de l’objet inchangé est superflu. | G |
| FR-285 | P2 | L16 · Commander une chose | data/grammar/practiceDrills.ts:1278 | receipt-item.explanation | Explication juste | 영수증 주세요. demande qu’on te remette le reçu ; 보여 주세요 demanderait seulement de te le montrer et 보세요 invite l’autre à le regarder. | Avec 영수증 주세요, tu demandes qu’on te remette le reçu. Avec 보여 주세요, tu demandes qu’on te le montre. Avec 보세요, tu invites la personne à le regarder. | Le point qui précède le verbe français coupe l’explication en deux. Intégrer le coréen dans la phrase et expliciter le sens du choix. | X+R |
| FR-286 | P2 | L16 · Commander une chose | data/grammar/practiceDrills.ts:1293 | iced-americano-meaning.explanation | Explication juste | « 아이스 아메리카노 주세요. » signifie « Un americano glacé, s’il vous plaît. ». C’est une commande, pas une question de disponibilité ni une demande de boire. | Dans 아이스 아메리카노 주세요, le client commande la boisson. On traduit donc par « Un americano glacé, s’il vous plaît ». | Évite la double ponctuation et la répétition de trois distracteurs après la validation. | X+R |
| FR-287 | P2 | L16 · Commander une chose | data/grammar/practiceDrills.ts:1319 | item-request-softened.explanation | Explication juste | 커피 좀 주세요. commande directement du café. 좀 adoucit la demande, sans être obligatoire : 커피 주세요. est également correct. | Dans 커피 좀 주세요, 좀 adoucit la commande. Tu peux aussi dire 커피 주세요. | Le point à l’intérieur des deux exemples sépare le sujet du verbe en français. | X+R |
| FR-288 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1079 | water-item · 마셔 주세요 | Retour incorrect | 물 마셔 주세요. demande à ton interlocuteur de boire de l’eau, et non de t’en apporter. Pour recevoir l’eau, dis 물 주세요. | Avec 물 마셔 주세요, tu demandes à la personne de boire de l’eau. Pour qu’elle t’en apporte, dis 물 주세요. | Le point après le groupe coréen sépare le sujet du verbe français. Garder la phrase complète dans le choix affiché et intégrer le groupe sans point dans l’explication. | F |
| FR-289 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1080 | water-item · 마시세요 | Retour incorrect | 물 마시세요. est une instruction ou une invitation polie à boire de l’eau. Ici, c’est le serveur qui doit t’en donner : 물 주세요. | Avec 물 마시세요, tu invites la personne à boire de l’eau. Ici, tu veux qu’on te serve de l’eau. Demande 물 주세요. | Le point après le groupe coréen sépare le sujet du verbe français. Garder la phrase complète dans le choix affiché et intégrer le groupe sans point dans l’explication. | F |
| FR-290 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1081 | water-item · 있어요 | Retour incorrect | 물 있어요. constate qu’il y a de l’eau ; cette affirmation ne passe pas commande. Pour la demander, dis 물 주세요. | 물 있어요 signifie « Il y a de l’eau ». Pour en demander au serveur, dis 물 주세요. | Le point après le groupe coréen sépare le sujet du verbe français. Garder la phrase complète dans le choix affiché et intégrer le groupe sans point dans l’explication. | F |
| FR-291 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1084 | receipt-item · 보여 주세요 | Retour incorrect | 영수증 보여 주세요. est correct pour dire « Montrez-moi le reçu ». Ici, tu veux que le vendeur te remette le papier : 영수증 주세요. | 영수증 보여 주세요 signifie « Montrez-moi le reçu, s’il vous plaît ». Pour le récupérer, dis 영수증 주세요. | Le point après le groupe coréen sépare le sujet du verbe français. Garder la phrase complète dans le choix affiché et intégrer le groupe sans point dans l’explication. | F |
| FR-292 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1085 | receipt-item · 보세요 | Retour incorrect | 영수증 보세요. invite l’autre à regarder le reçu. Après ton paiement, c’est toi qui veux le récupérer : 영수증 주세요. | Avec 영수증 보세요, tu invites la personne à regarder le reçu. Pour qu’elle te le remette, dis 영수증 주세요. | Le point après le groupe coréen sépare le sujet du verbe français. Garder la phrase complète dans le choix affiché et intégrer le groupe sans point dans l’explication. | F |
| FR-293 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1086 | receipt-item · 있어요 | Retour incorrect | 영수증 있어요. dit que le reçu est disponible ou présent ; cela ne demande pas qu’on te le remette : 영수증 주세요. | 영수증 있어요 indique qu’il y a un reçu. Pour demander qu’on te le donne, dis 영수증 주세요. | Le point après le groupe coréen sépare le sujet du verbe français. Garder la phrase complète dans le choix affiché et intégrer le groupe sans point dans l’explication. | F |
| FR-294 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1089 | iced-americano-meaning · Avez-vous un americano glacé ? | Retour incorrect | Cette question vérifierait la disponibilité de la boisson : 아이스 아메리카노 있어요? Mais 주세요 indique une commande : « Un americano glacé, s’il vous plaît. ». | Pour savoir si le café propose cette boisson, tu dirais 아이스 아메리카노 있어요? Ici, 주세요 sert à commander un americano glacé. | La traduction complète apparaît déjà sous le commentaire. La redire ajoute une double ponctuation. | V/F |
| FR-295 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1091 | iced-americano-meaning · Buvez un americano glacé, s’il vous plaît. | Retour incorrect | Tu demanderais à quelqu’un de boire : 아이스 아메리카노 마셔 주세요. Mais le client commande pour lui-même : « Un americano glacé, s’il vous plaît. ». | Pour demander à quelqu’un de boire un americano glacé, on dirait 아이스 아메리카노 마셔 주세요. Ici, le client passe commande. | Le contexte ne précise pas qui boira le café. La réponse complète figure déjà sous le commentaire. | V/F |
| FR-296 | P2 | L16 · Commander une chose | lib/grammar/feedback.ts:1096 | bag-direct · 봉투 필요해요. | Retour incorrect | Tu exprimes « J’ai besoin d’un sac », ce qui peut faire comprendre ton besoin. Pour formuler la demande directe attendue : 봉투 주세요. | Avec 봉투 필요해요, tu dis que tu as besoin d’un sac. Pour en demander un directement, dis 봉투 주세요. | « Besoin » est répété sans préciser la différence entre annoncer son besoin et demander. | F |

<a id="l17"></a>
### L17 · Commander une quantité

Étape `request-quantity` · [Vérifier les textes et branches](#v17)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-297 | P0 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:996 | memoryTip | Astuce | Avec un classificateur natif : 한·두·세·네 + 잔/명/개/장. Sans unité : 하나·둘·셋·넷. Pour une portion : 2인분, prononcé 이 인분. 첫 veut dire « premier ». | Pour compter à voix haute, dis 하나, 둘, 셋, 넷. Devant 잔, 명, 개 ou 장, dis 한, 두, 세, 네. Pour deux portions, dis 이 인분 (2인분). 첫 signifie « premier ». | La fiche associe une portion à 2인분, soit deux portions. « Classificateur natif » peut aussi faire croire à tort que 명 et 장 sont d’origine coréenne. | G |
| FR-298 | P0 | L17 · Commander une quantité | lib/grammar/feedback.ts:1174 | portion-count · 개 | Retour incorrect | 삼겹살 2개 pourrait désigner deux articles ou paquets, non deux portions par personne. Pour deux portions de repas, dis 삼겹살 2인분 주세요. | 삼겹살 2개 peut désigner deux articles ou deux paquets. Pour commander deux portions au total, une par personne, dis 삼겹살 2인분 주세요. | « Deux portions par personne » doublerait la quantité pour deux convives. 2인분 désigne deux portions en tout. | F |
| FR-299 | P1 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:969 | introduction | Introduction | Pour demander une quantité, indique le nom, le nombre et son classificateur : 한 잔 (une tasse), 두 명 (deux personnes), 세 개 (trois objets), 네 장 (quatre billets). Pour les portions de repas, 2인분 se lit 이 인분. | En coréen, pour compter, tu ajoutes généralement un mot après le nombre. C’est le classificateur. Par exemple, 잔 sert à compter les verres ou les tasses de boisson. Pour un café, tu dis 커피 한 잔. | Premier contact de la leçon avec le terme. Les exemples d’origine omettent tous le nom annoncé et répètent la règle détaillée. | G |
| FR-300 | P1 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:970 | mainRule | Règle | Avec 잔, 개, 명 et 장, les nombres natifs 하나·둘·셋·넷 deviennent 한·두·세·네. Sans classificateur, garde la forme autonome (셋 = trois). 첫 signifie « premier », pas « un ». Pour les portions : 2인분 = 이 인분. | Pour compter, tu dis 하나, 둘, 셋, 넷. Devant 잔, 개, 명 ou 장, ces nombres prennent les formes courtes 한, 두, 세, 네. 한 잔, c’est une tasse. 첫 잔, c’est la première tasse. Pour deux portions, tu utilises le nombre sino-coréen 이 dans 2인분 (이 인분). | L’encadré court présente deux séries sans les nommer et étend la forme autonome à tous les emplois sans classificateur, alors que 한 사람 est possible. | G |
| FR-301 | P1 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:973 | steps[0].explanation | Étape · méthode | Boisson servie en tasse ou en verre → 잔 ; personne → 명 ; pomme ou objet → 개 ; billet plat → 장 ; portion de repas → 인분. 개 peut compter un produit, mais 잔/장 sont plus précis ici. | Utilise 잔 pour compter les tasses ou les verres, 명 pour les personnes, 개 pour les pommes, 장 pour les billets et 인분 pour les portions de repas. On entend aussi 개 quand on compte les articles d’une commande. | « Billet plat » paraît artificiel. La nuance concernant 개 a son importance pour les deux questions qui l’offrent comme distracteur. | G |
| FR-302 | P1 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:979 | examples[1].parts[1].french | Décomposition | deux billets | deux (장, classificateur des objets plats) | 표 fournit déjà le sens de « billet ». Rendre 장 comme une unité pour objets plats aide à comprendre aussi son usage avec les feuilles. | G |
| FR-303 | P1 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:984 | examples[2].parts[0].french | Décomposition | samgyeopsal | samgyeopsal (poitrine de porc) | La translittération seule ne donne pas le sens du plat à quelqu’un qui le découvre. | G |
| FR-304 | P1 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:993 | commonMistakes[2].correction | Correction | 한 잔 et 두 명 utilisent les nombres natifs ; pour une portion de repas, 2인분 se lit 이 인분 avec un nombre sino-coréen. | Dans 한 잔 et 두 명, tu emploies des nombres natifs. Pour deux portions de repas, utilise le nombre sino-coréen 이. Le groupe 2인분 se lit 이 인분. | « Pour une portion » devant l’exemple avec 2 crée une ambiguïté sur la quantité. | G |
| FR-305 | P1 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:994 | commonMistakes[3].correction | Correction | 첫 잔 désigne la première tasse d’une série ; 한 잔 demande une tasse. Sans classificateur, garde 셋 (« trois ») ; devant 개, dis 세 개. | 첫 잔 désigne la première tasse, 한 잔 une tasse. En comptant à voix haute, dis 셋 (« trois »). Devant 개, dis 세 개. | 한 잔 seul exprime la quantité, sans porter forcément une demande. | G |
| FR-306 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2060 | one-cup.explanation | Explication juste | 한 잔 exprime la quantité d’une tasse. 첫 잔 serait grammatical pour parler de la première tasse d’une série, nuance exclue ici. | Devant 잔, 하나 devient 한. Avec 한 잔, tu commandes une tasse. Avec 첫 잔, tu désignerais la première tasse d’une série. | La validation expliquait surtout le distracteur 첫 sans donner la règle qui permet de retrouver 한. | X+R |
| FR-307 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2063 | one-cup.prompt | Consigne | Exprime la quantité « une tasse » avec le nombre coréen placé devant le classificateur. | Choisis la forme de « un » qui convient devant 잔 pour commander une tasse. | « Nombre coréen » ne distingue pas les deux systèmes, tous deux coréens. | D+R |
| FR-308 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2104 | standalone-three-context.explanation | Explication juste | Dans une suite de comptage sans nom ni classificateur, 셋 signifie « trois » ; 세 s’emploie devant un compteur, 삼 est sino-coréen et 세 번째 signifie « troisième ». | Pour compter à voix haute, on dit 하나, 둘, 셋. On emploie la forme courte 세 devant un classificateur comme 개. 삼 est le nombre sino-coréen pour « trois ». 세 번째 signifie « troisième ». | « Compteur » et « classificateur » désignent la même fonction ici. L’exemple montre clairement quand changer de forme. | X+R |
| FR-309 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2107 | standalone-three-context.prompt | Consigne | Complète la suite avec le nombre natif autonome. | Complète la suite comme si tu comptais à voix haute. | La double étiquette « natif autonome » demande au débutant de décoder deux termes avant de compter. | D+R |
| FR-310 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2122 | coffee-cup.context | Contexte | Le café est servi dans une tasse et tu veux compter cette tasse, pas une unité de produit générique. | Au café, tu veux préciser que tu commandes une tasse de café. | « Unité de produit générique » est abstrait. La précision sur la tasse suffit à écarter 개 dans cet exercice. | L+R |
| FR-311 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2144 | ticket-count.explanation | Explication juste | 표 두 장 주세요. demande deux billets. 표 두 개 est possible pour deux unités de produit ; mais des billets considérés comme objets plats prennent plus précisément 장. | Pour des billets, 장 est précis, car il sert à compter les objets plats. Tu peux aussi entendre 표 두 개 quand on compte les billets comme de simples articles. | « Unités de produit » et « billets considérés comme objets plats » alourdissent une nuance nécessaire. | X+R |
| FR-312 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2146 | ticket-count.context | Contexte | Tu comptes les billets comme des objets plats, et non comme de simples unités génériques. | Au guichet, tu demandes deux billets en papier. | La situation rend le choix de 장 concret. La consigne adjacente précise déjà le critère de sélection. | L+R |
| FR-313 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2155 | apple-count.explanation | Explication juste | 사과 세 개 주세요. commande trois pommes. 개 compte des fruits comme unités ; 명 compterait des personnes, 잔 des verres et 장 des objets plats. | On compte les pommes avec 개, comme dans 사과 세 개. On réserve ici 명 aux personnes, 잔 aux verres et 장 aux objets plats. | « Compte des fruits comme unités » est opaque. Un exemple isolant le groupe nominal permet de réutiliser la construction. | X+R |
| FR-314 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2166 | portion-count.explanation | Explication juste | 삼겹살 2인분 주세요. demande deux portions de samgyeopsal. 인분 compte les portions par personne : contrairement à 한 잔 ou 두 명, 2인분 se lit avec le nombre sino-coréen 이. | Avec 삼겹살 2인분 주세요, tu commandes deux portions de samgyeopsal en tout. Une portion correspond à la part d’une personne. Dans 2인분, le nombre 2 se lit 이. | « Les portions par personne » entretient l’ambiguïté du retour associé à 개. Préciser le total puis la valeur de l’unité. | X+R |
| FR-315 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2168 | portion-count.context | Contexte | Au restaurant, tu demandes deux portions de samgyeopsal, chacune prévue pour une personne. Le chiffre 2 se lit 이 devant 인분. | Au restaurant, tu demandes deux portions de samgyeopsal, une par personne. | Le contexte donne avant le choix la réponse exacte 인분, seule option citée. Conserver la lecture du nombre dans l’explication après validation. | L+R |
| FR-316 | P1 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2169 | portion-count.prompt | Consigne | Choisis le classificateur des portions de repas, et non un compteur d’articles. | Choisis le classificateur qui sert à compter les portions de repas. | « Compteur d’articles » introduit un synonyme inutile pour le même concept technique. | D+R |
| FR-317 | P1 | L17 · Commander une quantité | data/grammar/vocabularyHints10to19.ts:150 | portion-count · 삼겹살 | Aide lexicale | samgyeopsal | poitrine de porc | Le contexte donne déjà « samgyeopsal ». La glose doit identifier le plat sans répéter la translittération. | A |
| FR-318 | P1 | L17 · Commander une quantité | lib/grammar/feedback.ts:1126 | one-cup · 일 | Retour incorrect | 일 est le nombre sino-coréen « un », utilisé dans d’autres comptages. Pour une tasse de café, emploie le natif 한 잔. | 일 signifie « un » en sino-coréen. Devant 잔, utilise 한, la forme courte du nombre natif 하나. Tu obtiens 한 잔. | « Le natif 한 잔 » confond le nombre avec le groupe qui inclut le classificateur. | F |
| FR-319 | P1 | L17 · Commander une quantité | lib/grammar/feedback.ts:1131 | two-people · 이 | Retour incorrect | 이 est « deux » en sino-coréen. Pour compter deux personnes avec 명 dans cette situation, utilise le natif 두 명. | 이 signifie « deux » en sino-coréen. Pour compter les personnes avec 명, emploie 두, la forme courte de 둘. On dit 두 명. | La forme native est 두. « Le natif 두 명 » semble englober le classificateur. | F |
| FR-320 | P1 | L17 · Commander une quantité | lib/grammar/feedback.ts:1136 | three-apples · 삼 | Retour incorrect | 삼 est « trois » en sino-coréen. Pour commander trois pommes avec 개 au marché, utilise le natif 세 개. | 삼 signifie « trois » en sino-coréen. Pour commander des pommes, emploie 세, la forme courte de 셋 devant 개. On dit 사과 세 개. | « Le natif 세 개 » ne permet pas de distinguer nombre et classificateur. | F |
| FR-321 | P1 | L17 · Commander une quantité | lib/grammar/feedback.ts:1141 | four-tickets · 사 | Retour incorrect | 사 est le « quatre » sino-coréen. Pour compter quatre billets avec 장, emploie le natif 네 장. | 사 signifie « quatre » en sino-coréen. Devant 장, emploie 네, la forme courte de 넷. On dit 표 네 장. | « Le natif 네 장 » désigne à tort l’ensemble du groupe comme un nombre. | F |
| FR-322 | P1 | L17 · Commander une quantité | lib/grammar/feedback.ts:1155 | coffee-cup · 명 | Retour incorrect | 명 compte des personnes. Une tasse de café n’est pas une personne : pour une boisson servie, utilise 잔. | 명 sert à compter les personnes. Pour compter les tasses de café, utilise 잔, comme dans 커피 한 잔. | « Une tasse de café n’est pas une personne » peut être perçu comme moqueur après une erreur. | F |
| FR-323 | P1 | L17 · Commander une quantité | lib/grammar/feedback.ts:1164 | ticket-count · 개 | Retour incorrect | 표 두 개 peut servir à compter deux billets comme unités générales, ce n’est pas forcément incorrect. Pour des billets comptés comme supports plats, la forme précise est 표 두 장. | Tu peux entendre 표 두 개 pour deux billets. Ici, on te demande le classificateur des objets plats. Choisis donc 장, comme dans 표 두 장. | « Unités générales » et « supports plats » dissimulent le critère demandé et le fait que 개 peut convenir ailleurs. | F |
| FR-324 | P1 | L17 · Commander une quantité | lib/grammar/feedback.ts:1169 | apple-count · 명 | Retour incorrect | 명 compte des personnes. Tu achètes trois pommes entières ; le classificateur usuel des fruits comme unités est 개 : 세 개. | 명 sert à compter les personnes. Pour compter les pommes, utilise 개, comme dans 사과 세 개. | « Le classificateur usuel des fruits comme unités » complique un contraste simple. | F |
| FR-325 | P2 | L17 · Commander une quantité | data/grammar/stages.ts:465 | request-quantity.title | Titre | Commander une quantité | Compter et commander | « Commander une quantité » s’emploie peu sans complément. La question du nombre relie les commandes aux exercices de comptage. | H |
| FR-326 | P2 | L17 · Commander une quantité | data/grammar/lessonGuides.ts:971 | formula.explanation | Explication | La quantité se place avant son unité : 커피 한 잔, 표 두 장, 사과 세 개. 2인분 utilise le nombre sino-coréen 이. Pour compter seul « un, deux, trois », on dit 하나, 둘, 셋 sans formes raccourcies. | Place le nombre juste avant le classificateur, comme dans 커피 한 잔, 표 두 장 ou 사과 세 개. Pour deux portions, 2인분 se lit 이 인분. Quand tu comptes à voix haute, tu dis 하나, 둘, 셋. | « Pour compter seul » peut vouloir dire « sans compagnie ». La révision précise la situation visée. | G |
| FR-327 | P2 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2120 | coffee-cup.explanation | Explication juste | 커피 한 잔 주세요. demande une tasse de café. 한 개 peut aussi compter un produit, mais ici tu comptes la boisson servie en tasse : 잔 est le classificateur précis. | Avec 잔, tu précises qu’il s’agit d’une tasse de café. Avec 개, tu compterais simplement le café comme un article de ta commande. | La différence entre 잔 et 개 suffit. La validation répète trois fois le mot « tasse ». | X+R |
| FR-328 | P2 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2131 | people-count-phrase.explanation | Explication juste | 두 명이에요. signifie « Nous sommes deux » dans ce contexte : 명 compte les personnes. 개 compterait des unités, 잔 des tasses et 장 des objets plats. | Au restaurant, 두 명이에요 signifie ici « Nous sommes deux ». 명 sert à compter les personnes. Avec 잔, tu compterais des verres et avec 장, des objets plats. | Le point après la citation coréenne coupe la phrase avant le verbe français. La formulation rattache le classificateur à la situation. | X+R |
| FR-329 | P2 | L17 · Commander une quantité | data/grammar/practiceDrills.ts:2133 | people-count-phrase.context | Contexte | Au restaurant, le serveur demande combien de personnes composent ton groupe. | Au restaurant, le serveur te demande combien vous êtes. | La question réelle du serveur s’exprime plus simplement que « combien de personnes composent ton groupe ». | L+R |
| FR-330 | P2 | L17 · Commander une quantité | data/grammar/vocabularyHints10to19.ts:138 | four-tickets · 표 | Aide lexicale | ticket | billet | Garder le mot « billet » déjà employé dans le contexte, la règle et le retour. | A |
| FR-331 | P2 | L17 · Commander une quantité | data/grammar/vocabularyHints10to19.ts:144 | ticket-count · 표 | Aide lexicale | ticket | billet | Le même nom est présenté comme un billet au guichet dans l’ensemble du guide. | A |

<a id="l18"></a>
### L18 · Comprendre les nombres du quotidien

Étape `sino-number-contexts` · [Vérifier les textes et branches](#v18)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-332 | P0 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1003 | mainRule | Règle | Lis l’unité avant le nombre : 오천 원 = 5 000 wons, 십 분 = dix minutes, 3월 (삼월) = mars, 2호선 (이호선) = ligne 2. Pour 010, prononce chaque chiffre : 공일공 (0-1-0), pas un nombre entier. | Repère d’abord l’unité. À voix haute, dis le nombre puis l’unité. Compare 오천 원 (5 000 wons), 십 분 (dix minutes), 3월 (삼월, mars) et 2호선 (이호선, ligne 2). Au téléphone, lis chaque chiffre de 010 séparément, 공일공. | « Lis l’unité avant le nombre » peut faire inverser l’ordre oral. Il faut distinguer repérage visuel et lecture à voix haute. | G |
| FR-333 | P0 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1007 | formula.explanation | Explication | 원 indique un prix, 분 une durée en minutes, 월 un mois et 호선 une ligne de métro. Pour 2호선, ne confonds pas avec 2번 출구 (sortie 2) ou 2번 버스 (bus n° 2). Pour 010, 공 se prononce « zéro » ; 영 existe aussi. | 원 désigne le won, 분 la minute, 월 le mois du calendrier et 호선 une ligne numérotée. Distingue 2호선 (ligne 2 du métro), 2번 출구 (sortie 2) et 2번 버스 (bus n° 2). Dans 010, le zéro se lit généralement 공. On peut aussi entendre 영. | « 공 se prononce “zéro” » confond la traduction française et la prononciation coréenne. | G |
| FR-334 | P1 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1001 | introduction | Introduction | Les nombres sino-coréens servent à lire les prix, les minutes, les mois, les lignes de métro et les chiffres du téléphone. Pour choisir la bonne lecture, regarde toujours l’unité et le contexte. | Tu connais déjà 하나, 둘, 셋 pour compter. Une autre série, 일, 이, 삼, sert notamment à lire les prix, les minutes, les mois, les lignes de métro et les numéros de téléphone. Ce sont les nombres sino-coréens. | Le guide nomme le système sans en donner le début. L’élève peut le relier à la série de la leçon précédente. | G |
| FR-335 | P1 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1016 | steps[1].title | Étape · titre | Lis la valeur sans la changer | Compare les montants et les durées | « Lis la valeur sans la changer » ne donne aucun geste concret pour différencier les nombres proches. | G |
| FR-336 | P1 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1018 | steps[1].explanation | Étape · méthode | 오백 원 vaut 500 wons, 오천 원 5 000 et 오만 원 50 000. 구 분 vaut neuf minutes, 십 분 dix minutes et 십일 분 onze minutes. | Dans 오백 원 (500 wons), 오천 원 (5 000 wons) et 오만 원 (50 000 wons), 오 vaut cinq. C’est 백 (cent), 천 (mille) ou 만 (dix mille) qui change. Pour les minutes, compare 구 분 (9), 십 분 (10) et 십일 분 (11). | Les montants sont donnés sans isoler le caractère qui change leur valeur. L’apprenant doit pouvoir distinguer les trois réponses de l’exercice. | G |
| FR-337 | P1 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1058 | commonMistakes[0].correction | Correction | Utilise 오천 원 pour 5 000 wons et 십 분 pour dix minutes. 열 분 peut compter dix personnes honorifiquement, mais ce n’est pas la lecture attendue pour dix minutes. | Dis 오천 원 pour 5 000 wons et 십 분 pour dix minutes. Avec 열 분, tu peux désigner dix personnes avec respect. Dans ce cas, 분 sert à compter les personnes. | « Compter dix personnes honorifiquement » ne se dit guère en français. La différence de sens de 분 reste explicite. | G |
| FR-338 | P1 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1061 | commonMistakes[1].mistake | Erreur fréquente | Confondre des nombres égaux associés à des unités différentes. | Lire le chiffre sans vérifier ce que l’on compte. | « Des nombres égaux associés à des unités différentes » est abstrait pour distinguer une date, une durée et un numéro de ligne. | G |
| FR-339 | P1 | L18 · Comprendre les nombres du quotidien | data/grammar/practiceDrills.ts:2219 | month-march.context | Contexte | Tu consultes un calendrier coréen. Tu cherches le mois de mars, ni une durée de trois mois ni une date du mois. | Sur un calendrier coréen, tu cherches le mois de mars. Il s’agit du mois lui-même, sans préciser de jour ni de durée. | La coordination « tu cherches…, ni… ni… » manque de négation et « une date du mois » est imprécis. | L+R |
| FR-340 | P1 | L18 · Comprendre les nombres du quotidien | lib/grammar/feedback.ts:1211 | duration-ten-minutes · 열 | Retour incorrect | 열 est « dix » en nombres natifs ; 열 분 peut aussi compter dix personnes avec 분 honorifique. Ici, 분 signifie « minutes » : le nombre sino-coréen attendu est 십, soit 십 분. | 열 signifie « dix » dans la série des nombres natifs. 열 분 peut désigner dix personnes avec respect. Pour parler de minutes, utilise le nombre sino-coréen 십. On dit 십 분. | « Avec 분 honorifique » suppose la notion déjà acquise. La formulation montre pourquoi les deux groupes sont possibles. | F |
| FR-341 | P1 | L18 · Comprendre les nombres du quotidien | lib/grammar/feedback.ts:1213 | duration-ten-minutes · 십일 | Retour incorrect | 십일 est un nombre sino-coréen correct, mais il vaut onze. 십일 분 ferait partir dans onze minutes ; l’annonce indique 십 분, dix minutes. | 십일 분 signifie « onze minutes ». Dans l’annonce, le départ est prévu dans dix minutes. Choisis 십 pour former 십 분. | « Ferait partir » laisse le voyageur ou le véhicule implicite et attribue le départ au nombre lui-même. | F |
| FR-342 | P1 | L18 · Comprendre les nombres du quotidien | lib/grammar/feedback.ts:1218 | line-two-route · 2번 버스 | Retour incorrect | 2번 버스 est un bus portant le numéro 2. Le plan recherché est celui de la ligne 2 du métro : 2호선. | 2번 버스 désigne le bus numéro 2. Sur le plan du métro, cherche la ligne 2, indiquée par 2호선. | L’élève a déjà le plan sous les yeux et cherche la ligne. Le retour inverse ces deux éléments. | F |
| FR-343 | P1 | L18 · Comprendre les nombres du quotidien | lib/grammar/feedback.ts:1226 | phone-prefix-010 · 공이공 | Retour incorrect | 공이공 lit les chiffres zéro-deux-zéro (020), pas zéro-un-zéro. Le préfixe affiché est 010 : 공일공. | Avec 공이공, tu lis 020. 이 correspond à 2. Pour lire le 1 au milieu de 010, utilise 일. Tu obtiens 공일공. | La formulation fait de 공이공 le sujet de « lit » et ne localise pas la confusion entre 이 et 일. | F |
| FR-344 | P1 | L18 · Comprendre les nombres du quotidien | lib/grammar/feedback.ts:1227 | phone-prefix-010 · 공십공 | Retour incorrect | Tu regroupes le chiffre du milieu en 십 (« dix »). Or un numéro de téléphone se lit chiffre par chiffre : 0-1-0 donne 공일공. | 십 signifie « dix ». Au milieu de 010, tu dois lire le chiffre 1, qui se dit 일. Le numéro commence donc par 공일공. | On ne peut pas « regrouper » un chiffre isolé. Le contraste entre 십 et 일 explique le choix attendu. | F |
| FR-345 | P2 | L18 · Comprendre les nombres du quotidien | data/grammar/stages.ts:490 | sino-number-contexts.communicativeGoal | Objectif | Lire un prix, une durée, une date ou un numéro | Lire un prix, une durée, un mois ou un numéro | L’exercice sur mars demande de reconnaître le mois. L’élève n’apprend pas encore à lire une date complète. | H |
| FR-346 | P2 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1066 | commonMistakes[2].mistake | Erreur fréquente | Regrouper les chiffres d’un téléphone comme un nombre entier. | Lire un numéro de téléphone comme un seul nombre. | « Les chiffres d’un téléphone » peut évoquer les touches de l’appareil. | G |
| FR-347 | P2 | L18 · Comprendre les nombres du quotidien | data/grammar/lessonGuides.ts:1068 | commonMistakes[2].correction | Correction | Lis les chiffres d’un téléphone dans l’ordre : 010 devient 공일공. Le zéro se dit couramment 공 dans ce contexte ; 영 est également possible, mais le QCM demande explicitement la lecture avec 공. | Dans un numéro de téléphone, lis chaque chiffre séparément. Pour 010, dis 공일공. Le zéro peut aussi se lire 영, mais dans cet exercice, utilise 공. | Le numéro est visé, pas l’appareil. La mention du QCM et de son libellé alourdit le rappel. | G |
| FR-348 | P2 | L18 · Comprendre les nombres du quotidien | data/grammar/practiceDrills.ts:2193 | duration-ten-minutes.explanation | Explication juste | 십 분 후에 출발해요. signifie « On part dans dix minutes ». 분, l’unité des minutes, prend les nombres sino-coréens : 십 = 10, 구 = 9 et 십일 = 11. | Dans 십 분 후에 출발해요 (« On part dans dix minutes »), 분 indique des minutes. Utilise les nombres sino-coréens, comme dans 구 분 (9 minutes), 십 분 (10 minutes) et 십일 분 (11 minutes). | Le point après le coréen interrompt la phrase française. Associer chaque nombre à son unité facilite la comparaison. | X+R |

<a id="l19"></a>
### L19 · Commander plusieurs éléments

Étape `coordinate-items` · [Vérifier les textes et branches](#v19)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-349 | P1 | L19 · Commander plusieurs éléments | data/grammar/stages.ts:512 | coordinate-items.communicativeGoal | Objectif | Relier des objets dans une même commande | Commander plusieurs produits et dire avec qui tu vas quelque part | Deux des cinq exercices demandent de dire qui accompagne la personne. Le sens « avec » manque dans l’objectif. | H |
| FR-350 | P1 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1083 | formula.explanation | Explication | 커피하고 케이크 주세요 et 밥이랑 국 주세요 demandent deux produits. 친구랑 가요 signifie « j’y vais avec un ami » : l’ami accompagne, il n’est pas nécessairement le sujet. 친구가 가요 signifie « l’ami y va ». | Avec 커피하고 케이크 주세요 et 밥이랑 국 주세요, tu commandes les deux produits. Dans 친구랑 가요 (« J’y vais avec un ami »), 친구랑 précise qui t’accompagne. Dans 친구가 가요 (« L’ami y va »), 친구가 est le sujet. | Dans la lecture proposée, 친구랑 exprime l’accompagnement. « Pas nécessairement le sujet » laisse penser que 랑 pourrait y marquer le sujet. | G |
| FR-351 | P1 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1099 | steps[2].explanation | Étape · méthode | 커피하고 케이크 주세요 veut les deux ; 커피나 케이크 주세요 laisse un choix ; 커피만 주세요 ne demande que le café. 친구가 가요 dit que l’ami est sujet ; 친구만 가요 que seul l’ami y va. | Avec 커피하고 케이크 주세요, tu commandes les deux. Avec 커피나 케이크 주세요, tu laisses le choix. Avec 커피만 주세요, tu demandes seulement le café. De même, distingue 친구가 가요 (« L’ami y va ») et 친구만 가요 (« Seul l’ami y va »). | « La phrase veut les deux » personnifie l’énoncé. Le passage au sujet et à la restriction est elliptique. | G |
| FR-352 | P1 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1132 | commonMistakes[0].mistake | Erreur fréquente | Croire que 하고 et (이)랑 expriment deux sens incompatibles. | Croire que 하고 signifie toujours « et » et (이)랑 toujours « avec ». | L’erreur concrète éclaire mieux les exemples que la notion de « sens incompatibles ». | G |
| FR-353 | P1 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1142 | commonMistakes[2].mistake | Erreur fréquente | Confondre addition, alternative et restriction. | Confondre « et », « ou » et « seulement » dans une commande. | Les trois noms abstraits masquent la différence pratique de sens pour un débutant. | G |
| FR-354 | P1 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1144 | commonMistakes[2].correction | Correction | 커피하고 케이크 주세요. commande les deux. 커피나 케이크 주세요. présente une alternative ; 커피만 주세요. signifie « seulement du café ». | Avec 커피하고 케이크 주세요, tu commandes un café et un gâteau. Avec 커피나 케이크 주세요, tu demandes l’un ou l’autre. Avec 커피만 주세요, tu demandes seulement un café. | Les points coupent les phrases françaises et « présente une alternative » n’explicite pas le choix pour le serveur. | G |
| FR-355 | P1 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1147 | commonMistakes[3].mistake | Erreur fréquente | Confondre l’accompagnement, le sujet et la restriction. | Confondre « avec un ami », « un ami » et « un ami seulement ». | Les trois notions techniques sont plus faciles à distinguer à partir des mots du dialogue. | G |
| FR-356 | P1 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:2022 | friend-with-context.explanation | Explication juste | 친구랑 가요. signifie « J’y vais avec un ami ». 친구 finit par une voyelle : on utilise 랑. 친구가 가요. dirait que l’ami y va lui-même. | Dans 친구랑 가요 (« J’y vais avec un ami »), 랑 signifie « avec ». On choisit 랑 après la voyelle finale de 친구. Avec 친구가 가요, c’est l’ami qui est le sujet. | « Lui-même » ajoute une insistance absente de 친구가 가요. Le contraste utile porte sur le rôle de 친구. | X+R |
| FR-357 | P1 | L19 · Commander plusieurs éléments | lib/grammar/feedback.ts:1268 | friend-with-context · 만 | Retour incorrect | 친구만 가요. signifie « Seul l’ami y va », avec une restriction sur qui part. Ici, l’ami t’accompagne : 친구랑 가요. | 친구만 가요 signifie « Seul l’ami y va ». Ici, vous y allez ensemble. Pour dire « avec un ami », utilise 친구랑 dans 친구랑 가요. | « Avec une restriction sur qui part » est artificiel et répète la traduction. | F |
| FR-358 | P1 | L19 · Commander plusieurs éléments | lib/grammar/feedback.ts:1273 | student-with-context · 만 | Retour incorrect | 학생만 가요. signifie « Seul l’étudiant y va », et non que tu es accompagné de lui. Pour exprimer l’accompagnement, dis 학생이랑 가요. | 학생만 가요 signifie « Seul l’étudiant y va ». Ici, l’étudiant t’accompagne. Ajoute 이랑 après 학생 pour dire 학생이랑 가요. | « Accompagné de lui » est peu idiomatique. Mettre 이랑 en évidence aide à réparer l’erreur. | F |
| FR-359 | P2 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1094 | steps[1].explanation | Étape · méthode | 하고 reste identique après les noms. Pour (이)랑, regarde la dernière syllabe du nom : 친구랑 (voyelle), 학생이랑 ou 밥이랑 (consonne finale). 친구이랑 et 학생랑 ne sont pas les formes attendues. | 하고 ne change pas. Pour (이)랑, regarde comment le nom se termine. Après une voyelle, ajoute 랑, comme dans 친구랑. Après une consonne, ajoute 이랑, comme dans 학생이랑 ou 밥이랑. | La dernière phrase juxtapose deux formes incorrectes sans expliquer davantage. La forme correcte associée à chaque finale suffit ici. | G |
| FR-360 | P2 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1134 | commonMistakes[0].correction | Correction | 커피하고 케이크 주세요. et 커피랑 케이크 주세요. sont deux façons naturelles de commander les deux produits. 친구랑 가요. et 친구하고 가요. peuvent tous deux exprimer « avec un ami ». | Pour commander les deux produits, tu peux dire 커피하고 케이크 주세요 ou 커피랑 케이크 주세요. Pour dire « J’y vais avec un ami », tu peux dire 친구랑 가요 ou 친구하고 가요. | Les points coupent les deux coordinations en français. Préserver les quatre exemples permet de comparer directement les particules. | G |
| FR-361 | P2 | L19 · Commander plusieurs éléments | data/grammar/lessonGuides.ts:1149 | commonMistakes[3].correction | Correction | 친구랑 가요. signifie « J’y vais avec un ami » dans le contexte. 친구가 가요. dit que l’ami y va ; 친구만 가요. dit que seul l’ami y va. | 친구랑 가요 signifie ici « J’y vais avec un ami ». 친구가 가요 signifie « L’ami y va » et 친구만 가요, « Seul l’ami y va ». | Les points entre les groupes coréens et les verbes français interrompent la comparaison. | G |
| FR-362 | P2 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:1996 | coffee-and-cake-direct.explanation | Explication juste | 커피하고 케이크 주세요. commande les deux produits : 하고 signifie « et ». 커피나 케이크 propose une alternative, tandis que 만 limite la commande à un seul produit. | Dans 커피하고 케이크 주세요, 하고 relie les deux produits commandés. Avec 커피나 케이크, tu laisserais le choix. Avec 커피만, tu demanderais seulement un café. | Le point qui précède le verbe français coupe l’explication en deux. Intégrer le coréen dans la phrase et expliciter le sens du choix. | X+R |
| FR-363 | P2 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:1998 | coffee-and-cake-direct.context | Contexte | Au café, tu commandes deux produits à la fois : un café et un gâteau, sans demander au serveur de choisir. | Au café, tu commandes à la fois une boisson et un dessert. | La consigne et la phrase à exprimer précisent déjà les deux produits. Le refus de laisser choisir le serveur ajoute une intention superflue. | L+R |
| FR-364 | P2 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:2009 | bread-milk-order.explanation | Explication juste | 빵하고 우유 주세요. demande du pain et du lait ensemble. Après 빵, 하고 relie les deux noms ; 이나 voudrait dire « ou », et 만 « seulement ». | Dans 빵하고 우유 주세요, 하고 relie le pain et le lait. Tu veux les deux. Avec 이나, tu proposerais un choix et avec 만, tu limiterais la commande. | Le point qui précède le verbe français coupe l’explication en deux. Intégrer le coréen dans la phrase et expliciter le sens du choix. | X+R |
| FR-365 | P2 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:2011 | bread-milk-order.context | Contexte | À la caisse, tu veux repartir avec les deux produits, du pain et du lait, pas choisir entre eux. | À la caisse, tu demandes du pain et du lait. | La consigne demande déjà les deux produits. « Pas choisir entre eux » est un ajout peu naturel en français. | L+R |
| FR-366 | P2 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:2033 | student-with-context.explanation | Explication juste | 학생이랑 가요. signifie « J’y vais avec un étudiant ». 학생 finit par le 받침 ㅇ : on ajoute 이랑. 학생이 가요. voudrait dire « L’étudiant y va ». | 학생이랑 가요 signifie ici « J’y vais avec un étudiant ». Après la consonne finale ㅇ de 학생, ajoute 이랑. Avec 학생이 가요, tu dirais « L’étudiant y va ». | Le point qui précède le verbe français coupe l’explication en deux. Intégrer le coréen dans la phrase et expliciter le sens du choix. | X+R |
| FR-367 | P2 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:2035 | student-with-context.context | Contexte | Tu te rends à une activité avec un étudiant. Tu y vas toi-même, accompagné de cette personne. | Tu expliques qu’un étudiant t’accompagne à une activité. | La deuxième phrase répète exactement la première en substituant « cette personne » à « un étudiant ». | L+R |
| FR-368 | P2 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:2044 | rice-soup-order.explanation | Explication juste | 밥이랑 국 주세요. commande du riz et de la soupe ensemble. 밥 finit par une consonne, donc 이랑 relie les deux produits ; 이나 marquerait « ou » et 만 « seulement ». | Dans 밥이랑 국 주세요, tu demandes à la fois du riz et de la soupe. 밥 se termine par une consonne, donc tu ajoutes 이랑. Avec 이나, tu proposerais un choix. | Le point qui précède le verbe français coupe l’explication en deux. Intégrer le coréen dans la phrase et expliciter le sens du choix. | X+R |
| FR-369 | P2 | L19 · Commander plusieurs éléments | data/grammar/practiceDrills.ts:2046 | rice-soup-order.context | Contexte | Au restaurant, tu commandes les deux accompagnements : du riz et de la soupe, sans choisir l’un à la place de l’autre. | Au restaurant, tu commandes du riz et de la soupe. | La consigne précise déjà qu’il faut demander les deux. Le rappel négatif fait double emploi. | L+R |
| FR-370 | P2 | L19 · Commander plusieurs éléments | lib/grammar/feedback.ts:1257 | coffee-and-cake-direct · 커피만 주세요. | Retour incorrect | 만 limite la commande au café : le gâteau disparaît. Tu veux recevoir les deux produits, donc 커피하고 케이크 주세요. | Avec 커피만, tu commandes seulement un café. Pour ajouter le gâteau, relie les deux noms avec 하고. Dis 커피하고 케이크 주세요. | « Le gâteau disparaît » laisse entendre qu’il était déjà commandé. Nommer 하고 montre comment ajouter le second produit. | F |
| FR-371 | P2 | L19 · Commander plusieurs éléments | lib/grammar/feedback.ts:1258 | coffee-and-cake-direct · 케이크만 주세요. | Retour incorrect | 만 limite la commande au gâteau : le café disparaît. Pour obtenir le café et le gâteau ensemble, dis 커피하고 케이크 주세요. | Avec 케이크만, tu commandes seulement un gâteau. Pour commander aussi le café, relie les deux noms avec 하고. Dis 커피하고 케이크 주세요. | « Le café disparaît » remplace l’explication de la particule qui permet d’associer les deux produits. | F |
| FR-372 | P2 | L19 · Commander plusieurs éléments | lib/grammar/feedback.ts:1267 | friend-with-context · 가 | Retour incorrect | 친구가 가요. signifie « L’ami y va » : 가 désigne le sujet de l’action. Mais tu y vas toi-même avec cet ami, donc 친구랑 가요. | 친구가 가요 signifie « L’ami y va ». Avec 가, c’est ton ami qui fait l’action. Pour dire que tu y vas avec lui, dis 친구랑 가요. | Le point après le groupe coréen sépare le sujet du verbe français. Garder la phrase complète dans le choix affiché et intégrer le groupe sans point dans l’explication. | F |
| FR-373 | P2 | L19 · Commander plusieurs éléments | lib/grammar/feedback.ts:1272 | student-with-context · 이 | Retour incorrect | 학생이 가요. est une phrase correcte signifiant « L’étudiant y va » ; 이 marque le sujet. Mais tu y vas avec lui : 학생이랑 가요. | 학생이 가요 signifie « L’étudiant y va ». 이 marque le sujet. Pour dire que l’étudiant t’accompagne, choisis 이랑 dans 학생이랑 가요. | Le point après le groupe coréen sépare le sujet du verbe français. Garder la phrase complète dans le choix affiché et intégrer le groupe sans point dans l’explication. | F |

<a id="l20"></a>
### L20 · Choisir une alternative

Étape `choose-alternative` · [Vérifier les textes et branches](#v20)

| ID | Priorité | Leçon | Fichier et ligne | Cible | Catégorie | Texte actuel | Proposition | Justification | JA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FR-374 | P1 | L20 · Choisir une alternative | data/grammar/stages.ts:530 | choose-alternative.title | Titre | Choisir une alternative | Proposer un choix | L’objectif annoncé et les exercices demandent de présenter plusieurs possibilités. « Choisir une alternative » suggère que l’élève doit trancher. | H |
| FR-375 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1158 | introduction | Introduction | Pour laisser le choix entre deux possibilités, utilise « ou » : 커피나 차 (café ou thé), 빵이나 케이크 (pain ou gâteau). Entre deux questions complètes, 아니면 signifie « ou alors ». | Pour dire « ou » entre deux noms, utilise (이)나, comme dans 커피나 차 (café ou thé) ou 빵이나 케이크 (pain ou gâteau). Entre deux questions complètes, 아니면 signifie « ou alors ». | « Utilise “ou” » donne le mot français sans identifier la forme coréenne commune aux exemples. | G |
| FR-376 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1160 | mainRule | Règle | Après une voyelle, ajoute 나 : 커피나 차, 버스나 지하철. Après un 받침, ajoute 이나 : 빵이나 케이크, 물이나 차. Entre deux questions complètes, choisis 아니면 ; 그리고 signifie plutôt « et puis ». 하고 = « et », 만 = « seulement ». | Regarde la fin du premier nom. Après une voyelle, ajoute 나, comme dans 커피나 차 ou 버스나 지하철. Après une consonne finale (받침), ajoute 이나, comme dans 빵이나 케이크 ou 물이나 차. Entre deux questions, utilise 아니면 (« ou alors »). 그리고 ajoute une idée, 하고 signifie ici « et » et 만 « seulement ». | Le choix dépend du premier nom. Rappeler le sens de 받침 permet de retrouver la règle sans ouvrir les détails. | G |
| FR-377 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1164 | formula.explanation | Explication | 커피나 차 laisse le choix entre deux boissons ; 빵이나 케이크 entre deux aliments ; 버스나 지하철로 가요 entre deux moyens. 지금 가요? 아니면 집에 있어요? oppose deux questions complètes. 아니면 peut aussi relier deux noms à l’oral. | Tu peux proposer deux boissons (커피나 차), deux aliments (빵이나 케이크) ou deux moyens de transport (버스나 지하철로 가요). Dans 지금 가요? 아니면 집에 있어요?, 아니면 introduit la seconde possibilité. À l’oral, il peut aussi relier deux noms. | L’enchaînement « entre deux moyens » ne dit pas de quels moyens il s’agit. « Oppose deux questions » confond questions et options proposées. | G |
| FR-378 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1170 | steps[0].explanation | Étape · méthode | Une alternative propose au moins deux options : 물이나 차를 마셔요. 하고 relie les deux (« et »), 만 restreint à une seule (« seulement »). Ne remplace pas automatiquement « ou » par ces connecteurs. | Avec 물이나 차를 마셔요, tu dis que tu bois de l’eau ou du thé. Avec 하고, tu dirais que tu bois les deux. Avec 물만, tu ne bois que de l’eau. | 만 limite ce qui est indiqué sans imposer en soi une seule option. Le cas concret évite une généralisation. | G |
| FR-379 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1173 | steps[1].title | Étape · titre | Pour deux noms, regarde leur finale | Regarde la fin du premier nom | Le titre demande de regarder la finale des deux noms. Seule celle du nom portant la particule détermine 나 ou 이나. | G |
| FR-380 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1180 | steps[2].explanation | Étape · méthode | 지금 가요? 아니면 집에 있어요? propose « tu pars ou tu restes ? ». Ici, 아니면 relie deux questions, tandis que (이)나 et 하고 s’attachent à un nom. 그리고 ajoute plutôt une information qu’une alternative. | 지금 가요? 아니면 집에 있어요? signifie « Tu pars maintenant ? Ou tu restes chez toi ? » Ici, 아니면 introduit la deuxième possibilité. (이)나 et 하고 s’attachent à un nom. 그리고 ajoute une information. | Le résumé omet 지금 et 집에 alors que la même phrase est décomposée ensuite. Reprendre la traduction complète facilite ce rapprochement. | G |
| FR-381 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1188 | examples[0].parts[0].role | Rôle | deux noms alternatifs | deux noms reliés par 나 (« ou ») | « Noms alternatifs » peut vouloir dire deux appellations d’une même chose. Il s’agit du lien entre deux boissons. | G |
| FR-382 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1197 | examples[1].parts[1].role | Rôle | second aliment | second aliment + 를 (objet du verbe) | La décomposition laisse 를 sans explication. La particule en fin de groupe rattache le choix des aliments au verbe 먹어요. | G |
| FR-383 | P1 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1234 | memoryTip | Astuce | Deux noms : voyelle → 나, 받침 → 이나. Deux questions complètes : 아니면 (« ou alors »). 하고 relie (« et »), 만 restreint (« seulement »), 그리고 ajoute (« et puis »). | À la fin du premier nom, ajoute 나 après une voyelle et 이나 après une consonne finale (받침). Entre deux questions, utilise 아니면 (« ou alors »). Retiens aussi 하고 (« et »), 만 (« seulement ») et 그리고 (« et puis »). | La formule « deux noms » omet de préciser sur quel nom examiner la dernière syllabe. | G |
| FR-384 | P1 | L20 · Choisir une alternative | data/grammar/practiceDrills.ts:1943 | bread-or-cake-batchim.explanation | Explication juste | 빵이나 케이크를 먹어요. exprime le choix entre deux aliments. 빵 se termine par une consonne finale (ㅇ) : le connecteur prend la forme 이나 ; 하고 ajouterait les deux et 만 limiterait au pain. | Dans 빵이나 케이크를 먹어요, tu choisis entre le pain et le gâteau. 빵 se termine par la consonne ㅇ, donc on ajoute 이나. Avec 하고, tu mangerais les deux. Avec 빵만, tu mangerais seulement du pain. | « Ajouterait les deux » ne précise pas ce que la personne mangerait. La forme de la particule et le sens des distracteurs sont distingués. | X+R |
| FR-385 | P1 | L20 · Choisir une alternative | data/grammar/practiceDrills.ts:1953 | bus-or-subway-choice.stimulus | Énoncé | Je vais en bus ou en métro. | J’y vais en bus ou en métro. | Sans destination, « je vais en bus » reste en suspens. « J’y vais » reprend aussi la traduction de la même phrase dans editorial.ts, ligne 283. | L+R |
| FR-386 | P1 | L20 · Choisir une alternative | data/grammar/practiceDrills.ts:1972 | water-or-tea-choice.prompt | Consigne | Choisis la phrase qui exprime les deux possibilités. | Choisis la phrase où tu dis que tu bois l’une ou l’autre des deux boissons. | « Les deux possibilités » peut orienter vers 하고, distracteur qui mentionne lui aussi les deux boissons. | D+R |
| FR-387 | P1 | L20 · Choisir une alternative | data/grammar/practiceDrills.ts:1985 | two-complete-questions.prompt | Consigne | Relie les deux questions pour proposer une alternative, et non une addition. | Relie les questions pour proposer un choix. | Le mot « addition » évoque le calcul et ajoute un détour théorique inutile pour choisir 아니면. | D+R |
| FR-388 | P1 | L20 · Choisir une alternative | lib/grammar/feedback.ts:1306 | coffee-or-tea-vowel · 커피만 있어요? | Retour incorrect | 만 signifie « seulement ». Cette question porte sur la disponibilité du café seul et écarte le thé. Pour proposer les deux possibilités, dis 커피나 차 있어요? | 커피만 있어요? signifie « Vous n’avez que du café ? ». Avec 만, tu demandes si le café est la seule boisson disponible. Pour demander s’il y a du café ou du thé, dis 커피나 차 있어요? | La question porte sur l’exclusivité. « Écarte le thé » peut laisser croire qu’on refuse la boisson au lieu de demander si d’autres sont disponibles. | F |
| FR-389 | P1 | L20 · Choisir une alternative | lib/grammar/feedback.ts:1315 | bus-or-subway-choice · 지하철로만 가요. | Retour incorrect | Cette phrase exclut le bus et impose seulement le métro. Pour conserver les deux moyens de transport comme options, dis 버스나 지하철로 가요. | Dans 지하철로만 가요, 만 signifie que tu y vas uniquement en métro. Pour garder aussi la possibilité du bus, dis 버스나 지하철로 가요. | « Impose seulement le métro » suggère une obligation. La phrase décrit le moyen de transport employé. | F |
| FR-390 | P1 | L20 · Choisir une alternative | lib/grammar/feedback.ts:1325 | two-complete-questions · 하고 | Retour incorrect | 하고 relie des noms correctement pour signifier « et » ou « avec ». Il ne construit pas l’alternative « ou » entre ces deux questions complètes : ici, utilise 아니면. | Entre deux noms, 하고 peut signifier « et », comme dans 커피하고 차. Pour proposer un choix entre deux questions complètes, utilise 아니면. | « Relie des noms correctement » et « construit l’alternative » alourdissent le contraste entre noms et questions. | F |
| FR-391 | P2 | L20 · Choisir une alternative | data/grammar/lessonGuides.ts:1175 | steps[1].explanation | Étape · méthode | 커피 et 버스 finissent par une voyelle : 커피나, 버스나. 빵 et 물 finissent par une consonne finale : 빵이나, 물이나. 커피이나 et 빵나 ne conviennent pas à ces noms. | 커피 et 버스 se terminent par une voyelle. On dit donc 커피나 et 버스나. 빵 et 물 se terminent par une consonne. On dit donc 빵이나 et 물이나. | « Finissent par une consonne finale » est redondant. Les formes incorrectes sont déjà comparées aux formes justes dans les erreurs fréquentes. | G |
| FR-392 | P2 | L20 · Choisir une alternative | data/grammar/practiceDrills.ts:1956 | bus-or-subway-choice.explanation | Explication juste | 버스나 지하철로 가요. présente deux moyens possibles pour le trajet. 버스 finit par une voyelle, donc 나 indique « ou ». 만 limite à un seul moyen ; 하고 réunit les deux moyens. | Dans 버스나 지하철로 가요, tu peux prendre le bus ou le métro. 버스 finit par une voyelle, donc tu ajoutes 나. Avec 하고, tu associerais les deux moyens de transport. | Le point qui précède le verbe français coupe l’explication en deux. Intégrer le coréen dans la phrase et expliciter le sens du choix. | X+R |
| FR-393 | P2 | L20 · Choisir une alternative | data/grammar/practiceDrills.ts:1969 | water-or-tea-choice.explanation | Explication juste | 물이나 차를 마셔요. présente une alternative entre deux boissons. 물 finit par le 받침 ㄹ, donc 이나 exprime « ou » ; 하고 signifierait « et » et 만 « seulement ». | Dans 물이나 차를 마셔요, tu bois de l’eau ou du thé. Après la consonne finale ㄹ de 물, ajoute 이나. Avec 하고, tu dirais que tu bois les deux. | Le point qui précède le verbe français coupe l’explication en deux. Intégrer le coréen dans la phrase et expliciter le sens du choix. | X+R |
| FR-394 | P2 | L20 · Choisir une alternative | data/grammar/practiceDrills.ts:1984 | two-complete-questions.context | Contexte | Tu demandes à quelqu’un s’il part maintenant ou s’il reste à la maison. Ce sont deux questions complètes, et tu veux qu’il choisisse l’une des deux possibilités. | Tu demandes à quelqu’un s’il part maintenant ou s’il reste à la maison. | La suite rappelle que les deux questions sont complètes et répète l’objectif de la consigne. | L+R |

<a id="controle"></a>
## 7. Contrôle des sources et limites

### Vérifications effectuées

Le parcours a été reconstitué depuis le code de la révision indiquée. Les données et les fonctions de génération ont été chargées sous Node en lecture seule. Les fonctions de validation positive et de découpage des gloses ont été extraites en mémoire des composants TSX. Les libellés et les conditions du rendu ont été lus dans les composants. Les contrôles portent sur le texte dans l’ordre où il est présenté.

| Fichiers ou composants examinés | Usage et décision de périmètre |
| --- | --- |
| data/grammar/{types,stages,index,concepts,editorial,contentLinks,lessonContent}.ts | Ordre, titres, objectifs, notations, prérequis, exemples canoniques, construction des concepts et recours. « Pont après le Hangul » vient de contentLinks.ts:58. Seul son emploi dans la recommandation est compté. |
| data/grammar/lessonGuides.ts et components/grammar/{GrammarLessonGuide,GrammarLessonGuideModal}.tsx | Vingt guides présents. Aperçu, premier exemple, détail déplié, étapes, décomposition, erreurs, astuce, actions et accessibilité. Le titre compact et la répétition du premier exemple ne sont pas recomptés. |
| components/grammar/grammarRegisterNotes.ts, GrammarLessonGuide.styles.ts, grammar-modal-layout.ts, grammarVisualTheme.ts, useGrammarModalLayout.ts | Aucune note de registre autonome active sur ce périmètre. Disposition, thème et styles ne fournissent pas de texte français supplémentaire. |
| data/grammar/practiceDrills.ts, vocabularyHints1to9.ts, vocabularyHints10to19.ts et components/grammar/QuestionDisplay.tsx:24–54,114–139 | Choix, contextes, étiquettes, stimuli, traduction sous les mots. La table 10–19 importe aussi une table ultérieure. Contrôle de la provenance des gloses sélectionnées sans analyser les leçons ultérieures. |
| lib/grammar/exercises.ts:37–63,105–218,410–450 et lib/choiceOrder.ts | Rotation complète des banques par notion, entrelacement, sélection des cinq questions, ordre des choix, validation stricte et format des blocs. Les générateurs génériques de traduction et de scène sont inactifs dans les 20 leçons. |
| lib/grammar/feedback.ts:77–1343,2146 et suivantes, app/(tabs)/grammar/[stageId].tsx:82–362,1069–1403,1425–1572 | Réussites, erreurs, boutons, score, bilan et reprise de chaque erreur. Les retours des 114 questions à choix atteignent leur table spécifique. Aucun repli générique dans les 342 réponses fausses de ces questions. |
| lib/grammar/{access,learning,prerequisites,progress}.ts et app/(tabs)/grammar/{index,[stageId],_layout}.tsx | Cartes des étapes, parcours recommandé, raccourci, accès, séance, répétition et résultats. Prérequis recommandés, aucune obligation bloquante pour ces 20 étapes. Accès Premium pour les leçons 16 à 20. |
| data/localized/grammarRegistry.ts, grammarGuidesJapanese.ts, grammarDrillsJapanese.ts, grammarFeedbackDisplay.ts, grammarFeedbackJapanese.ts, grammarVocabularyJapanese.ts, grammarReviewJapanese.ts | Construction des ressources, vérification des 462 clés ou réponses calculées de feedback et du réemploi des exercices du périmètre. Les 462 branches disposent d’un retour japonais avant recours au message générique. |
| lib/i18n/{grammarText,contentLocalizationScope,ContentLocalizationProvider,VocabularyTextContext}, components/app-text.tsx, components/ui/entitlement-badge.tsx, locales/fr/{grammar,common}.json | Résolution par écran, composants de texte, guillemets et patrons, badges. Les sources communes sont examinées uniquement pour les textes utilisés ici. |

### Exhaustivité des branches

- **115 exercices distincts** sur les 23 notions productives de ces leçons. Le nombre de tentatives simulées couvre une rotation entière de chaque banque. Les leçons 7, 15 et 17 entrelacent deux banques de cinq. Chaque tentative propose cinq exercices. Les trois distracteurs de chaque question à choix sont présents quel que soit leur ordre.
- **114 × 4 choix et 6 permutations** de `coffee-order`. Les brouillons incomplets ne sont pas validables. Les cinq permutations erronées se répartissent en deux verbes en tête, deux en position médiane et un ordre thème/objet inversé avec le verbe final. Les points des jetons sont masqués pendant la construction et rétablis dans la citation.
- **115 réussites et 347 erreurs.** Il y a 75 validations en deux textes pour les leçons 1 à 14, puis 40 validations composées de « Oui. » et de l’explication pour les leçons 15 à 20. Une erreur affiche le choix expliqué et la réponse attendue. Le bilan reprend le même texte et la même réponse. Les préfixes « Tu as choisi … » et « Oui. » ont été lus avec chaque branche.
- **108 aides effectivement rendues.** Sur 130 associations fournies aux questions, 22 restent invisibles. En L2, L4, L7, L10 et L15, les entrées 한국, 차, 지하철, 차 et 공부하다 sont absentes du support concerné. Les 17 autres sont associées aux sept supports en français des leçons 19 et 20. Le composant cherche le mot dans la section coréenne affichée, jamais dans la liste des options.
- **Progression et résultat.** Les cinq positions et les scores de 0 à 5 sont contrôlés, avec réussite dès 4 sur 5. Le bilan distingue 0 à 3, 4 avec une erreur et 5 sans erreur. Les libellés du recommencement, de l’étape suivante et de la consultation du guide sont inclus.
- **Replis vérifiés.** La condition `!lessonGuide` à la ligne 770 de `[stageId].tsx` écarte ici les exemples de secours, les contenus théoriques de `concepts.ts` et `editorial.ts`, les notes A2 et les anciennes indications de registre. Les compter aurait artificiellement doublé certaines traductions. Les champs non affichés tels que `contrastFamily.expectedMeaning` ne sont pas des textes de cette interface.

### Limites et exclusions

Le contrôle est exhaustif pour les textes français atteignables avec les données actuelles des vingt leçons. Aucun test visuel sur téléphone, aucune mesure de troncature ou de prononciation par lecteur d’écran et aucune session historique privée n’ont été réalisés. Une ancienne séance peut contenir des chaînes différentes, impossibles à inventorier sans sa sauvegarde. Les états de données invalides, les diagnostics internes, les autres modules, les leçons 21 à 41 et la rédaction générale du parcours sont exclus. Les réemplois ultérieurs sont documentés uniquement comme dépendances. Aucun fichier source, contenu, choix, audio ou réglage n’a été modifié.

<a id="registre"></a>
## 8. Registre de vérification

**✓** signifie « conserver dans cet emploi ». Une référence FR renvoie à la ligne du tableau de correction. La colonne des textes reproduit le français actuel, y compris les maladresses. Les numéros entre crochets repèrent les champs dans les tableaux de données. Les sections repliables évitent de mélanger pièces de contrôle et décisions.

### Libellés fixes et patrons partagés

La table suivante rassemble les libellés des cartes, guides, fenêtres, exercices et résultats. Les détails pédagogiques et les réponses sont classés par leçon plus bas. Les patrons sont développés dans la dernière colonne. Un libellé identique répété dans un même rôle est recensé une fois par leçon.

| L | Fonction | Repère | Original ou patron | JA | Avis | Affichage |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Libellé exercice | [stageId].tsx:1694 | CONSTRUCTION | S | ✓ | Idem |
| 1 | Libellé exercice | practiceDrills.ts:261 | PHRASE À FORMER | S | ✓ | Idem |
| 1–20 | Libellé exercice | exercises.ts:114 | CONTEXTE | S | ✓ | Idem |
| 1–2, 4–8, 10–20 | Libellé exercice | [stageId].tsx:1702 | CHOIX GUIDÉ | S | ✓ | Idem |
| 1, 15 | Libellé exercice | practiceDrills.ts:233 | INDICE | S | ✓ | Idem |
| 1, 3, 5, 7, 15–20 | Libellé exercice | [stageId].tsx:1700 | MISE EN SITUATION | S | ✓ | Idem |
| 1 | Libellé exercice | practiceDrills.ts:233 | RÉPLIQUE À COMPLÉTER | S | FR-008 | Idem |
| 1–20 | Carte de leçon | index.tsx:277 | MAÎTRISÉE | S | ✓ | Idem |
| 1–20 | Carte de leçon | index.tsx:278 | TERMINÉE | S | ✓ | Idem |
| 1–20 | Carte de leçon | index.tsx:280 | EN COURS | S | ✓ | Idem |
| 1–20 | Carte de leçon | index.tsx:380 | À CONTINUER | S | ✓ | Idem |
| 1–20 | Carte de leçon | index.tsx:380 | PROCHAINE ÉTAPE | S | ✓ | Idem |
| 1–20 | Carte de leçon | index.tsx:399 | REPRENDRE LA LEÇON | S | ✓ | Idem |
| 1–20 | Carte de leçon | index.tsx:399 | COMMENCER LA LEÇON | S | ✓ | Idem |
| 1–20 | Carte de leçon | index.tsx:290 | Ordre conseillé : après {titre} | T | ✓ | Ordre conseillé : après Pont après le Hangul<br>Ordre conseillé : après L’ordre de la phrase<br>Ordre conseillé : après Dire ce que c’est<br>Ordre conseillé : après Parler avec politesse<br>Ordre conseillé : après Montrer et identifier<br>Ordre conseillé : après Dire ce dont on parle<br>Ordre conseillé : après Dire ce qui existe<br>Ordre conseillé : après Parler au présent<br>Ordre conseillé : après Situer une chose<br>Ordre conseillé : après Agir sur un objet<br>Ordre conseillé : après Demander qui ou quoi<br>Ordre conseillé : après Situer une action<br>Ordre conseillé : après Indiquer destination ou heure<br>Ordre conseillé : après Commander une chose<br>Ordre conseillé : après Poser une question simple<br>Ordre conseillé : après Commander une quantité<br>Ordre conseillé : après Commander plusieurs éléments |
| 1–20 | Carte de leçon | index.tsx:385 | ÉTAPE {nn} · NIVEAU {niveau} | T | ✓ | ÉTAPE 01 · NIVEAU A0<br>ÉTAPE 02 · NIVEAU A0<br>ÉTAPE 03 · NIVEAU A0<br>ÉTAPE 04 · NIVEAU A0<br>ÉTAPE 05 · NIVEAU A0<br>ÉTAPE 06 · NIVEAU A0<br>ÉTAPE 07 · NIVEAU A0<br>ÉTAPE 08 · NIVEAU A0<br>ÉTAPE 09 · NIVEAU A0<br>ÉTAPE 10 · NIVEAU A0<br>ÉTAPE 11 · NIVEAU A0<br>ÉTAPE 12 · NIVEAU A0<br>ÉTAPE 13 · NIVEAU A0<br>ÉTAPE 14 · NIVEAU A0<br>ÉTAPE 15 · NIVEAU A0<br>ÉTAPE 16 · NIVEAU A1<br>ÉTAPE 17 · NIVEAU A1<br>ÉTAPE 18 · NIVEAU A1<br>ÉTAPE 19 · NIVEAU A1<br>ÉTAPE 20 · NIVEAU A1 |
| 1–20 | Carte de leçon | index.tsx:464 | ÉTAPE {nn} · {niveau} | T | ✓ | ÉTAPE 01 · A0<br>ÉTAPE 02 · A0<br>ÉTAPE 03 · A0<br>ÉTAPE 04 · A0<br>ÉTAPE 05 · A0<br>ÉTAPE 06 · A0<br>ÉTAPE 07 · A0<br>ÉTAPE 08 · A0<br>ÉTAPE 09 · A0<br>ÉTAPE 10 · A0<br>ÉTAPE 11 · A0<br>ÉTAPE 12 · A0<br>ÉTAPE 13 · A0<br>ÉTAPE 14 · A0<br>ÉTAPE 15 · A0<br>ÉTAPE 16 · A1<br>ÉTAPE 17 · A1<br>ÉTAPE 18 · A1<br>ÉTAPE 19 · A1<br>ÉTAPE 20 · A1 |
| 1–20 | Accès et navigation | [stageId].tsx:732 | NIVEAU {niveau} · ÉTAPE {n} | T | ✓ | NIVEAU A0 · ÉTAPE 1<br>NIVEAU A0 · ÉTAPE 2<br>NIVEAU A0 · ÉTAPE 3<br>NIVEAU A0 · ÉTAPE 4<br>NIVEAU A0 · ÉTAPE 5<br>NIVEAU A0 · ÉTAPE 6<br>NIVEAU A0 · ÉTAPE 7<br>NIVEAU A0 · ÉTAPE 8<br>NIVEAU A0 · ÉTAPE 9<br>NIVEAU A0 · ÉTAPE 10<br>NIVEAU A0 · ÉTAPE 11<br>NIVEAU A0 · ÉTAPE 12<br>NIVEAU A0 · ÉTAPE 13<br>NIVEAU A0 · ÉTAPE 14<br>NIVEAU A0 · ÉTAPE 15<br>NIVEAU A1 · ÉTAPE 16<br>NIVEAU A1 · ÉTAPE 17<br>NIVEAU A1 · ÉTAPE 18<br>NIVEAU A1 · ÉTAPE 19<br>NIVEAU A1 · ÉTAPE 20 |
| 1–20 | Accès et navigation | common.json:17 | ACCÈS ILLIMITÉ | B | ✓ | Idem |
| 1–15 | Accès et navigation | common.json:16 | ACCÈS LIBRE | B | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:706 | Retour au parcours Grammaire | S | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1018 | AVANT DE COMMENCER | S | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1022 | Comprends la logique, puis entraîne-toi | S | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1026 | L’explication s’ouvre dans une mini-leçon dédiée. Tu pourras la consulter à nouveau pendant les exercices sans perdre ta progression. | S | FR-006 | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1032 | COMMENCER LES EXERCICES | S | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1037 | Revoir l’explication avant de commencer | S | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1045 | Revoir l’explication | S | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1097 | Revoir l’explication sans quitter les exercices | S | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1404 | VOIR MON BILAN | S | ✓ | Idem |
| 1–20 | Accès et navigation | [stageId].tsx:1404 | CONTINUER | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuideModal.tsx:319 | GRAMMAIRE · MINI-LEÇON | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuideModal.tsx:330 | Fermer l’explication | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuideModal.tsx:412 | OBJECTIF DE LA LEÇON | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuideModal.tsx:516 | Accéder aux exercices | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuideModal.tsx:517 | Ferme l’explication et ouvre les exercices de cette leçon | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuideModal.tsx:235 | Explication de la leçon {titre} | T | ✓ | Explication de la leçon L’ordre de la phrase<br>Explication de la leçon Dire ce que c’est<br>Explication de la leçon Parler avec politesse<br>Explication de la leçon Dire ce dont on parle<br>Explication de la leçon Montrer et identifier<br>Explication de la leçon Demander qui ou quoi<br>Explication de la leçon Dire ce qui existe<br>Explication de la leçon Situer une chose<br>Explication de la leçon Parler au présent<br>Explication de la leçon Agir sur un objet<br>Explication de la leçon Situer une action<br>Explication de la leçon Indiquer destination ou heure<br>Explication de la leçon Exprimer l’appartenance<br>Explication de la leçon Poser une question simple<br>Explication de la leçon Dire « ne pas »<br>Explication de la leçon Commander une chose<br>Explication de la leçon Commander une quantité<br>Explication de la leçon Comprendre les nombres du quotidien<br>Explication de la leçon Commander plusieurs éléments<br>Explication de la leçon Choisir une alternative |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:77 | À QUOI ÇA SERT | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:85 | LA RÈGLE POUR LES EXERCICES | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:92 | UN EXEMPLE | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:108 | Masquer les explications détaillées | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:109 | Afficher les explications détaillées | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:121 | Voir les explications détaillées | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:124 | Formule, décomposition, erreurs fréquentes et astuce mémoire | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:214 | LA FORMULE | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:217 | STRUCTURE | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:239 | ÉTAPE PAR ÉTAPE | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:240 | Une construction en trois mouvements | S | FR-004 | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:283 | EXEMPLES DÉCOMPOSÉS | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:284 | Lis la phrase comme une architecture | S | FR-001 | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:406 | ERREURS FRÉQUENTES | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:407 | Compare le réflexe et la forme juste | S | FR-005 | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:436 | À ÉVITER | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:473 | FORME JUSTE | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:505 | ASTUCE MÉMOIRE | S | ✓ | Idem |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:288 | {n} EXEMPLES | T | ✓ | 2 EXEMPLES<br>3 EXEMPLES |
| 1–20 | Guide · repérage | GrammarLessonGuide.tsx:317 | EXEMPLE {nn} | T | ✓ | EXEMPLE 01<br>EXEMPLE 02<br>EXEMPLE 03 |
| 1 | Consigne | [stageId].tsx:1269 | Touche les éléments dans le bon ordre. | S+R | ✓ | Idem |
| 1 | Consigne | [stageId].tsx:1304 | VALIDER LA PHRASE | S+R | ✓ | Idem |
| 1–20 | Retour · repérage | [stageId].tsx:1350 | BONNE RÉPONSE | S | ✓ | Idem |
| 1–20 | Retour · repérage | [stageId].tsx:1366 | TON CHOIX EXPLIQUÉ | S | ✓ | Idem |
| 1–20 | Retour · repérage | [stageId].tsx:1388 | POUR CET EXERCICE | S | FR-003 | Idem |
| 1–20 | Progression | [stageId].tsx:1089 | EXERCICE {i} / {total} | T | ✓ | EXERCICE 1 / 5<br>EXERCICE 2 / 5<br>EXERCICE 3 / 5<br>EXERCICE 4 / 5<br>EXERCICE 5 / 5 |
| 1–20 | Progression | [stageId].tsx:84 | {score} réponse{s} correcte{s} | T | FR-002 | 0 réponses correctes<br>1 réponse correcte<br>2 réponses correctes<br>3 réponses correctes<br>4 réponses correctes<br>5 réponses correctes |
| 1–20 | Progression | [stageId].tsx:1464 | {scoreLabel} sur {total}. | T | FR-002 | 0 réponses correctes sur 5.<br>1 réponse correcte sur 5.<br>2 réponses correctes sur 5.<br>3 réponses correctes sur 5.<br>4 réponses correctes sur 5.<br>5 réponses correctes sur 5. |
| 1–20 | Bilan | [stageId].tsx:1452 | ÉTAPE TERMINÉE | S | ✓ | Idem |
| 1–20 | Bilan | [stageId].tsx:1455 | ÉTAPE À REPRENDRE | S | ✓ | Idem |
| 1–20 | Bilan | [stageId].tsx:1474 | PRÉCISION | S | FR-007 | Idem |
| 1–20 | Bilan | [stageId].tsx:1475 | POINTS À REVOIR | S | ✓ | Idem |
| 1–20 | Bilan | [stageId].tsx:1476 | TENTATIVE | S | ✓ | Idem |
| 1–20 | Bilan | [stageId].tsx:1525 | TES POINTS À REVOIR | S | ✓ | Idem |
| 1–20 | Bilan | [stageId].tsx:1555 | REFAIRE LA LEÇON | S | ✓ | Idem |
| 1–20 | Bilan | [stageId].tsx:1555 | RÉESSAYER | S | ✓ | Idem |
| 1–20 | Bilan | [stageId].tsx:1560 | ÉTAPE SUIVANTE | S | ✓ | Idem |
| 1–20 | Bilan | [stageId].tsx:1569 | RETOUR AU PARCOURS | S | ✓ | Idem |
| 1–20 | Encouragement | [stageId].tsx:1470 | Objectif atteint. Tu peux poursuivre ou refaire la leçon. | S | ✓ | Idem |
| 1–20 | Encouragement | [stageId].tsx:1471 | Revois les corrections ci-dessous, puis essaie de nouveau. | S | ✓ | Idem |
| 2, 4–8, 10–20 | Libellé exercice | practiceDrills.ts:170 | PHRASE À COMPLÉTER | S | ✓ | Idem |
| 3, 9 | Libellé exercice | [stageId].tsx:1698 | FORME | S | ✓ | Idem |
| 3, 9 | Libellé exercice | practiceDrills.ts:201 | FORME À TRANSFORMER | S | ✓ | Idem |
| 3, 16–17, 19–20 | Libellé exercice | exercises.ts:173, practiceDrills.ts:1311, practiceDrills.ts:2136, practiceDrills.ts:2001, practiceDrills.ts:1948 | PHRASE À EXPRIMER | S | ✓ | Idem |
| 5, 7 | Libellé exercice | exercises.ts:177, exercises.ts:180 | QUESTION À COMPLÉTER | S | ✓ | Idem |
| 9 | Carte de leçon | index.tsx:419 | POUR BIEN COMMENCER | S | ✓ | Idem |
| 9 | Carte de leçon | index.tsx:420 | Commencer par une phrase simple | C | FR-137 | Idem |
| 9 | Carte de leçon | index.tsx:421 | Avant d’étudier la grammaire, découvre d’abord la structure de la phrase coréenne. | S | FR-136 | Idem |
| 15 | Libellé exercice | practiceDrills.ts:233 | RÉPLIQUE À COMPLÉTER | S | ✓ | Idem |
| 16 | Libellé exercice | practiceDrills.ts:1298 | PHRASE CORÉENNE | S | ✓ | Idem |
| 16–20 | Accès et navigation | index.tsx:284 | Inclus avec K-App Premium | S | ✓ | Idem |
| 16–20 | Accès et navigation | index.tsx:398 | DÉBLOQUER PREMIUM | S | ✓ | Idem |
| 16–20 | Accès et navigation | [stageId].tsx:1610 | DÉCOUVRIR PREMIUM | S | ✓ | Idem |
| 16–20 | Accès et navigation | [stageId].tsx:1607 | Cette leçon {niveau} et ses exercices approfondis sont inclus dans K-App Premium. | T | ✓ | Cette leçon A1 et ses exercices approfondis sont inclus dans K-App Premium. |
| 16–20 | Accès et navigation | common.json:18 | PREMIUM | B | ✓ | Idem |
| 17 | Libellé exercice | practiceDrills.ts:2109 | SUITE À COMPLÉTER | S | ✓ | Idem |
| 18 | Libellé exercice | practiceDrills.ts:2185 | PRIX À LIRE | S | ✓ | Idem |
| 18 | Libellé exercice | practiceDrills.ts:2209 | LIGNE À IDENTIFIER | S | ✓ | Idem |
| 18 | Libellé exercice | practiceDrills.ts:2222 | MOIS À IDENTIFIER | S | ✓ | Idem |
| 18 | Libellé exercice | practiceDrills.ts:2235 | CHIFFRES À LIRE | S | ✓ | Idem |
| 20 | Libellé exercice | practiceDrills.ts:1935 | QUESTION À EXPRIMER | S | ✓ | Idem |

<a id="v01"></a>
### L01 · L’ordre de la phrase

[Constats de la leçon](#l01) · 5 exercices · 22 réponses contrôlées · 0 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| sentence-structure.title | stages.ts:77 | — | L’ordre de la phrase | H | ✓ |
| sentence-structure.communicativeGoal | stages.ts:78 | — | Comprendre comment une phrase coréenne s’organise | H | ✓ |
| sentence-order.form | concepts.ts:32 | — | prédicat final ; sujet souvent omis | C | FR-009 |
| introduction | lessonGuides.ts:53 | — | En coréen, tu annonces souvent de qui ou de quoi tu parles, puis ce qui se passe. Dans une phrase simple, l'action vient à la fin. | G | ✓ |
| mainRule | lessonGuides.ts:55 | — | Pour construire la phrase neutre demandée dans les exercices, place d'abord le thème, puis l'objet, le lieu ou le moment, et termine par le verbe. Tu peux omettre le sujet s'il est déjà compris. | G | FR-010 |
| formula.pattern | lessonGuides.ts:57 | — | (thème, si nécessaire) + (objet / lieu / moment) + verbe | G | ✓ |
| formula.explanation | lessonGuides.ts:59 | — | Dans 저는 커피를 마셔요, 저는 présente la personne, 커피를 indique ce qu'elle boit et 마셔요 exprime l'action. Dans 집에 가요, le sujet n'est pas écrit. | G | FR-011 |
| steps[0].title | lessonGuides.ts:63 | — | Pose le contexte | G | ✓ |
| steps[0].explanation | lessonGuides.ts:65 | — | Commence, si nécessaire, par la personne ou la chose dont tu parles. Dans 저는, 저 signifie « moi » et 는 annonce le thème. | G | ✓ |
| steps[1].title | lessonGuides.ts:68 | — | Ajoute les précisions | G | ✓ |
| steps[1].explanation | lessonGuides.ts:70 | — | Place ensuite les précisions utiles : un objet, un lieu ou un moment. Les petits mots attachés aux noms indiquent leur rôle dans la phrase. | G | ✓ |
| steps[2].title | lessonGuides.ts:73 | — | Termine par l'action | G | ✓ |
| steps[2].explanation | lessonGuides.ts:75 | — | Dans ces exercices, termine par le verbe : 마셔요 (boire), 가요 (aller), 읽어요 (lire) ou 만나요 (rencontrer). | G | ✓ |
| examples[0].french | lessonGuides.ts:81 | 저는 커피를 마셔요. | Moi, je bois du café. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:83 | 저는 | moi | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:83 | 저는 | thème | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:84 | 커피를 | du café | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:84 | 커피를 | objet | G | ✓ |
| examples[0].parts[2].french | lessonGuides.ts:85 | 마셔요 | je bois | G | ✓ |
| examples[0].parts[2].role | lessonGuides.ts:85 | 마셔요 | prédicat | G | ✓ |
| examples[1].french | lessonGuides.ts:90 | 집에 가요. | Je rentre à la maison. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:92 | 집에 | à la maison | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:92 | 집에 | destination | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:93 | 가요 | je vais | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:93 | 가요 | prédicat | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:99 | — | Reproduire automatiquement l'ordre français sujet + verbe + objet. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:100 | — | Regroupe d'abord le contexte et les compléments, puis place le prédicat à la fin. | G | FR-018 |
| commonMistakes[1].mistake | lessonGuides.ts:103 | — | Chercher un sujet écrit dans chaque phrase. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:104 | — | Le coréen omet volontiers le sujet quand la situation permet de le comprendre. | G | ✓ |
| memoryTip | lessonGuides.ts:108 | — | Imagine une phrase comme une scène qui garde son action pour la fin : tout se prépare, puis le prédicat tombe. | G | FR-012 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| coffee-order | Remets les éléments dans l’ordre pour former la phrase coréenne indiquée. | CONTEXTE<br>Construis une phrase neutre, sans mise en relief : thème, puis objet, puis verbe.<br>PHRASE À FORMER<br>« Moi, je bois du café. » | 저는 커피를 마셔요. | — |
| home-order | Choisis la phrase dans l’ordre neutre : thème, destination, puis verbe. | INDICE<br>« Moi, je rentre à la maison. » | 저는 집에 가요. | — |
| book-order | Choisis l’ordre neutre : lieu et objet avant le verbe. | INDICE<br>« Je lis un livre à la bibliothèque. » | 도서관에서 책을 읽어요. | — |
| friend-order | Choisis l’ordre neutre : moment et objet avant le verbe. | INDICE<br>« Je rencontre un ami demain. » | 내일 친구를 만나요. | — |
| subject-omission | Choisis une réponse brève, sans « moi » répété, et garde le verbe à la fin. | CONTEXTE<br>On te demande « Où allez-vous ? ». Réponds naturellement sans répéter « je » : la personne qui parle est déjà connue.<br>RÉPLIQUE À COMPLÉTER<br>« Je vais à l’école. » | 학교에 가요. | — |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| coffee-order.prompt | practiceDrills.ts:259 | Remets les éléments dans l’ordre pour former la phrase coréenne indiquée. | S+R | ✓ |
| coffee-order.context | practiceDrills.ts:282 | Construis une phrase neutre, sans mise en relief : thème, puis objet, puis verbe. | L+R | ✓ |
| coffee-order.stimulus | practiceDrills.ts:278 | Moi, je bois du café. | L+R | ✓ |
| home-order.prompt | practiceDrills.ts:293 | Choisis la phrase dans l’ordre neutre : thème, destination, puis verbe. | L+R | ✓ |
| home-order.stimulus | practiceDrills.ts:287 | Moi, je rentre à la maison. | L+R | ✓ |
| book-order.prompt | practiceDrills.ts:308 | Choisis l’ordre neutre : lieu et objet avant le verbe. | L+R | ✓ |
| book-order.stimulus | practiceDrills.ts:298 | Je lis un livre à la bibliothèque. | L+R | ✓ |
| friend-order.prompt | practiceDrills.ts:319 | Choisis l’ordre neutre : moment et objet avant le verbe. | L+R | ✓ |
| friend-order.stimulus | practiceDrills.ts:313 | Je rencontre un ami demain. | L+R | ✓ |
| subject-omission.prompt | practiceDrills.ts:330 | Choisis une réponse brève, sans « moi » répété, et garde le verbe à la fin. | D+R | FR-014 |
| subject-omission.context | practiceDrills.ts:329 | On te demande « Où allez-vous ? ». Réponds naturellement sans répéter « je » : la personne qui parle est déjà connue. | L+R | FR-019 |
| subject-omission.stimulus | practiceDrills.ts:324 | Je vais à l’école. | L+R | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| coffee-order | Juste · 저는 커피를 마셔요 | Oui, tu as placé le thème, l’objet et le verbe dans l’ordre neutre demandé.<br>Pour l’ordre neutre de cet exercice, place d’abord le thème 저는, puis l’objet 커피를, puis le verbe 마셔요 : 저는 커피를 마셔요. Un autre ordre peut marquer un contraste. | practiceDrills.ts:280 · [stageId].tsx:326 | ✓ |
| coffee-order | Erreur · 저는 마셔요 커피를 | Dans « 저는 마셔요 커피를. », tu places 커피를 après le verbe 마셔요. Il faut ici terminer la phrase par l'action. | feedback.ts:145 | ✓ |
| coffee-order | Erreur · 커피를 저는 마셔요 | Avec « 커피를 저는 마셔요. », le verbe est bien final, mais tu inverses le thème 저는 et l'objet 커피를. Cet ordre peut marquer un contraste ; ici on demande l'ordre neutre. | feedback.ts:156 | ✓ |
| coffee-order | Erreur · 커피를 마셔요 저는 | Dans « 커피를 마셔요 저는. », tu places 저는 après le verbe 마셔요. Il faut ici terminer la phrase par l'action. | feedback.ts:145 | ✓ |
| coffee-order | Erreur · 마셔요 저는 커피를 | Tu as construit « 마셔요 저는 커피를. » : le verbe 마셔요 ouvre la phrase. Dans l'ordre neutre demandé, le thème et l'objet viennent avant lui. | feedback.ts:136 | ✓ |
| coffee-order | Erreur · 마셔요 커피를 저는 | Tu as construit « 마셔요 커피를 저는. » : le verbe 마셔요 ouvre la phrase. Dans l'ordre neutre demandé, le thème et l'objet viennent avant lui. | feedback.ts:136 | ✓ |
| home-order | Juste · 저는 집에 가요. | Oui, tu as gardé le verbe à la fin, comme demandé dans cette phrase neutre.<br>Dans cette phrase neutre, 저는 présente la personne, 집에 indique la destination et 가요 vient à la fin : 저는 집에 가요. | practiceDrills.ts:290 · [stageId].tsx:331 | ✓ |
| home-order | Erreur · 가요 저는 집에. | Tu as choisi « 가요 저는 집에. ». 가요 arrive avant le thème 저는 et la destination 집에. Pour l'ordre neutre demandé, le verbe doit terminer la phrase. | feedback.ts:82 | ✓ |
| home-order | Erreur · 저는 가요 집에. | Tu as choisi « 저는 가요 집에. ». 집에, la destination, est placé après 가요. Dans cette phrase neutre, il doit précéder le verbe. | feedback.ts:84 | FR-016 |
| home-order | Erreur · 집에 가요 저는. | Tu as choisi « 집에 가요 저는. ». 저는 est ajouté après le verbe : c'est une reprise possible à l'oral, mais pas l'ordre neutre thème → destination → verbe. | feedback.ts:86 | ✓ |
| book-order | Juste · 도서관에서 책을 읽어요. | Oui, tu as gardé le verbe à la fin, comme demandé dans cette phrase neutre.<br>Dans la phrase neutre, 도서관에서 indique le lieu de l’action, 책을 l’objet lu, puis le verbe termine la phrase : 도서관에서 책을 읽어요. | practiceDrills.ts:305 · [stageId].tsx:331 | ✓ |
| book-order | Erreur · 도서관에서 읽어요 책을. | Tu as choisi « 도서관에서 읽어요 책을. ». 책을, le livre lu, se retrouve après 읽어요. Dans l'ordre neutre, l'objet vient avant le verbe. | feedback.ts:90 | ✓ |
| book-order | Erreur · 읽어요 도서관에서 책을. | Tu as choisi « 읽어요 도서관에서 책을. ». 읽어요 ouvre la phrase, avant le lieu 도서관에서 et l'objet 책을. Ici, le verbe doit être le dernier bloc. | feedback.ts:92 | ✓ |
| book-order | Erreur · 책을 읽어요 도서관에서. | Tu as choisi « 책을 읽어요 도서관에서. ». 도서관에서, le lieu où tu lis, vient après 읽어요. Dans la phrase neutre, lieu et objet précèdent l'action. | feedback.ts:94 | ✓ |
| friend-order | Juste · 내일 친구를 만나요. | Oui, tu as gardé le verbe à la fin, comme demandé dans cette phrase neutre.<br>Dans l’ordre neutre, 내일 (demain) et 친구를 (un ami) précèdent le verbe 만나요 : 내일 친구를 만나요. | practiceDrills.ts:316 · [stageId].tsx:331 | ✓ |
| friend-order | Erreur · 내일 만나요 친구를. | Tu as choisi « 내일 만나요 친구를. ». 친구를, la personne rencontrée, suit 만나요. Dans cette phrase neutre, l'objet doit précéder le verbe. | feedback.ts:98 | ✓ |
| friend-order | Erreur · 만나요 내일 친구를. | Tu as choisi « 만나요 내일 친구를. ». 만나요 est en premier, avant le moment 내일 et l'objet 친구를. Pour cette consigne, le verbe vient en dernier. | feedback.ts:100 | ✓ |
| friend-order | Erreur · 친구를 만나요 내일. | Tu as choisi « 친구를 만나요 내일. ». 내일 (demain) arrive après 만나요. Ici, le repère de temps précède le verbe final. | feedback.ts:102 | ✓ |
| subject-omission | Juste · 학교에 가요. | Oui, ta réponse va directement au lieu puis au verbe, sans répéter « moi ».<br>Puisque la question indique déjà qui répond, 학교에 가요 suffit. 저는 학교에 가요. est grammatical, mais répète inutilement le sujet dans ce contexte. | practiceDrills.ts:327 · [stageId].tsx:329 | FR-013, FR-015 |
| subject-omission | Erreur · 저는 학교에 가요. | Tu as choisi « 저는 학교에 가요. ». Cette phrase est grammaticale, mais 저는 répète « moi » alors que la question indique déjà qui répond. On demandait une réponse sans sujet répété. | feedback.ts:106 | FR-017 |
| subject-omission | Erreur · 학교에 가요 저는. | Tu as choisi « 학교에 가요 저는. ». 저는 après 가요 forme une reprise marquée et inutile ici. La consigne demandait une réponse brève, sans répéter le sujet. | feedback.ts:108 | ✓ |
| subject-omission | Erreur · 가요 학교에. | Tu as choisi « 가요 학교에. ». 학교에, la destination, arrive après le verbe 가요. Dans l'ordre neutre demandé, elle doit le précéder. | feedback.ts:110 | ✓ |

</details>

<a id="v02"></a>
### L02 · Dire ce que c’est

[Constats de la leçon](#l02) · 5 exercices · 20 réponses contrôlées · 5 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| identify-with-copula.title | stages.ts:106 | — | Dire ce que c’est | H | ✓ |
| identify-with-copula.communicativeGoal | stages.ts:107 | — | Dire ce qu’est une personne ou un objet | H | ✓ |
| introduction | lessonGuides.ts:113 | — | Pour dire « je suis… » ou « c'est… » dans une conversation polie, tu peux ajouter 이에요 ou 예요 après un nom. | G | ✓ |
| mainRule | lessonGuides.ts:115 | — | Après une consonne finale (받침), attache 이에요 ; après une voyelle, attache 예요. N'ajoute jamais d'espace entre le nom et cette terminaison. | G | ✓ |
| formula.pattern | lessonGuides.ts:117 | — | nom + 이에요 (après consonne) / nom + 예요 (après voyelle) | G | ✓ |
| formula.explanation | lessonGuides.ts:119 | — | Applique ce choix au nom coréen, et non à sa traduction : 학생이에요, 의사예요, 책이에요 et 친구예요. Ce sont les mêmes formes que tu dois reconnaître dans les exercices. | G | FR-027 |
| steps[0].title | lessonGuides.ts:123 | — | Regarde la dernière syllabe | G | ✓ |
| steps[0].explanation | lessonGuides.ts:125 | — | Vérifie si le nom se termine par une consonne finale, appelée 받침, ou par une voyelle. | G | ✓ |
| steps[1].title | lessonGuides.ts:128 | — | Choisis la bonne forme | G | ✓ |
| steps[1].explanation | lessonGuides.ts:130 | — | Après une consonne, emploie 이에요. Après une voyelle, emploie la forme plus légère 예요. | G | FR-028 |
| steps[2].title | lessonGuides.ts:133 | — | Attache sans espace | G | ✓ |
| steps[2].explanation | lessonGuides.ts:135 | — | La copule forme un seul bloc avec le nom : 학생이에요 et 마크예요. | G | FR-022 |
| examples[0].french | lessonGuides.ts:141 | 학생이에요. | Je suis étudiant. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:143 | 학생 | étudiant | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:143 | 학생 | nom avec consonne finale | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:144 | 이에요 | suis / est | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:144 | 이에요 | copule polie | G | ✓ |
| examples[1].french | lessonGuides.ts:149 | 마크예요. | C'est Marc. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:151 | 마크 | Marc | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:151 | 마크 | nom avec voyelle finale | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:152 | 예요 | c'est | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:152 | 예요 | copule polie | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:158 | — | Écrire 학생 이에요 avec un espace. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:159 | — | Attache toujours la copule au nom : 학생이에요. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:162 | — | Choisir selon le sens ou l'orthographe française. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:163 | — | Écoute seulement le dernier son du nom coréen : consonne ou voyelle. | G | FR-023 |
| memoryTip | lessonGuides.ts:167 | — | Une consonne finale demande le petit pont 이 avant 에요 ; après une voyelle, 예요 suffit. | G | FR-024 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| student-batchim | Tu te présentes : choisis la terminaison polie correcte. | CONTEXTE<br>Tu te présentes comme étudiant à une nouvelle connaissance.<br>PHRASE À COMPLÉTER<br>« 학생&#95;&#95;. » | 이에요 | 학생 → étudiant |
| doctor-vowel | Tu identifies cette personne : choisis la terminaison polie correcte. | CONTEXTE<br>Tu confirmes que la personne montrée est médecin.<br>PHRASE À COMPLÉTER<br>« 의사&#95;&#95;. » | 예요 | 의사 → médecin |
| book-batchim | Confirme son identité en choisissant la bonne terminaison. | CONTEXTE<br>Un ami te montre un objet : tu confirmes que c’est bien un livre.<br>PHRASE À COMPLÉTER<br>« 책&#95;&#95;. » | 이에요 | 책 → livre |
| friend-vowel | Présente ton ami avec la bonne terminaison polie. | CONTEXTE<br>Une personne te demande si c’est bien ton ami : tu confirmes.<br>PHRASE À COMPLÉTER<br>« 친구&#95;&#95;. » | 예요 | 친구 → ami |
| name-batchim | Complète cette présentation au style poli courant (pas formel). | CONTEXTE<br>Tu présentes Sujin dans une conversation quotidienne, sans le registre d’un discours officiel.<br>PHRASE À COMPLÉTER<br>« 이름은 수진&#95;&#95;. » | 이에요 | 이름 → nom |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| student-batchim.prompt | practiceDrills.ts:344 | Tu te présentes : choisis la terminaison polie correcte. | D+R | FR-020 |
| student-batchim.context | practiceDrills.ts:343 | Tu te présentes comme étudiant à une nouvelle connaissance. | L+R | ✓ |
| student-batchim · 학생 | vocabularyHints1to9.ts:6 | étudiant | A | ✓ |
| doctor-vowel.prompt | practiceDrills.ts:355 | Tu identifies cette personne : choisis la terminaison polie correcte. | D+R | FR-021 |
| doctor-vowel.context | practiceDrills.ts:354 | Tu confirmes que la personne montrée est médecin. | L+R | ✓ |
| doctor-vowel · 의사 | vocabularyHints1to9.ts:9 | médecin | A | ✓ |
| book-batchim.prompt | practiceDrills.ts:366 | Confirme son identité en choisissant la bonne terminaison. | D+R | FR-025 |
| book-batchim.context | practiceDrills.ts:365 | Un ami te montre un objet : tu confirmes que c’est bien un livre. | L+R | ✓ |
| book-batchim · 책 | vocabularyHints10to19.ts:11 | livre | A | ✓ |
| friend-vowel.prompt | practiceDrills.ts:377 | Présente ton ami avec la bonne terminaison polie. | D+R | FR-029 |
| friend-vowel.context | practiceDrills.ts:376 | Une personne te demande si c’est bien ton ami : tu confirmes. | L+R | ✓ |
| friend-vowel · 친구 | vocabularyHints1to9.ts:12 | ami | A | ✓ |
| name-batchim.prompt | practiceDrills.ts:388 | Complète cette présentation au style poli courant (pas formel). | D+R | ✓ |
| name-batchim.context | practiceDrills.ts:387 | Tu présentes Sujin dans une conversation quotidienne, sans le registre d’un discours officiel. | L+R | ✓ |
| name-batchim · 이름 | vocabularyHints1to9.ts:16 | nom | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| student-batchim | Juste · 이에요 | Oui, 학생 finit par un 받침 (ㅇ), donc 이에요 convient.<br>학생 se termine par le 받침 ㅇ : au style poli courant, on attache 이에요 sans espace, donc 학생이에요. | practiceDrills.ts:341 · [stageId].tsx:309 | ✓ |
| student-batchim | Erreur · 예요 | Tu as choisi « 예요 ». 학생 finit par le 받침 ㅇ, pas par une voyelle. « 학생예요 » ne convient pas : après cette consonne finale, écris 학생이에요. | feedback.ts:193 | ✓ |
| student-batchim | Erreur · 이예요 | Tu as choisi « 이예요 ». « 학생이예요 » ne correspond pas à la graphie standard. Après le 받침 ㅇ de 학생, la terminaison est 이에요 : 학생이에요. | feedback.ts:195 | ✓ |
| student-batchim | Erreur · 입니다 | Tu as choisi « 입니다 ». « 학생입니다 » est grammatical et poli, mais plus formel. Dans cette présentation quotidienne, on emploie le poli courant : 학생이에요. | feedback.ts:197 | ✓ |
| doctor-vowel | Juste · 예요 | Oui, 의사 se termine par une voyelle (ㅏ), donc on choisit 예요.<br>의사 se termine par la voyelle ㅏ : au style poli courant, on attache 예요 sans espace, donc 의사예요. | practiceDrills.ts:352 · [stageId].tsx:312 | ✓ |
| doctor-vowel | Erreur · 이에요 | Tu as choisi « 이에요 ». 의사 se termine par ㅏ, une voyelle. « 의사이에요 » ajoute un 이 inutile : au style poli courant, on dit 의사예요. | feedback.ts:201 | ✓ |
| doctor-vowel | Erreur · 이예요 | Tu as choisi « 이예요 ». « 의사이예요 » n'est pas la forme standard. 의사 finit par la voyelle ㅏ : attache directement 예요, donc 의사예요. | feedback.ts:203 | ✓ |
| doctor-vowel | Erreur · 입니다 | Tu as choisi « 입니다 ». « 의사입니다 » est une présentation grammaticalement correcte, mais formelle. Ici, dans une conversation courante, on dit 의사예요. | feedback.ts:205 | ✓ |
| book-batchim | Juste · 이에요 | Oui, 책 finit par le 받침 ㄱ : tu as bien choisi 이에요.<br>Tu confirmes que c’est un livre : 책 finit par ㄱ et prend 이에요, donc 책이에요. Pour nier, on dirait 책이 아니에요. | practiceDrills.ts:363 · [stageId].tsx:315 | ✓ |
| book-batchim | Erreur · 예요 | Tu as choisi « 예요 ». 책 se termine par ㄱ (받침). « 책예요 » omet le 이 nécessaire après une consonne finale : dis 책이에요. | feedback.ts:208 | ✓ |
| book-batchim | Erreur · 이예요 | Tu as choisi « 이예요 ». « 책이예요 » n'est pas la bonne graphie. Après la consonne finale ㄱ de 책, utilise 이에요 : 책이에요. | feedback.ts:210 | ✓ |
| book-batchim | Erreur · 아니에요 | Tu as choisi « 아니에요 ». « 책아니에요 » ne forme pas correctement la négation ; on dirait 책이 아니에요. Mais tu confirmes ici que c'est un livre : 책이에요. | feedback.ts:212 | ✓ |
| friend-vowel | Juste · 예요 | Oui, 친구 finit par une voyelle (ㅜ) : 예요 est la bonne forme.<br>Tu confirmes que cette personne est ton ami : 친구 finit par ㅜ et prend 예요, donc 친구예요. Pour nier, on dirait 친구가 아니에요. | practiceDrills.ts:374 · [stageId].tsx:318 | ✓ |
| friend-vowel | Erreur · 이에요 | Tu as choisi « 이에요 ». 친구 se termine par la voyelle ㅜ. « 친구이에요 » ajoute un 이 inutile ; pour confirmer que c'est ton ami, dis 친구예요. | feedback.ts:216 | ✓ |
| friend-vowel | Erreur · 이예요 | Tu as choisi « 이예요 ». « 친구이예요 » n'est pas la graphie standard. Après la voyelle finale ㅜ de 친구, on utilise 예요 : 친구예요. | feedback.ts:218 | ✓ |
| friend-vowel | Erreur · 아니에요 | Tu as choisi « 아니에요 ». « 친구아니에요 » n'est pas une négation complète : on dirait 친구가 아니에요. Or, ici, tu confirmes que c'est ton ami : 친구예요. | feedback.ts:220 | FR-026 |
| name-batchim | Juste · 이에요 | Oui, 수진 finit par ㄴ et tu as choisi le poli courant, pas le style formel.<br>Le prénom 수진 se termine par ㄴ : en conversation, dis 이름은 수진이에요. 이름은 수진입니다 est correct mais plus formel. | practiceDrills.ts:385 · [stageId].tsx:321 | ✓ |
| name-batchim | Erreur · 예요 | Tu as choisi « 예요 ». 수진 finit par ㄴ (받침) : « 수진예요 » ne convient pas. La terminaison du poli courant est 이에요 : 이름은 수진이에요. | feedback.ts:223 | ✓ |
| name-batchim | Erreur · 이예요 | Tu as choisi « 이예요 ». Dans « 이름은 수진&#95;&#95; », on complète directement le prénom 수진. Après le ㄴ final, c'est 이에요, non 이예요 : 이름은 수진이에요. | feedback.ts:225 | ✓ |
| name-batchim | Erreur · 입니다 | Tu as choisi « 입니다 ». « 이름은 수진입니다 » est grammatical, mais relève du style formel. La consigne demande le style poli courant : 이름은 수진이에요. | feedback.ts:227 | ✓ |

</details>

<a id="v03"></a>
### L03 · Parler avec politesse

[Constats de la leçon](#l03) · 5 exercices · 20 réponses contrôlées · 4 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| polite-register.title | stages.ts:132 | — | Parler avec politesse | H | ✓ |
| polite-register.communicativeGoal | stages.ts:133 | — | Employer le niveau poli attendu | H | FR-030 |
| introduction | lessonGuides.ts:172 | — | Avec un serveur, un collègue ou une connaissance, le style poli courant est naturel. Tu le reconnais souvent à la terminaison en -요. | G | ✓ |
| mainRule | lessonGuides.ts:174 | — | Dans les exercices, choisis la forme au présent poli courant : 좋아요, 괜찮아요, 먹어요 ou 가요. Ne colle pas simplement 요 à la forme du dictionnaire. | G | FR-031 |
| formula.pattern | lessonGuides.ts:176 | — | base conjuguée + 요 | G | ✓ |
| formula.explanation | lessonGuides.ts:178 | — | Regarde la transformation complète : 먹다 devient 먹어요 et 괜찮다 devient 괜찮아요. Le style formel, comme 좋습니다 ou 학생입니다, est différent du style poli courant demandé ici. | G | ✓ |
| steps[0].title | lessonGuides.ts:182 | — | Repère la relation | G | ✓ |
| steps[0].explanation | lessonGuides.ts:184 | — | Avec un inconnu, un commerçant ou une personne plus âgée, commence par le registre poli en -요. | G | ✓ |
| steps[1].title | lessonGuides.ts:187 | — | Conjugue le prédicat | G | ✓ |
| steps[1].explanation | lessonGuides.ts:189 | — | Transforme le verbe ou l'adjectif dans sa forme polie courante, par exemple 괜찮다 devient 괜찮아요. | G | FR-032 |
| steps[2].title | lessonGuides.ts:192 | — | Vérifie la fin | G | ✓ |
| steps[2].explanation | lessonGuides.ts:194 | — | Vérifie aussi le registre : 좋아요 est poli courant, 좋습니다 est formel et 좋아 est familier. Les exercices te demandent le premier. | G | ✓ |
| examples[0].french | lessonGuides.ts:200 | 괜찮아요. | Ça va. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:202 | 괜찮아 | aller bien | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:202 | 괜찮아 | base conjuguée | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:203 | 요 | marque polie | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:203 | 요 | registre | G | ✓ |
| examples[1].french | lessonGuides.ts:208 | 맛있어요. | C'est délicieux. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:210 | 맛있어 | être délicieux | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:210 | 맛있어 | base conjuguée | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:211 | 요 | marque polie | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:211 | 요 | registre | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:217 | — | Ajouter 요 directement à la forme du dictionnaire, comme 괜찮다요. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:218 | — | Conjugue d'abord la base : 괜찮아요. | G | FR-033 |
| commonMistakes[1].mistake | lessonGuides.ts:221 | — | Employer le registre familier parce que la phrase est courte. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:222 | — | La longueur ne décide pas du registre ; la relation entre les personnes, oui. | G | ✓ |
| memoryTip | lessonGuides.ts:226 | — | Entends 요 comme un atterrissage en douceur : il se place tout à la fin et rend la phrase socialement sûre. | G | FR-034 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| good-daily | Choisis la forme au présent poli courant (-요). | CONTEXTE<br>Au restaurant, tu dis qu’une proposition te convient, poliment et au présent.<br>FORME À TRANSFORMER<br>« 좋다 → ? » | 좋아요 | 좋다 → être bon |
| fine-daily | Choisis la forme au présent poli courant (-요). | CONTEXTE<br>Une connaissance te demande comment tu vas maintenant ; réponds poliment.<br>FORME À TRANSFORMER<br>« 괜찮다 → ? » | 괜찮아요 | 괜찮다 → aller bien |
| eat-daily | Choisis la forme au présent poli courant (-요). | CONTEXTE<br>Pendant le déjeuner, tu parles de ce que tu manges maintenant à un collègue.<br>FORME À TRANSFORMER<br>« 먹다 → ? » | 먹어요 | 먹다 → manger |
| go-daily | Choisis la forme au présent poli courant (-요). | CONTEXTE<br>Tu dis à une connaissance où tu vas maintenant, dans une conversation polie.<br>FORME À TRANSFORMER<br>« 가다 → ? » | 가요 | 가다 → aller |
| daily-vs-formal | Choisis une présentation au présent poli courant, sans registre formel. | CONTEXTE<br>Tu te présentes à une nouvelle connaissance, poliment, en parlant de ta situation actuelle.<br>PHRASE À EXPRIMER<br>« Je suis étudiant. » | 학생이에요. | — |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| good-daily.prompt | practiceDrills.ts:402 | Choisis la forme au présent poli courant (-요). | D+R | ✓ |
| good-daily.context | practiceDrills.ts:401 | Au restaurant, tu dis qu’une proposition te convient, poliment et au présent. | L+R | ✓ |
| good-daily · 좋다 | vocabularyHints1to9.ts:19 | être bon | A | FR-036 |
| fine-daily.prompt | practiceDrills.ts:413 | Choisis la forme au présent poli courant (-요). | D+R | ✓ |
| fine-daily.context | practiceDrills.ts:412 | Une connaissance te demande comment tu vas maintenant ; réponds poliment. | L+R | ✓ |
| fine-daily · 괜찮다 | vocabularyHints1to9.ts:22 | aller bien | A | ✓ |
| eat-daily.prompt | practiceDrills.ts:424 | Choisis la forme au présent poli courant (-요). | D+R | ✓ |
| eat-daily.context | practiceDrills.ts:423 | Pendant le déjeuner, tu parles de ce que tu manges maintenant à un collègue. | L+R | FR-035 |
| eat-daily · 먹다 | vocabularyHints1to9.ts:25 | manger | A | ✓ |
| go-daily.prompt | practiceDrills.ts:435 | Choisis la forme au présent poli courant (-요). | D+R | ✓ |
| go-daily.context | practiceDrills.ts:434 | Tu dis à une connaissance où tu vas maintenant, dans une conversation polie. | L+R | ✓ |
| go-daily · 가다 | vocabularyHints1to9.ts:28 | aller | A | ✓ |
| daily-vs-formal.prompt | practiceDrills.ts:446 | Choisis une présentation au présent poli courant, sans registre formel. | D+R | ✓ |
| daily-vs-formal.context | practiceDrills.ts:445 | Tu te présentes à une nouvelle connaissance, poliment, en parlant de ta situation actuelle. | L+R | ✓ |
| daily-vs-formal.stimulus | practiceDrills.ts:440 | Je suis étudiant. | L+R | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| good-daily | Juste · 좋아요 | Oui, 좋아요 exprime bien ton avis au présent poli courant.<br>Dans une conversation ordinaire, 좋다 devient 좋아요 au présent poli courant. 좋습니다 est plus formel, 좋아 est familier et 좋았어요 est au passé. | practiceDrills.ts:399 · [stageId].tsx:292 | ✓ |
| good-daily | Erreur · 좋습니다 | Tu as choisi « 좋습니다 » : 좋습니다 signifie « c'est bien » au présent, mais au registre formel. Ici, avec le serveur, on demande le poli courant 좋아요. | feedback.ts:260 | FR-037 |
| good-daily | Erreur · 좋아 | Tu as choisi « 좋아 » : 좋아 dit bien « c'est bien », mais au registre familier. Pour répondre poliment au serveur, on dit 좋아요. | feedback.ts:261 | FR-038 |
| good-daily | Erreur · 좋았어요 | Tu as choisi « 좋았어요 » : 좋았어요 est poli, mais au passé : « c'était bien ». Ici, tu parles de la proposition actuelle : 좋아요. | feedback.ts:263 | ✓ |
| fine-daily | Juste · 괜찮아요 | Oui, 괜찮아요 répond poliment à la question « ça va ? » au présent.<br>괜찮다 devient 괜찮아요 au présent poli courant. 괜찮습니다 est plus formel, 괜찮아 est familier et 괜찮았어요 parle du passé. | practiceDrills.ts:410 · [stageId].tsx:295 | ✓ |
| fine-daily | Erreur · 괜찮습니다 | Tu as choisi « 괜찮습니다 » : 괜찮습니다 est au présent, mais au registre formel. Avec cette connaissance, utilise le poli courant 괜찮아요. | feedback.ts:267 | ✓ |
| fine-daily | Erreur · 괜찮아 | Tu as choisi « 괜찮아 » : 괜찮아 veut dire « ça va », mais au registre familier. Ici, dans une conversation polie, choisis 괜찮아요. | feedback.ts:269 | ✓ |
| fine-daily | Erreur · 괜찮았어요 | Tu as choisi « 괜찮았어요 » : 괜찮았어요 signifie « ça allait » au passé. On te demande comment tu vas maintenant : 괜찮아요. | feedback.ts:271 | ✓ |
| eat-daily | Juste · 먹어요 | Oui, 먹어요 est le présent poli courant de 먹다.<br>먹다 donne 먹어요 au présent poli courant. 먹습니다 est formel, 먹어 est familier et 먹었어요 est au passé. | practiceDrills.ts:421 · [stageId].tsx:298 | FR-039 |
| eat-daily | Erreur · 먹습니다 | Tu as choisi « 먹습니다 » : 먹습니다 parle de manger au présent, mais au registre formel. Pour cette conversation ordinaire entre collègues, dis 먹어요. | feedback.ts:275 | FR-041 |
| eat-daily | Erreur · 먹어 | Tu as choisi « 먹어 » : 먹어 est le présent au registre familier de 먹다. Ici, la consigne demande le poli courant 먹어요. | feedback.ts:276 | ✓ |
| eat-daily | Erreur · 먹었어요 | Tu as choisi « 먹었어요 » : 먹었어요 veut dire « j'ai mangé » au passé. Ici, tu décris ce que tu manges maintenant : 먹어요. | feedback.ts:278 | ✓ |
| go-daily | Juste · 가요 | Oui, 가요 est le présent poli courant de 가다, sans registre formel.<br>가다 donne 가요 au présent poli courant. 갑니다 est plus formel, 가 est familier et 갔어요 décrit le passé. | practiceDrills.ts:432 · [stageId].tsx:301 | FR-040 |
| go-daily | Erreur · 갑니다 | Tu as choisi « 갑니다 » : 갑니다 est grammatical au présent, mais dans le registre formel. Pour cette conversation polie courante, dis 가요. | feedback.ts:282 | ✓ |
| go-daily | Erreur · 가 | Tu as choisi « 가 » : 가 est une forme au registre familier de 가다. Pour répondre poliment à cette connaissance au présent, choisis 가요. | feedback.ts:283 | ✓ |
| go-daily | Erreur · 갔어요 | Tu as choisi « 갔어요 » : 갔어요 veut dire « je suis allé(e) » au passé. Ici, tu parles d'où tu vas maintenant : 가요. | feedback.ts:285 | FR-042 |
| daily-vs-formal | Juste · 학생이에요. | Oui, 학생이에요 te présente poliment au présent, sans passer au style formel.<br>학생이에요 correspond au présent poli courant. 학생입니다 est formel, 학생이야 familier et 학생이었어요 signifie « j’étais étudiant ». | practiceDrills.ts:443 · [stageId].tsx:304 | ✓ |
| daily-vs-formal | Erreur · 학생입니다. | Tu as choisi « 학생입니다. » : 학생입니다 est grammatical et poli, mais dans le registre formel. Ici, tu te présentes en poli courant : 학생이에요. | feedback.ts:289 | ✓ |
| daily-vs-formal | Erreur · 학생이야. | Tu as choisi « 학생이야. » : 학생이야 signifie « je suis étudiant », mais au registre familier. Ici, tu te présentes poliment : 학생이에요. | feedback.ts:291 | ✓ |
| daily-vs-formal | Erreur · 학생이었어요. | Tu as choisi « 학생이었어요. » : 학생이었어요 est poli, mais au passé : « j'étais étudiant ». Ici, tu es étudiant maintenant : 학생이에요. | feedback.ts:293 | ✓ |

</details>

<a id="v04"></a>
### L04 · Dire ce dont on parle

[Constats de la leçon](#l04) · 5 exercices · 20 réponses contrôlées · 7 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| introduce-topic.title | stages.ts:164 | — | Dire ce dont on parle | H | ✓ |
| introduce-topic.communicativeGoal | stages.ts:165 | — | Se présenter et annoncer son sujet | H | FR-043 |
| introduction | lessonGuides.ts:231 | — | Pour parler de toi, d'aujourd'hui ou d'un objet déjà évoqué, le coréen peut commencer par indiquer le thème : « quant à… ». | G | ✓ |
| mainRule | lessonGuides.ts:233 | — | Utilise 은 après une consonne finale (오늘은, 책은) et 는 après une voyelle (저는, 커피는). Dans ces exercices, le mot est le thème de la discussion ou sert à marquer un contraste. | G | ✓ |
| formula.pattern | lessonGuides.ts:235 | — | nom + 은 (après consonne) / 는 (après voyelle) + commentaire | G | ✓ |
| formula.explanation | lessonGuides.ts:237 | — | Le groupe avec 은/는 indique de quoi tu parles ; la suite apporte l'information. Dans 오늘은 쉬어요, tu peux aussi opposer aujourd'hui aux autres jours. | G | ✓ |
| steps[0].title | lessonGuides.ts:241 | — | Choisis ton thème | G | ✓ |
| steps[0].explanation | lessonGuides.ts:243 | — | Décide ce que tu places au premier plan : moi, aujourd'hui, ce café ou un autre élément déjà connu. | G | ✓ |
| steps[1].title | lessonGuides.ts:246 | — | Regarde la dernière syllabe | G | ✓ |
| steps[1].explanation | lessonGuides.ts:248 | — | Après une consonne finale, ajoute 은. Après une voyelle, ajoute 는. | G | ✓ |
| steps[2].title | lessonGuides.ts:251 | — | Ajoute le commentaire | G | ✓ |
| steps[2].explanation | lessonGuides.ts:253 | — | Dis ensuite ce que tu veux apprendre ou affirmer sur ce thème. La particule ne se traduit pas toujours mot à mot. | G | FR-044 |
| examples[0].french | lessonGuides.ts:259 | 저는 프랑스 사람이에요. | Moi, je suis français. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:261 | 저는 | quant à moi | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:261 | 저는 | thème après voyelle | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:262 | 프랑스 사람 | personne française | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:262 | 프랑스 사람 | identité | G | ✓ |
| examples[0].parts[2].french | lessonGuides.ts:263 | 이에요 | je suis | G | ✓ |
| examples[0].parts[2].role | lessonGuides.ts:263 | 이에요 | copule polie | G | ✓ |
| examples[1].french | lessonGuides.ts:268 | 오늘은 쉬어요. | Aujourd'hui, je me repose. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:270 | 오늘은 | quant à aujourd'hui | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:270 | 오늘은 | thème après consonne | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:271 | 쉬어요 | je me repose | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:271 | 쉬어요 | information sur le thème | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:277 | — | Séparer la particule du nom : 저 는. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:278 | — | Écris le thème et sa particule dans le même bloc : 저는. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:281 | — | Considérer 은/는 comme une traduction automatique de « je » ou « le ». | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:282 | — | La particule indique le thème ; le nom placé devant conserve son propre sens. | G | ✓ |
| memoryTip | lessonGuides.ts:286 | — | 은/는 ouvre un dossier : « à propos de ceci… ». Tout ce qui suit vient remplir ce dossier. | G | FR-045 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| je-vowel | Choisis la particule qui annonce « quant à moi » dans cette présentation. | CONTEXTE<br>Tu te présentes à une nouvelle connaissance : 'Quant à moi, je suis étudiant.<br>PHRASE À COMPLÉTER<br>« 저&#95;&#95; 학생이에요. » | 는 | 저 → moi · 학생 → étudiant |
| today-batchim | Marque explicitement aujourd’hui comme thème contrastif avec 은/는. | CONTEXTE<br>Tu te reposes aujourd’hui, contrairement aux autres jours : tu mets précisément aujourd’hui en contraste.<br>PHRASE À COMPLÉTER<br>« 오늘&#95;&#95; 쉬어요. » | 은 | 오늘 → aujourd’hui |
| coffee-vowel | Marque explicitement le café comme thème contrastif avec 은/는. | CONTEXTE<br>Tu bois d’autres boissons, mais tu veux opposer explicitement le café, que tu ne bois pas.<br>PHRASE À COMPLÉTER<br>« 커피&#95;&#95; 안 마셔요. » | 는 | 커피 → café |
| book-batchim | Reprends le livre comme thème déjà connu ; ne l’annonce pas comme une nouvelle découverte. | CONTEXTE<br>Vous cherchez plusieurs objets. Le livre a déjà été mentionné ; tu précises maintenant où il se trouve.<br>PHRASE À COMPLÉTER<br>« 책&#95;&#95; 여기 있어요. » | 은 | 책 → livre |
| friend-vowel | Reprends ton ami comme thème déjà connu et choisis la particule adaptée à 친구. | CONTEXTE<br>Vous parlez déjà de ton ami : tu précises simplement qu’il est coréen, sans répondre à « qui est coréen ? ».<br>PHRASE À COMPLÉTER<br>« 친구&#95;&#95; 한국 사람이에요. » | 는 | 친구 → ami · 한국 → Corée |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| je-vowel.prompt | practiceDrills.ts:576 | Choisis la particule qui annonce « quant à moi » dans cette présentation. | D+R | ✓ |
| je-vowel.context | practiceDrills.ts:575 | Tu te présentes à une nouvelle connaissance : 'Quant à moi, je suis étudiant. | L+R | FR-046 |
| je-vowel · 저 | vocabularyHints1to9.ts:31 | moi | A | ✓ |
| je-vowel · 학생 | vocabularyHints1to9.ts:32 | étudiant | A | ✓ |
| today-batchim.prompt | practiceDrills.ts:587 | Marque explicitement aujourd’hui comme thème contrastif avec 은/는. | D+R | FR-047 |
| today-batchim.context | practiceDrills.ts:586 | Tu te reposes aujourd’hui, contrairement aux autres jours : tu mets précisément aujourd’hui en contraste. | L+R | FR-053 |
| today-batchim · 오늘 | vocabularyHints1to9.ts:35 | aujourd’hui | A | ✓ |
| coffee-vowel.prompt | practiceDrills.ts:598 | Marque explicitement le café comme thème contrastif avec 은/는. | D+R | FR-049 |
| coffee-vowel.context | practiceDrills.ts:597 | Tu bois d’autres boissons, mais tu veux opposer explicitement le café, que tu ne bois pas. | L+R | FR-048 |
| coffee-vowel · 커피 | practiceDrills.ts:100 | café | A | ✓ |
| book-batchim.prompt | practiceDrills.ts:609 | Reprends le livre comme thème déjà connu ; ne l’annonce pas comme une nouvelle découverte. | D+R | ✓ |
| book-batchim.context | practiceDrills.ts:608 | Vous cherchez plusieurs objets. Le livre a déjà été mentionné ; tu précises maintenant où il se trouve. | L+R | ✓ |
| book-batchim · 책 | vocabularyHints10to19.ts:11 | livre | A | ✓ |
| friend-vowel.prompt | practiceDrills.ts:620 | Reprends ton ami comme thème déjà connu et choisis la particule adaptée à 친구. | D+R | ✓ |
| friend-vowel.context | practiceDrills.ts:619 | Vous parlez déjà de ton ami : tu précises simplement qu’il est coréen, sans répondre à « qui est coréen ? ». | L+R | FR-054 |
| friend-vowel · 친구 | vocabularyHints1to9.ts:12 | ami | A | ✓ |
| friend-vowel · 한국 | vocabularyHints1to9.ts:13 | Corée | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| je-vowel | Juste · 는 | Oui, 저 se termine par une voyelle : 저는 annonce naturellement « quant à moi ».<br>Dans 저&#95;&#95; 학생이에요, tu te présentes en faisant de 저 le thème. 저 finit par une voyelle : attache 는 pour former 저는 학생이에요. | practiceDrills.ts:573 · [stageId].tsx:275 | ✓ |
| je-vowel | Erreur · 은 | Tu as choisi « 은 » : 저 finit par la voyelle ㅓ : 은 suit une consonne finale, donc « 저은 » ne convient pas. Pour dire « quant à moi », écris 저는 학생이에요. | feedback.ts:328 | ✓ |
| je-vowel | Erreur · 를 | Tu as choisi « 를 » : 를 est une particule d’objet, mais 학생이에요 identifie la personne sans action sur elle. « 저를 학생이에요 » ne convient pas : dis 저는 학생이에요. | feedback.ts:329 | ✓ |
| je-vowel | Erreur · 가 | Tu as choisi « 가 » : 가 marque le sujet ; avec 저, on forme 제가 (et non « 저가 »). Ici, tu te présentes en posant « moi » comme thème, donc 저는 학생이에요. | feedback.ts:330 | ✓ |
| today-batchim | Juste · 은 | Oui, 오늘 se termine par ㄹ : 오늘은 souligne le contraste avec les autres jours.<br>오늘 finit par le 받침 ㄹ : pour opposer aujourd’hui aux autres jours, marque le thème avec 은, soit 오늘은 쉬어요. | practiceDrills.ts:584 · [stageId].tsx:278 | ✓ |
| today-batchim | Erreur · 는 | Tu as choisi « 는 » : 오늘 finit par la consonne ㄹ (받침). 는 suit une voyelle : « 오늘는 » ne convient pas. Pour opposer aujourd’hui aux autres jours, dis 오늘은 쉬어요. | feedback.ts:333 | ✓ |
| today-batchim | Erreur · 을 | Tu as choisi « 을 » : 을 marque normalement l’objet d’une action. Ici, tu ne fais pas quelque chose à « aujourd’hui » : tu le mets en contraste avec les autres jours. Dis 오늘은 쉬어요. | feedback.ts:334 | FR-051 |
| today-batchim | Erreur · 이 | Tu as choisi « 이 » : 이 marque le sujet. Avec « 오늘이 쉬어요 », tu attribuerais l’action de se reposer au jour lui-même. Ici, c’est toi qui te reposes aujourd’hui : 오늘은 쉬어요. | feedback.ts:335 | ✓ |
| coffee-vowel | Juste · 는 | Oui, 커피는 met le café en contraste avec les autres boissons.<br>커피 finit par la voyelle ㅣ : 는 forme 커피는. Cette particule souligne le contraste avec les autres boissons que tu peux boire. | practiceDrills.ts:595 · [stageId].tsx:281 | ✓ |
| coffee-vowel | Erreur · 은 | Tu as choisi « 은 » : 커피 finit par la voyelle ㅣ : 은 suit une consonne finale. Pour marquer le contraste entre le café et les autres boissons, dis 커피는 안 마셔요. | feedback.ts:338 | ✓ |
| coffee-vowel | Erreur · 를 | Tu as choisi « 를 » : 를 est une particule d’objet : « 커피를 안 마셔요 » est une phrase correcte, mais elle ne marque pas le contraste demandé avec les autres boissons. Ici : 커피는 안 마셔요. | feedback.ts:339 | ✓ |
| coffee-vowel | Erreur · 가 | Tu as choisi « 가 » : 가 marque le sujet : « 커피가 안 마셔요 » ferait du café celui qui ne boit pas. Ici, tu parles du café que toi, tu ne bois pas, en contraste : 커피는 안 마셔요. | feedback.ts:340 | ✓ |
| book-batchim | Juste · 은 | Oui, 책은 reprend le livre déjà évoqué comme thème, sans le présenter comme une découverte.<br>책 finit par le 받침 ㄱ et reprend le livre déjà évoqué : 책은 여기 있어요 signifie « quant au livre, il est ici ». | practiceDrills.ts:606 · [stageId].tsx:284 | FR-055 |
| book-batchim | Erreur · 는 | Tu as choisi « 는 » : 책 finit par ㄱ (받침) : la particule de thème est 은 et non 는. Pour reprendre le livre déjà mentionné : 책은 여기 있어요. | feedback.ts:343 | ✓ |
| book-batchim | Erreur · 을 | Tu as choisi « 을 » : 을 marque un objet direct, mais 있어요 indique ici où le livre se trouve. « 책을 여기 있어요 » ne convient pas ; le livre déjà connu est le thème : 책은 여기 있어요. | feedback.ts:344 | ✓ |
| book-batchim | Erreur · 이 | Tu as choisi « 이 » : « 책이 여기 있어요 » est grammatical : 이 présente le livre comme information nouvelle ou mise en avant. Ici, vous parliez déjà de ce livre ; reprends-le comme thème : 책은 여기 있어요. | feedback.ts:345 | ✓ |
| friend-vowel | Juste · 는 | Oui, 친구는 reprend ton ami comme thème déjà connu dans la conversation.<br>친구 finit par la voyelle ㅜ. Comme vous parlez déjà de ton ami, 친구는 한국 사람이에요 reprend ce thème ; 친구가 focaliserait plutôt « qui est coréen ? ». | practiceDrills.ts:617 · [stageId].tsx:287 | FR-050 |
| friend-vowel | Erreur · 은 | Tu as choisi « 은 » : 친구 finit par la voyelle ㅜ. 은 s’utilise après une consonne finale ; pour reprendre ton ami comme thème, dis 친구는 한국 사람이에요. | feedback.ts:348 | ✓ |
| friend-vowel | Erreur · 를 | Tu as choisi « 를 » : 를 marquerait un objet direct, alors que 한국 사람이에요 décrit l’identité de ton ami, sans action exercée sur lui. Ici, dis 친구는 한국 사람이에요. | feedback.ts:349 | ✓ |
| friend-vowel | Erreur · 가 | Tu as choisi « 가 » : « 친구가 한국 사람이에요 » est grammatical si tu soulignes « qui est coréen ? ». Ici, vous parlez déjà de ton ami : pour ajouter une information à ce thème, dis 친구는 한국 사람이에요. | feedback.ts:350 | FR-052 |

</details>

<a id="v05"></a>
### L05 · Montrer et identifier

[Constats de la leçon](#l05) · 5 exercices · 20 réponses contrôlées · 5 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| demonstratives.title | stages.ts:186 | — | Montrer et identifier | H | ✓ |
| demonstratives.communicativeGoal | stages.ts:187 | — | Désigner un objet proche ou éloigné | H | ✓ |
| introduction | lessonGuides.ts:291 | — | Au magasin, tu peux montrer un objet dans ta main, près de la vendeuse ou loin de vous deux. Le mot choisi dépend de cette position. | G | ✓ |
| mainRule | lessonGuides.ts:293 | — | Du point de vue de celui qui parle, utilise 이 pour l'objet près de toi, 그 pour l'objet près de l'autre personne et 저 pour celui qui est loin de vous deux. | G | ✓ |
| formula.pattern | lessonGuides.ts:295 | — | 이 / 그 / 저 + nom  ·  이거 / 그거 / 저거 (sans nom) | G | ✓ |
| formula.explanation | lessonGuides.ts:297 | — | Place 이, 그 ou 저 devant un nom : 이 가방, 그 신발, 저 건물. Sans nom, choisis 이거, 그거 ou 저거 ; 저기 désigne un lieu, pas un objet. | G | ✓ |
| steps[0].title | lessonGuides.ts:301 | — | Situe la chose | G | ✓ |
| steps[0].explanation | lessonGuides.ts:303 | — | Quand tu parles, prends ton propre point de vue : 이 pour ce que tu tiens, 그 pour ce qui est près de la personne en face et 저 pour ce qui est éloigné des deux. | G | FR-056 |
| steps[1].title | lessonGuides.ts:306 | — | Regarde si le nom est dit | G | FR-068 |
| steps[1].explanation | lessonGuides.ts:308 | — | Si le nom suit, garde 이/그/저. S'il est remplacé par « cette chose », choisis 이거/그거/저거. | G | ✓ |
| steps[2].title | lessonGuides.ts:311 | — | Complète normalement | G | FR-057 |
| steps[2].explanation | lessonGuides.ts:313 | — | Ajoute ensuite la question ou l'identification, souvent avec 뭐예요? ou 이에요/예요. | G | FR-058 |
| examples[0].french | lessonGuides.ts:319 | 이거 뭐예요? | Qu'est-ce que cet objet-ci ? | G | FR-059 |
| examples[0].parts[0].french | lessonGuides.ts:321 | 이거 | cette chose-ci | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:321 | 이거 | près de moi | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:322 | 뭐예요? | qu'est-ce que c'est ? | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:322 | 뭐예요? | question | G | ✓ |
| examples[1].french | lessonGuides.ts:327 | 저 가방이에요. | C'est ce sac là-bas. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:329 | 저 | ce… là-bas | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:329 | 저 | loin des deux | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:330 | 가방이에요 | c'est un sac | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:330 | 가방이에요 | nom + copule | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:336 | — | Dire 이 가방 pour montrer un sac loin de tout le monde. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:337 | — | Pour une chose éloignée des deux personnes, choisis 저 가방. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:340 | — | Employer 이거 devant un nom, comme 이거 가방. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:341 | — | 이거 remplace déjà le nom ; dis 이 가방 ou 이거. | G | ✓ |
| memoryTip | lessonGuides.ts:345 | — | Trace trois halos : 이 ici avec moi, 그 de ton côté, 저 là-bas au loin. | G | FR-060 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| this-bag | Complète devant 가방 avec le déterminant qui désigne ce sac-ci. | CONTEXTE<br>Tu montres un sac que tu tiens dans ta main. Tu en parles pour la première fois.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 가방이에요. » | 이 | 가방 → sac |
| that-shoes | Choisis le déterminant devant 신발 pour désigner ces chaussures-là. | CONTEXTE<br>Dans un magasin, les chaussures sont juste à côté de la vendeuse, loin de toi. Vous les désignez pour la première fois.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 신발이에요. » | 그 | 신발 → chaussures |
| far-building | Complète devant 건물 avec le déterminant qui montre ce bâtiment éloigné. | CONTEXTE<br>Tu montres pour la première fois un bâtiment très loin de vous deux, au bout de la rue.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 건물이에요. » | 저 | 건물 → bâtiment |
| this-object-pronoun | Complète la question avec le pronom qui désigne cet objet-ci. | CONTEXTE<br>Tu montres dans ta main un objet dont vous n’aviez pas encore parlé et tu demandes ce que c’est.<br>QUESTION À COMPLÉTER<br>« &#95;&#95; 뭐예요? » | 이거 | 뭐 → quoi |
| far-object-pronoun | Complète la question avec le pronom qui désigne cet objet éloigné. | CONTEXTE<br>Tu montres un objet bien visible, loin de vous deux, derrière une vitrine. Vous n’en avez pas encore parlé.<br>QUESTION À COMPLÉTER<br>« &#95;&#95; 뭐예요? » | 저거 | 뭐 → quoi |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| this-bag.prompt | practiceDrills.ts:460 | Complète devant 가방 avec le déterminant qui désigne ce sac-ci. | D+R | ✓ |
| this-bag.context | practiceDrills.ts:459 | Tu montres un sac que tu tiens dans ta main. Tu en parles pour la première fois. | L+R | ✓ |
| this-bag · 가방 | vocabularyHints1to9.ts:38 | sac | A | ✓ |
| that-shoes.prompt | practiceDrills.ts:471 | Choisis le déterminant devant 신발 pour désigner ces chaussures-là. | D+R | ✓ |
| that-shoes.context | practiceDrills.ts:470 | Dans un magasin, les chaussures sont juste à côté de la vendeuse, loin de toi. Vous les désignez pour la première fois. | L+R | ✓ |
| that-shoes · 신발 | vocabularyHints1to9.ts:41 | chaussures | A | ✓ |
| far-building.prompt | practiceDrills.ts:482 | Complète devant 건물 avec le déterminant qui montre ce bâtiment éloigné. | D+R | ✓ |
| far-building.context | practiceDrills.ts:481 | Tu montres pour la première fois un bâtiment très loin de vous deux, au bout de la rue. | L+R | ✓ |
| far-building · 건물 | vocabularyHints1to9.ts:44 | bâtiment | A | ✓ |
| this-object-pronoun.prompt | practiceDrills.ts:493 | Complète la question avec le pronom qui désigne cet objet-ci. | D+R | ✓ |
| this-object-pronoun.context | practiceDrills.ts:492 | Tu montres dans ta main un objet dont vous n’aviez pas encore parlé et tu demandes ce que c’est. | L+R | ✓ |
| this-object-pronoun · 뭐 | vocabularyHints1to9.ts:47 | quoi | A | ✓ |
| far-object-pronoun.prompt | practiceDrills.ts:504 | Complète la question avec le pronom qui désigne cet objet éloigné. | D+R | ✓ |
| far-object-pronoun.context | practiceDrills.ts:503 | Tu montres un objet bien visible, loin de vous deux, derrière une vitrine. Vous n’en avez pas encore parlé. | L+R | ✓ |
| far-object-pronoun · 뭐 | vocabularyHints1to9.ts:50 | quoi | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| this-bag | Juste · 이 | Oui, 이 가방 désigne le sac tout près de toi : 이 est le déterminant adapté.<br>이 se place devant un nom proche de la personne qui parle : ce sac, dans ta main, est 이 가방. 그 ou 저 changeraient la distance désignée. | practiceDrills.ts:457 · [stageId].tsx:258 | FR-061 |
| this-bag | Erreur · 그 | Tu as choisi « 그 » : 그 가방 désignerait plutôt un sac près de ton interlocuteur ou déjà mentionné. Tu montres ici le sac dans ta main, pour la première fois : 이 가방이에요. | feedback.ts:385 | ✓ |
| this-bag | Erreur · 저 | Tu as choisi « 저 » : 저 가방 viserait un sac loin de vous deux. Mais celui-ci est dans ta main : pour le nom 가방, choisis 이 가방이에요. | feedback.ts:386 | ✓ |
| this-bag | Erreur · 거기 | Tu as choisi « 거기 » : 거기 désigne un endroit proche de ton interlocuteur, pas un déterminant devant 가방. Pour le sac que tu tiens, dis 이 가방이에요. | feedback.ts:387 | FR-064 |
| that-shoes | Juste · 그 | Oui, 그 신발 désigne les chaussures proches de la vendeuse.<br>그 se place devant un nom proche de ton interlocutrice : les chaussures sont près de la vendeuse, donc 그 신발. 이 viserait près de toi, 저 loin de vous deux. | practiceDrills.ts:468 · [stageId].tsx:261 | FR-062 |
| that-shoes | Erreur · 이 | Tu as choisi « 이 » : 이 신발 désignerait des chaussures près de toi. Ici, elles sont près de la vendeuse, ton interlocutrice : 그 신발이에요. | feedback.ts:390 | ✓ |
| that-shoes | Erreur · 저 | Tu as choisi « 저 » : 저 신발 viserait des chaussures loin de vous deux. Celles de la question sont à côté de la vendeuse : 그 신발이에요. | feedback.ts:391 | ✓ |
| that-shoes | Erreur · 거기 | Tu as choisi « 거기 » : 거기 signifie « là, près de l'autre » pour un lieu ; il ne se place pas comme déterminant devant 신발. Ici : 그 신발이에요. | feedback.ts:392 | ✓ |
| far-building | Juste · 저 | Oui, 저 건물 montre le bâtiment éloigné de vous deux.<br>저 est le déterminant à placer devant un nom éloigné des deux personnes : 저 건물. 저기 désignerait plutôt un endroit là-bas, pas directement ce bâtiment. | practiceDrills.ts:479 · [stageId].tsx:264 | FR-063 |
| far-building | Erreur · 이 | Tu as choisi « 이 » : 이 건물 désignerait un bâtiment près de toi. Celui dont vous parlez est au loin, loin de vous deux : 저 건물이에요. | feedback.ts:395 | FR-069 |
| far-building | Erreur · 그 | Tu as choisi « 그 » : 그 건물 pourrait désigner un bâtiment déjà évoqué ou proche de l'autre personne. Ici, il est loin de vous deux et nouveau : 저 건물이에요. | feedback.ts:396 | FR-065 |
| far-building | Erreur · 저기 | Tu as choisi « 저기 » : 저기 signifie « là-bas » et désigne un lieu. Devant le nom 건물, il faut le déterminant 저 : 저 건물이에요. | feedback.ts:397 | ✓ |
| this-object-pronoun | Juste · 이거 | Oui, 이거 pointe directement l'objet que tu tiens, sans ajouter de nom.<br>이거 désigne directement l’objet que tu tiens : 이거 뭐예요? (« Cet objet-ci, c’est quoi ? »). On n’ajoute aucun nom après 이거. | practiceDrills.ts:490 · [stageId].tsx:267 | ✓ |
| this-object-pronoun | Erreur · 그거 | Tu as choisi « 그거 » : 그거 pourrait désigner un objet près de l'autre personne ou déjà évoqué. Tu tiens cet objet nouveau dans ta main : 이거 뭐예요? | feedback.ts:400 | FR-066 |
| this-object-pronoun | Erreur · 저거 | Tu as choisi « 저거 » : 저거 désigne un objet loin de vous deux. Mais l'objet est dans ta main, tout près : 이거 뭐예요? | feedback.ts:401 | ✓ |
| this-object-pronoun | Erreur · 거기 | Tu as choisi « 거기 » : 거기 désigne un lieu près de l'autre personne. « 거기 뭐예요? » interrogerait plutôt ce qui se trouve là ; ici, tu demandes ce qu'est l'objet dans ta main : 이거 뭐예요? | feedback.ts:402 | ✓ |
| far-object-pronoun | Juste · 저거 | Oui, 저거 désigne directement l'objet loin de vous deux, et non le lieu.<br>저거 pointe un objet éloigné de vous deux : 저거 뭐예요? (« Cet objet là-bas, c’est quoi ? »). 저기 désigne plutôt l’endroit là-bas. | practiceDrills.ts:501 · [stageId].tsx:270 | ✓ |
| far-object-pronoun | Erreur · 이거 | Tu as choisi « 이거 » : 이거 désigne un objet tout près de toi. Or celui-ci est loin de vous deux, derrière la vitrine : 저거 뭐예요? | feedback.ts:405 | ✓ |
| far-object-pronoun | Erreur · 그거 | Tu as choisi « 그거 » : 그거 désignerait plutôt un objet près de l'autre personne ou déjà évoqué. Celui-ci est nouveau et loin de vous deux : 저거 뭐예요? | feedback.ts:406 | FR-067 |
| far-object-pronoun | Erreur · 저기 | Tu as choisi « 저기 » : 저기 signifie « là-bas », pour un endroit. « 저기 뭐예요? » peut être naturel pour demander ce qu'il y a là-bas ; ici, tu désignes cet objet précis : 저거 뭐예요? | feedback.ts:407 | ✓ |

</details>

<a id="v06"></a>
### L06 · Demander qui ou quoi

[Constats de la leçon](#l06) · 5 exercices · 20 réponses contrôlées · 4 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| nominal-questions.title | stages.ts:203 | — | Demander qui ou quoi | H | FR-071 |
| nominal-questions.communicativeGoal | stages.ts:204 | — | Identifier une personne, une chose ou une quantité | H | ✓ |
| introduction | lessonGuides.ts:350 | — | Au restaurant ou dans un magasin, tu peux demander ce qu'est un objet, qui est une personne ou combien il en faut. | G | ✓ |
| mainRule | lessonGuides.ts:352 | — | Choisis 뭐 pour « quoi », 누구 pour « qui » et 몇 pour « combien ». Pour compter, mets 몇 devant le mot adapté : 몇 명 (personnes) ou 몇 장 (billets, feuilles). | G | FR-072 |
| formula.pattern | lessonGuides.ts:354 | — | quoi : 뭐 · qui : 누구 · combien : 몇 + 명/장 | G | ✓ |
| formula.explanation | lessonGuides.ts:356 | — | Le mot interrogatif garde la place de l'information cherchée : 이거 뭐예요? ; 저 사람은 누구예요? ; 몇 명이에요? La terminaison reste polie. | G | ✓ |
| steps[0].title | lessonGuides.ts:360 | — | Identifie l'inconnue | G | FR-086 |
| steps[0].explanation | lessonGuides.ts:362 | — | Choisis 뭐/무엇 pour une chose, 누구 pour une personne et 몇 pour demander combien. | G | FR-073 |
| steps[1].title | lessonGuides.ts:365 | — | Garde sa place naturelle | G | ✓ |
| steps[1].explanation | lessonGuides.ts:367 | — | Insère le mot interrogatif là où se trouverait la réponse dans la phrase affirmative. | G | ✓ |
| steps[2].title | lessonGuides.ts:370 | — | Termine poliment | G | ✓ |
| steps[2].explanation | lessonGuides.ts:372 | — | Conserve la terminaison adaptée, par exemple 예요/이에요, puis marque la question par l'intonation et le point d'interrogation. | G | ✓ |
| examples[0].french | lessonGuides.ts:378 | 누구예요? | Qui est cette personne ? | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:380 | 누구 | qui | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:380 | 누구 | personne inconnue | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:381 | 예요? | est-ce ? | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:381 | 예요? | copule polie | G | ✓ |
| examples[1].french | lessonGuides.ts:386 | 몇 명이에요? | Combien de personnes êtes-vous ? | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:388 | 몇 | combien | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:388 | 몇 | quantité inconnue | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:389 | 명 | personnes | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:389 | 명 | classificateur | G | ✓ |
| examples[1].parts[2].french | lessonGuides.ts:390 | 이에요? | est-ce ? | G | FR-074 |
| examples[1].parts[2].role | lessonGuides.ts:390 | 이에요? | copule polie | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:396 | — | Placer systématiquement le mot interrogatif au tout début comme en français. | G | FR-075 |
| commonMistakes[0].correction | lessonGuides.ts:397 | — | Place-le dans le bloc que la réponse viendrait remplacer. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:400 | — | Employer 몇 seul pour compter des personnes ou des billets. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:401 | — | Ajoute le classificateur adapté : 몇 명 pour les personnes, 몇 장 pour les billets. | G | ✓ |
| memoryTip | lessonGuides.ts:405 | — | Construis d'abord la réponse, puis remplace seulement le morceau inconnu par 뭐, 누구 ou 몇. | G | FR-076 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| what-object | Complète la question pour demander ce qu’est cet objet. | CONTEXTE<br>Au magasin, on te montre un objet inconnu, pas une personne ni une photo. Tu veux savoir ce que c’est.<br>PHRASE À COMPLÉTER<br>« 이거 &#95;&#95;예요? » | 뭐 | 이거 → ceci |
| who-person | Complète la question pour demander qui est cette personne. | CONTEXTE<br>Tu vois une personne inconnue et tu demandes poliment son identité, pas son emplacement ni son métier.<br>PHRASE À COMPLÉTER<br>« 저 사람은 &#95;&#95;예요? » | 누구 | 사람 → personne |
| how-many-people | Choisis le mot pour demander un nombre de personnes devant 명. | CONTEXTE<br>Tu organises une sortie avec une connaissance. Tu lui demandes poliment combien de personnes viennent dans son groupe.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 명이에요? » | 몇 | — |
| how-many-tickets | Choisis le mot pour demander un nombre de billets devant 장. | CONTEXTE<br>Tu prépares une commande de billets avec une connaissance. Tu veux connaître la quantité de billets, pas leur prix.<br>PHRASE À COMPLÉTER<br>« 표 &#95;&#95; 장이에요? » | 몇 | 표 → ticket |
| what-food | Complète la question pour demander ce que ton ami mange. | CONTEXTE<br>Ton ami mange quelque chose. Tu veux savoir quel aliment il mange, pas où il mange ni combien de portions.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 먹어요? » | 뭐 | 먹어요 → manger |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| what-object.prompt | practiceDrills.ts:518 | Complète la question pour demander ce qu’est cet objet. | D+R | ✓ |
| what-object.context | practiceDrills.ts:517 | Au magasin, on te montre un objet inconnu, pas une personne ni une photo. Tu veux savoir ce que c’est. | L+R | ✓ |
| what-object · 이거 | vocabularyHints1to9.ts:53 | ceci | A | ✓ |
| who-person.prompt | practiceDrills.ts:529 | Complète la question pour demander qui est cette personne. | D+R | ✓ |
| who-person.context | practiceDrills.ts:528 | Tu vois une personne inconnue et tu demandes poliment son identité, pas son emplacement ni son métier. | L+R | ✓ |
| who-person · 사람 | vocabularyHints1to9.ts:56 | personne | A | ✓ |
| how-many-people.prompt | practiceDrills.ts:540 | Choisis le mot pour demander un nombre de personnes devant 명. | D+R | FR-078 |
| how-many-people.context | practiceDrills.ts:539 | Tu organises une sortie avec une connaissance. Tu lui demandes poliment combien de personnes viennent dans son groupe. | L+R | ✓ |
| how-many-tickets.prompt | practiceDrills.ts:551 | Choisis le mot pour demander un nombre de billets devant 장. | D+R | FR-080 |
| how-many-tickets.context | practiceDrills.ts:550 | Tu prépares une commande de billets avec une connaissance. Tu veux connaître la quantité de billets, pas leur prix. | L+R | ✓ |
| how-many-tickets · 표 | vocabularyHints1to9.ts:59 | ticket | A | FR-087 |
| what-food.prompt | practiceDrills.ts:562 | Complète la question pour demander ce que ton ami mange. | D+R | ✓ |
| what-food.context | practiceDrills.ts:561 | Ton ami mange quelque chose. Tu veux savoir quel aliment il mange, pas où il mange ni combien de portions. | L+R | ✓ |
| what-food · 먹어요 | vocabularyHints1to9.ts:62 | manger | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| what-object | Juste · 뭐 | Oui, 뭐 demande la nature de l’objet dans 이거 뭐예요?.<br>이거 뭐예요? demande la nature de l’objet montré : 뭐 signifie « quoi ». 누구 demanderait une personne, 몇 une quantité et 어디 un lieu. | practiceDrills.ts:515 · [stageId].tsx:241 | FR-081 |
| what-object | Erreur · 누구 | Tu as choisi « 누구 » : 누구 demande l’identité d’une personne : avec une photo de quelqu’un, la question pourrait avoir un sens. Ici, tu regardes un objet inconnu : 이거 뭐예요? | feedback.ts:443 | ✓ |
| what-object | Erreur · 몇 | Tu as choisi « 몇 » : 몇 sert à demander un nombre, souvent devant un compteur comme 개. « 이거 몇예요? » ne demande pas naturellement la nature de l’objet : 이거 뭐예요? | feedback.ts:444 | FR-070 |
| what-object | Erreur · 어디 | Tu as choisi « 어디 » : 어디 sert à demander un lieu. « 이거 어디예요? » pourrait viser l’endroit montré sur une image ; ici, tu veux savoir ce qu’est cet objet : 이거 뭐예요? | feedback.ts:445 | ✓ |
| who-person | Juste · 누구 | Oui, 누구 demande l’identité de la personne, et non son emplacement.<br>저 사람은 누구예요? demande l’identité de cette personne : 누구 signifie « qui ». 뭐 demanderait plutôt ce qu’est une chose, 몇 une quantité et 어디 un lieu. | practiceDrills.ts:526 · [stageId].tsx:244 | ✓ |
| who-person | Erreur · 뭐 | Tu as choisi « 뭐 » : 뭐 interroge sur une chose ou une catégorie. À propos d’une personne, il pourrait demander son métier, avec une autre formulation ; ici, tu veux son identité : 저 사람은 누구예요? | feedback.ts:448 | ✓ |
| who-person | Erreur · 몇 | Tu as choisi « 몇 » : 몇 demande un nombre. Pour l’âge, on pourrait dire 몇 살이에요?, mais pas pour identifier cette personne : 저 사람은 누구예요? | feedback.ts:449 | ✓ |
| who-person | Erreur · 어디 | Tu as choisi « 어디 » : 어디 demande un lieu. Pour demander où se trouve cette personne, on dirait 어디에 있어요? Ici, tu veux savoir qui elle est : 저 사람은 누구예요? | feedback.ts:450 | ✓ |
| how-many-people | Juste · 몇 | Oui, 몇 vient devant le compteur 명 pour demander un nombre de personnes.<br>몇 명이에요? demande le nombre de personnes. 몇 signifie « combien » et précède 명, le compteur courant des personnes. | practiceDrills.ts:537 · [stageId].tsx:247 | FR-077, FR-082 |
| how-many-people | Erreur · 뭐 | Tu as choisi « 뭐 » : 뭐 veut dire « quoi », pas « combien ». Devant le compteur de personnes 명, il faut 몇 pour demander la taille du groupe : 몇 명이에요? | feedback.ts:453 | FR-083 |
| how-many-people | Erreur · 누구 | Tu as choisi « 누구 » : 누구 demande qui est une personne, pas combien de personnes viennent. Pour compter le groupe avec 명, utilise 몇 : 몇 명이에요? | feedback.ts:454 | ✓ |
| how-many-people | Erreur · 얼마 | Tu as choisi « 얼마 » : 얼마 sert notamment à demander un prix ou un montant ; « 얼마 명 » ne se dit pas pour compter un groupe. Ici : 몇 명이에요? | feedback.ts:455 | ✓ |
| how-many-tickets | Juste · 몇 | Oui, 몇 précède 장 pour compter les billets, et non demander leur prix.<br>표 몇 장이에요? porte sur le nombre de billets : 몇 est placé devant 장, le compteur utilisé ici pour les billets. Pour le prix, on demanderait plutôt 표 얼마예요? | practiceDrills.ts:548 · [stageId].tsx:250 | FR-079 |
| how-many-tickets | Erreur · 뭐 | Tu as choisi « 뭐 » : 뭐 demanderait « quoi », pas le nombre de billets. Comme 장 compte les billets, mets 몇 devant : 표 몇 장이에요? | feedback.ts:458 | ✓ |
| how-many-tickets | Erreur · 누구 | Tu as choisi « 누구 » : 누구 demande « qui », par exemple à qui appartient quelque chose. Ici, tu vérifies la quantité avec le compteur 장 : 표 몇 장이에요? | feedback.ts:459 | FR-084 |
| how-many-tickets | Erreur · 얼마 | Tu as choisi « 얼마 » : 얼마 convient pour demander un prix : 표 얼마예요? Mais « 얼마 장 » ne compte pas les billets. Ici, on demande le nombre : 표 몇 장이에요? | feedback.ts:460 | ✓ |
| what-food | Juste · 뭐 | Oui, 뭐 demande quel aliment ton ami mange, pas où ni combien.<br>뭐 먹어요? demande quel aliment la personne mange. 뭐 fonctionne ici comme « quoi » ; pour demander où elle mange, on dirait 어디에서 먹어요? | practiceDrills.ts:559 · [stageId].tsx:253 | ✓ |
| what-food | Erreur · 누구 | Tu as choisi « 누구 » : 누구 demande « qui » ; pour demander qui mange, on dirait 누가 먹어요? Tu veux identifier l’aliment, pas la personne : 뭐 먹어요? | feedback.ts:463 | ✓ |
| what-food | Erreur · 몇 | Tu as choisi « 몇 » : 몇 demande un nombre, mais il faudrait un compteur, par exemple 몇 개 먹어요? Ici, tu demandes quel aliment ton ami mange : 뭐 먹어요? | feedback.ts:464 | FR-085 |
| what-food | Erreur · 어디 | Tu as choisi « 어디 » : 어디 demande « où ». Pour demander le lieu du repas, on dirait 어디에서 먹어요? Ici, tu demandes ce qu’il mange : 뭐 먹어요? | feedback.ts:465 | ✓ |

</details>

<a id="v07"></a>
### L07 · Dire ce qui existe

[Constats de la leçon](#l07) · 10 exercices · 40 réponses contrôlées · 11 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| existence.title | stages.ts:237 | — | Dire ce qui existe | H | ✓ |
| existence.communicativeGoal | stages.ts:238 | — | Dire qu’une chose existe ou manque | H | FR-089 |
| introduction | lessonGuides.ts:410 | — | Pour dire qu'un menu est disponible ou que tu n'as pas le temps, utilise 있어요 ou 없어요. Tu vas aussi apprendre à marquer ce qui existe ou arrive. | G | ✓ |
| mainRule | lessonGuides.ts:412 | — | Attache 이 après une consonne finale (시간이, 책이) et 가 après une voyelle (메뉴가, 버스가). Utilise 있어요 si quelque chose est présent, 없어요 s'il manque. | G | FR-090 |
| formula.pattern | lessonGuides.ts:414 | — | nom + 이/가 + 있어요 / 없어요 | G | ✓ |
| formula.explanation | lessonGuides.ts:416 | — | 이/가 marque aussi ce qui arrive : 버스가 와요 (le bus arrive). Pour nier une identité, emploie 아니에요, pas 없어요. | G | FR-091 |
| steps[0].title | lessonGuides.ts:420 | — | Nomme ce qui compte | G | FR-092 |
| steps[0].explanation | lessonGuides.ts:422 | — | Repère la personne, la chose, le temps ou le service dont tu veux signaler la présence ou l'absence. | G | ✓ |
| steps[1].title | lessonGuides.ts:425 | — | Marque avec 이/가 | G | FR-093 |
| steps[1].explanation | lessonGuides.ts:427 | — | Ajoute 이 après une consonne finale et 가 après une voyelle pour présenter l'élément qui existe ou manque. | G | ✓ |
| steps[2].title | lessonGuides.ts:430 | — | Choisis présence ou absence | G | ✓ |
| steps[2].explanation | lessonGuides.ts:432 | — | Termine par 있어요 si l'élément est là ou disponible, et par 없어요 s'il ne l'est pas. | G | ✓ |
| examples[0].french | lessonGuides.ts:438 | 채식 메뉴가 있어요? | Y a-t-il un menu végétarien ? | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:440 | 채식 메뉴가 | un menu végétarien | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:440 | 채식 메뉴가 | élément recherché | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:441 | 있어요? | y en a-t-il ? | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:441 | 있어요? | existence | G | ✓ |
| examples[1].french | lessonGuides.ts:446 | 시간이 없어요. | Je n'ai pas le temps. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:448 | 시간이 | du temps | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:448 | 시간이 | élément absent | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:449 | 없어요 | il n'y en a pas | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:449 | 없어요 | absence | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:455 | — | Traduire « avoir » mot à mot avec une structure française. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:456 | — | Pense plutôt : « du temps existe / n'existe pas » dans la situation. | G | FR-094 |
| commonMistakes[1].mistake | lessonGuides.ts:459 | — | Employer 없어요 pour nier une identité, alors que la chose est bien présente. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:460 | — | Pour dire « ce n'est pas du café », emploie 아니에요 ; 없어요 signifie « il n'y en a pas ». | G | ✓ |
| memoryTip | lessonGuides.ts:464 | — | Pose une question très concrète à la scène : « Est-ce que cet élément est là ? » 있어요 oui, 없어요 non. | G | FR-095 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| rain-vowel | Complète cette annonce neutre avec la particule de sujet. | CONTEXTE<br>En regardant dehors, tu annonces simplement qu’il pleut maintenant, sans opposer la pluie à une autre météo.<br>PHRASE À COMPLÉTER<br>« 비&#95;&#95; 와요. » | 가 | 비 → pluie |
| menu-available | Complète la question pour demander si ce menu est disponible. | CONTEXTE<br>Au restaurant, tu demandes de façon neutre si un menu végétarien est proposé, sans présupposer qu’il manque.<br>QUESTION À COMPLÉTER<br>« 채식 메뉴가 &#95;&#95;? » | 있어요 | 채식 메뉴 → menu végétarien |
| time-batchim | Complète pour dire « je n’ai pas le temps » sans contraste. | CONTEXTE<br>On te demande si tu as le temps. Tu réponds simplement que non, sans opposer le temps à d’autres choses.<br>PHRASE À COMPLÉTER<br>« 시간&#95;&#95; 없어요. » | 이 | 시간 → temps |
| menu-unavailable | Complète la réponse qui annonce l’absence de ce menu. | CONTEXTE<br>Le serveur t’explique qu’aucun menu végétarien n’est disponible aujourd’hui.<br>PHRASE À COMPLÉTER<br>« 채식 메뉴가 &#95;&#95;. » | 없어요 | 채식 메뉴 → menu végétarien |
| bus-vowel | Présente le bus comme nouvelle information avec la particule de sujet. | CONTEXTE<br>Quelqu’un demande « Qu’est-ce qui arrive ? ». Tu identifies le bus comme réponse nouvelle, sans le comparer à un autre véhicule.<br>PHRASE À COMPLÉTER<br>« 버스&#95;&#95; 와요. » | 가 | 버스 → bus |
| time-have | Complète pour dire que tu as le temps. | CONTEXTE<br>Une connaissance te demande si tu peux venir. Tu confirmes que tu as du temps disponible.<br>PHRASE À COMPLÉTER<br>« 시간이 &#95;&#95;. » | 있어요 | 시간 → temps |
| book-batchim | Présente le livre comme information nouvelle, sans contraste. | CONTEXTE<br>Quelqu’un demande ce qui est disponible. Tu annonces pour la première fois qu’un livre est présent, sans opposer ce livre à d’autres objets.<br>PHRASE À COMPLÉTER<br>« 책&#95;&#95; 있어요. » | 이 | 책 → livre |
| time-none | Complète pour dire que tu n’as pas le temps. | CONTEXTE<br>Une réunion t’empêche de venir aujourd’hui : tu n’as pas de temps disponible.<br>PHRASE À COMPLÉTER<br>« 시간이 &#95;&#95;. » | 없어요 | 시간 → temps |
| friend-vowel | Complète pour répondre directement à « qui étudie le coréen ? ». | CONTEXTE<br>On te demande précisément « Qui étudie le coréen ? ». Tu identifies ton ami comme réponse nouvelle, et non comme thème déjà connu.<br>PHRASE À COMPLÉTER<br>« 친구&#95;&#95; 한국어를 공부해요. » | 가 | 친구 → ami · 한국 → Corée |
| identity-vs-existence | Nie l’identité de cette boisson, sans dire qu’elle manque. | CONTEXTE<br>On t’a servi une boisson dans un verre. Elle est bien présente, mais ce n’est pas du café : tu corriges son identité, pas sa disponibilité.<br>PHRASE À COMPLÉTER<br>« 이건 커피&#95;&#95;. » | 가 아니에요 | 커피 → café |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| rain-vowel.prompt | practiceDrills.ts:634 | Complète cette annonce neutre avec la particule de sujet. | D+R | ✓ |
| rain-vowel.context | practiceDrills.ts:633 | En regardant dehors, tu annonces simplement qu’il pleut maintenant, sans opposer la pluie à une autre météo. | L+R | FR-096 |
| rain-vowel · 비 | vocabularyHints1to9.ts:65 | pluie | A | ✓ |
| menu-available.prompt | practiceDrills.ts:692 | Complète la question pour demander si ce menu est disponible. | D+R | ✓ |
| menu-available.context | practiceDrills.ts:691 | Au restaurant, tu demandes de façon neutre si un menu végétarien est proposé, sans présupposer qu’il manque. | L+R | FR-101 |
| menu-available · 채식 메뉴 | vocabularyHints1to9.ts:71 | menu végétarien | A | ✓ |
| time-batchim.prompt | practiceDrills.ts:645 | Complète pour dire « je n’ai pas le temps » sans contraste. | D+R | ✓ |
| time-batchim.context | practiceDrills.ts:644 | On te demande si tu as le temps. Tu réponds simplement que non, sans opposer le temps à d’autres choses. | L+R | ✓ |
| time-batchim · 시간 | vocabularyHints1to9.ts:68 | temps | A | ✓ |
| menu-unavailable.prompt | practiceDrills.ts:703 | Complète la réponse qui annonce l’absence de ce menu. | D+R | ✓ |
| menu-unavailable.context | practiceDrills.ts:702 | Le serveur t’explique qu’aucun menu végétarien n’est disponible aujourd’hui. | L+R | ✓ |
| menu-unavailable · 채식 메뉴 | vocabularyHints1to9.ts:74 | menu végétarien | A | ✓ |
| bus-vowel.prompt | practiceDrills.ts:656 | Présente le bus comme nouvelle information avec la particule de sujet. | D+R | ✓ |
| bus-vowel.context | practiceDrills.ts:655 | Quelqu’un demande « Qu’est-ce qui arrive ? ». Tu identifies le bus comme réponse nouvelle, sans le comparer à un autre véhicule. | L+R | FR-097 |
| bus-vowel · 버스 | practiceDrills.ts:108 | bus | A | ✓ |
| time-have.prompt | practiceDrills.ts:714 | Complète pour dire que tu as le temps. | D+R | ✓ |
| time-have.context | practiceDrills.ts:713 | Une connaissance te demande si tu peux venir. Tu confirmes que tu as du temps disponible. | L+R | ✓ |
| time-have · 시간 | vocabularyHints1to9.ts:77 | temps | A | ✓ |
| book-batchim.prompt | practiceDrills.ts:667 | Présente le livre comme information nouvelle, sans contraste. | D+R | ✓ |
| book-batchim.context | practiceDrills.ts:666 | Quelqu’un demande ce qui est disponible. Tu annonces pour la première fois qu’un livre est présent, sans opposer ce livre à d’autres objets. | L+R | FR-099 |
| book-batchim · 책 | vocabularyHints10to19.ts:11 | livre | A | ✓ |
| time-none.prompt | practiceDrills.ts:725 | Complète pour dire que tu n’as pas le temps. | D+R | ✓ |
| time-none.context | practiceDrills.ts:724 | Une réunion t’empêche de venir aujourd’hui : tu n’as pas de temps disponible. | L+R | ✓ |
| time-none · 시간 | vocabularyHints1to9.ts:80 | temps | A | ✓ |
| friend-vowel.prompt | practiceDrills.ts:678 | Complète pour répondre directement à « qui étudie le coréen ? ». | D+R | FR-117 |
| friend-vowel.context | practiceDrills.ts:677 | On te demande précisément « Qui étudie le coréen ? ». Tu identifies ton ami comme réponse nouvelle, et non comme thème déjà connu. | L+R | FR-100 |
| friend-vowel · 친구 | vocabularyHints1to9.ts:12 | ami | A | ✓ |
| friend-vowel · 한국 | vocabularyHints1to9.ts:13 | Corée | A | FR-088 |
| identity-vs-existence.prompt | practiceDrills.ts:736 | Nie l’identité de cette boisson, sans dire qu’elle manque. | D+R | FR-104 |
| identity-vs-existence.context | practiceDrills.ts:735 | On t’a servi une boisson dans un verre. Elle est bien présente, mais ce n’est pas du café : tu corriges son identité, pas sa disponibilité. | L+R | FR-103 |
| identity-vs-existence · 커피 | vocabularyHints1to9.ts:83 | café | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| rain-vowel | Juste · 가 | Oui, 비 finit par une voyelle : 비가 와요 annonce simplement qu’il pleut.<br>비 finit par une voyelle, donc la particule de sujet est 가 : 비가 와요. 비는 와요 est possible avec un contraste, mais ici tu annonces simplement la pluie. | practiceDrills.ts:631 · [stageId].tsx:209 | ✓ |
| rain-vowel | Erreur · 이 | Tu as choisi « 이 » : 비 finit par la voyelle ㅣ : « 비이 와요 » n’est pas la bonne forme. Pour annoncer simplement la pluie, choisis 비가 와요. | feedback.ts:502 | ✓ |
| rain-vowel | Erreur · 는 | Tu as choisi « 는 » : 비는 와요 est grammatical, mais souligne un thème ou un contraste (par exemple, la pluie plutôt que la neige). Ici, tu annonces simplement la pluie : 비가 와요. | feedback.ts:503 | ✓ |
| rain-vowel | Erreur · 를 | Tu as choisi « 를 » : 를 marque un objet direct, alors que 비 est le sujet de 와요 (« tomber, venir »). « 비를 와요 » ne convient pas : 비가 와요. | feedback.ts:504 | ✓ |
| menu-available | Juste · 있어요 | Oui, 채식 메뉴가 있어요? demande neutrement si le menu existe.<br>채식 메뉴가 있어요? demande si un menu végétarien est disponible. 있어요 forme la question neutre ; 없어요? demanderait plutôt s’il n’y en a pas. | practiceDrills.ts:689 · [stageId].tsx:224 | FR-106 |
| menu-available | Erreur · 없어요 | Tu as choisi « 없어요 » : 채식 메뉴가 없어요? est une question possible, mais elle suppose plutôt que le menu manque. Ici, tu demandes neutrement s’il est disponible : 채식 메뉴가 있어요? | feedback.ts:533 | FR-111 |
| menu-available | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 채식 메뉴가 아니에요? remettrait en question l’identité d’un menu, pas sa disponibilité. Ici, tu veux savoir s’il y en a : 채식 메뉴가 있어요? | feedback.ts:535 | ✓ |
| menu-available | Erreur · 해요 | Tu as choisi « 해요 » : 해요 signifie « faire » ; le menu n’est pas celui qui réalise une action. Pour demander si un menu végétarien est proposé : 채식 메뉴가 있어요? | feedback.ts:536 | ✓ |
| time-batchim | Juste · 이 | Oui, 시간이 없어요 annonce le manque de temps avec 이 après ㄴ.<br>시간 se termine par le 받침 ㄴ : 시간 s’emploie avec 이 pour former 시간이 없어요. 시간은 없어요 est aussi grammatical, mais mettrait le temps en contraste. | practiceDrills.ts:642 · [stageId].tsx:212 | FR-118 |
| time-batchim | Erreur · 가 | Tu as choisi « 가 » : 시간 se termine par le 받침 ㄴ : « 시간가 없어요 » ne convient pas. Avec un sujet après consonne, dis 시간이 없어요. | feedback.ts:507 | FR-109 |
| time-batchim | Erreur · 은 | Tu as choisi « 은 » : 시간은 없어요 est grammatical avec un thème ou un contraste (« du temps, je n’en ai pas »). Ici, tu réponds simplement que tu n’as pas le temps : 시간이 없어요. | feedback.ts:508 | ✓ |
| time-batchim | Erreur · 을 | Tu as choisi « 을 » : 을 marque normalement un objet direct. Avec 없어요, 시간 est ce qui manque, pas l’objet d’une action : 시간이 없어요. | feedback.ts:509 | ✓ |
| menu-unavailable | Juste · 없어요 | Oui, 채식 메뉴가 없어요 annonce que le menu manque.<br>채식 메뉴가 없어요 annonce l’absence de menu végétarien. 있어요 exprimerait au contraire sa disponibilité ; 아니에요 nierait une identité. | practiceDrills.ts:700 · [stageId].tsx:227 | FR-107 |
| menu-unavailable | Erreur · 있어요 | Tu as choisi « 있어요 » : 채식 메뉴가 있어요 dit qu’un menu végétarien est disponible. Le serveur annonce exactement le contraire : 채식 메뉴가 없어요. | feedback.ts:540 | ✓ |
| menu-unavailable | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 채식 메뉴가 아니에요 nie l’identité d’un élément (« ce n’est pas un menu végétarien »), pas son existence. Ici : 채식 메뉴가 없어요. | feedback.ts:542 | ✓ |
| menu-unavailable | Erreur · 안 해요 | Tu as choisi « 안 해요 » : 안 해요 nie l’action de faire, mais le sujet 채식 메뉴가 ne décrit pas un serveur qui cuisine. Pour signaler l’absence de menu : 채식 메뉴가 없어요. | feedback.ts:544 | FR-112 |
| bus-vowel | Juste · 가 | Oui, 버스가 와요 identifie le bus comme nouvelle information.<br>버스 finit par une voyelle : 버스가 와요 répond naturellement à « qu’est-ce qui arrive ? ». 버스는 와요 ferait du bus un thème ou marquerait un contraste. | practiceDrills.ts:653 · [stageId].tsx:215 | FR-115, FR-105 |
| bus-vowel | Erreur · 이 | Tu as choisi « 이 » : 버스 finit par la voyelle ㅡ, donc « 버스이 와요 » ne convient pas. Pour identifier ce qui arrive, dis 버스가 와요. | feedback.ts:512 | ✓ |
| bus-vowel | Erreur · 는 | Tu as choisi « 는 » : 버스는 와요 est possible si le bus est déjà le thème ou si tu le compares à un autre véhicule. Ici, « qu’est-ce qui arrive ? » appelle 버스가 와요. | feedback.ts:513 | ✓ |
| bus-vowel | Erreur · 를 | Tu as choisi « 를 » : 를 marque un objet, mais 와요 décrit l’arrivée du bus lui-même. « 버스를 와요 » ne convient pas : 버스가 와요. | feedback.ts:514 | ✓ |
| time-have | Juste · 있어요 | Oui, 시간이 있어요 confirme que tu as du temps disponible.<br>시간이 있어요 signifie « j’ai du temps ». 있어요 marque ici la disponibilité ; 없어요 signifierait « je n’ai pas le temps ». | practiceDrills.ts:711 · [stageId].tsx:230 | ✓ |
| time-have | Erreur · 없어요 | Tu as choisi « 없어요 » : 시간이 없어요 veut dire « je n’ai pas le temps ». Or tu confirmes que tu es disponible : 시간이 있어요. | feedback.ts:548 | ✓ |
| time-have | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 시간이 아니에요 signifierait plutôt « ce n’est pas le moment », pas « j’ai du temps ». Pour confirmer ta disponibilité : 시간이 있어요. | feedback.ts:550 | ✓ |
| time-have | Erreur · 해요 | Tu as choisi « 해요 » : 해요 signifie « faire » et ne dit pas que tu as du temps. Avec 시간이, la disponibilité se formule 시간이 있어요. | feedback.ts:551 | ✓ |
| book-batchim | Juste · 이 | Oui, 책이 있어요 annonce la présence d’un livre sans le mettre en contraste.<br>책 se termine par le 받침 ㄱ : 책이 있어요 annonce la présence d’un livre. 책은 있어요 pourrait signifier « quant au livre, il y en a », avec contraste. | practiceDrills.ts:664 · [stageId].tsx:218 | FR-098 |
| book-batchim | Erreur · 가 | Tu as choisi « 가 » : 책 finit par la consonne ㄱ : « 책가 있어요 » est incorrect. Pour annoncer la présence du livre, dis 책이 있어요. | feedback.ts:517 | ✓ |
| book-batchim | Erreur · 은 | Tu as choisi « 은 » : 책은 있어요 est grammatical si tu opposes le livre à d’autres objets (« le livre, au moins, est là »). Ici, tu annonces un livre nouveau : 책이 있어요. | feedback.ts:518 | FR-110 |
| book-batchim | Erreur · 을 | Tu as choisi « 을 » : 을 marque un objet direct, mais 있어요 annonce ici la présence du livre. « 책을 있어요 » ne convient pas : 책이 있어요. | feedback.ts:519 | ✓ |
| time-none | Juste · 없어요 | Oui, 시간이 없어요 indique que tu n’as pas le temps.<br>시간이 없어요 signifie « je n’ai pas le temps ». 없어요 marque l’absence de temps ; 있어요 exprimerait l’inverse. | practiceDrills.ts:722 · [stageId].tsx:233 | ✓ |
| time-none | Erreur · 있어요 | Tu as choisi « 있어요 » : 시간이 있어요 signifie que tu as du temps, mais la réunion t’en empêche. Pour dire « je n’ai pas le temps » : 시간이 없어요. | feedback.ts:555 | FR-113 |
| time-none | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 시간이 아니에요 ne signifie pas « je n’ai pas le temps » ; cela peut plutôt évoquer « ce n’est pas le moment ». Ici : 시간이 없어요. | feedback.ts:557 | ✓ |
| time-none | Erreur · 안 해요 | Tu as choisi « 안 해요 » : 안 해요 signifie « ne pas faire », sans exprimer le manque de temps. Avec 시간이, il faut 없어요 : 시간이 없어요. | feedback.ts:559 | ✓ |
| friend-vowel | Juste · 가 | Oui, 친구가 répond directement à « qui étudie le coréen ? ».<br>친구 se termine par une voyelle : 친구가 한국어를 공부해요 répond directement à « qui étudie ? ». 친구는 serait grammatical si ton ami était le thème déjà connu. | practiceDrills.ts:675 · [stageId].tsx:221 | FR-116, FR-119 |
| friend-vowel | Erreur · 이 | Tu as choisi « 이 » : 친구 se termine par la voyelle ㅜ : « 친구이 » ne convient pas. Pour répondre à « qui étudie ? », dis 친구가 한국어를 공부해요. | feedback.ts:522 | ✓ |
| friend-vowel | Erreur · 는 | Tu as choisi « 는 » : 친구는 한국어를 공부해요 est grammatical si ton ami est déjà le thème. Ici, la question porte sur « qui étudie ? » : 친구가 한국어를 공부해요. | feedback.ts:523 | ✓ |
| friend-vowel | Erreur · 를 | Tu as choisi « 를 » : 를 ferait de 친구 un objet, alors que ton ami est celui qui étudie. 한국어를 est déjà l’objet du verbe : 친구가 한국어를 공부해요. | feedback.ts:524 | ✓ |
| identity-vs-existence | Juste · 가 아니에요 | Oui, 이건 커피가 아니에요 nie l’identité de la boisson, pas son existence.<br>이건 커피가 아니에요 nie l’identité de la boisson : « ce n’est pas du café ». 커피가 없어요 parlerait plutôt de l’absence de café. | practiceDrills.ts:733 · [stageId].tsx:236 | FR-102, FR-108 |
| identity-vs-existence | Erreur · 가 없어요 | Tu as choisi « 가 없어요 » : 이건 커피가 없어요 parlerait plutôt d’absence de café, pas de la nature de la boisson servie. Tu dis « ce n’est pas du café » : 이건 커피가 아니에요. | feedback.ts:563 | ✓ |
| identity-vs-existence | Erreur · 가 있어요 | Tu as choisi « 가 있어요 » : 이건 커피가 있어요 pourrait évoquer la présence de café dans quelque chose, pas nier l’identité du verre servi. Ici : 이건 커피가 아니에요. | feedback.ts:565 | FR-114 |
| identity-vs-existence | Erreur · 를 안 해요 | Tu as choisi « 를 안 해요 » : 커피를 안 해요 nie une action liée au café, sans dire ce qu’est cette boisson. Pour nier son identité, utilise 이건 커피가 아니에요. | feedback.ts:567 | ✓ |

</details>

<a id="v08"></a>
### L08 · Situer une chose

[Constats de la leçon](#l08) · 5 exercices · 20 réponses contrôlées · 9 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| locate-thing.title | stages.ts:253 | — | Situer une chose | H | FR-134 |
| locate-thing.communicativeGoal | stages.ts:254 | — | Indiquer où se trouve une personne ou un objet | H | ✓ |
| location-e.form | concepts.ts:193 | — | N에 있어요 | C | FR-120 |
| introduction | lessonGuides.ts:469 | — | Tu veux indiquer où se trouve une personne ou un objet : au café, à l'école, à la maison ou dans un sac. | G | ✓ |
| mainRule | lessonGuides.ts:471 | — | Pour localiser quelqu'un ou quelque chose, attache 에 au lieu puis termine par 있어요 : 가방에 있어요 (se trouve dans le sac). | G | ✓ |
| formula.pattern | lessonGuides.ts:473 | — | élément + 은/는 ou 이/가 + lieu + 에 + 있어요 | G | ✓ |
| formula.explanation | lessonGuides.ts:475 | — | Dans 화장실은 2층에 있어요, 2층 est le deuxième étage et 에 marque le lieu. Les exercices opposent 에 à 에서, qui sert notamment quand une action se déroule sur place. | G | FR-121 |
| steps[0].title | lessonGuides.ts:479 | — | Présente l'élément | G | ✓ |
| steps[0].explanation | lessonGuides.ts:481 | — | Annonce ce que tu situes avec 은/는 si c'est le thème, ou 이/가 si tu le présentes comme information nouvelle. | G | ✓ |
| steps[1].title | lessonGuides.ts:484 | — | Marque le lieu avec 에 | G | ✓ |
| steps[1].explanation | lessonGuides.ts:486 | — | Attache 에 directement au lieu : 2층에 « au deuxième étage », 가방에 « dans le sac ». | G | FR-122 |
| steps[2].title | lessonGuides.ts:489 | — | Ferme avec 있어요 | G | FR-135 |
| steps[2].explanation | lessonGuides.ts:491 | — | Termine par 있어요 pour indiquer une présence : 친구가 카페에 있어요. Ici, le lieu n'est pas celui d'une action. | G | ✓ |
| examples[0].french | lessonGuides.ts:497 | 화장실은 2층에 있어요. | Les toilettes sont au deuxième étage. | G | FR-123 |
| examples[0].parts[0].french | lessonGuides.ts:499 | 화장실은 | quant aux toilettes | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:499 | 화장실은 | élément situé | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:500 | 2층에 | au deuxième étage | G | FR-124 |
| examples[0].parts[1].role | lessonGuides.ts:500 | 2층에 | lieu | G | ✓ |
| examples[0].parts[2].french | lessonGuides.ts:501 | 있어요 | se trouvent | G | ✓ |
| examples[0].parts[2].role | lessonGuides.ts:501 | 있어요 | position | G | ✓ |
| examples[1].french | lessonGuides.ts:506 | 카드가 가방에 있어요. | La carte est dans le sac. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:508 | 카드가 | la carte | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:508 | 카드가 | élément situé | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:509 | 가방에 | dans le sac | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:509 | 가방에 | lieu | G | ✓ |
| examples[1].parts[2].french | lessonGuides.ts:510 | 있어요 | se trouve | G | ✓ |
| examples[1].parts[2].role | lessonGuides.ts:510 | 있어요 | position | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:516 | — | Employer 에서 pour une simple position statique. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:517 | — | Avec 있어요 pour dire où se trouve une chose, utilise 에. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:520 | — | Placer 있어요 avant le lieu. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:521 | — | Garde le prédicat final : lieu + 에, puis 있어요. | G | ✓ |
| memoryTip | lessonGuides.ts:525 | — | Imagine 에 comme une épingle posée sur une carte : l'objet est fixé à ce lieu, puis 있어요 confirme sa présence. | G | ✓ |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| cafe-existence | Complète avec la particule indiquant où se trouve ton ami. | CONTEXTE<br>Un ami t’attend déjà au café. On te demande où il se trouve maintenant, pas où il va ni ce qu’il y fait.<br>PHRASE À COMPLÉTER<br>« 친구가 카페&#95;&#95; 있어요. » | 에 | 친구 → ami · 카페 → café |
| school-existence | Complète pour indiquer le lieu où se trouve le professeur. | CONTEXTE<br>Le professeur est déjà à l’école. Tu indiques simplement où il est, sans décrire une activité ni un déplacement.<br>PHRASE À COMPLÉTER<br>« 선생님이 학교&#95;&#95; 있어요. » | 에 | 선생님 → professeur · 학교 → école |
| bag-existence | Complète avec la particule qui situe la carte dans le sac. | CONTEXTE<br>Tu cherches ta carte. Elle est déjà dans ton sac : tu précises où elle se trouve, sans parler de l’y mettre.<br>PHRASE À COMPLÉTER<br>« 카드가 가방&#95;&#95; 있어요. » | 에 | 카드 → carte · 가방 → sac |
| floor-existence | Complète pour indiquer l’étage où se trouvent les toilettes. | CONTEXTE<br>Dans un magasin, un client demande où sont les toilettes. Elles se trouvent au deuxième étage ; tu donnes leur position, pas un itinéraire.<br>PHRASE À COMPLÉTER<br>« 화장실은 2층&#95;&#95; 있어요. » | 에 | 화장실 → toilettes · 2층 → 2e étage |
| home-existence | Complète avec la particule qui situe Minsu chez lui. | CONTEXTE<br>On te demande où est Minsu. Il est déjà chez lui : tu indiques sa position actuelle, sans raconter son trajet.<br>PHRASE À COMPLÉTER<br>« 민수는 집&#95;&#95; 있어요. » | 에 | 집 → maison |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| cafe-existence.prompt | practiceDrills.ts:750 | Complète avec la particule indiquant où se trouve ton ami. | D+R | ✓ |
| cafe-existence.context | practiceDrills.ts:749 | Un ami t’attend déjà au café. On te demande où il se trouve maintenant, pas où il va ni ce qu’il y fait. | L+R | ✓ |
| cafe-existence · 친구 | vocabularyHints1to9.ts:86 | ami | A | ✓ |
| cafe-existence · 카페 | vocabularyHints1to9.ts:87 | café | A | ✓ |
| school-existence.prompt | practiceDrills.ts:761 | Complète pour indiquer le lieu où se trouve le professeur. | D+R | ✓ |
| school-existence.context | practiceDrills.ts:760 | Le professeur est déjà à l’école. Tu indiques simplement où il est, sans décrire une activité ni un déplacement. | L+R | ✓ |
| school-existence · 선생님 | vocabularyHints1to9.ts:90 | professeur | A | ✓ |
| school-existence · 학교 | vocabularyHints1to9.ts:91 | école | A | ✓ |
| bag-existence.prompt | practiceDrills.ts:772 | Complète avec la particule qui situe la carte dans le sac. | D+R | ✓ |
| bag-existence.context | practiceDrills.ts:771 | Tu cherches ta carte. Elle est déjà dans ton sac : tu précises où elle se trouve, sans parler de l’y mettre. | L+R | ✓ |
| bag-existence · 카드 | vocabularyHints1to9.ts:94 | carte | A | ✓ |
| bag-existence · 가방 | vocabularyHints1to9.ts:95 | sac | A | ✓ |
| floor-existence.prompt | practiceDrills.ts:783 | Complète pour indiquer l’étage où se trouvent les toilettes. | D+R | ✓ |
| floor-existence.context | practiceDrills.ts:782 | Dans un magasin, un client demande où sont les toilettes. Elles se trouvent au deuxième étage ; tu donnes leur position, pas un itinéraire. | L+R | FR-126 |
| floor-existence · 화장실 | vocabularyHints1to9.ts:98 | toilettes | A | ✓ |
| floor-existence · 2층 | vocabularyHints1to9.ts:99 | 2e étage | A | FR-127 |
| home-existence.prompt | practiceDrills.ts:794 | Complète avec la particule qui situe Minsu chez lui. | D+R | ✓ |
| home-existence.context | practiceDrills.ts:793 | On te demande où est Minsu. Il est déjà chez lui : tu indiques sa position actuelle, sans raconter son trajet. | L+R | ✓ |
| home-existence · 집 | vocabularyHints1to9.ts:102 | maison | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| cafe-existence | Juste · 에 | Oui, 카페에 있어요 situe ton ami au café, sans décrire une action.<br>친구가 카페에 있어요 situe ton ami au café. Avec 있어요 pour indiquer une position, le lieu prend 에, pas le 에서 d’une action sur place. | practiceDrills.ts:747 · [stageId].tsx:192 | ✓ |
| cafe-existence | Erreur · 에서 | Tu as choisi « 에서 » : 에서 indique le lieu d’une action au café. Ici, tu signales uniquement la position statique de ton ami : 친구가 카페에 있어요. | feedback.ts:604 | ✓ |
| cafe-existence | Erreur · 로 | Tu as choisi « 로 » : 카페로 indique une direction vers le café, par exemple avec 가요. Ton ami y est déjà, donc situe-le avec 에 : 친구가 카페에 있어요. | feedback.ts:605 | ✓ |
| cafe-existence | Erreur · 를 | Tu as choisi « 를 » : 를 marque l’objet direct d’une action ; « 카페를 있어요 » ne situe pas quelqu’un. Avec 있어요, le lieu de l’ami est 카페에 : 친구가 카페에 있어요. | feedback.ts:606 | ✓ |
| school-existence | Juste · 에 | Oui, 학교에 있어요 indique où se trouve le professeur.<br>선생님이 학교에 있어요 situe le professeur à l’école. 학교에 indique sa position ; 학교에서 conviendrait pour situer une action réalisée à l’école. | practiceDrills.ts:758 · [stageId].tsx:195 | ✓ |
| school-existence | Erreur · 에서 | Tu as choisi « 에서 » : 학교에서 marque le lieu d’une action, comme 학교에서 공부해요. Ici, tu précises seulement où se trouve le professeur : 선생님이 학교에 있어요. | feedback.ts:609 | ✓ |
| school-existence | Erreur · 로 | Tu as choisi « 로 » : 학교로 signifie « vers l’école » avec un déplacement. Le professeur est déjà à l’école ; pour sa position, dis 선생님이 학교에 있어요. | feedback.ts:610 | ✓ |
| school-existence | Erreur · 가 | Tu as choisi « 가 » : 가 ferait de 학교 un sujet, et non le lieu du professeur. Le sujet est déjà 선생님이 ; pour localiser cette personne : 선생님이 학교에 있어요. | feedback.ts:611 | ✓ |
| bag-existence | Juste · 에 | Oui, 가방에 있어요 indique que la carte est dans le sac.<br>카드가 가방에 있어요 signifie que la carte est dans le sac. 가방에 marque sa position ; 가방으로 indiquerait une direction avec un verbe de déplacement. | practiceDrills.ts:769 · [stageId].tsx:198 | ✓ |
| bag-existence | Erreur · 에서 | Tu as choisi « 에서 » : 가방에서 pourrait marquer le lieu d’une action ou l’origine d’un objet sorti du sac. Ici, la carte est simplement dedans : 카드가 가방에 있어요. | feedback.ts:614 | ✓ |
| bag-existence | Erreur · 으로 | Tu as choisi « 으로 » : 가방으로 indique une direction vers le sac, par exemple pour y déplacer la carte. Mais elle s’y trouve déjà : 카드가 가방에 있어요. | feedback.ts:615 | ✓ |
| bag-existence | Erreur · 를 | Tu as choisi « 를 » : 를 marque un objet direct, par exemple 가방을 들다 (porter un sac) avec 을 après 가방. Ici, le sac est un lieu : 카드가 가방에 있어요. | feedback.ts:616 | FR-129 |
| floor-existence | Juste · 에 | Oui, 2층에 있어요 situe les toilettes au deuxième étage.<br>화장실은 2층에 있어요 situe les toilettes au deuxième étage. 2층으로 signifierait « vers le deuxième étage » avec un déplacement, pas leur position. | practiceDrills.ts:780 · [stageId].tsx:201 | FR-125, FR-128 |
| floor-existence | Erreur · 에서 | Tu as choisi « 에서 » : 2층에서 situe une action au deuxième étage. Ici, les toilettes s’y trouvent : on marque cette position avec 에, donc 화장실은 2층에 있어요. | feedback.ts:619 | FR-130 |
| floor-existence | Erreur · 으로 | Tu as choisi « 으로 » : 2층으로 signifie « vers le deuxième étage », notamment avec 가요. Tu donnes leur emplacement, pas une direction : 화장실은 2층에 있어요. | feedback.ts:620 | FR-131 |
| floor-existence | Erreur · 을 | Tu as choisi « 을 » : 을 marque un objet direct, pas l’étage où se trouvent les toilettes. Pour indiquer leur position : 화장실은 2층에 있어요. | feedback.ts:621 | ✓ |
| home-existence | Juste · 에 | Oui, 집에 있어요 indique où est Minsu, pas où il va.<br>민수는 집에 있어요 signifie que Minsu se trouve chez lui. 집에 indique une présence ; 집으로 exprimerait la direction « vers la maison » avec un verbe de mouvement. | practiceDrills.ts:791 · [stageId].tsx:204 | ✓ |
| home-existence | Erreur · 에서 | Tu as choisi « 에서 » : 집에서 peut situer une action faite à la maison, comme 집에서 공부해요. Ici, tu dis seulement où se trouve Minsu : 민수는 집에 있어요. | feedback.ts:624 | ✓ |
| home-existence | Erreur · 으로 | Tu as choisi « 으로 » : 집으로 indique une direction « vers la maison », avec un verbe de mouvement. Minsu est déjà chez elle : 민수는 집에 있어요. | feedback.ts:625 | FR-132 |
| home-existence | Erreur · 를 | Tu as choisi « 를 » : 집을 pourrait marquer l’objet d’une action, comme 집을 청소해요. Ici, la maison est le lieu où est Minsu : 민수는 집에 있어요. | feedback.ts:626 | FR-133 |

</details>

<a id="v09"></a>
### L09 · Parler au présent

[Constats de la leçon](#l09) · 5 exercices · 20 réponses contrôlées · 5 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| present-actions.title | stages.ts:273 | — | Parler au présent | H | ✓ |
| present-actions.communicativeGoal | stages.ts:274 | — | Parler d’une action présente ou habituelle | H | ✓ |
| introduction | lessonGuides.ts:530 | — | Tu peux parler d'une action en cours ou d'une habitude avec le présent poli courant : manger, aller quelque part, boire, lire ou étudier. | G | ✓ |
| mainRule | lessonGuides.ts:532 | — | Pour les verbes réguliers de cette leçon, enlève 다 ; si la dernière voyelle du radical est ㅏ ou ㅗ, utilise 아요, sinon 어요. Les verbes en 하다 deviennent 해요. | G | FR-138 |
| formula.pattern | lessonGuides.ts:534 | — | radical + 아요 / 어요  ·  하다 → 해요 | G | ✓ |
| formula.explanation | lessonGuides.ts:536 | — | Le radical est ce qui reste après avoir retiré 다. Certaines formes se contractent : 가다 → 가요, 마시다 → 마셔요. Le présent se distingue du passé (먹었어요) et du futur (먹을 거예요). | G | ✓ |
| steps[0].title | lessonGuides.ts:540 | — | Retire 다 | G | ✓ |
| steps[0].explanation | lessonGuides.ts:542 | — | Pars de la forme du dictionnaire, par exemple 먹다, 마시다 ou 공부하다, et garde le radical : 먹-, 마시- ou 공부하-. | G | ✓ |
| steps[1].title | lessonGuides.ts:545 | — | Choisis la terminaison | G | ✓ |
| steps[1].explanation | lessonGuides.ts:547 | — | Avec ㅏ ou ㅗ, choisis 아요 : 가다 → 가요. Avec une autre voyelle, choisis 어요 : 먹다 → 먹어요, 마시다 → 마셔요. | G | FR-139 |
| steps[2].title | lessonGuides.ts:550 | — | Vérifie la forme polie | G | ✓ |
| steps[2].explanation | lessonGuides.ts:552 | — | Un verbe en 하다 devient 해요 : 공부하다 → 공부해요. Le prédicat conjugué reste à la fin de la phrase. | G | FR-143 |
| examples[0].french | lessonGuides.ts:558 | 매일 공부해요. | J’étudie tous les jours. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:560 | 매일 | tous les jours | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:560 | 매일 | habitude | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:561 | 공부해요 | j’étudie | G | ✓ |
| examples[1].french | lessonGuides.ts:566 | 커피를 마셔요. | Je bois du café. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:568 | 커피를 | du café | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:568 | 커피를 | objet | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:569 | 마셔요 | je bois | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:569 | 마셔요 | présent poli | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:575 | — | Garder la forme du dictionnaire (먹다, 공부하다) au lieu du présent poli demandé. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:576 | — | Pour répondre au présent poli, écris 먹어요 ou 공부해요. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:579 | — | Ajouter mécaniquement 아요 à tous les verbes. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:580 | — | Observe la dernière voyelle : 먹다 donne 먹어요 et 공부하다 donne 공부해요. | G | ✓ |
| memoryTip | lessonGuides.ts:584 | — | Commence par enlever 다, puis écoute la dernière voyelle : ㅏ/ㅗ appellent 아요, les autres appellent 어요, et 하다 devient 해요. | G | FR-144 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| eat-present | Choisis la conjugaison au présent poli courant de 먹다. | CONTEXTE<br>À table, tu dis à une connaissance ce que tu manges maintenant, au présent et poliment, sans évoquer hier ni demain.<br>FORME À TRANSFORMER<br>« 먹다 → ? » | 먹어요 | 먹다 → manger |
| go-present | Choisis la conjugaison au présent poli courant de 가다. | CONTEXTE<br>Tu annonces à une connaissance que tu vas quelque part maintenant, sans parler d’un déplacement passé ou prévu.<br>FORME À TRANSFORMER<br>« 가다 → ? » | 가요 | 가다 → aller |
| drink-present | Choisis la conjugaison au présent poli courant de 마시다. | CONTEXTE<br>Au café, tu expliques à une connaissance ce que tu bois habituellement, dans le style poli courant.<br>FORME À TRANSFORMER<br>« 마시다 → ? » | 마셔요 | 마시다 → boire |
| study-present | Choisis la conjugaison au présent poli courant de 공부하다. | CONTEXTE<br>Tu expliques à une connaissance que tu étudies tous les jours, poliment et au présent.<br>FORME À TRANSFORMER<br>« 공부하다 → ? » | 공부해요 | 공부하다 → étudier |
| read-present | Choisis la conjugaison au présent poli courant de 읽다. | CONTEXTE<br>Une connaissance te demande ce que tu fais en ce moment : tu lui dis que tu lis, au présent poli courant.<br>FORME À TRANSFORMER<br>« 읽다 → ? » | 읽어요 | 읽다 → lire |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| eat-present.prompt | practiceDrills.ts:985 | Choisis la conjugaison au présent poli courant de 먹다. | D+R | ✓ |
| eat-present.context | practiceDrills.ts:984 | À table, tu dis à une connaissance ce que tu manges maintenant, au présent et poliment, sans évoquer hier ni demain. | L+R | FR-146 |
| eat-present · 먹다 | vocabularyHints1to9.ts:105 | manger | A | ✓ |
| go-present.prompt | practiceDrills.ts:996 | Choisis la conjugaison au présent poli courant de 가다. | D+R | ✓ |
| go-present.context | practiceDrills.ts:995 | Tu annonces à une connaissance que tu vas quelque part maintenant, sans parler d’un déplacement passé ou prévu. | L+R | ✓ |
| go-present · 가다 | vocabularyHints1to9.ts:108 | aller | A | ✓ |
| drink-present.prompt | practiceDrills.ts:1007 | Choisis la conjugaison au présent poli courant de 마시다. | D+R | ✓ |
| drink-present.context | practiceDrills.ts:1006 | Au café, tu expliques à une connaissance ce que tu bois habituellement, dans le style poli courant. | L+R | ✓ |
| drink-present · 마시다 | vocabularyHints1to9.ts:111 | boire | A | ✓ |
| study-present.prompt | practiceDrills.ts:1018 | Choisis la conjugaison au présent poli courant de 공부하다. | D+R | ✓ |
| study-present.context | practiceDrills.ts:1017 | Tu expliques à une connaissance que tu étudies tous les jours, poliment et au présent. | L+R | FR-140 |
| study-present · 공부하다 | vocabularyHints1to9.ts:114 | étudier | A | ✓ |
| read-present.prompt | practiceDrills.ts:1029 | Choisis la conjugaison au présent poli courant de 읽다. | D+R | ✓ |
| read-present.context | practiceDrills.ts:1028 | Une connaissance te demande ce que tu fais en ce moment : tu lui dis que tu lis, au présent poli courant. | L+R | ✓ |
| read-present · 읽다 | vocabularyHints1to9.ts:117 | lire | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| eat-present | Juste · 먹어요 | Oui, 먹어요 prend -어요 après le radical 먹-, dont la voyelle est ㅓ.<br>먹다 donne 먹어요 au présent poli courant : le radical 먹- contient ㅓ, donc il prend -어요. 먹었어요 indique le passé et 먹을 거예요 le futur. | practiceDrills.ts:982 · [stageId].tsx:175 | FR-145 |
| eat-present | Erreur · 먹아요 | Tu as choisi « 먹아요 » : 먹아요 ne convient pas : le radical 먹- contient la voyelle ㅓ et prend -어요, pas -아요. Pour dire « je mange » maintenant : 먹어요. | feedback.ts:661 | ✓ |
| eat-present | Erreur · 먹었어요 | Tu as choisi « 먹었어요 » : 먹었어요 est correct, mais au passé : « j’ai mangé ». Ici, tu parles de ce que tu manges maintenant au présent poli courant : 먹어요. | feedback.ts:663 | ✓ |
| eat-present | Erreur · 먹을 거예요 | Tu as choisi « 먹을 거예요 » : 먹을 거예요 est correct au futur : « je vais manger ». L’action se passe maintenant, donc utilise le présent : 먹어요. | feedback.ts:665 | ✓ |
| go-present | Juste · 가요 | Oui, 가- + -아요 se contracte en 가요 au présent poli courant.<br>가다 donne 가요 au présent poli courant : 가- suivi de -아요 se contracte en 가요. 갔어요 est au passé et 갈 거예요 au futur. | practiceDrills.ts:993 · [stageId].tsx:178 | FR-147 |
| go-present | Erreur · 가어요 | Tu as choisi « 가어요 » : 가어요 n’est pas la conjugaison standard : 가- contient ㅏ, prend -아요 et se contracte en 가요. Ici, choisis 가요. | feedback.ts:669 | FR-151 |
| go-present | Erreur · 갔어요 | Tu as choisi « 갔어요 » : 갔어요 est le passé poli de 가다 : « je suis allé(e) ». Tu annonces où tu vas maintenant, donc choisis 가요. | feedback.ts:671 | ✓ |
| go-present | Erreur · 갈 거예요 | Tu as choisi « 갈 거예요 » : 갈 거예요 annonce un déplacement futur : « je vais aller / j’irai ». Ici, tu parles de ton déplacement actuel : 가요. | feedback.ts:673 | ✓ |
| drink-present | Juste · 마셔요 | Oui, 마시- + -어요 se contracte en 마셔요 : ㅣ + ㅓ devient ㅕ.<br>마시다 devient 마셔요 : le radical 마시- prend -어요 et ㅣ + ㅓ se contracte en ㅕ. 마셨어요 indique le passé et 마실 거예요 le futur. | practiceDrills.ts:1004 · [stageId].tsx:181 | FR-148 |
| drink-present | Erreur · 마시요 | Tu as choisi « 마시요 » : 마시요 n’est pas la forme standard : 마시- prend -어요, puis ㅣ + ㅓ se contracte en ㅕ. On obtient 마셔요. | feedback.ts:677 | ✓ |
| drink-present | Erreur · 마셨어요 | Tu as choisi « 마셨어요 » : 마셨어요 est correct au passé : « j’ai bu ». Ici, tu décris ce que tu bois habituellement, au présent : 마셔요. | feedback.ts:679 | ✓ |
| drink-present | Erreur · 마실 거예요 | Tu as choisi « 마실 거예요 » : 마실 거예요 est correct au futur : « je boirai ». L’exercice porte sur ton habitude actuelle : 마셔요. | feedback.ts:681 | ✓ |
| study-present | Juste · 공부해요 | Oui, 공부하다 suit la conjugaison 하다 → 해요 : 공부해요.<br>공부하다 donne 공부해요 au présent poli courant : 하다 se conjugue en 해요. 공부했어요 désigne le passé et 공부할 거예요 le futur. | practiceDrills.ts:1015 · [stageId].tsx:184 | FR-149 |
| study-present | Erreur · 공부하요 | Tu as choisi « 공부하요 » : 공부하요 n’est pas la forme standard : les verbes en 하다 prennent 해요 au présent poli courant. On dit 공부해요. | feedback.ts:685 | ✓ |
| study-present | Erreur · 공부했어요 | Tu as choisi « 공부했어요 » : 공부했어요 est le passé poli : « j’ai étudié ». Pour dire que tu étudies tous les jours au présent : 공부해요. | feedback.ts:687 | FR-152 |
| study-present | Erreur · 공부할 거예요 | Tu as choisi « 공부할 거예요 » : 공부할 거예요 annonce des études futures : « je vais étudier ». Ici, tu décris ton habitude au présent : 공부해요. | feedback.ts:689 | FR-142 |
| read-present | Juste · 읽어요 | Oui, 읽어요 prend -어요 après la voyelle ㅣ du radical 읽-.<br>읽다 donne 읽어요 au présent poli courant : la dernière voyelle du radical est ㅣ, donc la terminaison est -어요. 읽었어요 est au passé et 읽을 거예요 au futur. | practiceDrills.ts:1026 · [stageId].tsx:187 | FR-150, FR-141 |
| read-present | Erreur · 읽아요 | Tu as choisi « 읽아요 » : 읽아요 ne convient pas : la dernière voyelle de 읽- est ㅣ, donc on utilise -어요, même si le radical finit par un 받침. La forme est 읽어요. | feedback.ts:693 | ✓ |
| read-present | Erreur · 읽었어요 | Tu as choisi « 읽었어요 » : 읽었어요 est correct, mais au passé : « j’ai lu ». Pour dire que tu lis en ce moment au présent poli courant : 읽어요. | feedback.ts:695 | ✓ |
| read-present | Erreur · 읽을 거예요 | Tu as choisi « 읽을 거예요 » : 읽을 거예요 exprime le futur : « je vais lire ». Tu décris ce que tu fais en ce moment ; utilise 읽어요. | feedback.ts:697 | ✓ |

</details>

<a id="v10"></a>
### L10 · Agir sur un objet

[Constats de la leçon](#l10) · 5 exercices · 20 réponses contrôlées · 5 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| object-actions.title | stages.ts:296 | — | Agir sur un objet | H | FR-153 |
| object-actions.communicativeGoal | stages.ts:297 | — | Dire ce que l’on fait à un objet | H | FR-154 |
| introduction | lessonGuides.ts:589 | — | Pour dire ce que tu bois, lis, manges, regardes ou étudies, le coréen ajoute une particule au nom qui reçoit directement l'action. | G | FR-155 |
| mainRule | lessonGuides.ts:591 | — | Dans ces phrases sans contraste, choisis 을 après une consonne finale (책을, 밥을) et 를 après une voyelle (커피를, 한국어를), puis mets le verbe à la fin. | G | ✓ |
| formula.pattern | lessonGuides.ts:593 | — | (sujet / thème) + objet + 을/를 + verbe | G | ✓ |
| formula.explanation | lessonGuides.ts:595 | — | La particule suit l'objet, sans espace. Dans 책을 읽어요, 책 est ce que l'on lit. Les exercices distinguent cet objet neutre d'un thème marqué par 은/는. | G | FR-156 |
| steps[0].title | lessonGuides.ts:599 | — | Trouve ce que l’action concerne | G | ✓ |
| steps[0].explanation | lessonGuides.ts:601 | — | Demande-toi ce que tu bois, lis, apprends ou achètes. C’est ce nom qui recevra 을/를. | G | ✓ |
| steps[1].title | lessonGuides.ts:604 | — | Regarde la fin du nom | G | ✓ |
| steps[1].explanation | lessonGuides.ts:606 | — | Après une consonne finale, choisis 을 : 책을. Après une voyelle, choisis 를 : 커피를. | G | ✓ |
| steps[2].title | lessonGuides.ts:609 | — | Place le verbe en dernier | G | ✓ |
| steps[2].explanation | lessonGuides.ts:611 | — | Après l’objet marqué, ajoute l’action conjuguée : 커피를 마셔요 signifie littéralement « le café, je le bois ». | G | FR-157 |
| examples[0].french | lessonGuides.ts:617 | 커피를 마셔요. | Je bois du café. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:619 | 커피를 | du café | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:619 | 커피를 | objet après voyelle | G | FR-158 |
| examples[0].parts[1].french | lessonGuides.ts:620 | 마셔요 | je bois | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:620 | 마셔요 | action | G | ✓ |
| examples[1].french | lessonGuides.ts:625 | 책을 읽어요. | Je lis un livre. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:627 | 책을 | un livre | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:627 | 책을 | objet après consonne | G | FR-159 |
| examples[1].parts[1].french | lessonGuides.ts:628 | 읽어요 | je lis | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:628 | 읽어요 | action | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:634 | — | Employer 이/가 ou 은/는 pour répondre à « Que lis-tu ? » sans contraste. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:635 | — | Dans les exercices, l'objet direct neutre reçoit 을/를 : 책을 읽어요, 커피를 마셔요. | G | FR-160 |
| commonMistakes[1].mistake | lessonGuides.ts:638 | — | Placer la particule après le verbe ou oublier qu’elle dépend du dernier son. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:639 | — | La particule suit l’objet : consonne + 을, voyelle + 를. | G | ✓ |
| memoryTip | lessonGuides.ts:643 | — | Avant de conjuguer, pose la question « quoi ? » au verbe : la réponse prend 을 ou 를, puis l’action ferme la phrase. | G | FR-161 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| book-batchim | Complète avec la particule qui marque le livre comme objet de 읽어요. | CONTEXTE<br>Une connaissance te demande « Que lis-tu ? ». Tu réponds que tu lis un livre, sans opposer le livre à d’autres choses.<br>PHRASE À COMPLÉTER<br>« 책&#95;&#95; 읽어요. » | 을 | 책 → livre |
| coffee-vowel | Complète avec la particule qui marque le café comme objet de 마셔요. | CONTEXTE<br>Une connaissance te demande « Que bois-tu ? ». Tu réponds que tu bois du café, sans le comparer à d’autres boissons.<br>PHRASE À COMPLÉTER<br>« 커피&#95;&#95; 마셔요. » | 를 | 커피 → café |
| meal-batchim | Complète avec la particule qui marque 밥 comme objet de 먹어요. | CONTEXTE<br>À table, tu dis simplement que tu manges ton repas, sans le comparer à autre chose.<br>PHRASE À COMPLÉTER<br>« 밥&#95;&#95; 먹어요. » | 을 | 밥 → repas |
| korean-vowel | Complète avec la particule qui marque le coréen comme objet de 공부해요. | CONTEXTE<br>Une connaissance te demande « Qu’étudies-tu ? ». Tu réponds « le coréen », sans le comparer à d’autres langues.<br>PHRASE À COMPLÉTER<br>« 한국어&#95;&#95; 공부해요. » | 를 | 한국어 → coréen |
| film-vowel | Complète avec la particule qui marque le film comme objet de 봐요. | CONTEXTE<br>Une connaissance te demande « Que regardes-tu ? ». Tu réponds que tu regardes un film, sans le comparer à d’autres contenus.<br>PHRASE À COMPLÉTER<br>« 영화&#95;&#95; 봐요. » | 를 | 영화 → film |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| book-batchim.prompt | practiceDrills.ts:808 | Complète avec la particule qui marque le livre comme objet de 읽어요. | D+R | ✓ |
| book-batchim.context | practiceDrills.ts:807 | Une connaissance te demande « Que lis-tu ? ». Tu réponds que tu lis un livre, sans opposer le livre à d’autres choses. | L+R | FR-166 |
| book-batchim · 책 | vocabularyHints10to19.ts:11 | livre | A | ✓ |
| coffee-vowel.prompt | practiceDrills.ts:819 | Complète avec la particule qui marque le café comme objet de 마셔요. | D+R | ✓ |
| coffee-vowel.context | practiceDrills.ts:818 | Une connaissance te demande « Que bois-tu ? ». Tu réponds que tu bois du café, sans le comparer à d’autres boissons. | L+R | FR-167 |
| coffee-vowel · 커피 | practiceDrills.ts:100 | café | A | ✓ |
| meal-batchim.prompt | practiceDrills.ts:830 | Complète avec la particule qui marque 밥 comme objet de 먹어요. | D+R | ✓ |
| meal-batchim.context | practiceDrills.ts:829 | À table, tu dis simplement que tu manges ton repas, sans le comparer à autre chose. | L+R | ✓ |
| meal-batchim · 밥 | vocabularyHints10to19.ts:14 | repas | A | ✓ |
| korean-vowel.prompt | practiceDrills.ts:841 | Complète avec la particule qui marque le coréen comme objet de 공부해요. | D+R | ✓ |
| korean-vowel.context | practiceDrills.ts:840 | Une connaissance te demande « Qu’étudies-tu ? ». Tu réponds « le coréen », sans le comparer à d’autres langues. | L+R | FR-168 |
| korean-vowel · 한국어 | vocabularyHints10to19.ts:17 | coréen | A | ✓ |
| film-vowel.prompt | practiceDrills.ts:852 | Complète avec la particule qui marque le film comme objet de 봐요. | D+R | ✓ |
| film-vowel.context | practiceDrills.ts:851 | Une connaissance te demande « Que regardes-tu ? ». Tu réponds que tu regardes un film, sans le comparer à d’autres contenus. | L+R | FR-169 |
| film-vowel · 영화 | vocabularyHints10to19.ts:20 | film | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| book-batchim | Juste · 을 | Oui, 책 finit par ㄱ : 책을 읽어요 marque bien le livre comme objet.<br>책을 읽어요 indique ce que tu lis. 책 finit par le 받침 ㄱ, donc l’objet direct prend 을. 책은 읽어요 est possible si tu mets le livre en thème ou en contraste. | practiceDrills.ts:805 · [stageId].tsx:158 | FR-165 |
| book-batchim | Erreur · 를 | Tu as choisi « 를 » : 책 finit par le 받침 ㄱ : 를 suit une voyelle. Pour dire que tu lis un livre, l’objet prend 을 : 책을 읽어요. | feedback.ts:732 | ✓ |
| book-batchim | Erreur · 은 | Tu as choisi « 은 » : 책은 읽어요 est grammatical si tu mets le livre en thème ou en contraste, par exemple « les livres, j’en lis ». Ici, tu réponds sans contraste à « Que lis-tu ? » : 책을 읽어요. | feedback.ts:733 | FR-162 |
| book-batchim | Erreur · 이 | Tu as choisi « 이 » : 이 marquerait 책 comme sujet, comme si le livre effectuait lui-même l’action de lire. Tu lis le livre : il est l’objet, donc 책을 읽어요. | feedback.ts:734 | ✓ |
| coffee-vowel | Juste · 를 | Oui, 커피 finit par ㅣ : 커피를 마셔요 marque ce que tu bois.<br>커피를 마셔요 signifie « je bois du café ». 커피 finit par la voyelle ㅣ, donc l’objet direct prend 를. 커피는 마셔요 serait possible avec un contraste. | practiceDrills.ts:816 · [stageId].tsx:161 | ✓ |
| coffee-vowel | Erreur · 을 | Tu as choisi « 을 » : 커피 se termine par la voyelle ㅣ : 을 suit une consonne finale. Pour marquer l’objet que tu bois, utilise 를 : 커피를 마셔요. | feedback.ts:737 | ✓ |
| coffee-vowel | Erreur · 는 | Tu as choisi « 는 » : 커피는 마셔요 peut être correct pour mettre le café en contraste avec d’autres boissons. Mais tu réponds simplement à « Que bois-tu ? » : 커피를 마셔요. | feedback.ts:738 | ✓ |
| coffee-vowel | Erreur · 가 | Tu as choisi « 가 » : 가 ferait du café le sujet qui accomplit l’action de boire. Ici, c’est toi qui bois le café : 커피 est l’objet et prend 를, donc 커피를 마셔요. | feedback.ts:739 | ✓ |
| meal-batchim | Juste · 을 | Oui, 밥 finit par ㅂ : 밥을 먹어요 désigne ce que tu manges.<br>밥을 먹어요 exprime ce que tu manges. 밥 finit par le 받침 ㅂ et prend 을. 밥은 먹어요 serait possible si tu mettais le repas en contraste. | practiceDrills.ts:827 · [stageId].tsx:164 | ✓ |
| meal-batchim | Erreur · 를 | Tu as choisi « 를 » : 밥 finit par le 받침 ㅂ : la particule d’objet après consonne est 을, pas 를. Pour dire que tu manges ton repas : 밥을 먹어요. | feedback.ts:742 | ✓ |
| meal-batchim | Erreur · 은 | Tu as choisi « 은 » : 밥은 먹어요 est grammatical si tu mets le repas en thème ou en contraste (« au moins, je mange »). Ici, tu indiques seulement ce que tu manges : 밥을 먹어요. | feedback.ts:743 | FR-163 |
| meal-batchim | Erreur · 이 | Tu as choisi « 이 » : 이 ferait de 밥 le sujet de 먹어요, comme si le repas mangeait lui-même. Tu manges le repas, donc 밥 est l’objet : 밥을 먹어요. | feedback.ts:744 | ✓ |
| korean-vowel | Juste · 를 | Oui, 한국어를 공부해요 marque le coréen comme langue étudiée.<br>한국어를 공부해요 signifie « j’étudie le coréen ». 한국어 finit par une voyelle et l’objet prend 를. 한국어는 공부해요 serait possible avec un contraste. | practiceDrills.ts:838 · [stageId].tsx:167 | ✓ |
| korean-vowel | Erreur · 을 | Tu as choisi « 을 » : 한국어 se termine par la voyelle ㅓ : on utilise 를 après une voyelle. Pour indiquer la langue que tu étudies : 한국어를 공부해요. | feedback.ts:747 | ✓ |
| korean-vowel | Erreur · 는 | Tu as choisi « 는 » : 한국어는 공부해요 est possible si le coréen est ton thème ou si tu le compares à d’autres langues. Ici, tu réponds simplement à « Qu’étudies-tu ? » : 한국어를 공부해요. | feedback.ts:748 | ✓ |
| korean-vowel | Erreur · 가 | Tu as choisi « 가 » : 가 présenterait 한국어 comme sujet qui étudie, et non comme la langue étudiée. Dans cette réponse, le coréen est l’objet : 한국어를 공부해요. | feedback.ts:749 | ✓ |
| film-vowel | Juste · 를 | Oui, 영화를 봐요 marque le film comme objet de l’action.<br>영화를 봐요 signifie « je regarde un film ». 영화 finit par une voyelle, donc l’objet prend 를. 영화는 봐요 serait possible avec un contraste. | practiceDrills.ts:849 · [stageId].tsx:170 | ✓ |
| film-vowel | Erreur · 을 | Tu as choisi « 을 » : 영화 finit par la voyelle ㅏ : 을 suit une consonne finale. Ici, 영화 est l’objet du verbe 봐요 et prend 를 : 영화를 봐요. | feedback.ts:752 | ✓ |
| film-vowel | Erreur · 는 | Tu as choisi « 는 » : 영화는 봐요 est possible pour mettre les films en thème ou en contraste avec d’autres contenus. Ici, tu dis simplement ce que tu regardes : 영화를 봐요. | feedback.ts:753 | FR-164 |
| film-vowel | Erreur · 가 | Tu as choisi « 가 » : 가 ferait du film le sujet qui regarde, au lieu de l’objet que tu regardes. Ici, choisis la particule d’objet 를 : 영화를 봐요. | feedback.ts:754 | ✓ |

</details>

<a id="v11"></a>
### L11 · Situer une action

[Constats de la leçon](#l11) · 5 exercices · 20 réponses contrôlées · 7 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| action-location.title | stages.ts:316 | — | Situer une action | H | ✓ |
| action-location.communicativeGoal | stages.ts:317 | — | Dire où se déroule une action | H | ✓ |
| introduction | lessonGuides.ts:648 | — | 에서 indique le lieu où une action se déroule. Il ne sert pas à dire où une chose se trouve immobile : cette position statique se construit avec 에 + 있어요. | G | FR-170 |
| mainRule | lessonGuides.ts:650 | — | Pour une activité sur place (공부해요, 먹어요, 만나요), ajoute 에서 au lieu : 카페에서 공부해요. Pour situer quelqu’un ou quelque chose avec 있어요, choisis 에 : 학교에 있어요. | G | ✓ |
| formula.pattern | lessonGuides.ts:652 | — | action : lieu + 에서 + (objet) + verbe  ·  position : lieu + 에 + 있어요 | G | ✓ |
| formula.explanation | lessonGuides.ts:654 | — | Compare 카페에서 공부해요 (activité) et 학교에 있어요 (position). Dans 식당에서 친구를 만나요, 식당에서 indique où la rencontre a lieu et 친구를 est la personne rencontrée. | G | ✓ |
| steps[0].title | lessonGuides.ts:658 | — | Identifie le verbe | G | ✓ |
| steps[0].explanation | lessonGuides.ts:660 | — | 공부해요, 먹어요 et 만나요 sont des activités ; 있어요 indique une présence ou une position. Regarde le verbe avant de choisir la particule. | G | FR-173 |
| steps[1].title | lessonGuides.ts:663 | — | Marque le lieu selon le verbe | G | ✓ |
| steps[1].explanation | lessonGuides.ts:665 | — | Pour une action : 카페에서 공부해요, 집에서 밥을 먹어요. Pour une position : 학교에 있어요, 도서관에 있어요. La particule suit immédiatement le lieu. | G | ✓ |
| steps[2].title | lessonGuides.ts:668 | — | Distingue destination et direction | G | ✓ |
| steps[2].explanation | lessonGuides.ts:670 | — | Ne confonds pas avec 로/으로 (« vers », direction) ni 까지 (« jusqu’à », limite). Avec 가요/와요, 에 peut aussi indiquer la destination : 학교에 가요 n’équivaut pas à 학교에서 공부해요. | G | FR-171 |
| examples[0].french | lessonGuides.ts:676 | 카페에서 공부해요. | J’étudie au café. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:678 | 카페에서 | au café | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:678 | 카페에서 | lieu de l’action | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:679 | 공부해요 | j’étudie | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:679 | 공부해요 | action | G | ✓ |
| examples[1].french | lessonGuides.ts:684 | 학교에 있어요. | Je suis à l’école. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:686 | 학교에 | à l’école | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:686 | 학교에 | position avec 에 | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:687 | 있어요 | je suis / je me trouve | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:687 | 있어요 | présence | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:693 | — | Dire 카페에 공부해요 pour « j’étudie au café ». | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:694 | — | Le café est le lieu de l’action : 카페에서 공부해요. 에 conviendrait avec 카페에 있어요. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:697 | — | Employer 에서 pour une position, ou 로/으로 ou 까지 pour situer une activité. | G | FR-174 |
| commonMistakes[1].correction | lessonGuides.ts:698 | — | Pour une position : 학교에 있어요. Pour une activité : 집에서 밥을 먹어요. 로/으로 indique plutôt la direction ; 까지, la limite d’un trajet. | G | ✓ |
| memoryTip | lessonGuides.ts:702 | — | Action sur place → 에서. Simple présence → 에. Direction ou limite du trajet → 로/으로 ou 까지. | G | ✓ |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| cafe-action | Choisis la particule qui situe l’action d’étudier au café. | CONTEXTE<br>Tu es déjà au café et tu y étudies maintenant. Tu précises le lieu de l’activité, pas ta destination.<br>PHRASE À COMPLÉTER<br>« 카페&#95;&#95; 공부해요. » | 에서 | 카페 → café |
| school-static | Indique où se trouve ton ami, sans décrire une action. | CONTEXTE<br>On te demande où est ton ami : il se trouve déjà à l’école, sans indication d’activité ni de déplacement.<br>PHRASE À COMPLÉTER<br>« 학교&#95;&#95; 있어요. » | 에 | 학교 → école |
| home-action | Choisis la particule qui situe le repas chez toi. | CONTEXTE<br>Tu es déjà à la maison et tu y manges maintenant, sans parler d’un déplacement.<br>PHRASE À COMPLÉTER<br>« 집&#95;&#95; 밥을 먹어요. » | 에서 | 집 → maison · 밥 → repas |
| library-static | Situe le livre à la bibliothèque sans décrire une activité. | CONTEXTE<br>On te demande où est un livre : il se trouve déjà à la bibliothèque. Tu ne décris ni lecture ni déplacement.<br>PHRASE À COMPLÉTER<br>« 도서관&#95;&#95; 있어요. » | 에 | 도서관 → bibliothèque |
| restaurant-action | Choisis la particule qui situe votre rencontre au restaurant. | CONTEXTE<br>Tu retrouves ton ami au restaurant. Tu précises où a lieu la rencontre, pas la direction de ton trajet.<br>PHRASE À COMPLÉTER<br>« 식당&#95;&#95; 친구를 만나요. » | 에서 | 식당 → restaurant · 친구 → ami |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| cafe-action.prompt | practiceDrills.ts:866 | Choisis la particule qui situe l’action d’étudier au café. | D+R | ✓ |
| cafe-action.context | practiceDrills.ts:865 | Tu es déjà au café et tu y étudies maintenant. Tu précises le lieu de l’activité, pas ta destination. | L+R | ✓ |
| cafe-action · 카페 | vocabularyHints10to19.ts:23 | café | A | ✓ |
| school-static.prompt | practiceDrills.ts:878 | Indique où se trouve ton ami, sans décrire une action. | D+R | ✓ |
| school-static.context | practiceDrills.ts:877 | On te demande où est ton ami : il se trouve déjà à l’école, sans indication d’activité ni de déplacement. | L+R | FR-176 |
| school-static · 학교 | vocabularyHints10to19.ts:26 | école | A | ✓ |
| home-action.prompt | practiceDrills.ts:890 | Choisis la particule qui situe le repas chez toi. | D+R | ✓ |
| home-action.context | practiceDrills.ts:889 | Tu es déjà à la maison et tu y manges maintenant, sans parler d’un déplacement. | L+R | ✓ |
| home-action · 집 | vocabularyHints10to19.ts:29 | maison | A | ✓ |
| home-action · 밥 | vocabularyHints10to19.ts:30 | repas | A | ✓ |
| library-static.prompt | practiceDrills.ts:902 | Situe le livre à la bibliothèque sans décrire une activité. | D+R | ✓ |
| library-static.context | practiceDrills.ts:901 | On te demande où est un livre : il se trouve déjà à la bibliothèque. Tu ne décris ni lecture ni déplacement. | L+R | FR-178 |
| library-static · 도서관 | vocabularyHints10to19.ts:33 | bibliothèque | A | ✓ |
| restaurant-action.prompt | practiceDrills.ts:914 | Choisis la particule qui situe votre rencontre au restaurant. | D+R | ✓ |
| restaurant-action.context | practiceDrills.ts:913 | Tu retrouves ton ami au restaurant. Tu précises où a lieu la rencontre, pas la direction de ton trajet. | L+R | ✓ |
| restaurant-action · 식당 | vocabularyHints10to19.ts:36 | restaurant | A | ✓ |
| restaurant-action · 친구 | vocabularyHints10to19.ts:37 | ami | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| cafe-action | Juste · 에서 | Oui, 카페에서 situe l’activité d’étudier au café, et non un déplacement.<br>카페에서 공부해요 signifie « j’étudie au café ». 에서 situe l’action d’étudier ; 에 servirait plutôt à situer quelqu’un avec 있어요. | practiceDrills.ts:863 · [stageId].tsx:141 | FR-175, FR-172 |
| cafe-action | Erreur · 에 | Tu as choisi « 에 » : 카페에 있어요 signifie « je suis au café » : 에 situe une présence. Mais 공부해요 décrit l’activité d’étudier ; pour dire où tu étudies, utilise 카페에서 공부해요. | feedback.ts:788 | FR-180 |
| cafe-action | Erreur · 로 | Tu as choisi « 로 » : 카페로 signifie « vers le café » avec un verbe comme 가요. Tu es déjà au café et tu y étudies : 카페에서 공부해요 situe l’activité, pas le trajet. | feedback.ts:789 | ✓ |
| cafe-action | Erreur · 까지 | Tu as choisi « 까지 » : 카페까지 marque une limite ou un point d’arrivée, « jusqu’au café ». Ici, tu précises où se déroule l’étude : 카페에서 공부해요. | feedback.ts:790 | FR-181 |
| school-static | Juste · 에 | Oui, 학교에 있어요 situe une personne déjà à l’école, sans décrire une activité.<br>학교에 있어요 indique que ton ami est à l’école. Avec 있어요 pour exprimer une position, le lieu prend 에 ; 학교에서 servirait pour une activité sur place. | practiceDrills.ts:875 · [stageId].tsx:144 | ✓ |
| school-static | Erreur · 에서 | Tu as choisi « 에서 » : 학교에서 공부해요 situe une action à l’école. Ici, 있어요 indique simplement où est ton ami, sans activité précisée : 학교에 있어요. | feedback.ts:793 | ✓ |
| school-static | Erreur · 로 | Tu as choisi « 로 » : 학교로 signifie « vers l’école », par exemple 학교로 가요. Ton ami y est déjà : pour sa position, dis 학교에 있어요. | feedback.ts:794 | ✓ |
| school-static | Erreur · 까지 | Tu as choisi « 까지 » : 학교까지 indique une limite ou destination « jusqu’à l’école ». On te demande où se trouve ton ami, et non jusqu’où il va : 학교에 있어요. | feedback.ts:795 | ✓ |
| home-action | Juste · 에서 | Oui, 집에서 밥을 먹어요 situe le repas chez toi, là où tu manges.<br>집에서 밥을 먹어요 signifie « je mange à la maison ». 에서 situe l’action de manger ; 집에 있어요 décrirait simplement ta présence chez toi. | practiceDrills.ts:887 · [stageId].tsx:147 | FR-179 |
| home-action | Erreur · 에 | Tu as choisi « 에 » : 집에 있어요 indiquerait que tu es chez toi. Mais la phrase raconte où tu manges : 집에서 밥을 먹어요 marque le lieu du repas. | feedback.ts:798 | ✓ |
| home-action | Erreur · 으로 | Tu as choisi « 으로 » : 집으로 indique une direction « vers la maison », par exemple 집으로 가요. Tu es déjà chez toi et tu y manges : 집에서 밥을 먹어요. | feedback.ts:799 | ✓ |
| home-action | Erreur · 까지 | Tu as choisi « 까지 » : 집까지 signifie « jusqu’à la maison » et désigne une limite de trajet. Ici, il ne s’agit pas d’un trajet, mais d’un repas à la maison : 집에서 밥을 먹어요. | feedback.ts:800 | ✓ |
| library-static | Juste · 에 | Oui, 도서관에 있어요 indique où se trouve le livre, sans action.<br>도서관에 있어요 indique que le livre se trouve à la bibliothèque. Pour cette position avec 있어요, utilise 에, pas le 에서 d’une action sur place. | practiceDrills.ts:899 · [stageId].tsx:150 | FR-177 |
| library-static | Erreur · 에서 | Tu as choisi « 에서 » : 도서관에서 책을 읽어요 situe une lecture à la bibliothèque. Mais ici, tu dis seulement où le livre se trouve : 도서관에 있어요. | feedback.ts:803 | ✓ |
| library-static | Erreur · 으로 | Tu as choisi « 으로 » : 도서관으로 désigne une direction « vers la bibliothèque ». Or le livre s’y trouve déjà : 도서관에 있어요 indique sa position. | feedback.ts:804 | ✓ |
| library-static | Erreur · 까지 | Tu as choisi « 까지 » : 도서관까지 marque « jusqu’à la bibliothèque », une limite de déplacement ou d’étendue. Tu situes simplement le livre : 도서관에 있어요. | feedback.ts:805 | FR-182 |
| restaurant-action | Juste · 에서 | Oui, 식당에서 친구를 만나요 indique où se déroule la rencontre.<br>식당에서 친구를 만나요 situe la rencontre au restaurant. 에서 marque le lieu de l’action 만나요 ; 를 marque déjà l’ami rencontré. | practiceDrills.ts:911 · [stageId].tsx:153 | ✓ |
| restaurant-action | Erreur · 에 | Tu as choisi « 에 » : 식당에 있어요 situerait une présence au restaurant. Mais avec 친구를 만나요, tu indiques où se déroule une rencontre : 식당에서 친구를 만나요. | feedback.ts:808 | ✓ |
| restaurant-action | Erreur · 으로 | Tu as choisi « 으로 » : 식당으로 signifie « vers le restaurant », avec un déplacement comme 식당으로 가요. Ici, tu situes la rencontre elle-même : 식당에서 친구를 만나요. | feedback.ts:809 | ✓ |
| restaurant-action | Erreur · 까지 | Tu as choisi « 까지 » : 식당까지 signifie « jusqu’au restaurant », une limite de trajet. Pour dire où tu rencontres ton ami, choisis 식당에서 친구를 만나요. | feedback.ts:810 | ✓ |

</details>

<a id="v12"></a>
### L12 · Indiquer destination ou heure

[Constats de la leçon](#l12) · 5 exercices · 20 réponses contrôlées · 7 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| destination-and-time.title | stages.ts:340 | — | Indiquer destination ou heure | H | FR-202 |
| destination-and-time.communicativeGoal | stages.ts:341 | — | Préciser où l’on va ou à quel moment | H | FR-203 |
| introduction | lessonGuides.ts:707 | — | 에 peut marquer un point vers lequel on se déplace ou un moment précis. Le verbe qui suit permet de savoir si 에 signifie « à destination de » ou « à telle heure ». | G | FR-183 |
| mainRule | lessonGuides.ts:709 | — | 에 indique la destination avec 가요/와요 (서울에 가요, 학교에 와요) ou l’heure et le jour précis (두 시에 만나요, 월요일에 출발해요). Distingue-le de 에서 (origine), 부터 (début) et 까지 (limite). | G | FR-184 |
| formula.pattern | lessonGuides.ts:711 | — | destination + 에 + 가요/와요  ·  heure ou jour + 에 + action | G | FR-185 |
| formula.explanation | lessonGuides.ts:713 | — | 서울에 가요 signifie « je vais à Séoul » ; 서울에서 가요 peut signifier « je pars de Séoul ». 두 시에 친구를 만나요 fixe un rendez-vous à deux heures ; 두 시부터 signifie « à partir de deux heures ». | G | ✓ |
| steps[0].title | lessonGuides.ts:717 | — | Repère le déplacement | G | ✓ |
| steps[0].explanation | lessonGuides.ts:719 | — | Avec 가요 et 와요, marque le point d’arrivée par 에 : 서울에 가요, 학교에 와요. Pour parler de l’endroit d’où l’on vient, 에서 peut changer complètement le sens : 학교에서 와요. | G | ✓ |
| steps[1].title | lessonGuides.ts:722 | — | Repère le moment précis | G | ✓ |
| steps[1].explanation | lessonGuides.ts:724 | — | Pour une heure ou un jour précis : 두 시에 친구를 만나요, 월요일에 출발해요, 아침 여덟 시에 일어나요. À ce niveau, retiens 두 시 et 여덟 시 avec les nombres natifs. | G | FR-186 |
| steps[2].title | lessonGuides.ts:727 | — | Distingue origine, limite et objet | G | FR-187 |
| steps[2].explanation | lessonGuides.ts:729 | — | 부터 marque un début (두 시부터) et 까지 une limite : 학교까지 와요 signifie « venir jusqu’à l’école », 여덟 시까지 « au plus tard à huit heures ». Ces expressions peuvent être grammaticales mais ne donnent pas simplement une destination ou une heure exacte. 을/를 marque un objet, pas l’heure ou la destination visée ici. | G | FR-188 |
| examples[0].french | lessonGuides.ts:735 | 세 시에 서울역에 가요. | Je vais à la gare de Séoul à trois heures. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:737 | 세 시에 | à trois heures | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:737 | 세 시에 | moment précis | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:738 | 서울역에 | à la gare de Séoul | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:738 | 서울역에 | destination | G | ✓ |
| examples[0].parts[2].french | lessonGuides.ts:739 | 가요 | je vais | G | ✓ |
| examples[0].parts[2].role | lessonGuides.ts:739 | 가요 | déplacement | G | ✓ |
| examples[1].french | lessonGuides.ts:744 | 두 시에 친구를 만나요. | Je retrouve un ami à deux heures. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:746 | 두 시에 | à deux heures | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:746 | 두 시에 | moment précis | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:747 | 친구를 | un ami | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:747 | 친구를 | personne rencontrée | G | ✓ |
| examples[1].parts[2].french | lessonGuides.ts:748 | 만나요 | je retrouve | G | ✓ |
| examples[1].parts[2].role | lessonGuides.ts:748 | 만나요 | action | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:754 | — | Employer 에서 pour une destination sans point de départ : 서울역에서 가요. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:755 | — | Le lieu visé prend 에 : 서울역에 가요. 에서 indiquerait plutôt le lieu de départ ou d’une action. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:758 | — | Confondre l’heure précise et le début ou la limite d’une période. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:759 | — | Deux heures exactement → 두 시에 ; à partir de deux heures → 두 시부터 ; au plus tard à huit heures → 여덟 시까지. Le sens change selon la particule. | G | FR-189 |
| memoryTip | lessonGuides.ts:763 | — | 에 pointe vers un lieu d’arrivée ou vers une heure exacte. 에서 / 부터 partent d’un point ; 까지 indique une limite. | G | FR-190 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| seoul-destination | Complète avec la particule qui indique ta destination, Séoul. | CONTEXTE<br>Tu annonces que tu vas à Séoul. Séoul est ton point d’arrivée ; ton point de départ n’est pas indiqué.<br>PHRASE À COMPLÉTER<br>« 서울&#95;&#95; 가요. » | 에 | 서울 → Séoul |
| school-destination | Complète pour indiquer que la personne vient à l’école. | CONTEXTE<br>Tu attends à l’école. Une personne vient te rejoindre ici ; l’école est son point d’arrivée, pas son point de départ ni une limite de trajet.<br>PHRASE À COMPLÉTER<br>« 학교&#95;&#95; 와요. » | 에 | 학교 → école |
| two-time | Complète avec la particule qui fixe le rendez-vous à deux heures. | CONTEXTE<br>Tu as rendez-vous avec un ami à deux heures précises. Tu indiques l’heure de la rencontre, sans parler du début d’une plage horaire.<br>PHRASE À COMPLÉTER<br>« 두 시&#95;&#95; 친구를 만나요. » | 에 | 두 시 → deux heures · 친구 → ami |
| monday-time | Complète pour indiquer que le départ a lieu lundi. | CONTEXTE<br>Ton départ est prévu lundi. Tu précises le jour de cet événement, et non le début d’une période de départs.<br>PHRASE À COMPLÉTER<br>« 월요일&#95;&#95; 출발해요. » | 에 | 월요일 → lundi |
| morning-time | Complète avec la particule qui marque l’heure précise du réveil. | CONTEXTE<br>Tu expliques que tu te lèves exactement à huit heures du matin, pas simplement avant cette heure.<br>PHRASE À COMPLÉTER<br>« 아침 여덟 시&#95;&#95; 일어나요. » | 에 | 아침 → matin · 여덟 시 → huit heures |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| seoul-destination.prompt | practiceDrills.ts:928 | Complète avec la particule qui indique ta destination, Séoul. | D+R | FR-191 |
| seoul-destination.context | practiceDrills.ts:927 | Tu annonces que tu vas à Séoul. Séoul est ton point d’arrivée ; ton point de départ n’est pas indiqué. | L+R | ✓ |
| seoul-destination · 서울 | vocabularyHints10to19.ts:40 | Séoul | A | ✓ |
| school-destination.prompt | practiceDrills.ts:939 | Complète pour indiquer que la personne vient à l’école. | D+R | FR-193 |
| school-destination.context | practiceDrills.ts:938 | Tu attends à l’école. Une personne vient te rejoindre ici ; l’école est son point d’arrivée, pas son point de départ ni une limite de trajet. | L+R | FR-192 |
| school-destination · 학교 | vocabularyHints10to19.ts:43 | école | A | ✓ |
| two-time.prompt | practiceDrills.ts:950 | Complète avec la particule qui fixe le rendez-vous à deux heures. | D+R | ✓ |
| two-time.context | practiceDrills.ts:949 | Tu as rendez-vous avec un ami à deux heures précises. Tu indiques l’heure de la rencontre, sans parler du début d’une plage horaire. | L+R | ✓ |
| two-time · 두 시 | vocabularyHints10to19.ts:46 | deux heures | A | ✓ |
| two-time · 친구 | vocabularyHints10to19.ts:47 | ami | A | ✓ |
| monday-time.prompt | practiceDrills.ts:961 | Complète pour indiquer que le départ a lieu lundi. | D+R | ✓ |
| monday-time.context | practiceDrills.ts:960 | Ton départ est prévu lundi. Tu précises le jour de cet événement, et non le début d’une période de départs. | L+R | FR-206 |
| monday-time · 월요일 | vocabularyHints10to19.ts:50 | lundi | A | ✓ |
| morning-time.prompt | practiceDrills.ts:972 | Complète avec la particule qui marque l’heure précise du réveil. | D+R | FR-195 |
| morning-time.context | practiceDrills.ts:971 | Tu expliques que tu te lèves exactement à huit heures du matin, pas simplement avant cette heure. | L+R | ✓ |
| morning-time · 아침 | vocabularyHints10to19.ts:53 | matin | A | ✓ |
| morning-time · 여덟 시 | vocabularyHints10to19.ts:54 | huit heures | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| seoul-destination | Juste · 에 | Oui, 서울에 가요 marque Séoul comme destination, pas comme point de départ.<br>서울에 가요 situe Séoul comme destination. 서울에서 가요 pourrait décrire un départ depuis Séoul, mais ce n’est pas le sens demandé ; 에 désigne ici le lieu vers lequel on va. | practiceDrills.ts:925 · [stageId].tsx:124 | FR-204 |
| seoul-destination | Erreur · 에서 | Tu as choisi « 에서 » : 서울에서 가요 peut être une phrase grammaticale si Séoul est le point de départ. Ici, Séoul est la destination : 서울에 가요. | feedback.ts:842 | ✓ |
| seoul-destination | Erreur · 을 | Tu as choisi « 을 » : 을 marque généralement un objet direct ou certains parcours, pas simplement la ville visée avec 가요. Pour dire que tu vas à Séoul : 서울에 가요. | feedback.ts:843 | FR-197 |
| seoul-destination | Erreur · 부터 | Tu as choisi « 부터 » : 서울부터 indique plutôt un départ depuis Séoul ou le début d’un itinéraire. Ici, Séoul est ton point d’arrivée : 서울에 가요. | feedback.ts:844 | ✓ |
| school-destination | Juste · 에 | Oui, 학교에 와요 indique l’école comme point d’arrivée de la personne.<br>학교에 와요 signifie qu’une personne vient à l’école. 학교에서 와요 pourrait signifier qu’elle arrive de l’école ; 학교까지 와요 mettrait plutôt l’accent sur la limite atteinte. | practiceDrills.ts:936 · [stageId].tsx:127 | ✓ |
| school-destination | Erreur · 에서 | Tu as choisi « 에서 » : 학교에서 와요 pourrait vouloir dire que la personne vient de l’école : 학교 est alors le lieu d’origine. Ici, elle vient à l’école : 학교에 와요. | feedback.ts:847 | ✓ |
| school-destination | Erreur · 를 | Tu as choisi « 를 » : 를 marque normalement un objet direct, pas le lieu où l’on vient. Dans cette phrase, l’école est le point d’arrivée : 학교에 와요. | feedback.ts:848 | FR-198 |
| school-destination | Erreur · 까지 | Tu as choisi « 까지 » : 학교까지 와요 est grammatical et souligne que la personne vient jusqu’à l’école, comme limite du trajet. Ici, tu indiques simplement sa destination : 학교에 와요. | feedback.ts:849 | ✓ |
| two-time | Juste · 에 | Oui, 두 시에 fixe la rencontre à deux heures précises.<br>두 시에 친구를 만나요 fixe la rencontre à deux heures précises. 두 시부터 situerait plutôt le début d’une période, pas l’heure ponctuelle du rendez-vous. | practiceDrills.ts:947 · [stageId].tsx:130 | FR-205 |
| two-time | Erreur · 에서 | Tu as choisi « 에서 » : 에서 indique notamment le lieu d’une action ou un point de départ. Mais 두 시 est ici l’heure précise du rendez-vous : 두 시에 친구를 만나요. | feedback.ts:852 | ✓ |
| two-time | Erreur · 부터 | Tu as choisi « 부터 » : 두 시부터 veut dire « à partir de deux heures » : cela marque le début d’une période. Ici, la rencontre est fixée précisément à deux heures : 두 시에 친구를 만나요. | feedback.ts:853 | ✓ |
| two-time | Erreur · 를 | Tu as choisi « 를 » : 를 marque l’objet direct : 친구를 est déjà la personne rencontrée. 두 시 indique l’heure du rendez-vous et prend 에 : 두 시에 친구를 만나요. | feedback.ts:854 | ✓ |
| monday-time | Juste · 에 | Oui, 월요일에 fixe le départ au lundi, sans indiquer une période.<br>월요일에 출발해요 signifie que tu pars lundi. 월요일부터 indiquerait plutôt le début d’une période à partir de lundi ; ici, tu donnes le jour précis du départ. | practiceDrills.ts:958 · [stageId].tsx:133 | ✓ |
| monday-time | Erreur · 에서 | Tu as choisi « 에서 » : 에서 sert notamment à situer une action dans un lieu, pas à fixer ce départ à un jour précis. Pour dire « je pars lundi » : 월요일에 출발해요. | feedback.ts:857 | ✓ |
| monday-time | Erreur · 부터 | Tu as choisi « 부터 » : 월요일부터 veut dire « à partir de lundi » et introduit le début d’une période. Ici, le départ a lieu lundi, un jour précis : 월요일에 출발해요. | feedback.ts:858 | ✓ |
| monday-time | Erreur · 를 | Tu as choisi « 를 » : 를 est une particule d’objet direct ; lundi n’est pas ce qu’on fait partir. C’est le jour fixé pour le départ : 월요일에 출발해요. | feedback.ts:859 | FR-199 |
| morning-time | Juste · 에 | Oui, 아침 여덟 시에 fixe le réveil à huit heures exactes.<br>아침 여덟 시에 일어나요 fixe le réveil à huit heures du matin. 여덟 시까지 일어나요 voudrait plutôt dire qu’on se lève au plus tard à huit heures. | practiceDrills.ts:969 · [stageId].tsx:136 | FR-194, FR-196 |
| morning-time | Erreur · 에서 | Tu as choisi « 에서 » : 에서 peut indiquer le lieu d’une activité ou un point de départ, pas l’heure exacte du réveil dans cette phrase. Ici : 아침 여덟 시에 일어나요. | feedback.ts:862 | FR-200 |
| morning-time | Erreur · 까지 | Tu as choisi « 까지 » : 아침 여덟 시까지 일어나요 peut vouloir dire que tu te lèves au plus tard à huit heures. Mais tu dis que tu te lèves exactement à huit heures : 아침 여덟 시에 일어나요. | feedback.ts:863 | ✓ |
| morning-time | Erreur · 를 | Tu as choisi « 를 » : 를 marque un objet direct, tandis que 아침 여덟 시 précise le moment du réveil. Pour une heure exacte, utilise 에 : 아침 여덟 시에 일어나요. | feedback.ts:864 | FR-201 |

</details>

<a id="v13"></a>
### L13 · Exprimer l’appartenance

[Constats de la leçon](#l13) · 5 exercices · 20 réponses contrôlées · 6 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| possession.title | stages.ts:365 | — | Exprimer l’appartenance | H | ✓ |
| possession.communicativeGoal | stages.ts:366 | — | Parler de ce qui appartient à quelqu’un | H | ✓ |
| introduction | lessonGuides.ts:768 | — | La particule 의 relie un possesseur à ce qui lui appartient. Dans la conversation, 저의 devient souvent 제 et 나의 devient 내 : ces formes courtes sont à reconnaître et à employer. | G | ✓ |
| mainRule | lessonGuides.ts:770 | — | Pour « mon », choisis 제 devant le nom au registre poli (제 표, 제 이름, 제 여권) et 내 avec un ami proche (내 가방이야). Pour le sac de l’ami, relie 친구 et 가방 par 의 : 친구의 가방. | G | ✓ |
| formula.pattern | lessonGuides.ts:772 | — | 친구 + 의 + 가방  ·  제 + nom (poli)  ·  내 + nom (familier) | G | ✓ |
| formula.explanation | lessonGuides.ts:774 | — | 친구의 가방 signifie « le sac de l’ami ». 제 est la forme contractée de 저의 et 내 celle de 나의. 저 ou 제가 sont des pronoms, pas « mon » ; 저 devant 표 peut aussi désigner « ce billet là-bas ». | G | FR-209 |
| steps[0].title | lessonGuides.ts:778 | — | Nomme le possesseur | G | ✓ |
| steps[0].explanation | lessonGuides.ts:780 | — | Ton propre billet ou passeport face à un agent → 제 표, 제 여권. Ton sac avec un proche → 내 가방. Un sac appartenant à un ami → 친구의 가방. | G | ✓ |
| steps[1].title | lessonGuides.ts:783 | — | Relie les deux noms | G | ✓ |
| steps[1].explanation | lessonGuides.ts:785 | — | Entre deux noms, 의 relie le possesseur à l’objet : 친구의 가방, « le sac de l’ami ». À l’oral, cette particule peut être omise, mais l’exercice te demande de l’utiliser explicitement. | G | ✓ |
| steps[2].title | lessonGuides.ts:788 | — | Choisis le registre de « mon » | G | ✓ |
| steps[2].explanation | lessonGuides.ts:790 | — | 제 convient face à un professeur, un contrôleur ou un agent ; 내, avec un ami proche et une fin de phrase familière (-이야). 저 et 나 signifient « moi », 제가 « moi » sujet : ils ne remplacent pas le possessif. | G | ✓ |
| examples[0].french | lessonGuides.ts:796 | 제 이름은 마크예요. | Mon nom est Marc. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:798 | 제 이름은 | mon nom | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:798 | 제 이름은 | possesseur contracté + thème | G | FR-210 |
| examples[0].parts[1].french | lessonGuides.ts:799 | 마크예요 | est Marc | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:799 | 마크예요 | identification | G | ✓ |
| examples[1].french | lessonGuides.ts:804 | 친구의 가방이에요. | C’est le sac d’un ami. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:806 | 친구의 | d’un ami | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:806 | 친구의 | possesseur | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:807 | 가방이에요 | c’est un sac | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:807 | 가방이에요 | chose possédée | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:813 | — | Employer 저 ou 제가 pour dire « mon », ou choisir 내 dans un échange poli. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:814 | — | 제 signifie « mon » poli, 내 « mon » familier. 저 / 제가 désignent « moi » ; 저 devant un nom peut aussi signifier « ce… là-bas », pas la possession. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:817 | — | Confondre la possession avec le sujet (친구가 가방이에요) ou inverser les noms (가방의 친구). | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:818 | — | Pour dire « le sac de l’ami », relie 친구 au sac par 의 : 친구의 가방. 친구가 marque le sujet et ne remplace pas « de ». | G | FR-211 |
| memoryTip | lessonGuides.ts:822 | — | À qui appartient l’objet ? À moi, face à un inconnu → 제 ; à moi, avec un proche → 내 ; à un ami → 친구의 + nom. | G | ✓ |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| my-ticket-employee | Complète avec « mon » au registre poli, devant 표. | CONTEXTE<br>Tu présentes ton propre billet à un contrôleur que tu ne connais pas. Tu veux dire poliment « c’est mon billet », pas désigner un billet éloigné.<br>PHRASE À COMPLÉTER<br>« 이건 &#95;&#95; 표예요. » | 제 | 표 → ticket |
| my-name-professor | Complète devant 이름 avec la forme polie de « mon ». | CONTEXTE<br>Tu te présentes à un professeur qui ne te connaît pas. Tu donnes ton propre prénom dans une conversation polie, sans parler familièrement.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 이름은 마크예요. » | 제 | 이름 → nom |
| my-passport-agent | Complète avec « mon » au registre poli devant 여권. | CONTEXTE<br>Au contrôle des passeports, un agent te demande à qui appartient le document que tu lui tends. Tu réponds poliment qu’il est à toi.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 여권이에요. » | 제 | 여권 → passeport |
| my-bag-close-friend | Complète avec la forme familière de « mon » devant 가방. | CONTEXTE<br>Tu parles à un ami très proche, naturellement en style familier (-이야), et tu lui dis que ce sac est le tien.<br>PHRASE À COMPLÉTER<br>« 이건 &#95;&#95; 가방이야. » | 내 | 가방 → sac |
| friends-bag | Complète entre 친구 et 가방 avec la particule qui signifie « de ». | CONTEXTE<br>Tu expliques à qui appartient le sac : il est à un ami, et non à toi. Dans cet exercice, on demande explicitement la construction avec la particule possessive 의.<br>PHRASE À COMPLÉTER<br>« 친구&#95;&#95; 가방이에요. » | 의 | 친구 → ami · 가방 → sac |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| my-ticket-employee.prompt | practiceDrills.ts:1042 | Complète avec « mon » au registre poli, devant 표. | D+R | ✓ |
| my-ticket-employee.context | practiceDrills.ts:1041 | Tu présentes ton propre billet à un contrôleur que tu ne connais pas. Tu veux dire poliment « c’est mon billet », pas désigner un billet éloigné. | L+R | FR-218 |
| my-ticket-employee · 표 | vocabularyHints10to19.ts:57 | ticket | A | FR-220 |
| my-name-professor.prompt | practiceDrills.ts:1053 | Complète devant 이름 avec la forme polie de « mon ». | D+R | ✓ |
| my-name-professor.context | practiceDrills.ts:1052 | Tu te présentes à un professeur qui ne te connaît pas. Tu donnes ton propre prénom dans une conversation polie, sans parler familièrement. | L+R | FR-219 |
| my-name-professor · 이름 | vocabularyHints10to19.ts:60 | nom | A | ✓ |
| my-passport-agent.prompt | practiceDrills.ts:1064 | Complète avec « mon » au registre poli devant 여권. | D+R | ✓ |
| my-passport-agent.context | practiceDrills.ts:1063 | Au contrôle des passeports, un agent te demande à qui appartient le document que tu lui tends. Tu réponds poliment qu’il est à toi. | L+R | ✓ |
| my-passport-agent · 여권 | vocabularyHints10to19.ts:63 | passeport | A | ✓ |
| my-bag-close-friend.prompt | practiceDrills.ts:1075 | Complète avec la forme familière de « mon » devant 가방. | D+R | ✓ |
| my-bag-close-friend.context | practiceDrills.ts:1074 | Tu parles à un ami très proche, naturellement en style familier (-이야), et tu lui dis que ce sac est le tien. | L+R | ✓ |
| my-bag-close-friend · 가방 | vocabularyHints10to19.ts:66 | sac | A | ✓ |
| friends-bag.prompt | practiceDrills.ts:1086 | Complète entre 친구 et 가방 avec la particule qui signifie « de ». | D+R | ✓ |
| friends-bag.context | practiceDrills.ts:1085 | Tu expliques à qui appartient le sac : il est à un ami, et non à toi. Dans cet exercice, on demande explicitement la construction avec la particule possessive 의. | L+R | FR-213 |
| friends-bag · 친구 | vocabularyHints10to19.ts:69 | ami | A | ✓ |
| friends-bag · 가방 | vocabularyHints10to19.ts:70 | sac | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| my-ticket-employee | Juste · 제 | Oui, 제 표 désigne ton billet en registre poli devant le contrôleur.<br>이건 제 표예요 signifie « c’est mon billet » en style poli. 제 est la forme possessive contractée de 저의. 내 est familier, 저 devant 표 peut désigner « ce billet là-bas » et 제가 marque le sujet, pas la possession. | practiceDrills.ts:1039 · [stageId].tsx:107 | FR-221 |
| my-ticket-employee | Erreur · 내 | Tu as choisi « 내 » : 내 표예요 signifie aussi « c’est mon billet », mais dans un registre familier. Tu parles à un contrôleur : préfère la forme polie 이건 제 표예요. | feedback.ts:895 | FR-207 |
| my-ticket-employee | Erreur · 저 | Tu as choisi « 저 » : 저 표 signifie « ce billet là-bas » quand 저 précède 표. Tu veux dire « mon billet », pas en montrer un autre : 이건 제 표예요. | feedback.ts:896 | ✓ |
| my-ticket-employee | Erreur · 제가 | Tu as choisi « 제가 » : 제가 est « moi » marqué comme sujet, pas « mon ». Devant 표, on utilise le possessif 제 : 이건 제 표예요. | feedback.ts:897 | ✓ |
| my-name-professor | Juste · 제 | Oui, 제 이름은 마크예요 emploie « mon » au registre poli.<br>제 이름은 마크예요 signifie « je m’appelle Marc » au style poli. 제 marque l’appartenance devant 이름 ; 저 est « moi », 제가 « moi » avec la particule de sujet, et 내 est familier. | practiceDrills.ts:1050 · [stageId].tsx:110 | ✓ |
| my-name-professor | Erreur · 내 | Tu as choisi « 내 » : 내 이름은 마크예요 serait grammatical, mais 내 signifie « mon » en style familier. Pour te présenter poliment à ton professeur : 제 이름은 마크예요. | feedback.ts:900 | FR-215 |
| my-name-professor | Erreur · 저 | Tu as choisi « 저 » : 저 devant 이름 peut montrer « ce nom-là », mais ce n’est pas le possessif « mon ». Pour donner ton propre nom poliment : 제 이름은 마크예요. | feedback.ts:901 | ✓ |
| my-name-professor | Erreur · 제가 | Tu as choisi « 제가 » : 제가 signifie « moi » en fonction de sujet, comme 제가 마크예요. Devant le nom 이름, il faut « mon » : 제 이름은 마크예요. | feedback.ts:902 | ✓ |
| my-passport-agent | Juste · 제 | Oui, 제 여권이에요 désigne poliment ton propre passeport.<br>제 여권이에요 signifie « c’est mon passeport » au registre poli. 제 modifie 여권 ; 내 signifie également « mon », mais au registre familier, et 저/제가 ne sont pas des possessifs. | practiceDrills.ts:1061 · [stageId].tsx:113 | ✓ |
| my-passport-agent | Erreur · 내 | Tu as choisi « 내 » : 내 여권이에요 signifie bien « c’est mon passeport », mais s’emploie au registre familier. Face à un agent, utilise la forme polie 제 여권이에요. | feedback.ts:905 | FR-208 |
| my-passport-agent | Erreur · 저 | Tu as choisi « 저 » : 저 여권 peut désigner « ce passeport là-bas », et non « mon passeport ». Tu identifies le document comme le tien : 제 여권이에요. | feedback.ts:906 | ✓ |
| my-passport-agent | Erreur · 제가 | Tu as choisi « 제가 » : 제가 signifie « moi » avec la particule de sujet 가. Ce n’est pas un possessif à placer devant 여권 : 제 여권이에요. | feedback.ts:907 | ✓ |
| my-bag-close-friend | Juste · 내 | Oui, 내 가방 est la forme familière naturelle avec 가방이야.<br>이건 내 가방이야 signifie « c’est mon sac » entre proches. 내 est la forme familière de « mon » ; 제 est plus humble et poli, tandis que 나 et 제가 ne sont pas des déterminants possessifs. | practiceDrills.ts:1072 · [stageId].tsx:116 | FR-214 |
| my-bag-close-friend | Erreur · 제 | Tu as choisi « 제 » : 제 가방 est un possessif poli grammaticalement correct, mais ta phrase finit en -이야 et s’adresse à un proche. Pour garder le style familier : 이건 내 가방이야. | feedback.ts:910 | FR-216 |
| my-bag-close-friend | Erreur · 나 | Tu as choisi « 나 » : 나 signifie « moi, je » ; pour dire « mon » devant 가방, il faut sa forme possessive 내 : 이건 내 가방이야. | feedback.ts:911 | ✓ |
| my-bag-close-friend | Erreur · 제가 | Tu as choisi « 제가 » : 제가 signifie « moi » comme sujet poli, pas « mon ». Pour parler de ton sac à un ami proche, utilise 내 : 이건 내 가방이야. | feedback.ts:912 | FR-217 |
| friends-bag | Juste · 의 | Oui, 친구의 가방 relie l’ami à ce qui lui appartient avec 의.<br>친구의 가방이에요 signifie « c’est le sac de l’ami ». 의 relie le possesseur 친구 au nom possédé 가방 ; à l’oral, on peut aussi omettre 의 dans certains contextes. | practiceDrills.ts:1083 · [stageId].tsx:119 | FR-212 |
| friends-bag | Erreur · 제 | Tu as choisi « 제 » : 제 signifie « mon » en style poli, mais ton exercice parle du sac de l’ami. Après 친구, il faut relier les deux noms avec 의 : 친구의 가방이에요. | feedback.ts:915 | ✓ |
| friends-bag | Erreur · 내 | Tu as choisi « 내 » : 내 signifie « mon » en style familier, pas « de l’ami ». Pour exprimer explicitement à qui appartient le sac : 친구의 가방이에요. | feedback.ts:916 | ✓ |
| friends-bag | Erreur · 가 | Tu as choisi « 가 » : 가 marque le sujet : 친구가 가방이에요 signifierait littéralement que l’ami est un sac ! Pour dire « le sac de l’ami », utilise 의 : 친구의 가방이에요. | feedback.ts:917 | ✓ |

</details>

<a id="v14"></a>
### L14 · Poser une question simple

[Constats de la leçon](#l14) · 5 exercices · 20 réponses contrôlées · 4 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| information-questions.title | stages.ts:385 | — | Poser une question simple | H | ✓ |
| information-questions.communicativeGoal | stages.ts:386 | — | Demander une information simple | H | ✓ |
| introduction | lessonGuides.ts:827 | — | Les mots interrogatifs remplacent directement l’information inconnue dans une phrase coréenne. Ils restent donc à la place naturelle du lieu, du moment, de la raison ou de la quantité demandée. | G | ✓ |
| mainRule | lessonGuides.ts:829 | — | Choisis l’information recherchée : 어디 (où), 언제 (quand), 왜 (pourquoi), 어떻게 (comment) ou 얼마 (prix). Conserve la phrase coréenne : 기차가 언제 와요?, 왜 택시를 타요?, 서울에 어떻게 가요?. | G | FR-222 |
| formula.pattern | lessonGuides.ts:831 | — | sujet ou contexte + question + verbe ?  ·  pourquoi : 왜 + phrase ? | G | FR-223 |
| formula.explanation | lessonGuides.ts:833 | — | 화장실이 어디예요? demande un lieu ; 기차가 언제 와요? l’heure ; 왜 택시를 타요? la raison ; 서울에 어떻게 가요? le moyen ; 이거 얼마예요? le prix. 무슨 signifie « quel » devant un nom (무슨 물건). | G | ✓ |
| steps[0].title | lessonGuides.ts:837 | — | Définis l’information recherchée | G | ✓ |
| steps[0].explanation | lessonGuides.ts:839 | — | Pour les toilettes : où ? → 어디. Pour le train : quand ? → 언제. Pour le taxi : pourquoi ? → 왜. Pour aller à Séoul : comment ? → 어떻게. Pour le prix d’un article : combien ? → 얼마. 얼마나 interroge plutôt le degré ou l’intensité. | G | FR-224 |
| steps[1].title | lessonGuides.ts:842 | — | Remplace le bon bloc | G | FR-233 |
| steps[1].explanation | lessonGuides.ts:844 | — | Ne place pas systématiquement le mot au début : 화장실이 어디예요?, 기차가 언제 와요?, 서울에 어떻게 가요?. 왜 peut se placer naturellement avant l’action : 왜 택시를 타요?. | G | FR-234 |
| steps[2].title | lessonGuides.ts:847 | — | Vérifie ce que demande la question | G | ✓ |
| steps[2].explanation | lessonGuides.ts:849 | — | Une autre question peut être correcte mais chercher autre chose : 기차가 왜 와요? (pourquoi ?) ne donne pas l’heure ; 서울에 언제 가요? (quand ?) ne demande pas le moyen. 어디 peut recevoir 에 ou 에서 ; 무슨 précède un nom : 무슨 일. | G | FR-225 |
| examples[0].french | lessonGuides.ts:855 | 화장실이 어디예요? | Où sont les toilettes ? | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:857 | 화장실이 | les toilettes | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:857 | 화장실이 | sujet de la question | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:858 | 어디예요? | sont où ? | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:858 | 어디예요? | emplacement recherché | G | ✓ |
| examples[1].french | lessonGuides.ts:863 | 이거 얼마예요? | Combien coûte cet article-ci ? | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:865 | 이거 | cet article-ci | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:865 | 이거 | élément évalué | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:866 | 얼마예요? | combien coûte-t-il ? | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:866 | 얼마예요? | prix inconnu | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:872 | — | Traduire l’ordre français et déplacer systématiquement le mot interrogatif au début. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:873 | — | Remplace seulement l’information inconnue à sa place coréenne : 기차가 언제 와요? « Quand arrive le train ? ». | G | FR-235 |
| commonMistakes[1].mistake | lessonGuides.ts:876 | — | Choisir une question grammaticale qui ne répond pas à la consigne, ou employer 무슨 sans nom. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:877 | — | 서울에 언제 가요? signifie « quand ? », et 서울에 어떻게 가요? « comment ? ». Pour demander un prix : 이거 얼마예요? ; 무슨 exige un nom derrière, comme 무슨 물건. | G | FR-226 |
| memoryTip | lessonGuides.ts:881 | — | Pose-toi d’abord « où, quand, pourquoi, comment ou combien ? ». Une autre réponse peut former une vraie question, mais ne pas demander la même information. | G | ✓ |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| where-toilet | Complète la question qui demande où se trouvent les toilettes. | CONTEXTE<br>Dans un établissement, tu cherches les toilettes. Tu demandes leur emplacement, pas leur horaire, leur état ni la raison de leur présence.<br>PHRASE À COMPLÉTER<br>« 화장실이 &#95;&#95;예요? » | 어디 | 화장실 → toilettes |
| when-train | Complète pour demander quand le train arrive. | CONTEXTE<br>À la gare, tu connais déjà le quai d’arrivée, mais tu ne sais pas à quelle heure le train arrive. Tu demandes le moment, pas la destination ou la cause.<br>PHRASE À COMPLÉTER<br>« 기차가 &#95;&#95; 와요? » | 언제 | 기차 → train |
| why-taxi | Complète la question qui demande la raison de prendre un taxi. | CONTEXTE<br>Ton ami a choisi de prendre un taxi plutôt que le métro. Tu veux comprendre sa raison, pas savoir où, quand ni comment il monte dedans.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 택시를 타요? » | 왜 | 택시 → taxi |
| how-go | Complète pour demander par quel moyen il va à Séoul. | CONTEXTE<br>Ton ami va à Séoul. Tu sais déjà sa destination, mais tu ignores s’il s’y rend en train, en bus ou autrement.<br>PHRASE À COMPLÉTER<br>« 서울에 &#95;&#95; 가요? » | 어떻게 | 서울 → Séoul |
| how-much-item | Complète pour demander combien coûte cet article. | CONTEXTE<br>Dans un magasin, tu montres un article à la vendeuse. Tu veux connaître son prix, pas son emplacement, sa date ni sa catégorie.<br>PHRASE À COMPLÉTER<br>« 이거 &#95;&#95;예요? » | 얼마 | — |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| where-toilet.prompt | practiceDrills.ts:1099 | Complète la question qui demande où se trouvent les toilettes. | D+R | FR-236 |
| where-toilet.context | practiceDrills.ts:1098 | Dans un établissement, tu cherches les toilettes. Tu demandes leur emplacement, pas leur horaire, leur état ni la raison de leur présence. | L+R | FR-228 |
| where-toilet · 화장실 | vocabularyHints10to19.ts:73 | toilettes | A | ✓ |
| when-train.prompt | practiceDrills.ts:1110 | Complète pour demander quand le train arrive. | D+R | ✓ |
| when-train.context | practiceDrills.ts:1109 | À la gare, tu connais déjà le quai d’arrivée, mais tu ne sais pas à quelle heure le train arrive. Tu demandes le moment, pas la destination ou la cause. | L+R | FR-238 |
| when-train · 기차 | vocabularyHints10to19.ts:76 | train | A | ✓ |
| why-taxi.prompt | practiceDrills.ts:1121 | Complète la question qui demande la raison de prendre un taxi. | D+R | FR-230 |
| why-taxi.context | practiceDrills.ts:1120 | Ton ami a choisi de prendre un taxi plutôt que le métro. Tu veux comprendre sa raison, pas savoir où, quand ni comment il monte dedans. | L+R | FR-229 |
| why-taxi · 택시 | vocabularyHints10to19.ts:79 | taxi | A | ✓ |
| how-go.prompt | practiceDrills.ts:1132 | Complète pour demander par quel moyen il va à Séoul. | D+R | ✓ |
| how-go.context | practiceDrills.ts:1131 | Ton ami va à Séoul. Tu sais déjà sa destination, mais tu ignores s’il s’y rend en train, en bus ou autrement. | L+R | ✓ |
| how-go · 서울 | vocabularyHints10to19.ts:82 | Séoul | A | ✓ |
| how-much-item.prompt | practiceDrills.ts:1143 | Complète pour demander combien coûte cet article. | D+R | ✓ |
| how-much-item.context | practiceDrills.ts:1142 | Dans un magasin, tu montres un article à la vendeuse. Tu veux connaître son prix, pas son emplacement, sa date ni sa catégorie. | L+R | FR-239 |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| where-toilet | Juste · 어디 | Oui, 어디 demande où sont les toilettes, sans interroger un horaire.<br>화장실이 어디예요? demande où sont les toilettes : 어디 remplace un lieu inconnu. 언제 vise un moment, 왜 une raison et 어떻게 une manière ou un état, avec une construction adaptée. | practiceDrills.ts:1096 · [stageId].tsx:90 | FR-227, FR-232 |
| where-toilet | Erreur · 언제 | Tu as choisi « 언제 » : 언제 demande « quand ». Pour les horaires des toilettes, on demanderait 언제 열어요? Ici, tu veux leur emplacement : 화장실이 어디예요? | feedback.ts:949 | ✓ |
| where-toilet | Erreur · 왜 | Tu as choisi « 왜 » : 왜 demande « pourquoi », mais 화장실이 왜예요? n’exprime pas naturellement où elles sont. Pour demander leur emplacement : 화장실이 어디예요? | feedback.ts:950 | ✓ |
| where-toilet | Erreur · 어떻게 | Tu as choisi « 어떻게 » : 어떻게 demande « comment ». Pour demander l’état des toilettes, on dirait plutôt 화장실이 어때요? Ici, tu cherches le lieu : 화장실이 어디예요? | feedback.ts:951 | ✓ |
| when-train | Juste · 언제 | Oui, 언제 demande le moment où le train arrive.<br>기차가 언제 와요? demande à quel moment le train arrive. 어디 viserait son lieu d’arrivée, 왜 la raison de sa venue et 어떻게 sa manière de venir. | practiceDrills.ts:1107 · [stageId].tsx:93 | FR-237 |
| when-train | Erreur · 어디 | Tu as choisi « 어디 » : 어디 demande « où » : pour préciser le lieu d’arrivée, on pourrait dire 기차가 어디에 와요? Tu connais le quai et demandes l’heure : 기차가 언제 와요? | feedback.ts:954 | ✓ |
| when-train | Erreur · 왜 | Tu as choisi « 왜 » : 기차가 왜 와요? est grammatical et demande pourquoi le train arrive. Mais tu veux connaître le moment de son arrivée : 기차가 언제 와요? | feedback.ts:955 | ✓ |
| when-train | Erreur · 어떻게 | Tu as choisi « 어떻게 » : 기차가 어떻게 와요? peut demander comment le train arrive, pas à quelle heure. Pour demander son moment d’arrivée : 기차가 언제 와요? | feedback.ts:956 | FR-240 |
| why-taxi | Juste · 왜 | Oui, 왜 demande la raison pour laquelle ton ami prend le taxi.<br>왜 택시를 타요? demande pourquoi la personne prend un taxi. 언제 demanderait quand, 어떻게 comment le prendre et 어디 nécessiterait ici une construction de lieu comme 어디에서. | practiceDrills.ts:1118 · [stageId].tsx:96 | ✓ |
| why-taxi | Erreur · 어디 | Tu as choisi « 어디 » : 어디 veut dire « où ». Pour demander où prendre un taxi, on dirait plutôt 어디에서 택시를 타요? Ici, tu demandes la raison du choix : 왜 택시를 타요? | feedback.ts:959 | ✓ |
| why-taxi | Erreur · 언제 | Tu as choisi « 언제 » : 언제 택시를 타요? est grammatical et demande à quel moment ton ami prend un taxi. Tu veux savoir pourquoi il a choisi ce moyen : 왜 택시를 타요? | feedback.ts:960 | ✓ |
| why-taxi | Erreur · 어떻게 | Tu as choisi « 어떻게 » : 어떻게 택시를 타요? peut demander comment prendre un taxi. Mais tu veux la raison de ce choix plutôt que sa méthode : 왜 택시를 타요? | feedback.ts:961 | FR-241 |
| how-go | Juste · 어떻게 | Oui, 어떻게 demande comment il va à Séoul, notamment par quel moyen.<br>서울에 어떻게 가요? demande comment la personne se rend à Séoul, notamment par quel moyen. 언제 questionnerait le moment, 왜 la raison, et 어디 demanderait un autre lieu avec une formulation adaptée. | practiceDrills.ts:1129 · [stageId].tsx:99 | FR-231 |
| how-go | Erreur · 어디 | Tu as choisi « 어디 » : 어디 demande « où ». Pour demander où exactement à Séoul, on dirait plutôt 서울 어디에 가요? Mais tu connais la destination et demandes le moyen : 서울에 어떻게 가요? | feedback.ts:964 | ✓ |
| how-go | Erreur · 언제 | Tu as choisi « 언제 » : 서울에 언제 가요? est correct, mais demande « quand vas-tu à Séoul ? ». Ici, tu cherches le moyen de transport : 서울에 어떻게 가요? | feedback.ts:965 | FR-242 |
| how-go | Erreur · 왜 | Tu as choisi « 왜 » : 서울에 왜 가요? est correct, mais demande « pourquoi vas-tu à Séoul ? ». Ici, tu demandes comment s’y rendre : 서울에 어떻게 가요? | feedback.ts:966 | FR-243 |
| how-much-item | Juste · 얼마 | Oui, 얼마예요? demande le prix de l’article que tu montres.<br>이거 얼마예요? demande le prix de cet article. 어디 demanderait un lieu, 언제 un moment, et 무슨 doit précéder un nom, par exemple 무슨 물건. | practiceDrills.ts:1140 · [stageId].tsx:102 | ✓ |
| how-much-item | Erreur · 어디 | Tu as choisi « 어디 » : 이거 어디예요? pourrait viser un lieu montré, mais pas le prix de l’article que tu tiens. Pour savoir combien il coûte : 이거 얼마예요? | feedback.ts:969 | ✓ |
| how-much-item | Erreur · 언제 | Tu as choisi « 언제 » : 이거 언제예요? pourrait demander quand a lieu un événement désigné par 이거. Ici, tu montres un article et demandes son prix : 이거 얼마예요? | feedback.ts:970 | ✓ |
| how-much-item | Erreur · 무슨 | Tu as choisi « 무슨 » : 무슨 signifie « quel / quelle sorte de » et se place devant un nom, comme 무슨 물건이에요? Il ne peut pas simplement remplacer le prix : 이거 얼마예요? | feedback.ts:971 | ✓ |

</details>

<a id="v15"></a>
### L15 · Dire « ne pas »

[Constats de la leçon](#l15) · 10 exercices · 40 réponses contrôlées · 11 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| simple-negation.title | stages.ts:417 | — | Dire « ne pas » | H | ✓ |
| simple-negation.communicativeGoal | stages.ts:418 | — | Dire « ne pas » et corriger une identité | H | FR-246 |
| introduction | lessonGuides.ts:886 | — | Ces exercices opposent deux cas : 안 nie une action ou une qualité (안 가요, 안 매워요), tandis que nom + 이/가 아니에요 nie une identité (« je ne suis pas… », « ce n’est pas… »). | G | ✓ |
| mainRule | lessonGuides.ts:888 | — | Pour nier une action ou une qualité, utilise 안 가요, 안 마셔요 ou 안 매워요. Avec 공부하다, place 안 devant 해요 pour former 공부 안 해요. Pour une identité, utilise nom + 이/가 아니에요 : 학생이 아니에요, 의사가 아니에요. | G | ✓ |
| formula.pattern | lessonGuides.ts:890 | — | action / adjectif : 안 + prédicat  ·  identité : nom + 이/가 아니에요 | G | FR-247 |
| formula.explanation | lessonGuides.ts:892 | — | 안 가요 (« je n’y vais pas »), 커피를 안 마셔요 (« je ne bois pas de café ») et 안 매워요 (« ce n’est pas épicé ») utilisent la forme courte. 가지 않아요 est aussi correct mais constitue une forme longue, non demandée ici. 학생이 아니에요 nie une identité. | G | ✓ |
| steps[0].title | lessonGuides.ts:896 | — | Décide ce que tu nies | G | ✓ |
| steps[0].explanation | lessonGuides.ts:898 | — | Ne pas aller, boire, acheter, étudier, ou ne pas être épicé → 안. Ne pas être étudiant ou médecin, ou dire que ce n’est pas le bon livre ou ton sac → nom + 이/가 아니에요. 없어요 signifie plutôt « ne pas avoir / ne pas se trouver ». | G | ✓ |
| steps[1].title | lessonGuides.ts:901 | — | Place la négation | G | ✓ |
| steps[1].explanation | lessonGuides.ts:903 | — | Place 안 devant le verbe ou l’adjectif conjugué, comme dans 안 가요, 안 사요 et 안 매워요. Dans 공부 안 해요, 안 se place entre 공부 et 해요. 가지 않아요 / 마시지 않아요 sont aussi grammaticaux, mais les exercices demandent précisément la négation courte. 못 가요 indique plutôt une impossibilité. | G | ✓ |
| steps[2].title | lessonGuides.ts:906 | — | Forme la négation nominale | G | ✓ |
| steps[2].explanation | lessonGuides.ts:908 | — | Après un 받침, choisis 이 : 학생이 아니에요, 책이 아니에요. Après une voyelle, choisis 가 : 의사가 아니에요, 커피가 아니에요. 제 가방이 아니에요 nie l’identité ; 제 가방이 없어요 indique l’absence du sac. | G | FR-248 |
| examples[0].french | lessonGuides.ts:914 | 안 매워요. | Ce n’est pas épicé. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:916 | 안 | ne… pas | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:916 | 안 | négation | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:917 | 매워요 | être épicé | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:917 | 매워요 | adjectif | G | ✓ |
| examples[1].french | lessonGuides.ts:922 | 학생이 아니에요. | Je ne suis pas étudiant. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:924 | 학생이 | étudiant + sujet | G | FR-244 |
| examples[1].parts[0].role | lessonGuides.ts:924 | 학생이 | identité niée | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:925 | 아니에요 | n’est pas | G | FR-249 |
| examples[1].parts[1].role | lessonGuides.ts:925 | 아니에요 | copule négative | G | FR-250 |
| commonMistakes[0].mistake | lessonGuides.ts:931 | — | Dire 안이에요 ou 안 예요 pour nier un nom. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:932 | — | Une identité se nie avec 이/가 아니에요 : 학생이 아니에요. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:935 | — | Confondre la négation courte avec 못 (« ne pas pouvoir »), la forme longue -지 않아요, ou 없어요 (« ne pas avoir / être absent »). | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:936 | — | 안 가요 est la négation courte demandée ; 가지 않아요 est grammatical mais plus long ; 못 가요 insiste sur l’incapacité ou l’empêchement. Pour « ce n’est pas mon sac », utilise 제 가방이 아니에요, pas 제 가방이 없어요. | G | ✓ |
| memoryTip | lessonGuides.ts:940 | — | « Je ne fais pas » / « ce n’est pas épicé » → 안. « Je ne suis pas étudiant » → 학생이 아니에요. « Je ne peux pas » → 못. « Je ne l’ai pas » → 없어요. | G | ✓ |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| not-go-choice | Utilise précisément la négation courte 안 + verbe. | CONTEXTE<br>Tu pourrais sortir, mais tu choisis de ne pas y aller aujourd’hui.<br>RÉPLIQUE À COMPLÉTER<br>« 오늘은 &#95;&#95;. » | 안 가요 | 오늘 → aujourd’hui |
| not-student | Complète l’identification négative avec la forme de 아니에요 correcte. | PHRASE À COMPLÉTER<br>« 학생&#95;&#95;. » | 이 아니에요 | 학생 → étudiant |
| not-drink-choice | Utilise précisément la négation courte 안 + verbe. | CONTEXTE<br>Tu peux boire du café, mais tu as choisi de ne pas en boire.<br>RÉPLIQUE À COMPLÉTER<br>« 커피를 &#95;&#95;. » | 안 마셔요 | 커피 → café |
| not-doctor | Complète l’identification négative avec la forme de 아니에요 correcte. | PHRASE À COMPLÉTER<br>« 의사&#95;&#95;. » | 가 아니에요 | 의사 → médecin |
| not-spicy-short | Utilise précisément la négation courte 안 + adjectif. | CONTEXTE<br>Décris le plat avec la forme négative courte étudiée.<br>RÉPLIQUE À COMPLÉTER<br>« 이 음식은 &#95;&#95;. » | 안 매워요 | 음식 → plat |
| not-coffee | Complète l’identification négative avec la forme de 아니에요 correcte. | PHRASE À COMPLÉTER<br>« 커피&#95;&#95;. » | 가 아니에요 | 커피 → café |
| not-buy-choice | Utilise précisément la négation courte 안 + verbe. | CONTEXTE<br>Tu as assez d’argent, mais tu décides de ne pas acheter de pain.<br>RÉPLIQUE À COMPLÉTER<br>« 오늘은 빵을 &#95;&#95;. » | 안 사요 | 오늘 → aujourd’hui · 빵 → pain |
| not-book | Complète l’identification négative avec la forme de 아니에요 correcte. | PHRASE À COMPLÉTER<br>« 책&#95;&#95;. » | 이 아니에요 | 책 → livre |
| not-study-choice | Choisis la négation courte de 공부하다 avec 안. | CONTEXTE<br>Tu as le temps, mais tu choisis de ne pas étudier le coréen aujourd’hui.<br>RÉPLIQUE À COMPLÉTER<br>« 오늘은 한국어를 &#95;&#95;. » | 공부 안 해요 | 오늘 → aujourd’hui · 한국어 → coréen |
| absence-vs-identity | Choisis la forme qui exprime exactement le sens demandé. | INDICE<br>« « Ce n’est pas mon sac. » » | 제 가방이 아니에요. | — |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| not-go-choice.prompt | practiceDrills.ts:1156 | Utilise précisément la négation courte 안 + verbe. | D+R | ✓ |
| not-go-choice.context | practiceDrills.ts:1155 | Tu pourrais sortir, mais tu choisis de ne pas y aller aujourd’hui. | L+R | ✓ |
| not-go-choice · 오늘 | vocabularyHints10to19.ts:85 | aujourd’hui | A | ✓ |
| not-student.prompt | practiceDrills.ts:1214 | Complète l’identification négative avec la forme de 아니에요 correcte. | D+R | FR-255 |
| not-student · 학생 | vocabularyHints10to19.ts:103 | étudiant | A | ✓ |
| not-drink-choice.prompt | practiceDrills.ts:1167 | Utilise précisément la négation courte 안 + verbe. | D+R | ✓ |
| not-drink-choice.context | practiceDrills.ts:1166 | Tu peux boire du café, mais tu as choisi de ne pas en boire. | L+R | ✓ |
| not-drink-choice · 커피 | vocabularyHints10to19.ts:88 | café | A | ✓ |
| not-doctor.prompt | practiceDrills.ts:1225 | Complète l’identification négative avec la forme de 아니에요 correcte. | D+R | FR-256 |
| not-doctor · 의사 | vocabularyHints10to19.ts:106 | médecin | A | ✓ |
| not-spicy-short.prompt | practiceDrills.ts:1178 | Utilise précisément la négation courte 안 + adjectif. | D+R | ✓ |
| not-spicy-short.context | practiceDrills.ts:1177 | Décris le plat avec la forme négative courte étudiée. | L+R | FR-252 |
| not-spicy-short · 음식 | vocabularyHints10to19.ts:91 | plat | A | ✓ |
| not-coffee.prompt | practiceDrills.ts:1236 | Complète l’identification négative avec la forme de 아니에요 correcte. | D+R | FR-257 |
| not-coffee · 커피 | vocabularyHints10to19.ts:109 | café | A | ✓ |
| not-buy-choice.prompt | practiceDrills.ts:1189 | Utilise précisément la négation courte 안 + verbe. | D+R | ✓ |
| not-buy-choice.context | practiceDrills.ts:1188 | Tu as assez d’argent, mais tu décides de ne pas acheter de pain. | L+R | ✓ |
| not-buy-choice · 오늘 | vocabularyHints10to19.ts:94 | aujourd’hui | A | ✓ |
| not-buy-choice · 빵 | vocabularyHints10to19.ts:95 | pain | A | ✓ |
| not-book.prompt | practiceDrills.ts:1247 | Complète l’identification négative avec la forme de 아니에요 correcte. | D+R | FR-258 |
| not-book · 책 | vocabularyHints10to19.ts:112 | livre | A | ✓ |
| not-study-choice.prompt | practiceDrills.ts:1200 | Choisis la négation courte de 공부하다 avec 안. | D+R | ✓ |
| not-study-choice.context | practiceDrills.ts:1199 | Tu as le temps, mais tu choisis de ne pas étudier le coréen aujourd’hui. | L+R | ✓ |
| not-study-choice · 오늘 | vocabularyHints10to19.ts:99 | aujourd’hui | A | ✓ |
| not-study-choice · 한국어 | vocabularyHints10to19.ts:100 | coréen | A | ✓ |
| absence-vs-identity.prompt | practiceDrills.ts:223 | Choisis la forme qui exprime exactement le sens demandé. | D+R | ✓ |
| absence-vs-identity.stimulus | practiceDrills.ts:1252 | « Ce n’est pas mon sac. » | L+R | FR-265 |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| not-go-choice | Juste · 안 가요 | Oui. Tu peux y aller, mais tu choisis de ne pas le faire. La forme courte est 안 가요. | practiceDrills.ts:1153 | ✓ |
| not-go-choice | Erreur · 못 가요 | Tu as choisi « 못 가요 » : 못 가요 exprime un empêchement. Ici, tu peux sortir mais tu décides de ne pas y aller : 안 가요. | feedback.ts:1004 | ✓ |
| not-go-choice | Erreur · 가지 않아요 | Tu as choisi « 가지 않아요 » : 가지 않아요 est une négation correcte, mais longue. L’exercice demande précisément la forme courte 안 가요. | feedback.ts:1005 | ✓ |
| not-go-choice | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 아니에요 nie l’identité d’un nom. Pour nier l’action d’aller, utilise 안 devant 가요. | feedback.ts:1006 | FR-260 |
| not-student | Juste · 이 아니에요 | Oui. 학생 possède un 받침 : la négation de la copule se construit avec 이 아니에요. | practiceDrills.ts:1211 | FR-254 |
| not-student | Erreur · 가 아니에요 | Tu as choisi « 가 아니에요 » : 가 marque la négation de la copule après une voyelle. 학생 se termine par le 받침 ㅇ : 학생이 아니에요. | feedback.ts:1029 | FR-245 |
| not-student | Erreur · 안 이에요 | Tu as choisi « 안 이에요 » : 안 ne se place pas devant 이에요 pour nier une identité. On utilise nom + 이/가 아니에요 : 학생이 아니에요. | feedback.ts:1030 | ✓ |
| not-student | Erreur · 이 없어요 | Tu as choisi « 이 없어요 » : 없어요 exprime l’absence ou la non-possession, pas « ne pas être étudiant ». Ici, dis 학생이 아니에요. | feedback.ts:1031 | ✓ |
| not-drink-choice | Juste · 안 마셔요 | Oui. La forme courte volontaire est 안 마셔요. | practiceDrills.ts:1164 | FR-251 |
| not-drink-choice | Erreur · 못 마셔요 | Tu as choisi « 못 마셔요 » : 못 마셔요 signifie que tu ne peux pas boire. Ici, tu peux boire du café, mais tu préfères ne pas en boire : 안 마셔요. | feedback.ts:1009 | ✓ |
| not-drink-choice | Erreur · 마시지 않아요 | Tu as choisi « 마시지 않아요 » : 마시지 않아요 est correct en négation longue. Pour la forme courte demandée, dis 안 마셔요. | feedback.ts:1010 | ✓ |
| not-drink-choice | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 아니에요 signifie « ce n’est pas ». Tu nies ici l’action de boire : 안 마셔요. | feedback.ts:1011 | ✓ |
| not-doctor | Juste · 가 아니에요 | Oui. 의사 finit par une voyelle et prend 가 devant 아니에요 : 의사가 아니에요. | practiceDrills.ts:1222 | ✓ |
| not-doctor | Erreur · 이 아니에요 | Tu as choisi « 이 아니에요 » : 이 convient après un 받침. 의사 se termine par la voyelle ㅏ : 의사가 아니에요. | feedback.ts:1034 | ✓ |
| not-doctor | Erreur · 안 예요 | Tu as choisi « 안 예요 » : 안 예요 n’est pas une négation correcte de la copule. On dit 의사가 아니에요. | feedback.ts:1035 | FR-261 |
| not-doctor | Erreur · 가 없어요 | Tu as choisi « 가 없어요 » : 없어요 dirait qu’il n’y a pas de médecin. Tu nies ici la profession d’une personne : 의사가 아니에요. | feedback.ts:1036 | FR-262 |
| not-spicy-short | Juste · 안 매워요 | Oui. La négation courte place 안 devant l’adjectif : 안 매워요. | practiceDrills.ts:1175 | ✓ |
| not-spicy-short | Erreur · 못 매워요 | Tu as choisi « 못 매워요 » : 못 exprime en principe une incapacité à faire une action. 맵다 décrit une qualité du plat : dis 안 매워요. | feedback.ts:1014 | ✓ |
| not-spicy-short | Erreur · 맵지 않아요 | Tu as choisi « 맵지 않아요 » : 맵지 않아요 est correct, mais c’est la négation longue. La forme courte demandée est 안 매워요. | feedback.ts:1015 | ✓ |
| not-spicy-short | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 아니에요 nie l’identité d’une chose, pas directement sa saveur. Pour « ce n’est pas épicé », utilise 안 매워요. | feedback.ts:1016 | ✓ |
| not-coffee | Juste · 가 아니에요 | Oui. 커피 finit par une voyelle : 커피가 아니에요. | practiceDrills.ts:1233 | ✓ |
| not-coffee | Erreur · 이 아니에요 | Tu as choisi « 이 아니에요 » : 이 convient après un 받침. 커피 se termine par une voyelle : 커피가 아니에요. | feedback.ts:1039 | ✓ |
| not-coffee | Erreur · 안 이에요 | Tu as choisi « 안 이에요 » : 안 이에요 ne sert pas à nier une identification. Pour dire que cette boisson n’est pas du café : 커피가 아니에요. | feedback.ts:1040 | ✓ |
| not-coffee | Erreur · 가 없어요 | Tu as choisi « 가 없어요 » : 커피가 없어요 signifie qu’il n’y a pas de café. Ici, la boisson est présente mais ce n’est pas du café : 커피가 아니에요. | feedback.ts:1041 | ✓ |
| not-buy-choice | Juste · 안 사요 | Oui. Le refus volontaire en négation courte se dit 안 사요. | practiceDrills.ts:1186 | FR-253 |
| not-buy-choice | Erreur · 못 사요 | Tu as choisi « 못 사요 » : 못 사요 suggère que tu ne peux pas acheter le pain. Tu as l’argent, mais choisis de ne pas l’acheter : 안 사요. | feedback.ts:1019 | ✓ |
| not-buy-choice | Erreur · 사지 않아요 | Tu as choisi « 사지 않아요 » : 사지 않아요 est grammaticalement correct, mais c’est la forme longue. Ici, on travaille la négation courte 안 사요. | feedback.ts:1020 | ✓ |
| not-buy-choice | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 아니에요 nie un nom, pas le verbe acheter. Dans cette phrase, dis 안 사요. | feedback.ts:1021 | ✓ |
| not-book | Juste · 이 아니에요 | Oui. 책 possède un 받침 : 책이 아니에요. | practiceDrills.ts:1244 | ✓ |
| not-book | Erreur · 가 아니에요 | Tu as choisi « 가 아니에요 » : 가 s’emploie après une voyelle. 책 finit par le 받침 ㄱ : 책이 아니에요. | feedback.ts:1044 | ✓ |
| not-book | Erreur · 안 예요 | Tu as choisi « 안 예요 » : 안 예요 n’est pas la négation de la copule. Après 책, on utilise 이 아니에요. | feedback.ts:1045 | FR-263 |
| not-book | Erreur · 이 없어요 | Tu as choisi « 이 없어요 » : 책이 없어요 indique l’absence de livre. Tu corriges ici l’identité de l’objet : 책이 아니에요. | feedback.ts:1046 | FR-264 |
| not-study-choice | Juste · 공부 안 해요 | Oui. Pour dire « je n’étudie pas » avec la négation courte, place 안 entre 공부 et 해요. On dit 공부 안 해요. | practiceDrills.ts:1197 | ✓ |
| not-study-choice | Erreur · 공부 못 해요 | Tu as choisi « 공부 못 해요 » : 공부 못 해요 signifie « je ne peux pas étudier ». Ici, tu décides de ne pas étudier. On dit 공부 안 해요. | feedback.ts:1024 | ✓ |
| not-study-choice | Erreur · 공부하지 않아요 | Tu as choisi « 공부하지 않아요 » : 공부하지 않아요 est une négation longue correcte. La forme courte demandée est 공부 안 해요. | feedback.ts:1025 | ✓ |
| not-study-choice | Erreur · 아니에요 | Tu as choisi « 아니에요 » : 아니에요 sert à nier une identité. Pour dire « je n’étudie pas », place 안 entre 공부 et 해요 dans 공부 안 해요. | feedback.ts:1026 | ✓ |
| absence-vs-identity | Juste · 제 가방이 아니에요. | Oui. 제 가방이 아니에요. nie l’identité ; 없어요 exprimerait l’absence du sac. | practiceDrills.ts:1255 | FR-259 |
| absence-vs-identity | Erreur · 제 가방이 없어요. | Tu as choisi « 제 가방이 없어요. » : 제 가방이 없어요 signifie « je n’ai pas mon sac ». Mais ici, tu dis qu’il ne s’agit pas de ton sac : 제 가방이 아니에요. | feedback.ts:1049 | ✓ |
| absence-vs-identity | Erreur · 제 가방을 안 해요. | Tu as choisi « 제 가방을 안 해요. » : 안 해요 nie l’action de faire, pas l’identité d’un sac. Pour dire « ce n’est pas mon sac » : 제 가방이 아니에요. | feedback.ts:1050 | ✓ |
| absence-vs-identity | Erreur · 제 가방이 못 해요. | Tu as choisi « 제 가방이 못 해요. » : 못 해요 exprime l’incapacité à faire quelque chose ; un sac ne fait pas l’action ici. Il faut 제 가방이 아니에요. | feedback.ts:1051 | ✓ |

</details>

<a id="v16"></a>
### L16 · Commander une chose

[Constats de la leçon](#l16) · 5 exercices · 20 réponses contrôlées · 2 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| request-item.title | stages.ts:441 | — | Commander une chose | H | FR-282 |
| request-item.communicativeGoal | stages.ts:442 | — | Obtenir simplement un objet ou un plat | H | ✓ |
| request-n-juseyo.form | concepts.ts:339 | — | N 주세요 | C | FR-266 |
| introduction | lessonGuides.ts:945 | — | Au café, au restaurant ou en magasin, nom + 주세요 demande qu’on te donne un objet, un plat ou une boisson. C’est une commande directe : elle diffère de « en avez-vous ? », « j’en ai besoin » ou « faites cette action ». | G | FR-267 |
| mainRule | lessonGuides.ts:947 | — | Pour recevoir une chose, utilise nom + (좀) 주세요 : 물 주세요, 영수증 주세요, 커피 좀 주세요. 좀 adoucit sans être obligatoire. Distingue 있어요? (disponibilité) et verbe + 아/어 주세요 (action demandée). | G | FR-268 |
| formula.pattern | lessonGuides.ts:948 | — | objet / plat + (좀) 주세요 | G | ✓ |
| formula.explanation | lessonGuides.ts:948 | — | 물 주세요 demande de l’eau, 영수증 주세요 un reçu, 커피 좀 주세요 un café avec une nuance plus douce. 봉투 있어요? vérifie si des sacs sont disponibles ; 봉투 보여 주세요 demande d’en montrer un, pas de le donner. | G | ✓ |
| steps[0].title | lessonGuides.ts:950 | — | Nomme la chose à recevoir | G | ✓ |
| steps[0].explanation | lessonGuides.ts:950 | — | Commence par l’objet, la boisson ou le plat : 물 (eau), 영수증 (reçu), 봉투 (sac), 아이스 아메리카노 (americano glacé). | G | ✓ |
| steps[1].title | lessonGuides.ts:951 | — | Choisis une demande directe | G | ✓ |
| steps[1].explanation | lessonGuides.ts:951 | — | Nom + 주세요 signifie « donnez-moi… » : 물 주세요, 영수증 주세요. 있어요? vérifie une disponibilité ; 필요해요 exprime « j’en ai besoin », sans commander directement. | G | FR-269 |
| steps[2].title | lessonGuides.ts:952 | — | Différencie les actions et nuance le ton | G | FR-271 |
| steps[2].explanation | lessonGuides.ts:952 | — | 커피 좀 주세요 adoucit la commande, mais 좀 n’est pas obligatoire. 마셔 주세요 (« buvez ») et 보여 주세요 (« montrez ») demandent une action : ce n’est pas la même chose que recevoir le café ou le reçu. | G | FR-270 |
| examples[0].french | lessonGuides.ts:955 | 물 주세요. | De l’eau, s’il vous plaît. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:955 | 물 | de l’eau | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:955 | 물 | objet demandé | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:955 | 주세요 | s’il vous plaît | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:955 | 주세요 | demande | G | ✓ |
| examples[1].french | lessonGuides.ts:956 | 아이스 아메리카노 주세요. | Un americano glacé, s’il vous plaît. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:956 | 아이스 아메리카노 | un americano glacé | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:956 | 아이스 아메리카노 | boisson demandée | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:956 | 주세요 | s’il vous plaît | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:956 | 주세요 | demande | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:959 | — | Confondre l’objet à recevoir et l’action de l’autre. | G | FR-283 |
| commonMistakes[0].correction | lessonGuides.ts:959 | — | 물 주세요 demande de l’eau ; 물 마셔 주세요 demanderait à quelqu’un de boire de l’eau. 영수증 보여 주세요 demande qu’on te montre le reçu, pas qu’on te le remette. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:960 | — | Utiliser nom + 주세요 pour demander une action. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:960 | — | Pour une action, conjugue le verbe : 문을 열어 주세요. | G | FR-272 |
| commonMistakes[2].mistake | lessonGuides.ts:961 | — | Confondre « en avez-vous ? » avec une commande directe. | G | ✓ |
| commonMistakes[2].correction | lessonGuides.ts:961 | — | 봉투 있어요? vérifie la disponibilité du sac ; 봉투 주세요. demande qu’on te le donne. Les deux peuvent être naturels, mais ne remplissent pas exactement la même intention. | G | FR-273 |
| commonMistakes[3].mistake | lessonGuides.ts:962 | — | Croire que 좀 est obligatoire. | G | ✓ |
| commonMistakes[3].correction | lessonGuides.ts:962 | — | 커피 주세요. et 커피 좀 주세요. sont tous les deux corrects ; 좀 adoucit la demande sans changer l’objet demandé. | G | FR-284 |
| memoryTip | lessonGuides.ts:964 | — | Pour recevoir la chose : nom + (좀) 주세요. Pour vérifier si elle existe : 있어요? Pour demander qu’on fasse quelque chose : verbe + 아/어 주세요. | G | FR-274 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| water-item | Complète la commande pour demander de l’eau au serveur. | CONTEXTE<br>Au restaurant, tu veux que le serveur t’apporte de l’eau, pas qu’il en boive.<br>PHRASE À COMPLÉTER<br>« 물 &#95;&#95;. » | 주세요 | 물 → eau |
| receipt-item | Complète la demande pour récupérer ton reçu. | CONTEXTE<br>Après avoir payé, tu veux récupérer ton reçu papier, pas seulement le voir.<br>PHRASE À COMPLÉTER<br>« 영수증 &#95;&#95;. » | 주세요 | 영수증 → reçu |
| iced-americano-meaning | Choisis la traduction exacte de cette commande. | CONTEXTE<br>Au café, tu entends un client passer commande au comptoir.<br>PHRASE CORÉENNE<br>« 아이스 아메리카노 주세요. » | Un americano glacé, s’il vous plaît. | — |
| bag-direct | Choisis la demande directe pour recevoir un sac. | CONTEXTE<br>Au magasin, tu veux demander directement un sac à la caissière, et pas seulement vérifier qu’elle en a.<br>PHRASE À EXPRIMER<br>« Un sac, s’il vous plaît. » | 봉투 주세요. | — |
| item-request-softened | Choisis une commande directe avec une formule adoucie. | CONTEXTE<br>Tu passes commande au café. Tu veux que le serveur t’apporte une boisson, avec une demande légèrement adoucie.<br>PHRASE À EXPRIMER<br>« Un café, s’il vous plaît. » | 커피 좀 주세요. | — |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| water-item.prompt | practiceDrills.ts:1270 | Complète la commande pour demander de l’eau au serveur. | D+R | ✓ |
| water-item.context | practiceDrills.ts:1269 | Au restaurant, tu veux que le serveur t’apporte de l’eau, pas qu’il en boive. | L+R | ✓ |
| water-item · 물 | vocabularyHints10to19.ts:115 | eau | A | ✓ |
| receipt-item.prompt | practiceDrills.ts:1281 | Complète la demande pour récupérer ton reçu. | D+R | ✓ |
| receipt-item.context | practiceDrills.ts:1280 | Après avoir payé, tu veux récupérer ton reçu papier, pas seulement le voir. | L+R | ✓ |
| receipt-item · 영수증 | vocabularyHints10to19.ts:118 | reçu | A | ✓ |
| iced-americano-meaning.prompt | practiceDrills.ts:1296 | Choisis la traduction exacte de cette commande. | D+R | ✓ |
| iced-americano-meaning.context | practiceDrills.ts:1295 | Au café, tu entends un client passer commande au comptoir. | L+R | ✓ |
| iced-americano-meaning.answer | practiceDrills.ts:1287 | Un americano glacé, s’il vous plaît. | V | ✓ |
| iced-americano-meaning.distractors[0] | practiceDrills.ts:1289 | Avez-vous un americano glacé ? | V | ✓ |
| iced-americano-meaning.distractors[1] | practiceDrills.ts:1290 | Je bois un americano glacé. | V | ✓ |
| iced-americano-meaning.distractors[2] | practiceDrills.ts:1291 | Buvez un americano glacé, s’il vous plaît. | V | ✓ |
| bag-direct.prompt | practiceDrills.ts:1309 | Choisis la demande directe pour recevoir un sac. | D+R | ✓ |
| bag-direct.context | practiceDrills.ts:1308 | Au magasin, tu veux demander directement un sac à la caissière, et pas seulement vérifier qu’elle en a. | L+R | ✓ |
| bag-direct.stimulus | practiceDrills.ts:1303 | Un sac, s’il vous plaît. | L+R | ✓ |
| item-request-softened.prompt | practiceDrills.ts:1322 | Choisis une commande directe avec une formule adoucie. | D+R | ✓ |
| item-request-softened.context | practiceDrills.ts:1321 | Tu passes commande au café. Tu veux que le serveur t’apporte une boisson, avec une demande légèrement adoucie. | L+R | FR-277 |
| item-request-softened.stimulus | practiceDrills.ts:1316 | Un café, s’il vous plaît. | L+R | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| water-item | Juste · 주세요 | Oui. 물 주세요. signifie « De l’eau, s’il vous plaît ». 주세요 sert à demander la boisson ; 마셔 주세요 et 마시세요 demandent de la boire. | practiceDrills.ts:1267 | FR-275 |
| water-item | Erreur · 마셔 주세요 | Tu as choisi « 마셔 주세요 » : 물 마셔 주세요. demande à ton interlocuteur de boire de l’eau, et non de t’en apporter. Pour recevoir l’eau, dis 물 주세요. | feedback.ts:1079 | FR-288 |
| water-item | Erreur · 마시세요 | Tu as choisi « 마시세요 » : 물 마시세요. est une instruction ou une invitation polie à boire de l’eau. Ici, c’est le serveur qui doit t’en donner : 물 주세요. | feedback.ts:1080 | FR-289 |
| water-item | Erreur · 있어요 | Tu as choisi « 있어요 » : 물 있어요. constate qu’il y a de l’eau ; cette affirmation ne passe pas commande. Pour la demander, dis 물 주세요. | feedback.ts:1081 | FR-290 |
| receipt-item | Juste · 주세요 | Oui. 영수증 주세요. demande qu’on te remette le reçu ; 보여 주세요 demanderait seulement de te le montrer et 보세요 invite l’autre à le regarder. | practiceDrills.ts:1278 | FR-285 |
| receipt-item | Erreur · 보여 주세요 | Tu as choisi « 보여 주세요 » : 영수증 보여 주세요. est correct pour dire « Montrez-moi le reçu ». Ici, tu veux que le vendeur te remette le papier : 영수증 주세요. | feedback.ts:1084 | FR-291 |
| receipt-item | Erreur · 보세요 | Tu as choisi « 보세요 » : 영수증 보세요. invite l’autre à regarder le reçu. Après ton paiement, c’est toi qui veux le récupérer : 영수증 주세요. | feedback.ts:1085 | FR-292 |
| receipt-item | Erreur · 있어요 | Tu as choisi « 있어요 » : 영수증 있어요. dit que le reçu est disponible ou présent ; cela ne demande pas qu’on te le remette : 영수증 주세요. | feedback.ts:1086 | FR-293 |
| iced-americano-meaning | Juste · Un americano glacé, s’il vous plaît. | Oui. « 아이스 아메리카노 주세요. » signifie « Un americano glacé, s’il vous plaît. ». C’est une commande, pas une question de disponibilité ni une demande de boire. | practiceDrills.ts:1293 | FR-286 |
| iced-americano-meaning | Erreur · Avez-vous un americano glacé ? | Tu as choisi « Avez-vous un americano glacé ? » : Cette question vérifierait la disponibilité de la boisson : 아이스 아메리카노 있어요? Mais 주세요 indique une commande : « Un americano glacé, s’il vous plaît. ». | feedback.ts:1089 | FR-294 |
| iced-americano-meaning | Erreur · Je bois un americano glacé. | Tu as choisi « Je bois un americano glacé. » : Cette affirmation décrirait l’action de boire : 아이스 아메리카노 마셔요. Ici, 주세요 demande qu’on te serve la boisson : « Un americano glacé, s’il vous plaît. ». | feedback.ts:1090 | FR-278 |
| iced-americano-meaning | Erreur · Buvez un americano glacé, s’il vous plaît. | Tu as choisi « Buvez un americano glacé, s’il vous plaît. » : Tu demanderais à quelqu’un de boire : 아이스 아메리카노 마셔 주세요. Mais le client commande pour lui-même : « Un americano glacé, s’il vous plaît. ». | feedback.ts:1091 | FR-295 |
| bag-direct | Juste · 봉투 주세요. | Oui. 봉투 주세요. demande directement un sac. 봉투 있어요? vérifie sa disponibilité, 봉투 보여 주세요. demande à en voir un et 봉투 필요해요. exprime un besoin. | practiceDrills.ts:1306 | FR-276 |
| bag-direct | Erreur · 봉투 있어요? | Tu as choisi « 봉투 있어요? » : Cette question est naturelle pour vérifier si le magasin a des sacs ; elle peut même servir de demande indirecte. Mais ici, tu dois demander directement qu’on t’en donne un : 봉투 주세요. | feedback.ts:1094 | ✓ |
| bag-direct | Erreur · 봉투 보여 주세요. | Tu as choisi « 봉투 보여 주세요. » : Cette phrase correcte demande à la caissière de te montrer un sac, sans lui demander de te le remettre : 봉투 주세요. | feedback.ts:1095 | FR-279 |
| bag-direct | Erreur · 봉투 필요해요. | Tu as choisi « 봉투 필요해요. » : Tu exprimes « J’ai besoin d’un sac », ce qui peut faire comprendre ton besoin. Pour formuler la demande directe attendue : 봉투 주세요. | feedback.ts:1096 | FR-296 |
| item-request-softened | Juste · 커피 좀 주세요. | Oui. 커피 좀 주세요. commande directement du café. 좀 adoucit la demande, sans être obligatoire : 커피 주세요. est également correct. | practiceDrills.ts:1319 | FR-287 |
| item-request-softened | Erreur · 커피 있어요? | Tu as choisi « 커피 있어요? » : Tu demandes « Avez-vous du café ? ». Cette question est naturelle, mais ne passe pas directement commande. Pour recevoir le café : 커피 좀 주세요. | feedback.ts:1099 | FR-280 |
| item-request-softened | Erreur · 커피 마셔요. | Tu as choisi « 커피 마셔요. » : Cette phrase décrit le fait de boire du café ; elle ne sollicite aucune boisson auprès du serveur. Pour commander : 커피 좀 주세요. | feedback.ts:1100 | FR-281 |
| item-request-softened | Erreur · 커피를 마셔 주세요. | Tu as choisi « 커피를 마셔 주세요. » : Tu demandes à quelqu’un de boire du café. Avec 마시다, 주세요 demande une action ; pour recevoir le café lui-même : 커피 좀 주세요. | feedback.ts:1101 | ✓ |

</details>

<a id="v17"></a>
### L17 · Commander une quantité

[Constats de la leçon](#l17) · 10 exercices · 40 réponses contrôlées · 7 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| request-quantity.title | stages.ts:465 | — | Commander une quantité | H | FR-325 |
| request-quantity.communicativeGoal | stages.ts:466 | — | Demander un nombre précis d’objets ou de portions | H | ✓ |
| introduction | lessonGuides.ts:969 | — | Pour demander une quantité, indique le nom, le nombre et son classificateur : 한 잔 (une tasse), 두 명 (deux personnes), 세 개 (trois objets), 네 장 (quatre billets). Pour les portions de repas, 2인분 se lit 이 인분. | G | FR-299 |
| mainRule | lessonGuides.ts:970 | — | Avec 잔, 개, 명 et 장, les nombres natifs 하나·둘·셋·넷 deviennent 한·두·세·네. Sans classificateur, garde la forme autonome (셋 = trois). 첫 signifie « premier », pas « un ». Pour les portions : 2인분 = 이 인분. | G | FR-300 |
| formula.pattern | lessonGuides.ts:971 | — | nom + nombre adapté + classificateur + 주세요 | G | ✓ |
| formula.explanation | lessonGuides.ts:971 | — | La quantité se place avant son unité : 커피 한 잔, 표 두 장, 사과 세 개. 2인분 utilise le nombre sino-coréen 이. Pour compter seul « un, deux, trois », on dit 하나, 둘, 셋 sans formes raccourcies. | G | FR-326 |
| steps[0].title | lessonGuides.ts:973 | — | Choisis l’unité | G | ✓ |
| steps[0].explanation | lessonGuides.ts:973 | — | Boisson servie en tasse ou en verre → 잔 ; personne → 명 ; pomme ou objet → 개 ; billet plat → 장 ; portion de repas → 인분. 개 peut compter un produit, mais 잔/장 sont plus précis ici. | G | FR-301 |
| steps[1].title | lessonGuides.ts:974 | — | Choisis la forme du nombre | G | ✓ |
| steps[1].explanation | lessonGuides.ts:974 | — | Devant 잔, 개, 명, 장 : 한, 두, 세, 네. Pour compter à voix haute sans unité : 하나, 둘, 셋, 넷. 첫 잔 signifie « première tasse », pas simplement « une tasse ». Pour 2인분, prononce 이 인분. | G | ✓ |
| steps[2].title | lessonGuides.ts:975 | — | Place le groupe avant 주세요 | G | ✓ |
| steps[2].explanation | lessonGuides.ts:975 | — | Dans une commande, nom + nombre + classificateur + 주세요 : 아메리카노 한 잔 주세요, 표 두 장 주세요, 삼겹살 2인분 주세요. Pour un groupe de personnes : 두 명이에요. | G | ✓ |
| examples[0].french | lessonGuides.ts:978 | 아메리카노 한 잔 주세요. | Un americano, s’il vous plaît. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:978 | 아메리카노 | un americano | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:978 | 아메리카노 | élément compté | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:978 | 한 잔 | une tasse | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:978 | 한 잔 | nombre + classificateur | G | ✓ |
| examples[0].parts[2].french | lessonGuides.ts:978 | 주세요 | s’il vous plaît | G | ✓ |
| examples[0].parts[2].role | lessonGuides.ts:978 | 주세요 | demande | G | ✓ |
| examples[1].french | lessonGuides.ts:979 | 표 두 장 주세요. | Deux billets, s’il vous plaît. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:979 | 표 | billet(s) | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:979 | 표 | élément compté | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:979 | 두 장 | deux billets | G | FR-302 |
| examples[1].parts[1].role | lessonGuides.ts:979 | 두 장 | nombre + classificateur | G | ✓ |
| examples[1].parts[2].french | lessonGuides.ts:979 | 주세요 | s’il vous plaît | G | ✓ |
| examples[1].parts[2].role | lessonGuides.ts:979 | 주세요 | demande | G | ✓ |
| examples[2].french | lessonGuides.ts:982 | 삼겹살 2인분 주세요. | Deux portions de samgyeopsal, s’il vous plaît. | G | ✓ |
| examples[2].parts[0].french | lessonGuides.ts:984 | 삼겹살 | samgyeopsal | G | FR-303 |
| examples[2].parts[0].role | lessonGuides.ts:984 | 삼겹살 | plat commandé | G | ✓ |
| examples[2].parts[1].french | lessonGuides.ts:985 | 2인분 | deux portions | G | ✓ |
| examples[2].parts[1].role | lessonGuides.ts:985 | 2인분 | nombre sino-coréen + portion | G | ✓ |
| examples[2].parts[2].french | lessonGuides.ts:986 | 주세요 | s’il vous plaît | G | ✓ |
| examples[2].parts[2].role | lessonGuides.ts:986 | 주세요 | demande | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:991 | — | Employer 하나 / 둘 / 셋 / 넷 devant 잔, 명, 개 ou 장. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:991 | — | Ces formes servent au comptage autonome. Devant le classificateur, prends 한 / 두 / 세 / 네 : 커피 한 잔, 두 명, 사과 세 개, 표 네 장. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:992 | — | Employer le mauvais classificateur. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:992 | — | Choisis l’unité adaptée : 잔 pour une tasse, 장 pour un billet, 명 pour une personne, 개 pour un fruit et 인분 pour une portion. | G | ✓ |
| commonMistakes[2].mistake | lessonGuides.ts:993 | — | Généraliser les nombres natifs à tous les classificateurs. | G | ✓ |
| commonMistakes[2].correction | lessonGuides.ts:993 | — | 한 잔 et 두 명 utilisent les nombres natifs ; pour une portion de repas, 2인분 se lit 이 인분 avec un nombre sino-coréen. | G | FR-304 |
| commonMistakes[3].mistake | lessonGuides.ts:994 | — | Confondre une quantité et un rang, ou la forme autonome et la forme courte. | G | ✓ |
| commonMistakes[3].correction | lessonGuides.ts:994 | — | 첫 잔 désigne la première tasse d’une série ; 한 잔 demande une tasse. Sans classificateur, garde 셋 (« trois ») ; devant 개, dis 세 개. | G | FR-305 |
| memoryTip | lessonGuides.ts:996 | — | Avec un classificateur natif : 한·두·세·네 + 잔/명/개/장. Sans unité : 하나·둘·셋·넷. Pour une portion : 2인분, prononcé 이 인분. 첫 veut dire « premier ». | G | FR-297 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| one-cup | Exprime la quantité « une tasse » avec le nombre coréen placé devant le classificateur. | CONTEXTE<br>Tu commandes exactement une tasse de café ; tu ne parles pas de la première tasse d’une série.<br>PHRASE À COMPLÉTER<br>« 커피 &#95;&#95; 잔 주세요. » | 한 | 커피 → café |
| coffee-cup | Choisis le classificateur propre aux boissons servies en tasse ou en verre. | CONTEXTE<br>Le café est servi dans une tasse et tu veux compter cette tasse, pas une unité de produit générique.<br>PHRASE À COMPLÉTER<br>« 커피 한 &#95;&#95; 주세요. » | 잔 | 커피 → café |
| two-people | Choisis la forme courte de « deux » devant le classificateur 명. | CONTEXTE<br>Au restaurant, tu réponds au serveur que votre groupe compte deux personnes.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 명이에요. » | 두 | — |
| people-count-phrase | Choisis la réponse naturelle pour indiquer le nombre de personnes. | CONTEXTE<br>Au restaurant, le serveur demande combien de personnes composent ton groupe.<br>PHRASE À EXPRIMER<br>« Nous sommes deux personnes. » | 두 명이에요. | — |
| three-apples | Complète avec la forme de « trois » utilisée devant 개. | CONTEXTE<br>Au marché, tu demandes exactement trois pommes au commerçant.<br>PHRASE À COMPLÉTER<br>« 사과 &#95;&#95; 개 주세요. » | 세 | 사과 → pomme |
| ticket-count | Choisis le classificateur spécifique aux billets et autres objets plats. | CONTEXTE<br>Tu comptes les billets comme des objets plats, et non comme de simples unités génériques.<br>PHRASE À COMPLÉTER<br>« 표 두 &#95;&#95; 주세요. » | 장 | 표 → ticket |
| four-tickets | Choisis la forme courte de « quatre » devant 장. | CONTEXTE<br>Au guichet, tu commandes quatre billets, pas le quatrième billet d’une série.<br>PHRASE À COMPLÉTER<br>« 표 &#95;&#95; 장 주세요. » | 네 | 표 → ticket |
| apple-count | Choisis le classificateur usuel pour compter trois pommes. | CONTEXTE<br>Au marché, tu demandes trois pommes entières, et non trois verres de jus de pomme.<br>PHRASE À COMPLÉTER<br>« 사과 세 &#95;&#95; 주세요. » | 개 | 사과 → pomme |
| standalone-three-context | Complète la suite avec le nombre natif autonome. | CONTEXTE<br>Tu comptes à voix haute : un, deux, trois. Aucun nom ni classificateur ne suit le nombre.<br>SUITE À COMPLÉTER<br>« 하나, 둘, &#95;&#95;. » | 셋 | — |
| portion-count | Choisis le classificateur des portions de repas, et non un compteur d’articles. | CONTEXTE<br>Au restaurant, tu demandes deux portions de samgyeopsal, chacune prévue pour une personne. Le chiffre 2 se lit 이 devant 인분.<br>PHRASE À COMPLÉTER<br>« 삼겹살 2&#95;&#95; 주세요. » | 인분 | 삼겹살 → samgyeopsal |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| one-cup.prompt | practiceDrills.ts:2063 | Exprime la quantité « une tasse » avec le nombre coréen placé devant le classificateur. | D+R | FR-307 |
| one-cup.context | practiceDrills.ts:2062 | Tu commandes exactement une tasse de café ; tu ne parles pas de la première tasse d’une série. | L+R | ✓ |
| one-cup · 커피 | vocabularyHints10to19.ts:132 | café | A | ✓ |
| coffee-cup.prompt | practiceDrills.ts:2123 | Choisis le classificateur propre aux boissons servies en tasse ou en verre. | D+R | ✓ |
| coffee-cup.context | practiceDrills.ts:2122 | Le café est servi dans une tasse et tu veux compter cette tasse, pas une unité de produit générique. | L+R | FR-310 |
| coffee-cup · 커피 | vocabularyHints10to19.ts:141 | café | A | ✓ |
| two-people.prompt | practiceDrills.ts:2074 | Choisis la forme courte de « deux » devant le classificateur 명. | D+R | ✓ |
| two-people.context | practiceDrills.ts:2073 | Au restaurant, tu réponds au serveur que votre groupe compte deux personnes. | L+R | ✓ |
| people-count-phrase.prompt | practiceDrills.ts:2134 | Choisis la réponse naturelle pour indiquer le nombre de personnes. | D+R | ✓ |
| people-count-phrase.context | practiceDrills.ts:2133 | Au restaurant, le serveur demande combien de personnes composent ton groupe. | L+R | FR-329 |
| people-count-phrase.stimulus | practiceDrills.ts:2128 | Nous sommes deux personnes. | L+R | ✓ |
| three-apples.prompt | practiceDrills.ts:2085 | Complète avec la forme de « trois » utilisée devant 개. | D+R | ✓ |
| three-apples.context | practiceDrills.ts:2084 | Au marché, tu demandes exactement trois pommes au commerçant. | L+R | ✓ |
| three-apples · 사과 | vocabularyHints10to19.ts:135 | pomme | A | ✓ |
| ticket-count.prompt | practiceDrills.ts:2147 | Choisis le classificateur spécifique aux billets et autres objets plats. | D+R | ✓ |
| ticket-count.context | practiceDrills.ts:2146 | Tu comptes les billets comme des objets plats, et non comme de simples unités génériques. | L+R | FR-312 |
| ticket-count · 표 | vocabularyHints10to19.ts:144 | ticket | A | FR-331 |
| four-tickets.prompt | practiceDrills.ts:2096 | Choisis la forme courte de « quatre » devant 장. | D+R | ✓ |
| four-tickets.context | practiceDrills.ts:2095 | Au guichet, tu commandes quatre billets, pas le quatrième billet d’une série. | L+R | ✓ |
| four-tickets · 표 | vocabularyHints10to19.ts:138 | ticket | A | FR-330 |
| apple-count.prompt | practiceDrills.ts:2158 | Choisis le classificateur usuel pour compter trois pommes. | D+R | ✓ |
| apple-count.context | practiceDrills.ts:2157 | Au marché, tu demandes trois pommes entières, et non trois verres de jus de pomme. | L+R | ✓ |
| apple-count · 사과 | vocabularyHints10to19.ts:147 | pomme | A | ✓ |
| standalone-three-context.prompt | practiceDrills.ts:2107 | Complète la suite avec le nombre natif autonome. | D+R | FR-309 |
| standalone-three-context.context | practiceDrills.ts:2106 | Tu comptes à voix haute : un, deux, trois. Aucun nom ni classificateur ne suit le nombre. | L+R | ✓ |
| portion-count.prompt | practiceDrills.ts:2169 | Choisis le classificateur des portions de repas, et non un compteur d’articles. | D+R | FR-316 |
| portion-count.context | practiceDrills.ts:2168 | Au restaurant, tu demandes deux portions de samgyeopsal, chacune prévue pour une personne. Le chiffre 2 se lit 이 devant 인분. | L+R | FR-315 |
| portion-count · 삼겹살 | vocabularyHints10to19.ts:150 | samgyeopsal | A | FR-317 |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| one-cup | Juste · 한 | Oui. 한 잔 exprime la quantité d’une tasse. 첫 잔 serait grammatical pour parler de la première tasse d’une série, nuance exclue ici. | practiceDrills.ts:2060 | FR-306 |
| one-cup | Erreur · 하나 | Tu as choisi « 하나 » : 하나 est la forme autonome de « un ». Devant 잔, elle se raccourcit en 한 : 커피 한 잔 주세요. | feedback.ts:1125 | ✓ |
| one-cup | Erreur · 일 | Tu as choisi « 일 » : 일 est le nombre sino-coréen « un », utilisé dans d’autres comptages. Pour une tasse de café, emploie le natif 한 잔. | feedback.ts:1126 | FR-318 |
| one-cup | Erreur · 첫 | Tu as choisi « 첫 » : 첫 잔 est grammatical : il s’agit de la première tasse d’une série. Tu commandes une seule tasse, sans préciser son rang : 한 잔. | feedback.ts:1127 | ✓ |
| coffee-cup | Juste · 잔 | Oui. 커피 한 잔 주세요. demande une tasse de café. 한 개 peut aussi compter un produit, mais ici tu comptes la boisson servie en tasse : 잔 est le classificateur précis. | practiceDrills.ts:2120 | FR-327 |
| coffee-cup | Erreur · 개 | Tu as choisi « 개 » : 개 peut compter un café comme article vendu : 커피 한 개 peut être naturel dans un autre contexte. Mais ici tu comptes précisément une tasse servie, donc 한 잔. | feedback.ts:1154 | ✓ |
| coffee-cup | Erreur · 명 | Tu as choisi « 명 » : 명 compte des personnes. Une tasse de café n’est pas une personne : pour une boisson servie, utilise 잔. | feedback.ts:1155 | FR-322 |
| coffee-cup | Erreur · 장 | Tu as choisi « 장 » : 장 compte des objets plats, comme des billets ou des feuilles. Tu commandes une tasse de café : il faut 잔. | feedback.ts:1156 | ✓ |
| two-people | Juste · 두 | Oui. Deux personnes se disent 두 명 : 둘 devient 두 devant 명, car le nombre précède un classificateur. | practiceDrills.ts:2071 | ✓ |
| two-people | Erreur · 둘 | Tu as choisi « 둘 » : 둘 signifie « deux » quand le nombre est seul. Devant 명, il devient 두 : 두 명이에요. | feedback.ts:1130 | ✓ |
| two-people | Erreur · 이 | Tu as choisi « 이 » : 이 est « deux » en sino-coréen. Pour compter deux personnes avec 명 dans cette situation, utilise le natif 두 명. | feedback.ts:1131 | FR-319 |
| two-people | Erreur · 둘째 | Tu as choisi « 둘째 » : 둘째 indique un rang, « deuxième », pas une quantité de deux personnes. Devant 명, dis 두 : 두 명이에요. | feedback.ts:1132 | ✓ |
| people-count-phrase | Juste · 두 명이에요. | Oui. 두 명이에요. signifie « Nous sommes deux » dans ce contexte : 명 compte les personnes. 개 compterait des unités, 잔 des tasses et 장 des objets plats. | practiceDrills.ts:2131 | FR-328 |
| people-count-phrase | Erreur · 두 개예요. | Tu as choisi « 두 개예요. » : Cette phrase dirait « Il y en a deux », en comptant des objets ou unités avec 개. Le serveur demande le nombre de personnes de ton groupe : 두 명이에요. | feedback.ts:1159 | ✓ |
| people-count-phrase | Erreur · 두 잔이에요. | Tu as choisi « 두 잔이에요. » : 잔 compte des verres ou des tasses : « deux boissons ». Tu indiques au serveur que vous êtes deux personnes, donc 두 명이에요. | feedback.ts:1160 | ✓ |
| people-count-phrase | Erreur · 두 장이에요. | Tu as choisi « 두 장이에요. » : 장 compte des billets ou des feuilles : « deux objets plats ». Ici, tu comptes deux personnes, donc 두 명이에요. | feedback.ts:1161 | ✓ |
| three-apples | Juste · 세 | Oui. Pour commander trois pommes, 셋 se raccourcit en 세 devant 개 : 사과 세 개 주세요. | practiceDrills.ts:2082 | ✓ |
| three-apples | Erreur · 셋 | Tu as choisi « 셋 » : 셋 est « trois » lorsqu’on compte sans classificateur. Devant 개, on utilise sa forme courte 세 : 사과 세 개 주세요. | feedback.ts:1135 | ✓ |
| three-apples | Erreur · 삼 | Tu as choisi « 삼 » : 삼 est « trois » en sino-coréen. Pour commander trois pommes avec 개 au marché, utilise le natif 세 개. | feedback.ts:1136 | FR-320 |
| three-apples | Erreur · 셋째 | Tu as choisi « 셋째 » : 셋째 signifie « troisième » dans un ordre. Ici, tu achètes trois pommes, sans désigner la troisième : 세 개. | feedback.ts:1137 | ✓ |
| ticket-count | Juste · 장 | Oui. 표 두 장 주세요. demande deux billets. 표 두 개 est possible pour deux unités de produit ; mais des billets considérés comme objets plats prennent plus précisément 장. | practiceDrills.ts:2144 | FR-311 |
| ticket-count | Erreur · 개 | Tu as choisi « 개 » : 표 두 개 peut servir à compter deux billets comme unités générales, ce n’est pas forcément incorrect. Pour des billets comptés comme supports plats, la forme précise est 표 두 장. | feedback.ts:1164 | FR-323 |
| ticket-count | Erreur · 명 | Tu as choisi « 명 » : 명 compte les personnes. 표 désigne ici des billets ; pour deux billets, utilise 두 장. | feedback.ts:1165 | ✓ |
| ticket-count | Erreur · 잔 | Tu as choisi « 잔 » : 잔 compte les tasses et les verres de boisson, pas des billets. Au guichet, demande 표 두 장. | feedback.ts:1166 | ✓ |
| four-tickets | Juste · 네 | Oui. Devant le classificateur 장 (billets), 넷 se raccourcit en 네 : 표 네 장 주세요. | practiceDrills.ts:2093 | ✓ |
| four-tickets | Erreur · 넷 | Tu as choisi « 넷 » : 넷 signifie « quatre » sans classificateur. Devant 장, il prend la forme courte 네 : 표 네 장 주세요. | feedback.ts:1140 | ✓ |
| four-tickets | Erreur · 사 | Tu as choisi « 사 » : 사 est le « quatre » sino-coréen. Pour compter quatre billets avec 장, emploie le natif 네 장. | feedback.ts:1141 | FR-321 |
| four-tickets | Erreur · 넷째 | Tu as choisi « 넷째 » : 넷째 signifie « quatrième » et indique un rang. Tu veux quatre billets, pas le quatrième billet : 네 장. | feedback.ts:1142 | ✓ |
| apple-count | Juste · 개 | Oui. 사과 세 개 주세요. commande trois pommes. 개 compte des fruits comme unités ; 명 compterait des personnes, 잔 des verres et 장 des objets plats. | practiceDrills.ts:2155 | FR-313 |
| apple-count | Erreur · 명 | Tu as choisi « 명 » : 명 compte des personnes. Tu achètes trois pommes entières ; le classificateur usuel des fruits comme unités est 개 : 세 개. | feedback.ts:1169 | FR-324 |
| apple-count | Erreur · 잔 | Tu as choisi « 잔 » : 잔 compte des verres ou des tasses. Trois verres de jus ne sont pas trois pommes entières : 사과 세 개 주세요. | feedback.ts:1170 | ✓ |
| apple-count | Erreur · 장 | Tu as choisi « 장 » : 장 compte les objets plats, comme les feuilles ou les billets. Trois pommes se comptent normalement avec 개 : 세 개. | feedback.ts:1171 | ✓ |
| standalone-three-context | Juste · 셋 | Oui. Dans une suite de comptage sans nom ni classificateur, 셋 signifie « trois » ; 세 s’emploie devant un compteur, 삼 est sino-coréen et 세 번째 signifie « troisième ». | practiceDrills.ts:2104 | FR-308 |
| standalone-three-context | Erreur · 세 | Tu as choisi « 세 » : 세 est la forme courte de « trois » devant un classificateur, comme 세 개. Dans la suite 하나, 둘, ... sans nom, dis 셋. | feedback.ts:1145 | ✓ |
| standalone-three-context | Erreur · 삼 | Tu as choisi « 삼 » : 삼 exprime « trois » dans la numération sino-coréenne. Ici, tu récites les nombres natifs 하나, 둘, 셋. | feedback.ts:1146 | ✓ |
| standalone-three-context | Erreur · 세 번째 | Tu as choisi « 세 번째 » : 세 번째 signifie « le troisième », c’est un rang. Pour dire simplement « trois » dans une suite de comptage, utilise 셋. | feedback.ts:1147 | ✓ |
| portion-count | Juste · 인분 | Oui. 삼겹살 2인분 주세요. demande deux portions de samgyeopsal. 인분 compte les portions par personne : contrairement à 한 잔 ou 두 명, 2인분 se lit avec le nombre sino-coréen 이. | practiceDrills.ts:2166 | FR-314 |
| portion-count | Erreur · 개 | Tu as choisi « 개 » : 삼겹살 2개 pourrait désigner deux articles ou paquets, non deux portions par personne. Pour deux portions de repas, dis 삼겹살 2인분 주세요. | feedback.ts:1174 | FR-298 |
| portion-count | Erreur · 잔 | Tu as choisi « 잔 » : 잔 sert à compter des verres ou tasses de boisson. Le samgyeopsal est commandé ici en portions de repas : 2인분. | feedback.ts:1175 | ✓ |
| portion-count | Erreur · 장 | Tu as choisi « 장 » : 장 servirait à compter des pièces plates, par exemple deux tranches. Ici, tu veux deux portions prévues pour deux personnes : 2인분. | feedback.ts:1176 | ✓ |

</details>

<a id="v18"></a>
### L18 · Comprendre les nombres du quotidien

[Constats de la leçon](#l18) · 5 exercices · 20 réponses contrôlées · 3 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| sino-number-contexts.title | stages.ts:489 | — | Comprendre les nombres du quotidien | H | ✓ |
| sino-number-contexts.communicativeGoal | stages.ts:490 | — | Lire un prix, une durée, une date ou un numéro | H | FR-345 |
| introduction | lessonGuides.ts:1001 | — | Les nombres sino-coréens servent à lire les prix, les minutes, les mois, les lignes de métro et les chiffres du téléphone. Pour choisir la bonne lecture, regarde toujours l’unité et le contexte. | G | FR-334 |
| mainRule | lessonGuides.ts:1003 | — | Lis l’unité avant le nombre : 오천 원 = 5 000 wons, 십 분 = dix minutes, 3월 (삼월) = mars, 2호선 (이호선) = ligne 2. Pour 010, prononce chaque chiffre : 공일공 (0-1-0), pas un nombre entier. | G | FR-332 |
| formula.pattern | lessonGuides.ts:1005 | — | nombre sino-coréen + unité ; téléphone : chiffres séparés | G | ✓ |
| formula.explanation | lessonGuides.ts:1007 | — | 원 indique un prix, 분 une durée en minutes, 월 un mois et 호선 une ligne de métro. Pour 2호선, ne confonds pas avec 2번 출구 (sortie 2) ou 2번 버스 (bus n° 2). Pour 010, 공 se prononce « zéro » ; 영 existe aussi. | G | FR-333 |
| steps[0].title | lessonGuides.ts:1011 | — | Repère l’unité ou le contexte | G | ✓ |
| steps[0].explanation | lessonGuides.ts:1013 | — | 원 indique des wons ; 분, des minutes ; 월, un mois du calendrier ; 호선, une ligne. Un numéro de téléphone se lit chiffre par chiffre. | G | ✓ |
| steps[1].title | lessonGuides.ts:1016 | — | Lis la valeur sans la changer | G | FR-335 |
| steps[1].explanation | lessonGuides.ts:1018 | — | 오백 원 vaut 500 wons, 오천 원 5 000 et 오만 원 50 000. 구 분 vaut neuf minutes, 십 분 dix minutes et 십일 분 onze minutes. | G | FR-336 |
| steps[2].title | lessonGuides.ts:1021 | — | Distingue numéro, date et durée | G | ✓ |
| steps[2].explanation | lessonGuides.ts:1023 | — | 2호선 est une ligne de métro, 2번 출구 une sortie et 2번 버스 une ligne de bus. 3월 désigne mars ; 삼 개월 une durée de trois mois. 3일 peut désigner le 3 du mois dans un calendrier ou une durée de trois jours selon le contexte. 010 se lit 공일공 chiffre par chiffre. | G | ✓ |
| examples[0].french | lessonGuides.ts:1029 | 이거 만 원이에요. | Cet article coûte dix mille wons. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:1031 | 이거 | cet article | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:1031 | 이거 | objet montré | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:1032 | 만 원 | dix mille wons | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:1032 | 만 원 | prix | G | ✓ |
| examples[0].parts[2].french | lessonGuides.ts:1033 | 이에요 | est / coûte | G | ✓ |
| examples[0].parts[2].role | lessonGuides.ts:1033 | 이에요 | identification | G | ✓ |
| examples[1].french | lessonGuides.ts:1038 | 십 분 후에 출발해요. | On part dans dix minutes. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:1040 | 십 분 | dix minutes | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:1040 | 십 분 | durée | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:1041 | 후에 | dans / après | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:1041 | 후에 | repère temporel | G | ✓ |
| examples[1].parts[2].french | lessonGuides.ts:1042 | 출발해요 | on part | G | ✓ |
| examples[1].parts[2].role | lessonGuides.ts:1042 | 출발해요 | action | G | ✓ |
| examples[2].french | lessonGuides.ts:1047 | 2호선이에요. | C’est la ligne 2. | G | ✓ |
| examples[2].parts[0].french | lessonGuides.ts:1049 | 2호선 | ligne 2 | G | ✓ |
| examples[2].parts[0].role | lessonGuides.ts:1049 | 2호선 | numéro de ligne | G | ✓ |
| examples[2].parts[1].french | lessonGuides.ts:1050 | 이에요 | c’est | G | ✓ |
| examples[2].parts[1].role | lessonGuides.ts:1050 | 이에요 | identification | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:1056 | — | Mélanger nombres natifs et sino-coréens pour lire un prix ou des minutes. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:1058 | — | Utilise 오천 원 pour 5 000 wons et 십 분 pour dix minutes. 열 분 peut compter dix personnes honorifiquement, mais ce n’est pas la lecture attendue pour dix minutes. | G | FR-337 |
| commonMistakes[1].mistake | lessonGuides.ts:1061 | — | Confondre des nombres égaux associés à des unités différentes. | G | FR-338 |
| commonMistakes[1].correction | lessonGuides.ts:1063 | — | 3월 (삼월) indique mars, 삼 개월 une durée de trois mois. 3일 peut désigner le 3 du mois dans une date, mais aussi une durée de trois jours : le contexte compte. 2호선 est une ligne de métro, 2번 출구 une sortie. | G | ✓ |
| commonMistakes[2].mistake | lessonGuides.ts:1066 | — | Regrouper les chiffres d’un téléphone comme un nombre entier. | G | FR-346 |
| commonMistakes[2].correction | lessonGuides.ts:1068 | — | Lis les chiffres d’un téléphone dans l’ordre : 010 devient 공일공. Le zéro se dit couramment 공 dans ce contexte ; 영 est également possible, mais le QCM demande explicitement la lecture avec 공. | G | FR-347 |
| memoryTip | lessonGuides.ts:1072 | — | Avant de prononcer le nombre, lis ce qui l’accompagne : 원 (prix), 분 (minutes), 월 (mois), 호선 (ligne). Pour 010, dis 공-일-공, chiffre par chiffre. | G | ✓ |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| price-five-thousand | Choisis la lecture coréenne exacte du prix. | CONTEXTE<br>À la caisse, tu lis un prix affiché sur l’étiquette. Il s’agit bien de cinq mille wons.<br>PRIX À LIRE<br>« 5 000원 » | 오천 원 | — |
| duration-ten-minutes | Complète le nombre de minutes avant le départ. | CONTEXTE<br>Une annonce indique que le départ est dans dix minutes exactement.<br>PHRASE À COMPLÉTER<br>« &#95;&#95; 분 후에 출발해요. » | 십 | 분 → minute(s) · 후에 → dans / après · 출발해요 → on part |
| line-two-route | Choisis le nom de la ligne de métro indiquée. | CONTEXTE<br>Sur le plan du métro de Séoul, tu cherches la ligne 2, et non la sortie 2 ni un bus.<br>LIGNE À IDENTIFIER<br>« Ligne 2 » | 2호선 | — |
| month-march | Choisis le mois de mars sur le calendrier. | CONTEXTE<br>Tu consultes un calendrier coréen. Tu cherches le mois de mars, ni une durée de trois mois ni une date du mois.<br>MOIS À IDENTIFIER<br>« Mars » | 3월 | — |
| phone-prefix-010 | Choisis la lecture exacte des trois chiffres dans l’ordre. | CONTEXTE<br>Tu lis à voix haute les trois premiers chiffres 0-1-0 d’un numéro de téléphone coréen, séparément. Utilise 공 pour le zéro.<br>CHIFFRES À LIRE<br>« 010 » | 공일공 | — |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| price-five-thousand.prompt | practiceDrills.ts:2183 | Choisis la lecture coréenne exacte du prix. | D+R | ✓ |
| price-five-thousand.context | practiceDrills.ts:2182 | À la caisse, tu lis un prix affiché sur l’étiquette. Il s’agit bien de cinq mille wons. | L+R | ✓ |
| duration-ten-minutes.prompt | practiceDrills.ts:2196 | Complète le nombre de minutes avant le départ. | D+R | ✓ |
| duration-ten-minutes.context | practiceDrills.ts:2195 | Une annonce indique que le départ est dans dix minutes exactement. | L+R | ✓ |
| duration-ten-minutes · 분 | vocabularyHints10to19.ts:127 | minute(s) | A | ✓ |
| duration-ten-minutes · 후에 | vocabularyHints10to19.ts:128 | dans / après | A | ✓ |
| duration-ten-minutes · 출발해요 | vocabularyHints10to19.ts:129 | on part | A | ✓ |
| line-two-route.prompt | practiceDrills.ts:2207 | Choisis le nom de la ligne de métro indiquée. | D+R | ✓ |
| line-two-route.context | practiceDrills.ts:2206 | Sur le plan du métro de Séoul, tu cherches la ligne 2, et non la sortie 2 ni un bus. | L+R | ✓ |
| line-two-route.stimulus | practiceDrills.ts:2201 | Ligne 2 | L+R | ✓ |
| month-march.prompt | practiceDrills.ts:2220 | Choisis le mois de mars sur le calendrier. | D+R | ✓ |
| month-march.context | practiceDrills.ts:2219 | Tu consultes un calendrier coréen. Tu cherches le mois de mars, ni une durée de trois mois ni une date du mois. | L+R | FR-339 |
| month-march.stimulus | practiceDrills.ts:2214 | Mars | L+R | ✓ |
| phone-prefix-010.prompt | practiceDrills.ts:2233 | Choisis la lecture exacte des trois chiffres dans l’ordre. | D+R | ✓ |
| phone-prefix-010.context | practiceDrills.ts:2232 | Tu lis à voix haute les trois premiers chiffres 0-1-0 d’un numéro de téléphone coréen, séparément. Utilise 공 pour le zéro. | L+R | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| price-five-thousand | Juste · 오천 원 | Oui. 5 000원 se lit 오천 원 : 오 vaut cinq et 천 vaut mille. 오백 원 indique 500 wons ; 오만 원, 50 000 wons. | practiceDrills.ts:2180 | ✓ |
| price-five-thousand | Erreur · 오백 원 | Tu as choisi « 오백 원 » : 오백 원 signifie 500 wons : 백 vaut cent. Sur l’étiquette il est écrit 5 000원, donc 오천 원 avec 천 (mille). | feedback.ts:1206 | ✓ |
| price-five-thousand | Erreur · 오만 원 | Tu as choisi « 오만 원 » : 오만 원 signifie 50 000 wons : 만 vaut dix mille. Le prix affiché est dix fois moins élevé : 오천 원, 5 000 wons. | feedback.ts:1207 | ✓ |
| price-five-thousand | Erreur · 다섯 천 원 | Tu as choisi « 다섯 천 원 » : Tu utilises 다섯, le « cinq » natif, devant 천. Pour lire le montant écrit 5 000원, emploie le système sino-coréen : 오천 원. | feedback.ts:1208 | ✓ |
| duration-ten-minutes | Juste · 십 | Oui. 십 분 후에 출발해요. signifie « On part dans dix minutes ». 분, l’unité des minutes, prend les nombres sino-coréens : 십 = 10, 구 = 9 et 십일 = 11. | practiceDrills.ts:2193 | FR-348 |
| duration-ten-minutes | Erreur · 열 | Tu as choisi « 열 » : 열 est « dix » en nombres natifs ; 열 분 peut aussi compter dix personnes avec 분 honorifique. Ici, 분 signifie « minutes » : le nombre sino-coréen attendu est 십, soit 십 분. | feedback.ts:1211 | FR-340 |
| duration-ten-minutes | Erreur · 구 | Tu as choisi « 구 » : 구 est bien un nombre sino-coréen, mais il vaut neuf : 구 분 signifie neuf minutes. Le départ est annoncé dans dix minutes : 십 분. | feedback.ts:1212 | ✓ |
| duration-ten-minutes | Erreur · 십일 | Tu as choisi « 십일 » : 십일 est un nombre sino-coréen correct, mais il vaut onze. 십일 분 ferait partir dans onze minutes ; l’annonce indique 십 분, dix minutes. | feedback.ts:1213 | FR-341 |
| line-two-route | Juste · 2호선 | Oui. 2호선 désigne la ligne 2 du métro ; 2 se lit 이 dans ce numéro. 2번 출구 désigne la sortie 2 et 2번 버스, le bus numéro 2. | practiceDrills.ts:2204 | ✓ |
| line-two-route | Erreur · 두 호선 | Tu as choisi « 두 호선 » : 두 est le « deux » natif utilisé devant certains classificateurs, comme 두 명. Une ligne de métro se numérote en sino-coréen : 2호선, lu 이호선. | feedback.ts:1216 | ✓ |
| line-two-route | Erreur · 2번 출구 | Tu as choisi « 2번 출구 » : 2번 출구 désigne bien une sortie de métro, la sortie 2. Tu dois trouver la ligne 2 et non une sortie : 2호선. | feedback.ts:1217 | ✓ |
| line-two-route | Erreur · 2번 버스 | Tu as choisi « 2번 버스 » : 2번 버스 est un bus portant le numéro 2. Le plan recherché est celui de la ligne 2 du métro : 2호선. | feedback.ts:1218 | FR-342 |
| month-march | Juste · 3월 | Oui. Le mois de mars se note 3월 et se lit 삼월 : 삼 est le nombre sino-coréen trois et 월 indique le mois. 삼 개월 signifie une durée de trois mois. | practiceDrills.ts:2217 | ✓ |
| month-march | Erreur · 세 월 | Tu as choisi « 세 월 » : 세 est le nombre natif « trois » utilisé devant certains classificateurs. Pour nommer mars, troisième mois du calendrier, on utilise le sino-coréen 삼 : 3월 (삼월). | feedback.ts:1221 | ✓ |
| month-march | Erreur · 삼 개월 | Tu as choisi « 삼 개월 » : 삼 개월 exprime une durée de trois mois ; cette expression n’est pas le nom du mois de mars. Sur le calendrier, mars s’écrit 3월 (삼월). | feedback.ts:1222 | ✓ |
| month-march | Erreur · 3일 | Tu as choisi « 3일 » : 3일 correspond au troisième jour du mois, le 3. Ici, tu cherches le troisième mois de l’année : 3월 (삼월). | feedback.ts:1223 | ✓ |
| phone-prefix-010 | Juste · 공일공 | Oui. Le préfixe 010 se lit couramment 공일공 : zéro, un, zéro, chiffre par chiffre. Pour le zéro, 영 est aussi possible, mais ici on travaille la lecture courante avec 공. | practiceDrills.ts:2230 | ✓ |
| phone-prefix-010 | Erreur · 공이공 | Tu as choisi « 공이공 » : 공이공 lit les chiffres zéro-deux-zéro (020), pas zéro-un-zéro. Le préfixe affiché est 010 : 공일공. | feedback.ts:1226 | FR-343 |
| phone-prefix-010 | Erreur · 공십공 | Tu as choisi « 공십공 » : Tu regroupes le chiffre du milieu en 십 (« dix »). Or un numéro de téléphone se lit chiffre par chiffre : 0-1-0 donne 공일공. | feedback.ts:1227 | FR-344 |
| phone-prefix-010 | Erreur · 공하나공 | Tu as choisi « 공하나공 » : 하나 est le « un » natif utilisé pour compter. Dans ce numéro, le chiffre 1 se lit 일 : 0-1-0 se prononce 공일공. | feedback.ts:1228 | ✓ |

</details>

<a id="v19"></a>
### L19 · Commander plusieurs éléments

[Constats de la leçon](#l19) · 5 exercices · 20 réponses contrôlées · 2 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| coordinate-items.title | stages.ts:511 | — | Commander plusieurs éléments | H | ✓ |
| coordinate-items.communicativeGoal | stages.ts:512 | — | Relier des objets dans une même commande | H | FR-349 |
| introduction | lessonGuides.ts:1077 | — | Pour commander deux produits ensemble, relie leurs noms avec 하고 ou (이)랑 : « café et gâteau ». Avec une personne et un verbe, (이)랑 peut aussi signifier « avec » : 친구랑 가요. | G | ✓ |
| mainRule | lessonGuides.ts:1079 | — | 하고 s’attache à n’importe quel nom ; pour (이)랑, choisis 이랑 après consonne (밥이랑, 학생이랑) et 랑 après voyelle (친구랑). Les deux peuvent signifier « et » ou « avec » selon le contexte. (이)나 signifie « ou » ; 만 « seulement ». | G | ✓ |
| formula.pattern | lessonGuides.ts:1081 | — | nom + 하고 / (이)랑 + nom + 주세요 ; personne + (이)랑 + verbe | G | ✓ |
| formula.explanation | lessonGuides.ts:1083 | — | 커피하고 케이크 주세요 et 밥이랑 국 주세요 demandent deux produits. 친구랑 가요 signifie « j’y vais avec un ami » : l’ami accompagne, il n’est pas nécessairement le sujet. 친구가 가요 signifie « l’ami y va ». | G | FR-350 |
| steps[0].title | lessonGuides.ts:1087 | — | Détermine l’intention | G | ✓ |
| steps[0].explanation | lessonGuides.ts:1089 | — | Deux choses dans une commande → « et » : 커피하고 케이크 주세요. Une personne qui t’accompagne → « avec » : 친구랑 가요. Le contexte et le verbe indiquent le sens du connecteur. | G | ✓ |
| steps[1].title | lessonGuides.ts:1092 | — | Choisis la forme après le nom | G | ✓ |
| steps[1].explanation | lessonGuides.ts:1094 | — | 하고 reste identique après les noms. Pour (이)랑, regarde la dernière syllabe du nom : 친구랑 (voyelle), 학생이랑 ou 밥이랑 (consonne finale). 친구이랑 et 학생랑 ne sont pas les formes attendues. | G | FR-359 |
| steps[2].title | lessonGuides.ts:1097 | — | Vérifie le sens de la phrase | G | ✓ |
| steps[2].explanation | lessonGuides.ts:1099 | — | 커피하고 케이크 주세요 veut les deux ; 커피나 케이크 주세요 laisse un choix ; 커피만 주세요 ne demande que le café. 친구가 가요 dit que l’ami est sujet ; 친구만 가요 que seul l’ami y va. | G | FR-351 |
| examples[0].french | lessonGuides.ts:1105 | 커피하고 케이크 주세요. | Un café et un gâteau, s’il vous plaît. | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:1107 | 커피하고 | café et | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:1107 | 커피하고 | premier produit + liaison | G | ✓ |
| examples[0].parts[1].french | lessonGuides.ts:1108 | 케이크 | gâteau | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:1108 | 케이크 | second produit | G | ✓ |
| examples[0].parts[2].french | lessonGuides.ts:1109 | 주세요 | s’il vous plaît | G | ✓ |
| examples[0].parts[2].role | lessonGuides.ts:1109 | 주세요 | commande | G | ✓ |
| examples[1].french | lessonGuides.ts:1114 | 밥이랑 국 주세요. | Du riz et de la soupe, s’il vous plaît. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:1116 | 밥이랑 | riz et | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:1116 | 밥이랑 | liaison après consonne finale | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:1117 | 국 | soupe | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:1117 | 국 | second produit | G | ✓ |
| examples[1].parts[2].french | lessonGuides.ts:1118 | 주세요 | s’il vous plaît | G | ✓ |
| examples[1].parts[2].role | lessonGuides.ts:1118 | 주세요 | commande | G | ✓ |
| examples[2].french | lessonGuides.ts:1123 | 친구랑 가요. | J’y vais avec un ami. | G | ✓ |
| examples[2].parts[0].french | lessonGuides.ts:1125 | 친구랑 | avec un ami | G | ✓ |
| examples[2].parts[0].role | lessonGuides.ts:1125 | 친구랑 | accompagnement après voyelle | G | ✓ |
| examples[2].parts[1].french | lessonGuides.ts:1126 | 가요 | je vais | G | ✓ |
| examples[2].parts[1].role | lessonGuides.ts:1126 | 가요 | action | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:1132 | — | Croire que 하고 et (이)랑 expriment deux sens incompatibles. | G | FR-352 |
| commonMistakes[0].correction | lessonGuides.ts:1134 | — | 커피하고 케이크 주세요. et 커피랑 케이크 주세요. sont deux façons naturelles de commander les deux produits. 친구랑 가요. et 친구하고 가요. peuvent tous deux exprimer « avec un ami ». | G | FR-360 |
| commonMistakes[1].mistake | lessonGuides.ts:1137 | — | Choisir 랑 ou 이랑 sans regarder le nom. | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:1139 | — | Après une voyelle, utilise 랑 : 친구랑. Après une consonne finale, utilise 이랑 : 학생이랑, 밥이랑. | G | ✓ |
| commonMistakes[2].mistake | lessonGuides.ts:1142 | — | Confondre addition, alternative et restriction. | G | FR-353 |
| commonMistakes[2].correction | lessonGuides.ts:1144 | — | 커피하고 케이크 주세요. commande les deux. 커피나 케이크 주세요. présente une alternative ; 커피만 주세요. signifie « seulement du café ». | G | FR-354 |
| commonMistakes[3].mistake | lessonGuides.ts:1147 | — | Confondre l’accompagnement, le sujet et la restriction. | G | FR-355 |
| commonMistakes[3].correction | lessonGuides.ts:1149 | — | 친구랑 가요. signifie « J’y vais avec un ami » dans le contexte. 친구가 가요. dit que l’ami y va ; 친구만 가요. dit que seul l’ami y va. | G | FR-361 |
| memoryTip | lessonGuides.ts:1153 | — | Pour obtenir les deux : 하고 ou (이)랑 = « et ». Avec un ami : 친구랑 = « avec ». Après consonne → 이랑 ; après voyelle → 랑. (이)나 = « ou » ; 만 = « seulement ». | G | ✓ |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| coffee-and-cake-direct | Choisis la commande qui réunit les deux produits. | CONTEXTE<br>Au café, tu commandes deux produits à la fois : un café et un gâteau, sans demander au serveur de choisir.<br>PHRASE À EXPRIMER<br>« Un café et un gâteau, s’il vous plaît. » | 커피하고 케이크 주세요. | — |
| bread-milk-order | Choisis la phrase qui demande les deux produits. | CONTEXTE<br>À la caisse, tu veux repartir avec les deux produits, du pain et du lait, pas choisir entre eux.<br>PHRASE À EXPRIMER<br>« Du pain et du lait, s’il vous plaît. » | 빵하고 우유 주세요. | — |
| friend-with-context | Complète avec la forme de (이)랑 qui signifie « avec ». | CONTEXTE<br>Tu expliques que tu vas au café avec un ami. C’est toi qui y vas, et ton ami t’accompagne.<br>PHRASE À COMPLÉTER<br>« 친구&#95;&#95; 가요. » | 랑 | 친구 → ami |
| student-with-context | Complète avec la forme de (이)랑 qui signifie « avec ». | CONTEXTE<br>Tu te rends à une activité avec un étudiant. Tu y vas toi-même, accompagné de cette personne.<br>PHRASE À COMPLÉTER<br>« 학생&#95;&#95; 가요. » | 이랑 | 학생 → étudiant |
| rice-soup-order | Choisis la commande qui réunit les deux aliments. | CONTEXTE<br>Au restaurant, tu commandes les deux accompagnements : du riz et de la soupe, sans choisir l’un à la place de l’autre.<br>PHRASE À EXPRIMER<br>« Du riz et de la soupe, s’il vous plaît. » | 밥이랑 국 주세요. | — |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| coffee-and-cake-direct.prompt | practiceDrills.ts:1999 | Choisis la commande qui réunit les deux produits. | D+R | ✓ |
| coffee-and-cake-direct.context | practiceDrills.ts:1998 | Au café, tu commandes deux produits à la fois : un café et un gâteau, sans demander au serveur de choisir. | L+R | FR-363 |
| coffee-and-cake-direct.stimulus | practiceDrills.ts:1993 | Un café et un gâteau, s’il vous plaît. | L+R | ✓ |
| bread-milk-order.prompt | practiceDrills.ts:2012 | Choisis la phrase qui demande les deux produits. | D+R | ✓ |
| bread-milk-order.context | practiceDrills.ts:2011 | À la caisse, tu veux repartir avec les deux produits, du pain et du lait, pas choisir entre eux. | L+R | FR-365 |
| bread-milk-order.stimulus | practiceDrills.ts:2006 | Du pain et du lait, s’il vous plaît. | L+R | ✓ |
| friend-with-context.prompt | practiceDrills.ts:2025 | Complète avec la forme de (이)랑 qui signifie « avec ». | D+R | ✓ |
| friend-with-context.context | practiceDrills.ts:2024 | Tu expliques que tu vas au café avec un ami. C’est toi qui y vas, et ton ami t’accompagne. | L+R | ✓ |
| friend-with-context · 친구 | vocabularyHints10to19.ts:161 | ami | A | ✓ |
| student-with-context.prompt | practiceDrills.ts:2036 | Complète avec la forme de (이)랑 qui signifie « avec ». | D+R | ✓ |
| student-with-context.context | practiceDrills.ts:2035 | Tu te rends à une activité avec un étudiant. Tu y vas toi-même, accompagné de cette personne. | L+R | FR-367 |
| student-with-context · 학생 | vocabularyHints10to19.ts:164 | étudiant | A | ✓ |
| rice-soup-order.prompt | practiceDrills.ts:2047 | Choisis la commande qui réunit les deux aliments. | D+R | ✓ |
| rice-soup-order.context | practiceDrills.ts:2046 | Au restaurant, tu commandes les deux accompagnements : du riz et de la soupe, sans choisir l’un à la place de l’autre. | L+R | FR-369 |
| rice-soup-order.stimulus | practiceDrills.ts:2041 | Du riz et de la soupe, s’il vous plaît. | L+R | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| coffee-and-cake-direct | Juste · 커피하고 케이크 주세요. | Oui. 커피하고 케이크 주세요. commande les deux produits : 하고 signifie « et ». 커피나 케이크 propose une alternative, tandis que 만 limite la commande à un seul produit. | practiceDrills.ts:1996 | FR-362 |
| coffee-and-cake-direct | Erreur · 커피나 케이크 주세요. | Tu as choisi « 커피나 케이크 주세요. » : 나 signifie « ou » après 커피 : tu proposes le café ou le gâteau, pas nécessairement les deux. Pour les commander ensemble, dis 커피하고 케이크 주세요. | feedback.ts:1256 | ✓ |
| coffee-and-cake-direct | Erreur · 커피만 주세요. | Tu as choisi « 커피만 주세요. » : 만 limite la commande au café : le gâteau disparaît. Tu veux recevoir les deux produits, donc 커피하고 케이크 주세요. | feedback.ts:1257 | FR-370 |
| coffee-and-cake-direct | Erreur · 케이크만 주세요. | Tu as choisi « 케이크만 주세요. » : 만 limite la commande au gâteau : le café disparaît. Pour obtenir le café et le gâteau ensemble, dis 커피하고 케이크 주세요. | feedback.ts:1258 | FR-371 |
| bread-milk-order | Juste · 빵하고 우유 주세요. | Oui. 빵하고 우유 주세요. demande du pain et du lait ensemble. Après 빵, 하고 relie les deux noms ; 이나 voudrait dire « ou », et 만 « seulement ». | practiceDrills.ts:2009 | FR-364 |
| bread-milk-order | Erreur · 빵이나 우유 주세요. | Tu as choisi « 빵이나 우유 주세요. » : 이나, après le nom 빵 qui finit par une consonne, veut dire « ou » : le pain ou le lait. Ici, tu demandes les deux, donc 빵하고 우유 주세요. | feedback.ts:1261 | ✓ |
| bread-milk-order | Erreur · 빵만 주세요. | Tu as choisi « 빵만 주세요. » : 만 signifie « seulement » : cette phrase demande du pain sans lait. Pour commander le pain et le lait ensemble, dis 빵하고 우유 주세요. | feedback.ts:1262 | ✓ |
| bread-milk-order | Erreur · 우유만 주세요. | Tu as choisi « 우유만 주세요. » : 우유만 signifie « seulement du lait » : le pain est exclu. Pour recevoir les deux produits, dis 빵하고 우유 주세요. | feedback.ts:1263 | ✓ |
| friend-with-context | Juste · 랑 | Oui. 친구랑 가요. signifie « J’y vais avec un ami ». 친구 finit par une voyelle : on utilise 랑. 친구가 가요. dirait que l’ami y va lui-même. | practiceDrills.ts:2022 | FR-356 |
| friend-with-context | Erreur · 이랑 | Tu as choisi « 이랑 » : 친구 se termine par une voyelle, donc on emploie 랑 sans 이. 친구이랑 n’est pas la forme correcte : pour « avec un ami », dis 친구랑 가요. | feedback.ts:1266 | ✓ |
| friend-with-context | Erreur · 가 | Tu as choisi « 가 » : 친구가 가요. signifie « L’ami y va » : 가 désigne le sujet de l’action. Mais tu y vas toi-même avec cet ami, donc 친구랑 가요. | feedback.ts:1267 | FR-372 |
| friend-with-context | Erreur · 만 | Tu as choisi « 만 » : 친구만 가요. signifie « Seul l’ami y va », avec une restriction sur qui part. Ici, l’ami t’accompagne : 친구랑 가요. | feedback.ts:1268 | FR-357 |
| student-with-context | Juste · 이랑 | Oui. 학생이랑 가요. signifie « J’y vais avec un étudiant ». 학생 finit par le 받침 ㅇ : on ajoute 이랑. 학생이 가요. voudrait dire « L’étudiant y va ». | practiceDrills.ts:2033 | FR-366 |
| student-with-context | Erreur · 랑 | Tu as choisi « 랑 » : 학생 finit par le 받침 ㅇ : il faut ajouter 이랑, pas 랑 tout seul. Pour « avec un étudiant », dis 학생이랑 가요. | feedback.ts:1271 | ✓ |
| student-with-context | Erreur · 이 | Tu as choisi « 이 » : 학생이 가요. est une phrase correcte signifiant « L’étudiant y va » ; 이 marque le sujet. Mais tu y vas avec lui : 학생이랑 가요. | feedback.ts:1272 | FR-373 |
| student-with-context | Erreur · 만 | Tu as choisi « 만 » : 학생만 가요. signifie « Seul l’étudiant y va », et non que tu es accompagné de lui. Pour exprimer l’accompagnement, dis 학생이랑 가요. | feedback.ts:1273 | FR-358 |
| rice-soup-order | Juste · 밥이랑 국 주세요. | Oui. 밥이랑 국 주세요. commande du riz et de la soupe ensemble. 밥 finit par une consonne, donc 이랑 relie les deux produits ; 이나 marquerait « ou » et 만 « seulement ». | practiceDrills.ts:2044 | FR-368 |
| rice-soup-order | Erreur · 밥이나 국 주세요. | Tu as choisi « 밥이나 국 주세요. » : 이나 signifie « ou » après 밥 : tu demandes du riz ou de la soupe, sans commander explicitement les deux. Ici, tu veux les deux : 밥이랑 국 주세요. | feedback.ts:1276 | ✓ |
| rice-soup-order | Erreur · 밥만 주세요. | Tu as choisi « 밥만 주세요. » : 만 signifie « seulement » : tu commandes du riz sans la soupe. Pour demander le riz et la soupe, dis 밥이랑 국 주세요. | feedback.ts:1277 | ✓ |
| rice-soup-order | Erreur · 국만 주세요. | Tu as choisi « 국만 주세요. » : 국만 signifie « seulement de la soupe » : il manque le riz. Pour obtenir les deux aliments, dis 밥이랑 국 주세요. | feedback.ts:1278 | ✓ |

</details>

<a id="v20"></a>
### L20 · Choisir une alternative

[Constats de la leçon](#l20) · 5 exercices · 20 réponses contrôlées · 4 aides visibles

<details><summary>Guide, exemples, consignes, situations et branches de réponse</summary>

**Présentation et guide**

| Champ | Ligne | Coréen associé | Texte français | JA | Avis |
| --- | --- | --- | --- | --- | --- |
| choose-alternative.title | stages.ts:530 | — | Choisir une alternative | H | FR-374 |
| choose-alternative.communicativeGoal | stages.ts:531 | — | Présenter deux possibilités simples | H | ✓ |
| introduction | lessonGuides.ts:1158 | — | Pour laisser le choix entre deux possibilités, utilise « ou » : 커피나 차 (café ou thé), 빵이나 케이크 (pain ou gâteau). Entre deux questions complètes, 아니면 signifie « ou alors ». | G | FR-375 |
| mainRule | lessonGuides.ts:1160 | — | Après une voyelle, ajoute 나 : 커피나 차, 버스나 지하철. Après un 받침, ajoute 이나 : 빵이나 케이크, 물이나 차. Entre deux questions complètes, choisis 아니면 ; 그리고 signifie plutôt « et puis ». 하고 = « et », 만 = « seulement ». | G | FR-376 |
| formula.pattern | lessonGuides.ts:1162 | — | nom + (이)나 + nom ; question + 아니면 + question | G | ✓ |
| formula.explanation | lessonGuides.ts:1164 | — | 커피나 차 laisse le choix entre deux boissons ; 빵이나 케이크 entre deux aliments ; 버스나 지하철로 가요 entre deux moyens. 지금 가요? 아니면 집에 있어요? oppose deux questions complètes. 아니면 peut aussi relier deux noms à l’oral. | G | FR-377 |
| steps[0].title | lessonGuides.ts:1168 | — | Vérifie le sens voulu | G | ✓ |
| steps[0].explanation | lessonGuides.ts:1170 | — | Une alternative propose au moins deux options : 물이나 차를 마셔요. 하고 relie les deux (« et »), 만 restreint à une seule (« seulement »). Ne remplace pas automatiquement « ou » par ces connecteurs. | G | FR-378 |
| steps[1].title | lessonGuides.ts:1173 | — | Pour deux noms, regarde leur finale | G | FR-379 |
| steps[1].explanation | lessonGuides.ts:1175 | — | 커피 et 버스 finissent par une voyelle : 커피나, 버스나. 빵 et 물 finissent par une consonne finale : 빵이나, 물이나. 커피이나 et 빵나 ne conviennent pas à ces noms. | G | FR-391 |
| steps[2].title | lessonGuides.ts:1178 | — | Pour deux questions, propose l’autre option | G | ✓ |
| steps[2].explanation | lessonGuides.ts:1180 | — | 지금 가요? 아니면 집에 있어요? propose « tu pars ou tu restes ? ». Ici, 아니면 relie deux questions, tandis que (이)나 et 하고 s’attachent à un nom. 그리고 ajoute plutôt une information qu’une alternative. | G | FR-380 |
| examples[0].french | lessonGuides.ts:1186 | 커피나 차 있어요? | Avez-vous du café ou du thé ? | G | ✓ |
| examples[0].parts[0].french | lessonGuides.ts:1188 | 커피나 차 | café ou thé | G | ✓ |
| examples[0].parts[0].role | lessonGuides.ts:1188 | 커피나 차 | deux noms alternatifs | G | FR-381 |
| examples[0].parts[1].french | lessonGuides.ts:1189 | 있어요? | y en a-t-il ? | G | ✓ |
| examples[0].parts[1].role | lessonGuides.ts:1189 | 있어요? | disponibilité | G | ✓ |
| examples[1].french | lessonGuides.ts:1194 | 빵이나 케이크를 먹어요. | Je mange du pain ou du gâteau. | G | ✓ |
| examples[1].parts[0].french | lessonGuides.ts:1196 | 빵이나 | pain ou | G | ✓ |
| examples[1].parts[0].role | lessonGuides.ts:1196 | 빵이나 | alternative après consonne | G | ✓ |
| examples[1].parts[1].french | lessonGuides.ts:1197 | 케이크를 | du gâteau | G | ✓ |
| examples[1].parts[1].role | lessonGuides.ts:1197 | 케이크를 | second aliment | G | FR-382 |
| examples[1].parts[2].french | lessonGuides.ts:1198 | 먹어요 | je mange | G | ✓ |
| examples[1].parts[2].role | lessonGuides.ts:1198 | 먹어요 | action | G | ✓ |
| examples[2].french | lessonGuides.ts:1203 | 지금 가요? 아니면 집에 있어요? | Tu pars maintenant ? Ou tu restes chez toi ? | G | ✓ |
| examples[2].parts[0].french | lessonGuides.ts:1205 | 지금 가요? | tu pars maintenant ? | G | ✓ |
| examples[2].parts[0].role | lessonGuides.ts:1205 | 지금 가요? | première question | G | ✓ |
| examples[2].parts[1].french | lessonGuides.ts:1206 | 아니면 | ou alors | G | ✓ |
| examples[2].parts[1].role | lessonGuides.ts:1206 | 아니면 | alternative | G | ✓ |
| examples[2].parts[2].french | lessonGuides.ts:1207 | 집에 있어요? | tu restes chez toi ? | G | ✓ |
| examples[2].parts[2].role | lessonGuides.ts:1207 | 집에 있어요? | seconde question | G | ✓ |
| commonMistakes[0].mistake | lessonGuides.ts:1213 | — | Oublier le 받침 lors du choix entre 이나 et 나. | G | ✓ |
| commonMistakes[0].correction | lessonGuides.ts:1215 | — | Après 커피 (voyelle), dis 커피나 차, pas 커피이나 차. Après 빵 (consonne finale), dis 빵이나 케이크, pas 빵나 케이크. | G | ✓ |
| commonMistakes[1].mistake | lessonGuides.ts:1218 | — | Utiliser 하고 pour dire « ou ». | G | ✓ |
| commonMistakes[1].correction | lessonGuides.ts:1220 | — | 커피하고 차 réunit café et thé, tandis que 커피나 차 laisse le choix. 버스하고 지하철을 타요 suggère les deux transports, contrairement à 버스나 지하철로 가요. | G | ✓ |
| commonMistakes[2].mistake | lessonGuides.ts:1223 | — | Employer 만 lorsqu’on veut garder les deux possibilités. | G | ✓ |
| commonMistakes[2].correction | lessonGuides.ts:1225 | — | 물만 마셔요 signifie « je bois seulement de l’eau ». 물이나 차를 마셔요 signifie « je bois de l’eau ou du thé ». | G | ✓ |
| commonMistakes[3].mistake | lessonGuides.ts:1228 | — | Croire que 아니면 ne s’utilise qu’entre deux phrases. | G | ✓ |
| commonMistakes[3].correction | lessonGuides.ts:1230 | — | Pour opposer deux questions complètes, utilise 아니면 : 지금 가요? 아니면 집에 있어요? À l’oral, 아니면 peut aussi opposer deux noms : 카드 아니면 현금. | G | ✓ |
| memoryTip | lessonGuides.ts:1234 | — | Deux noms : voyelle → 나, 받침 → 이나. Deux questions complètes : 아니면 (« ou alors »). 하고 relie (« et »), 만 restreint (« seulement »), 그리고 ajoute (« et puis »). | G | FR-383 |

**Exercices et aides affichées**

| Exercice | Consigne | Situation et support | Réponse attendue | Gloses |
| --- | --- | --- | --- | --- |
| coffee-or-tea-vowel | Choisis la question qui exprime l’alternative entre les deux boissons. | CONTEXTE<br>Au café, tu vérifies si au moins l’une des deux boissons, café ou thé, est disponible. Tu ne demandes pas les deux ensemble.<br>QUESTION À EXPRIMER<br>« Avez-vous du café ou du thé ? » | 커피나 차 있어요? | — |
| bread-or-cake-batchim | Choisis la phrase qui présente deux aliments possibles. | CONTEXTE<br>On te demande ce que tu manges au goûter. Selon le jour, tu prends du pain ou du gâteau, pas systématiquement les deux.<br>PHRASE À EXPRIMER<br>« Je mange du pain ou du gâteau. » | 빵이나 케이크를 먹어요. | — |
| bus-or-subway-choice | Choisis la phrase qui laisse le choix entre deux moyens de transport. | CONTEXTE<br>Tu peux choisir le bus ou le métro selon la situation. Tu ne dis pas que tu prends obligatoirement les deux sur un même trajet.<br>PHRASE À EXPRIMER<br>« Je vais en bus ou en métro. » | 버스나 지하철로 가요. | — |
| water-or-tea-choice | Choisis la phrase qui exprime les deux possibilités. | CONTEXTE<br>Selon ton envie, tu bois de l’eau ou du thé. Tu ne dis pas que tu bois les deux ensemble ni toujours la même boisson.<br>PHRASE À EXPRIMER<br>« Je bois de l’eau ou du thé. » | 물이나 차를 마셔요. | — |
| two-complete-questions | Relie les deux questions pour proposer une alternative, et non une addition. | CONTEXTE<br>Tu demandes à quelqu’un s’il part maintenant ou s’il reste à la maison. Ce sont deux questions complètes, et tu veux qu’il choisisse l’une des deux possibilités.<br>PHRASE À COMPLÉTER<br>« 지금 가요? &#95;&#95; 집에 있어요? » | 아니면 | 지금 → maintenant · 가요 → on part / tu pars · 집 → maison / chez soi · 있어요 → on est / tu restes |

**Références des champs d’exercice**

| Champ | Source | Texte source | JA | Avis |
| --- | --- | --- | --- | --- |
| coffee-or-tea-vowel.prompt | practiceDrills.ts:1933 | Choisis la question qui exprime l’alternative entre les deux boissons. | D+R | ✓ |
| coffee-or-tea-vowel.context | practiceDrills.ts:1932 | Au café, tu vérifies si au moins l’une des deux boissons, café ou thé, est disponible. Tu ne demandes pas les deux ensemble. | L+R | ✓ |
| coffee-or-tea-vowel.stimulus | practiceDrills.ts:1927 | Avez-vous du café ou du thé ? | L+R | ✓ |
| bread-or-cake-batchim.prompt | practiceDrills.ts:1946 | Choisis la phrase qui présente deux aliments possibles. | D+R | ✓ |
| bread-or-cake-batchim.context | practiceDrills.ts:1945 | On te demande ce que tu manges au goûter. Selon le jour, tu prends du pain ou du gâteau, pas systématiquement les deux. | L+R | ✓ |
| bread-or-cake-batchim.stimulus | practiceDrills.ts:1940 | Je mange du pain ou du gâteau. | L+R | ✓ |
| bus-or-subway-choice.prompt | practiceDrills.ts:1959 | Choisis la phrase qui laisse le choix entre deux moyens de transport. | D+R | ✓ |
| bus-or-subway-choice.context | practiceDrills.ts:1958 | Tu peux choisir le bus ou le métro selon la situation. Tu ne dis pas que tu prends obligatoirement les deux sur un même trajet. | L+R | ✓ |
| bus-or-subway-choice.stimulus | practiceDrills.ts:1953 | Je vais en bus ou en métro. | L+R | FR-385 |
| water-or-tea-choice.prompt | practiceDrills.ts:1972 | Choisis la phrase qui exprime les deux possibilités. | D+R | FR-386 |
| water-or-tea-choice.context | practiceDrills.ts:1971 | Selon ton envie, tu bois de l’eau ou du thé. Tu ne dis pas que tu bois les deux ensemble ni toujours la même boisson. | L+R | ✓ |
| water-or-tea-choice.stimulus | practiceDrills.ts:1966 | Je bois de l’eau ou du thé. | L+R | ✓ |
| two-complete-questions.prompt | practiceDrills.ts:1985 | Relie les deux questions pour proposer une alternative, et non une addition. | D+R | FR-387 |
| two-complete-questions.context | practiceDrills.ts:1984 | Tu demandes à quelqu’un s’il part maintenant ou s’il reste à la maison. Ce sont deux questions complètes, et tu veux qu’il choisisse l’une des deux possibilités. | L+R | FR-394 |
| two-complete-questions · 지금 | practiceDrills.ts:35 | maintenant | A | ✓ |
| two-complete-questions · 가요 | practiceDrills.ts:37 | on part / tu pars | A | ✓ |
| two-complete-questions · 집 | practiceDrills.ts:36 | maison / chez soi | A | ✓ |
| two-complete-questions · 있어요 | practiceDrills.ts:38 | on est / tu restes | A | ✓ |

**Retours affichés** · La réponse attendue après une erreur figure dans le tableau des exercices. Les deux lignes de réussite des leçons 1 à 14 sont présentées ensemble.

| Exercice | Réponse testée | Retour français complet | Repères | Avis |
| --- | --- | --- | --- | --- |
| coffee-or-tea-vowel | Juste · 커피나 차 있어요? | Oui. 커피나 차 있어요? demande si l’une de ces boissons est disponible. Après 커피, qui finit par une voyelle, l’alternative (이)나 devient 나 ; 하고 voudrait dire « et » et 만 « seulement ». | practiceDrills.ts:1930 | ✓ |
| coffee-or-tea-vowel | Erreur · 커피이나 차 있어요? | Tu as choisi « 커피이나 차 있어요? » : 커피 finit par une voyelle. 이나 s’attache à un nom avec consonne finale ; après 커피, il faut 나 : 커피나 차 있어요? | feedback.ts:1304 | ✓ |
| coffee-or-tea-vowel | Erreur · 커피하고 차 있어요? | Tu as choisi « 커피하고 차 있어요? » : Cette question demande si le café ET le thé sont disponibles : 하고 réunit les deux. Pour demander si l’un ou l’autre est disponible, dis 커피나 차 있어요? | feedback.ts:1305 | ✓ |
| coffee-or-tea-vowel | Erreur · 커피만 있어요? | Tu as choisi « 커피만 있어요? » : 만 signifie « seulement ». Cette question porte sur la disponibilité du café seul et écarte le thé. Pour proposer les deux possibilités, dis 커피나 차 있어요? | feedback.ts:1306 | FR-388 |
| bread-or-cake-batchim | Juste · 빵이나 케이크를 먹어요. | Oui. 빵이나 케이크를 먹어요. exprime le choix entre deux aliments. 빵 se termine par une consonne finale (ㅇ) : le connecteur prend la forme 이나 ; 하고 ajouterait les deux et 만 limiterait au pain. | practiceDrills.ts:1943 | FR-384 |
| bread-or-cake-batchim | Erreur · 빵나 케이크를 먹어요. | Tu as choisi « 빵나 케이크를 먹어요. » : 빵 se termine par le 받침 ㅇ : 나 tout seul ne convient pas ici. Avec une consonne finale, l’alternative devient 이나 : 빵이나 케이크를 먹어요. | feedback.ts:1309 | ✓ |
| bread-or-cake-batchim | Erreur · 빵하고 케이크를 먹어요. | Tu as choisi « 빵하고 케이크를 먹어요. » : Cette phrase signifie que tu manges du pain ET du gâteau : 하고 réunit les deux aliments. Pour dire que tu manges l’un ou l’autre, utilise 빵이나 케이크를 먹어요. | feedback.ts:1310 | ✓ |
| bread-or-cake-batchim | Erreur · 빵만 먹어요. | Tu as choisi « 빵만 먹어요. » : 만 restreint ton choix au pain : le gâteau n’est plus une possibilité. Pour exprimer « du pain ou du gâteau », dis 빵이나 케이크를 먹어요. | feedback.ts:1311 | ✓ |
| bus-or-subway-choice | Juste · 버스나 지하철로 가요. | Oui. 버스나 지하철로 가요. présente deux moyens possibles pour le trajet. 버스 finit par une voyelle, donc 나 indique « ou ». 만 limite à un seul moyen ; 하고 réunit les deux moyens. | practiceDrills.ts:1956 | FR-392 |
| bus-or-subway-choice | Erreur · 버스로만 가요. | Tu as choisi « 버스로만 가요. » : 만 signifie ici que tu y vas uniquement en bus. Mais le métro est aussi une possibilité dans la consigne : 버스나 지하철로 가요. | feedback.ts:1314 | ✓ |
| bus-or-subway-choice | Erreur · 지하철로만 가요. | Tu as choisi « 지하철로만 가요. » : Cette phrase exclut le bus et impose seulement le métro. Pour conserver les deux moyens de transport comme options, dis 버스나 지하철로 가요. | feedback.ts:1315 | FR-389 |
| bus-or-subway-choice | Erreur · 버스하고 지하철을 타요. | Tu as choisi « 버스하고 지하철을 타요. » : 하고 relie le bus ET le métro : cela suggère que tu utilises les deux. Tu veux garder un choix entre deux moyens, donc 버스나 지하철로 가요. | feedback.ts:1316 | ✓ |
| water-or-tea-choice | Juste · 물이나 차를 마셔요. | Oui. 물이나 차를 마셔요. présente une alternative entre deux boissons. 물 finit par le 받침 ㄹ, donc 이나 exprime « ou » ; 하고 signifierait « et » et 만 « seulement ». | practiceDrills.ts:1969 | FR-393 |
| water-or-tea-choice | Erreur · 물하고 차를 마셔요. | Tu as choisi « 물하고 차를 마셔요. » : 하고 signifie « et » : cette phrase dit que tu bois de l’eau et du thé. Le contexte demande une alternative, donc 물이나 차를 마셔요. | feedback.ts:1319 | ✓ |
| water-or-tea-choice | Erreur · 물만 마셔요. | Tu as choisi « 물만 마셔요. » : 물만 veut dire « seulement de l’eau » : le thé n’est plus une option. Pour garder le choix entre eau et thé, dis 물이나 차를 마셔요. | feedback.ts:1320 | ✓ |
| water-or-tea-choice | Erreur · 차만 마셔요. | Tu as choisi « 차만 마셔요. » : 차만 signifie « seulement du thé » et exclut l’eau. Ici, l’une ou l’autre boisson est possible : 물이나 차를 마셔요. | feedback.ts:1321 | ✓ |
| two-complete-questions | Juste · 아니면 | Oui. 아니면 propose ici une autre possibilité entre deux questions complètes : « Tu pars maintenant ? Ou tu restes chez toi ? ». (이)나 et 하고 se joignent à des noms ; 그리고 ajoute une information plutôt qu’une alternative. | practiceDrills.ts:1982 | ✓ |
| two-complete-questions | Erreur · 이나 | Tu as choisi « 이나 » : 이나 s’attache à un nom avec consonne finale, comme 빵이나 케이크. Ici, tu relies deux questions complètes ; entre elles, utilise 아니면. | feedback.ts:1324 | ✓ |
| two-complete-questions | Erreur · 하고 | Tu as choisi « 하고 » : 하고 relie des noms correctement pour signifier « et » ou « avec ». Il ne construit pas l’alternative « ou » entre ces deux questions complètes : ici, utilise 아니면. | feedback.ts:1325 | FR-390 |
| two-complete-questions | Erreur · 그리고 | Tu as choisi « 그리고 » : 그리고 veut dire « et / puis » et ajoute une deuxième question. Ici, tu demandes de choisir entre partir maintenant et rester à la maison : utilise 아니면. | feedback.ts:1326 | ✓ |

</details>

---

**Fin du rapport.** Les propositions restent soumises à validation. Aucun changement de contenu n’est inclus dans cette phase.
