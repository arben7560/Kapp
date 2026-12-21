import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { Volume2, AudioLines, ChevronRight } from "lucide-react-native";
import { useVocabularyText } from "../../../lib/i18n/VocabularyTextContext";
import { useAppLanguage } from "../../../lib/i18n/LanguageProvider";
import { resolveVocabularyExpressionContext } from "../../../lib/i18n/vocabularyText";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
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

const COLORS = {
  bg: "#0E1125",
  medicalBlue: "#8BCBF0",
  safetyGreen: "#8EDDC9",
  emergencyRed: "#F3A09C",
  txt: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
};

const PHARMACIE_AUDIO = {
  message1: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Dialogue/01 - 머리가 아프고 열이 나요.mp3"),
  message2: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Dialogue/02 - 언제부터 아프셨어요.mp3"),
  message3: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Dialogue/03 - 오늘 아침부터 아팠어요.mp3"),
  message4: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Dialogue/04 - 이 약은 식후에 드세요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/감기약__84b2e7293989.mp3"),
  toolbox2: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/소화제__9b927f4a4156.mp3"),
  toolbox3: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/진통제__f2ce5b7fceef.mp3"),
  toolbox4: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/식후__54852c2483b3.mp3"),
  toolbox5: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/식전__d97d66ba4416.mp3"),
};

const HOPITAL_AUDIO = {
  message1: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Dialogue/01 - 어디가 아프세요.mp3"),
  message2: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Dialogue/02 - 어제부터 배가 너무 아파요.mp3"),
  message3: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Dialogue/03 - 열도 나세요.mp3"),
  message4: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Dialogue/04 - 네, 조금 열이 나요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/진찰__24ad61632bbb.mp3"),
  toolbox2: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/처방전__a01cc5e4cf84.mp3"),
  toolbox3: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/보험__9b121c829fa4.mp3"),
  toolbox4: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/어디가 아프세요__24a4520adf3c.mp3"),
  toolbox5: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/배가 아파요__6587699383b2.mp3"),
  toolbox6: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/열이 나요__3070827aab16.mp3"),
};

const URGENCE_AUDIO = {
  message1: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Dialogue/01 - 119입니다. 위치가 어디입니까.mp3"),
  message2: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Dialogue/02 - 사고가 났어요! 구급차가 필요해요.mp3"),
  message3: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Dialogue/03 - 환자는 의식이 있습니까.mp3"),
  message4: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Dialogue/04 - 네, 하지만 많이 다쳤어요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/도와주세요__9450dccbb888.mp3"),
  toolbox2: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/구급차__0cff2da3c03f.mp3"),
  toolbox3: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/조심하세요__f704af3cda7d.mp3"),
  toolbox4: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/사고가 났어요__db6653adb33e.mp3"),
  toolbox5: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/위치가 어디예요__1834a5d681ab.mp3"),
  toolbox6: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/의식이 있어요__6311c8e3522b.mp3"),
};

const SCENES = [
  {
    id: "pharmacy",
    title: "La pharmacie",
    koreanTitle: "약국 (Yak-guk)",
    description: "Demander conseil pour des symptômes courants.",
    accent: COLORS.safetyGreen,
    image: require("../../../assets/images/safety.jpg"),
    dialogue: [
      {
        char: "Seung-ho",
        kr: "머리가 아프고 열이 나요.",
        fr: "J'ai mal à la tête et j'ai de la fièvre.",
        side: "me",
        audio: PHARMACIE_AUDIO.message1,
      },
      {
        char: "Chae-won",
        kr: "언제부터 아프셨어요?",
        fr: "Depuis quand avez-vous mal ?",
        side: "server",
        audio: PHARMACIE_AUDIO.message2,
      },
      {
        char: "Seung-ho",
        kr: "오늘 아침부터 아팠어요.",
        fr: "J'ai mal depuis ce matin.",
        side: "me",
        audio: PHARMACIE_AUDIO.message3,
      },
      {
        char: "Chae-won",
        kr: "이 약은 식후에 드세요.",
        fr: "Prenez ce médicament après le repas.",
        side: "server",
        audio: PHARMACIE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "감기약",
        rom: "Gamgi-yak",
        mean: "Médicament contre le rhume",
        context: "Utile pour demander un traitement simple.",
        audio: PHARMACIE_AUDIO.toolbox1,
      },
      {
        word: "소화제",
        rom: "Sohwa-jae",
        mean: "Médicament pour la digestion",
        context: "Utile pour demander un traitement simple.",
        audio: PHARMACIE_AUDIO.toolbox2,
      },
      {
        word: "진통제",
        rom: "Jintong-je",
        mean: "Antidouleur",
        context: "Pour les maux de tête ou de dents.",
        audio: PHARMACIE_AUDIO.toolbox3,
      },
      {
        word: "식후",
        rom: "Sik-hu",
        mean: "Après le repas",
        context: "Instruction fréquente pour prendre un médicament.",
        audio: PHARMACIE_AUDIO.toolbox4,
      },
      {
        word: "식전",
        rom: "Sik-jeon",
        mean: "Avant le repas",
        context: "Instruction fréquente pour prendre un médicament avant de manger.",
        audio: PHARMACIE_AUDIO.toolbox5,
      },
    ],
  },
  {
    id: "hospital",
    title: "L’hôpital",
    koreanTitle: "병원 (Byeong-won)",
    description: "Expliquer une douleur pendant une consultation.",
    accent: COLORS.medicalBlue,
    image: require("../../../assets/images/safety.jpg"),
    dialogue: [
      {
        char: "Hye-jin",
        kr: "어디가 아프세요?",
        fr: "Où avez-vous mal ?",
        side: "server",
        audio: HOPITAL_AUDIO.message1,
      },
      {
        char: "Dong-hyun",
        kr: "어제부터 배가 너무 아파요.",
        fr: "J'ai très mal au ventre depuis hier.",
        side: "me",
        audio: HOPITAL_AUDIO.message2,
      },
      {
        char: "Hye-jin",
        kr: "열도 나세요?",
        fr: "Vous avez aussi de la fièvre ?",
        side: "server",
        audio: HOPITAL_AUDIO.message3,
      },
      {
        char: "Dong-hyun",
        kr: "네, 조금 열이 나요.",
        fr: "Oui, j'ai un peu de fièvre.",
        side: "me",
        audio: HOPITAL_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "진찰",
        rom: "Jinchal",
        mean: "Consultation médicale",
        context: "Quand le médecin vous examine.",
        audio: HOPITAL_AUDIO.toolbox1,
      },
      {
        word: "처방전",
        rom: "Cheobang-jeon",
        mean: "Ordonnance",
        context: "À présenter à la pharmacie après la visite.",
        audio: HOPITAL_AUDIO.toolbox2,
      },
      {
        word: "보험",
        rom: "Boheom",
        mean: "Assurance",
        context: "Souvent demandé à l'accueil.",
        audio: HOPITAL_AUDIO.toolbox3,
      },
      {
        word: "어디가 아프세요?",
        rom: "Eodiga apeuseyo?",
        mean: "Où avez-vous mal ?",
        context: "Question très fréquente pendant une consultation.",
        audio: HOPITAL_AUDIO.toolbox4,
      },
      {
        word: "배가 아파요",
        rom: "Baega apayo",
        mean: "J'ai mal au ventre",
        context: "Phrase simple pour décrire une douleur courante.",
        audio: HOPITAL_AUDIO.toolbox5,
      },
      {
        word: "열이 나요",
        rom: "Yeori nayo",
        mean: "J'ai de la fièvre",
        context: "Symptôme essentiel à expliquer au médecin.",
        audio: HOPITAL_AUDIO.toolbox6,
      },
    ],
  },
  {
    id: "emergency",
    title: "Urgence 119",
    koreanTitle: "응급 상황",
    description: "Appeler les secours et signaler une urgence.",
    accent: COLORS.emergencyRed,
    image: require("../../../assets/images/safety.jpg"),
    dialogue: [
      {
        char: "Ye-jin",
        kr: "119입니다. 위치가 어디입니까?",
        fr: "Ici le 119. Où êtes-vous ?",
        side: "server",
        audio: URGENCE_AUDIO.message1,
      },
      {
        char: "Sung-ho",
        kr: "사고가 났어요! 구급차가 필요해요.",
        fr: "Il y a eu un accident ! J'ai besoin d'une ambulance.",
        side: "me",
        audio: URGENCE_AUDIO.message2,
      },
      {
        char: "Ye-jin",
        kr: "환자는 의식이 있습니까?",
        fr: "La personne est-elle consciente ?",
        side: "server",
        audio: URGENCE_AUDIO.message3,
      },
      {
        char: "Sung-ho",
        kr: "네, 하지만 많이 다쳤어요.",
        fr: "Oui, mais elle est gravement blessée.",
        side: "me",
        audio: URGENCE_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "도와주세요!",
        rom: "Dowajuseyo!",
        mean: "Aidez-moi !",
        context: "La phrase essentielle en cas de danger.",
        audio: URGENCE_AUDIO.toolbox1,
      },
      {
        word: "구급차",
        rom: "Gugeup-cha",
        mean: "Ambulance",
        context: "À demander en cas d'urgence médicale.",
        audio: URGENCE_AUDIO.toolbox2,
      },
      {
        word: "조심하세요",
        rom: "Josim-haseyo",
        mean: "Faites attention",
        context: "Pour prévenir quelqu'un d'un danger.",
        audio: URGENCE_AUDIO.toolbox3,
      },
      {
        word: "사고가 났어요",
        rom: "Sagoga nasseoyo",
        mean: "Il y a eu un accident",
        context: "Phrase cruciale pour signaler une urgence.",
        audio: URGENCE_AUDIO.toolbox4,
      },
      {
        word: "위치가 어디예요?",
        rom: "Wichiga eodiyeyo?",
        mean: "Quelle est la position ?",
        context: "Question centrale lors d'un appel aux secours.",
        audio: URGENCE_AUDIO.toolbox5,
      },
      {
        word: "의식이 있어요",
        rom: "Uisigi isseoyo",
        mean: "La personne est consciente",
        context: "Information importante à donner au 119.",
        audio: URGENCE_AUDIO.toolbox6,
      },
    ],
  },
];

export default function HealthEmergency() {
  const pedagogicalFrame = usePedagogicalLayout();
  const { width, height, fontScale } = useWindowDimensions();
  const translate = useVocabularyText();
  const { locale } = useAppLanguage();
  const compact = width < 360;
  const stackedTabs = fontScale > 1.4 || width < 300;
  const twoColumns = Math.min(width, height) >= 600 && width >= 720 && fontScale <= 1.2;
  const [activeScene, setActiveScene] = useState(SCENES[0]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const { playAudio, stopAudio } = useVocAudio(setSelectedWord);
  const [visibleMessages, setVisibleMessages] = useState(1);
  const [isTyping, setIsTyping] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const tapHintPulse = useRef(new Animated.Value(0)).current;
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const advanceLockRef = useRef(false);

  useEffect(() => {
    advanceLockRef.current = false;
  }, [isTyping, visibleMessages]);

  useEffect(() => {
    stopAudio();
    fadeAnim.setValue(0);
    setVisibleMessages(1);
    setIsTyping(false);
    setSelectedWord(null);

    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }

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
              Urgences et santé
            </AppText>
          </View>

          <View style={[styles.tabContainer, stackedTabs && styles.tabsStacked]}>
            {SCENES.map((scene) => (
              <Pressable
                key={scene.id}
                onPress={() => setActiveScene(scene)}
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
                          {resolveVocabularyExpressionContext("sante", exp.word, exp.context, locale)}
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
