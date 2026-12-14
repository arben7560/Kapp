import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Volume2, AudioLines, ChevronRight } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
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
import { AppBackButton } from "../../../components/ui/app-back-button";
import { ABSOLUTE_FILL } from "../../../constants/layout";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext";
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
  chiliRed: "#F39A91",
  sunsetOrange: "#F5BC82",
  cafeRose: "#E8BBC4",
  txt: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
};

const BBQ_AUDIO = {
  message1: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Dialogue/01 - 삼겹살 2인분 주세요.mp3"),
  message2: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Dialogue/02 - 네, 알겠습니다. 상추도 같이 드릴게요.mp3"),
  message3: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Dialogue/03 - 감사합니다. 불판도 갈아 주실 수 있나요.mp3"),
  message4: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Dialogue/04 - 네, 바로 갈아드릴게요. 맛있게 드세요.mp3"),

  bonAppetit: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/맛있게 드세요__56b9aa2fd13d.mp3"),
  unePortion: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/1인분.mp3"),
  deuxPortions: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/2인분 주세요.mp3"),
  poitrinePorc: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/삼겹살__8880739d7326.mp3"),
  echinePorc: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/목살__8da08333b1df.mp3"),
  laitue: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/상추__16f0deafb1d3.mp3"),
  wrapLaitue: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/쌈__e6508f3b5d1c.mp3"),
  sauceWrap: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/쌈장__78593eb5f6cb.mp3"),
  changerPlaque: require("../../../assets/audio/voc/Gastronomie/Le K-BBQ/Expressions/불판 갈아 주세요__af096ec7a85e.mp3"),
};

const STREET_FOOD_AUDIO = {
  message1: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Dialogue/01 - 이거 많이 매워요.mp3"),
  message2: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Dialogue/02 - 조금 매워요. 그래도 맛있어요.mp3"),
  message3: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Dialogue/03 - 그럼 하나 주세요. 물도 주세요.mp3"),
  message4: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Dialogue/04 - 네, 여기 있어요. 조심해서 드세요.mp3"),

  epice: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/매워요__7927db3158f2.mp3"),
  pasEpice: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/안 매워요__e08362b4e799.mp3"),
  cestCombien: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/얼마예요__9a0b71baaf72.mp3"),
  unSvp: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/하나 주세요__441bb7066e75.mp3"),
  tteokbokki: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/떡볶이__cf1c1fc79255.mp3"),
  eomuk: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/어묵__bccf04881c5e.mp3"),
  hotteok: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/호떡__0edeb069a85e.mp3"),
  aEmporter: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/포장해 주세요__1c392e11a000.mp3"),
  eauSvp: require("../../../assets/audio/voc/Gastronomie/Cuisine de rue/Expressions/물 주세요__1fb483893f41.mp3"),
};
const CULTURE_CAFE_AUDIO = {
  message1: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Dialogue/01 - 아이스 아메리카노 한 잔이랑 치즈케이크 주세요.mp3"),
  message2: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Dialogue/02 - 드시고 가세요 아니면 테이크아웃 하세요.mp3"),
  message3: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Dialogue/03 - 먹고 갈게요. 조용한 자리 있어요.mp3"),
  message4: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Dialogue/04 - 네, 창가 자리가 조용해요. 진동벨 울리면 오세요.mp3"),

  iceAmericano: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Expressions/아이스 아메리카노__9f146cb0b050.mp3"),
  unVerreSvp: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Expressions/한 잔 주세요__2f7c0a37ae8e.mp3"),
  surPlace: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Expressions/드시고 가세요__c072eedfe18d.mp3"),
  takeout: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Expressions/테이크아웃__9d4ceb8beb70.mp3"),
  jindongbel: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Expressions/진동벨__c9ac95f32963.mp3"),
  ambiance: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Expressions/분위기 좋다__65879f250b58.mp3"),
  photo: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Expressions/사진 찍어도 돼요__c071ae7f14f4.mp3"),
  placeCalme: require("../../../assets/audio/voc/Gastronomie/Cafés à Séoul/Expressions/조용한 자리 있어요__613d82fc60d0.mp3"),
};
const SCENES: Scene[] = [
  {
    id: "bbq",
    title: "Le K-BBQ",
    koreanTitle: "고기집 (Gogi-jib)",
    description:
      "L'art de griller la viande et de partager les accompagnements.",
    accent: COLORS.chiliRed,
    image: require("../../../assets/images/bbq.jpg"),
    dialogue: [
      {
        char: "Min-jun",
        kr: "삼겹살 2인분 주세요.",
        fr: "Deux portions de Samgyeopsal s'il vous plaît.",
        side: "me",
        audio: BBQ_AUDIO.message1,
      },
      {
        char: "Seo-yeon",
        kr: "네, 알겠습니다. 상추도 같이 드릴게요.",
        fr: "Oui, bien compris. Je vais aussi vous apporter de la laitue.",
        side: "server",
        audio: BBQ_AUDIO.message2,
      },
      {
        char: "Min-jun",
        kr: "감사합니다. 불판도 갈아 주실 수 있나요?",
        fr: "Merci. Vous pouvez aussi changer la plaque ?",
        side: "me",
        audio: BBQ_AUDIO.message3,
      },
      {
        char: "Seo-yeon",
        kr: "네, 바로 갈아드릴게요. 맛있게 드세요!",
        fr: "Oui, je vous la change tout de suite. Bon appétit !",
        side: "server",
        audio: BBQ_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "맛있게 드세요",
        rom: "Masitge deuseyo",
        mean: "Bon appétit",
        context: "Utilisé par les serveurs ou l'hôte.",
        audio: BBQ_AUDIO.bonAppetit,
      },
      {
        word: "1인분",
        rom: "Il-inbun",
        mean: "Une portion",
        context: "Indispensable pour commander la viande.",
        audio: BBQ_AUDIO.unePortion,
      },
      {
        word: "2인분 주세요",
        rom: "I-inbun juseyo",
        mean: "Deux portions s'il vous plaît",
        context: "Phrase pratique dans un restaurant BBQ.",
        audio: BBQ_AUDIO.deuxPortions,
      },
      {
        word: "삼겹살",
        rom: "Samgyeopsal",
        mean: "Poitrine de porc grillée",
        context: "Un classique absolu du barbecue coréen.",
        audio: BBQ_AUDIO.poitrinePorc,
      },
      {
        word: "목살",
        rom: "Moksal",
        mean: "Échine de porc",
        context: "Autre viande populaire au barbecue.",
        audio: BBQ_AUDIO.echinePorc,
      },
      {
        word: "상추",
        rom: "Sangchu",
        mean: "Laitue",
        context: "Utilisée pour envelopper la viande.",
        audio: BBQ_AUDIO.laitue,
      },
      {
        word: "쌈",
        rom: "Ssam",
        mean: "Wrap de laitue",
        context: "Bouchée avec viande, légumes et sauce.",
        audio: BBQ_AUDIO.wrapLaitue,
      },
      {
        word: "쌈장",
        rom: "Ssamjang",
        mean: "Sauce pour wrap",
        context: "Sauce épaisse souvent servie avec le BBQ.",
        audio: BBQ_AUDIO.sauceWrap,
      },
      {
        word: "불판 갈아 주세요",
        rom: "Bulp’an gara juseyo",
        mean: "Changez la plaque, s'il vous plaît",
        context: "Utile quand la plaque devient trop brûlée.",
        audio: BBQ_AUDIO.changerPlaque,
      },
    ],
  },
  {
    id: "street",
    title: "Cuisine de rue",
    koreanTitle: "길거리 음식",
    description: "Explorer les saveurs rapides et épicées de Myeongdong.",
    accent: COLORS.sunsetOrange,
    image: require("../../../assets/images/streetfood.jpg"),
    dialogue: [
      {
        char: "Sang-ho",
        kr: "이거 많이 매워요?",
        fr: "Est-ce que c'est très épicé ?",
        side: "me",
        audio: STREET_FOOD_AUDIO.message1,
      },
      {
        char: "Chae-young",
        kr: "조금 매워요. 그래도 맛있어요.",
        fr: "C'est un peu épicé. Mais c'est très bon.",
        side: "server",
        audio: STREET_FOOD_AUDIO.message2,
      },
      {
        char: "Sang-ho",
        kr: "그럼 하나 주세요. 물도 주세요.",
        fr: "Alors donnez-m'en un. Et de l'eau aussi s'il vous plaît.",
        side: "me",
        audio: STREET_FOOD_AUDIO.message3,
      },
      {
        char: "Chae-young",
        kr: "네, 여기 있어요. 조심해서 드세요.",
        fr: "Oui, voici. Mangez doucement.",
        side: "server",
        audio: STREET_FOOD_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "매워요",
        rom: "Maewoyo",
        mean: "C'est épicé",
        context: "Mot clé avant de goûter un plat rouge-orange.",
        audio: STREET_FOOD_AUDIO.epice,
      },
      {
        word: "안 매워요?",
        rom: "An maewoyo?",
        mean: "Ce n'est pas épicé ?",
        context: "Très utile si tu crains le piment.",
        audio: STREET_FOOD_AUDIO.pasEpice,
      },
      {
        word: "얼마예요?",
        rom: "Eolmayeyo?",
        mean: "C'est combien ?",
        context: "Pour demander le prix sur un stand.",
        audio: STREET_FOOD_AUDIO.cestCombien,
      },
      {
        word: "하나 주세요",
        rom: "Hana juseyo",
        mean: "Donnez-m'en un",
        context: "Phrase simple et naturelle pour commander.",
        audio: STREET_FOOD_AUDIO.unSvp,
      },
      {
        word: "떡볶이",
        rom: "Tteokbokki",
        mean: "Gâteaux de riz épicés",
        context: "Cuisine de rue coréenne emblématique.",
        audio: STREET_FOOD_AUDIO.tteokbokki,
      },
      {
        word: "어묵",
        rom: "Eomuk",
        mean: "Fish cake",
        context: "Souvent servi sur brochette avec du bouillon.",
        audio: STREET_FOOD_AUDIO.eomuk,
      },
      {
        word: "호떡",
        rom: "Hotteok",
        mean: "Pancake sucré coréen",
        context: "Snack chaud, sucré, souvent hivernal.",
        audio: STREET_FOOD_AUDIO.hotteok,
      },
      {
        word: "포장해 주세요",
        rom: "Pojang-hae juseyo",
        mean: "À emporter s'il vous plaît",
        context: "Pour prendre ton snack avec toi.",
        audio: STREET_FOOD_AUDIO.aEmporter,
      },
      {
        word: "물 주세요",
        rom: "Mul juseyo",
        mean: "De l'eau s'il vous plaît",
        context: "Très utile si c'est trop épicé.",
        audio: STREET_FOOD_AUDIO.eauSvp,
      },
    ],
  },
  {
    id: "cafe",
    title: "Cafés à Séoul",
    koreanTitle: "카페 투어 (Tournée des cafés)",
    description: "Détente dans un café esthétique de Yeonnam-dong.",
    accent: COLORS.cafeRose,
    image: require("../../../assets/images/culturecafe.jpg"),
    dialogue: [
      {
        char: "So-min",
        kr: "아이스 아메리카노 한 잔이랑 치즈케이크 주세요.",
        fr: "Un Americano glacé et un cheesecake s'il vous plaît.",
        side: "me",
        audio: CULTURE_CAFE_AUDIO.message1,
      },
      {
        char: "Hyun-jun",
        kr: "드시고 가세요? 아니면 테이크아웃 하세요?",
        fr: "C'est sur place ? Ou à emporter ?",
        side: "server",
        audio: CULTURE_CAFE_AUDIO.message2,
      },
      {
        char: "So-min",
        kr: "먹고 갈게요. 조용한 자리 있어요?",
        fr: "Je vais consommer ici. Vous avez une place calme ?",
        side: "me",
        audio: CULTURE_CAFE_AUDIO.message3,
      },
      {
        char: "Hyun-jun",
        kr: "네, 창가 자리가 조용해요. 진동벨 울리면 오세요.",
        fr: "Oui, la place près de la fenêtre est calme. Venez quand le bipeur sonne.",
        side: "server",
        audio: CULTURE_CAFE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "아이스 아메리카노",
        rom: "Aiseu Amerikano",
        mean: "Americano glacé",
        context: "Commande très fréquente dans les cafés coréens.",
        audio: CULTURE_CAFE_AUDIO.iceAmericano,
      },
      {
        word: "한 잔 주세요",
        rom: "Han jan juseyo",
        mean: "Un verre s'il vous plaît",
        context: "Structure de base pour commander une boisson.",
        audio: CULTURE_CAFE_AUDIO.unVerreSvp,
      },
      {
        word: "드시고 가세요?",
        rom: "Deusigo gaseyo?",
        mean: "C'est sur place ?",
        context: "Question fréquente au comptoir.",
        audio: CULTURE_CAFE_AUDIO.surPlace,
      },
      {
        word: "테이크아웃",
        rom: "Teikeu-aut",
        mean: "À emporter",
        context: "Mot emprunté à l'anglais, très utilisé.",
        audio: CULTURE_CAFE_AUDIO.takeout,
      },
      {
        word: "진동벨",
        rom: "Jindong-bel",
        mean: "Bipeur / vibreur",
        context: "Objet remis en attendant la commande.",
        audio: CULTURE_CAFE_AUDIO.jindongbel,
      },
      {
        word: "분위기 좋다",
        rom: "Bunwigi jota",
        mean: "L'ambiance est superbe",
        context: "Compliment typique pour un café esthétique.",
        audio: CULTURE_CAFE_AUDIO.ambiance,
      },
      {
        word: "사진 찍어도 돼요?",
        rom: "Sajin jjigeodo dwaeyo?",
        mean: "Je peux prendre une photo ?",
        context: "Très utile dans un café esthétique.",
        audio: CULTURE_CAFE_AUDIO.photo,
      },
      {
        word: "조용한 자리 있어요?",
        rom: "Joyonghan jari isseoyo?",
        mean: "Vous avez une place calme ?",
        context: "Pratique pour travailler ou étudier.",
        audio: CULTURE_CAFE_AUDIO.placeCalme,
      },
    ],
  },
];

export default function GastronomyImmersion() {
  const pedagogicalFrame = usePedagogicalLayout();
  const { width, height, fontScale } = useWindowDimensions();
  const translate = useVocabularyText();
  const compact = width < 360;
  const stackedTabs = fontScale > 1.4 || width < 300;
  const twoColumns = Math.min(width, height) >= 600 && width >= 720 && fontScale <= 1.2;
  const [activeScene, setActiveScene] = useState<Scene>(SCENES[0]);
  const [previousBackground, setPreviousBackground] =
    useState<ImageSourcePropType | null>(null);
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
  const bgFadeAnim = useRef(new Animated.Value(0)).current;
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
    setPreviousBackground(activeScene.image);
    bgFadeAnim.setValue(1);
    setActiveScene(scene);

    Animated.timing(bgFadeAnim, {
      toValue: 0,
      duration: 420,
      easing: Easing.inOut(Easing.quad),
      useNativeDriver: true,
    }).start(() => {
      setPreviousBackground(null);
      bgFadeAnim.setValue(0);
    });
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

        {previousBackground ? (
          <Animated.View
            pointerEvents="none"
            style={[ABSOLUTE_FILL, { opacity: bgFadeAnim }]}
          >
            <ResponsiveImmersiveBackground
              source={previousBackground}
              style={styles.bgLayer}
              fadeDuration={0}
              resizeMode="cover"
            />
          </Animated.View>
        ) : null}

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
              Gastronomie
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
