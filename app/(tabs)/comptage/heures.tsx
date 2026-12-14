import CountingImmersionScreen from "../../../components/comptage/CountingImmersionScreen";

const COLORS = {
  electricPurple: "#A855F7",
  nightBlue: "#3B82F6",
  twilightPink: "#E879F9",
};

// ──────────────────────────────────────────────
// DESIGN SYSTEM — NEON TWILIGHT EDITION
// ──────────────────────────────────────────────

type CountingAudioSet = {
  messages: number[];
  toolbox: (number | undefined)[];
};

const withSceneAudio = (scenes: any[], audioSets: CountingAudioSet[]) =>
  scenes.map((scene, sceneIndex) => {
    const audioSet = audioSets[sceneIndex];

    if (!audioSet) return scene;

    return {
      ...scene,
      dialogue: scene.dialogue.map((line: any, index: number) => ({
        ...line,
        ...(audioSet.messages[index]
          ? { audio: audioSet.messages[index] }
          : {}),
      })),
      expressions: scene.expressions.map((expression: any, index: number) => ({
        ...expression,
        ...(audioSet.toolbox[index] ? { audio: audioSet.toolbox[index] } : {}),
      })),
    };
  });

const HEURE_RDV_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Dialogue/01 - 우리 몇 시에 만날까요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Dialogue/02 - 일곱 시 삼십분에 봐요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Dialogue/03 - 그럼 강남역 몇 번 출구예요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Dialogue/04 - 이 번 출구에서 일곱 시 반에 만나요.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Expressions/시 - 분__7cf22aea958e.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Expressions/일곱 시__47f44e69189b.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Expressions/삼십분 - 반__d14a43f3698f.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Expressions/일곱 시 반__54dd9be864dc.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Expressions/몇 번 출구__4e2c0209af34.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le rendez-vous/Expressions/이 번 출구__1c8ee844ce9f.mp3"),
  ],
};

const DERNIER_METRO_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Dialogue/01 - 막차가 몇 시예요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Dialogue/02 - 밤 열두 시 십오 분에 끊겨요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Dialogue/03 - 그럼 열한 시 오십 분까지 타야겠네요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Dialogue/04 - 네, 십 분 전에 오시면 안전해요.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Expressions/열두 시__74c5686d86f8.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Expressions/십오 분__c031baed648a.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Expressions/오전 - 오후__2a3dedd12120.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Expressions/막차__2246930b832d.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Expressions/열한 시 오십 분__3691d4752f3f.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/Le dernier métro/Expressions/십 분 전__98e8d4462338.mp3"),
  ],
};

const AUBE_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Dialogue/01 - 지금 몇 시예요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Dialogue/02 - 새벽 다섯 시 사십오 분이에요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Dialogue/03 - 여섯 시 전에 한강에 도착할 수 있어요.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Dialogue/04 - 네, 지금 출발하면 다섯 시 오십오 분쯤 도착해요.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Expressions/다섯 시__a538a92eb42b.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Expressions/사십오 분__f2b97d440995.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Expressions/새벽__b3142f5a78b3.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Expressions/여섯 시 전__fd0fbe7d1e9a.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Expressions/다섯 시 오십오 분__cf31bd416ba0.mp3"),
    require("../../../assets/audio/comptage/Heures et minutes/L’aube à Séoul/Expressions/도착하다__c4303b209b4c.mp3"),
  ],
};

const SCENES = withSceneAudio(
  [
    {
      id: "appointment",
      title: "Le rendez-vous",
      koreanTitle: "약속 시간 (Yaksok Sigan)",
      description: "Fixer l'heure exacte d'une rencontre à la station Gangnam.",
      accent: COLORS.electricPurple,
      image:
        "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Amie",
          kr: "우리 몇 시에 만날까요?",
          fr: "À quelle heure nous voyons-nous ?",
        },
        {
          char: "Moi",
          kr: "일곱 시 삼십분에 봐요.",
          fr: "Voyons-nous à 7h30 (Ilgop-si Sam-sip-bun).",
        },
        {
          char: "Amie",
          kr: "그럼 강남역 몇 번 출구예요?",
          fr: "Alors, quelle sortie de la station Gangnam ?",
        },
        {
          char: "Moi",
          kr: "이 번 출구에서 일곱 시 반에 만나요.",
          fr: "Rendez-vous à 7h30 à la sortie 2.",
        },
      ],
      expressions: [
        {
          word: "시 / 분",
          rom: "Si / Bun",
          mean: "Heure / Minute",
          context: "Si (Natif) pour l'heure, Bun (Sino) pour la minute.",
        },
        {
          word: "일곱 시",
          rom: "Ilgop-si",
          mean: "7 heures",
          context: "Utilise le système natif (Hana, Dul, Set...).",
        },
        {
          word: "삼십분 / 반",
          rom: "Sam-sip-bun / Ban",
          mean: "30 minutes / Demi",
          context: "Utilise le système sino (Il, I, Sam...).",
        },
        {
          word: "일곱 시 반",
          rom: "Ilgop si ban",
          mean: "7h30",
          context: "Forme orale plus naturelle que 'sam-sip-bun'.",
        },
        {
          word: "몇 번 출구",
          rom: "Myeot beon chulgu",
          mean: "Quelle sortie",
          context: "Indispensable pour se retrouver dans le métro.",
        },
        {
          word: "이 번 출구",
          rom: "I beon chulgu",
          mean: "Sortie 2",
          context: "Les numéros de sortie utilisent le sino-coréen.",
        },
      ],
    },
    {
      id: "last-train",
      title: "Le dernier métro",
      koreanTitle: "막차 시간 (Mak-cha)",
      description:
        "Vérifier l'heure du dernier train pour ne pas rester bloqué.",
      accent: COLORS.nightBlue,
      image:
        "https://images.unsplash.com/photo-1494883441020-00d72bd1f3b3?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Moi",
          kr: "막차가 몇 시예요?",
          fr: "C'est à quelle heure le dernier train ?",
        },
        {
          char: "Agent",
          kr: "밤 열두 시 십오 분에 끊겨요.",
          fr: "Il s'arrête à minuit 15 (Yeol-du-si Sip-oh-bun).",
        },
        {
          char: "Moi",
          kr: "그럼 열한 시 오십 분까지 타야겠네요.",
          fr: "Alors je devrais le prendre avant 23h50.",
        },
        {
          char: "Agent",
          kr: "네, 십 분 전에 오시면 안전해요.",
          fr: "Oui, si vous arrivez dix minutes avant, c'est plus sûr.",
        },
      ],
      expressions: [
        {
          word: "열두 시",
          rom: "Yeol-du-si",
          mean: "12 heures (Minuit/Midi)",
          context: "Yeol-dul devient Yeol-du devant 'Si'.",
        },
        {
          word: "십오 분",
          rom: "Sip-oh-bun",
          mean: "15 minutes",
          context: "Comptage sino-coréen classique.",
        },
        {
          word: "오전 / 오후",
          rom: "Ojeon / Ohu",
          mean: "AM / PM",
          context: "Placé avant l'heure pour préciser le moment de la journée.",
        },
        {
          word: "막차",
          rom: "Makcha",
          mean: "Dernier train",
          context: "Mot vital pour rentrer tard à Séoul.",
        },
        {
          word: "열한 시 오십 분",
          rom: "Yeolhan si o-sip bun",
          mean: "23h50",
          context: "Heure native + minutes sino-coréennes.",
        },
        {
          word: "십 분 전",
          rom: "Sip bun jeon",
          mean: "Dix minutes avant",
          context: "Jeon indique 'avant' dans une expression temporelle.",
        },
      ],
    },
    {
      id: "early-bird",
      title: "L’aube à Séoul",
      koreanTitle: "새벽 (Saebyeok)",
      description:
        "Se lever tôt pour voir le lever du soleil sur le fleuve Han.",
      accent: COLORS.twilightPink,
      image:
        "https://images.unsplash.com/photo-1493246507139-91e8bef99c17?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Jisoo",
          kr: "지금 몇 시예요?",
          fr: "Il est quelle heure maintenant ?",
        },
        {
          char: "Moi",
          kr: "새벽 다섯 시 사십오 분이에요.",
          fr: "Il est 5h45 (Daseot-si Sa-sip-oh-bun) du matin.",
        },
        {
          char: "Jisoo",
          kr: "여섯 시 전에 한강에 도착할 수 있어요?",
          fr: "On peut arriver au fleuve Han avant 6h ?",
        },
        {
          char: "Moi",
          kr: "네, 지금 출발하면 다섯 시 오십오 분쯤 도착해요.",
          fr: "Oui, si on part maintenant, on arrive vers 5h55.",
        },
      ],
      expressions: [
        {
          word: "다섯 시",
          rom: "Daseot-si",
          mean: "5 heures",
          context: "Natif : Hana, Dul, Set, Net, Daseot.",
        },
        {
          word: "사십오 분",
          rom: "Sa-sip-oh-bun",
          mean: "45 minutes",
          context: "Sino : Sam-sip (30), Sa-sip (40), Oh (5).",
        },
        {
          word: "새벽",
          rom: "Saebyeok",
          mean: "Aube / Petit matin",
          context: "Désigne la période entre minuit et le lever du soleil.",
        },
        {
          word: "여섯 시 전",
          rom: "Yeoseot si jeon",
          mean: "Avant 6h",
          context: "Forme utile pour parler d'une limite horaire.",
        },
        {
          word: "다섯 시 오십오 분",
          rom: "Daseot si o-sip-o bun",
          mean: "5h55",
          context: "Exemple complet avec heure native et minutes sino.",
        },
        {
          word: "도착하다",
          rom: "Dochakhada",
          mean: "Arriver",
          context: "Verbe de base pour parler d'horaires de trajet.",
        },
      ],
    },
  ],
  [HEURE_RDV_AUDIO, DERNIER_METRO_AUDIO, AUBE_AUDIO],
);

export default function TimeImmersion() {
  return (
    <CountingImmersionScreen
      scenes={SCENES}
      backLabel="SYSTÈME MIXTE"
      badgeLabel="HEURE RÉELLE"
      toolboxTitle="Expressions clés"
    />
  );
}
