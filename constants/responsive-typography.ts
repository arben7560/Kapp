/** Viewport scaling is independent of native Dynamic Type/fontScale. */
const WIDTH_SCALE = [[320, 0.88], [360, 0.94], [390, 0.97], [412, 1]] as const;

export function getTypographyScale(width: number): number {
  if (!Number.isFinite(width) || width <= 0) return 1;
  if (width <= WIDTH_SCALE[0][0]) return WIDTH_SCALE[0][1];
  for (let i = 1; i < WIDTH_SCALE.length; i++) {
    const [left, start] = WIDTH_SCALE[i - 1];
    const [right, end] = WIDTH_SCALE[i];
    if (width <= right) return start + (end - start) * (width - left) / (right - left);
  }
  return 1;
}

type Metrics = Readonly<{ fontSize: number; lineHeight: number }>;
const roundTenth = (value: number) => Math.round(value * 10) / 10;

/** Keep intentionally compact tokens and small labels intact; use the actual
 * applied font-size ratio for line height so readability floors cannot clip text. */
export function getResponsiveTypographyMetrics(
  token: Metrics,
  variant: string,
  scale: number,
  usesCjk: boolean,
): Metrics {
  if (variant.endsWith("Compact") || token.fontSize <= 12 || scale >= 1) {
    return { fontSize: token.fontSize, lineHeight: token.lineHeight };
  }
  const minimum = usesCjk ? (token.fontSize >= 17 ? 16 : 14) : 13;
  const fontSize = Math.min(token.fontSize, Math.max(minimum, roundTenth(token.fontSize * scale)));
  const lineHeight = Math.max(fontSize, roundTenth(token.lineHeight * fontSize / token.fontSize));
  return { fontSize, lineHeight };
}
