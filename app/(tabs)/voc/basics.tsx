import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Volume2, AudioLines, ChevronRight } from "lucide-react-native";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AnimatedAppText, AppText } from "../../../components/app-text";
import { AppBackButton } from "../../../components/ui/app-back-button";
import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { ABSOLUTE_FILL } from "../../../constants/layout";
import { usePedagogicalLayout } from "../../../hooks/usePedagogicalLayout";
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
  image: number;
  dialogue: DialogueMessage[];
  expressions: ExpressionItem[];
};

const COLORS = {
  bg: "#0E1125",
  calmBlue: "#8EC9F4",
  softTeal: "#83DCCB",
  pureWhite: "#F8FAFC",
  accentOrange: "#F4B78D",
  txt: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
};

const RENCONTRE_AUDIO = {
  message1: require("../../../assets/audio/voc/Premiers pas/La rencontre/Dialogue/01 - 안녕하세요! 처음 뵙겠습니다.mp3"),
  message2: require("../../../assets/audio/voc/Premiers pas/La rencontre/Dialogue/02 - 네, 안녕하세요. 만나서 반가워요.mp3"),
  message3: require("../../../assets/audio/voc/Premiers pas/La rencontre/Dialogue/03 - 제 이름은 마크예요. 저는 프랑스 사람이에요.mp3"),
  message4: require("../../../assets/audio/voc/Premiers pas/La rencontre/Dialogue/04 - 반갑습니다. 잘 부탁드립니다.mp3"),

  bonjour: require("../../../assets/audio/voc/Premiers pas/La rencontre/Expressions/안녕하세요__492588caa6b5.mp3"),
  enchanteRencontre: require("../../../assets/audio/voc/Premiers pas/La rencontre/Expressions/처음 뵙겠습니다__a76f56e57349.mp3"),
  jeMappelle: require("../../../assets/audio/voc/Premiers pas/La rencontre/Expressions/제 이름은 민지예요__6378fe86133e.mp3"),
  jeSuisFrancais: require("../../../assets/audio/voc/Premiers pas/La rencontre/Expressions/저는 프랑스 사람이에요__7122e768d522.mp3"),
  raviDeTeRencontrer: require("../../../assets/audio/voc/Premiers pas/La rencontre/Expressions/만나서 반가워요__f7a1c0fe12d5.mp3"),
  raviDeVousRencontrer: require("../../../assets/audio/voc/Premiers pas/La rencontre/Expressions/반갑습니다__f974537a5b61.mp3"),
  jeCompteSurVous: require("../../../assets/audio/voc/Premiers pas/La rencontre/Expressions/잘 부탁드립니다__ccb8ef02e239.mp3"),
};

const POLITESSE_AUDIO = {
  message1: require("../../../assets/audio/voc/Premiers pas/Politesse/Dialogue/01 - 죄송해요. 잠시만요.mp3"),
  message2: require("../../../assets/audio/voc/Premiers pas/Politesse/Dialogue/02 - 네, 괜찮습니다. 천천히 하세요.mp3"),
  message3: require("../../../assets/audio/voc/Premiers pas/Politesse/Dialogue/03 - 감사합니다. 저기요, 이거 얼마예요.mp3"),
  message4: require("../../../assets/audio/voc/Premiers pas/Politesse/Dialogue/04 - 여기 있습니다. 만 원입니다.mp3"),

  excusezMoi: require("../../../assets/audio/voc/Premiers pas/Politesse/Expressions/죄송해요__6362614af36b.mp3"),
  gomawoyo: require("../../../assets/audio/voc/Premiers pas/Politesse/Expressions/고마워요__ead0688dc3cf.mp3"),
  jeogiyo: require("../../../assets/audio/voc/Premiers pas/Politesse/Expressions/저기요__9cf606c56758.mp3"),
  merci: require("../../../assets/audio/voc/Premiers pas/Politesse/Expressions/감사합니다__c74886d60fe4.mp3"),
  unInstant: require("../../../assets/audio/voc/Premiers pas/Politesse/Expressions/잠시만요__2d9da920e2dd.mp3"),
  voici: require("../../../assets/audio/voc/Premiers pas/Politesse/Expressions/여기 있습니다__c3aff6e7f238.mp3"),
  pasGrave: require("../../../assets/audio/voc/Premiers pas/Politesse/Expressions/괜찮습니다__c0dc53ac3b6d.mp3"),
};
const EXCUSER_AUDIO = {
  message1: require("../../../assets/audio/voc/Premiers pas/S'excuser/Dialogue/01 - 늦어서 정말 죄송합니다.mp3"),
  message2: require("../../../assets/audio/voc/Premiers pas/S'excuser/Dialogue/02 - 아니에요, 괜찮아요.mp3"),
  message3: require("../../../assets/audio/voc/Premiers pas/S'excuser/Dialogue/03 - 기다리게 해서 미안해요.mp3"),
  message4: require("../../../assets/audio/voc/Premiers pas/S'excuser/Dialogue/04 - 정말 괜찮아요. 그럼 갈까요.mp3"),

  anieyo: require("../../../assets/audio/voc/Premiers pas/S'excuser/Expressions/아니에요__49e494a65729.mp3"),
  desole: require("../../../assets/audio/voc/Premiers pas/S'excuser/Expressions/죄송합니다__fa9d7f91af79.mp3"),
  mianhae: require("../../../assets/audio/voc/Premiers pas/S'excuser/Expressions/미안해__b14fd80eebc5.mp3"),
  mianhaeyo: require("../../../assets/audio/voc/Premiers pas/S'excuser/Expressions/미안해요__d84f4443d550.mp3"),
  retardDesole: require("../../../assets/audio/voc/Premiers pas/S'excuser/Expressions/늦어서 죄송합니다__3d02e70fd32e.mp3"),
  vraimentDesole: require("../../../assets/audio/voc/Premiers pas/S'excuser/Expressions/정말 죄송합니다__b5c8e4b0cec8.mp3"),
  caVa: require("../../../assets/audio/voc/Premiers pas/S'excuser/Expressions/괜찮아요__3ebef1df9949.mp3"),
};
const SCENES: Scene[] = [
  {
    id: "greeting",
    title: "La rencontre",
    koreanTitle: "첫 만남 (Cheot Mannam)",
    description: "Saluer poliment et se présenter pour la première fois.",
    accent: COLORS.calmBlue,
    image: require("../../../assets/images/meet.jpg"),
    dialogue: [
      {
        char: "Marc",
        kr: "안녕하세요! 처음 뵙겠습니다.",
        fr: "Bonjour ! Enchanté de vous rencontrer.",
        side: "me",
        audio: RENCONTRE_AUDIO.message1,
      },
      {
        char: "Hye-rin",
        kr: "네, 안녕하세요. 만나서 반가워요.",
        fr: "Oui, bonjour. Ravi de vous rencontrer.",
        side: "server",
        audio: RENCONTRE_AUDIO.message2,
      },
      {
        char: "Marc",
        kr: "제 이름은 마크예요. 저는 프랑스 사람이에요.",
        fr: "Je m'appelle Marc. Je suis français.",
        side: "me",
        audio: RENCONTRE_AUDIO.message3,
      },
      {
        char: "Hye-rin",
        kr: "반갑습니다. 잘 부탁드립니다.",
        fr: "Enchantée. Je compte sur vous.",
        side: "server",
        audio: RENCONTRE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "안녕하세요",
        rom: "Annyeong-haseyo",
        mean: "Bonjour",
        context: "La salutation universelle et polie.",
        audio: RENCONTRE_AUDIO.bonjour,
      },
      {
        word: "처음 뵙겠습니다",
        rom: "Cheoeum boepgetseumnida",
        mean: "Enchanté de vous rencontrer",
        context: "Forme très polie lors d'une première rencontre.",
        audio: RENCONTRE_AUDIO.enchanteRencontre,
      },
      {
        word: "반갑습니다",
        rom: "Bangapseumnida",
        mean: "Ravi de vous rencontrer",
        context: "Très respectueux, utile en contexte formel.",
        audio: RENCONTRE_AUDIO.raviDeVousRencontrer,
      },
      {
        word: "만나서 반가워요",
        rom: "Mannaseo bangawoyo",
        mean: "Ravi de te/vous rencontrer",
        context: "Forme polie mais plus naturelle au quotidien.",
        audio: RENCONTRE_AUDIO.raviDeTeRencontrer,
      },
      {
        word: "제 이름은 민지예요",
        rom: "Je ireumeun Minji-yeyo",
        mean: "Mon nom est Minji",
        context: "Structure formelle pour se présenter.",
        audio: RENCONTRE_AUDIO.jeMappelle,
      },
      {
        word: "저는 프랑스 사람이에요",
        rom: "Jeoneun Peurangseu saram-ieyo",
        mean: "Je suis français",
        context: "Phrase simple pour dire sa nationalité.",
        audio: RENCONTRE_AUDIO.jeSuisFrancais,
      },
      {
        word: "잘 부탁드립니다",
        rom: "Jal butakdeurimnida",
        mean: "Je compte sur vous",
        context: "Expression culturelle après une présentation.",
        audio: RENCONTRE_AUDIO.jeCompteSurVous,
      },
    ],
  },
  {
    id: "politeness",
    title: "Politesse",
    koreanTitle: "예의 (Yei)",
    description: "Demander un prix poliment dans une boutique.",
    accent: COLORS.softTeal,
    image: require("../../../assets/images/meet.jpg"),
    dialogue: [
      {
        char: "Se-yeon",
        kr: "죄송해요. 잠시만요.",
        fr: "Excusez-moi, je peux regarder un instant ?",
        side: "me",
        audio: POLITESSE_AUDIO.message1,
      },
      {
        char: "Jae-min",
        kr: "네, 괜찮습니다. 천천히 하세요.",
        fr: "Oui, bien sûr. Prenez votre temps.",
        side: "server",
        audio: POLITESSE_AUDIO.message2,
      },
      {
        char: "Se-yeon",
        kr: "감사합니다. 저기요, 이거 얼마예요?",
        fr: "Merci. Excusez-moi, cet article coûte combien ?",
        side: "me",
        audio: POLITESSE_AUDIO.message3,
      },
      {
        char: "Jae-min",
        kr: "여기 있습니다. 만 원입니다.",
        fr: "C'est 10 000 wons.",
        side: "server",
        audio: POLITESSE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "감사합니다",
        rom: "Gamsahamnida",
        mean: "Merci",
        context: "Forme très polie et standard.",
        audio: POLITESSE_AUDIO.merci,
      },
      {
        word: "고마워요",
        rom: "Gomawoyo",
        mean: "Merci",
        context: "Poli, plus doux et quotidien.",
        audio: POLITESSE_AUDIO.gomawoyo,
      },
      {
        word: "죄송해요",
        rom: "Joesonghaeyo",
        mean: "Excusez-moi",
        context: "Pour interpeller ou passer dans la foule.",
        audio: POLITESSE_AUDIO.excusezMoi,
      },
      {
        word: "잠시만요",
        rom: "Jamsimanyo",
        mean: "Un instant / laissez-moi passer",
        context: "Très fréquent dans les transports ou magasins.",
        audio: POLITESSE_AUDIO.unInstant,
      },
      {
        word: "저기요",
        rom: "Jeogiyo",
        mean: "S'il vous plaît / excusez-moi",
        context: "Pour appeler un serveur ou attirer l'attention.",
        audio: POLITESSE_AUDIO.jeogiyo,
      },

      {
        word: "괜찮습니다",
        rom: "Gwaenchansseumnida",
        mean: "Ça va / ce n'est pas grave",
        context: "Forme polie pour rassurer.",
        audio: POLITESSE_AUDIO.pasGrave,
      },
    ],
  },
  {
    id: "apology",
    title: "S'excuser",
    koreanTitle: "사과 (Sagwa)",
    description: "Exprimer des regrets de manière appropriée.",
    accent: COLORS.accentOrange,
    image: require("../../../assets/images/meet.jpg"),
    dialogue: [
      {
        char: "Bo-young",
        kr: "늦어서 정말 죄송합니다.",
        fr: "Je suis vraiment désolé d'être en retard.",
        side: "me",
        audio: EXCUSER_AUDIO.message1,
      },
      {
        char: "Sung-hoon",
        kr: "아니에요, 괜찮아요.",
        fr: "Ce n'est rien, ce n'est pas grave.",
        side: "server",
        audio: EXCUSER_AUDIO.message2,
      },
      {
        char: "Bo-young",
        kr: "기다리게 해서 미안해요.",
        fr: "Désolé de t'avoir fait attendre.",
        side: "me",
        audio: EXCUSER_AUDIO.message3,
      },
      {
        char: "Sung-hoon",
        kr: "정말 괜찮아요. 그럼 갈까요?",
        fr: "Vraiment, ça va. Allons-y ensemble maintenant.",
        side: "server",
        audio: EXCUSER_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "죄송합니다",
        rom: "Joesong-hamnida",
        mean: "Je suis désolé",
        context: "Forme polie et standard d'excuse.",
        audio: EXCUSER_AUDIO.desole,
      },
      {
        word: "정말 죄송합니다",
        rom: "Jeongmal joesong-hamnida",
        mean: "Je suis vraiment désolé",
        context: "Plus intense, pour une vraie faute.",
        audio: EXCUSER_AUDIO.vraimentDesole,
      },
      {
        word: "늦어서 죄송합니다",
        rom: "Neujeoseo joesong-hamnida",
        mean: "Désolé d'être en retard",
        context: "Très utile dans un rendez-vous.",
        audio: EXCUSER_AUDIO.retardDesole,
      },
      {
        word: "미안해요",
        rom: "Mianhaeyo",
        mean: "Désolé",
        context: "Poli, plus doux et personnel.",
        audio: EXCUSER_AUDIO.mianhaeyo,
      },
      {
        word: "미안해",
        rom: "Mianhae",
        mean: "Désolé",
        context: "Familier, avec des amis proches.",
        audio: EXCUSER_AUDIO.mianhae,
      },
      {
        word: "아니에요",
        rom: "Anieyo",
        mean: "Ce n'est rien",
        context: "Réponse naturelle à des excuses.",
        audio: EXCUSER_AUDIO.anieyo,
      },
      {
        word: "괜찮아요",
        rom: "Gwaenchanayo",
        mean: "Ça va / ce n'est pas grave",
        context: "Pour rassurer quelqu'un.",
        audio: EXCUSER_AUDIO.caVa,
      },
    ],
  },
];

export default function FirstStepsImmersion() {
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
              Premiers pas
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
