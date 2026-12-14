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
// DESIGN SYSTEM
// ──────────────────────────────────────────────
const COLORS = {
  bg: "#0E1125",
  pink: "#E7A3CE",
  cyan: "#9CC3F2",
  gold: "#EFCB98",
  txt: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
  glass: "rgba(255,255,255,0.05)",
};

const ROMANCE_AUDIO = {
  message1: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Dialogue/01 - 사실... 너 좋아해.mp3"),
  message2: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Dialogue/02 - 진짜 전혀 몰랐어.mp3"),
  message3: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Dialogue/03 - 부담 주고 싶진 않아. 그냥 말하고 싶었어.mp3"),
  message4: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Dialogue/04 - 고마워. 나도 꿈만 같아.mp3"),
  toolbox1: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Expressions/좋아해__436204814c95.mp3"),
  toolbox2: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Expressions/꿈만 같아__d5c9da92e615.mp3"),
  toolbox3: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Expressions/반하다__c351423460b2.mp3"),
  toolbox4: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Expressions/부담 갖지 마__85b4cbfa6534.mp3"),
  toolbox5: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Expressions/나도 그래__0043955a209e.mp3"),
  toolbox6: require("../../../assets/audio/voc/Culture des K-dramas/La confession/Expressions/진심이야__9388fc2ce132.mp3"),
};

const TENSION_AUDIO = {
  message1: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Dialogue/01 - 정신 차리세요! 이게 최선입니까.mp3"),
  message2: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Dialogue/02 - 죄송합니다. 다시 하겠습니다.mp3"),
  message3: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Dialogue/03 - 이번엔 실망시키지 마세요.mp3"),
  message4: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Dialogue/04 - 네, 꼭 해내겠습니다.mp3"),
  toolbox1: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Expressions/정신 차리세요__7dd78f69a569.mp3"),
  toolbox2: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Expressions/대박__a76fa982c0e6.mp3"),
  toolbox3: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Expressions/실망이야__00fd0b394e84.mp3"),
  toolbox4: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Expressions/죄송합니다__8bb2f50def98.mp3"),
  toolbox5: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Expressions/다시 하겠습니다__fd552b00834d.mp3"),
  toolbox6: require("../../../assets/audio/voc/Culture des K-dramas/Le duel de regards/Expressions/꼭 해내겠습니다__b6f1ff0cbf2a.mp3"),
};

const POCHA_AUDIO = {
  message1: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Dialogue/01 - 짠! 오늘 진짜 수고했어.mp3"),
  message2: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Dialogue/02 - 고마워. 오늘 좀 힘들었어.mp3"),
  message3: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Dialogue/03 - 그래도 잘 버텼어. 잘했어.mp3"),
  message4: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Dialogue/04 - 내일도 화이팅.mp3"),
  toolbox1: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Expressions/짠__88642b4c8486.mp3"),
  toolbox2: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Expressions/수고했어__3c59005917c8.mp3"),
  toolbox3: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Expressions/화이팅__763b80e153bb.mp3"),
  toolbox4: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Expressions/잘 버텼어__5a48468abc01.mp3"),
  toolbox5: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Expressions/오늘 힘들었어__19e992c0e904.mp3"),
  toolbox6: require("../../../assets/audio/voc/Culture des K-dramas/Le repas au pocha/Expressions/내일도 힘내__d3225e327cf5.mp3"),
};

const SCENES = [
  {
    id: "romance",
    tab: "Romance",
    title: "La confession",
    koreanTitle: "고백 (Gobaek)",
    description: "Une soirée pluvieuse sous un parapluie partagé.",
    mood: "Pluie • Silence • Aveu",
    mission:
      "Comprendre une confession douce et savoir répondre naturellement.",
    realLife:
      "À utiliser quand tu veux exprimer un sentiment sans être trop direct.",
    accent: COLORS.pink,
    image: require("../../../assets/images/love.jpg"),
    dialogue: [
      {
        char: "Ji-soo",
        kr: "사실... 너 좋아해.",
        fr: "En fait... je t'aime bien.",
        side: "server",
        audio: ROMANCE_AUDIO.message1,
      },
      {
        char: "Min-ho",
        kr: "진짜? 전혀 몰랐어.",
        fr: "Vraiment ? Je n'en avais aucune idée.",
        side: "me",
        audio: ROMANCE_AUDIO.message2,
      },
      {
        char: "Ji-soo",
        kr: "부담 주고 싶진 않아. 그냥 말하고 싶었어.",
        fr: "Je ne veux pas te mettre la pression. Je voulais juste te le dire.",
        side: "server",
        audio: ROMANCE_AUDIO.message3,
      },
      {
        char: "Min-ho",
        kr: "고마워. 나도 꿈만 같아.",
        fr: "Merci. Pour moi aussi, c'est comme un rêve.",
        side: "me",
        audio: ROMANCE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "좋아해",
        rom: "Joahae",
        mean: "Je t'aime bien",
        context: "Utilisé pour les confessions romantiques.",
        audio: ROMANCE_AUDIO.toolbox1,
      },
      {
        word: "꿈만 같아",
        rom: "Kkum-man gata",
        mean: "C'est comme un rêve",
        context: "Quand on ne croit pas à son bonheur.",
        audio: ROMANCE_AUDIO.toolbox2,
      },
      {
        word: "반하다",

        rom: "Banhada",
        mean: "Tomber sous le charme / Craquer pour",
        context:
          "Exprime le fait d’être séduit ou attiré par quelqu’un ou quelque chose.",
        audio: ROMANCE_AUDIO.toolbox3,
      },
      {
        word: "부담 갖지 마",
        rom: "Budam gatji ma",
        mean: "Ne te mets pas la pression",
        context: "Phrase douce pour rassurer quelqu'un.",
        audio: ROMANCE_AUDIO.toolbox4,
      },
      {
        word: "나도 그래",
        rom: "Nado geurae",
        mean: "Moi aussi",
        context: "Réponse courte et naturelle à un aveu.",
        audio: ROMANCE_AUDIO.toolbox5,
      },
      {
        word: "진심이야",
        rom: "Jinsimiya",
        mean: "Je suis sincère",
        context: "Pour rendre une confession plus claire.",
        audio: ROMANCE_AUDIO.toolbox6,
      },
    ],
  },
  {
    id: "tension",
    tab: "Tension",
    title: "Le duel de regards",
    koreanTitle: "긴장 (Ginjang)",
    description: "Tension électrique dans l'ascenseur de l'entreprise.",
    mood: "Bureau • Pression • Silence",
    mission: "Reconnaître une phrase de tension et répondre avec respect.",
    realLife:
      "Utile dans les situations sérieuses, au travail ou face à une critique.",
    accent: COLORS.cyan,
    image: require("../../../assets/images/office.jpg"),
    dialogue: [
      {
        char: "Seo-jun",
        kr: "정신 차리세요! 이게 최선입니까?",
        fr: "Reprends-toi ! C'est le mieux que tu puisses faire ?",
        side: "server",
        audio: TENSION_AUDIO.message1,
      },
      {
        char: "Ha-eun",
        kr: "죄송합니다. 다시 하겠습니다.",
        fr: "Je suis désolé. Je vais recommencer.",
        side: "me",
        audio: TENSION_AUDIO.message2,
      },
      {
        char: "Seo-jun",
        kr: "이번엔 실망시키지 마세요.",
        fr: "Cette fois, ne me décevez pas.",
        side: "server",
        audio: TENSION_AUDIO.message3,
      },
      {
        char: "Ha-eun",
        kr: "네, 꼭 해내겠습니다.",
        fr: "Oui, je vais absolument y arriver.",
        side: "me",
        audio: TENSION_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "정신 차리세요",
        rom: "Jeongsin chariseyo",
        mean: "Reprends-toi / Réveille-toi",
        context: "Indispensable pour les scènes de bureau.",
        audio: TENSION_AUDIO.toolbox1,
      },
      {
        word: "대박",
        rom: "Daebak",
        mean: "Incroyable / Choquant",
        context: "Utilisé partout, pour le bon ou le mauvais.",
        audio: TENSION_AUDIO.toolbox2,
      },
      {
        word: "실망이야",
        rom: "Silmang-iya",
        mean: "Je suis déçu",
        context: "Phrase fatale pour briser l'ambiance.",
        audio: TENSION_AUDIO.toolbox3,
      },
      {
        word: "죄송합니다",
        rom: "Joesonghamnida",
        mean: "Je suis désolé",
        context: "Formule de base dans une scène sérieuse.",
        audio: TENSION_AUDIO.toolbox4,
      },
      {
        word: "다시 하겠습니다",
        rom: "Dasi hagetseumnida",
        mean: "Je vais recommencer",
        context: "Réponse utile après une critique.",
        audio: TENSION_AUDIO.toolbox5,
      },
      {
        word: "꼭 해내겠습니다",
        rom: "Kkok haenaegetseumnida",
        mean: "Je vais absolument y arriver",
        context: "Phrase déterminée typique des dramas de bureau.",
        audio: TENSION_AUDIO.toolbox6,
      },
    ],
  },
  {
    id: "daily",
    tab: "Pocha",
    title: "Le repas au pocha",
    koreanTitle: "포장마차 (Pocha)",
    description: "Boire du soju après une longue journée.",
    mood: "Nuit • Amitié • Après-travail",
    mission:
      "Comprendre une scène chaleureuse entre amis après une journée difficile.",
    realLife:
      "Très naturel pour encourager quelqu’un ou célébrer un petit moment.",
    accent: COLORS.gold,
    image: require("../../../assets/images/pocha.jpg"),
    dialogue: [
      {
        char: "Pil-Seung",
        kr: "짠! 오늘 진짜 수고했어.",
        fr: "Tchin ! Tu as vraiment bien travaillé aujourd'hui.",
        side: "server",
        audio: POCHA_AUDIO.message1,
      },
      {
        char: "Dora",
        kr: "고마워. 오늘 좀 힘들었어.",
        fr: "Merci. Aujourd'hui, c'était un peu difficile.",
        side: "me",
        audio: POCHA_AUDIO.message2,
      },
      {
        char: "Pil-Seung",
        kr: "그래도 잘 버텼어. 잘했어.",
        fr: "Mais tu as bien tenu. Bravo.",
        side: "server",
        audio: POCHA_AUDIO.message3,
      },
      {
        char: "Dora",
        kr: "내일도 화이팅!",
        fr: "Demain aussi, Fighting !",
        side: "me",
        audio: POCHA_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "짠!",
        rom: "Jjan!",
        mean: "Tchin ! / Santé !",
        context: "Le son des verres qui s'entrechoquent.",
        audio: POCHA_AUDIO.toolbox1,
      },
      {
        word: "수고했어",
        rom: "Sugo-haesseo",
        mean: "Bravo pour tes efforts",
        context: "Se dit après le travail ou une épreuve.",
        audio: POCHA_AUDIO.toolbox2,
      },
      {
        word: "화이팅",
        rom: "Hwaiting",
        mean: "Bon courage / Allez !",
        context: "L'expression de soutien universelle.",
        audio: POCHA_AUDIO.toolbox3,
      },
      {
        word: "잘 버텼어",
        rom: "Jal beotyeosseo",
        mean: "Tu as bien tenu",
        context: "Pour encourager quelqu'un après une journée difficile.",
        audio: POCHA_AUDIO.toolbox4,
      },
      {
        word: "오늘 힘들었어",
        rom: "Oneul himdeureosseo",
        mean: "Aujourd'hui, c'était dur",
        context: "Phrase naturelle pour parler de fatigue.",
        audio: POCHA_AUDIO.toolbox5,
      },
      {
        word: "내일도 힘내",
        rom: "Naeildo himnae",
        mean: "Courage aussi demain",
        context: "Encouragement simple entre amis.",
        audio: POCHA_AUDIO.toolbox6,
      },
    ],
  },
];

export default function KDramaCulture() {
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

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const bgFadeAnim = useRef(new Animated.Value(0)).current;
  const tapHintPulse = useRef(new Animated.Value(0)).current;
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceLockRef = useRef(false);

  useEffect(() => {
    advanceLockRef.current = false;
  }, [isTyping, visibleMessages]);

  useEffect(() => {
    setVisibleMessages(1);
    setIsTyping(false);
    setSelectedWord(null);

    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }

    stopAudio();
    fadeAnim.setValue(0);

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
  const shouldHighlightHint =
    !isTyping && visibleMessages < activeScene.dialogue.length;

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
              Culture des K-dramas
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
                  {scene.tab}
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
