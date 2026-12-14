import CountingImmersionScreen from "../../../components/comptage/CountingImmersionScreen";

const COLORS = {
  nativeCyan: "#22D3EE",
  indigoDeep: "#4F46E5",
  softViolet: "#A78BFA",
};

// ----------------------------------------------
// DESIGN SYSTEM — NATIVE ROOTS EDITION
// ----------------------------------------------

const CAFE_AUDIO = {
  message1: require("../../../assets/audio/comptage/Nombres de base/Au café/Dialogue/01 - 아메리카노 세 잔 주세요.mp3"),
  message2: require("../../../assets/audio/comptage/Nombres de base/Au café/Dialogue/02 - 네, 세 잔 확인했습니다.mp3"),
  message3: require("../../../assets/audio/comptage/Nombres de base/Au café/Dialogue/03 - 그리고 케이크 두 조각도 주세요.mp3"),
  message4: require("../../../assets/audio/comptage/Nombres de base/Au café/Dialogue/04 - 네, 음료 세 잔이랑 케이크 두 조각 맞죠.mp3"),
  toolbox1: require("../../../assets/audio/comptage/Nombres de base/Au café/Expressions/하나, 둘, 셋__e3e23cd6f502.mp3"),
  toolbox2: require("../../../assets/audio/comptage/Nombres de base/Au café/Expressions/넷, 다섯, 여섯__c2b91240ff81.mp3"),
  toolbox3: require("../../../assets/audio/comptage/Nombres de base/Au café/Expressions/한 잔, 두 잔__07527a353843.mp3"),
  toolbox4: require("../../../assets/audio/comptage/Nombres de base/Au café/Expressions/세 잔__49146ee31c89.mp3"),
  toolbox5: require("../../../assets/audio/comptage/Nombres de base/Au café/Expressions/두 조각__7878f0eda305.mp3"),
  toolbox6: require("../../../assets/audio/comptage/Nombres de base/Au café/Expressions/네 잔__3499a466d7db.mp3"),
  toolbox7: require("../../../assets/audio/comptage/Nombres de base/Au café/Expressions/다섯 개__b433e07b2c1f.mp3"),
};

const ENTRAINEMENT_AUDIO = {
  message1: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Dialogue/01 - 여덟, 아홉, 열! 마지막 하나 더!.mp3"),
  message2: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Dialogue/02 - 하나... 둘... 너무 힘들어요!.mp3"),
  message3: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Dialogue/03 - 세 번만 더 할게요. 셋, 넷, 다섯!.mp3"),
  message4: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Dialogue/04 - 좋아요, 마지막 하나 더 할게요.mp3"),
  toolbox1: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Expressions/여덟, 아홉, 열__5583e689e464.mp3"),
  toolbox2: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Expressions/하나 더__fc7ed2c12096.mp3"),
  toolbox3: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Expressions/다섯, 여섯, 일곱__17062cdf632d.mp3"),
  toolbox4: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Expressions/셋게만 더__4406ca5eaecd.mp3"),
  toolbox5: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Expressions/열 번__c9cccdd84e0f.mp3"),
  toolbox6: require("../../../assets/audio/comptage/Nombres de base/Entraînement/Expressions/마지막__c9cd045fe7ff.mp3"),
};

const ANNIVERSAIRE_AUDIO = {
  message1: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Dialogue/01 - 올해 몇 살이 됐어요.mp3"),
  message2: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Dialogue/02 - 스무 살이 됐어요. 아직 어려요!.mp3"),
  message3: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Dialogue/03 - 케이크에 초 스무 개 꽂을까요.mp3"),
  message4: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Dialogue/04 - 네, 스무 개면 충분해요!.mp3"),
  toolbox1: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Expressions/스무 살__e65078b88c11.mp3"),
  toolbox2: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Expressions/서른, 마흔__1dce5eccdfc6.mp3"),
  toolbox3: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Expressions/몇 살__c79aed0039e7.mp3"),
  toolbox4: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Expressions/초 스무 개__4e1b4786faa8.mp3"),
  toolbox5: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Expressions/어려요__24fdc735f607.mp3"),
  toolbox6: require("../../../assets/audio/comptage/Nombres de base/L’anniversaire/Expressions/됐어요__02fd3ef1fd0e.mp3"),
};

const SCENES = [
  {
    id: "cafe",
    title: "Au café",
    koreanTitle: "카페에서 (Café-eseo)",
    description: "Compter les articles lors d'une commande de groupe.",
    accent: COLORS.nativeCyan,
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    dialogue: [
      {
        char: "Moi",
        kr: "아메리카노 세 잔 주세요.",
        fr: "Donnez-moi trois (set) americanos s'il vous plaît.",
        audio: CAFE_AUDIO.message1,
      },
      {
        char: "Barista",
        kr: "네, 세 잔 확인했습니다.",
        fr: "D'accord, trois (set) verres confirmés.",
        audio: CAFE_AUDIO.message2,
      },
      {
        char: "Moi",
        kr: "그리고 케이크 두 조각도 주세요.",
        fr: "Et deux parts de gâteau aussi, s'il vous plaît.",
        audio: CAFE_AUDIO.message3,
      },
      {
        char: "Barista",
        kr: "네, 음료 세 잔이랑 케이크 두 조각 맞죠?",
        fr: "Très bien, trois boissons et deux parts de gâteau, c'est bien ça ?",
        audio: CAFE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "하나, 둘, 셋",
        rom: "Hana, Dul, Set",
        mean: "1, 2, 3",
        context: "Les bases du système natif pour les petits objets.",
        audio: CAFE_AUDIO.toolbox1,
      },
      {
        word: "넷, 다섯, 여섯",
        rom: "Net, Tasot, Yosot",
        mean: "4, 5, 6",
        context: "Suite des nombres natifs utiles pour compter au café.",
        audio: CAFE_AUDIO.toolbox2,
      },
      {
        word: "한 잔, 두 잔",
        rom: "Han jan, Tu jan",
        mean: "Un verre, deux verres",
        context: "Formes naturelles avec le classificateur des boissons.",
        audio: CAFE_AUDIO.toolbox3,
      },
      {
        word: "세 잔",
        rom: "Se-jan",
        mean: "Trois verres",
        context: "Notez comment 'Set' devient 'Se' devant un classificateur.",
        audio: CAFE_AUDIO.toolbox4,
      },

      {
        word: "두 조각",
        rom: "Du jogak",
        mean: "Deux parts",
        context: "Classificateur naturel pour les parts de gâteau ou de pizza.",
        audio: CAFE_AUDIO.toolbox5,
      },
      {
        word: "네 잔",
        rom: "Ne jan",
        mean: "Quatre verres",
        context: "Net devient Ne devant un classificateur comme 'jan'.",
        audio: CAFE_AUDIO.toolbox6,
      },
      {
        word: "다섯 개",
        rom: "Daseot gae",
        mean: "Cinq unités",
        context: "Gae est le classificateur passe-partout pour les objets.",
        audio: CAFE_AUDIO.toolbox7,
      },
    ],
  },
  {
    id: "workout",
    title: "Entraînement",
    koreanTitle: "운동 (Undong)",
    description: "Le rythme du comptage de 1 à 10 dans un parc de Séoul.",
    accent: COLORS.softViolet,
    image:
      "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=80",
    dialogue: [
      {
        char: "Coach",
        kr: "여덟, 아홉, 열! 마지막 하나 더!",
        fr: "Huit, neuf, dix ! Un dernier de plus !",
        audio: ENTRAINEMENT_AUDIO.message1,
      },
      {
        char: "Moi",
        kr: "하나... 둘... 너무 힘들어요!",
        fr: "Un... deux... c'est trop dur !",
        audio: ENTRAINEMENT_AUDIO.message2,
      },
      {
        char: "Coach",
        kr: "세 번만 더 할게요. 셋, 넷, 다섯!",
        fr: "On en fait seulement trois fois de plus. Trois, quatre, cinq !",
        audio: ENTRAINEMENT_AUDIO.message3,
      },
      {
        char: "Moi",
        kr: "좋아요, 마지막 하나 더 할게요.",
        fr: "D'accord, j'en fais un dernier de plus.",
        audio: ENTRAINEMENT_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "여덟, 아홉, 열",
        rom: "Yeodeol, Ahop, Yeol",
        mean: "8, 9, 10",
        context: "Fin de la série numérique de base.",
        audio: ENTRAINEMENT_AUDIO.toolbox1,
      },
      {
        word: "하나 더",
        rom: "Hana deo",
        mean: "Un de plus",
        context: "La phrase redoutée (ou motivante) du coach.",
        audio: ENTRAINEMENT_AUDIO.toolbox2,
      },
      {
        word: "다섯, 여섯, 일곱",
        rom: "Daseot, Yeoseot, Ilgob",
        mean: "5, 6, 7",
        context:
          "le 't' final ne doit pas être prononcé, il est à peine perceptible",
        audio: ENTRAINEMENT_AUDIO.toolbox3,
      },
      {
        word: "셋게만 더",
        rom: "Set-ge-man deo",
        mean: "Seulement trois de plus",
        context: "Très utile pour motiver ou négocier un dernier effort.",
        audio: ENTRAINEMENT_AUDIO.toolbox4,
      },
      {
        word: "열 번",
        rom: "Yeol beon",
        mean: "Dix fois",
        context: "Beon compte les répétitions d'un exercice ou d'une action.",
        audio: ENTRAINEMENT_AUDIO.toolbox5,
      },
      {
        word: "마지막",
        rom: "Majimak",
        mean: "Dernier",
        context: "Annonce la fin d'une série ou d'un entraînement.",
        audio: ENTRAINEMENT_AUDIO.toolbox6,
      },
    ],
  },
  {
    id: "birthday",
    title: "L’anniversaire",
    koreanTitle: "생일 (Saeng-il)",
    description: "Exprimer l'âge lors d'une fête entre amis.",
    accent: COLORS.indigoDeep,
    image:
      "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&w=800&q=80",
    dialogue: [
      {
        char: "Ami",
        kr: "올해 몇 살이 됐어요?",
        fr: "Quel âge as-tu eu cette année ?",
        audio: ANNIVERSAIRE_AUDIO.message1,
      },
      {
        char: "Moi",
        kr: "스무 살이 됐어요. 아직 어려요!",
        fr: "J'ai eu vingt (seumu) ans. Je suis encore jeune !",
        audio: ANNIVERSAIRE_AUDIO.message2,
      },
      {
        char: "Ami",
        kr: "케이크에 초 스무 개 꽂을까요?",
        fr: "On met vingt bougies sur le gâteau ?",
        audio: ANNIVERSAIRE_AUDIO.message3,
      },
      {
        char: "Moi",
        kr: "네, 스무 개면 충분해요!",
        fr: "Oui, vingt, c'est largement suffisant !",
        audio: ANNIVERSAIRE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "스무 살",
        rom: "Seumu-sal",
        mean: "20 ans",
        context: "Passage à l'âge adulte. 'Seumeul' devient 'Seumu'.",
        audio: ANNIVERSAIRE_AUDIO.toolbox1,
      },
      {
        word: "서른, 마흔",
        rom: "Seoreun, Maheun",
        mean: "30, 40",
        context: "Les dizaines en natif (jusqu'à 99).",
        audio: ANNIVERSAIRE_AUDIO.toolbox2,
      },
      {
        word: "몇 살?",
        rom: "Myeot sal?",
        mean: "Quel âge",
        context: "Toujours utiliser le système natif pour l'âge.",
        audio: ANNIVERSAIRE_AUDIO.toolbox3,
      },
      {
        word: "초 스무 개",
        rom: "Cho seumu gae",
        mean: "Vingt bougies",
        context: "Pour parler du nombre de bougies sur un gâteau.",
        audio: ANNIVERSAIRE_AUDIO.toolbox4,
      },
      {
        word: "어려요",
        rom: "Eoryeoyo",
        mean: "Être jeune",
        context: "Réponse légère quand on parle de son âge.",
        audio: ANNIVERSAIRE_AUDIO.toolbox5,
      },
      {
        word: "됐어요",
        rom: "Dwaesseoyo",
        mean: "Avoir atteint / devenir",
        context: "Se combine avec l'âge pour dire 'j'ai eu ... ans'.",
        audio: ANNIVERSAIRE_AUDIO.toolbox6,
      },
    ],
  },
];

export default function NativeNumbersImmersion() {
  return (
    <CountingImmersionScreen
      scenes={SCENES}
      backLabel="SYSTÈME NATIF"
      badgeLabel="CORÉEN NATIF"
      toolboxTitle="Expressions clés"
    />
  );
}
