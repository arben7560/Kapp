import CountingImmersionScreen from "../../../components/comptage/CountingImmersionScreen";

const COLORS = {
  deepIndigo: "#4338CA",
  twilight: "#6366F1",
  softLilac: "#A78BFA",
};

// ──────────────────────────────────────────────
// DESIGN SYSTEM — TEMPORAL SKY EDITION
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

const DATE_NAISSANCE_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Dialogue/01 - 생년월일이 어떻게 되세요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Dialogue/02 - 1995년 5월 12일이에요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Dialogue/03 - 1995년 5월 12일 맞으세요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Dialogue/04 - 네, 맞아요.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Expressions/년 - 월 - 일__6da07f8030c7.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Expressions/언제예요__ae1194b42aa7.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Expressions/사월__73c1779d6c37.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Expressions/이십사일__b34993d04ca3.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Expressions/금요일__33610c9f56c4.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/L’anniversaire/Expressions/만나요__a80ba72a6698.mp3"),
  ],
};

const VOYAGE_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Dialogue/01 - 언제 체크인 하시나요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Dialogue/02 - 다음 주 수요일이요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Dialogue/03 - 체크아웃은 금요일 오전 열한 시 맞으세요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Dialogue/04 - 네, 수요일 체크인, 금요일 체크아웃이에요.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Expressions/다음 주__41315f7bd501.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Expressions/~부터 ~까지__746d3a702662.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Expressions/평일 - 주말__07b9eb059b6c.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Expressions/체크인__c6338945b0c0.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Expressions/체크아웃__a38236e8196f.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/Le voyage/Expressions/오전 열한 시__54cd0203b6dc.mp3"),
  ],
};

const SEMAINE_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Dialogue/01 - 이번 주에 무슨 요일이 편해요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Dialogue/02 - 수요일이나 목요일은 괜찮아요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Dialogue/03 - 목요일은 바쁜데 금요일은 어때요.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Dialogue/04 - 좋아요! 금요일에 만나요.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/월요일__dea41e0519a8.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/화요일__72f6cef48c41.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/수요일__46cd8f0100ca.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/목요일__0ed6b96fa02b.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/금요일__5072edc14477.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/토요일__3acddec3d515.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/일요일__4109c302c666.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/이번 주__0c40d579126c.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/무슨 요일__8bc730d488e4.mp3"),
    require("../../../assets/audio/comptage/Dates et calendrier/La semaine/Expressions/편해요__bd80a0c74aec.mp3"),
  ],
};

const SCENES = withSceneAudio(
  [
    {
      id: "birthday",
      title: "La date de naissance",
      koreanTitle: "생년월일 (Saengnyeonworil)",
      description:
        "À l'accueil d'un hôpital, donner et confirmer sa date de naissance complète (année / mois / jour) pour s'inscrire.",
      accent: COLORS.softLilac,
      image:
        "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Accueil",
          kr: "생년월일이 어떻게 되세요?",
          fr: "Quelle est votre date de naissance ?",
        },
        {
          char: "Moi",
          kr: "1995년 5월 12일이에요.",
          fr: "Le 12 mai 1995.",
        },
        {
          char: "Accueil",
          kr: "1995년 5월 12일 맞으세요?",
          fr: "C'est bien le 12 mai 1995 ?",
        },
        {
          char: "Moi",
          kr: "네, 맞아요.",
          fr: "Oui, c'est exact.",
        },
      ],
      expressions: [
        {
          word: "년 / 월 / 일",
          rom: "Nyeon / Wol / Il",
          mean: "Année / Mois / Jour",
          context: "L'ordre coréen est toujours du plus grand au plus petit.",
        },
        {
          word: "언제예요?",
          rom: "Eon-je-ye-yo?",
          mean: "C'est quand ?",
          context: "La question temporelle de base pour toute date.",
        },
        {
          word: "사월",
          rom: "Sa-wol",
          mean: "Avril",
          context:
            "Les mois sont simplement le chiffre + 'Wol'. (Janvier = Il-wol, etc.).",
        },
        {
          word: "이십사일",
          rom: "I-sip-sa-il",
          mean: "Le 24",
          context: "Les jours du mois utilisent le système sino-coréen.",
        },
        {
          word: "금요일",
          rom: "Geum-yo-il",
          mean: "Vendredi",
          context: "Jour de la semaine associé à l'élément métal/or.",
        },
        {
          word: "만나요",
          rom: "Mannayo",
          mean: "Retrouvons-nous",
          context: "Forme douce pour fixer un rendez-vous.",
        },
      ],
    },
    {
      id: "travel",
      title: "Le voyage",
      koreanTitle: "여행 계획 (Projet de voyage)",
      description: "Planifier les dates d'arrivée et de départ d'un séjour.",
      accent: COLORS.twilight,
      image:
        "https://images.unsplash.com/photo-1501503060477-724b392ac520?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Hôtel",
          kr: "언제 체크인 하시나요?",
          fr: "Quand faites-vous votre check-in ?",
        },
        {
          char: "Moi",
          kr: "다음 주 수요일이요.",
          fr: "Mercredi prochain.",
        },
        {
          char: "Hôtel",
          kr: "체크아웃은 금요일 오전 열한 시 맞으세요?",
          fr: "Le check-out est bien vendredi à 11h du matin ?",
        },
        {
          char: "Moi",
          kr: "네, 수요일 체크인, 금요일 체크아웃이에요.",
          fr: "Oui, check-in mercredi, check-out vendredi.",
        },
      ],
      expressions: [
        {
          word: "다음 주",
          rom: "Da-eum ju",
          mean: "La semaine prochaine",
          context: "Utilisé pour projeter des plans dans le futur proche.",
        },
        {
          word: "~부터 ~까지",
          rom: "~bu-teo ~kka-ji",
          mean: "De... à...",
          context: "Structure essentielle pour exprimer une durée de dates.",
        },
        {
          word: "평일 / 주말",
          rom: "Pyeong-il / Ju-mal",
          mean: "Semaine / Week-end",
          context: "Pour distinguer les jours travaillés du repos.",
        },
        {
          word: "체크인",
          rom: "Chekeu-in",
          mean: "Check-in",
          context: "Mot anglais coréanisé très courant à l'hôtel.",
        },
        {
          word: "체크아웃",
          rom: "Chekeu-aut",
          mean: "Check-out",
          context: "S'utilise avec une date et une heure de départ.",
        },
        {
          word: "오전 열한 시",
          rom: "Ojeon yeolhan si",
          mean: "11h du matin",
          context: "Ojeon précise le matin avant l'heure native.",
        },
      ],
    },
    {
      id: "weekly",
      title: "La semaine",
      koreanTitle: "요일 (Jours de la semaine)",
      description: "Trouver un jour pour se retrouver en comparant ses disponibilités cette semaine.",
      accent: COLORS.deepIndigo,
      image:
        "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Ami",
          kr: "이번 주에 무슨 요일이 편해요?",
          fr: "Quel jour vous arrange cette semaine ?",
        },
        {
          char: "Moi",
          kr: "수요일이나 목요일은 괜찮아요.",
          fr: "Mercredi ou jeudi, ça me va.",
        },
        {
          char: "Ami",
          kr: "목요일은 바쁜데 금요일은 어때요?",
          fr: "Je suis occupé jeudi, mais vendredi, ça vous dit ?",
        },
        {
          char: "Moi",
          kr: "좋아요! 금요일에 만나요.",
          fr: "D'accord ! Retrouvons-nous vendredi.",
        },
      ],
      expressions: [
        {
          word: "월요일",
          rom: "Wol-yo-il",
          mean: "Lundi (Lune)",
          context: "Chaque jour commence par un élément (Feu, Eau, Bois...).",
        },
        {
          word: "화요일",
          rom: "Hwa-yo-il",
          mean: "Mardi (Feu)",
          context: "Jour de la semaine associé à l'élément feu.",
        },
        {
          word: "수요일",
          rom: "Su-yo-il",
          mean: "Mercredi (Eau)",
          context: "Jour de la semaine associé à l'élément eau.",
        },
        {
          word: "목요일",
          rom: "Mog-yo-il",
          mean: "Jeudi (Bois)",
          context: "Jour associé au bois, souvent raccourci à l'oral.",
        },
        {
          word: "금요일",
          rom: "Geum-yo-il",
          mean: "Vendredi (Métal)",
          context: "Jour de la semaine associé à l'élément métal.",
        },
        {
          word: "토요일",
          rom: "To-yo-il",
          mean: "Samedi (Terre)",
          context: "Jour de la semaine associé à l'élément terre.",
        },
        {
          word: "일요일",
          rom: "Il-yo-il",
          mean: "Dimanche (Soleil)",
          context: "Jour de la semaine associé au soleil.",
        },
        {
          word: "이번 주",
          rom: "I-beon ju",
          mean: "Cette semaine",
          context: "Pour préciser la semaine pendant laquelle on souhaite se retrouver.",
        },
        {
          word: "무슨 요일?",
          rom: "Mu-seun yo-il?",
          mean: "Quel jour (semaine) ?",
          context: "À ne pas confondre avec 'Myeot il' (Quel jour du mois).",
        },
        {
          word: "편해요",
          rom: "Pyeon-hae-yo",
          mean: "Ça vous arrange / Ça m'arrange",
          context: "Avec un jour de la semaine, indique une disponibilité qui convient.",
        },
      ],
    },
  ],
  [DATE_NAISSANCE_AUDIO, VOYAGE_AUDIO, SEMAINE_AUDIO],
);

export default function DatesCalendarImmersion() {
  return (
    <CountingImmersionScreen
      scenes={SCENES}
      backLabel="DATES À SÉOUL"
      badgeLabel="AVRIL 2026"
      toolboxTitle="Expressions clés"
    />
  );
}
