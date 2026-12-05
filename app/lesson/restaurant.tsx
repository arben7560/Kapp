import { ResponsiveImmersiveBackground } from "../../components/ui/responsive-immersive-background";
import { ContentLocalizationProvider } from "../../lib/i18n/ContentLocalizationProvider";
import { router } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import {
    ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Vibration,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { usePedagogicalLayout } from "../../hooks/usePedagogicalLayout";
import { AppText } from "../../components/app-text";
import { AppBackButton } from "../../components/ui/app-back-button";
import { RESPONSIVE_AUDIO_COPY_MIN_WIDTH } from "../../constants/layout";
import { useVocAudio } from "../../hooks/useVocAudio";

import { restaurantDialogueData } from "../../data/lesson/restaurantLesson";

const COLORS = {
  bg: "#020306",
  pink: "#F472B6",
  cyan: "#22D3EE",
  gold: "#FDE047",
  txt: "rgba(255,255,255,0.96)",
  muted: "rgba(255,255,255,0.60)",
  glass: "rgba(255,255,255,0.05)",
};

const RESTAURANT_IMAGE = require("../../assets/images/restaurantIA.jpg");

const RESTAURANT_EXPRESSION_AUDIO: Record<Scene["id"], readonly number[]> = {
  ai: [
    require("../../assets/ai/restaurant-memo/serveur-1.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-2.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-3.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-4.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-5.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-6.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-7.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-8.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-9.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-10.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-11.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-12.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-13.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-14.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-15.mp3"),
    require("../../assets/ai/restaurant-memo/serveur-16.mp3"),
  ],
  user: [
    require("../../assets/ai/restaurant-memo/client-1.mp3"),
    require("../../assets/ai/restaurant-memo/client-2.mp3"),
    require("../../assets/ai/restaurant-memo/client-3.mp3"),
    require("../../assets/ai/restaurant-memo/client-4.mp3"),
    require("../../assets/ai/restaurant-memo/client-5.mp3"),
    require("../../assets/ai/restaurant-memo/client-6.mp3"),
    require("../../assets/ai/restaurant-memo/client-7.mp3"),
    require("../../assets/ai/restaurant-memo/client-8.mp3"),
    require("../../assets/ai/restaurant-memo/client-9.mp3"),
  ],
};

type DialogueLine = {
  char: string;
  kr: string;
  fr: string;
  side: "server" | "me";
};

type Expression = {
  word: string;
  rom: string;
  mean: string;
  context: string;
};

type Scene = {
  id: "ai" | "user";
  tab: string;
  title: string;
  koreanTitle: string;
  description: string;
  accent: string;
  image: ImageSourcePropType;
  dialogue: DialogueLine[];
  expressions: Expression[];
};

const SERVEUR_TOOLBOX_EXPRESSIONS: Expression[] = [
  {
    word: "어서 오세요.",
    rom: "Eoseo oseyo.",
    mean: "Bienvenue.",
    context: "Accueil naturel au restaurant.",
  },
  {
    word: "주문",
    rom: "jumun",
    mean: "Commande",
    context: "Mot central pour commander au restaurant.",
  },
  {
    word: "메뉴",
    rom: "menyu",
    mean: "Menu / plat",
    context: "Utile pour parler du choix à commander.",
  },
  {
    word: "추천",
    rom: "chucheon",
    mean: "Recommandation",
    context: "Pour demander ou comprendre un plat recommandé.",
  },
  {
    word: "직원",
    rom: "jigwon",
    mean: "Le personnel",
    context: "Le serveur ou l'employé du restaurant.",
  },
  {
    word: "고기",
    rom: "gogi",
    mean: "Viande",
    context: "Mot essentiel dans un restaurant BBQ.",
  },
  {
    word: "굽다",
    rom: "gupda",
    mean: "Griller la viande",
    context: "Verbe clé pour la cuisson au BBQ.",
  },
  {
    word: "드릴까요?",
    rom: "deurilkkayo?",
    mean: "Voulez-vous que je vous le fasse ?",
    context: "Forme polie utilisée par le serveur.",
  },
  {
    word: "계산",
    rom: "gyesan",
    mean: "Paiement / addition",
    context: "Mot à reconnaître au moment de payer.",
  },
  {
    word: "카드",
    rom: "kadeu",
    mean: "Carte",
    context: "Pour payer par carte.",
  },
  {
    word: "현금",
    rom: "hyeongeum",
    mean: "Espèces",
    context: "Pour payer en liquide.",
  },
  {
    word: "영수증",
    rom: "yeongsujeung",
    mean: "Reçu",
    context: "Question fréquente après le paiement.",
  },
  {
    word: "필요하세요?",
    rom: "piryohaseyo?",
    mean: "Vous en avez besoin ?",
    context: "Forme polie pour demander si c'est nécessaire.",
  },
  {
    word: "좋은 하루",
    rom: "joeun haru",
    mean: "Bonne journée",
    context: "Expression de fin d'échange.",
  },
  {
    word: "보내세요",
    rom: "bonaeseyo",
    mean: "Passez / envoyez",
    context: "Utilisé dans 'passez une bonne journée'.",
  },
  {
    word: "감사합니다",
    rom: "Gamsahamnida.",
    mean: "Merci.",
    context: "Formule polie de remerciement.",
  },
];

const CLIENT_TOOLBOX_EXPRESSIONS: Expression[] = [
  {
    word: "삼겹살 2인분 주세요.",
    rom: "Samgyeopsal i-inbun juseyo.",
    mean: "Deux portions de samgyeopsal, s'il vous plaît.",
    context: "Commande simple dans un BBQ coréen.",
  },
  {
    word: "갈비 2인분 주세요.",
    rom: "Galbi i-inbun juseyo.",
    mean: "Deux portions de galbi, s'il vous plaît.",
    context: "Alternative fréquente au samgyeopsal.",
  },
  {
    word: "추천 메뉴가 있어요?",
    rom: "Chucheon menyuga isseoyo?",
    mean: "Vous avez un menu recommandé ?",
    context: "Question utile quand tu hésites.",
  },
  {
    word: "하고",
    rom: "hago",
    mean: "et / avec",
    context: "Connecteur pratique pour lier deux éléments.",
  },
  {
    word: "이랑 / 랑",
    rom: "irang / rang",
    mean: "et / avec (oral)",
    context: "Version très naturelle à l'oral.",
  },
  {
    word: "그럼",
    rom: "geureom",
    mean: "alors / dans ce cas",
    context: "Pour rebondir après une recommandation.",
  },
  {
    word: "추가",
    rom: "chuga",
    mean: "Supplément",
    context: "Utile pour demander ou comprendre un supplément.",
  },
  {
    word: "카드로 할게요.",
    rom: "Kadeuro halgeyo.",
    mean: "Je vais payer par carte.",
    context: "Phrase directe au moment du paiement.",
  },
  {
    word: "다시 한번 말씀해 주시겠어요?",
    rom: "Dasi hanbeon malsseumhae jusigesseoyo?",
    mean: "Pouvez-vous répéter, s'il vous plaît ?",
    context: "Phrase de secours si ça va trop vite.",
  },
];

const buildScenes = (): Scene[] => {
  return [
    {
      id: "ai",
      tab: "Serveur",
      title: "Côté serveur",
      koreanTitle: "식당 안내",
      description: restaurantDialogueData.scenarioDescription,
      accent: COLORS.cyan,
      image: RESTAURANT_IMAGE,
      dialogue: restaurantDialogueData.serverLines.map((line) => ({
        char: line.speaker,
        kr: line.korean,
        fr: line.french,
        side: "server",
      })),
      expressions: SERVEUR_TOOLBOX_EXPRESSIONS,
    },
    {
      id: "user",
      tab: "Client",
      title: "Côté client",
      koreanTitle: "손님 선택",
      description: restaurantDialogueData.scenarioTitle,
      accent: COLORS.pink,
      image: RESTAURANT_IMAGE,
      dialogue: restaurantDialogueData.clientLines.map((line) => ({
        char: line.speaker,
        kr: line.korean,
        fr: line.french,
        side: "me",
      })),
      expressions: CLIENT_TOOLBOX_EXPRESSIONS,
    },
  ];
};

function RestaurantLessonContent({ embedded = false }: { embedded?: boolean }) {
  const scenes = useMemo(() => buildScenes(), []);
  const pedagogicalFrame = usePedagogicalLayout();
  const { i18n } = useTranslation();
  const isJapanese = (i18n.resolvedLanguage ?? i18n.language) === "ja";
  const [activeScene, setActiveScene] = useState<Scene>(scenes[0]);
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

  const playExpression = (audioSource: number, id: string) => {
    Vibration.vibrate(8);
    void playAudio(audioSource, id);
  };

  const handleSceneChange = (scene: Scene) => {
    if (scene.id === activeScene.id) return;
    stopAudio();
    setActiveScene(scene);
  };

  const expressionContent = (
    <>
          <View style={[styles.selectorRow, isJapanese && styles.selectorRowJapanese]}>
            {scenes.map((scene) => (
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
                  RESTAURANT_EXPRESSION_AUDIO[activeScene.id][i];
                const isActive = selectedWord === cardId;

                return (
                  <Pressable
                    key={cardId}
                    onPress={() => playExpression(audioSource, cardId)}
                    style={({ pressed }) => [
                      styles.expPressable,
                      pressed && { transform: [{ scale: 0.985 }] },
                    ]}
                  >
                    <View
                      style={[
                        styles.expCard,
                        isActive && {
                          borderColor: activeScene.accent,
                        },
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
        source={RESTAURANT_IMAGE}
        style={styles.background}
        imageStyle={styles.backgroundImage}
        resizeMode="cover"
      >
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
              RESTAURANT
            </AppText>
          </View>

          {expressionContent}
        </ScrollView>
      </ResponsiveImmersiveBackground>
    </SafeAreaView>
  );
}

export function RestaurantExpressionsPanel() {
  return (
    <ContentLocalizationProvider pathname="/lesson/restaurant">
      <RestaurantLessonContent embedded />
    </ContentLocalizationProvider>
  );
}

export default function RestaurantLesson() {
  return (
    <ContentLocalizationProvider pathname="/lesson/restaurant">
      <RestaurantLessonContent />
    </ContentLocalizationProvider>
  );
}

const styles = StyleSheet.create({
  embeddedExpressions: { width: "100%", paddingTop: 8, paddingBottom: 16 },
  container: { flex: 1, backgroundColor: COLORS.bg },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  backgroundImage: {
    opacity: 0.3,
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
  backText: {
    color: COLORS.muted,
  },
  headerTitle: {
    color: COLORS.pink,
  },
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
  selectorText: {
    color: COLORS.muted,
  },
  toolbox: { marginTop: 40 },
  toolboxHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 20,
  },
  toolboxTitle: {
    color: COLORS.muted,
  },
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
  expAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  expContent: { padding: 20 },
  expTopRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "flex-start",
    gap: 14,
    marginBottom: 10,
  },
  expWord: {
    color: COLORS.txt,
    marginBottom: 2,
  },
  expRom: {},
  expMean: {
    color: COLORS.txt,
    marginBottom: 4,
  },
  expContext: {
    color: COLORS.muted,
  },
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
  listenText: {
    color: "rgba(255,255,255,0.78)",
  },
});
