import { Stack } from "expo-router";
import type { ReactNode } from "react";

import { APP_STACK_OPTIONS } from "../../../constants/navigation";
import { ContentLocalizationProvider } from "../../../lib/i18n/ContentLocalizationProvider";

// Each retained screen gets its own translation scope, including during a pop.
// Do not use the global active pathname to translate an outgoing screen.
function localizeScreen({ route, children }: { route: { name: string; params?: object }; children: ReactNode }) {
  const rawStageId = (route.params as { stageId?: string | string[] } | undefined)?.stageId;
  const stageId = Array.isArray(rawStageId) ? rawStageId[0] : rawStageId;
  const screen = route.name === "[stageId]" ? stageId : route.name;
  const pathname = screen && screen !== "index" ? `/grammar/${screen}` : "/grammar";
  return (
    <ContentLocalizationProvider pathname={pathname}>
      {children}
    </ContentLocalizationProvider>
  );
}

export const unstable_settings = { initialRouteName: "index" };

export default function GrammarLayout() {
  return <Stack screenOptions={APP_STACK_OPTIONS} screenLayout={localizeScreen} />;
}
