// Shared native-stack transition; onboarding keeps its existing longer fade.
export const NAVIGATION_FADE_MS = 220;
export const ONBOARDING_FADE_MS = 420;

export const APP_STACK_OPTIONS = {
  headerShown: false,
  animation: "fade",
  animationDuration: NAVIGATION_FADE_MS,
  animationTypeForReplace: "pop",
  contentStyle: { backgroundColor: "#040509" },
} as const;
