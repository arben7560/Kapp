import { backOrReplace } from "../../lib/backNavigation";
import { ResponsiveImmersiveBackground } from "../../components/ui/responsive-immersive-background";
import { ContentLocalizationProvider } from "../../lib/i18n/ContentLocalizationProvider";
import { LinearGradient } from "expo-linear-gradient";
import { IMMERSION_EXPRESSIONS_OVERLAY } from "../../components/immersion/ImmersionExpressions";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useStore } from "../../_store";
import { GuidedMissionsHeader, type ImmersionSection } from "../../components/immersion/GuidedMissionsHeader";
import { RestaurantExpressionsPanel } from "./restaurant";
import {
  GuidedMissionsScaffold,
  type GuidedMissionsGridLayout,
} from "../../components/immersion/GuidedMissionsScaffold";
import {
  MissionCollectionCard,
  MissionCollectionSectionHeader,
} from "../../components/immersion/MissionCollectionCard";
import { MissionLaunchModal } from "../../components/immersion/MissionLaunchModal";
import { MissionMasteryCardFrame } from "../../components/immersion/MissionMasteryCardFrame";
import {
  RESTAURANT_SPEECH_MISSION_ID,
  restaurantMissions,
  type RestaurantMission,
} from "../../data/lesson/restaurant/restaurantMissions";
import { useResponsiveLayout } from "../../hooks/useResponsiveLayout";
import { saveHomeResumeContext } from "../../lib/homeResume";
import { canOpenImmersionMission } from "../../lib/immersion/missions";
import { usePaywall } from "../../lib/paywall/PaywallProvider";
import { premiumRoute } from "../../lib/paywall/purchaseIntent";

const restaurantBackground = require("../../assets/images/restaurant.jpg");
const restaurantMissionImage = require("../../assets/images/restaurant-missions.jpg");

const BG_DEEP = "#090617";
const ORANGE = "#FB923C";

const PEXELS_16_9 = {
  "order-simple":
    "https://images.pexels.com/photos/33873561/pexels-photo-33873561.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
  "ask-recommendation":
    "https://images.pexels.com/photos/5774152/pexels-photo-5774152.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
  "choose-grill":
    "https://images.pexels.com/photos/36759342/pexels-photo-36759342.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
  "add-sides":
    "https://images.pexels.com/photos/31150502/pexels-photo-31150502.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
  "pay-receipt":
    "https://images.pexels.com/photos/37594401/pexels-photo-37594401.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
  [RESTAURANT_SPEECH_MISSION_ID]:
    "https://images.pexels.com/photos/31601790/pexels-photo-31601790.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
} as const;

function normalizeMode(rawMode: string | string[] | undefined) {
  const value = Array.isArray(rawMode) ? rawMode[0] : rawMode;
  return value === "real" ? "real" : "guided";
}

function RestaurantMissionsContent() {
  const params = useLocalSearchParams();
  const mode = normalizeMode(params.mode as string | string[] | undefined);
  const { setTrack } = useStore();
  const { hasPremiumAccess } = usePaywall();
  const [selectedMission, setSelectedMission] =
    React.useState<RestaurantMission | null>(null);
  const responsive = useResponsiveLayout({ maxWidth: 860 });
  const [section, setSection] = React.useState<ImmersionSection>("missions");
  const completeMissions = restaurantMissions.filter(
    (mission) => mission.missionKind === "complete",
  );
  const miniMissions = restaurantMissions.filter(
    (mission) => mission.missionKind === "mini",
  );

  const handleBack = React.useCallback(() => {
    backOrReplace("/(tabs)/speak");
  }, []);

  const openMission = (mission: RestaurantMission) => {
    if (!canOpenImmersionMission(mission, hasPremiumAccess)) {
      router.push(premiumRoute("/lesson/restaurantMissions", { mode, premiumMission: mission.id }));
      return;
    }

    setSelectedMission(mission);
  };

  React.useEffect(() => {
    if (!hasPremiumAccess || typeof params.premiumMission !== "string") return;
    const mission = restaurantMissions.find((item) => item.id === params.premiumMission);
    if (!mission || !canOpenImmersionMission(mission, hasPremiumAccess)) return;
    const timer = setTimeout(() => setSelectedMission(mission), 0);
    return () => clearTimeout(timer);
  }, [hasPremiumAccess, params.premiumMission]);

  const startSelectedMission = async () => {
    if (!selectedMission) return;
    const mission = selectedMission;
    const resolvedMode =
      mission.id === RESTAURANT_SPEECH_MISSION_ID ? "guided" : mode;
    setSelectedMission(null);

    try {
      await Promise.all([
        setTrack("restaurant_ia"),
        saveHomeResumeContext({
          track: "restaurant_ia",
          title: mission.title,
          detail:
            resolvedMode === "real" ? "Simulation réelle" : "Simulation guidée",
          route: "/lesson/restaurantIA",
          routeParams: {
            mode: resolvedMode,
            mission: mission.id,
          },
        }),
      ]);
    } finally {
      router.push({
        pathname: "/lesson/restaurantIA",
        params: {
          mode: resolvedMode,
          mission: mission.id,
        },
      });
    }
  };

  const renderMissionCard = (
    mission: RestaurantMission,
    compact = false,
    itemStyle?: GuidedMissionsGridLayout["itemStyle"],
  ) => {
    const order =
      restaurantMissions.findIndex((item) => item.id === mission.id) + 1;
    const cardMission =
      mission.id === RESTAURANT_SPEECH_MISSION_ID
        ? { ...mission, subtitle: "Exprime toi et commande" }
        : mission;
    const background =
      mission.id === RESTAURANT_SPEECH_MISSION_ID
        ? restaurantMissionImage
        : {
            uri:
              PEXELS_16_9[mission.id as keyof typeof PEXELS_16_9] ??
              PEXELS_16_9["order-simple"],
          };

    return (
      <MissionMasteryCardFrame
        key={mission.id}
        scene="restaurant"
        missionId={mission.id}
        accent={ORANGE}
        style={itemStyle}
      >
        <MissionCollectionCard
          mission={cardMission}
          order={order}
          hasPremiumAccess={hasPremiumAccess}
          accent={ORANGE}
          background={background}
          compact={compact}
          isVocal={mission.id === RESTAURANT_SPEECH_MISSION_ID}
          onPress={() => openMission(mission)}
        />
      </MissionMasteryCardFrame>
    );
  };

  return (
    <ResponsiveImmersiveBackground source={restaurantBackground} style={styles.background} blurRadius={section === "expressions" ? 0 : 12}>
      <StatusBar hidden />
      <LinearGradient
        colors={section === "expressions" ? IMMERSION_EXPRESSIONS_OVERLAY : ["rgba(12,7,28,0.72)", "rgba(19,10,37,0.82)", "rgba(9,6,22,0.96)"]}
        locations={[0, 0.48, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safe}>
        <GuidedMissionsScaffold
          responsive={responsive}
          renderHeader={(isLandscape) => (
            <GuidedMissionsHeader
              accent={ORANGE}
              compact={responsive.isCompact}
              intro="Apprends à commander un menu en immersion"
              landscape={isLandscape}
              onBack={handleBack}
              section={section}
              onSectionChange={setSection}
              title="Restaurant"
            />
          )}
          renderMissions={({ columns, gap, isLandscape, itemStyle }) => section === "expressions" ? (
            <RestaurantExpressionsPanel />
          ) : (
            <>
            <MissionCollectionSectionHeader
              first
              accent={ORANGE}
              landscape={isLandscape}
              title="MISSIONS COMPLÈTES"
              subtitle="Des situations du début à la fin du repas."
            />

            <View
              style={[
                styles.missionStack,
                columns > 1 && styles.missionGrid,
                isLandscape && styles.missionStackLandscape,
                { gap },
              ]}
            >
              {completeMissions.map((mission) =>
                renderMissionCard(mission, false, itemStyle),
              )}
            </View>

            <MissionCollectionSectionHeader
              accent={ORANGE}
              landscape={isLandscape}
              title="MINI-MISSIONS CIBLÉES"
              subtitle="Des scènes courtes centrées sur une compétence."
            />

            <View
              style={[
                styles.missionStack,
                columns > 1 && styles.missionGrid,
                isLandscape && styles.missionStackLandscape,
                { gap },
              ]}
            >
              {miniMissions.map((mission) =>
                renderMissionCard(mission, true, itemStyle),
              )}
            </View>
            </>
          )}
        />

        <MissionLaunchModal
          visible={!!selectedMission}
          mission={selectedMission}
          accent={ORANGE}
          onCancel={() => setSelectedMission(null)}
          onStart={startSelectedMission}
        />
      </SafeAreaView>
    </ResponsiveImmersiveBackground>
  );
}

export default function RestaurantMissionsScreen() {
  return (
    <ContentLocalizationProvider pathname="/lesson/restaurantMissions">
      <RestaurantMissionsContent />
    </ContentLocalizationProvider>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: BG_DEEP,
    overflow: "hidden",
  },
  ambientGlow: {
    position: "absolute",
    top: 250,
    right: -120,
    width: 300,
    height: 300,
    borderRadius: 150,
  },
  safe: {
    flex: 1,
  },
  missionStack: {
    gap: 15,
  },
  missionStackLandscape: {
    alignItems: "flex-start",
  },
  missionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "stretch",
  },
});
