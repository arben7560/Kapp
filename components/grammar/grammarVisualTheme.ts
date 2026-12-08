// Grammar-only visual tokens matching the current Vocabulary/Grammar hubs.
export const grammarVisual = {
  bg: "#0E1125",
  surface: "#1C213C",
  surfaceLight: "#29263D",
  surfaceDeep: "#181B30",
  text: "#F7F6FD",
  muted: "rgba(232,232,246,0.82)",
  pink: "#E69CCF",
  cyan: "#74DDEE",
  lilac: "#C9BCE9",
  action: "#F5B7E9",
  border: "rgba(198,146,238,0.38)",
  cyanBorder: "rgba(116,221,238,0.45)",
  line: "rgba(222,212,243,0.25)",
  gradient: ["#29263D", "#1C213C", "#181B30"],
} as const;

// Local accent only: do not alter global HubModuleAccents.
export const grammarLessonAccent = {
  base: "#C9BCE9",
  surfaceStrong: "rgba(198,146,238,0.19)",
  surface: "rgba(198,146,238,0.12)",
  rain: "rgba(116,116,161,0.12)",
  decorative: "rgba(198,146,238,0.04)",
  iconSurface: "rgba(118,116,161,0.20)",
  iconBorder: "rgba(198,146,238,0.42)",
  cardBorder: grammarVisual.border,
  selectedBorder: "rgba(230,156,207,0.60)",
  featuredBorder: "rgba(230,156,207,0.62)",
  featuredShadow: "rgba(198,146,238,0.36)",
  selectedShadow: "rgba(198,146,238,0.35)",
  iconShadow: "rgba(198,146,238,0.24)",
  iconShadowSelected: "rgba(230,156,207,0.34)",
  glow: grammarVisual.action,
  mutedText: grammarVisual.lilac,
} as const;
