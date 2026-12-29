import type { LocalizedModule } from "./types.ts";
import { GRAMMAR_STAGE_BY_ID } from "../grammar/stages.ts";
import { GRAMMAR_LESSON_GUIDES } from "../grammar/lessonGuides.ts";
import { GRAMMAR_CONCEPTS } from "../grammar/concepts.ts";
import { GRAMMAR_PRACTICE_DRILLS } from "../grammar/practiceDrills.ts";
import { JAPANESE_GRAMMAR_GUIDES } from "./grammarGuidesJapanese.ts";
import { JAPANESE_GRAMMAR_DRILLS } from "./grammarDrillsJapanese.ts";
import { A1_REVIEW_SLOTS_JAPANESE, A1_REVIEW_COMPOSED_JAPANESE, A1_REVIEW_HONORIFIC_JAPANESE } from "./grammarReviewJapanese.ts";

/**
 * Grammar localization blocks 1–9: stages 1–41. A source-string display
 * catalogue, following Vocabulary/Counting/Classifiers. No questions,
 * Korean, answers, scores, navigation IDs or stored progress are translated.
 */
const STAGE_CONCEPTS = {
  "sentence-structure": "sentence-order",
  "identify-with-copula": "copula-ieyo-yeyo",
  "polite-register": "polite-style-yo",
  "introduce-topic": "topic-eun-neun",
  "demonstratives": "demonstratives-i-geu-jeo",
  "nominal-questions": "question-mwo-nugu-myeot",
  "existence": "subject-i-ga",
  "locate-thing": "location-e",
  "present-actions": "present-a-eoyo",
  "object-actions": "object-eul-reul",
  "action-location": "action-location-eseo",
  "destination-and-time": "destination-time-e",
  "possession": "possession-ui-je-nae",
  "information-questions": "interrogatives-basic",
  "simple-negation": "negation-an",
  "request-item": "request-n-juseyo",
  "request-quantity": "native-numbers",
  "sino-number-contexts": "sino-korean-numbers",
  "coordinate-items": "noun-link-hago-irang",
  "choose-alternative": "alternative-ina-animyeon",
  "request-action": "request-v-a-eo-juseyo",
  "polite-instructions": "polite-instruction-euseyo",
  "direction-and-means": "direction-means-ro-euro",
  "express-desire": "desire-go-sipeoyo",
  "express-ability": "ability-eul-su-isseoyo",
  "ask-permission": "permission-a-eodo-dwaeyo",
  "express-inability": "inability-mot",
  "add-item": "additive-do",
  "limit-request": "restrictive-man",
  "range-and-limit": "range-buteo-kkaji",
  "past-event": "past-ass-eosseoyo",
  "future-plan": "future-eul-geoyeyo",
  "decision-and-promise": "intention-eulgeyo",
  "link-actions": "sequence-go",
  "give-reason": "reason-a-eoseo",
  "mark-contrast": "contrast-jiman",
  "simple-condition": "condition-eumyeon",
  "necessity-and-obligation": "obligation-a-eoya-haeyo",
  "simple-comparison": "comparison-boda-deo-jeil",
  "make-suggestion": "suggestion-eulkkayo",
} as const;

const STAGE_COPY = {
  "sentence-structure": {
    title: "文の語順",
    goal: "韓国語の文がどんな順番でできているかを知る",
    examples: ["私はコーヒーを飲みます。"],
  },
  "identify-with-copula": {
    title: "「〜です」と言う",
    goal: "人や物が何なのかを丁寧に伝える",
    examples: ["学生です。", "マークです。"],
  },
  "polite-register": {
    title: "丁寧に話す",
    goal: "普段の会話に合った丁寧な表現を使う",
    examples: ["学生です。", "学生です。"],
  },
  "introduce-topic": {
    title: "話題を示す",
    goal: "自己紹介をし、何について話すかを示す",
    examples: ["私はフランス人です。"],
  },
  "demonstratives": {
    title: "これ・それ・あれ",
    goal: "近くの物や遠くの物を指して説明する",
    examples: ["これは何ですか。"],
  },
  "nominal-questions": {
    title: "誰・何・いくつを尋ねる",
    goal: "人・物・数について丁寧に質問する",
    examples: ["誰ですか？", "何人ですか？"],
  },
  "existence": {
    title: "ある・ないを伝える",
    goal: "人や物、時間の有無を伝える",
    examples: ["時間がありません。"],
  },
  "locate-thing": {
    title: "人や物の場所を伝える",
    goal: "人や物がどこにいる・あるかを説明する",
    examples: ["トイレは２階にあります。"],
  },
  "present-actions": {
    title: "現在形で話す",
    goal: "今の動作や普段の習慣を丁寧に伝える",
    examples: ["毎日勉強します。"],
  },
  "object-actions": {
    title: "「〜を」を使って話す",
    goal: "何をするかを目的格助詞で伝える",
    examples: ["コーヒーを飲みます。"],
  },
  "action-location": {
    title: "動作の場所を表す",
    goal: "どこで何をするかを伝える",
    examples: ["カフェで勉強します。"],
  },
  "destination-and-time": {
    title: "行き先と時刻を伝える",
    goal: "目的地や具体的な時刻・曜日を伝える",
    examples: ["３時にソウル駅へ行きます。"],
  },
  "possession": {
    title: "持ち主を表す",
    goal: "自分や友達の持ち物について話す",
    examples: ["私の名前はマークです。"],
  },
  "information-questions": {
    title: "質問して情報を聞く",
    goal: "場所・時間・理由・方法・値段を尋ねる",
    examples: ["トイレはどこですか？"],
  },
  "simple-negation": {
    title: "否定の言い方",
    goal: "動作・状態・名詞の否定を使い分ける",
    examples: ["辛くありません。", "学生ではありません。"],
  },
  "request-item": {
    title: "品物を注文する",
    goal: "欲しい飲み物や品物を丁寧に頼む",
    examples: ["お水をください。"],
  },
  "request-quantity": {
    title: "数を指定して注文する",
    goal: "品物の数を助数詞と一緒に伝える",
    examples: ["アメリカーノを１杯ください。"],
  },
  "sino-number-contexts": {
    title: "日常生活の漢数詞",
    goal: "値段・時間・日付・番号を正しく読む",
    examples: ["これは１万ウォンです。"],
  },
  "coordinate-items": {
    title: "品物を「と」でつなぐ",
    goal: "複数の品物を一緒に注文する",
    examples: ["コーヒーとケーキをください。"],
  },
  "choose-alternative": {
    title: "「または」を使って選ぶ",
    goal: "２つの選択肢を示す",
    examples: ["コーヒーかお茶はありますか？"],
  },
  "request-action": {
    "title": "動作をお願いする",
    "goal": "相手にしてほしい動作を丁寧に頼む",
    "examples": [
      "もう一度言ってください。"
    ]
  },
  "polite-instructions": {
    "title": "丁寧な指示・案内",
    "goal": "-(으)세요 を使って案内や指示をする",
    "examples": [
      "ここで降りてください。"
    ]
  },
  "direction-and-means": {
    "title": "方向と手段を表す",
    "goal": "進む方向や交通・支払いの手段を伝える",
    "examples": [
      "カードにします。"
    ]
  },
  "express-desire": {
    "title": "「〜したい」を伝える",
    "goal": "自分の希望や、やってみたいことを表す",
    "examples": [
      "T-moneyカードを買いたいです。"
    ]
  },
  "express-ability": {
    "title": "できる・可能を表す",
    "goal": "自分の能力と、その場での実行可能性を伝える",
    "examples": [
      "ここでカードをチャージできますか？"
    ]
  },
  "ask-permission": {
    "title": "「〜してもいいですか」",
    "goal": "相手に行動の許可を求める",
    "examples": [
      "写真を撮ってもいいですか？"
    ]
  },
  "express-inability": {
    "title": "「〜できない」を伝える",
    "goal": "しないことと、事情があってできないことを区別する",
    "examples": [
      "具合が悪くて、今日は行けません。"
    ]
  },
  "add-item": {
    "title": "「〜も」を使って追加する",
    "goal": "すでにある物や人に、別の要素を加える",
    "examples": [
      "水もください。"
    ]
  },
  "limit-request": {
    "title": "「〜だけ」を表す",
    "goal": "ある物や数量がそれだけだと伝える",
    "examples": [
      "水だけあります。"
    ]
  },
  "range-and-limit": {
    "title": "「〜から〜まで」を表す",
    "goal": "時間の範囲や移動の到達点を示す",
    "examples": [
      "営業時間は9時から5時までです。"
    ]
  },
  "past-event": {
    "title": "過去形で話す",
    "goal": "終わった出来事をヘヨ体の過去形で伝える",
    "examples": [
      "予約しました。"
    ]
  },
  "future-plan": {
    "title": "これからの予定を話す",
    "goal": "自分の計画や未来の予想を伝える",
    "examples": [
      "明日、ソウルへ行く予定です。"
    ]
  },
  "decision-and-promise": {
    "title": "決意・約束を伝える",
    "goal": "会話の中で決めたことや約束を相手に伝える",
    "examples": [
      "カードで払いますね。"
    ]
  },
  "link-actions": {
    "title": "二つの動作をつなぐ",
    "goal": "「〜して、〜する」と二つの動作をつなげる",
    "examples": [
      "ここで食べてから行きます。"
    ]
  },
  "give-reason": {
    "title": "理由を説明する",
    "goal": "ある出来事の理由と結果をつなげて伝える",
    "examples": [
      "遅れてすみません。"
    ]
  },
  "mark-contrast": {
    "title": "「〜だけど」を使って対比する",
    "goal": "二つの事実を「〜だけど／〜ですが」で対比する",
    "examples": [
      "この料理は辛いですが、おいしいです。"
    ]
  },
  "simple-condition": {
    "title": "条件を表す「〜なら」",
    "goal": "「もし〜なら」と、条件と結果をつなげる",
    "examples": [
      "時間があれば行きます。"
    ]
  },
  "necessity-and-obligation": {
    "title": "必要なこと・物を伝える",
    "goal": "「しなければならない」と「〜が必要」を使い分ける",
    "examples": [
      "切符を買わなければなりません。"
    ]
  },
  "simple-comparison": {
    "title": "「〜より」「いちばん」で比較する",
    "goal": "二つの物を比べたり、いちばん好きな物を選んだりする",
    "examples": [
      "地下鉄はバスより速いです。"
    ]
  },
  "make-suggestion": {
    "title": "「〜しましょうか」と提案する",
    "goal": "相手を誘ったり、自分から何かを申し出たりする",
    "examples": [
      "一緒に行きましょうか？"
    ]
  },"a1-validation": {
  "title": "A1総復習",
  "goal": "40ステップで学んだ基本文法を、短い会話や文の中で使い分ける",
  "examples": [
    "客：こんにちは。予約しています。\n店員：かしこまりました。お名前をお伺いしてもよろしいでしょうか。\n客：マークです。窓際の席に座ってもいいですか。\n店員：はい、こちらへどうぞ。",
    "乗客：ソウル駅まではどう行けばいいですか。\n係員：地下鉄をご利用ください。2駅行けば大丈夫です。"
  ],
  "notes": [
    "注目ポイント\n예약했어요（過去）、앉아도 돼요?（許可）、이쪽으로（方向）、오세요（丁寧な指示）。성함 は「お名前」を表す敬語の語彙です。",
    "注目ポイント\n까지（到達点）、로（手段）、-(으)세요（丁寧な指示）、만（限定）、-(으)면 돼요（〜すれば十分）を確認しましょう。"
  ]
}
} as const;

// Both apostrophe variants occur in the A1 results copy.
const LEGACY_A1_NOTICE_JA = "以前のA1復習結果です。もう一度受けると25問と分野別の結果を確認できます。";

/** Shared UI wording and display-only labels for the first localized block.
 * The same catalogue can be extended to later stages without changing routing. */
const SHARED_COPY: Record<string, string> = {
  "Grammaire": "文法",
  "PARCOURS · GRAMMAIRE": "文法コース",
  "GRAMMAIRE · MINI-LEÇON": "文法・ミニレッスン",
  "Construis des phrases naturelles, étape par étape.": "一歩ずつ、自然な韓国語の文を作ろう。",
  "À CONTINUER": "学習の続き",
  "PROCHAINE ÉTAPE": "次のステップ",
  "PRÉREQUIS": "前提条件",
  "ACCÈS ACTIF": "学習できます",
  "PREMIUM": "プレミアム",
  "GRATUIT": "無料",
  "À DÉBLOQUER": "ロック中",
  "À VENIR": "未解放",
  "MAÎTRISÉE": "習得済み",
  "TERMINÉE": "完了",
  "EN COURS": "学習中",
  "DISPONIBLE": "学習可能",
  "DÉBLOQUER PREMIUM": "プレミアムを解放",
  "PRÉREQUIS À TERMINER": "前提ステップを完了",
  "REPRENDRE LA LEÇON": "学習を再開",
  "COMMENCER LA LEÇON": "レッスンを始める",
  "POUR BIEN COMMENCER": "まずはここから",
  "Commencer par une phrase simple": "簡単な文から始める",
  "Avant d’étudier la grammaire, découvre d’abord la structure de la phrase coréenne.": "文法に入る前に、まず韓国語の文のしくみを見てみましょう。",
  "Fondations": "基礎",
  "Construire une phrase": "文を組み立てる",
  "Agir au quotidien": "日常の行動を話す",
  "Exprimer ses besoins": "希望や要望を伝える",
  "Parler du temps et relier ses idées": "時間と文のつなぎ方",
  "Révision générale A1": "A1総復習",
  "Inclus avec K-App Premium": "K-App Premiumで利用できます",
  "Retour à l’accueil": "ホームに戻る",
  "Retour à l’écran précédent": "前の画面に戻る",
  "Retour au parcours Grammaire": "文法コースに戻る",
  "Cette leçon n’existe pas.": "このレッスンは見つかりません。",
  "RETOUR AU PARCOURS": "コースに戻る",
  "NIVEAU A0": "A0レベル",
  "NIVEAU A1": "A1レベル",
  "ÉTAPE": "ステップ",
  "À QUOI ÇA SERT": "何のために使う？",
  "LA RÈGLE POUR LES EXERCICES": "練習で使うルール",
  "UN EXEMPLE": "例を見てみよう",
  "Masquer les explications détaillées": "詳しい説明を閉じる",
  "Afficher les explications détaillées": "詳しい説明を開く",
  "Voir les explications détaillées": "詳しく見る",
  "Formule, décomposition, erreurs fréquentes et astuce mémoire": "文の形、分解、よくある間違い、覚え方",
  "L’IDÉE ESSENTIELLE": "大事なポイント",
  "REGISTRE": "話し方",
  "PRIX À LIRE": "値段を読もう",
  "SUITE À COMPLÉTER": "続きを入れよう",
  "LIGNE À IDENTIFIER": "路線を選ぼう",
  "MOIS À IDENTIFIER": "月を選ぼう",
  "CHIFFRES À LIRE": "数字を読もう",
  "QUESTION À EXPRIMER": "質問を韓国語にしよう",
  "PHRASE CORÉENNE": "韓国語の文",
  "PHRASE À TRADUIRE": "韓国語にしてみよう",
  "EXERCICE": "問題",
  "Revoir l’explication sans quitter les exercices": "練習を続けながら解説を見直す",
  "Repères A2 Premium verrouillés. Ouvre l’offre Premium": "A2の応用ポイントはプレミアム限定です。プレミアムのご案内を開きます",
  "Ouvre l’offre Premium": "プレミアムのご案内を開きます",
  "A2 · PREMIUM": "A2・プレミアム",
  "Ferme l’explication et ouvre les exercices de cette leçon": "解説を閉じて、このレッスンの練習問題に進みます",
  "Poli courant": "ヘヨ体",
  "Formel": "ハムニダ体",
  "RÈGLE PRINCIPALE": "基本ルール",
  "À RETENIR": "覚えておこう",
  "MÉTHODE DE RÉVISION": "復習の進め方",
  "LA FORMULE": "基本の形",
  "STRUCTURE": "文のしくみ",
  "ÉTAPE PAR ÉTAPE": "順番に確認",
  "Une construction en trois mouvements": "３つの手順で組み立てよう",
  "Suis ces trois étapes": "３つの手順で組み立てよう",
  "EXEMPLES DÉCOMPOSÉS": "文を分けて見よう",
  "Lis la phrase comme une architecture": "一つひとつの役割を確かめよう",
  "Repère le rôle de chaque groupe de mots": "一つひとつの役割を確かめよう",
  "ERREURS FRÉQUENTES": "よくある間違い",
  "Compare le réflexe et la forme juste": "間違いやすい形と正しい形を比べよう",
  "Compare chaque erreur avec sa correction": "間違いやすい形と正しい形を比べよう",
  "À ÉVITER": "ここに注意",
  "FORME JUSTE": "正しい形",
  "ASTUCE MÉMOIRE": "覚え方のコツ",
  "OBJECTIF DE LA LEÇON": "このレッスンの目標",
  "Fermer l’explication": "説明を閉じる",
  "Accéder aux exercices": "練習に進む",
  "LA RÈGLE": "ルール",
  "REPÈRES DE RÉVISION": "復習のポイント",
  "À comprendre et à utiliser": "理解して使えるように",
  "À reconnaître": "見て分かるように",
  "À RECONNAÎTRE": "見て分かるように",
  "EXEMPLES": "例文",
  "Repères avancés à reconnaître": "一歩進んだ表現",
  "Débloque les nuances A2 réceptives et leurs exemples.": "A2レベルのニュアンスと例文はプレミアムで学べます。",
  "AVANT DE COMMENCER": "始める前に",
  "Comprends la logique, puis entraîne-toi": "しくみを理解してから練習しよう",
  "Relis les repères de cette leçon": "このレッスンのポイントを確認しよう",
  "L’explication s’ouvre dans une mini-leçon dédiée. Tu pourras la consulter à nouveau pendant les exercices sans perdre ta progression.": "解説はミニレッスンで確認できます。練習の途中で見直しても、続きから再開できます。",
  "Tu peux revoir l’explication à tout moment pendant les exercices sans perdre ta progression.": "解説はミニレッスンで確認できます。練習の途中で見直しても、続きから再開できます。",
  "COMMENCER LES EXERCICES": "練習を始める",
  "Revoir l’explication": "解説を見直す",
  "Revoir l’explication avant de commencer": "始める前に解説を見直す",
  "OUVRIR L’EXPLICATION": "解説を開く",
  "CONTEXTE": "場面",
  "PHRASE À FORMER": "文を作ろう",
  "PHRASE À COMPLÉTER": "文を完成させよう",
  "PHRASE À EXPRIMER": "言ってみよう",
  "RÉPLIQUE À COMPLÉTER": "返答を完成させよう",
  "FORME À TRANSFORMER": "形を変えよう",
  "INDICE": "ヒント",
  "QUESTION À COMPLÉTER": "質問を完成させよう",
  "Remets les éléments dans l’ordre pour former la phrase coréenne indiquée.": "単語を正しい順番に並べて、韓国語の文を作りましょう。",
  "Choisis la forme qui exprime exactement le sens demandé.": "場面に合う表現を選びましょう。",
  "Complète la phrase avec la forme grammaticalement correcte.": "文法に合う形を選んで、文を完成させましょう。",
  "Transforme la forme du dictionnaire selon la consigne.": "辞書形を、指示された形に変えましょう。",
  "Touche les éléments dans le bon ordre.": "正しい順番にタップしましょう。",
  "VALIDER LA PHRASE": "この文で答える",
  "BONNE RÉPONSE": "正解！",
  "TON CHOIX EXPLIQUÉ": "選んだ答えを確認",
  "POUR CET EXERCICE": "この問題の正解",
  "RÉPONSE ATTENDUE": "正解",
  "CONTINUER": "次へ",
  "VOIR MON BILAN": "結果を見る",
  "ÉTAPE TERMINÉE": "ステップ完了",
  "ÉTAPE À REPRENDRE": "もう一度チャレンジ",
  // Résumé du bilan A1 : seuls les textes affichés sont localisés.
  "BILAN A1 VALIDÉ": "A1総復習クリア",
  "RÉVISION À REPRENDRE": "もう一度復習しましょう",
  "REFAIRE UN BILAN VARIÉ": "別の問題でもう一度挑戦",
  "Tu as validé un échantillon de {{count}} questions de grammaire A1. Une nouvelle tentative proposera d’autres notions : ce bilan ne remplace pas un test de compréhension orale.": "全{{count}}問のA1文法テストに合格しました。もう一度挑戦すると、別の文法項目も出題されます。ただし、この結果はリスニング力を測るものではありません。",
  // Ces libellés restent en français dans les données et les filtres de score.
  "FONDATIONS": "基礎",
  "CONSTRUIRE LA PHRASE": "文の組み立て",
  "QUANTITÉS ET ÉCHANGES": "数量とやり取り",
  "CHOIX ET INTENTIONS": "選択と意志",
  "TEMPS, LIENS ET NUANCES": "時制・接続・ニュアンス",
  "Objectif atteint. Tu peux poursuivre ou refaire la leçon.": "目標達成！ 次に進んでも、もう一度練習しても大丈夫です。",
  "Revois les corrections ci-dessous, puis essaie de nouveau.": "下の解説を確認してから、もう一度挑戦しましょう。",
  "PRÉCISION": "正答率",
  "TAUX DE RÉUSSITE": "正答率",
  "POINTS À REVOIR": "復習する問題",
  "TENTATIVE": "挑戦回数",
  "TES POINTS À REVOIR": "復習したいポイント",
  "REFAIRE LA LEÇON": "もう一度練習",
  "RÉESSAYER": "再挑戦",
  "ÉTAPE SUIVANTE": "次のステップ",
  "ÉTAPE VERROUILLÉE": "ロック中のステップ",
  "Cette étape n’est pas encore accessible.": "このステップはまだ学習できません。",
  "VOIR LE PARCOURS": "コースを見る",
  "DÉCOUVRIR PREMIUM": "プレミアムを見る",
  "Observe, choisis, puis construis": "見て、選んで、組み立てよう",
  "Repère la particule ou la terminaison utile, vérifie sa place, puis lis la phrase entière avant de répondre.": "必要な助詞や語尾を見つけて、位置を確認しましょう。答える前に文全体を読んでみてください。",
  "CONSTRUCTION": "文を組み立てよう",
  "COMPRÉHENSION": "意味を確認",
  "FORME": "形を選ぼう",
  "Passe à la pratique": "練習に進もう",
  "Applique ces repères dans une série d’exercices guidés.": "学んだポイントを、練習問題で使ってみましょう。",
  "RÉSULTATS PAR FAMILLE": "分野別の結果",
  "Chaque tentative évalue cinq familles de compétences. Les variantes changent pour approfondir les notions non encore rencontrées.": "毎回5つの分野を確認します。繰り返すと別の問題にも取り組めます。",
  "Cette session date de l'ancienne révision A1. Refais le bilan pour retrouver les 25 questions et les résultats par famille.": LEGACY_A1_NOTICE_JA,
  "Cette session date de l’ancienne révision A1. Refais le bilan pour retrouver les 25 questions et les résultats par famille.": LEGACY_A1_NOTICE_JA,
  "VERBE FINAL": "動詞は最後",
  "CHOIX GUIDÉ": "選択問題",
  "MISE EN SITUATION": "場面に合う表現",
  "TRANSFORMATION": "活用問題",
  "PHRASE À RECONSTRUIRE": "語順の問題",
  "FORME À CHOISIR": "形を選ぼう",
  "ÉCOUTE": "聞き取り",
  "PARTICULES": "助詞",
  "CONJUGAISON": "活用",
  "CAPACITÉ PERSONNELLE": "本人の能力",
  "FAISABILITÉ DANS CETTE SITUATION": "この場面でできるか",
};

const CONCEPT_COPY: Record<string, Record<string, string>> = {
  "sentence-structure": {
    "prédicat final ; sujet souvent omis": "述語は最後・主語は省略できる",
    "verbe ou adjectif à la fin · sujet souvent omis": "述語は最後・主語は省略できる",
    "Organiser une phrase coréenne.": "韓国語の語順を理解する。",
    "Le verbe ou l’adjectif se place à la fin. Le sujet peut être omis quand le contexte suffit.": "動詞や形容詞は文の最後に来ます。誰のことか分かるときは、主語を省くこともできます。",
    "Au café, tu expliques simplement ce que tu bois.": "カフェで自分が飲んでいる物を伝えます。",
    "Je bois du thé.": "お茶を飲みます。",
    "Moi, je bois du café.": "私はコーヒーを飲みます。",
    "Je rentre à la maison.": "家に帰ります。",
  },
  "identify-with-copula": {
    "Dire ce qu’est une personne ou une chose.": "人や物について「〜です」と言う。",
    "Ajoute 이에요 après une consonne et 예요 après une voyelle pour identifier une personne ou une chose.": "人や物について「〜です」と言うとき、パッチムがあれば 이에요、母音で終われば 예요 を付けます。",
    "Tu te présentes à une nouvelle collègue et tu lui donnes ton prénom.": "初対面の同僚に名前を伝えます。",
    "Je m’appelle Sophie.": "ソフィーです。",
    "Je suis étudiant.": "学生です。",
    "C’est Marc.": "マークです。",
  },
  "polite-register": {
    "Parler poliment au quotidien.": "普段の会話で丁寧に話す。",
    "La terminaison 요 marque le style poli courant. Utilise-la avec un adulte ou une personne que tu connais peu.": "ヘヨ体は、普段の会話でよく使う丁寧な話し方。文末の -요 が目印です。",
    "Un serveur te propose une table calme et tu acceptes poliment.": "店員さんの席の提案を丁寧に受け入れます。",
    "Ça me va.": "それでお願いします。",
    "Ça va.": "大丈夫です。",
    "Ce plat est délicieux.": "この料理はおいしいです。",
    "Je suis étudiant.": "学生です。",
    "CONTEXTE\nUn proche s’inquiète pour toi.": "場面\n親しい人が心配してくれています。",
    "Reconnaître des nuances polies fréquentes.": "よく使う丁寧な言い回しの違いを聞き分ける。",
    "Reconnaître un registre familier sans le produire.": "くだけた話し方を聞いて理解する。",
    "반말 et contractions de dialogue": "반말（パンマル）と会話での省略形",
  },
  "introduce-topic": {
    "Annoncer le thème d’une phrase.": "文の話題を示す。",
    "Ajoute 은 après une consonne et 는 après une voyelle pour annoncer le thème ou créer un contraste.": "話題や対比を示すには、パッチムの後に 은、母音の後に 는 を付けます。",
    "Tu précises ce que tu fais aujourd’hui, par contraste avec les autres jours.": "ほかの日とは違って、今日は何をするかを伝えます。",
    "Aujourd’hui, je me repose.": "今日は休みます。",
    "Moi, je suis français.": "私はフランス人です。",
  },
  "demonstratives": {
    "Désigner une personne ou une chose selon sa position.": "物の位置に応じて指し示す。",
    "Place 이, 그 ou 저 devant un nom : près de toi, de l’interlocuteur ou loin des deux.": "名詞の前に 이／그／저 を置きます。自分の近く・相手の近く・二人から遠い所を区別します。",
    "Dans un magasin, tu désignes les chaussures proches de la vendeuse.": "お店で、店員さんの近くにある靴を指します。",
    "C’est cette paire de chaussures-là.": "その靴です。",
    "Qu’est-ce que cet objet-ci ?": "これは何ですか。",
    "Je suis étudiant.": "学生です。",
  },
  "nominal-questions": {
    "Demander qui, quoi ou combien.": "誰・何・数について尋ねる。",
    "Qui est cette personne ?": "誰ですか？",
    "Vous êtes combien ?": "何人ですか？",
  },
  "existence": {
    "Marquer ce qui est ou ce qui arrive.": "何が起こるか・何があるかを示す。",
    "Dire qu’une chose existe ou manque.": "人や物の有無を伝える。",
    "Je n’ai pas le temps.": "時間がありません。",
    "Où sont les toilettes ?": "トイレはどこですか？",
    "Avez-vous un plat à recommander ?": "おすすめの料理はありますか？",
  },
  "locate-thing": {
    "Situer une personne ou une chose.": "人や物のいる場所・ある場所を伝える。",
    "nom de lieu + 에 + 있어요": "名詞＋에 있어요",
    "Les toilettes sont au deuxième étage.": "トイレは２階にあります。",
    "La carte est dans le sac.": "カードはかばんの中にあります。",
  },
  "present-actions": {
    "Parler d’une action présente ou habituelle.": "今の動作や普段の習慣について話す。",
    "J’étudie tous les jours.": "毎日勉強します。",
    "Je bois du café.": "コーヒーを飲みます。",
    "Reconnaître une proposition qui précise un nom.": "名詞を詳しく説明する表現を見分ける。",
  },
  "object-actions": {
    "Marquer ce que l’action concerne.": "動作の対象を目的格助詞で示す。",
    "Je bois du café.": "コーヒーを飲みます。",
    "J’étudie le coréen.": "韓国語を勉強します。",
  },
  "action-location": {
    "Situer l’endroit où une action se déroule.": "動作が行われる場所を示す。",
    "Ajoute 에서 au lieu où une action se déroule, puis place le verbe à la fin. Avec 있어요 ou 없어요, utilise 에 : 카페에서 공부해요, mais 카페에 있어요. La distinction dépend donc du verbe.": "動作が行われる場所には 에서 を付けます。카페에서 공부해요.（カフェで勉強します）と、카페에 있어요.（カフェにいます）を比べましょう。",
    "On te demande où tu lis habituellement.": "普段どこで読書するかを聞かれています。",
    "Je lis un livre à la bibliothèque.": "図書館で本を読みます。",
    "J’étudie au café.": "カフェで勉強します。",
    "Je descends à Hongdae.": "弘大入口で降ります。",
  },
  "destination-and-time": {
    "Indiquer une destination ou un moment.": "行き先や時刻を示す。",
    "Ajoute 에 après une destination avec un verbe de déplacement, ou après un moment précis. Le contexte distingue les deux emplois : 서울에 가요 signifie aller à Séoul ; 세 시에 만나요, se retrouver à trois heures.": "移動の目的地や特定の時刻には 에 を付けます。서울에 가요.（ソウルへ行きます）と 세 시에 만나요.（３時に会います）を比べましょう。",
    "destination + 에 + déplacement": "目的地＋에＋移動の動詞",
    "에 marque le lieu vers lequel on va.": "에 は向かう先を表します。",
    "moment précis + 에": "特定の時刻＋에",
    "에 marque l’heure ou le moment d’une action.": "에 は動作の時刻を表します。",
    "Tu confirmes à quelle heure tu retrouves un ami.": "友達と会う時刻を確認しています。",
    "Je retrouve un ami à deux heures.": "２時に友達と会います。",
    "Je vais à la gare de Séoul à trois heures.": "３時にソウル駅へ行きます。",
    "Je rentre à la maison.": "家に帰ります。",
  },
  "possession": {
    "Dire à qui une chose appartient.": "物の持ち主を表す。",
    "Place 의 entre le possesseur et l’objet. 제 et 내 signifient respectivement « mon » en style poli et familier.": "持ち主と物の間に 의 を付けます。「私の」は丁寧な 제 と、くだけた 내 を使い分けます。",
    "À bord, tu confirmes qu’il s’agit bien de ton billet.": "車内で、自分のチケットだと確認します。",
    "C’est mon billet.": "私のチケットです。",
    "Mon nom est Marc.": "私の名前はマークです。",
    "C’est le sac de mon ami.": "友達のかばんです。",
  },
  "information-questions": {
    "Demander une information simple.": "必要な情報を質問する。",
    "Garde le mot interrogatif à la place de l’information inconnue : 어디 pour un lieu, 언제 pour un moment, 왜 pour une raison.": "知りたい情報に合わせて疑問詞を置きます。場所は 어디、時間は 언제、理由は 왜 です。",
    "Sur le quai, tu demandes l’heure d’arrivée du train.": "ホームで、列車の到着時刻を尋ねます。",
    "Quand arrive le train ?": "列車はいつ来ますか？",
    "Où sont les toilettes ?": "トイレはどこですか？",
    "Combien coûte cet article-ci ?": "これはいくらですか？",
  },
  "simple-negation": {
    "Dire qu’une action ou un état ne se réalise pas.": "動作や状態を否定する。",
    "Corriger une identité ou une catégorie.": "名詞の内容を否定する。",
    "Place 안 juste avant le verbe ou l’adjectif conjugué. Avec 하다, la forme naturelle est souvent 안 해요.": "短い否定は動詞や形容詞の前に 안 を付けます。하다 動詞では 공부 안 해요. のような言い方もよく使います。",
    "Pour nier un nom, ajoute 이/가 puis 아니에요. N’utilise pas 안 devant 이에요 ou 예요.": "名詞を否定するには 이／가 아니에요 を使います。이에요／예요 の前に 안 を付けることはできません。",
    "On t’invite à sortir aujourd’hui, mais tu déclines simplement.": "今日は誘われましたが、出かけないと答えます。",
    "Je n’y vais pas aujourd’hui.": "今日は行きません。",
    "Dans le train, tu indiques que le siège montré n’est pas le tien.": "車内で、示された座席が自分の席ではないと伝えます。",
    "Ce n’est pas ma place.": "私の席ではありません。",
    "Ce n’est pas épicé.": "辛くありません。",
    "Je ne bois pas de café.": "コーヒーは飲みません。",
    "Je ne suis pas étudiant.": "学生ではありません。",
    "Ce n’est pas du café.": "コーヒーではありません。",
    "Reconnaître l’idée de « seulement » avec une négation.": "「〜しか〜ない」に近い否定表現を見分ける。",
  },
  "request-item": {
    "Demander une chose simplement.": "欲しい品物を丁寧に頼む。",
    "nom + 주세요": "名詞＋주세요",
    "Place le nom demandé devant 주세요. 좀 peut adoucir la demande, mais il n’est pas obligatoire.": "注文したい物の後ろに 주세요 を付けます。좀 を加えると少し柔らかい依頼になります。",
    "Après avoir payé, tu demandes le reçu au vendeur.": "支払いの後、店員さんにレシートを渡してもらいます。",
    "Le reçu, s’il vous plaît.": "レシートをください。",
    "De l’eau, s’il vous plaît.": "お水をください。",
    "Un americano glacé, s’il vous plaît.": "アイスアメリカーノをください。",
  },
  "request-quantity": {
    "Devant un classificateur, 하나, 둘, 셋 et 넷 deviennent 한, 두, 세 et 네 devant les noms comptés.": "助数詞の前では 하나・둘・셋・넷 が 한・두・세・네 に変わります。",
    "Place le nombre puis le classificateur après le nom : 개 pour les objets, 명 pour les personnes, 잔 pour les boissons.": "物の個数は 개、人は 명、飲み物の杯数は 잔。名詞の後に数詞と助数詞を続けます。",
    "Au marché, tu commandes trois pommes.": "市場でリンゴを３個注文します。",
    "Trois pommes, s’il vous plaît.": "リンゴを３個ください。",
    "Au guichet, tu commandes deux billets.": "窓口でチケットを２枚注文します。",
    "Deux billets, s’il vous plaît.": "チケットを２枚ください。",
    "Un americano, s’il vous plaît.": "アメリカーノを１杯ください。",
  },
  "sino-number-contexts": {
    "Utilise les nombres sino-coréens pour les prix, les minutes, les dates, les étages, les lignes et les numéros.": "値段・分・日付・階・路線番号などには韓国語の漢数詞を使います。",
    "Le vendeur annonce un prix de cinq mille wons.": "店員さんが5,000ウォンだと伝えています。",
    "Cela coûte cinq mille wons.": "5,000ウォンです。",
    "Cela coûte dix mille wons.": "１万ウォンです。",
  },
  "coordinate-items": {
    "Ajoute 하고 ou (이)랑 au premier nom pour dire « et » ou « avec » ; (이)랑 suit la présence d’une consonne. 와/과 exprime le même lien dans un registre plus écrit ou formel.": "名詞に 하고／(이)랑 を付けて「と・一緒に」を表します。パッチムがあれば 이랑、なければ 랑。와／과 はより書き言葉的なつなぎ方です。",
    "À l’épicerie, tu demandes du pain et du lait.": "お店でパンと牛乳の両方を注文します。",
    "Du pain et du lait, s’il vous plaît.": "パンと牛乳をください。",
    "Un café et un gâteau, s’il vous plaît.": "コーヒーとケーキをください。",
  },
  "choose-alternative": {
    "Ajoute 이나 après une consonne et 나 après une voyelle pour relier des noms possibles. 아니면 relie plutôt deux propositions ou introduit une autre possibilité : 커피나 차, mais 가요? 아니면 집에 있어요?": "名詞にパッチムがあれば 이나、なければ 나 を付けて２択を示します。２つの質問を「それとも」でつなぐには 아니면 を使います。",
    "N(이)나 N": "名詞＋(이)나＋名詞",
    "(이)나 relie directement deux noms possibles.": "(이)나 は２つの名詞を選択肢としてつなぎます。",
    "proposition + 아니면 + proposition": "文＋아니면＋文",
    "아니면 introduit une autre proposition ou une nouvelle option.": "아니면 は「それとも」と、別の選択肢を示します。",
    "Pour le trajet, tu proposes le bus ou le métro comme possibilités.": "移動手段としてバスか地下鉄のどちらかを提案します。",
    "J’y vais en bus ou en métro.": "バスか地下鉄で行きます。",
    "Avez-vous du café ou du thé ?": "コーヒーかお茶はありますか？",
  },
  "request-action": {
    "Demander à quelqu’un de faire une action.": "相手に動作をしてもらうよう丁寧に頼む。",
    "Conjugue le verbe en -아/어, puis ajoute 주세요 pour demander une action au destinataire. Cette construction porte sur une action ; pour demander un objet, place simplement le nom devant 주세요.": "動詞を아／어形にして 주세요 を続けます。物が欲しいときの名詞＋주세요 と、動作をしてほしいときの動詞＋아／어 주세요 を区別しましょう。",
    "Ton interlocuteur parle trop vite ; tu lui demandes de ralentir.": "相手の話す速度が速いので、ゆっくり話してもらいます。",
    "Parlez lentement, s’il vous plaît.": "ゆっくり話してください。",
    "Répétez, s’il vous plaît.": "もう一度言ってください。",
    "Emballez cette commande pour l’emporter, s’il vous plaît.": "持ち帰り用に包んでください。",
    "Reconnaître une action faite humblement pour quelqu’un.": "相手のために謙譲的に行動する表現を聞き取る。",
    "Reconnaître des requêtes plus nuancées.": "より丁寧で控えめなお願いの言い方を見分ける。"
  },
  "polite-instructions": {
    "Parler à l’impératif de façon polie.": "相手に丁寧に指示したり案内したりする。",
    "Ajoute 으세요 après une consonne et 세요 après une voyelle pour parler à l’impératif de façon polie. En coréen courant, la forme peut aussi servir à inviter respectueusement quelqu’un à agir : 앉으세요 signifie « asseyez-vous ».": "語幹が母音で終わるときは 세요、ㄹ 以外のパッチムで終わるときは 으세요 を付けます。ㄹ で終わるときは、ㄹ を取って 세요 を付けます。앉으세요 は丁寧な指示だけでなく、席を勧める言い方にもなります。",
    "Tu demandes poliment à une personne de s’asseoir ici.": "来客にこの席へ座るよう丁寧に案内します。",
    "Asseyez-vous ici.": "ここにお座りください。",
    "Descendez ici.": "ここで降りてください。",
    "Allez dans cette direction.": "こちらへ進んでください。"
  },
  "direction-and-means": {
    "Indiquer une direction ou un moyen.": "進む方向や利用する手段を示す。",
    "Ajoute 으로 après une consonne, sauf ㄹ, et 로 après une voyelle ou ㄹ. La particule indique une direction ou un moyen : 오른쪽으로 가요, 카드로 계산해요. Le nom précède toujours la particule.": "母音・ㄹ の後は 로、それ以外のパッチムの後は 으로。오른쪽으로 は進む方向、카드로 は支払いの手段です。",
    "direction + (으)로": "方向＋(으)로",
    "(으)로 indique la direction suivie.": "(으)로 は進む方向を表します。",
    "moyen + (으)로": "手段＋(으)로",
    "(으)로 indique le moyen utilisé pour agir.": "(으)로 は交通・支払いなどの手段を表します。",
    "Dans la rue, tu indiques à quelqu’un de partir vers la droite.": "道で相手に右へ進むよう案内します。",
    "Allez à droite.": "右へ進んでください。",
    "Ce sera par carte.": "カードにします。",
    "J’y vais en métro.": "地下鉄で行きます。",
    "CONTEXTE\nOn te demande : « Carte ou espèces ? »": "場面\n「カードですか、現金ですか」と聞かれています。",
    "CONTEXTE\nLa destination du trajet est déjà connue.": "場面\n行き先はすでに共有しています。"
  },
  "express-desire": {
    "Dire ce que l’on souhaite faire.": "自分の「〜したい」という希望を表す。",
    "Retire 다 de la forme du dictionnaire, puis ajoute 고 싶어요 pour exprimer ton propre souhait. Avec une autre personne, préfère une question ou une formulation indirecte : 뭐 먹고 싶어요?": "辞書形の 다 を取り、語幹に 고 싶어요 を続けます。相手の希望を聞くなら 뭐 먹고 싶어요? のように質問しましょう。",
    "Au restaurant, tu dis ce que tu aimerais manger.": "レストランで食べたい物を伝えます。",
    "Je veux manger du bibimbap.": "ビビンバを食べたいです。",
    "Je voudrais acheter une carte T-money.": "T-moneyカードを買いたいです。",
    "Je veux aller en Corée.": "韓国へ行きたいです。"
  },
  "express-ability": {
    "Dire ce qu’on peut faire ou ce qui est faisable dans une situation.": "能力や、その場で実行できる可能性を伝える。",
    "Ajoute ㄹ 수 있어요 après une voyelle et 을 수 있어요 après une consonne pour exprimer une capacité ou une possibilité. La forme vérifie si l’action est réalisable, jamais si elle est autorisée. Remplace 있어요 par 없어요 quand elle est impossible.": "母音で終わる語幹には -ㄹ 수 있어요、ㄹ以外のパッチムで終わる語幹には -을 수 있어요 を付けます。ㄹのときはそのまま 수 있어요 を続けます（만들다→만들 수 있어요）。能力・状況上の可能性を表し、없어요 にすると不可能です。この練習では許可を求める -아／어도 돼요? と区別します。",
    "À la caisse, tu demandes si le paiement par carte est possible ici.": "レジでカード決済が利用できるかを確認します。",
    "Le paiement par carte est-il possible ici ?": "ここでカード決済できますか？",
    "Est-il possible de recharger ma carte ici ?": "ここでカードをチャージできますか？",
    "Je sais lire le coréen.": "韓国語を読めます。",
    "CONTEXTE\nTu es à un guichet T-money avec ta carte.": "場面\nT-moneyカードを持って窓口に来ています。",
    "Reconnaître une possibilité parmi d’autres.": "複数の可能性のうちの一つであることを見分ける。"
  },
  "ask-permission": {
    "Demander si une action est autorisée.": "ある行動をしてもよいか尋ねる。",
    "Conjugue le verbe en -아/어도 돼요? pour demander si une action est autorisée. Cette forme demande une permission, tandis que -(으)ㄹ 수 있어요? vérifie plutôt une possibilité ou une capacité.": "動詞を아／어形にして 도 돼요? を付けると「〜してもいいですか」と許可を尋ねられます。(으)ㄹ 수 있어요? は主に可能性・能力を尋ねます。",
    "Dans une chambre, tu demandes l’autorisation d’ouvrir la fenêtre.": "部屋の窓を開けてもよいか管理者に聞きます。",
    "Puis-je ouvrir la fenêtre ?": "窓を開けてもいいですか？",
    "Puis-je prendre une photo ?": "写真を撮ってもいいですか？",
    "Puis-je m’asseoir ici ?": "ここに座ってもいいですか？",
    "INTENTION\nDemande d’autorisation": "意図\n行動の許可を求める"
  },
  "express-inability": {
    "Dire que l’on ne peut pas faire quelque chose.": "できない事情があることを伝える。",
    "Ce module entraîne 못 : place-le avant le verbe quand l’action est impossible ou hors de tes capacités. 안 exprime un choix ; un son trop faible se décrit avec 잘 안 들려요. Retiens 못 가요 : « je ne peux pas y aller ».": "못 は動詞の前に置き、事情や能力の問題で「できない」ことを表します。안 は単なる否定にも使われ、聞こえにくいときには 잘 안 들려요 も自然です。못 가요 は「行けません」。",
    "Tu expliques que tu voudrais venir, mais qu’une urgence t’en empêche.": "行きたいのに急用のため行けないと説明します。",
    "Je ne peux pas y aller aujourd’hui.": "今日は行けません。",
    "Je ne comprends pas bien.": "よく聞き取れません。",
    "Je ne peux pas manger de plats épicés.": "辛い料理は食べられません。",
    "Je ne peux pas y aller aujourd’hui parce que je suis malade.": "具合が悪くて、今日は行けません。"
  },
  "add-item": {
    "Ajouter une personne ou une chose.": "人や物をもう一つ加える。",
    "Ajoute 도 directement au nom pour signifier « aussi » ou « même ». La particule remplace généralement 은/는, 이/가 ou 을/를 : 저도 가요 signifie « moi aussi, j’y vais ». Compare 물도 주세요 et 물만 주세요.": "도 を名詞に直接付けると「〜も」と追加を表します。通常は 은／는、이／가、을／를 と置き換えます。저도 가요 は「私も行きます」。물도 と 물만 の違いも押さえましょう。",
    "Après une première commande, tu ajoutes du kimchi.": "最初の注文にキムチを追加します。",
    "Du kimchi aussi, s’il vous plaît.": "キムチもください。",
    "De l’eau aussi, s’il vous plaît.": "水もください。",
    "Moi aussi, j’y vais.": "私も行きます。"
  },
  "limit-request": {
    "Dire qu’un seul élément est disponible.": "利用できる物・数量を「〜だけ」と限定して伝える。",
    "Ajoute 만 au groupe disponible et garde la phrase affirmative : 물만 있어요, « il n’y a que de l’eau ». Pour annoncer une disponibilité, 만 convient ; pour une possession exclusive, 밖에 없어요 peut être plus naturel.": "存在する物のまとまりに 만 を付け、肯定文の 있어요 を続けます。물만 있어요 は「水だけあります」。所有物がそれしかない場合は 밖에 없어요 が自然なこともあります。",
    "On te demande quelle boisson est disponible ; tu l’annonces directement avec la forme positive de la leçon.": "提供できる飲み物を、レッスンの肯定文の形で答えます。",
    "Il n’y a que de l’eau.": "水だけあります。",
    "Il n’y a que du café.": "コーヒーだけあります。"
  },
  "range-and-limit": {
    "Donner un début, une fin ou une limite.": "開始点・終点・到達点を伝える。",
    "Ajoute 부터 au point de départ et 까지 au point d’arrivée d’une période ou d’un trajet. Tu peux employer les deux ensemble ou seulement 까지 : 아홉 시부터 다섯 시까지.": "期間の始まりに 부터、終わりや到達点に 까지 を付けます。両方を使うほか、서울역까지 のように 까지 だけでも使えます。",
    "Tu indiques les jours entre lesquels tu travailles.": "勤務する曜日の範囲を伝えます。",
    "Je travaille du lundi au vendredi.": "月曜日から金曜日まで働きます。",
    "Les horaires sont de neuf heures à cinq heures.": "営業時間は9時から5時までです。",
    "Je vais jusqu’à la gare de Séoul.": "ソウル駅まで行きます。",
    "CONTEXTE\nTu indiques les horaires d’ouverture d’un lieu.": "場面\n施設の営業時間を案内しています。",
    "Reconnaître l’idée de répétition à chaque occasion.": "「〜するたびに」という繰り返しの意味を見分ける。"
  },
  "past-event": {
    "Parler d’un événement terminé.": "終わった出来事を伝える。",
    "Ajoute 았어요 si la dernière voyelle est ㅏ ou ㅗ, sinon 었어요 ; 하다 devient 했어요. Cette terminaison présente une action ou un état comme achevé : 어제 영화를 봤어요.": "語幹の最後の母音が ㅏ・ㅗ なら 았어요、それ以外なら 었어요 が基本。하다 は 했어요。어제 영화를 봤어요. のように過去の出来事を表します。",
    "Tu racontes ce que tu as regardé hier.": "昨日見た映画について話します。",
    "J’ai regardé un film hier.": "昨日、映画を見ました。",
    "J’ai réservé.": "予約しました。",
    "J’ai mangé hier.": "昨日、食べました。"
  },
  "future-plan": {
    "Parler d’un projet simple.": "これからの計画を伝える。",
    "Ajoute ㄹ 거예요 après une voyelle et 을 거예요 après une consonne pour annoncer un projet ou une prévision. Cette forme présente un plan, sans la nuance de décision adressée à quelqu’un portée par -(으)ㄹ게요.": "母音終わりの語幹には ㄹ 거예요、ㄹ以外のパッチムには 을 거예요 を付けます。予定・予想を伝える形で、相手に向けた申し出の -(으)ㄹ게요 と区別します。",
    "Tu annonces ton projet de voyage pour la semaine prochaine.": "来週の旅行予定を伝えます。",
    "Je vais aller à Busan la semaine prochaine.": "来週、釜山へ行く予定です。",
    "Demain, j’irai à Séoul.": "明日、ソウルへ行く予定です。",
    "Je vais voir un ami ce week-end.": "週末、友達に会う予定です。"
  },
  "decision-and-promise": {
    "Annoncer une décision ou une promesse.": "自分が引き受けることや約束を伝える。",
    "Ajoute ㄹ게요 après une voyelle et 을게요 après une consonne pour annoncer une décision prise par le locuteur, souvent en réaction à l’interlocuteur. Pour un simple projet déjà prévu, utilise plutôt -(으)ㄹ 거예요.": "相手に意志や約束を伝えるときは、語幹が母音で終われば ㄹ게요、ㄹ以外のパッチムで終われば 을게요 を付けます。ㄹで終わる語幹には 게요 を続けます（열다→열게요）。予定を伝える -(으)ㄹ 거예요 と区別しましょう。",
    "Quelqu’un doit ouvrir la porte ; tu proposes de t’en charger.": "ドアを開ける人が必要なので、自分が引き受けると申し出ます。",
    "Je vais ouvrir la porte.": "私がドアを開けますね。",
    "Je vais régler par carte.": "カードで払いますね。",
    "Je m’en charge.": "私がやります。",
    "NUANCE\nDécision prise maintenant": "ニュアンス\nその場で決めたこと",
    "CONTEXTE\nQuelqu’un demande qui accomplira l’action.": "場面\n誰がその作業をするか尋ねられています。"
  },
  "link-actions": {
    "Relier deux actions.": "二つの動作をつなげる。",
    "Ajoute 고 au radical du premier verbe, puis conjugue seulement le dernier pour relier deux actions. L’ordre peut suivre la chronologie, mais 고 signifie d’abord simplement « et » : 먹고 가요.": "一つ目の動詞の語幹に 고 を付け、文末の動詞だけを活用します。-고 は動作をつなぎ、文脈によって時間の順番も表しますが、それ自体は必ずしも順序を示しません。",
    "Tu décris deux actions successives de ton repas.": "食事をして、コーヒーを飲むという二つの動作を伝えます。",
    "Je mange, puis je bois un café.": "ご飯を食べて、コーヒーを飲みます。",
    "Je vais manger ici avant de partir.": "ここで食べてから行きます。",
    "Je prends le métro, puis je change de ligne.": "地下鉄に乗って、乗り換えます。",
    "CONTEXTE\nAu restaurant, on te demande : « Sur place ou à emporter ? »": "場面\n飲食店で「店内で召し上がりますか、お持ち帰りですか」と聞かれています。",
    "Reconnaître deux actions reliées avec une nuance.": "二つの動作をつなぐ表現の違いを聞き分ける。",
    "Reconnaître une parole rapportée.": "人が話した内容を間接的に伝える表現を理解する。"
  },
  "give-reason": {
    "Donner une raison simple.": "理由を簡単に説明する。",
    "Ajoute 아서 si la dernière voyelle est ㅏ ou ㅗ, sinon 어서, pour relier une cause à sa conséquence. Dans cette construction, ne marque généralement pas le passé sur la première proposition : 늦어서 죄송해요.": "理由を表すとき、語幹の母音が ㅏ・ㅗ なら 아서、それ以外なら 어서、하다 なら 해서 です。늦어서 죄송해요. のように理由を先に示し、この初級構文では時制は通常文末で表します。",
    "Comme il pleut, tu expliques pourquoi tu prends un taxi.": "雨が降っているのでタクシーに乗ると説明します。",
    "Je prends un taxi parce qu’il pleut.": "雨が降っているので、タクシーに乗ります。",
    "Désolé d’être en retard.": "遅れてすみません。",
    "Je ne peux pas y aller parce que je suis malade.": "具合が悪いので行けません。"
  },
  "mark-contrast": {
    "Relier deux idées qui s’opposent.": "二つの事実を対比させて話す。",
    "Ajoute 지만 au radical du verbe ou de l’adjectif pour opposer deux informations, puis conjugue la proposition finale. La première information reste vraie malgré la seconde, sans annuler aucune des deux : 작지만 편해요.": "動詞・形容詞の語幹に 지만 を直接付け、後ろの述語を文末に合わせて活用します。前半と後半の内容は、どちらも成り立っています。작지만 편해요 は「小さいけれど快適です」。",
    "Tu décris une chambre petite, mais confortable.": "小さいけれど快適な部屋について話します。",
    "Cette chambre est petite, mais confortable.": "この部屋は小さいですが快適です。",
    "Ce plat est épicé, mais délicieux.": "この料理は辛いですが、おいしいです。",
    "Cet article est cher, mais il me plaît.": "この商品は高いですが気に入っています。"
  },
  "simple-condition": {
    "Poser une condition simple.": "「もし〜なら」という条件を表す。",
    "Ajoute 으면 après une consonne et 면 après une voyelle pour poser une condition. La construction -(으)면 돼요 exprime séparément qu’une action suffit : 여기에서 내리면 돼요, « il suffit de descendre ici ».": "語幹が母音終わりなら 면、ㄹ以外のパッチムなら 으면 を付けます。-(으)면 돼요 は「〜すれば十分です」という別の意味を持ち、여기에서 내리면 돼요 は「ここで降りれば大丈夫です」。",
    "-(으)면 pose la condition nécessaire à la suite.": "-(으)면 は「〜なら／〜たら」という条件を表します。",
    "-(으)면 돼요 indique que cette action suffit.": "-(으)면 돼요 は「〜すればそれでいい」という十分条件を表します。",
    "Tu expliques ce que tu fais s’il pleut.": "雨が降った場合にどうするか説明します。",
    "S’il pleut, je reste à la maison.": "雨が降ったら家にいます。",
    "J’y vais si j’ai le temps.": "時間があれば行きます。",
    "Il suffit de descendre ici.": "ここで降りれば大丈夫です。",
    "CONTEXTE\nTu parles d’une sortie déjà prévue.": "場面\nすでに計画している外出について話しています。",
    "Reconnaître une condition plus nuancée.": "より細かな条件表現を聞いて理解する。"
  },
  "necessity-and-obligation": {
    "Dire ce qui est nécessaire.": "行動の義務や、必要な物を伝える。",
    "Conjugue le verbe en -아/어야 해요 pour dire qu’une action est obligatoire. 필요해요 exprime séparément qu’un nom est nécessaire : 표를 사야 해요, mais 표가 필요해요. Ne mélange pas ces deux constructions.": "行動の義務には動詞の아／어形＋야 해요 を使い、必要な物には名詞＋이／가 필요해요 を使います。표를 사야 해요（切符を買う必要がある）と 표가 필요해요（切符が必要）を区別します。",
    "Cette terminaison porte sur une action obligatoire.": "-아／어야 해요 は、実行しなければならない行動を示します。",
    "필요해요 porte sur une chose dont on a besoin.": "이／가 필요해요 は、必要な物を示します。",
    "Au contrôle, on t’explique que tu dois montrer ton passeport.": "審査で、パスポートを提示する必要があると説明されます。",
    "Il faut montrer son passeport.": "パスポートを見せなければなりません。",
    "Il faut acheter un billet.": "切符を買わなければなりません。",
    "J’ai besoin d’une carte T-money.": "T-moneyカードが必要です。",
    "Reconnaître une nécessité constatée sur le moment.": "その場で必要だと気付いたときの言い方を理解する。"
  },
  "simple-comparison": {
    "Comparer simplement.": "二つの物や、候補の中の順位を比べる。",
    "Place 보다 après l’élément de référence et 더 devant l’adjectif pour former un comparatif. 제일 signifie « le plus » sans second terme : 버스보다 지하철이 더 빨라요 ; 이게 제일 빨라요.": "比較の基準になる名詞に 보다 を付け、比較する特徴の前に 더 を置きます。더 を省いても比較できる場合があります。제일 は候補の中の「いちばん」で、버스보다 지하철이 더 빨라요／이게 제일 빨라요 のように使います。",
    "보다 fixe la référence et 더 marque le comparatif.": "보다 が「〜より」という比較基準を示し、더 が「もっと」を表します。",
    "제일 forme un superlatif sans second terme de comparaison.": "제일 は「いちばん」と、候補の中の最上位を示します。",
    "Tu compares deux sacs et indiques que celui-ci est plus léger.": "二つのバッグを比べ、こちらのほうが軽いと伝えます。",
    "Ce sac est plus léger que celui-là.": "このバッグはあのバッグより軽いです。",
    "Le métro est plus rapide que le bus.": "地下鉄はバスより速いです。",
    "Cet article-ci est le moins cher.": "これがいちばん安いです。"
  },
  "make-suggestion": {
    "Faire une suggestion simple.": "相手に提案したり、申し出たりする。",
    "Ajoute ㄹ까요 après une voyelle et 을까요 après une consonne pour proposer une action commune ou demander l’avis de l’interlocuteur. Avec je comme sujet implicite, la forme peut aussi offrir de faire quelque chose.": "相手に提案するとき、母音終わりの語幹に ㄹ까요?、ㄹ以外のパッチムに 을까요? を付けます。「一緒に〜しましょうか」だけでなく、「私が〜しましょうか」という申し出にも使えます。",
    "À midi, tu proposes à un collègue de déjeuner ensemble.": "昼休みに同僚を一緒の食事に誘います。",
    "On déjeune ensemble ?": "一緒に昼ご飯を食べませんか？",
    "On y va ensemble ?": "一緒に行きましょうか？",
    "On prend un café ?": "コーヒーでも飲みましょうか？",
    "CONTEXTE\nLa destination du trajet est déjà connue.": "場面\n行き先はすでに相手と共有しています。"
  }

};

export const GRAMMAR_COPY_BY_MODULE: Record<string, Record<string, string>> = {
  shared: SHARED_COPY,
  hub: {
    ...SHARED_COPY,
    "Apprends à dire ce que tu fais en ce moment ou tous les jours.":
      SHARED_COPY["Avant d’étudier la grammaire, découvre d’abord la structure de la phrase coréenne."],
    "Commencer par une phrase simple": "簡単な文から始める",
    "Commencer par le présent": SHARED_COPY["Commencer par une phrase simple"],
    // Hub-only labels: concept forms are shown in the original Korean, but
    // French metalinguistic descriptions and Latin N/V placeholders are not.
    "prédicat final ; sujet souvent omis": "述語は文末・主語は省略できる",
    "verbe ou adjectif à la fin · sujet souvent omis": "述語は文末・主語は省略できる",
    "N에 있어요": "名詞＋에 있어요",
    "nom de lieu + 에 + 있어요": "名詞＋에 있어요",
    "N 주세요": "名詞＋주세요",
    "nom + 주세요": "名詞＋주세요",
    "V-아/어 주세요": "動詞＋아/어 주세요",
    // The only content prerequisite currently referenced by grammar stages.
    "Pont après le Hangul": "ハングル学習後のステップ",
  },
};

function add(module: string, source: string | undefined, japanese: string | undefined) {
  if (!source || !japanese || !japanese.trim() || source === japanese) return;
  (GRAMMAR_COPY_BY_MODULE[module] ??= {})[source] = japanese;
}

for (const stageId of Object.keys(STAGE_CONCEPTS) as (keyof typeof STAGE_CONCEPTS)[]) {
  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  const stageTranslation = STAGE_COPY[stageId];
  const guide = GRAMMAR_LESSON_GUIDES[stageId];
  const translatedGuide = JAPANESE_GRAMMAR_GUIDES[stageId];
  const concept = GRAMMAR_CONCEPTS.find((item) => item.id === STAGE_CONCEPTS[stageId]);

  // Ordinary lessons retain their specific Japanese caption. A1 uses the shared one.
  add(stageId, "RÉPONSE ATTENDUE", SHARED_COPY["POUR CET EXERCICE"]);
  add(stageId, stage.title, stageTranslation.title);
  add("hub", stage.title, stageTranslation.title);
  add(stageId, stage.communicativeGoal, stageTranslation.goal);
  add("hub", stage.communicativeGoal, stageTranslation.goal);
  if (stageId === "request-item") add(stageId, "Commander une chose", stageTranslation.title);
  stage.canonicalExamples.forEach((example, index) =>
    add(stageId, example.french, stageTranslation.examples[index]));

  add(stageId, guide.introduction, translatedGuide.introduction);
  add(stageId, guide.mainRule, translatedGuide.mainRule);
  add(stageId, guide.formula.pattern, translatedGuide.formula.pattern);
  add(stageId, guide.formula.explanation, translatedGuide.formula.explanation);
  guide.steps.forEach((step, index) => {
    const translation = translatedGuide.steps[index];
    if (!translation) throw new Error(`Missing Japanese grammar guide step: ${stageId}/${index}`);
    add(stageId, step.title, translation[0]);
    add(stageId, step.explanation, translation[1]);
  });
  guide.examples.forEach((example, index) => {
    const translation = translatedGuide.examples[index];
    if (!translation || translation[1].length !== example.parts.length)
      throw new Error(`Mismatched Japanese grammar example: ${stageId}/${index}`);
    add(stageId, example.french, translation[0]);
    example.parts.forEach((part, partIndex) => {
      add(stageId, part.french, translation[1][partIndex][0]);
      add(stageId, part.role, translation[1][partIndex][1]);
    });
  });
  guide.commonMistakes.forEach((mistake, index) => {
    const translation = translatedGuide.mistakes[index];
    if (!translation) throw new Error(`Missing Japanese grammar mistake: ${stageId}/${index}`);
    add(stageId, mistake.mistake, translation[0]);
    add(stageId, mistake.correction, translation[1]);
  });
  add(stageId, guide.memoryTip, translatedGuide.memoryTip);
  if (concept) {
    for (const [source, japanese] of Object.entries(CONCEPT_COPY[stageId])) {
      add(stageId, source, japanese);
    }
  }
  // Each stage owns its canonical concept IDs (stages 7 and 15 have two).
  // Keep all source drills; translations affect display text only.
  const drills = stage.conceptIds.flatMap((id) => GRAMMAR_PRACTICE_DRILLS[id] ?? []);
  const localizedDrills = JAPANESE_GRAMMAR_DRILLS[stageId];
  for (const [drillId, entry] of Object.entries(localizedDrills)) {
    const drill = drills.find((candidate) => candidate.id === drillId);
    if (!drill) throw new Error(`Unknown Japanese grammar drill: ${stageId}/${drillId}`);
    const translated = entry as Partial<Record<"stimulus" | "prompt" | "context" | "explanation", string>> & {
      choices?: Readonly<Record<string, string>>;
    };
    add(stageId, drill.stimulus, translated.stimulus);
    add(stageId, drill.explanation, translated.explanation);
    if (drill.context) add(stageId, drill.context, translated.context);
    // Some stage-one drills put their French instruction in prompt, with no context.
    if (translated.prompt) add(stageId, drill.prompt, translated.prompt);
    else if (!drill.context && translated.context) add(stageId, drill.prompt, translated.context);
    // French answer choices are display strings only. Keep the untouched source
    // values for selection and scoring, and translate via the same AppText lookup.
    if (translated.choices) {
      if (drill.kind === "order") throw new Error(`Unexpected localizable choices: ${stageId}/${drillId}`);
      const choices = [drill.answer, ...drill.distractors];
      for (const [source, japanese] of Object.entries(translated.choices)) {
        if (!choices.includes(source)) throw new Error(`Unknown option translation: ${stageId}/${drillId}/${source}`);
        add(stageId, source, japanese);
      }
    }
  }
}

// Final A1 review: unlike ordinary lessons, its 25 slots mix drills from 40
// different stages and alternate concept/variant on subsequent attempts.
// Register their exact canonical display sources in the final-stage namespace.
// This is display-only; the source blueprint, validation and Korean stay intact.
{
  const stageId = "a1-validation";
  const stage = GRAMMAR_STAGE_BY_ID[stageId];
  const translatedStage = STAGE_COPY[stageId];
  const sourceGuide = GRAMMAR_LESSON_GUIDES[stageId];
  const guide = JAPANESE_GRAMMAR_GUIDES[stageId];
  add(stageId, stage.title, translatedStage.title);
  add("hub", stage.title, translatedStage.title);
  add(stageId, stage.communicativeGoal, translatedStage.goal);
  add("hub", stage.communicativeGoal, translatedStage.goal);
  stage.canonicalExamples.forEach((example, index) => {
    add(stageId, example.french, translatedStage.examples[index]);
    if (example.note) {
      add(stageId, example.note, translatedStage.notes[index]);
      const [sourceHeading, ...sourceLines] = example.note.split("\n");
      const [japaneseHeading, ...japaneseLines] = translatedStage.notes[index].split("\n");
      add(stageId, sourceHeading, japaneseHeading);
      add(stageId, sourceLines.join("\n"), japaneseLines.join("\n"));
    }
  });
  add(stageId, sourceGuide.introduction, guide.introduction);
  add(stageId, sourceGuide.mainRule, guide.mainRule);
  add(stageId, sourceGuide.formula.pattern, guide.formula.pattern);
  add(stageId, sourceGuide.formula.explanation, guide.formula.explanation);
  sourceGuide.steps.forEach((step, index) => {
    const translated = guide.steps[index];
    if (!translated) throw new Error(`Missing A1 Japanese guide step: ${index}`);
    add(stageId, step.title, translated[0]);
    add(stageId, step.explanation, translated[1]);
  });
  sourceGuide.examples.forEach((example, index) => {
    const translated = guide.examples[index];
    if (!translated || translated[1].length !== example.parts.length)
      throw new Error(`Mismatched A1 Japanese guide example: ${index}`);
    add(stageId, example.french, translated[0]);
    example.parts.forEach((part, indexPart) => {
      add(stageId, part.french, translated[1][indexPart][0]);
      add(stageId, part.role, translated[1][indexPart][1]);
    });
  });
  sourceGuide.commonMistakes.forEach((mistake, index) => {
    const translated = guide.mistakes[index];
    if (!translated) throw new Error(`Missing A1 Japanese mistake: ${index}`);
    add(stageId, mistake.mistake, translated[0]);
    add(stageId, mistake.correction, translated[1]);
  });
  add(stageId, sourceGuide.memoryTip, guide.memoryTip);

  // Reuse the source-stage translations for wording, display stimuli, French
  // answer labels and drill explanations. The final stage may choose ANY of
  // these variants; no canonical exercise question is duplicated or modified.
  const conceptStage: Record<string, string> = {};
  for (const stageKey of Object.keys(STAGE_CONCEPTS) as (keyof typeof STAGE_CONCEPTS)[]) {
    for (const conceptId of GRAMMAR_STAGE_BY_ID[stageKey].conceptIds) {
      conceptStage[conceptId] ??= stageKey;
    }
  }
  const reviewScope = (GRAMMAR_COPY_BY_MODULE[stageId] ??= {});
  for (const slot of A1_REVIEW_SLOTS_JAPANESE) {
    for (const conceptId of slot.conceptIds) {
      const sourceStage = conceptStage[conceptId];
      const sourceDrills = GRAMMAR_PRACTICE_DRILLS[conceptId];
      if (!sourceDrills) throw new Error(`Unknown final-review concept: ${conceptId}`);
      if (conceptId === "honorific-si") {
        for (const drill of sourceDrills) {
          const translated = A1_REVIEW_HONORIFIC_JAPANESE[drill.id as keyof typeof A1_REVIEW_HONORIFIC_JAPANESE];
          if (!translated) throw new Error(`Missing A1 honorific copy: ${drill.id}`);
          add(stageId, drill.context, translated.context);
          add(stageId, drill.explanation, translated.explanation);
          add(stageId, drill.stimulus, undefined);
          // Canonical prompt strings can repeat: keep one stable Japanese
          // equivalent for each exact prefixed source prompt.
          const originalPrompt = `BILAN A1 · ${slot.family.toUpperCase()}\n${drill.prompt}`;
          if (!reviewScope[originalPrompt])
            add(stageId, originalPrompt, `A1総復習・${slot.japaneseFamily}\n${translated.prompt}`);
        }
        continue;
      }
      if (!sourceStage) throw new Error(`Missing source stage for A1 review: ${conceptId}`);
      const translations = JAPANESE_GRAMMAR_DRILLS[sourceStage as keyof typeof JAPANESE_GRAMMAR_DRILLS] as Record<string, {
        context?: string; prompt?: string; stimulus?: string; explanation: string; choices?: Readonly<Record<string,string>>;
      }>;
      const sourceStageCopy = GRAMMAR_COPY_BY_MODULE[sourceStage];
      for (const drill of sourceDrills) {
        const translated = translations[drill.id];
        if (!translated) throw new Error(`Missing reused A1 Japanese drill: ${sourceStage}/${drill.id}`);
        // For a shared canonical source string, use the first translation
        // consistently. The review scene and personalized feedback carry the
        // rule-specific nuance.
        const stableAdd = (src?: string, ja?: string) => {
          if (src && ja && !reviewScope[src]) add(stageId, src, ja);
        };
        stableAdd(drill.stimulus, translated.stimulus ?? sourceStageCopy?.[drill.stimulus]);
        stableAdd(drill.context, translated.context ?? (drill.context ? sourceStageCopy?.[drill.context] : undefined));
        stableAdd(drill.explanation, translated.explanation);
        for (const [source, japanese] of Object.entries(translated.choices ?? {}))
          stableAdd(source, japanese);
        const originalPrompt = `BILAN A1 · ${slot.family.toUpperCase()}\n${drill.prompt}`;
        const japanesePrompt = translated.prompt ?? sourceStageCopy?.[drill.prompt] ??
          "場面に合う形を選びましょう。";
        if (!reviewScope[originalPrompt])
          add(stageId, originalPrompt, `A1総復習・${slot.japaneseFamily}\n${japanesePrompt}`);
      }
    }
  }
  // Stage-one review can turn a previously multiple-choice question into an
  // ordering task, adding this French context without touching its answer.
  add(stageId, "Reconstitue une phrase neutre, sans placer de complément après le verbe.",
      "文末に述語を置き、余計な強調のない基本語順で文を組み立てましょう。");

  for (const [drillId, entry] of Object.entries(A1_REVIEW_COMPOSED_JAPANESE)) {
    for (const field of ["prompt", "context", "stimulus", "explanation"] as const)
      add(stageId, entry.source[field], entry.ja[field]);
    const slotIndex = ({
      "review-destination-order": 8, "review-transport-order": 8,
      "review-water-order": 13, "review-coffee-water-order": 13,
      "review-past-order": 19, "review-future-order": 19,
      "review-sequence-order": 21, "review-reason-order": 21,
    } as Record<string, number>)[drillId];
    const slot = A1_REVIEW_SLOTS_JAPANESE[slotIndex];
    if (!slot) throw new Error(`Missing A1 review slot for ${drillId}`);
    const originalPrompt = `BILAN A1 · ${slot.family.toUpperCase()}\n${entry.source.prompt}`;
    add(stageId, originalPrompt, `A1総復習・${slot.japaneseFamily}\n${entry.ja.prompt}`);
  }
}

// Saved questions keep their original French context, stimulus and explanation.
// Prompts already resolve by drill ID, including in the A1 review.
for (const [stage, source, japanese] of [
  ["sentence-structure", "Puisque la question indique déjà qui répond, 학교에 가요 suffit. 저는 학교에 가요. est grammatical, mais répète inutilement le sujet dans ce contexte.",
    JAPANESE_GRAMMAR_DRILLS["sentence-structure"]["subject-omission"].explanation],
  ["polite-register", "Pendant le déjeuner, tu parles de ce que tu manges maintenant à un collègue.",
    JAPANESE_GRAMMAR_DRILLS["polite-register"]["eat-daily"].context],
  ["introduce-topic", "Tu te présentes à une nouvelle connaissance : 'Quant à moi, je suis étudiant.",
    JAPANESE_GRAMMAR_DRILLS["introduce-topic"]["je-vowel"].context],
  ["introduce-topic", "Tu bois d’autres boissons, mais tu veux opposer explicitement le café, que tu ne bois pas.",
    JAPANESE_GRAMMAR_DRILLS["introduce-topic"]["coffee-vowel"].context],
  ["introduce-topic", "친구 finit par la voyelle ㅜ. Comme vous parlez déjà de ton ami, 친구는 한국 사람이에요 reprend ce thème ; 친구가 focaliserait plutôt « qui est coréen ? ».",
    JAPANESE_GRAMMAR_DRILLS["introduce-topic"]["friend-vowel"].explanation],
  ["demonstratives", "이 se place devant un nom proche de la personne qui parle : ce sac, dans ta main, est 이 가방. 그 ou 저 changeraient la distance désignée.",
    JAPANESE_GRAMMAR_DRILLS["demonstratives"]["this-bag"].explanation],
  ["demonstratives", "그 se place devant un nom proche de ton interlocutrice : les chaussures sont près de la vendeuse, donc 그 신발. 이 viserait près de toi, 저 loin de vous deux.",
    JAPANESE_GRAMMAR_DRILLS["demonstratives"]["that-shoes"].explanation],
  ["demonstratives", "저 est le déterminant à placer devant un nom éloigné des deux personnes : 저 건물. 저기 désignerait plutôt un endroit là-bas, pas directement ce bâtiment.",
    JAPANESE_GRAMMAR_DRILLS["demonstratives"]["far-building"].explanation],
  ["nominal-questions", "몇 명이에요? demande le nombre de personnes. 몇 signifie « combien » et précède 명, le compteur courant des personnes.",
    JAPANESE_GRAMMAR_DRILLS["nominal-questions"]["how-many-people"].explanation],
  ["nominal-questions", "표 몇 장이에요? porte sur le nombre de billets : 몇 est placé devant 장, le compteur utilisé ici pour les billets. Pour le prix, on demanderait plutôt 표 얼마예요?",
    JAPANESE_GRAMMAR_DRILLS["nominal-questions"]["how-many-tickets"].explanation],
  ["existence", "En regardant dehors, tu annonces simplement qu’il pleut maintenant, sans opposer la pluie à une autre météo.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["rain-vowel"].context],
  ["existence", "Quelqu’un demande « Qu’est-ce qui arrive ? ». Tu identifies le bus comme réponse nouvelle, sans le comparer à un autre véhicule.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["bus-vowel"].context],
  ["existence", "책 se termine par le 받침 ㄱ : 책이 있어요 annonce la présence d’un livre. 책은 있어요 pourrait signifier « quant au livre, il y en a », avec contraste.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["book-batchim"].explanation],
  ["existence", "Quelqu’un demande ce qui est disponible. Tu annonces pour la première fois qu’un livre est présent, sans opposer ce livre à d’autres objets.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["book-batchim"].context],
  ["existence", "On te demande précisément « Qui étudie le coréen ? ». Tu identifies ton ami comme réponse nouvelle, et non comme thème déjà connu.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["friend-vowel"].context],
  ["existence", "Au restaurant, tu demandes de façon neutre si un menu végétarien est proposé, sans présupposer qu’il manque.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["menu-available"].context],
  ["existence", "이건 커피가 아니에요 nie l’identité de la boisson : « ce n’est pas du café ». 커피가 없어요 parlerait plutôt de l’absence de café.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["identity-vs-existence"].explanation],
  ["existence", "On t’a servi une boisson dans un verre. Elle est bien présente, mais ce n’est pas du café : tu corriges son identité, pas sa disponibilité.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["identity-vs-existence"].context],
  ["locate-thing", "화장실은 2층에 있어요 situe les toilettes au deuxième étage. 2층으로 signifierait « vers le deuxième étage » avec un déplacement, pas leur position.",
    JAPANESE_GRAMMAR_DRILLS["locate-thing"]["floor-existence"].explanation],
  ["locate-thing", "Dans un magasin, un client demande où sont les toilettes. Elles se trouvent au deuxième étage ; tu donnes leur position, pas un itinéraire.",
    JAPANESE_GRAMMAR_DRILLS["locate-thing"]["floor-existence"].context],
  ["present-actions", "Tu expliques à une connaissance que tu étudies tous les jours, poliment et au présent.",
    JAPANESE_GRAMMAR_DRILLS["present-actions"]["study-present"].context],
  ["destination-and-time", "Tu attends à l’école. Une personne vient te rejoindre ici ; l’école est son point d’arrivée, pas son point de départ ni une limite de trajet.",
    JAPANESE_GRAMMAR_DRILLS["destination-and-time"]["school-destination"].context],
  ["destination-and-time", "아침 여덟 시에 일어나요 fixe le réveil à huit heures du matin. 여덟 시까지 일어나요 voudrait plutôt dire qu’on se lève au plus tard à huit heures.",
    JAPANESE_GRAMMAR_DRILLS["destination-and-time"]["morning-time"].explanation],
  ["possession", "친구의 가방이에요 signifie « c’est le sac de l’ami ». 의 relie le possesseur 친구 au nom possédé 가방 ; à l’oral, on peut aussi omettre 의 dans certains contextes.",
    JAPANESE_GRAMMAR_DRILLS["possession"]["friends-bag"].explanation],
  ["possession", "Tu expliques à qui appartient le sac : il est à un ami, et non à toi. Dans cet exercice, on demande explicitement la construction avec la particule possessive 의.",
    JAPANESE_GRAMMAR_DRILLS["possession"]["friends-bag"].context],
  ["information-questions", "화장실이 어디예요? demande où sont les toilettes : 어디 remplace un lieu inconnu. 언제 vise un moment, 왜 une raison et 어떻게 une manière ou un état, avec une construction adaptée.",
    JAPANESE_GRAMMAR_DRILLS["information-questions"]["where-toilet"].explanation],
  ["information-questions", "Dans un établissement, tu cherches les toilettes. Tu demandes leur emplacement, pas leur horaire, leur état ni la raison de leur présence.",
    JAPANESE_GRAMMAR_DRILLS["information-questions"]["where-toilet"].context],
  ["information-questions", "Ton ami a choisi de prendre un taxi plutôt que le métro. Tu veux comprendre sa raison, pas savoir où, quand ni comment il monte dedans.",
    JAPANESE_GRAMMAR_DRILLS["information-questions"]["why-taxi"].context],
  ["information-questions", "서울에 어떻게 가요? demande comment la personne se rend à Séoul, notamment par quel moyen. 언제 questionnerait le moment, 왜 la raison, et 어디 demanderait un autre lieu avec une formulation adaptée.",
    JAPANESE_GRAMMAR_DRILLS["information-questions"]["how-go"].explanation],
  ["simple-negation", "La forme courte volontaire est 안 마셔요.",
    JAPANESE_GRAMMAR_DRILLS["simple-negation"]["not-drink-choice"].explanation],
  ["simple-negation", "Décris le plat avec la forme négative courte étudiée.",
    JAPANESE_GRAMMAR_DRILLS["simple-negation"]["not-spicy-short"].context],
  ["simple-negation", "Le refus volontaire en négation courte se dit 안 사요.",
    JAPANESE_GRAMMAR_DRILLS["simple-negation"]["not-buy-choice"].explanation],
  ["simple-negation", "학생 possède un 받침 : la négation de la copule se construit avec 이 아니에요.",
    JAPANESE_GRAMMAR_DRILLS["simple-negation"]["not-student"].explanation],
  ["simple-negation", "제 가방이 아니에요. nie l’identité ; 없어요 exprimerait l’absence du sac.",
    JAPANESE_GRAMMAR_DRILLS["simple-negation"]["absence-vs-identity"].explanation],
  ["request-item", "물 주세요. signifie « De l’eau, s’il vous plaît ». 주세요 sert à demander la boisson ; 마셔 주세요 et 마시세요 demandent de la boire.",
    JAPANESE_GRAMMAR_DRILLS["request-item"]["water-item"].explanation],
  ["request-item", "봉투 주세요. demande directement un sac. 봉투 있어요? vérifie sa disponibilité, 봉투 보여 주세요. demande à en voir un et 봉투 필요해요. exprime un besoin.",
    JAPANESE_GRAMMAR_DRILLS["request-item"]["bag-direct"].explanation],
  ["request-item", "Tu passes commande au café. Tu veux que le serveur t’apporte une boisson, avec une demande légèrement adoucie.",
    JAPANESE_GRAMMAR_DRILLS["request-item"]["item-request-softened"].context],
  ["request-quantity", "한 잔 exprime la quantité d’une tasse. 첫 잔 serait grammatical pour parler de la première tasse d’une série, nuance exclue ici.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["one-cup"].explanation],
  ["request-quantity", "Dans une suite de comptage sans nom ni classificateur, 셋 signifie « trois » ; 세 s’emploie devant un compteur, 삼 est sino-coréen et 세 번째 signifie « troisième ».",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["standalone-three-context"].explanation],
  ["request-quantity", "Le café est servi dans une tasse et tu veux compter cette tasse, pas une unité de produit générique.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["coffee-cup"].context],
  ["request-quantity", "표 두 장 주세요. demande deux billets. 표 두 개 est possible pour deux unités de produit ; mais des billets considérés comme objets plats prennent plus précisément 장.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["ticket-count"].explanation],
  ["request-quantity", "Tu comptes les billets comme des objets plats, et non comme de simples unités génériques.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["ticket-count"].context],
  ["request-quantity", "사과 세 개 주세요. commande trois pommes. 개 compte des fruits comme unités ; 명 compterait des personnes, 잔 des verres et 장 des objets plats.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["apple-count"].explanation],
  ["request-quantity", "삼겹살 2인분 주세요. demande deux portions de samgyeopsal. 인분 compte les portions par personne : contrairement à 한 잔 ou 두 명, 2인분 se lit avec le nombre sino-coréen 이.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["portion-count"].explanation],
  ["request-quantity", "Au restaurant, tu demandes deux portions de samgyeopsal, chacune prévue pour une personne. Le chiffre 2 se lit 이 devant 인분.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["portion-count"].context],
  ["sino-number-contexts", "Tu consultes un calendrier coréen. Tu cherches le mois de mars, ni une durée de trois mois ni une date du mois.",
    JAPANESE_GRAMMAR_DRILLS["sino-number-contexts"]["month-march"].context],
  ["coordinate-items", "친구랑 가요. signifie « J’y vais avec un ami ». 친구 finit par une voyelle : on utilise 랑. 친구가 가요. dirait que l’ami y va lui-même.",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["friend-with-context"].explanation],
  ["choose-alternative", "빵이나 케이크를 먹어요. exprime le choix entre deux aliments. 빵 se termine par une consonne finale (ㅇ) : le connecteur prend la forme 이나 ; 하고 ajouterait les deux et 만 limiterait au pain.",
    JAPANESE_GRAMMAR_DRILLS["choose-alternative"]["bread-or-cake-batchim"].explanation],
  ["choose-alternative", "Je vais en bus ou en métro.",
    JAPANESE_GRAMMAR_DRILLS["choose-alternative"]["bus-or-subway-choice"].stimulus],
  ["sentence-structure", "On te demande « Où allez-vous ? ». Réponds naturellement sans répéter « je » : la personne qui parle est déjà connue.",
    JAPANESE_GRAMMAR_DRILLS["sentence-structure"]["subject-omission"].context],
  ["introduce-topic", "Tu te reposes aujourd’hui, contrairement aux autres jours : tu mets précisément aujourd’hui en contraste.",
    JAPANESE_GRAMMAR_DRILLS["introduce-topic"]["today-batchim"].context],
  ["introduce-topic", "Vous parlez déjà de ton ami : tu précises simplement qu’il est coréen, sans répondre à « qui est coréen ? ».",
    JAPANESE_GRAMMAR_DRILLS["introduce-topic"]["friend-vowel"].context],
  ["existence", "버스 finit par une voyelle : 버스가 와요 répond naturellement à « qu’est-ce qui arrive ? ». 버스는 와요 ferait du bus un thème ou marquerait un contraste.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["bus-vowel"].explanation],
  ["existence", "친구 se termine par une voyelle : 친구가 한국어를 공부해요 répond directement à « qui étudie ? ». 친구는 serait grammatical si ton ami était le thème déjà connu.",
    JAPANESE_GRAMMAR_DRILLS["existence"]["friend-vowel"].explanation],
  ["present-actions", "먹다 donne 먹어요 au présent poli courant : le radical 먹- contient ㅓ, donc il prend -어요. 먹었어요 indique le passé et 먹을 거예요 le futur.",
    JAPANESE_GRAMMAR_DRILLS["present-actions"]["eat-present"].explanation],
  ["present-actions", "À table, tu dis à une connaissance ce que tu manges maintenant, au présent et poliment, sans évoquer hier ni demain.",
    JAPANESE_GRAMMAR_DRILLS["present-actions"]["eat-present"].context],
  ["present-actions", "가다 donne 가요 au présent poli courant : 가- suivi de -아요 se contracte en 가요. 갔어요 est au passé et 갈 거예요 au futur.",
    JAPANESE_GRAMMAR_DRILLS["present-actions"]["go-present"].explanation],
  ["present-actions", "마시다 devient 마셔요 : le radical 마시- prend -어요 et ㅣ + ㅓ se contracte en ㅕ. 마셨어요 indique le passé et 마실 거예요 le futur.",
    JAPANESE_GRAMMAR_DRILLS["present-actions"]["drink-present"].explanation],
  ["present-actions", "공부하다 donne 공부해요 au présent poli courant : 하다 se conjugue en 해요. 공부했어요 désigne le passé et 공부할 거예요 le futur.",
    JAPANESE_GRAMMAR_DRILLS["present-actions"]["study-present"].explanation],
  ["present-actions", "읽다 donne 읽어요 au présent poli courant : la dernière voyelle du radical est ㅣ, donc la terminaison est -어요. 읽었어요 est au passé et 읽을 거예요 au futur.",
    JAPANESE_GRAMMAR_DRILLS["present-actions"]["read-present"].explanation],
  ["object-actions", "책을 읽어요 indique ce que tu lis. 책 finit par le 받침 ㄱ, donc l’objet direct prend 을. 책은 읽어요 est possible si tu mets le livre en thème ou en contraste.",
    JAPANESE_GRAMMAR_DRILLS["object-actions"]["book-batchim"].explanation],
  ["object-actions", "Une connaissance te demande « Que lis-tu ? ». Tu réponds que tu lis un livre, sans opposer le livre à d’autres choses.",
    JAPANESE_GRAMMAR_DRILLS["object-actions"]["book-batchim"].context],
  ["object-actions", "Une connaissance te demande « Que bois-tu ? ». Tu réponds que tu bois du café, sans le comparer à d’autres boissons.",
    JAPANESE_GRAMMAR_DRILLS["object-actions"]["coffee-vowel"].context],
  ["object-actions", "Une connaissance te demande « Qu’étudies-tu ? ». Tu réponds « le coréen », sans le comparer à d’autres langues.",
    JAPANESE_GRAMMAR_DRILLS["object-actions"]["korean-vowel"].context],
  ["object-actions", "Une connaissance te demande « Que regardes-tu ? ». Tu réponds que tu regardes un film, sans le comparer à d’autres contenus.",
    JAPANESE_GRAMMAR_DRILLS["object-actions"]["film-vowel"].context],
  ["action-location", "카페에서 공부해요 signifie « j’étudie au café ». 에서 situe l’action d’étudier ; 에 servirait plutôt à situer quelqu’un avec 있어요.",
    JAPANESE_GRAMMAR_DRILLS["action-location"]["cafe-action"].explanation],
  ["action-location", "On te demande où est ton ami : il se trouve déjà à l’école, sans indication d’activité ni de déplacement.",
    JAPANESE_GRAMMAR_DRILLS["action-location"]["school-static"].context],
  ["action-location", "도서관에 있어요 indique que le livre se trouve à la bibliothèque. Pour cette position avec 있어요, utilise 에, pas le 에서 d’une action sur place.",
    JAPANESE_GRAMMAR_DRILLS["action-location"]["library-static"].explanation],
  ["action-location", "On te demande où est un livre : il se trouve déjà à la bibliothèque. Tu ne décris ni lecture ni déplacement.",
    JAPANESE_GRAMMAR_DRILLS["action-location"]["library-static"].context],
  ["destination-and-time", "서울에 가요 situe Séoul comme destination. 서울에서 가요 pourrait décrire un départ depuis Séoul, mais ce n’est pas le sens demandé ; 에 désigne ici le lieu vers lequel on va.",
    JAPANESE_GRAMMAR_DRILLS["destination-and-time"]["seoul-destination"].explanation],
  ["destination-and-time", "두 시에 친구를 만나요 fixe la rencontre à deux heures précises. 두 시부터 situerait plutôt le début d’une période, pas l’heure ponctuelle du rendez-vous.",
    JAPANESE_GRAMMAR_DRILLS["destination-and-time"]["two-time"].explanation],
  ["destination-and-time", "Ton départ est prévu lundi. Tu précises le jour de cet événement, et non le début d’une période de départs.",
    JAPANESE_GRAMMAR_DRILLS["destination-and-time"]["monday-time"].context],
  ["possession", "Tu présentes ton propre billet à un contrôleur que tu ne connais pas. Tu veux dire poliment « c’est mon billet », pas désigner un billet éloigné.",
    JAPANESE_GRAMMAR_DRILLS["possession"]["my-ticket-employee"].context],
  ["possession", "Tu te présentes à un professeur qui ne te connaît pas. Tu donnes ton propre prénom dans une conversation polie, sans parler familièrement.",
    JAPANESE_GRAMMAR_DRILLS["possession"]["my-name-professor"].context],
  ["information-questions", "기차가 언제 와요? demande à quel moment le train arrive. 어디 viserait son lieu d’arrivée, 왜 la raison de sa venue et 어떻게 sa manière de venir.",
    JAPANESE_GRAMMAR_DRILLS["information-questions"]["when-train"].explanation],
  ["information-questions", "À la gare, tu connais déjà le quai d’arrivée, mais tu ne sais pas à quelle heure le train arrive. Tu demandes le moment, pas la destination ou la cause.",
    JAPANESE_GRAMMAR_DRILLS["information-questions"]["when-train"].context],
  ["information-questions", "Dans un magasin, tu montres un article à la vendeuse. Tu veux connaître son prix, pas son emplacement, sa date ni sa catégorie.",
    JAPANESE_GRAMMAR_DRILLS["information-questions"]["how-much-item"].context],
  ["simple-negation", "« Ce n’est pas mon sac. »",
    JAPANESE_GRAMMAR_DRILLS["simple-negation"]["absence-vs-identity"].stimulus],
  ["request-item", "영수증 주세요. demande qu’on te remette le reçu ; 보여 주세요 demanderait seulement de te le montrer et 보세요 invite l’autre à le regarder.",
    JAPANESE_GRAMMAR_DRILLS["request-item"]["receipt-item"].explanation],
  ["request-item", "« 아이스 아메리카노 주세요. » signifie « Un americano glacé, s’il vous plaît. ». C’est une commande, pas une question de disponibilité ni une demande de boire.",
    JAPANESE_GRAMMAR_DRILLS["request-item"]["iced-americano-meaning"].explanation],
  ["request-item", "커피 좀 주세요. commande directement du café. 좀 adoucit la demande, sans être obligatoire : 커피 주세요. est également correct.",
    JAPANESE_GRAMMAR_DRILLS["request-item"]["item-request-softened"].explanation],
  ["request-quantity", "커피 한 잔 주세요. demande une tasse de café. 한 개 peut aussi compter un produit, mais ici tu comptes la boisson servie en tasse : 잔 est le classificateur précis.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["coffee-cup"].explanation],
  ["request-quantity", "두 명이에요. signifie « Nous sommes deux » dans ce contexte : 명 compte les personnes. 개 compterait des unités, 잔 des tasses et 장 des objets plats.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["people-count-phrase"].explanation],
  ["request-quantity", "Au restaurant, le serveur demande combien de personnes composent ton groupe.",
    JAPANESE_GRAMMAR_DRILLS["request-quantity"]["people-count-phrase"].context],
  ["sino-number-contexts", "십 분 후에 출발해요. signifie « On part dans dix minutes ». 분, l’unité des minutes, prend les nombres sino-coréens : 십 = 10, 구 = 9 et 십일 = 11.",
    JAPANESE_GRAMMAR_DRILLS["sino-number-contexts"]["duration-ten-minutes"].explanation],
  ["coordinate-items", "커피하고 케이크 주세요. commande les deux produits : 하고 signifie « et ». 커피나 케이크 propose une alternative, tandis que 만 limite la commande à un seul produit.",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["coffee-and-cake-direct"].explanation],
  ["coordinate-items", "Au café, tu commandes deux produits à la fois : un café et un gâteau, sans demander au serveur de choisir.",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["coffee-and-cake-direct"].context],
  ["coordinate-items", "빵하고 우유 주세요. demande du pain et du lait ensemble. Après 빵, 하고 relie les deux noms ; 이나 voudrait dire « ou », et 만 « seulement ».",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["bread-milk-order"].explanation],
  ["coordinate-items", "À la caisse, tu veux repartir avec les deux produits, du pain et du lait, pas choisir entre eux.",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["bread-milk-order"].context],
  ["coordinate-items", "학생이랑 가요. signifie « J’y vais avec un étudiant ». 학생 finit par le 받침 ㅇ : on ajoute 이랑. 학생이 가요. voudrait dire « L’étudiant y va ».",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["student-with-context"].explanation],
  ["coordinate-items", "Tu te rends à une activité avec un étudiant. Tu y vas toi-même, accompagné de cette personne.",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["student-with-context"].context],
  ["coordinate-items", "밥이랑 국 주세요. commande du riz et de la soupe ensemble. 밥 finit par une consonne, donc 이랑 relie les deux produits ; 이나 marquerait « ou » et 만 « seulement ».",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["rice-soup-order"].explanation],
  ["coordinate-items", "Au restaurant, tu commandes les deux accompagnements : du riz et de la soupe, sans choisir l’un à la place de l’autre.",
    JAPANESE_GRAMMAR_DRILLS["coordinate-items"]["rice-soup-order"].context],
  ["choose-alternative", "버스나 지하철로 가요. présente deux moyens possibles pour le trajet. 버스 finit par une voyelle, donc 나 indique « ou ». 만 limite à un seul moyen ; 하고 réunit les deux moyens.",
    JAPANESE_GRAMMAR_DRILLS["choose-alternative"]["bus-or-subway-choice"].explanation],
  ["choose-alternative", "물이나 차를 마셔요. présente une alternative entre deux boissons. 물 finit par le 받침 ㄹ, donc 이나 exprime « ou » ; 하고 signifierait « et » et 만 « seulement ».",
    JAPANESE_GRAMMAR_DRILLS["choose-alternative"]["water-or-tea-choice"].explanation],
  ["choose-alternative", "Tu demandes à quelqu’un s’il part maintenant ou s’il reste à la maison. Ce sont deux questions complètes, et tu veux qu’il choisisse l’une des deux possibilités.",
    JAPANESE_GRAMMAR_DRILLS["choose-alternative"]["two-complete-questions"].context],
] as const) {
  add(stage, source, japanese);
  add("a1-validation", source, japanese);
}

export function grammarCopyId(module: string, sourceText: string): string {
  return `${module}__${encodeURIComponent(sourceText).replace(/\./gu, "%2E")}`;
}

function buildGrammarContent(locale: "fr" | "ja"): LocalizedModule {
  const content: Record<string, Record<string, string>> = {};
  for (const [module, entries] of Object.entries(GRAMMAR_COPY_BY_MODULE)) {
    for (const [sourceText, japanese] of Object.entries(entries)) {
      content[grammarCopyId(module, sourceText)] = {
        text: locale === "fr" ? sourceText : japanese,
      };
    }
  }
  return content;
}
export const frenchGrammarContent = buildGrammarContent("fr");
export const japaneseGrammarContent = buildGrammarContent("ja");
