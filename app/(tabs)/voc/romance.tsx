import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Volume2, AudioLines, ChevronRight } from "lucide-react-native";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { usePedagogicalLayout } from "../../../hooks/usePedagogicalLayout";
import { AnimatedAppText, AppText } from "../../../components/app-text";
import { AppBackButton } from "../../../components/ui/app-back-button";
import { ABSOLUTE_FILL } from "../../../constants/layout";
import { useVocAudio } from "../../../hooks/useVocAudio";
import { VOC_DIALOGUE_COPY } from "../../../hooks/useVocDialogue";

// ──────────────────────────────────────────────
// DESIGN SYSTEM — ROMANCE EDITION
// ──────────────────────────────────────────────
const COLORS = {
  bg: "#0E1125",
  romance: "#EAA5CB",
  lavender: "#BDAAF4",
  heart: "#F2A5B5",
  gold: "#FDE047",
  txt: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
};

const SOGETING_AUDIO = {
  message1: require("../../../assets/audio/voc/Rencontres/Le sogeting/Dialogue/01 - 사진보다 실물이 더 잘생기셨네요.mp3"),
  message2: require("../../../assets/audio/voc/Rencontres/Le sogeting/Dialogue/02 - 아니에요. 준수 씨도 인상이 참 좋으세요.mp3"),
  message3: require("../../../assets/audio/voc/Rencontres/Le sogeting/Dialogue/03 - 혹시 이상형이 어떻게 되세요.mp3"),
  message4: require("../../../assets/audio/voc/Rencontres/Le sogeting/Dialogue/04 - 대화가 잘 통하는 사람이 좋아요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Rencontres/Le sogeting/Expressions/소개팅__5d0837e3a7f4.mp3"),
  toolbox2: require("../../../assets/audio/voc/Rencontres/Le sogeting/Expressions/이상형__7c39d6b22e33.mp3"),
  toolbox3: require("../../../assets/audio/voc/Rencontres/Le sogeting/Expressions/첫눈에 반하다__46e83ccf7d8c.mp3"),
  toolbox4: require("../../../assets/audio/voc/Rencontres/Le sogeting/Expressions/대화가 잘 통해요__15b3168fb070.mp3"),
  toolbox5: require("../../../assets/audio/voc/Rencontres/Le sogeting/Expressions/실물이 더 예쁘시네요__eac2a98e5c12.mp3"),
  toolbox6: require("../../../assets/audio/voc/Rencontres/Le sogeting/Expressions/다음에 또 만날까요__efefced667b3.mp3"),
};

const SOME_AUDIO = {
  message1: require("../../../assets/audio/voc/Rencontres/Le sseom/Dialogue/01 - 밤공기가 차네요. 제 옷 입을래요.mp3"),
  message2: require("../../../assets/audio/voc/Rencontres/Le sseom/Dialogue/02 - 괜찮아요. 고마워요.mp3"),
  message3: require("../../../assets/audio/voc/Rencontres/Le sseom/Dialogue/03 - 우리 지금... 무슨 사이예요.mp3"),
  message4: require("../../../assets/audio/voc/Rencontres/Le sseom/Dialogue/04 - 나도 잘 모르겠어요. 그런데 보고 싶었어요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Rencontres/Le sseom/Expressions/썸__8e2f17f957d8.mp3"),
  toolbox2: require("../../../assets/audio/voc/Rencontres/Le sseom/Expressions/밀당__7e368f456057.mp3"),
  toolbox3: require("../../../assets/audio/voc/Rencontres/Le sseom/Expressions/보고 싶어__6de830f5b6c1.mp3"),
  toolbox4: require("../../../assets/audio/voc/Rencontres/Le sseom/Expressions/우리 무슨 사이예요__a50b0c71651a.mp3"),
  toolbox5: require("../../../assets/audio/voc/Rencontres/Le sseom/Expressions/괜찮아요__0ca293b00ce4.mp3"),
  toolbox6: require("../../../assets/audio/voc/Rencontres/Le sseom/Expressions/더 알고 싶어요__12c07aad1fb6.mp3"),
};

const COUPLE_AUDIO = {
  message1: require("../../../assets/audio/voc/Rencontres/Le couple/Dialogue/01 - 나랑 사귈래.mp3"),
  message2: require("../../../assets/audio/voc/Rencontres/Le couple/Dialogue/02 - 응... 나도 같은 마음이야.mp3"),
  message3: require("../../../assets/audio/voc/Rencontres/Le couple/Dialogue/03 - 평생 지켜줄게.mp3"),
  message4: require("../../../assets/audio/voc/Rencontres/Le couple/Dialogue/04 - 우리 절대 헤어지지 말자.mp3"),
  toolbox1: require("../../../assets/audio/voc/Rencontres/Le couple/Expressions/사귀자__94db863afb71.mp3"),
  toolbox2: require("../../../assets/audio/voc/Rencontres/Le couple/Expressions/고무신__bdf5095122ad.mp3"),
  toolbox3: require("../../../assets/audio/voc/Rencontres/Le couple/Expressions/영원히__4b553384faae.mp3"),
  toolbox4: require("../../../assets/audio/voc/Rencontres/Le couple/Expressions/나랑 사귈래__1d64ec484d9e.mp3"),
  toolbox5: require("../../../assets/audio/voc/Rencontres/Le couple/Expressions/같은 마음이야__1fade24c891f.mp3"),
  toolbox6: require("../../../assets/audio/voc/Rencontres/Le couple/Expressions/헤어지지 말자__c43111d18710.mp3"),
};

const SCENES = [
  {
    id: "sogeting",
    title: "Le sogeting",
    koreanTitle: "Le rendez-vous",
    description: "Le premier rendez-vous arrangé dans un café chic de Gangnam.",
    accent: COLORS.romance,
    image: require("../../../assets/images/sogeting.jpg"),
    dialogue: [
      {
        char: "Mirae",
        kr: "사진보다 실물이 더 잘생기셨네요.",
        fr: "Vous êtes encore plus beau qu'en photo.",
        side: "server",
        audio: SOGETING_AUDIO.message1,
      },
      {
        char: "Kyung Seok",
        kr: "아니에요. 준수 씨도 인상이 참 좋으세요.",
        fr: "Ce n'est rien. Vous avez une très bonne impression aussi, Jun-su.",
        side: "me",
        audio: SOGETING_AUDIO.message2,
      },
      {
        char: "Mirae",
        kr: "혹시 이상형이 어떻게 되세요?",
        fr: "Quel est votre type idéal ?",
        side: "server",
        audio: SOGETING_AUDIO.message3,
      },
      {
        char: "Kyung Seok",
        kr: "대화가 잘 통하는 사람이 좋아요.",
        fr: "J'aime les personnes avec qui la conversation passe bien.",
        side: "me",
        audio: SOGETING_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "소개팅",
        rom: "Sogeting",
        mean: "Blind date",
        context: "Rendez-vous arrangé par des amis communs.",
        audio: SOGETING_AUDIO.toolbox1,
      },
      {
        word: "이상형",
        rom: "Isang-hyeong",
        mean: "Type idéal",
        context: "La question incontournable du premier RDV.",
        audio: SOGETING_AUDIO.toolbox2,
      },
      {
        word: "첫눈에 반하다",
        rom: "Cheonnune banhada",
        mean: "Avoir le coup de foudre",
        context: "Tomber amoureux au premier regard.",
        audio: SOGETING_AUDIO.toolbox3,
      },
      {
        word: "대화가 잘 통해요",
        rom: "Daehwaga jal tonghaeyo",
        mean: "La conversation passe bien",
        context: "Compliment naturel pendant un premier rendez-vous.",
        audio: SOGETING_AUDIO.toolbox4,
      },
      {
        word: "실물이 더 예쁘시네요",
        rom: "Silmuri deo yeppeusineyo",
        mean: "Vous êtes plus jolie en vrai",
        context: "Compliment direct, à utiliser avec tact.",
        audio: SOGETING_AUDIO.toolbox5,
      },
      {
        word: "다음에 또 만날까요?",
        rom: "Daeume tto mannalkkayo?",
        mean: "On se revoit la prochaine fois ?",
        context: "Phrase utile pour proposer un deuxième rendez-vous.",
        audio: SOGETING_AUDIO.toolbox6,
      },
    ],
  },
  {
    id: "sseom",
    title: "Le sseom",
    koreanTitle: "Premiers flirts",
    description: "Flirt et tension au bord du fleuve Han à minuit.",
    accent: COLORS.lavender,
    image: require("../../../assets/images/han.jpg"),
    dialogue: [
      {
        char: "Do-yun",
        kr: "밤공기가 차네요. 제 옷 입을래요?",
        fr: "L'air de la nuit est froid. Vous voulez porter ma veste ?",
        side: "server",
        audio: SOME_AUDIO.message1,
      },
      {
        char: "Hae-in",
        kr: "괜찮아요. 고마워요.",
        fr: "Ça va. Mais merci quand même.",
        side: "me",
        audio: SOME_AUDIO.message2,
      },
      {
        char: "Do-yun",
        kr: "우리 지금... 무슨 사이예요?",
        fr: "Nous... c'est quoi notre relation actuellement ?",
        side: "server",
        audio: SOME_AUDIO.message3,
      },
      {
        char: "Hae-in",
        kr: "나도 잘 모르겠어요. 그런데 보고 싶었어요.",
        fr: "Je ne sais pas vraiment. Mais tu m'as manqué.",
        side: "me",
        audio: SOME_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "썸",
        rom: "Sseom",
        mean: "Le 'Some'",
        context: "La phase d'ambiguïté avant d'être en couple.",
        audio: SOME_AUDIO.toolbox1,
      },
      {
        word: "밀당",
        rom: "Mildang",
        mean: "Suis-moi, je te fuis",
        context: "Le jeu de 'pousse-tire' émotionnel.",
        audio: SOME_AUDIO.toolbox2,
      },
      {
        word: "보고 싶어",
        rom: "Bogo sipeo",
        mean: "Tu me manques",
        context: "Expression de manque et d'affection.",
        audio: SOME_AUDIO.toolbox3,
      },
      {
        word: "우리 무슨 사이예요?",
        rom: "Uri museun saiyeyo?",
        mean: "C'est quoi notre relation ?",
        context: "La grande question dans une relation ambiguë.",
        audio: SOME_AUDIO.toolbox4,
      },
      {
        word: "괜찮아요",
        rom: "Gwaenchanayo",
        mean: "Ça va / C'est bon",
        context: "Réponse douce quand on ne veut pas trop en dire.",
        audio: SOME_AUDIO.toolbox5,
      },
      {
        word: "더 알고 싶어요",
        rom: "Deo algo sipeoyo",
        mean: "J'aimerais mieux vous connaître",
        context: "Phrase polie pour faire avancer le flirt.",
        audio: SOME_AUDIO.toolbox6,
      },
    ],
  },
  {
    id: "couple",
    title: "Le couple",
    koreanTitle: "Le couple",
    description: "Promesse d'éternité à la N Seoul Tower.",
    accent: COLORS.heart,
    image: require("../../../assets/images/tower.jpg"),
    dialogue: [
      {
        char: "Eun-ji",
        kr: "나랑 사귈래?",
        fr: "Tu veux sortir avec moi ?",
        side: "server",
        audio: COUPLE_AUDIO.message1,
      },
      {
        char: "Tae-yang",
        kr: "응... 나도 같은 마음이야.",
        fr: "Oui... je ressens la même chose.",
        side: "me",
        audio: COUPLE_AUDIO.message2,
      },
      {
        char: "Eun-ji",
        kr: "평생 지켜줄게.",
        fr: "Je te protégerai toute ma vie.",
        side: "server",
        audio: COUPLE_AUDIO.message3,
      },
      {
        char: "Tae-yang",
        kr: "우리 절대 헤어지지 말자.",
        fr: "Ne nous séparons jamais.",
        side: "me",
        audio: COUPLE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "사귀자",
        rom: "Sagwija",
        mean: "Sortons ensemble",
        context: "La phrase officielle pour devenir un couple.",
        audio: COUPLE_AUDIO.toolbox1,
      },
      {
        word: "고무신",
        rom: "Gomusin",
        mean: "Attendre son militaire",
        context: "Expression pour une fille dont le copain est à l'armée.",
        audio: COUPLE_AUDIO.toolbox2,
      },
      {
        word: "영원히",
        rom: "Yeongwonhi",
        mean: "Pour toujours",
        context: "Le serment romantique ultime.",
        audio: COUPLE_AUDIO.toolbox3,
      },
      {
        word: "나랑 사귈래?",
        rom: "Narang sagwillae?",
        mean: "Tu veux sortir avec moi ?",
        context: "Version plus complète et naturelle de la demande.",
        audio: COUPLE_AUDIO.toolbox4,
      },
      {
        word: "같은 마음이야",
        rom: "Gateun maeumiya",
        mean: "Je ressens la même chose",
        context: "Réponse tendre à une déclaration.",
        audio: COUPLE_AUDIO.toolbox5,
      },
      {
        word: "헤어지지 말자",
        rom: "Heeojiji malja",
        mean: "Ne nous séparons pas",
        context: "Promesse romantique très drama.",
        audio: COUPLE_AUDIO.toolbox6,
      },
    ],
  },
];

export default function RomanceDating() {
  const pedagogicalFrame = usePedagogicalLayout();
  const { width, height, fontScale } = useWindowDimensions();
  const translate = useVocabularyText();
  const compact = width < 360;
  const stackedTabs = fontScale > 1.4 || width < 300;
  const twoColumns = Math.min(width, height) >= 600 && width >= 720 && fontScale <= 1.2;
  const [activeScene, setActiveScene] = useState(SCENES[0]);
  const [previousBackground, setPreviousBackground] =
    useState<ImageSourcePropType | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const { playAudio, stopAudio } = useVocAudio(setSelectedWord);
  const [visibleMessages, setVisibleMessages] = useState(1);
  const [isTyping, setIsTyping] = useState(false);

  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [bgFadeAnim] = useState(() => new Animated.Value(0));
  const [tapHintPulse] = useState(() => new Animated.Value(0));
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceLockRef = useRef(false);

  useEffect(() => {
    advanceLockRef.current = false;
  }, [isTyping, visibleMessages]);

  useEffect(() => {
    fadeAnim.setValue(0);

    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }

    stopAudio();

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      easing: Easing.out(Easing.back(1)),
      useNativeDriver: true,
    }).start();
  }, [activeScene, fadeAnim, stopAudio]);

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

      if (typingTimer.current) {
        clearTimeout(typingTimer.current);
      }

      stopAudio();
    };
  }, [tapHintPulse, stopAudio]);

  const advanceDialogue = () => {
    if (isTyping || advanceLockRef.current) return;

    if (visibleMessages >= activeScene.dialogue.length) {
      Vibration.vibrate(8);
      setVisibleMessages(1);
      setIsTyping(false);
      return;
    }

    const nextMessage = activeScene.dialogue[visibleMessages];
    const nextMessageId = `${activeScene.id}-dialogue-${visibleMessages}`;
    advanceLockRef.current = true;

    Vibration.vibrate(8);

    if (nextMessage.side === "server") {
      setIsTyping(true);

      const delay = 600 + Math.floor(Math.random() * 301);

      typingTimer.current = setTimeout(() => {
        setIsTyping(false);
        setVisibleMessages((prev) =>
          Math.min(prev + 1, activeScene.dialogue.length),
        );
        void playAudio(nextMessage.audio, nextMessageId);
      }, delay);

      return;
    }

    setVisibleMessages((prev) =>
      Math.min(prev + 1, activeScene.dialogue.length),
    );
    void playAudio(nextMessage.audio, nextMessageId);
  };

  const handleSceneChange = (scene: (typeof SCENES)[number]) => {
    if (scene.id === activeScene.id) return;

    setSelectedWord(null);
    setVisibleMessages(1);
    setIsTyping(false);

    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }

    stopAudio();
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

  const shouldHighlightHint =
    !isTyping && visibleMessages < activeScene.dialogue.length;

  const hintText = visibleMessages >= activeScene.dialogue.length
    ? VOC_DIALOGUE_COPY.restart
    : isTyping ? VOC_DIALOGUE_COPY.typing : VOC_DIALOGUE_COPY.continue;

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
              Rencontres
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
                  {scene.koreanTitle}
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
