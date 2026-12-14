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

const COLORS = {
  bg: "#0E1125",
  corporateBlue: "#8CC7E9",
  executiveViolet: "#B9A6E7",
  premiumGold: "#EAC58D",
  graphite: "#64748B",
  txt: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
};

const REUNION_AUDIO = {
  message1: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Dialogue/01 - 회의 시작할까요.mp3"),
  message2: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Dialogue/02 - 네, 시작하겠습니다. 먼저 보고드리겠습니다.mp3"),
  message3: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Dialogue/03 - 제 의견은 조금 다릅니다. 다시 설명해 주시겠어요.mp3"),
  message4: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Dialogue/04 - 네, 좋은 질문입니다. 자료를 보면서 설명드리겠습니다.mp3"),
  toolbox1: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/회의__6ed02eb7ec00.mp3"),
  toolbox2: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/회의 시작할까요__6e2db749bc20.mp3"),
  toolbox3: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/제 의견은__326cfed37a4e.mp3"),
  toolbox4: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/좋은 생각입니다__e470d353b54b.mp3"),
  toolbox5: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/다시 설명해 주세요__33cd00bf7c37.mp3"),
  toolbox6: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/자료__5ed06af12628.mp3"),
  toolbox7: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/공유하겠습니다__e244f228e973.mp3"),
  toolbox8: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/질문 있습니다__04614b68e9f6.mp3"),
  toolbox9: require("../../../assets/audio/voc/Vie professionnelle/La réunion/Expressions/확인해 보겠습니다__bff0dbd093f0.mp3"),
};

const MAIL_AUDIO = {
  message1: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Dialogue/01 - 안녕하세요. 첨부 파일 확인 부탁드립니다.mp3"),
  message2: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Dialogue/02 - 네, 확인 후 답변드리겠습니다.mp3"),
  message3: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Dialogue/03 - 감사합니다. 오늘 중으로 가능할까요.mp3"),
  message4: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Dialogue/04 - 네, 가능합니다. 곧 답변드리겠습니다.mp3"),
  toolbox1: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/업무 메일__3311550a1a18.mp3"),
  toolbox2: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/확인 부탁드립니다__120f595eff17.mp3"),
  toolbox3: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/첨부 파일__b06a8f110dc4.mp3"),
  toolbox4: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/답변드리겠습니다__a909cd2b0297.mp3"),
  toolbox5: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/오늘 중으로__f658a51b7f98.mp3"),
  toolbox6: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/가능할까요__4f8b0de78465.mp3"),
  toolbox7: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/늦게 연락드려 죄송합니다__6ddc1eb881a6.mp3"),
  toolbox8: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/감사합니다__12604ea7b429.mp3"),
  toolbox9: require("../../../assets/audio/voc/Vie professionnelle/Le message professionnel/Expressions/회신 부탁드립니다__d230d2b24404.mp3"),
};

const INTERVIEW_AUDIO = {
  message1: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Dialogue/01 - 자기소개 부탁드립니다.mp3"),
  message2: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Dialogue/02 - 안녕하세요. 저는 프랑스에서 온 마크입니다.mp3"),
  message3: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Dialogue/03 - 이 분야에 관심이 많은 이유가 있나요.mp3"),
  message4: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Dialogue/04 - 경력이 있고, 한국어와 비즈니스에 관심이 많습니다.mp3"),
  toolbox1: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/면접__e4184e4019a5.mp3"),
  toolbox2: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/자기소개__3e18d596b5be.mp3"),
  toolbox3: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/자기소개 부탁드립니다__adc6be15b446.mp3"),
  toolbox4: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/저는 프랑스에서 왔습니다__7f08b9d0e18f.mp3"),
  toolbox5: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/이 분야__f26c790d8328.mp3"),
  toolbox6: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/관심이 많습니다__72f3f33ab7bc.mp3"),
  toolbox7: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/경력이 있습니다__ecdaba173054.mp3"),
  toolbox8: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/장점__2145fcb3ab68.mp3"),
  toolbox9: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/잘 부탁드립니다__f6e3ce9c9395.mp3"),
  toolbox10: require("../../../assets/audio/voc/Vie professionnelle/L’entretien/Expressions/단점__e96e68b6d588.mp3"),
};

const SCENES = [
  {
    id: "meeting",
    title: "La réunion",
    koreanTitle: "회의 (Hoeui)",
    description:
      "Donner son avis, demander une explication et participer avec respect.",
    accent: COLORS.corporateBlue,
    image: require("../../../assets/images/businessmeeting.jpg"),
    dialogue: [
      {
        char: "Min-jun",
        kr: "회의 시작할까요?",
        fr: "On commence la réunion ?",
        side: "me",
        audio: REUNION_AUDIO.message1,
      },
      {
        char: "Seo-yeon",
        kr: "네, 시작하겠습니다. 먼저 보고드리겠습니다.",
        fr: "Oui, nous allons commencer. Je vais d'abord vous faire le rapport.",
        side: "server",
        audio: REUNION_AUDIO.message2,
      },
      {
        char: "Min-jun",
        kr: "제 의견은 조금 다릅니다. 다시 설명해 주시겠어요?",
        fr: "Mon avis est un peu différent. Pouvez-vous réexpliquer ?",
        side: "me",
        audio: REUNION_AUDIO.message3,
      },
      {
        char: "Seo-yeon",
        kr: "네, 좋은 질문입니다. 자료를 보면서 설명드리겠습니다.",
        fr: "Oui, bonne question. Je vais expliquer avec les documents.",
        side: "server",
        audio: REUNION_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "회의",
        rom: "Hoeui",
        mean: "Réunion",
        context: "Mot de base pour parler d'une réunion professionnelle.",
        speak: "회의",
        audio: REUNION_AUDIO.toolbox1,
      },
      {
        word: "회의 시작할까요?",
        rom: "Hoeui sijak-halkkayo?",
        mean: "On commence la réunion ?",
        context: "Phrase naturelle pour ouvrir une réunion.",
        speak: "회의 시작할까요?",
        audio: REUNION_AUDIO.toolbox2,
      },
      {
        word: "제 의견은...",
        rom: "Je uigyeoneun...",
        mean: "Mon avis est...",
        context: "Structure utile pour donner son point de vue.",
        speak: "제 의견은",
        audio: REUNION_AUDIO.toolbox3,
      },
      {
        word: "좋은 생각입니다",
        rom: "Joeun saenggagimnida",
        mean: "C'est une bonne idée",
        context: "Réaction polie et positive en réunion.",
        speak: "좋은 생각입니다",
        audio: REUNION_AUDIO.toolbox4,
      },
      {
        word: "다시 설명해 주세요",
        rom: "Dasi seolmyeong-hae juseyo",
        mean: "Expliquez à nouveau, s'il vous plaît",
        context: "Très utile quand tu n'as pas bien compris.",
        speak: "다시 설명해 주세요",
        audio: REUNION_AUDIO.toolbox5,
      },
      {
        word: "자료",
        rom: "Jaryo",
        mean: "Document / support",
        context: "Documents utilisés en réunion ou présentation.",
        speak: "자료",
        audio: REUNION_AUDIO.toolbox6,
      },
      {
        word: "공유하겠습니다",
        rom: "Gongyu-hagetseumnida",
        mean: "Je vais partager",
        context: "Pour parler d'un document ou d'une information.",
        speak: "공유하겠습니다",
        audio: REUNION_AUDIO.toolbox7,
      },
      {
        word: "질문 있습니다",
        rom: "Jilmun itseumnida",
        mean: "J'ai une question",
        context: "Formule professionnelle pour intervenir.",
        speak: "질문 있습니다",
        audio: REUNION_AUDIO.toolbox8,
      },
      {
        word: "확인해 보겠습니다",
        rom: "Hwagin-hae bogetseumnida",
        mean: "Je vais vérifier",
        context: "Très fréquent dans les échanges professionnels.",
        speak: "확인해 보겠습니다",
        audio: REUNION_AUDIO.toolbox9,
      },
    ],
  },
  {
    id: "message",
    title: "Le message professionnel",
    koreanTitle: "업무 메일",
    description:
      "Demander, confirmer et répondre avec une formule professionnelle.",
    accent: COLORS.executiveViolet,
    image: require("../../../assets/images/businessmail.jpg"),
    dialogue: [
      {
        char: "Ji-eun",
        kr: "안녕하세요. 첨부 파일 확인 부탁드립니다.",
        fr: "Bonjour. Merci de vérifier la pièce jointe.",
        side: "me",
        audio: MAIL_AUDIO.message1,
      },
      {
        char: "Jun-ho",
        kr: "네, 확인 후 답변드리겠습니다.",
        fr: "Oui, je vérifierai puis je vous répondrai.",
        side: "server",
        audio: MAIL_AUDIO.message2,
      },
      {
        char: "Ji-eun",
        kr: "감사합니다. 오늘 중으로 가능할까요?",
        fr: "Merci. Est-ce possible dans la journée ?",
        side: "me",
        audio: MAIL_AUDIO.message3,
      },
      {
        char: "Jun-ho",
        kr: "네, 가능합니다. 곧 답변드리겠습니다.",
        fr: "Oui, c'est possible. Je vous répondrai bientôt.",
        side: "server",
        audio: MAIL_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "업무 메일",
        rom: "Eommu meil",
        mean: "Mail professionnel",
        context: "Expression générale pour parler d'un email de travail.",
        speak: "업무 메일",
        audio: MAIL_AUDIO.toolbox1,
      },
      {
        word: "확인 부탁드립니다",
        rom: "Hwagin butakdeurimnida",
        mean: "Merci de vérifier",
        context: "Formule extrêmement fréquente dans les mails coréens.",
        speak: "확인 부탁드립니다",
        audio: MAIL_AUDIO.toolbox2,
      },
      {
        word: "첨부 파일",
        rom: "Cheombu pail",
        mean: "Pièce jointe",
        context: "Indispensable pour les échanges par email.",
        speak: "첨부 파일",
        audio: MAIL_AUDIO.toolbox3,
      },
      {
        word: "답변드리겠습니다",
        rom: "Dapbyeon-deurigetseumnida",
        mean: "Je vous répondrai",
        context: "Formule polie et professionnelle.",
        speak: "답변드리겠습니다",
        audio: MAIL_AUDIO.toolbox4,
      },
      {
        word: "오늘 중으로",
        rom: "Oneul jungeuro",
        mean: "Dans la journée",
        context: "Pour donner ou demander un délai court.",
        speak: "오늘 중으로",
        audio: MAIL_AUDIO.toolbox5,
      },
      {
        word: "가능할까요?",
        rom: "Ganeung-halkkayo?",
        mean: "Est-ce possible ?",
        context: "Formule douce pour demander quelque chose.",
        speak: "가능할까요?",
        audio: MAIL_AUDIO.toolbox6,
      },
      {
        word: "늦게 연락드려 죄송합니다",
        rom: "Neutge yeollakdeuryeo joesonghamnida",
        mean: "Désolé de vous contacter tard",
        context: "Formule utile en contexte professionnel sensible.",
        speak: "늦게 연락드려 죄송합니다",
        audio: MAIL_AUDIO.toolbox7,
      },
      {
        word: "감사합니다",
        rom: "Gamsahamnida",
        mean: "Merci / Cordialement",
        context: "Très utilisé pour terminer un mail professionnel.",
        speak: "감사합니다",
        audio: MAIL_AUDIO.toolbox8,
      },

      {
        word: "회신 부탁드립니다",
        rom: "Hoesin butakdeurimnida",
        mean: "Merci de répondre",
        context: "Formule pour demander une réponse par mail.",
        speak: "회신 부탁드립니다",
        audio: MAIL_AUDIO.toolbox9,
      },
    ],
  },
  {
    id: "interview",
    title: "L’entretien",
    koreanTitle: "면접 (Myeonjeop)",
    description:
      "Se présenter, répondre avec confiance et laisser une bonne impression.",
    accent: COLORS.premiumGold,
    image: require("../../../assets/images/businessinterview.jpg"),
    dialogue: [
      {
        char: "Soo-jin",
        kr: "자기소개 부탁드립니다.",
        fr: "Présentez-vous, s'il vous plaît.",
        side: "server",
        audio: INTERVIEW_AUDIO.message1,
      },
      {
        char: "Hyun-woo",
        kr: "안녕하세요. 저는 프랑스에서 온 마크입니다.",
        fr: "Bonjour. Je suis Marc, je viens de France.",
        side: "me",
        audio: INTERVIEW_AUDIO.message2,
      },
      {
        char: "Soo-jin",
        kr: "이 분야에 관심이 많은 이유가 있나요?",
        fr: "Pourquoi vous intéressez-vous beaucoup à ce domaine ?",
        side: "server",
        audio: INTERVIEW_AUDIO.message3,
      },
      {
        char: "Hyun-woo",
        kr: "경력이 있고, 한국어와 비즈니스에 관심이 많습니다.",
        fr: "J'ai de l'expérience professionnelle et je m'intéresse beaucoup au coréen et au monde des affaires.",
        side: "me",
        audio: INTERVIEW_AUDIO.message4,
      },
    ],
    expressions: [
      {
        word: "면접",
        rom: "Myeonjeop",
        mean: "Entretien",
        context: "Mot clé pour un entretien d'embauche.",
        speak: "면접",
        audio: INTERVIEW_AUDIO.toolbox1,
      },
      {
        word: "자기소개",
        rom: "Jagi-sogae",
        mean: "Présentation de soi",
        context: "Moment classique au début d'un entretien.",
        speak: "자기소개",
        audio: INTERVIEW_AUDIO.toolbox2,
      },
      {
        word: "자기소개 부탁드립니다",
        rom: "Jagi-sogae butakdeurimnida",
        mean: "Présentez-vous, s'il vous plaît",
        context: "Phrase très fréquente en entretien.",
        speak: "자기소개 부탁드립니다",
        audio: INTERVIEW_AUDIO.toolbox3,
      },
      {
        word: "저는 프랑스에서 왔습니다",
        rom: "Jeoneun Peurangseu-eseo watseumnida",
        mean: "Je viens de France",
        context: "Formule simple pour présenter son origine.",
        speak: "저는 프랑스에서 왔습니다",
        audio: INTERVIEW_AUDIO.toolbox4,
      },
      {
        word: "이 분야",
        rom: "I bunya",
        mean: "Ce domaine",
        context: "Très utile pour parler d'un secteur professionnel.",
        speak: "이 분야",
        audio: INTERVIEW_AUDIO.toolbox5,
      },
      {
        word: "관심이 많습니다",
        rom: "Gwansimi manseumnida",
        mean: "Je m'y intéresse beaucoup",
        context: "Expression professionnelle pour parler de motivation.",
        speak: "관심이 많습니다",
        audio: INTERVIEW_AUDIO.toolbox6,
      },
      {
        word: "경력이 있습니다",
        rom: "Gyeongryeogi itseumnida",
        mean: "J'ai de l'expérience professionnelle",
        context: "Phrase clé pour valoriser son profil.",
        speak: "경력이 있습니다",
        audio: INTERVIEW_AUDIO.toolbox7,
      },
      {
        word: "장점",
        rom: "Jangjeom",
        mean: "Point fort",
        context: "Utile pour parler de ses qualités.",
        speak: "장점",
        audio: INTERVIEW_AUDIO.toolbox8,
      },
      {
        word: "단점",
        rom: "Danjeom",
        mean: "Point faible",
        context: "Utile pour évoquer ses points à améliorer lors d'un entretien.",
        speak: "단점",
        audio: INTERVIEW_AUDIO.toolbox10,
      },
      {
        word: "잘 부탁드립니다",
        rom: "Jal butakdeurimnida",
        mean: "Je compte sur vous",
        context: "Expression culturelle très importante en contexte pro.",
        speak: "잘 부탁드립니다",
        audio: INTERVIEW_AUDIO.toolbox9,
      },
    ],
  },
];

export default function BusinessImmersion() {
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

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      easing: Easing.out(Easing.back(1)),
      useNativeDriver: true,
    }).start();

    stopAudio();
    setSelectedWord(null);
    setVisibleMessages(1);
    setIsTyping(false);

    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
      typingTimer.current = null;
    }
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
              Vie professionnelle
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
