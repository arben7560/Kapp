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
// DESIGN SYSTEM — NIGHTLIFE EDITION
// ──────────────────────────────────────────────
const COLORS = {
  bg: "#0E1125",
  sojuGreen: "#80D6BD",
  neonPurple: "#C0A2F4",
  electricBlue: "#3B82F6",
  warningOrange: "#F4B48D",
  txt: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
};

const POCHA_AUDIO = {
  message1: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Dialogue/01 - 한 잔 더 할까요 제가 따를게요.mp3"),
  message2: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Dialogue/02 - 좋아요! 안주도 더 시킬까요.mp3"),
  message3: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Dialogue/03 - 네, 떡볶이 하나 더 시켜요.mp3"),
  message4: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Dialogue/04 - 좋아요. 그럼 건배할까요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Expressions/건배__0dc86f67e7a5.mp3"),
  toolbox2: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Expressions/안주__8536094c7a60.mp3"),
  toolbox3: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Expressions/원샷__4a88a9756e30.mp3"),
  toolbox4: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Expressions/한 잔 더 할까요__3375e1420ebf.mp3"),
  toolbox5: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Expressions/제가 따를게요__d46b7acc8128.mp3"),
  toolbox6: require("../../../assets/audio/voc/Vie nocturne/Le pocha/Expressions/계산할게요__db02cb7b6914.mp3"),
};

const NORAEBANG_AUDIO = {
  message1: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Dialogue/01 - 이 노래 취향저격이에요! 탬버린 줘요.mp3"),
  message2: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Dialogue/02 - 좋아요. 분위기 진짜 좋네요.mp3"),
  message3: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Dialogue/03 - 다 같이 떼창해요.mp3"),
  message4: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Dialogue/04 - 다음 곡은 제가 부를게요. 점수 대박.mp3"),
  toolbox1: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Expressions/취향저격__ad407271b5e2.mp3"),
  toolbox2: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Expressions/떼창__f3bbc5b8f401.mp3"),
  toolbox3: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Expressions/서비스__42e68cace8ba.mp3"),
  toolbox4: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Expressions/다음 곡__e2ced5d99dc1.mp3"),
  toolbox5: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Expressions/마이크 주세요__5b7cdeb5177d.mp3"),
  toolbox6: require("../../../assets/audio/voc/Vie nocturne/Le noraebang/Expressions/점수 대박__37f5976ea8ba.mp3"),
};

const NUIT_AUDIO = {
  message1: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Dialogue/01 - 벌써 끝이에요 2차 갑시다.mp3"),
  message2: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Dialogue/02 - 좋아요. 근처로 가요.mp3"),
  message3: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Dialogue/03 - 근처에 좋은 노래방 있어요.mp3"),
  message4: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Dialogue/04 - 좋아요. 내일 해장국 먹어야겠어요.mp3"),
  toolbox1: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Expressions/2차.mp3"),
  toolbox2: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Expressions/해장국__505afb5ef463.mp3"),
  toolbox3: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Expressions/불금__ce69bbe7293f.mp3"),
  toolbox4: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Expressions/근처로 가요__fbf16fd7d84d.mp3"),
  toolbox5: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Expressions/아직 안 끝났어요__fcf2ea3dc8ad.mp3"),
  toolbox6: require("../../../assets/audio/voc/Vie nocturne/Le 2-cha/Expressions/물 좀 주세요__6a8954e07124.mp3"),
};

const SCENES = [
  {
    id: "pocha",
    title: "Le pocha",
    koreanTitle: "포장마차",
    description: "Sous la tente orange, entre soju et anju.",
    cultureHint: "On sert souvent le verre des autres avant le sien.",
    accent: COLORS.sojuGreen,
    image: require("../../../assets/images/pocha2.jpg"),
    dialogue: [
      {
        char: "Na-yeon",
        kr: "한 잔 더 할까요? 제가 따를게요.",
        fr: "On en reprend un verre ? Je vous sers.",
        side: "server",
        audio: POCHA_AUDIO.message1,
      },
      {
        char: "Jae-hyun",
        kr: "좋아요! 안주도 더 시킬까요?",
        fr: "D’accord ! On commande aussi plus d’anju ?",
        side: "me",
        audio: POCHA_AUDIO.message2,
      },
      {
        char: "Na-yeon",
        kr: "네, 떡볶이 하나 더 시켜요.",
        fr: "Oui, commandons encore un tteokbokki.",
        side: "server",
        audio: POCHA_AUDIO.message3,
      },
      {
        char: "Jae-hyun",
        kr: "좋아요. 그럼 건배할까요?",
        fr: "Très bien. Alors on trinque ?",
        side: "me",
        audio: POCHA_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "건배!",
        rom: "Geonbae!",
        mean: "Santé !",
        context: "L'expression universelle pour trinquer.",
        audio: POCHA_AUDIO.toolbox1,
      },
      {
        word: "안주",
        rom: "Anju",
        mean: "Accompagnement",
        context: "Plats servis avec l'alcool.",
        audio: POCHA_AUDIO.toolbox2,
      },
      {
        word: "원샷!",
        rom: "One-shot!",
        mean: "Cul sec !",
        context: "Souvent crié lors des jeux à boire.",
        audio: POCHA_AUDIO.toolbox3,
      },
      {
        word: "한 잔 더 할까요?",
        rom: "Han jan deo halkkayo?",
        mean: "On reprend un verre ?",
        context: "Phrase naturelle pour proposer une autre tournée.",
        audio: POCHA_AUDIO.toolbox4,
      },
      {
        word: "제가 따를게요",
        rom: "Jega ttareulgeyo",
        mean: "Je vais vous servir",
        context: "Très utile dans la culture du soju et du partage.",
        audio: POCHA_AUDIO.toolbox5,
      },
      {
        word: "계산할게요",
        rom: "Gyesan-halgeyo",
        mean: "Je vais payer",
        context: "Formule pratique pour régler au pocha.",
        audio: POCHA_AUDIO.toolbox6,
      },
    ],
  },
  {
    id: "noraebang",
    title: "Le noraebang",
    koreanTitle: "노래방",
    description: "Libérer le stress dans une salle de karaoké privée.",
    cultureHint: "Le tambourin fait presque partie du rituel.",
    accent: COLORS.neonPurple,
    image: require("../../../assets/images/noraebang.jpg"),
    dialogue: [
      {
        char: "Da-eun",
        kr: "이 노래 취향저격이에요! 탬버린 줘요.",
        fr: "Cette chanson est pile mon style ! Donne-moi le tambourin.",
        side: "server",
        audio: NORAEBANG_AUDIO.message1,
      },
      {
        char: "Seung-min",
        kr: "좋아요. 분위기 진짜 좋네요.",
        fr: "D’accord. L’ambiance est vraiment bonne.",
        side: "me",
        audio: NORAEBANG_AUDIO.message2,
      },
      {
        char: "Da-eun",
        kr: "다 같이 떼창해요!",
        fr: "Chantons tous ensemble !",
        side: "server",
        audio: NORAEBANG_AUDIO.message3,
      },
      {
        char: "Seung-min",
        kr: "다음 곡은 제가 부를게요. 점수 대박!",
        fr: "C’est moi qui chante la suivante. Score de dingue !",
        side: "me",
        audio: NORAEBANG_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "취향저격",
        rom: "Chwihyang-jeogyeok",
        mean: "Pile mon style",
        context: "Quand quelque chose correspond parfaitement à vos goûts.",
        audio: NORAEBANG_AUDIO.toolbox1,
      },
      {
        word: "떼창",
        rom: "Ttechang",
        mean: "Chanter en chœur",
        context: "Quand tout le monde chante ensemble.",
        audio: NORAEBANG_AUDIO.toolbox2,
      },
      {
        word: "서비스",
        rom: "Seobiseu",
        mean: "Temps offert",
        context: "Temps supplémentaire offert au noraebang.",
        audio: NORAEBANG_AUDIO.toolbox3,
      },
      {
        word: "다음 곡",
        rom: "Daeum gok",
        mean: "Chanson suivante",
        context: "Pour choisir ou annoncer le prochain morceau.",
        audio: NORAEBANG_AUDIO.toolbox4,
      },
      {
        word: "마이크 주세요",
        rom: "Maikeu juseyo",
        mean: "Passez-moi le micro",
        context: "Phrase simple pour participer au karaoké.",
        audio: NORAEBANG_AUDIO.toolbox5,
      },
      {
        word: "점수 대박!",
        rom: "Jeomsu daebak!",
        mean: "Score de dingue !",
        context: "Réaction naturelle après une bonne performance.",
        audio: NORAEBANG_AUDIO.toolbox6,
      },
    ],
  },
  {
    id: "after",
    title: "Le 2-cha",
    koreanTitle: "2차 가자!",
    description: "Deuxième étape : on change de lieu pour continuer.",
    cultureHint:
      "2차 signifie passer à un autre endroit après le premier lieu.",
    accent: COLORS.warningOrange,
    image: require("../../../assets/images/2cha.jpg"),
    dialogue: [
      {
        char: "So-hee",
        kr: "벌써 끝이에요? 2차 갑시다!",
        fr: "C'est déjà fini ? Allons au deuxième endroit !",
        side: "server",
        audio: NUIT_AUDIO.message1,
      },
      {
        char: "Woo-jin",
        kr: "좋아요. 근처로 가요.",
        fr: "D’accord. Allons dans les environs.",
        side: "me",
        audio: NUIT_AUDIO.message2,
      },
      {
        char: "So-hee",
        kr: "근처에 좋은 노래방 있어요.",
        fr: "Il y a un bon noraebang juste à côté.",
        side: "server",
        audio: NUIT_AUDIO.message3,
      },
      {
        char: "Woo-jin",
        kr: "좋아요. 내일 해장국 먹어야겠어요.",
        fr: "D’accord. Demain, il va falloir manger du haejangguk.",
        side: "me",
        audio: NUIT_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "2차",
        rom: "I-cha",
        mean: "Deuxième étape",
        context: "Changer de lieu pour continuer la soirée.",
        audio: NUIT_AUDIO.toolbox1,
      },
      {
        word: "해장국",
        rom: "Haejangguk",
        mean: "Soupe de lendemain",
        context: "Soupe coréenne associée à la gueule de bois.",
        audio: NUIT_AUDIO.toolbox2,
      },
      {
        word: "불금",
        rom: "Bul-geum",
        mean: "Vendredi de feu",
        context: "Le vendredi soir où l'on sort après le travail.",
        audio: NUIT_AUDIO.toolbox3,
      },
      {
        word: "근처로 가요",
        rom: "Geuncheoro gayo",
        mean: "Allons dans les environs",
        context: "Très pratique quand on cherche le prochain lieu.",
        audio: NUIT_AUDIO.toolbox4,
      },
      {
        word: "아직 안 끝났어요",
        rom: "Ajik an kkeunnasseoyo",
        mean: "Ce n'est pas encore fini",
        context: "Phrase parfaite pour prolonger la soirée.",
        audio: NUIT_AUDIO.toolbox5,
      },
      {
        word: "물 좀 주세요",
        rom: "Mul jom juseyo",
        mean: "Un peu d'eau, s'il vous plaît",
        context: "Utile et prudent après une longue soirée.",
        audio: NUIT_AUDIO.toolbox6,
      },
    ],
  },
];

export default function NightlifeImmersion() {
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
    fadeAnim.setValue(0);
    setSelectedWord(null);
    setVisibleMessages(1);
    setIsTyping(false);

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
              Vie nocturne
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
              <View style={[styles.cultureHint, { borderColor: `${activeScene.accent}55` }]}>
                <AppText variant="bodySecondary" style={{ color: activeScene.accent }}>✦ {activeScene.cultureHint}</AppText>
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
  cultureHint: { marginTop: 16, padding: 12, borderWidth: StyleSheet.hairlineWidth, borderRadius: 14, backgroundColor: "rgba(25,27,51,0.74)" },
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
