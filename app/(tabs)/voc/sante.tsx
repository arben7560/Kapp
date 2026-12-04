import { ResponsiveImmersiveBackground } from "../../../components/ui/responsive-immersive-background";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { usePedagogicalLayout } from "../../../hooks/usePedagogicalLayout";
import { AnimatedAppText, AppText } from "../../../components/app-text";
import { AppBackButton } from "../../../components/ui/app-back-button";
import {
  ABSOLUTE_FILL,
  RESPONSIVE_AUDIO_COPY_MIN_WIDTH,
} from "../../../constants/layout";
import { useVocAudio } from "../../../hooks/useVocAudio";
import { VOC_DIALOGUE_COPY } from "../../../hooks/useVocDialogue";

const COLORS = {
  bg: "#020306",
  medicalBlue: "#38BDF8",
  safetyGreen: "#34D399",
  emergencyRed: "#FB7185",
  txt: "rgba(255,255,255,0.96)",
  muted: "rgba(255,255,255,0.60)",
};

const PHARMACIE_AUDIO = {
  message1: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Dialogue/01 - 머리가 아프고 열이 나요.mp3"),
  message2: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Dialogue/02 - 언제부터 아프셨어요.mp3"),
  message3: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Dialogue/03 - 오늘 아침부터 아팠어요.mp3"),
  message4: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Dialogue/04 - 이 약은 식후에 드세요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/감기약.mp3"),
  toolbox2: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/소화제.mp3"),
  toolbox3: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/진통제.mp3"),
  toolbox4: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/식후.mp3"),
  toolbox5: require("../../../assets/audio/voc/Urgences et santé/La pharmacie/Expressions/식전.mp3"),
};

const HOPITAL_AUDIO = {
  message1: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Dialogue/01 - 어디가 아프세요.mp3"),
  message2: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Dialogue/02 - 어제부터 배가 너무 아파요.mp3"),
  message3: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Dialogue/03 - 열도 나세요.mp3"),
  message4: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Dialogue/04 - 네, 조금 열이 나요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/진찰.mp3"),
  toolbox2: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/처방전.mp3"),
  toolbox3: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/보험.mp3"),
  toolbox4: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/어디가 아프세요.mp3"),
  toolbox5: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/배가 아파요.mp3"),
  toolbox6: require("../../../assets/audio/voc/Urgences et santé/L’hôpital/Expressions/열이 나요.mp3"),
};

const URGENCE_AUDIO = {
  message1: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Dialogue/01 - 119입니다. 위치가 어디입니까.mp3"),
  message2: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Dialogue/02 - 사고가 났어요! 구급차가 필요해요.mp3"),
  message3: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Dialogue/03 - 환자는 의식이 있습니까.mp3"),
  message4: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Dialogue/04 - 네, 하지만 많이 다쳤어요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/도와주세요.mp3"),
  toolbox2: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/구급차.mp3"),
  toolbox3: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/조심하세요.mp3"),
  toolbox4: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/사고가 났어요.mp3"),
  toolbox5: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/위치가 어디예요.mp3"),
  toolbox6: require("../../../assets/audio/voc/Urgences et santé/Urgence 119/Expressions/의식이 있어요.mp3"),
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
        char: "Han Chae-won",
        kr: "머리가 아프고 열이 나요.",
        fr: "J'ai mal à la tête et j'ai de la fièvre.",
        side: "me",
        audio: PHARMACIE_AUDIO.message1,
      },
      {
        char: "Yoon Seung-ho",
        kr: "언제부터 아프셨어요?",
        fr: "Depuis quand avez-vous mal ?",
        side: "server",
        audio: PHARMACIE_AUDIO.message2,
      },
      {
        char: "Han Chae-won",
        kr: "오늘 아침부터 아팠어요.",
        fr: "J'ai mal depuis ce matin.",
        side: "me",
        audio: PHARMACIE_AUDIO.message3,
      },
      {
        char: "Yoon Seung-ho",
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
        char: "Seo Hye-jin",
        kr: "어디가 아프세요?",
        fr: "Où avez-vous mal ?",
        side: "server",
        audio: HOPITAL_AUDIO.message1,
      },
      {
        char: "Lim Dong-hyun",
        kr: "어제부터 배가 너무 아파요.",
        fr: "J'ai très mal au ventre depuis hier.",
        side: "me",
        audio: HOPITAL_AUDIO.message2,
      },
      {
        char: "Seo Hye-jin",
        kr: "열도 나세요?",
        fr: "Vous avez aussi de la fièvre ?",
        side: "server",
        audio: HOPITAL_AUDIO.message3,
      },
      {
        char: "Lim Dong-hyun",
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
        char: "Shin Ye-jin",
        kr: "119입니다. 위치가 어디입니까?",
        fr: "Ici le 119. Où êtes-vous ?",
        side: "server",
        audio: URGENCE_AUDIO.message1,
      },
      {
        char: "Bae Sung-ho",
        kr: "사고가 났어요! 구급차가 필요해요.",
        fr: "Il y a eu un accident ! J'ai besoin d'une ambulance.",
        side: "me",
        audio: URGENCE_AUDIO.message2,
      },
      {
        char: "Shin Ye-jin",
        kr: "환자는 의식이 있습니까?",
        fr: "La personne est-elle consciente ?",
        side: "server",
        audio: URGENCE_AUDIO.message3,
      },
      {
        char: "Bae Sung-ho",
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

  return (
    <SafeAreaView style={styles.container}>
      <ResponsiveImmersiveBackground source={activeScene.image} style={styles.bg}>
        <LinearGradient
          colors={["rgba(2,3,6,0.34)", "rgba(2,3,6,0.64)", "rgba(2,3,6,0.93)"]}
          locations={[0, 0.48, 1]}
          style={styles.overlay}
          pointerEvents="none"
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scroll, pedagogicalFrame]}
        >
          <View style={styles.topNav}>
            <AppBackButton />
            <View style={styles.navTitleWrap}>
              <AppText variant="cardTitle" style={styles.navTitle}>
                Urgences et santé
              </AppText>
            </View>
          </View>

          <View style={styles.tabContainer}>
            {SCENES.map((scene) => (
              <Pressable
                key={scene.id}
                onPress={() => setActiveScene(scene)}
                style={[
                  styles.tab,
                  activeScene.id === scene.id && {
                    borderColor: activeScene.accent,
                    backgroundColor: "rgba(255,255,255,0.08)",
                  },
                ]}
              >
                <AppText
                  variant="label"
                  lineContract="localizedLabel"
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
            <BlurView intensity={45} tint="dark" style={styles.medicalCard}>
              <LinearGradient
                colors={[
                  `${activeScene.accent}28`,
                  "rgba(4,8,18,0.18)",
                  "transparent",
                ]}
                style={ABSOLUTE_FILL}
              />

              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.cardDot,
                    { backgroundColor: activeScene.accent },
                  ]}
                />
                <AppText
                  variant="koreanSecondary"
                  script="korean"
                  lineContract="singleLine"
                  style={[styles.sceneSubtitle, { color: activeScene.accent }]}
                >
                  {activeScene.koreanTitle}
                </AppText>
              </View>

              <AppText
                accessibilityRole="header"
                variant="sceneTitle"
                style={styles.sceneTitle}
              >
                {activeScene.title}
              </AppText>
              <AppText variant="body" style={styles.sceneDesc}>
                {activeScene.description}
              </AppText>

              <Pressable onPress={advanceDialogue} style={styles.dialogueArea}>
                {activeScene.dialogue
                  .slice(0, visibleMessages)
                  .map((item, idx) => {
                    const dialogueId = `${activeScene.id}-dialogue-${idx}`;
                    const isMe = item.side === "me";
                    const isActive = selectedWord === dialogueId;

                    return (
                      <Pressable
                        key={dialogueId}
                        onPress={(event) => {
                          event.stopPropagation();
                          playAudio(item.audio, dialogueId);
                        }}
                        style={[
                          styles.dialogueBubble,
                          isMe
                            ? styles.dialogueBubbleRight
                            : styles.dialogueBubbleLeft,
                          isActive && { borderColor: activeScene.accent },
                        ]}
                      >
                        <View
                          style={[
                            styles.roleLabel,
                            { backgroundColor: `${activeScene.accent}20` },
                          ]}
                        >
                          <AppText
                            variant="label"
                            style={[
                              styles.roleText,
                              { color: activeScene.accent },
                            ]}
                          >
                            {item.char}
                          </AppText>
                        </View>

                        <AppText
                          variant="koreanSecondary"
                          script="korean"
                          style={styles.krDialogue}
                        >
                          {item.kr}
                        </AppText>
                        <AppText
                          variant="bodySecondary"
                          tone="muted"
                          style={styles.frDialogue}
                        >
                          {item.fr}
                        </AppText>
                      </Pressable>
                    );
                  })}

                {isTyping && (
                  <View
                    style={[
                      styles.dialogueBubble,
                      styles.dialogueBubbleLeft,
                      styles.typingBubble,
                    ]}
                  >
                    <View
                      style={[
                        styles.roleLabel,
                        { backgroundColor: `${activeScene.accent}20` },
                      ]}
                    >
                      <AppText
                        variant="label"
                        style={[styles.roleText, { color: activeScene.accent }]}
                      >
                        {activeScene.dialogue[visibleMessages]?.char}
                      </AppText>
                    </View>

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
                        outputRange: [0.45, 1],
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
                  {visibleMessages >= activeScene.dialogue.length
                    ? VOC_DIALOGUE_COPY.restart
                    : isTyping
                      ? VOC_DIALOGUE_COPY.typing
                      : VOC_DIALOGUE_COPY.continue}
                </AnimatedAppText>
              </Pressable>
            </BlurView>
          </Animated.View>

          <View style={styles.toolbox}>
            <View style={styles.toolboxTitleBox}>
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

            <View style={styles.expGrid}>
              {activeScene.expressions.map((exp, i) => {
                const cardId = `${activeScene.id}-${i}`;
                const isActive = selectedWord === cardId;

                return (
                  <Pressable
                    key={cardId}
                    onPress={() => playAudio(exp.audio, cardId)}
                    style={({ pressed }) => [
                      styles.expPressable,
                      pressed && { transform: [{ scale: 0.985 }] },
                    ]}
                  >
                    <BlurView
                      intensity={25}
                      tint="dark"
                      style={[
                        styles.expCard,
                        isActive && { borderColor: activeScene.accent },
                      ]}
                    >
                      <View
                        style={[
                          styles.expAccent,
                          {
                            backgroundColor: activeScene.accent,
                            opacity: isActive ? 1 : 0.8,
                          },
                        ]}
                      />
                      <View style={styles.expContent}>
                        <View style={styles.expTopRow}>
                          <View
                            style={{
                              flex: 1,
                              minWidth: RESPONSIVE_AUDIO_COPY_MIN_WIDTH,
                            }}
                          >
                            <AppText
                              variant="koreanPrimary"
                              script="korean"
                              style={styles.expKr}
                            >
                              {exp.word}
                            </AppText>
                            <AppText
                              variant="caption"
                              style={[
                                styles.expRom,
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
                                backgroundColor: `${activeScene.accent}20`,
                                borderColor: `${activeScene.accent}55`,
                              },
                            ]}
                          >
                            <AppText
                              variant="caption"
                              lineContract="singleLine"
                              style={[
                                styles.listenIcon,
                                { color: activeScene.accent },
                              ]}
                            >
                              {isActive ? "●" : "▶"}
                            </AppText>
                            <AppText
                              variant="label"
                              lineContract="singleLine"
                              style={styles.listenText}
                            >
                              ÉCOUTER
                            </AppText>
                          </View>
                        </View>
                        <AppText variant="bodyStrong" style={styles.expMean}>
                          {exp.mean}
                        </AppText>
                        <AppText
                          variant="bodySecondary"
                          tone="muted"
                          style={styles.expCtx}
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
      </ResponsiveImmersiveBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  bg: { flex: 1 },
  overlay: {
    ...ABSOLUTE_FILL,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },

  topNav: {
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 24,
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  backArrow: { color: "#fff", marginTop: -2 },
  navEyebrow: {},
  navTitleWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  navTitle: {
    color: "#F5F7FA",
    opacity: 0.94,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 15,
  },
  backBtn: { flexDirection: "row", alignItems: "center" },
  backText: {
    color: COLORS.muted,
  },
  pulseCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FFF",
    shadowRadius: 10,
    shadowOpacity: 0.8,
  },

  tabContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    minHeight: 46,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    paddingVertical: 11,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(4,8,18,0.58)",
  },
  tabText: {
    color: COLORS.muted,
    textAlign: "center",
  },

  medicalCard: {
    borderRadius: 28,
    padding: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    backgroundColor: "rgba(4,8,18,0.62)",
    boxShadow: "0px 18px 38px rgba(0,0,0,0.30)",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 2,
  },
  cardDot: { width: 6, height: 6, borderRadius: 3 },
  sceneSubtitle: {
    color: COLORS.muted,
  },
  sceneTitle: {
    color: COLORS.txt,
    marginBottom: 6,
  },
  sceneDesc: {
    color: COLORS.muted,
    fontStyle: "italic",
    marginTop: 8,
    marginBottom: 26,
  },

  dialogueArea: { gap: 16 },
  dialogueBubble: {
    maxWidth: "90%",
    padding: 17,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  dialogueBubbleLeft: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(6,11,20,0.74)",
    borderBottomLeftRadius: 6,
  },
  dialogueBubbleRight: {
    alignSelf: "flex-end",
    backgroundColor: "rgba(255,255,255,0.10)",
    borderBottomRightRadius: 6,
  },
  roleLabel: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  roleText: {},
  krDialogue: {
    color: COLORS.txt,
    marginBottom: 4,
  },
  frDialogue: {
    color: COLORS.muted,
  },
  typingBubble: {
    minWidth: 108,
    paddingVertical: 15,
  },
  typingDots: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingTop: 2,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    opacity: 0.85,
  },
  tapHint: {
    alignSelf: "stretch",
    flexShrink: 1,
    paddingHorizontal: 8,
    color: "rgba(255,255,255,0.48)",
    marginTop: 8,
  },

  toolbox: {
    marginTop: 36,
  },
  toolboxTitleBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
  },
  toolboxTitle: {
    color: COLORS.txt,
  },
  toolboxLine: {
    flex: 1,
    height: 1,
    opacity: 0.38,
  },

  expGrid: {
    gap: 12,
  },
  expPressable: { width: "100%" },
  expCard: {
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(4,8,18,0.70)",
    boxShadow: "0px 10px 26px rgba(0,0,0,0.22)",
  },
  expAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
  },
  expContent: {
    padding: 20,
  },
  expTopRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 12,
  },
  expKr: {
    color: COLORS.txt,
    marginBottom: 2,
  },
  expRom: {},
  expMean: {
    color: COLORS.txt,
    marginBottom: 4,
  },
  expCtx: { color: COLORS.muted },
  listenPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  listenIcon: {},
  listenText: {
    color: "rgba(255,255,255,0.84)",
  },
});
