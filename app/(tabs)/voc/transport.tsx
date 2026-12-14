import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Volume2, AudioLines, ChevronRight } from "lucide-react-native";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext";
import { AppBackButton } from "../../../components/ui/app-back-button";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { usePedagogicalLayout } from "../../../hooks/usePedagogicalLayout";
import { AnimatedAppText, AppText } from "../../../components/app-text";
import { ABSOLUTE_FILL } from "../../../constants/layout";
import { useVocAudio } from "../../../hooks/useVocAudio";
import { useVocDialogue } from "../../../hooks/useVocDialogue";

type AudioAsset = number;

type DialogueMessage = {
  char: string;
  kr: string;
  fr: string;
  side: "me" | "server";
  audio?: AudioAsset;
};

type ExpressionItem = {
  word: string;
  rom: string;
  mean: string;
  context: string;
  audio?: AudioAsset;
};

type Scene = {
  id: string;
  title: string;
  koreanTitle: string;
  description: string;
  accent: string;
  image: ImageSourcePropType;
  dialogue: DialogueMessage[];
  expressions: ExpressionItem[];
};

const COLORS = {
  bg: "#0E1125",
  metroGreen: "#8DD9C1",
  metroBlue: "#3B82F6",
  taxiYellow: "#F1CA89",
  mapPink: "#E6A6D7",
  txt: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
};

const METRO_BG = require("../../../assets/images/bg-metro-station.jpg");
const TAXI_BG = require("../../../assets/images/bg-taxi-night.jpg");
const BUKCHON_BG = require("../../../assets/images/bg-bukchon-alley.jpg");

const METRO_AUDIO = {
  message1: require("../../../assets/audio/voc/Transports et ville/Le métro/Dialogue/01 - 저기요, 홍대입구역으로 가려면 어디서 갈아타요.mp3"),
  message2: require("../../../assets/audio/voc/Transports et ville/Le métro/Dialogue/02 - 다음 역에서 2호선으로 환승하세요.mp3"),
  message3: require("../../../assets/audio/voc/Transports et ville/Le métro/Dialogue/03 - 이호선은 어느 방향으로 타야 해요.mp3"),
  message4: require("../../../assets/audio/voc/Transports et ville/Le métro/Dialogue/04 - 신촌 방향으로 타시면 돼요.mp3"),

  carteTransport: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/교통카드__dbdac97475fd.mp3"),
  correspondance: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/갈아타요__a388440f18e9.mp3"),
  hongdaeipguyeok: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/홍대입구역__35c056e60cb0.mp3"),
  hwangseug: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/환승__649e85284a89.mp3"),
  ligne2: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/2호선.mp3"),
  stationMetro: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/지하철역__6e985fa229ba.mp3"),
  taeumyeok: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/다음 역__12ffb92d7229.mp3"),
  metro: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/지하철__76e032eea347.mp3"),
  cetteStation: require("../../../assets/audio/voc/Transports et ville/Le métro/Expressions/이번 역__7d53bf9e8abd.mp3"),
};

const TAXI_AUDIO = {
  message1: require("../../../assets/audio/voc/Transports et ville/Le taxi/Dialogue/01 - 기사님, 강남역으로 가주세요.mp3"),
  message2: require("../../../assets/audio/voc/Transports et ville/Le taxi/Dialogue/02 - 네, 알겠습니다. 강남역까지 가겠습니다.mp3"),
  message3: require("../../../assets/audio/voc/Transports et ville/Le taxi/Dialogue/03 - 좀 서둘러 주실 수 있나요.mp3"),
  message4: require("../../../assets/audio/voc/Transports et ville/Le taxi/Dialogue/04 - 네, 최대한 빨리 가겠습니다.mp3"),
  toolbox1: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/택시__f10cbefca730.mp3"),
  toolbox2: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/~로 가주세요__2ea94352c479.mp3"),
  toolbox3: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/강남역으로 가주세요__a29638dc717b.mp3"),
  toolbox4: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/여기서 세워주세요__979aea204529.mp3"),
  toolbox5: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/좀 서둘러 주세요__0cadc97a2418.mp3"),
  toolbox6: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/얼마예요__409ae99a18d6.mp3"),
  toolbox7: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/카드 돼요__707cdb8e3235.mp3"),
  toolbox8: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/영수증 주세요__08280cad69e2.mp3"),
  toolbox9: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/기사님__400562f52a08.mp3"),
  toolbox10: require("../../../assets/audio/voc/Transports et ville/Le taxi/Expressions/~으로 가주세요__a7985b2da3da.mp3"),
};

const STREET_AUDIO = {
  message1: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Dialogue/01 - 실례합니다, 경복궁이 어디에 있어요.mp3"),
  message2: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Dialogue/02 - 쭉 가서 오른쪽으로 도세요.mp3"),
  message3: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Dialogue/03 - 걸어서 얼마나 걸려요.mp3"),
  message4: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Dialogue/04 - 걸어서 십 분 정도 걸려요. 바로 보여요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/길을 찾고 있어요__3dd1136f9f41.mp3"),
  toolbox2: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/길을 잃었어요__7b53aef6cc81.mp3"),
  toolbox3: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/어디예요__3b270bd589cf.mp3"),
  toolbox4: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/경복궁이 어디예요__0efe1e357a51.mp3"),
  toolbox5: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/쭉 가세요__6975bbb14624.mp3"),
  toolbox6: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/오른쪽__312f296a76cb.mp3"),
  toolbox7: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/왼쪽__14916f750fc2.mp3"),
  toolbox8: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/돌면 보여요__c43ac797b419.mp3"),
  toolbox9: require("../../../assets/audio/voc/Transports et ville/Dans la rue/Expressions/바로 보여요__a0335ef6fc47.mp3"),
};

const SCENES: Scene[] = [
  {
    id: "subway",
    title: "Le métro",
    koreanTitle: "지하철 (Ji-ha-cheol)",
    description: "Naviguer dans le métro de Séoul et changer de ligne.",
    accent: COLORS.metroGreen,
    image: METRO_BG,
    dialogue: [
      {
        char: "Su-bin",
        kr: "저기요, 홍대입구역으로 가려면 어디서 갈아타요?",
        fr: "Excusez-moi, où dois-je changer pour aller à Hongdae ?",
        side: "me",
        audio: METRO_AUDIO.message1,
      },
      {
        char: "Jae-won",
        kr: "다음 역에서 2호선으로 환승하세요.",
        fr: "Changez pour la ligne 2 à la prochaine station.",
        side: "server",
        audio: METRO_AUDIO.message2,
      },
      {
        char: "Su-bin",
        kr: "이호선은 어느 방향으로 타야 해요?",
        fr: "Dans quelle direction dois-je prendre la ligne 2 ?",
        side: "me",
        audio: METRO_AUDIO.message3,
      },
      {
        char: "Jae-won",
        kr: "신촌 방향으로 타시면 돼요.",
        fr: "Prenez en direction de Sinchon.",
        side: "server",
        audio: METRO_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "지하철",
        rom: "Ji-ha-cheol",
        mean: "Métro",
        context: "Mot général pour parler du métro.",
        audio: METRO_AUDIO.metro,
      },
      {
        word: "지하철역",
        rom: "Ji-ha-cheol-yeok",
        mean: "Station de métro",
        context: "Très utile pour demander une station.",
        audio: METRO_AUDIO.stationMetro,
      },
      {
        word: "홍대입구역",
        rom: "Hongdae-ipgu-yeok",
        mean: "Station Hongdae-ipgu",
        context: "Station très connue de la ligne 2.",
        audio: METRO_AUDIO.hongdaeipguyeok,
      },
      {
        word: "환승",
        rom: "Hwan-seung",
        mean: "Correspondance",
        context: "Mot vital pour changer de ligne.",
        audio: METRO_AUDIO.hwangseug,
      },
      {
        word: "갈아타요",
        rom: "Gara-tayo",
        mean: "Changer de transport",
        context: "Utilisé pour demander où changer.",
        audio: METRO_AUDIO.correspondance,
      },
      {
        word: "2호선",
        rom: "I-ho-seon",
        mean: "Ligne 2",
        context: "La ligne circulaire verte de Séoul.",
        audio: METRO_AUDIO.ligne2,
      },
      {
        word: "다음 역",
        rom: "Daeum yeok",
        mean: "Prochaine station",
        context: "Entendu dans les annonces du métro.",
        audio: METRO_AUDIO.taeumyeok,
      },
      {
        word: "이번 역",
        rom: "Ibeon yeok",
        mean: "Cette station",
        context: "Annonce fréquente dans le métro.",
        audio: METRO_AUDIO.cetteStation,
      },
      {
        word: "교통카드",
        rom: "Gyo-tong-ka-deu",
        mean: "Carte de transport",
        context: "Carte type T-Money.",
        audio: METRO_AUDIO.carteTransport,
      },
    ],
  },
  {
    id: "taxi",
    title: "Le taxi",
    koreanTitle: "택시 (Taek-si)",
    description:
      "Donner des instructions précises au chauffeur à la tombée de la nuit.",
    accent: COLORS.taxiYellow,
    image: TAXI_BG,
    dialogue: [
      {
        char: "Hye-won",
        kr: "기사님, 강남역으로 가주세요.",
        fr: "Monsieur le chauffeur, allez à la station Gangnam s’il vous plaît.",
        side: "me",
        audio: TAXI_AUDIO.message1,
      },
      {
        char: "Sung-jin",
        kr: "네, 알겠습니다. 강남역까지 가겠습니다.",
        fr: "Oui, bien compris. Je vais jusqu’à Gangnam Station.",
        side: "server",
        audio: TAXI_AUDIO.message2,
      },
      {
        char: "Hye-won",
        kr: "좀 서둘러 주실 수 있나요?",
        fr: "Pouvez-vous vous dépêcher un peu ?",
        side: "me",
        audio: TAXI_AUDIO.message3,
      },
      {
        char: "Sung-jin",
        kr: "네, 최대한 빨리 가겠습니다.",
        fr: "Oui, je vais y aller aussi vite que possible.",
        side: "server",
        audio: TAXI_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "택시",
        rom: "Taek-si",
        mean: "Taxi",
        audio: TAXI_AUDIO.toolbox1,
        context: "Mot directement emprunté à l’anglais.",
      },
      {
        word: "~로 가주세요",
        rom: "~ro ga-juseyo",
        mean: "Allez à...",
        audio: TAXI_AUDIO.toolbox2,
        context: "Structure de base pour donner une destination.",
      },
      {
        word: "~으로 가주세요",
        rom: "~euro ga-juseyo",
        mean: "Allez à...",
        audio: TAXI_AUDIO.toolbox10,
        context: "À utiliser après un nom de lieu se terminant par une consonne, sauf ㄹ.",
      },
      {
        word: "강남역으로 가주세요",
        rom: "Gangnam-yeogeuro ga-juseyo",
        mean: "Allez à Gangnam Station",
        audio: TAXI_AUDIO.toolbox3,
        context: "Phrase modèle pour prendre un taxi.",
      },
      {
        word: "여기서 세워주세요",
        rom: "Yeogiseo sewo-juseyo",
        mean: "Arrêtez-vous ici",
        audio: TAXI_AUDIO.toolbox4,
        context: "Pour demander au chauffeur de s’arrêter.",
      },
      {
        word: "좀 서둘러 주세요",
        rom: "Jom seodulleo juseyo",
        mean: "Dépêchez-vous un peu",
        audio: TAXI_AUDIO.toolbox5,
        context: "À utiliser avec prudence et politesse.",
      },
      {
        word: "얼마예요?",
        rom: "Eolmayeyo?",
        mean: "C’est combien ?",
        audio: TAXI_AUDIO.toolbox6,
        context: "Utile si tu veux confirmer le prix.",
      },
      {
        word: "카드 돼요?",
        rom: "Kadeu dwaeyo?",
        mean: "La carte est acceptée ?",
        audio: TAXI_AUDIO.toolbox7,
        context: "Très pratique pour payer.",
      },
      {
        word: "영수증 주세요",
        rom: "Yeongsujeung juseyo",
        mean: "Un reçu, s’il vous plaît",
        audio: TAXI_AUDIO.toolbox8,
        context: "Pour demander un justificatif.",
      },
      {
        word: "기사님",
        rom: "Gisa-nim",
        mean: "Chauffeur",
        audio: TAXI_AUDIO.toolbox9,
        context: "Forme respectueuse pour s’adresser au conducteur.",
      },
    ],
  },
  {
    id: "street",
    title: "Dans la rue",
    koreanTitle: "길 찾고 있어요 (Gil-eul Chat-go isseoyo)",
    description:
      "S'orienter et demander son chemin dans les ruelles de Bukchon.",
    accent: COLORS.mapPink,
    image: BUKCHON_BG,
    dialogue: [
      {
        char: "So-young",
        kr: "실례합니다, 경복궁이 어디에 있어요?",
        fr: "Excusez-moi, où se trouve le palais Gyeongbokgung ?",
        side: "me",
        audio: STREET_AUDIO.message1,
      },
      {
        char: "Tae-ho",
        kr: "쭉 가서 오른쪽으로 도세요.",
        fr: "Allez tout droit, puis tournez à droite.",
        side: "server",
        audio: STREET_AUDIO.message2,
      },
      {
        char: "So-young",
        kr: "걸어서 얼마나 걸려요?",
        fr: "Combien de temps ça prend à pied ?",
        side: "me",
        audio: STREET_AUDIO.message3,
      },
      {
        char: "Tae-ho",
        kr: "걸어서 십 분 정도 걸려요. 바로 보여요.",
        fr: "Ça prend environ dix minutes à pied. Vous le verrez tout de suite.",
        side: "server",
        audio: STREET_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "길을 찾고 있어요",
        rom: "Gil-eul Chat-go isseoyo",
        mean: "Je suis en train de chercher une rue / adresse",
        audio: STREET_AUDIO.toolbox1,
        context: "Expression liée à l’orientation.",
      },
      {
        word: "길을 잃었어요",
        rom: "Gil-eul ireosseoyo",
        mean: "Je suis perdu",
        audio: STREET_AUDIO.toolbox2,
        context: "À utiliser pour demander de l’aide.",
      },
      {
        word: "어디예요?",
        rom: "Eodi yeyo?",
        mean: "Où est-ce ?",
        audio: STREET_AUDIO.toolbox3,
        context: "Question simple pour localiser un lieu.",
      },
      {
        word: "경복궁이 어디예요?",
        rom: "Gyeongbokgung-i eodi yeyo?",
        mean: "Où est Gyeongbokgung ?",
        audio: STREET_AUDIO.toolbox4,
        context: "Phrase complète pour demander ton chemin.",
      },
      {
        word: "쭉 가세요",
        rom: "Jjuk gaseyo",
        mean: "Allez tout droit",
        audio: STREET_AUDIO.toolbox5,
        context: "Indication très fréquente.",
      },
      {
        word: "오른쪽",
        rom: "Oreun-jjok",
        mean: "Droite",
        audio: STREET_AUDIO.toolbox6,
        context: "Base de l’orientation.",
      },
      {
        word: "왼쪽",
        rom: "Oen-jjok",
        mean: "Gauche",
        audio: STREET_AUDIO.toolbox7,
        context: "Base de l’orientation.",
      },
      {
        word: "돌면 보여요",
        rom: "Dolmyeon boyeoyo",
        mean: "Vous verrez en tournant",
        audio: STREET_AUDIO.toolbox8,
        context: "Formule naturelle pour donner une direction.",
      },
      {
        word: "바로 보여요",
        rom: "Baro boyeoyo",
        mean: "Vous le verrez tout de suite",
        audio: STREET_AUDIO.toolbox9,
        context: "Très naturel pour rassurer quelqu’un.",
      },
    ],
  },
];

export default function TransportCity() {
  const pedagogicalFrame = usePedagogicalLayout();
  const { width, height, fontScale } = useWindowDimensions();
  const translate = useVocabularyText();
  const compact = width < 360;
  const stackedTabs = fontScale > 1.4 || width < 300;
  const twoColumns = Math.min(width, height) >= 600 && width >= 720 && fontScale <= 1.2;
  const [activeScene, setActiveScene] = useState<Scene>(SCENES[0]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const { playAudio, stopAudio } = useVocAudio(setSelectedWord);
  const {
    advanceDialogue,
    hintText,
    isTyping,
    resetDialogue,
    shouldHighlightHint,
    visibleMessages,
  } = useVocDialogue({
    sceneId: activeScene.id,
    messages: activeScene.dialogue,
    playAudio,
    stopAudio,
    setSelectedAudio: setSelectedWord,
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const tapHintPulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fadeAnim.setValue(0);

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      easing: Easing.out(Easing.back(1)),
      useNativeDriver: true,
    }).start();

  }, [activeScene, fadeAnim]);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(tapHintPulse, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(tapHintPulse, {
          toValue: 0,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [tapHintPulse]);

  const handleSceneChange = (scene: Scene) => {
    if (scene.id === activeScene.id) return;

    stopAudio();
    setSelectedWord(null);
    resetDialogue();
    setActiveScene(scene);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.bg}>
        <ResponsiveImmersiveBackground
          source={activeScene.image}
          style={styles.bgLayer}
          fadeDuration={0}
          resizeMode="cover"
        />


        <LinearGradient
          colors={[
            "rgba(13,15,34,0.34)",
            "rgba(14,17,37,0.53)",
            "rgba(14,17,37,0.88)",
          ]}
          locations={[0, 0.48, 1]}
          style={styles.overlay}
          pointerEvents="none"
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scroll, pedagogicalFrame]}
        >
          <View style={styles.topNav}>
            <AppBackButton label="" />
            <View style={styles.brandGroup}>
              <View style={styles.brandIcon}>
                <LinearGradient colors={["rgba(244,114,182,0.26)", "rgba(116,91,255,0.14)", "#141024"]} style={ABSOLUTE_FILL} pointerEvents="none" />
                <AppText variant="symbol" style={styles.navTitle}>{"K"}</AppText>
              </View>
              <AppText variant="welcomeBrand" style={styles.navTitle}>{"K-App"}</AppText>
            </View>
          </View>
          <View style={styles.collectionHeading}>
            <View style={[styles.sectionMarker, { backgroundColor: activeScene.accent }]} />
            <AppText variant="sectionLabel" style={styles.collectionHeadingText}>
              Transports et ville
            </AppText>
          </View>

          <View style={[styles.tabContainer, stackedTabs && styles.tabsStacked]}>
            {SCENES.map((scene) => (
              <Pressable
                key={scene.id}
                onPress={() => handleSceneChange(scene)}
                accessibilityRole="tab"
                accessibilityState={{ selected: activeScene.id === scene.id }}
                style={[
                  styles.tab,
                  stackedTabs && styles.tabStacked,
                  activeScene.id === scene.id && {
                    backgroundColor: `${activeScene.accent}24`,
                    borderColor: `${activeScene.accent}B0`,
                  },
                ]}
              >
                <AppText
                  variant="caption"
                  lineContract="fluid"
                  style={[
                    styles.tabText,
                    activeScene.id === scene.id && {
                      color: activeScene.accent,
                    },
                  ]}
                >
                  {scene.title}
                </AppText>
              </Pressable>
            ))}
          </View>

          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [
                {
                  scale: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.95, 1],
                  }),
                },
              ],
            }}
          >
            <BlurView intensity={20} tint="dark" style={[styles.glassCard, compact && styles.glassCompact, { borderColor: `${activeScene.accent}60` }]}>
              <LinearGradient
                colors={[`${activeScene.accent}23`, "rgba(25,27,51,0.24)", "transparent"]}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                style={ABSOLUTE_FILL} pointerEvents="none"
              />

              <View style={styles.cardHeader}>
                <AppText
                  variant={width <= 360 ? "conversationKoreanCompact" : "koreanSecondary"}
                  script="korean"
                  lineContract="fluid"
                  style={[styles.krLabel, { color: activeScene.accent }]}
                >
                  {activeScene.koreanTitle}
                </AppText>
                <AppText
                  accessibilityRole="header"
                  variant={width <= 360 ? "conversationTitleCompact" : compact ? "featureTitle" : "welcomeTitle"}
                  style={styles.sceneMainTitle}
                >
                  {activeScene.title}
                </AppText>
              </View>

              <AppText variant={width <= 360 ? "conversationDescriptionCompact" : "body"} style={styles.sceneDesc}>
                {activeScene.description}
              </AppText>

              <View style={styles.dialogueList}>
                {activeScene.dialogue
                  .slice(0, visibleMessages)
                  .map((chat, idx) => {
                    const isMe = chat.side === "me";
                    const isActive =
                      selectedWord === `${activeScene.id}-dialogue-${idx}`;

                    return (
                      <Pressable
                        key={`${activeScene.id}-dialogue-${idx}`}
                        accessibilityRole="button"
                        accessibilityLabel={`${translate("ÉCOUTER")} · ${chat.kr}`}
                        onPress={(event) => {
                          event.stopPropagation();
                          playAudio(
                            chat.audio,
                            `${activeScene.id}-dialogue-${idx}`,
                          );
                        }}
                        style={[
                          styles.bubble,
                          isMe ? styles.bubbleRight : styles.bubbleLeft,
                          isMe && { backgroundColor: `${activeScene.accent}17`, borderColor: `${activeScene.accent}39` },
                          isActive && {
                            borderColor: activeScene.accent,
                          },
                        ]}
                      >
                        <View style={styles.bubbleHeader}>
                          <AppText variant="label" style={[styles.bubbleChar, { color: activeScene.accent }]}>{chat.char}</AppText>
                          {isActive ? <AudioLines size={17} color={activeScene.accent} strokeWidth={2} /> : <Volume2 size={17} color={activeScene.accent} strokeWidth={1.7} />}
                        </View>
                        <AppText
                          variant="koreanSecondary"
                          script="korean"
                          style={styles.bubbleKr}
                        >
                          {chat.kr}
                        </AppText>
                        <AppText
                          variant="bodySecondary"
                          tone="muted"
                          style={styles.bubbleFr}
                        >
                          {chat.fr}
                        </AppText>
                      </Pressable>
                    );
                  })}

                {isTyping && (
                  <View
                    style={[
                      styles.bubble,
                      styles.bubbleLeft,
                      styles.typingBubble,
                    ]}
                  >
                    <AppText
                      variant="label"
                      style={[styles.bubbleChar, { color: activeScene.accent }]}
                    >
                      {activeScene.dialogue[visibleMessages]?.char}
                    </AppText>

                    <View style={styles.typingDots}>
                      <View
                        style={[
                          styles.dot,
                          { backgroundColor: activeScene.accent },
                        ]}
                      />
                      <View
                        style={[
                          styles.dot,
                          { backgroundColor: activeScene.accent },
                        ]}
                      />
                      <View
                        style={[
                          styles.dot,
                          { backgroundColor: activeScene.accent },
                        ]}
                      />
                    </View>
                  </View>
                )}

                <Pressable accessibilityRole="button" accessibilityState={{ disabled: isTyping }} onPress={advanceDialogue} disabled={isTyping}
                  style={styles.advanceButton}>
                  <AnimatedAppText
                    variant="caption"
                    align="center"
                    lineContract="fluid"
                    style={[
                      styles.tapHint,
                      shouldHighlightHint && {
                        color: activeScene.accent,
                        opacity: tapHintPulse.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.78, 1],
                        }),
                        transform: [
                          {
                            scale: tapHintPulse.interpolate({
                              inputRange: [0, 1],
                              outputRange: [1, 1.03],
                            }),
                          },
                        ],
                      },
                    ]}
                  >
                    {hintText}
                  </AnimatedAppText>
                  {!isTyping && <ChevronRight size={13} color={activeScene.accent} strokeWidth={1.6} />}
                </Pressable>
              </View>
            </BlurView>
          </Animated.View>

          <View style={styles.toolbox}>
            <View style={styles.toolboxTitleRow}>
              <View style={[styles.sectionMarker, { backgroundColor: activeScene.accent }]} />
              <AppText variant="sectionTitle" style={styles.toolboxTitle}>
                Expressions clés
              </AppText>
              <View
                style={[
                  styles.toolboxLine,
                  { backgroundColor: activeScene.accent },
                ]}
              />
            </View>

            <View style={[styles.vocabGrid, twoColumns && styles.vocabGridWide]}>
              {activeScene.expressions.map((exp, i) => {
                const cardId = `${activeScene.id}-${i}`;
                const isActive = selectedWord === cardId;

                return (
                  <Pressable
                    key={cardId}
                    accessibilityRole="button"
                    accessibilityLabel={`${translate("ÉCOUTER")} · ${exp.word} · ${translate(exp.mean)}`}
                    onPress={() => playAudio(exp.audio, cardId)}
                    style={({ pressed }) => [
                      styles.vocabPressable,
                      twoColumns && styles.vocabPressableWide,
                      pressed && { transform: [{ scale: 0.985 }] },
                    ]}
                  >
                    <BlurView
                      intensity={14}
                      tint="dark"
                      style={[
                        styles.vocabCard,
                        isActive && {
                          borderColor: activeScene.accent,
                        },
                      ]}
                    >
                      <LinearGradient
                        colors={[isActive ? `${activeScene.accent}29` : `${activeScene.accent}13`, "transparent"]}
                        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                        style={ABSOLUTE_FILL} pointerEvents="none"
                      />

                      <View style={[styles.vocabContent, compact && styles.vocabContentCompact]}>
                        <View style={styles.vocabTopRow}>
                          <View
                            style={styles.vocabAudioCopy}
                          >
                            <AppText
                              variant="koreanPrimary"
                              script="korean"
                              style={styles.vocabKr}
                            >
                              {exp.word}
                            </AppText>
                            <AppText
                              variant="caption"
                              style={[
                                styles.vocabRom,
                                { color: activeScene.accent },
                              ]}
                            >
                              {exp.rom}
                            </AppText>
                          </View>

                          <View
                            style={[
                              styles.listenPill,
                              {
                                backgroundColor: `${activeScene.accent}${isActive ? "36" : "1C"}`,
                                borderColor: `${activeScene.accent}${isActive ? "C0" : "60"}`,
                              },
                            ]}
                          >
                            {isActive ? <AudioLines size={22} strokeWidth={2} color={activeScene.accent} /> : <Volume2 size={22} strokeWidth={1.8} color={activeScene.accent} />}
                          </View>
                        </View>

                        <AppText variant="bodyStrong" style={styles.vocabMean}>
                          {exp.mean}
                        </AppText>
                        <AppText
                          variant="bodySecondary"
                          tone="muted"
                          style={styles.vocabCtx}
                        >
                          {exp.context}
                        </AppText>
                      </View>
                    </BlurView>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  bg: { flex: 1, position: "relative", overflow: "hidden" },
  bgLayer: { ...ABSOLUTE_FILL },
  overlay: { ...ABSOLUTE_FILL },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 48 },
  topNav: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 22 },
  brandGroup: { flexDirection: "row", alignItems: "center", gap: 9, flex: 1, minWidth: 0 },
  brandIcon: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, borderColor: "rgba(198,146,238,0.45)", overflow: "hidden", alignItems: "center", justifyContent: "center" },
  navTitle: { color: COLORS.txt },
  collectionHeading: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 },
  collectionHeadingText: { color: COLORS.txt, flexShrink: 1 },
  sectionMarker: { width: 3, height: 18, borderRadius: 2, flexShrink: 0 },
  tabContainer: { flexDirection: "row", gap: 8, marginBottom: 20, alignItems: "stretch" },
  tabsStacked: { flexDirection: "column" },
  tab: { flex: 1, minWidth: 0, minHeight: 44, alignItems: "center", justifyContent: "center", paddingHorizontal: 6, paddingVertical: 10, borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(185,183,227,0.35)", backgroundColor: "rgba(25,27,51,0.78)" },
  tabStacked: { flex: 0, width: "100%" },
  tabText: { color: COLORS.muted, textAlign: "center" },
  glassCard: { borderRadius: 24, padding: 18, overflow: "hidden", borderWidth: StyleSheet.hairlineWidth, backgroundColor: "rgba(21,24,44,0.75)" },
  glassCompact: { padding: 14 },
  cardHeader: { gap: 3, marginBottom: 10 },
  krLabel: { marginBottom: 1 },
  sceneMainTitle: { color: COLORS.txt },
  sceneDesc: { color: COLORS.muted, marginBottom: 20 },
  dialogueList: { gap: 12 },
  bubble: { maxWidth: "94%", minWidth: 0, padding: 13, borderRadius: 17, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(185,183,227,0.30)" },
  bubbleLeft: { alignSelf: "flex-start", backgroundColor: "rgba(30,34,56,0.84)", borderBottomLeftRadius: 6 },
  bubbleRight: { alignSelf: "flex-end", backgroundColor: "rgba(255,255,255,0.10)", borderBottomRightRadius: 6 },
  bubbleHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 5 },
  bubbleChar: { flexShrink: 1 },
  bubbleKr: { color: COLORS.txt, marginBottom: 5 },
  bubbleFr: { color: COLORS.muted },
  typingBubble: { minWidth: 92, paddingVertical: 12 },
  typingDots: { flexDirection: "row", alignItems: "center", gap: 6, paddingTop: 4 },
  dot: { width: 6, height: 6, borderRadius: 3, opacity: 0.85 },
  advanceButton: { alignSelf: "center", maxWidth: "100%", minHeight: 44, flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 8, paddingVertical: 5, gap: 5 },
  tapHint: { flexShrink: 1, color: COLORS.muted },
  toolbox: { marginTop: 28 },
  toolboxTitleRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 },
  toolboxTitle: { color: COLORS.txt, flexShrink: 1 },
  toolboxLine: { flex: 1, minWidth: 8, height: StyleSheet.hairlineWidth, opacity: 0.48 },
  vocabGrid: { gap: 12 },
  vocabGridWide: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", alignItems: "stretch" },
  vocabPressable: { width: "100%" },
  vocabPressableWide: { width: "48.5%" },
  vocabCard: { flex: 1, borderRadius: 20, overflow: "hidden", borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(185,183,227,0.32)", backgroundColor: "rgba(22,25,46,0.84)" },
  vocabContent: { padding: 16 },
  vocabContentCompact: { padding: 13 },
  vocabTopRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  vocabAudioCopy: { flex: 1, minWidth: 0, gap: 2 },
  vocabKr: { color: COLORS.txt },
  vocabRom: {},
  vocabMean: { color: COLORS.txt, marginBottom: 4 },
  vocabCtx: { color: COLORS.muted },
  listenPill: { width: 44, height: 44, flexShrink: 0, alignItems: "center", justifyContent: "center", borderWidth: StyleSheet.hairlineWidth, borderRadius: 22 },
});
