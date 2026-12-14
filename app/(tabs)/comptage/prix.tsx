import CountingImmersionScreen from "../../../components/comptage/CountingImmersionScreen";

const COLORS = {
  wonGold: "#FDE047",
  marketRed: "#EF4444",
  luxuryCyan: "#22D3EE",
};

// ──────────────────────────────────────────────
// DESIGN SYSTEM — NEON MARKETPLACE EDITION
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

const STORE_SHOPPING_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Dialogue/01 - 이 가방은 얼마예요.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Dialogue/02 - 이십오만 팔천 원입니다. 할부로 하시겠어요.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Dialogue/03 - 삼 개월 할부도 가능해요.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Dialogue/04 - 네, 삼 개월 할부로 결제해 드릴게요.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Expressions/만 (萬)__7d720dc52698.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Expressions/할부__e8e139c2d3e1.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Expressions/면세__732284bc8e0b.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Expressions/이십오만 팔천 원__7588dace928e.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Expressions/삼 개월 할부__a748bda27898.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Le grand magasin/Expressions/결제하다__66f6ef94c3c2.mp3"),
  ],
};

const MARKET_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Dialogue/01 - 사장님, 너무 비싸요! 좀 깎아주세요.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Dialogue/02 - 그래요, 만 원만 내요. 서비스로 양말도 줄게요!.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Dialogue/03 - 좋아요, 현금으로 만 원 드릴게요.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Dialogue/04 - 두 켤레 가져가세요. 서비스예요.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Expressions/깎아주세요__9624868b5494.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Expressions/서비스__5e9969ebad38.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Expressions/현금__892ae5a94254.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Expressions/만 원만__c6de0e309be0.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Expressions/두 켤레__ca532a7fed10.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/Marché traditionnel/Expressions/사장님__757b88cddbd1.mp3"),
  ],
};

const CONVENIENCE_AUDIO = {
  messages: [
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Dialogue/01 - 이거 원 플러스 원 맞죠.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Dialogue/02 - 네, 맞아요. 영수증 필요하세요.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Dialogue/03 - 네, 그리고 봉투 하나 주세요.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Dialogue/04 - 봉투는 백 원 추가됩니다.mp3"),
  ],
  toolbox: [
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Expressions/원 플러스 원__c2d9b0221f57.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Expressions/영수증__602299c24749.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Expressions/봉투__9cdc12ef72b5.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Expressions/백 원__7c01c33e917c.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Expressions/추가됩니다__2267025e6ae1.mp3"),
    require("../../../assets/audio/comptage/Magasin et prix/La supérette/Expressions/맞죠__7896e5820e43.mp3"),
  ],
};

const SCENES = withSceneAudio(
  [
    {
      id: "department-store",
      title: "Le grand magasin",
      koreanTitle: "백화점 (Baek-hwa-jeom)",
      description: "Gérer des montants élevés dans les boutiques de luxe.",
      accent: COLORS.luxuryCyan,
      image:
        "https://images.unsplash.com/photo-1562280963-8a5475740a10?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Cliente",
          kr: "이 가방은 얼마예요?",
          fr: "Combien coûte ce sac ?",
        },
        {
          char: "Vendeur",
          kr: "이십오만 팔천 원입니다. 할부로 하시겠어요?",
          fr: "C'est 258 000 won (I-sip-oh-man pal-cheon). Voulez-vous payer en plusieurs fois ?",
        },
        {
          char: "Cliente",
          kr: "삼 개월 할부도 가능해요?",
          fr: "Un paiement en trois mois est possible aussi ?",
        },
        {
          char: "Vendeur",
          kr: "네, 삼 개월 할부로 결제해 드릴게요.",
          fr: "Oui, je vais vous faire le paiement en trois fois.",
        },
      ],
      expressions: [
        {
          word: "만 (萬)",
          rom: "Man",
          mean: "10 000",
          context: "L'unité monétaire de base en Corée. 10 000 won ≈ 7 €.",
        },
        {
          word: "할부",
          rom: "Hal-bu",
          mean: "Paiement échelonné",
          context: "Très courant en Corée pour les achats de plus de 50 000W.",
        },
        {
          word: "면세",
          rom: "Myeon-se",
          mean: "Détaxé / Duty Free",
          context: "Mot clé pour récupérer la TVA à l'aéroport.",
        },
        {
          word: "이십오만 팔천 원",
          rom: "I-sip-oh-man pal-cheon won",
          mean: "258 000 won",
          context:
            "Exemple complet de prix avec dizaines de mille et milliers.",
        },
        {
          word: "삼 개월 할부",
          rom: "Sam gaewol halbu",
          mean: "Paiement en 3 mois",
          context: "Très fréquent aux caisses des grands magasins.",
        },
        {
          word: "결제하다",
          rom: "Gyeoljehada",
          mean: "Payer / régler",
          context: "Verbe standard pour finaliser un paiement.",
        },
      ],
    },
    {
      id: "market",
      title: "Marché traditionnel",
      koreanTitle: "전통 시장 (Sijang)",
      description: "L'art de la négociation et du service offert.",
      accent: COLORS.marketRed,
      image:
        "https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Moi",
          kr: "사장님, 너무 비싸요! 좀 깎아주세요.",
          fr: "Patron, c'est trop cher ! Faites-moi une petite réduction.",
        },
        {
          char: "Vendeur",
          kr: "그래요, 만 원만 내요. 서비스로 양말도 줄게요!",
          fr: "D'accord, payez juste 10 000 won. Je vous offre des chaussettes en bonus !",
        },
        {
          char: "Moi",
          kr: "좋아요, 현금으로 만 원 드릴게요.",
          fr: "D'accord, je vous donne 10 000 won en espèces.",
        },
        {
          char: "Vendeur",
          kr: "두 켤레 가져가세요. 서비스예요.",
          fr: "Prenez deux paires. C'est offert.",
        },
      ],
      expressions: [
        {
          word: "깎아주세요",
          rom: "Kkakka-juseyo",
          mean: "Baissez le prix",
          context: "La phrase magique des marchés de Namdaemun.",
        },
        {
          word: "서비스",
          rom: "Seo-bi-seu",
          mean: "Cadeau / Gratuit",
          context: "Un petit plus offert par le vendeur pour vous fidéliser.",
        },
        {
          word: "현금",
          rom: "Hyeon-geum",
          mean: "Espèces",
          context:
            "Préférable dans les petits marchés pour obtenir de meilleurs prix.",
        },
        {
          word: "만 원만",
          rom: "Man won-man",
          mean: "Seulement 10 000 won",
          context: "Le suffixe -man insiste sur 'juste / seulement'.",
        },
        {
          word: "두 켤레",
          rom: "Du kyeolle",
          mean: "Deux paires",
          context: "Kyeolle compte les chaussures, chaussettes et gants.",
        },
        {
          word: "사장님",
          rom: "Sajangnim",
          mean: "Patron / Madame-Monsieur",
          context: "Adresse conviviale très courante dans les marchés.",
        },
      ],
    },
    {
      id: "convenience",
      title: "La supérette",
      koreanTitle: "편의점 (Pyeon-ui-jeom)",
      description: "Achats rapides, reçus et offres '1+1'.",
      accent: COLORS.wonGold,
      image:
        "https://images.unsplash.com/photo-1604719312563-861ac03ad51b?auto=format&fit=crop&w=800&q=80",
      dialogue: [
        {
          char: "Moi",
          kr: "이거 원 플러스 원 맞죠?",
          fr: "C'est bien une offre 1+1 (One plus One), n'est-ce pas ?",
        },
        {
          char: "Caissier",
          kr: "네, 맞아요. 영수증 필요하세요?",
          fr: "Oui, c'est ça. Avez-vous besoin du reçu ?",
        },
        {
          char: "Moi",
          kr: "네, 그리고 봉투 하나 주세요.",
          fr: "Oui, et donnez-moi un sac, s'il vous plaît.",
        },
        {
          char: "Caissier",
          kr: "봉투는 백 원 추가됩니다.",
          fr: "Le sac coûte 100 won en plus.",
        },
      ],
      expressions: [
        {
          word: "원 플러스 원",
          rom: "One plus One",
          mean: "Un acheté, un offert",
          context: "La promotion reine des GS25 et CU.",
        },
        {
          word: "영수증",
          rom: "Yeong-su-jeung",
          mean: "Reçu / Ticket",
          context: "Indispensable pour les remboursements d'impôts.",
        },
        {
          word: "봉투",
          rom: "Bong-tu",
          mean: "Sac",
          context: "Souvent facturé 100-200 won séparément.",
        },
        {
          word: "백 원",
          rom: "Baek won",
          mean: "100 won",
          context: "Petit supplément typique pour un sac plastique.",
        },
        {
          word: "추가됩니다",
          rom: "Chugadoemnida",
          mean: "C'est ajouté",
          context: "Formule de caisse pour annoncer un coût supplémentaire.",
        },
        {
          word: "맞죠?",
          rom: "Matjyo?",
          mean: "C'est bien ça ?",
          context: "Demande de confirmation naturelle avant de payer.",
        },
      ],
    },
  ],
  [STORE_SHOPPING_AUDIO, MARKET_AUDIO, CONVENIENCE_AUDIO],
);

export default function ShoppingImmersion() {
  return (
    <CountingImmersionScreen
      scenes={SCENES}
      backLabel="MAGASIN À SÉOUL"
      badgeLabel="₩ KRW"
      toolboxTitle="Expressions clés"
    />
  );
}
