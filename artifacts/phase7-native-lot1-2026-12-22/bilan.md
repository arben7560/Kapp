# Phase 7 — validation native japonaise, lot 1

Source : 20261222アプリの日本語修整案 (2).xlsx, Sheet1, lignes 3 à 39. Retour du 22 décembre 2026.

37 points appliqués ; aucun point déjà corrigé dans les sources examinées ; aucune clarification nécessaire après vérification des contextes. Les alternatives conditionnelles des lignes 13 et 22 sont résolues par le code.

Les sept captures intégrées ont été extraites et examinées : C3 (accueil, image1), C4 (progression, image2), C10 (série, image3), C17 (café, image4), C27 (métro, image5), C33 (restaurant, image6), C37 (aéroport, image7). Les cellules C portent #VALUE! dans leur valeur XML, mais leurs images sont intactes via les relations richData. Les annotations phonétiques Excel ne font pas partie des formulations.

| Module / référence Excel | Japonais initial du document | Recommandation native | Japonais implémenté | Traduction française du résultat | Choix / adaptation | Source | Validation |
|---|---|---|---|---|---|---|---|
| Accueil · Sheet1!D3:F3 | 実践会話 | ・会話練習<br>・実践的な会話練習 | 会話練習 | Pratique de la conversation | Option concise retenue ; titre et résumé de progression harmonisés. | locales/ja/navigation.json | Appliquée — test de rendu automatisé |
| Progression · Sheet1!D4:F4 | 実践会話 | ・会話練習<br>・実践的な会話 | 会話練習 | Pratique de la conversation | Option concise retenue ; même terminologie que l’accueil. | locales/ja/navigation.json | Appliquée — test de rendu automatisé |
| Progression · Sheet1!D5:F5 | ガイド付き実践会話 | ガイド付き会話練習 | ガイド付き会話練習 | Pratique guidée de la conversation | Recommandation appliquée. | locales/ja/navigation.json | Appliquée — test de rendu automatisé |
| Progression · Sheet1!D6:F6 | 実践会話の内訳 | ・学習進捗<br>・場面別の学習進捗 | 場面別の学習進捗 | Progression de l’apprentissage par situation | Option précise pour les quatre situations affichées. | locales/ja/navigation.json | Appliquée — test de rendu automatisé |
| Progression · Sheet1!D7:F7 | 完了した学習 | 学習完了数 | 学習完了数 | Nombre d’activités terminées | Recommandation appliquée. | locales/ja/navigation.json | Appliquée — test de rendu automatisé |
| Progression · Sheet1!D8:F8 | 進捗を記録する学習 | 項目別の学習進捗 | 項目別の学習進捗 | Progression par catégorie | Recommandation appliquée. | locales/ja/navigation.json | Appliquée — test de rendu automatisé |
| Progression · Sheet1!D9:F9 | 連続学習 | ・連続学習日数<br>・学習継続記録 | 連続学習日数 | Nombre de jours d’apprentissage consécutifs | Option correspondant au lien vers le compteur. | locales/ja/navigation.json | Appliquée — test de rendu automatisé |
| Série · Sheet1!D10:F10 | 毎日の学習習慣 | 学習の継続状況 | 学習の継続状況 | État de la régularité de l’apprentissage | Recommandation appliquée. | locales/ja/streak.json | Appliquée — test de rendu automatisé |
| Série · Sheet1!D11:F11 | 2日連続 | 2日間連続学習中 | 2日間連続学習中 | Deux jours consécutifs d’apprentissage en cours | Nombre dynamique conservé, suffixe traduit. À zéro : 0日間, sans annoncer un apprentissage en cours. | lib/i18n/streakText.ts + app/streak.tsx | Appliquée — test de rendu automatisé |
| Série · Sheet1!D12:F12 | 今日の学習を記録しました | 今日の学習も完了しました | 今日の学習も完了しました。 | L’apprentissage du jour est également terminé. | Affiché uniquement si isTodayCompleted est vrai après une activité admissible terminée. | locales/ja/streak.json | Appliquée — test de rendu automatisé |
| Série · Sheet1!D13:F13 | ［達成］<br>今日 | ［達成］<br>今日の目標 | 完了／今日の学習 | Terminé / apprentissage du jour | Alternative explicitement proposée en F13 : le système valide une activité, sans objectif quotidien réglable. Avant validation : 未完了／今日の学習. | locales/ja/streak.json | Appliquée — test de rendu automatisé |
| Série · Sheet1!D14:F14 | 連続記録の保護（見出し） | 連続学習記録の保護 | 連続学習記録の保護 | Protection de la série d’apprentissage | Libellé de titre distinct du compteur ; français affiché inchangé. | lib/i18n/streakText.ts + app/streak.tsx | Appliquée — test de rendu automatisé |
| Série · Sheet1!D15:F15 | 連続記録の保護（残数表示） | 保護アイテム残数 | 保護アイテム残数 | Nombre de protections restantes | Le nombre reste streak.freezesAvailable, y compris zéro. | locales/ja/streak.json | Appliquée — test de rendu automatisé |
| Série · Sheet1!D16:F16 | 休んだ日も記録を守る | 1日休んでも記録をキープ | 1日休んでも記録をキープ | Conserver la série même après un jour de pause | Recommandation appliquée. | locales/ja/streak.json | Appliquée — test de rendu automatisé |
| Café · Sheet1!D17:F17 | ガイド付きシーン | ガイド付き会話練習 | ガイド付き会話練習 | Pratique guidée de la conversation | Source commune aux quatre collections de missions. | data/localized/immersionRegistryCafe.ts | Appliquée — test de rendu automatisé |
| Café · Sheet1!D18:F18 | カフェでの注文を実践的に学びましょう | カフェでの注文の仕方を練習しましょう。 | カフェでの注文の仕方を練習しましょう。 | Entraînons-nous à commander au café. | Recommandation appliquée. | data/localized/immersionRegistryCafe.ts | Appliquée — test de rendu automatisé |
| Café · Sheet1!D19:F19 | イマージョン | 会話練習 | 会話練習 | Pratique de la conversation | Source réelle du texte de l’onglet : onboarding, pas immersion. | locales/ja/onboarding.json | Appliquée — test de rendu automatisé |
| Café · Sheet1!D20:F20 | 習得状況 | 学習進捗 | 学習進捗 | Progression de l’apprentissage | Compteur de missions terminées ; ne décrit pas une compétence générale acquise. | data/localized/immersionRegistryCafe.ts | Appliquée — test de rendu automatisé |
| Café · Sheet1!D21:F21 | 3つの場面を練習 | ・3つの場面で練習<br>・3つの場面で会話を練習　（？） | 3つの場面で会話を練習 | Pratiquer la conversation dans trois situations | Option explicite retenue ; nombre dynamique et règle commune conservés. | lib/i18n/immersionText.ts | Appliquée — test de rendu automatisé |
| Café · Sheet1!D22:F22 | 無制限アクセス | 何度でも練習可能　（？）<br>※無料で利用できるという意味なら［無料で利用可能］ | プレミアムで利用可能 | Accessible avec Premium | EntitlementBadge choisit ce texte si hasPremiumAccess est vrai, même sur une mission gratuite. Aucune notion de quota ou répétition. Les badges gratuit et Premium verrouillé sont inchangés. | locales/ja/common.json | Appliquée — test de rendu automatisé |
| Café · Sheet1!D23:F23 | 習得済み | クリア済み<br>※"ミッション"なら、［クリア済み］が適切 | クリア済み | Mission réussie | Source de MissionMasteryCardFrame, affichée uniquement après réussite. Compteurs et annonce de nouvelle réussite harmonisés ; 習得済み conservé ailleurs pour les compétences. | data/localized/immersionRegistryCafe.ts | Appliquée — test de rendu automatisé |
| Café · Sheet1!D24:F24 | 店内での簡単な注文を練習します。 | カフェでの簡単な注文を練習しましょう。 | カフェでの簡単な注文を練習しましょう。 | Entraînons-nous à passer une commande simple au café. | Recommandation appliquée. | data/localized/immersionRegistryCafe.ts | Appliquée — test de rendu automatisé |
| Café · Sheet1!D25:F25 | 飲み物にデザートを追加しましょう。 | ・飲み物とデザートを注文しましょう。<br>・飲み物とデザートを追加注文しましょう。 | 飲み物とデザートを注文しましょう。 | Commandons une boisson et un dessert. | Première option : la mission fait commander les deux ensemble, sans commande préalable à compléter. | data/localized/immersionRegistryCafe.ts | Appliquée — test de rendu automatisé |
| Café · Sheet1!D26:F26 | 声に出して注文しよう。 | 自分の言葉で注文してみよう。<br>※【レストラン】と同じ仕様。 | 自分の言葉で注文してみましょう。 | Essayons de commander avec nos propres mots. | Consigne : registre poli 〜しましょう demandé par le brief. | data/localized/immersionRegistryCafe.ts | Appliquée — test de rendu automatisé |
| Métro · Sheet1!D27:F27 | 一つのスキルを集中して練習できる短いシーンです。 | 一つのスキルに集中して練習できる短い会話です。 | 一つのスキルに集中して練習できる短い会話です。 | De courtes conversations pour se concentrer sur une compétence. | Recommandation appliquée. | data/localized/immersionRegistryMetro.ts | Appliquée — test de rendu automatisé |
| Métro · Sheet1!D28:F28 | 正しい出gじゅちを見つけよう。 | 目的地に近い出口を尋ねよう。 | 目的地に近い出口を尋ねましょう。 | Demandons la sortie proche de la destination. | Coquille D28 : le code et la capture montrent 正しい出口を見つけよう。 Registre poli pour la consigne. | data/localized/immersionRegistryMetro.ts | Appliquée — test de rendu automatisé |
| Métro · Sheet1!D29:F29 | 乗り換えを確認する | 乗り換えについて尋ねる | 乗り換えについて尋ねる | Se renseigner sur une correspondance | Consigne associée Demande où changer. harmonisée au registre poli. | data/localized/immersionRegistryMetro.ts | Appliquée — test de rendu automatisé |
| Métro · Sheet1!D30:F30 | 所要時間と駅数を確認します。 | 目的地までの所要時間と、あと何駅かを尋ねよう。 | 目的地までの所要時間と、あと何駅かを尋ねましょう。 | Demandons le temps de trajet et le nombre de stations restantes. | Consigne : registre poli. | data/localized/immersionRegistryMetro.ts | Appliquée — test de rendu automatisé |
| Métro · Sheet1!D31:F31 | 江南方面 | 江南への生き方を尋ねる | 江南への行き方を尋ねる | Demander comment aller à Gangnam | Coquille 生き方 corrigée en 行き方 conformément au brief. | data/localized/immersionRegistryMetro.ts | Appliquée — test de rendu automatisé |
| Métro · Sheet1!D32:F32 | 自分の言葉で道順を尋ねてみよう | 自分の言葉で目的地への行き方を尋ねてみよう。 | 自分の言葉で目的地への行き方を尋ねてみましょう。 | Essayons de demander comment rejoindre la destination avec nos propres mots. | Consigne : registre poli. | data/localized/immersionRegistryMetro.ts | Appliquée — test de rendu automatisé |
| Restaurant · Sheet1!D33:F33 | 焼き方を相談する | 肉を焼いてもらう | 肉を焼いてもらう | Faire griller la viande par le personnel | La mission demande au personnel de griller la viande ; sous-titre associé au registre poli. | data/localized/immersionRegistryRestaurant.ts | Appliquée — test de rendu automatisé |
| Restaurant · Sheet1!D34:F34 | 会計してレシートをもらう | お会計をしてレシートをもらう | お会計をしてレシートをもらう | Régler l’addition et recevoir le ticket | Sous-titre associé au registre poli. | data/localized/immersionRegistryRestaurant.ts | Appliquée — test de rendu automatisé |
| Restaurant · Sheet1!D35:F35 | 一つのスキルを集中して練習できる短いシーンです。 | 一つのスキルに集中して練習できる短い会話です。 | 一つのスキルに集中して練習できる短い会話です。 | De courtes conversations pour se concentrer sur une compétence. | Recommandation appliquée. | data/localized/immersionRegistryRestaurant.ts | Appliquée — test de rendu automatisé |
| Restaurant · Sheet1!D36:F36 | 自分の言葉で注文してみよう | 自分の言葉で尋ねてみよう。 | 自分の言葉で尋ねてみましょう。 | Essayons de poser des questions avec nos propres mots. | Recommandation conservée ; registre poli de consigne. La mission conserve ses commandes et réponses au serveur. | data/localized/immersionRegistryRestaurant.ts | Appliquée — test de rendu automatisé |
| Aéroport · Sheet1!D37:F37 | 行き方を一段階ずつ声に出して尋ねましょう。 | 声に出して、目的地への行き方を尋ねる練習をしましょう。 | 声に出して、目的地への行き方を尋ねる練習をしましょう。 | Entraînons-nous à demander à voix haute comment rejoindre la destination. | Recommandation appliquée. | data/localized/immersionRegistryAeroport.ts | Appliquée — test de rendu automatisé |
| Aéroport · Sheet1!D38:F38 | 乗るホームを確認しましょう。 | どのホームから乗ればよいか確認しましょう。 | どのホームから乗ればよいか確認しましょう。 | Vérifions depuis quel quai prendre le train. | Recommandation appliquée. | data/localized/immersionRegistryAeroport.ts | Appliquée — test de rendu automatisé |
| Aéroport · Sheet1!D39:F39 | 助けを求める | ・道を尋ねる<br>・行き方を尋ねる | 行き方を尋ねる | Demander son chemin | Option décrivant la situation de voyageur perdu à l’aéroport. | data/localized/immersionRegistryAeroport.ts | Appliquée — test de rendu automatisé |

## Chemins réels de rendu

- Accueil et progression : HomeLocalizationProvider → resolveHomeText → navigation.copy ; titres de catégories issus de hubProgress.
- Série : StreakLocalizationProvider / useStreakCopy → streak.copy ; compteur numérique conservé séparément ; helpers de présentation pour le suffixe zéro et le titre de protection.
- Missions : ContentLocalizationProvider → resolveImmersionText → registres de traduction. Les modules métro, restaurant et aéroport reprennent les textes communs du café par le mécanisme de repli existant.
- Onglet : GuidedMissionsHeader utilise onboarding.flow.immersionTab, indépendamment du registre immersion. Terminologie directement liée harmonisée aussi sur la sélection des situations et le hub speak.
- Badge d’accès : MissionCollectionCard → EntitlementBadge → common.accessBadge, selon hasPremiumAccess et requiresPremium. Aucun droit modifié.
- Réussite : MissionMasteryCardFrame et GuidedMissionsHeader utilisent les résultats de mission existants. Seuls leurs libellés japonais changent. Les usages de 習得済み pour le Hangul et les compétences ne sont pas remplacés.

## Périmètre et limites

Aucun changement des règles métier, navigation, styles, temporisations, données coréennes, fichiers audio ou verrou de distribution japonaise. Les libellés français affichés restent identiques. Les modifications préexistantes de l’audit Hangul et de son audio sont exclues de ce lot et du commit.

Les captures du classeur servent de contexte avant correction ; aucun nouveau test visuel sur smartphone physique n’est réalisé pendant cette intervention. Une relecture native des écrans après git pull reste utile, en particulier pour les libellés allongés. Aucun APK généré.

## Contrôles techniques

- 37 lignes couvertes individuellement par `scripts/test-native-ja-lot1.mjs` ; 41 tests de lot réussis, avec cas dynamiques zéro/un/plusieurs, avant/après activité et compteurs de missions/protections.
- Suite ciblée finale : **163 tests réussis, 0 échec**, incluant accueil, série, quatre immersions, texte vocal, classificateurs (badge commun), Premium, calcul de série et i18n/typographie.
- `npx tsc --noEmit` : réussi, sortie vide.
- `npm run validate:i18n` : réussi ; 15 namespaces FR/JA vérifiés, 6 explicitement différés ; distribution japonaise complète toujours bloquée.
- JSON : 30 catalogues FR/JA analysés avec succès. Les 15 catalogues français sont identiques à HEAD. Comparaison des cinq registres modifiés : clés françaises, code des constructeurs, segments coréens et paramètres d’interpolation préservés. Détails : `preservation.json`.
- `git diff --check` : réussi, y compris les différences préexistantes du répertoire de travail.
- Contrôle élargi `scripts/test-i18n-first-run.mjs` : **41 réussites, 1 échec préexistant**, à la ligne 529 (`onboarding launches guided missions directly and offers expressions inside each scene`). L’expression régulière attend un appel direct de navigation qui ne correspond déjà plus au code de HEAD. Le test, `app/onboarding.tsx` et `GuidedMissionsHeader.tsx` sont identiques à HEAD après normalisation des fins de ligne ; l’assertion échoue aussi sur la source HEAD. Aucun changement de navigation entrepris pour ce lot.
- Aucune nouvelle régression identifiée. L’échec préexistant est documenté et n’est pas assimilé à un contrôle réussi.

Commande de la suite ciblée finale :

```powershell
node --test --test-isolation=none --experimental-strip-types scripts/test-home-localization.mjs scripts/test-streak-localization.mjs scripts/test-cafe-localization.mjs scripts/test-metro-localization.mjs scripts/test-restaurant-localization.mjs scripts/test-aeroport-localization.mjs scripts/test-classifiers-localization.mjs scripts/test-premium-localization.mjs scripts/test-immersion-speech-display.mjs scripts/test-daily-streak.mjs scripts/test-premium.mjs scripts/test-i18n.mjs scripts/test-i18n-typography.mjs scripts/test-native-ja-lot1.mjs
```
