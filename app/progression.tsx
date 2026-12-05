import React from "react";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStore } from "../_store";
import { AppText } from "../components/app-text";
import { ResponsiveImmersiveBackground } from "../components/ui/responsive-immersive-background";
import { useResponsiveLayout } from "../hooks/useResponsiveLayout";
import { getHubProgress } from "../lib/hubProgress";
import { HomeLocalizationProvider } from "../lib/i18n/HomeLocalizationProvider";
import { useVocabularyText } from "../lib/i18n/VocabularyTextContext";

const BACKGROUND = require("../assets/images/seoulhub.jpg");
function ProgressionContent() {
  const { progress, isHydrated } = useStore();
  const responsive = useResponsiveLayout({ maxWidth: 720 });
  const translate = useVocabularyText();
  const data = getHubProgress(progress);
  const back = () => { if (router.canGoBack()) router.back(); else router.replace("/(tabs)"); };
  const renderRow = (row: { title: string; accent: string; completed: number; total: number }, onPress: () => void) => {
    const ratio = row.total ? Math.min(1, row.completed / row.total) : 0;
    return (
      <Pressable key={row.title} accessibilityRole="link"
        accessibilityLabel={`${translate(row.title)}, ${isHydrated ? row.completed + " / " + row.total : "—"}`}
        onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
        <View style={styles.row}>
          <AppText variant="cardTitle" style={styles.titleCopy}>{row.title}</AppText>
          <AppText variant="bodyStrong" style={{ color: row.accent }}>{isHydrated ? `${row.completed} / ${row.total}` : "—"}</AppText>
          <ChevronRight color="#CED3E2" size={20} />
        </View>
        <View style={styles.track}><View style={[styles.fill, { backgroundColor: row.accent, width: `${isHydrated ? ratio * 100 : 0}%` }]} /></View>
      </Pressable>
    );
  };
  return (
    <ResponsiveImmersiveBackground source={BACKGROUND} style={styles.root} resizeMode="cover">
      <LinearGradient colors={["rgba(9,8,26,0.65)", "#0D1420"]} style={StyleSheet.absoluteFill} pointerEvents="none" />
      <SafeAreaView style={styles.safe}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scroll, { paddingHorizontal: responsive.horizontalPadding }]}>
          <View style={[styles.frame, { maxWidth: responsive.maxWidth }]}>
            <View style={styles.header}>
              <Pressable accessibilityRole="button" accessibilityLabel={translate("Retour")} onPress={back} style={styles.back}><ChevronLeft color="#FFFFFF" size={24} /></Pressable>
              <View style={styles.brandIcon}><LinearGradient colors={["rgba(244,114,182,0.26)", "#141024"]} style={StyleSheet.absoluteFill} /><AppText variant="symbol" style={styles.white}>K</AppText></View>
              <AppText variant="welcomeBrand" style={styles.white}>K-App</AppText>
            </View>
            <AppText variant="welcomeTitle" accessibilityRole="header" style={styles.white}>Ta progression</AppText>
            <AppText variant="numericValue" style={styles.percent}>{isHydrated ? `${Math.round(data.ratio * 100)} %` : "—"}</AppText>
            <AppText variant="body" style={styles.muted}>Activités terminées</AppText>
            <AppText variant="bodyStrong" style={styles.white}>{isHydrated ? `${data.completed} / ${data.total}` : "—"}</AppText>
            <AppText variant="sectionLabel" style={styles.section}>Activités suivies</AppText>
            {data.rows.map(row => renderRow(row, () => router.push(row.route as any)))}
            <AppText variant="sectionLabel" style={styles.section}>Détail des immersions</AppText>
            {data.scenes.map(scene => renderRow({ ...scene, title: scene.label }, () => router.push({ pathname: scene.route, params: { mode: "guided" } } as any)))}
            <AppText variant="caption" style={styles.note}>Les activités sans compteur de réussite ne sont pas incluses dans ce pourcentage.</AppText>
            <Pressable accessibilityRole="link" accessibilityLabel={translate("Série quotidienne")} onPress={() => router.push("/streak")} style={[styles.card, styles.row]}>
              <Flame color="#F6A96A" size={24} /><AppText variant="bodyStrong" style={styles.titleCopy}>Série quotidienne</AppText><ChevronRight color="#CED3E2" size={20} />
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ResponsiveImmersiveBackground>
  );
}
export default function ProgressionScreen() {
  return <HomeLocalizationProvider><ProgressionContent /></HomeLocalizationProvider>;
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0D1420" },
  safe: { flex: 1 },
  scroll: { paddingTop: 16, paddingBottom: 28 },
  frame: { width: "100%", alignSelf: "center", gap: 8 },
  header: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 20 },
  back: { width: 48, height: 48, borderRadius: 16, borderWidth: 1, borderColor: "rgba(255,255,255,0.14)", backgroundColor: "rgba(119,103,166,0.15)", alignItems: "center", justifyContent: "center" },
  brandIcon: { width: 32, height: 32, borderRadius: 8, overflow: "hidden", borderWidth: 1, borderColor: "rgba(198,146,238,0.55)", alignItems: "center", justifyContent: "center" },
  white: { color: "#F7F6FD" },
  percent: { color: "#86DCE8", marginTop: 12 },
  muted: { color: "rgba(222,224,238,0.73)" },
  section: { color: "#DAD9E9", marginTop: 22, marginBottom: 4 },
  card: { backgroundColor: "rgba(19,23,37,0.76)", borderWidth: 1, borderColor: "rgba(218,221,242,0.15)", borderRadius: 20, padding: 14, gap: 10 },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  titleCopy: { color: "#F7F6FD", flex: 1, minWidth: 0 },
  track: { height: 5, borderRadius: 4, backgroundColor: "rgba(234,238,250,0.16)", overflow: "hidden" },
  fill: { height: "100%", borderRadius: 4 },
  pressed: { opacity: 0.8 },
  note: { color: "rgba(222,224,238,0.73)", marginVertical: 8 },
});
