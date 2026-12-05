import React from "react";

import { StatusBadge } from "../ui/status-badge";
import { EntitlementBadge } from "../ui/entitlement-badge";
import type { MissionAccess } from "../../lib/immersion/missions";

type MissionAccessBadgeProps = {
  access: MissionAccess;
  accent: string;
  featured?: boolean;
  variant?: "access" | "vocal";
};

export function MissionAccessBadge({
  access,
  accent,
  variant = "access",
}: MissionAccessBadgeProps) {
  if (variant !== "vocal") return <EntitlementBadge requiresPremium={access === "premium"} />;
  const borderColor = `${accent}66`;
  const backgroundColor = `${accent}1A`;

  return (
    <StatusBadge
      label="VOCAL"
      tone="accent"
      appearance="soft"
      size="compact"
      accentColor={accent}
      borderColor={borderColor}
      backgroundColor={backgroundColor}
    />
  );
}
