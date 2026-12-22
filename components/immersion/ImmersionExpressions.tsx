import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { AudioLines, Volume2 } from "lucide-react-native";
import { Pressable, StyleSheet, useWindowDimensions, View } from "react-native";

import { AppText } from "../app-text";
import { ABSOLUTE_FILL } from "../../constants/layout";
import { useVocabularyText } from "../../lib/i18n/VocabularyTextContext";

const TEXT = "#F7F6FD";
const MUTED = "rgba(232,232,246,0.82)";

// Keep the immersion's existing violet/navy palette, with the more visible
// photographic background and glass surfaces used in the vocabulary lessons.
export const IMMERSION_EXPRESSIONS_OVERLAY = [
  "rgba(12,7,28,0.38)",
  "rgba(19,10,37,0.56)",
  "rgba(9,6,22,0.88)",
] as const;

type Expression = {
  word: string;
  rom: string;
  mean: string;
  context: string;
  pronunciationNote?: string;
};

type ExpressionScene = {
  id: string;
  tab: string;
  accent: string;
  expressions: readonly Expression[];
};

type Props<TScene extends ExpressionScene> = {
  scenes: readonly TScene[];
  activeScene: TScene;
  onSceneChange: (scene: TScene) => void;
  audioSources: readonly (number | null | undefined)[];
  selectedWord: string | null;
  onPlay: (audioSource: number, cardId: string) => void;
};

/**
 * The four immersion glossaries share the vocabulary lesson's glass treatment.
 * The calling lesson still owns its localized content, role, audio and navigation.
 */
export function ImmersionExpressions<TScene extends ExpressionScene>({
  scenes,
  activeScene,
  onSceneChange,
  audioSources,
  selectedWord,
  onPlay,
}: Props<TScene>) {
  const { width } = useWindowDimensions();
  const compact = width < 360;
  const translate = useVocabularyText();

  return (
    <View style={styles.root}>
      <View style={styles.selectorRow} accessibilityRole="tablist">
        {scenes.map((scene) => {
          const selected = scene.id === activeScene.id;
          return (
            <Pressable
              key={scene.id}
              onPress={() => onSceneChange(scene)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={translate(scene.tab)}
              style={[
                styles.selectorItem,
                selected && {
                  borderColor: `${scene.accent}B0`,
                  backgroundColor: `${scene.accent}24`,
                },
              ]}
            >
              <AppText
                variant="caption"
                lineContract="fluid"
                align="center"
                style={[styles.selectorText, selected && { color: scene.accent }]}
              >
                {scene.tab}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.toolboxHeader}>
        <View style={[styles.sectionMarker, { backgroundColor: activeScene.accent }]} />
        <AppText variant="sectionTitle" style={styles.toolboxTitle}>
          Expressions clés
        </AppText>
        <View style={[styles.toolboxLine, { backgroundColor: activeScene.accent }]} />
      </View>

      <View style={styles.expressionGrid}>
        {activeScene.expressions.map((exp, i) => {
          const cardId = `${activeScene.id}-${i}`;
          const audioSource = audioSources[i];
          const isActive = selectedWord === cardId;
          const hasAudio = typeof audioSource === "number";
          const accent = activeScene.accent;
          // The icon replaces the old visible listening pill; its existing
          // localized action and all card copy remain available to screen readers.
          const audioLabel = [
            translate("ÉCOUTER"),
            exp.word,
            translate(exp.rom),
            ...(exp.pronunciationNote ? [translate(exp.pronunciationNote)] : []),
            translate(exp.mean),
            translate(exp.context),
          ].join(" · ");

          return (
            <Pressable
              key={cardId}
              disabled={!hasAudio}
              accessibilityRole={hasAudio ? "button" : undefined}
              accessibilityLabel={hasAudio ? audioLabel : undefined}
              accessibilityState={hasAudio ? { selected: isActive } : undefined}
              onPress={() => {
                if (typeof audioSource === "number") onPlay(audioSource, cardId);
              }}
              style={({ pressed }) => [
                styles.expPressable,
                pressed && hasAudio && { transform: [{ scale: 0.985 }] },
              ]}
            >
              <BlurView
                intensity={14}
                tint="dark"
                style={[styles.expCard, isActive && { borderColor: accent }]}
              >
                <LinearGradient
                  colors={[isActive ? `${accent}29` : `${accent}13`, "transparent"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={ABSOLUTE_FILL}
                  pointerEvents="none"
                />
                <View style={[styles.expContent, compact && styles.expContentCompact]}>
                  <View style={styles.expTopRow}>
                    <View style={styles.expAudioCopy}>
                      <AppText variant="koreanPrimary" script="korean" style={styles.expWord}>
                        {exp.word}
                      </AppText>
                      <AppText variant="caption" style={{ color: accent }}>
                        {exp.rom}
                      </AppText>
                      {exp.pronunciationNote ? (
                        <AppText variant="caption" tone="muted" style={styles.expPronunciation}>
                          {exp.pronunciationNote}
                        </AppText>
                      ) : null}
                    </View>
                    {hasAudio ? (
                      <View
                        style={[
                          styles.listenButton,
                          {
                            backgroundColor: `${accent}${isActive ? "36" : "1C"}`,
                            borderColor: `${accent}${isActive ? "C0" : "60"}`,
                          },
                        ]}
                      >
                        {isActive ? (
                          <AudioLines size={22} strokeWidth={2} color={accent} />
                        ) : (
                          <Volume2 size={22} strokeWidth={1.8} color={accent} />
                        )}
                      </View>
                    ) : null}
                  </View>
                  <AppText variant="bodyStrong" style={styles.expMean}>
                    {exp.mean}
                  </AppText>
                  <AppText variant="bodySecondary" tone="muted" style={styles.expContext}>
                    {exp.context}
                  </AppText>
                </View>
              </BlurView>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { width: "100%", paddingTop: 4, paddingBottom: 16 },
  selectorRow: { flexDirection: "row", alignItems: "stretch", gap: 8, marginBottom: 28 },
  selectorItem: {
    flex: 1,
    minWidth: 0,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(185,183,227,0.35)",
    backgroundColor: "rgba(25,27,51,0.78)",
  },
  selectorText: { color: MUTED, flexShrink: 1, textAlign: "center" },
  toolboxHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 14 },
  sectionMarker: { width: 3, height: 18, borderRadius: 2, flexShrink: 0 },
  toolboxTitle: { color: TEXT, flexShrink: 1 },
  toolboxLine: { flex: 1, minWidth: 8, height: StyleSheet.hairlineWidth, opacity: 0.48 },
  expressionGrid: { gap: 12 },
  expPressable: { width: "100%" },
  expCard: {
    flex: 1,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(185,183,227,0.32)",
    backgroundColor: "rgba(22,25,46,0.84)",
  },
  expContent: { padding: 16 },
  expContentCompact: { padding: 13 },
  expTopRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  expAudioCopy: { flex: 1, minWidth: 0, gap: 2 },
  expWord: { color: TEXT },
  expPronunciation: { color: MUTED, marginTop: 5, maxWidth: 420 },
  expMean: { color: TEXT, marginBottom: 4 },
  expContext: { color: MUTED },
  listenButton: {
    width: 44,
    height: 44,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 22,
  },
});
