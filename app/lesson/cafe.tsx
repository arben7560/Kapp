import { ResponsiveImmersiveBackground } from "../../components/ui/responsive-immersive-background";
import { ContentLocalizationProvider } from "../../lib/i18n/ContentLocalizationProvider";
import { router } from "expo-router";
import { useCallback, useState } from "react";
import {
    Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { usePedagogicalLayout } from "../../hooks/usePedagogicalLayout";
import { AppText } from "../../components/app-text";
import { AppBackButton } from "../../components/ui/app-back-button";
import { RESPONSIVE_AUDIO_COPY_MIN_WIDTH } from "../../constants/layout";
import { useVocAudio } from "../../hooks/useVocAudio";

const COLORS = {
  bg: "#020306",
  pink: "#F472B6",
  cyan: "#22D3EE",
  gold: "#FDE047",
  txt: "rgba(255,255,255,0.96)",
  muted: "rgba(255,255,255,0.60)",
  glass: "rgba(255,255,255,0.05)",
};

const CAFE_IMAGE = require("../../assets/images/cafeIA.jpg");

const CAFE_EXPRESSION_AUDIO = {
  server: [
    require("../../assets/ai/cafe-memo/barista-1.mp3"),
    require("../../assets/ai/cafe-memo/barista-2.mp3"),
    require("../../assets/ai/cafe-memo/barista-3.mp3"),
    require("../../assets/ai/cafe-memo/barista-4.mp3"),
    require("../../assets/ai/cafe-memo/barista-5.mp3"),
    require("../../assets/ai/cafe-memo/barista-6.mp3"),
    require("../../assets/ai/cafe-memo/barista-7.mp3"),
  ],
  client: [
    require("../../assets/ai/cafe-memo/client-1.mp3"),
    require("../../assets/ai/cafe-memo/client-2.mp3"),
    require("../../assets/ai/cafe-memo/client-3.mp3"),
    require("../../assets/ai/cafe-memo/client-4.mp3"),
    require("../../assets/ai/cafe-memo/client-5.mp3"),
    require("../../assets/ai/cafe-memo/client-6.mp3"),
    require("../../assets/ai/cafe-memo/client-7.mp3"),
    require("../../assets/ai/cafe-memo/client-8.mp3"),
    require("../../assets/ai/cafe-memo/client-9.mp3"),
    require("../../assets/ai/cafe-memo/client-10.mp3"),
    require("../../assets/ai/cafe-memo/client-11.mp3"),
    require("../../assets/ai/cafe-memo/client-12.mp3"),
    require("../../assets/ai/cafe-memo/client-13.mp3"),
  ],
} as const;

const SCENES = [
  {
    id: "server",
    tab: "Barista",
    title: "Côté barista",
    koreanTitle: "바리스타 표현",
    description: "Les phrases utiles que le barista peut employer au café.",
    accent: COLORS.gold,
    image: CAFE_IMAGE,
    dialogue: [
      {
        char: "Barista",
        kr: "어서 오세요. 주문 도와드릴게요. 무엇으로 드시겠어요?",
        fr: "Bienvenue. Je vais vous aider pour la commande. Que souhaitez-vous prendre ?",
        side: "server",
      },
      {
        char: "Barista",
        kr: "네, 확인해 드릴게요. 아이스 아메리카노 두 잔이랑 오렌지 주스 한 잔 맞으시죠?",
        fr: "Très bien, je vérifie. Deux américanos glacés et un jus d'orange, c'est bien ça ?",
        side: "server",
      },
      {
        char: "Barista",
        kr: "드시고 가세요? 아니면 포장해 드릴까요?",
        fr: "Vous consommez sur place ou à emporter ?",
        side: "server",
      },
      {
        char: "Barista",
        kr: "카드로 결제하시겠어요, 아니면 현금으로 하시겠어요?",
        fr: "Vous souhaitez payer par carte ou en espèces ?",
        side: "server",
      },
      {
        char: "Barista",
        kr: "네, 카드 결제 도와드릴게요. 영수증 필요하세요?",
        fr: "Très bien, je lance le paiement par carte. Avez-vous besoin du reçu ?",
        side: "server",
      },
      {
        char: "Barista",
        kr: "진동벨 드릴게요. 편하신 자리에 앉아 계시면 됩니다.",
        fr: "Voici le buzzer. Vous pouvez vous asseoir où vous voulez.",
        side: "server",
      },
    ],
    expressions: [
      {
        word: "어서 오세요",
        rom: "Eoseo oseyo",
        mean: "Bienvenue",
        context: "Accueil naturel quand le client arrive au comptoir.",
      },
      {
        word: "주문 도와드릴게요",
        rom: "Jumun dowadeurilgeyo",
        mean: "Je vais vous aider pour la commande",
        context: "Phrase polie utilisée par le barista pour lancer l'échange.",
      },
      {
        word: "무엇으로 드시겠어요?",
        rom: "Mueoseuro deusigesseoyo?",
        mean: "Que souhaitez-vous prendre ?",
        context: "Question centrale du barista.",
      },
      {
        word: "뭐 드릴까요?",
        rom: "Mwo deurilkkayo?",
        mean: "Qu'est-ce que je vous sers ?",
        context: "Forme plus directe et familière, fréquente sur le terrain.",
      },
      {
        word: "확인해 드릴게요",
        rom: "Hwaginhae deurilgeyo",
        mean: "Je vais vérifier pour vous",
        context: "Le barista confirme la commande avant la suite.",
      },
      {
        word: "드시고 가세요? 아니면 포장해 드릴까요?",
        rom: "Deusigo gaseyo? Animyeon pojanghae deurilkkayo?",
        mean: "Sur place ou à emporter ?",
        context:
          "La question simple pour savoir si la commande est sur place ou à emporter.",
      },
      {
        word: "영수증 필요하세요?",
        rom: "Yeongsujeung piryohaseyo?",
        mean: "Avez-vous besoin du reçu ?",
        context: "Question de fin après le paiement.",
      },
    ],
  },
  {
    id: "client",
    tab: "Client",
    title: "Côté client",
    koreanTitle: "손님 표현",
    description: "Les phrases utiles pour commander et répondre au café.",
    accent: COLORS.pink,
    image: CAFE_IMAGE,
    dialogue: [
      {
        char: "Client",
        kr: "아이스 아메리카노 두 잔이랑 오렌지 주스 한 잔 주세요.",
        fr: "Je voudrais deux américanos glacés et un jus d'orange, s'il vous plaît.",
        side: "me",
      },
      {
        char: "Client",
        kr: "아이스 라떼 한 잔이랑 치즈케이크 한 조각 주세요.",
        fr: "Un latte glacé et un cheesecake, s'il vous plaît.",
        side: "me",
      },
      {
        char: "Client",
        kr: "다시 한번 말씀해 주시겠어요?",
        fr: "Pouvez-vous répéter ?",
        side: "me",
      },
      { char: "Client", kr: "네, 먹고 갈게요.", fr: "Sur place.", side: "me" },
      { char: "Client", kr: "포장해 주세요.", fr: "À emporter.", side: "me" },
      { char: "Client", kr: "카드로 할게요.", fr: "Par carte.", side: "me" },
      {
        char: "Client",
        kr: "아니요, 괜찮아요.",
        fr: "Non, merci.",
        side: "me",
      },
    ],
    expressions: [
      {
        word: "아이스 아메리카노",
        rom: "Aiseu amerikano",
        mean: "Américano glacé",
        context: "Boisson principale côté client.",
      },
      {
        word: "두 잔",
        rom: "Du jan",
        mean: "Deux verres / deux tasses",
        context: "Quantité utile pour commander une boisson.",
      },
      {
        word: "한 잔",
        rom: "Han jan",
        mean: "Un verre / une tasse",
        context: "Compteur naturel pour les boissons au café.",
      },
      {
        word: "하나",
        rom: "Hana",
        mean: "Un / une",
        context: "Nombre général, à éviter seul pour commander une boisson.",
      },
      {
        word: "오렌지 주스",
        rom: "Orenji juseu",
        mean: "Jus d'orange",
        context: "Boisson complémentaire de la commande.",
      },
      {
        word: "이랑",
        rom: "irang",
        mean: "avec / et",
        context: "Connecteur oral côté client.",
      },
      {
        word: "주세요",
        rom: "juseyo",
        mean: "Donnez-moi / s'il vous plaît",
        context: "Formule essentielle pour commander.",
      },
      {
        word: "다시 한번 말씀해 주시겠어요?",
        rom: "Dasi hanbeon malsseumhae jusigesseoyo?",
        mean: "Pouvez-vous répéter ?",
        context: "À sortir quand la phrase est allée trop vite.",
      },
      {
        word: "네, 먹고 갈게요.",
        rom: "Ne, meokgo galgeyo.",
        mean: "Oui, je consomme sur place",
        context: "Pour indiquer que tu restes au café.",
      },
      {
        word: "포장해 주세요.",
        rom: "Pojanghae juseyo.",
        mean: "À emporter, s'il vous plaît",
        context: "Pour demander une commande à emporter.",
      },
      {
        word: "테이크아웃이요.",
        rom: "Teikeu-aut-iyo.",
        mean: "Take out / à emporter.",
        context: "Version Konglish très entendue dans les cafés.",
      },
      {
        word: "카드로 할게요.",
        rom: "Kadeuro halgeyo.",
        mean: "Je vais payer par carte",
        context: "À utiliser au moment de payer.",
      },
      {
        word: "아니요, 괜찮아요.",
        rom: "Aniyo, gwaenchanayo.",
        mean: "Non, merci / ça va",
        context: "Pour refuser poliment le reçu.",
      },
    ],
  },
];

function CafeLessonContent({ embedded = false }: { embedded?: boolean }) {
  const pedagogicalFrame = usePedagogicalLayout();
  const { i18n } = useTranslation();
  const isJapanese = (i18n.resolvedLanguage ?? i18n.language) === "ja";
  const [activeScene, setActiveScene] = useState(SCENES[0]);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const { playAudio, stopAudio } = useVocAudio(setSelectedWord);

  const handleBack = useCallback(() => {
    stopAudio();
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace("/(tabs)");
  }, [stopAudio]);

  const handleSceneChange = (scene: (typeof SCENES)[number]) => {
    if (scene.id === activeScene.id) return;
    stopAudio();
    setActiveScene(scene);
  };

  const expressionContent = (
    <>
          <View style={[styles.selectorRow, isJapanese && styles.selectorRowJapanese]}>
            {SCENES.map((scene) => (
              <Pressable
                key={scene.id}
                onPress={() => handleSceneChange(scene)}
                style={[
                  styles.selectorItem,
                  activeScene.id === scene.id && {
                    borderColor: scene.accent,
                    backgroundColor: "rgba(255,255,255,0.1)",
                  },
                ]}
              >
                <AppText
                  variant="label"
                  lineContract="localizedLabel"
                  style={[
                    styles.selectorText,
                    activeScene.id === scene.id && { color: scene.accent },
                  ]}
                >
                  {scene.tab}
                </AppText>
              </Pressable>
            ))}
          </View>
          <View style={styles.toolbox}>
            <View style={styles.toolboxHeader}>
              <AppText variant="sectionLabel" style={styles.toolboxTitle}>
                Expressions clés
              </AppText>
              <View
                style={[
                  styles.toolboxLine,
                  { backgroundColor: activeScene.accent },
                ]}
              />
            </View>
            <View style={styles.expressionGrid}>
              {activeScene.expressions.map((exp, i) => {
                const cardId = `${activeScene.id}-${i}`;
                const audioSource =
                  CAFE_EXPRESSION_AUDIO[
                    activeScene.id as keyof typeof CAFE_EXPRESSION_AUDIO
                  ][i];
                const isActive = selectedWord === cardId;
                return (
                  <Pressable
                    key={cardId}
                    onPress={() => void playAudio(audioSource, cardId)}
                    style={({ pressed }) => [
                      styles.expPressable,
                      pressed && { transform: [{ scale: 0.985 }] },
                    ]}
                  >
                    <View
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
                            opacity: isActive ? 1 : 0.75,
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
                              style={styles.expWord}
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
                          style={styles.expContext}
                        >
                          {exp.context}
                        </AppText>
                      </View>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </View>
    </>
  );

  // Embedded mode shares the missions screen's outer scroll and background.
  if (embedded) return <View style={styles.embeddedExpressions}>{expressionContent}</View>;

  return (
    <SafeAreaView style={styles.container}>
      <ResponsiveImmersiveBackground
        source={CAFE_IMAGE}
        style={styles.background}
        imageStyle={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.backgroundDarkOverlay} pointerEvents="none" />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[styles.scroll, pedagogicalFrame]}
        >
          <View style={styles.header}>
            <View style={styles.backBtn}>
              <AppBackButton onPress={handleBack} />
            </View>
            <AppText
              variant="sectionLabel"
              lineContract="singleLine"
              style={styles.headerTitle}
            >
              CAFÉ
            </AppText>
          </View>
          {expressionContent}
        </ScrollView>
      </ResponsiveImmersiveBackground>
    </SafeAreaView>
  );
}

export function CafeExpressionsPanel() {
  return (
    <ContentLocalizationProvider pathname="/lesson/cafe">
      <CafeLessonContent embedded />
    </ContentLocalizationProvider>
  );
}

export default function CafeLesson() {
  return (
    <ContentLocalizationProvider pathname="/lesson/cafe">
      <CafeLessonContent />
    </ContentLocalizationProvider>
  );
}

const styles = StyleSheet.create({
  embeddedExpressions: { width: "100%", paddingTop: 8, paddingBottom: 16 },
  container: { flex: 1, backgroundColor: "transparent" },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  backgroundImage: {
    opacity: 0.3,
  },
  backgroundDarkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.80)",
  },
  scrollView: {
    flex: 1,
    backgroundColor: "transparent",
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 50,
    backgroundColor: "transparent",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 25,
  },
  backBtn: { flexDirection: "row", alignItems: "center", gap: 8 },
  backText: { color: COLORS.muted },
  headerTitle: { color: COLORS.pink },
  selectorRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginBottom: 20,
  },
  selectorRowJapanese: { flexWrap: "wrap", alignItems: "stretch" },
  selectorItem: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  selectorText: { color: COLORS.muted },
  toolbox: { marginTop: 40 },
  toolboxHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
  },
  toolboxTitle: { color: COLORS.muted },
  toolboxLine: { flex: 1, height: 1, opacity: 0.2 },
  expressionGrid: { gap: 14 },
  expPressable: { width: "100%" },
  expCard: {
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    backgroundColor: "transparent",
  },
  expAccent: { position: "absolute", left: 0, top: 0, bottom: 0, width: 4 },
  expContent: { padding: 20 },
  expTopRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    gap: 14,
    marginBottom: 10,
  },
  expWord: { color: COLORS.txt, marginBottom: 2 },
  expRom: {},
  expMean: { color: COLORS.txt, marginBottom: 4 },
  expContext: { color: COLORS.muted },
  listenPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  listenIcon: {},
  listenText: { color: "rgba(255,255,255,0.78)" },
});
