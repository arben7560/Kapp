import React from 'react';
import { getTypographyScale, getResponsiveTypographyMetrics } from '../constants/responsive-typography.ts';
import { VocabularyTextContext } from '../lib/i18n/VocabularyTextContext.ts';
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  type StyleProp,
  type TextInputProps,
  type TextProps,
  type TextStyle,
} from 'react-native';

import {
  AppFontWeightByRole,
  AppTextAlignments,
  AppTextLineContracts,
  AppTextTones,
  AppTypography,
  resolveAppFontFamily,
  getJapaneseLineHeight,
  type AppFontRole,
  type AppTextAlignment,
  type AppTextLineContract,
  type AppTextScript,
  type AppTextTone,
  type AppTextVariant,
  type AppTypographyToken,
} from '@/constants/theme';

/**
 * The default is the system fallback because fonts are not guaranteed to be
 * registered when AppText is rendered outside the application root (tests,
 * previews, isolated components).
 */
const AppFontsAvailableContext = React.createContext(false);
const AppJapaneseFontsAvailableContext = React.createContext(false);
const AppTypographyScaleContext = React.createContext(1);

const KOREAN_CHARACTER_PATTERN =
  /[\u1100-\u11ff\u3130-\u318f\ua960-\ua97f\uac00-\ud7af\ud7b0-\ud7ff]/u;
const JAPANESE_CHARACTER_PATTERN =
  /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/u;
const SCRIPT_RUN_PATTERN =
  /([\u1100-\u11ff\u3130-\u318f\ua960-\ua97f\uac00-\ud7af\ud7b0-\ud7ff]+|[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]+)/gu;

/**
 * A few legacy vocabulary/counting scenes stored bare Hangul, an incomplete
 * romanization, or a French label in `koreanTitle`. Scene headers all use the
 * `koreanSecondary` token, so normalize those exact legacy values here while
 * leaving dialogue/expression content untouched.
 */
const KOREAN_TITLE_NORMALIZATION: Readonly<Record<string, string>> = {
  // Vocabulary
  '길거리 음식': '길거리 음식 (Gilgeori eumsik)',
  '카페 투어 (Tournée des cafés)': '카페 투어 (Kape tueo)',
  '포장마차': '포장마차 (Pojangmacha)',
  '노래방': '노래방 (Noraebang)',
  '2차 가자!': '2차 가자! (I-cha gaja!)',
  '응급 상황': '응급 상황 (Eunggeup sanghwang)',
  '업무 메일': '업무 메일 (Eommu meil)',
  'Le rendez-vous': '소개팅 (Sogaeting)',
  'Premiers flirts': '썸 (Sseom)',
  'Le couple': '커플 (Keopeul)',

  // Comptage
  '나이가 어떻게 되세요? (Nai-ga...)':
    '나이가 어떻게 되세요? (Naiga eotteoke doeseyo?)',
  '카페에서 (Café-eseo)': '카페에서 (Kape-eseo)',
  '여행 계획 (Projet de voyage)': '여행 계획 (Yeohaeng gyehoek)',
  '요일 (Jours de la semaine)': '요일 (Yoil)',
  '막차 시간 (Mak-cha)': '막차 시간 (Makcha sigan)',
  '형제 순서 (Hyeongje)': '형제 순서 (Hyeongje sunseo)',
  '연락처 교환 (Échange de contacts)': '연락처 교환 (Yeollakcheo gyohwan)',
  '전화 통화 (Appel téléphonique)': '전화 통화 (Jeonhwa tonghwa)',
  '문자 / 카톡 (Messages)': '문자 / 카톡 (Munja / Katok)',
  '전통 시장 (Sijang)': '전통 시장 (Jeontong sijang)',
  '쇼핑 (Magasin)': '쇼핑 (Syoping)',
};

function normalizeKoreanTitle(
  children: React.ReactNode,
  variant: AppTextVariant,
  script: AppTextScript,
): React.ReactNode {
  if ((variant !== 'koreanSecondary' && variant !== 'conversationKoreanCompact') || script !== 'korean') return children;
  if (typeof children !== 'string') return children;

  return KOREAN_TITLE_NORMALIZATION[children] ?? children;
}

export type AppTextProviderProps = React.PropsWithChildren<{
  customFontsAvailable: boolean;
  japaneseFontsAvailable?: boolean;
}>;

export function AppTextProvider({
  children,
  customFontsAvailable,
  japaneseFontsAvailable = false,
}: AppTextProviderProps) {
  const { width } = useWindowDimensions();
  const scale = getTypographyScale(width);
  return (
    <AppTypographyScaleContext.Provider value={scale}>
      <AppFontsAvailableContext.Provider value={customFontsAvailable}>
        <AppJapaneseFontsAvailableContext.Provider value={japaneseFontsAvailable}>
          {children}
        </AppJapaneseFontsAvailableContext.Provider>
      </AppFontsAvailableContext.Provider>
    </AppTypographyScaleContext.Provider>
  );
}

const PROTECTED_TYPOGRAPHY_STYLE_KEYS = [
  'fontFamily',
  'fontWeight',
  'fontSize',
  'lineHeight',
  'letterSpacing',
  'textTransform',
] as const satisfies readonly (keyof TextStyle)[];

/** Typography owned by a semantic token cannot be changed through `style`. */
export type AppTextStyle = Omit<
  TextStyle,
  (typeof PROTECTED_TYPOGRAPHY_STYLE_KEYS)[number]
> &
  Partial<
    Record<(typeof PROTECTED_TYPOGRAPHY_STYLE_KEYS)[number], never>
  >;

export type AppTextProps = Omit<
  TextProps,
  'ellipsizeMode' | 'numberOfLines' | 'style'
> & {
  variant?: AppTextVariant;
  tone?: AppTextTone;
  script?: AppTextScript;
  align?: AppTextAlignment;
  lineContract?: AppTextLineContract;
  style?: StyleProp<TextStyle>;
};

function sanitizeTextStyle(
  style: StyleProp<TextStyle> | undefined,
): TextStyle | undefined {
  const flattenedStyle = StyleSheet.flatten(style);

  if (!flattenedStyle) return undefined;

  const sanitizedStyle: TextStyle = { ...flattenedStyle };

  PROTECTED_TYPOGRAPHY_STYLE_KEYS.forEach((key) => {
    delete sanitizedStyle[key];
  });

  return sanitizedStyle;
}

function resolveFontStyle(
  script: AppTextScript,
  fontRole: AppFontRole,
  customFontsAvailable: boolean,
): TextStyle {
  const fontFamily = resolveAppFontFamily(
    script,
    fontRole,
    customFontsAvailable,
  );

  if (customFontsAvailable) {
    return { fontFamily };
  }

  return {
    fontFamily,
    fontWeight: AppFontWeightByRole[fontRole],
  };
}

/** Native Text exception for the gradient hero: share the registered font and fallback. */
export function useJapaneseHeroTypography(): TextStyle {
  const japaneseFontsAvailable = React.useContext(AppJapaneseFontsAvailableContext);
  return {
    ...resolveFontStyle('japanese', 'bold', japaneseFontsAvailable),
    fontWeight: japaneseFontsAvailable ? 'normal' : AppFontWeightByRole.bold,
    lineHeight: getJapaneseLineHeight(42, 44),
    letterSpacing: 0,
    includeFontPadding: false,
  };
}

/**
 * Dynamic content can mix French, Japanese and Hangul. Keep the parent's
 * typography metrics authoritative and switch only script runs to their
 * matching fonts.
 */
function containsJapaneseText(children: React.ReactNode): boolean {
  return React.Children.toArray(children).some((child) => {
    if (typeof child === "string") return JAPANESE_CHARACTER_PATTERN.test(child);
    if (!React.isValidElement(child)) return false;
    const nestedChildren = (child.props as { children?: React.ReactNode }).children;
    return containsJapaneseText(nestedChildren);
  });
}

function renderScriptAwareChildren(
  children: React.ReactNode,
  parentScript: AppTextScript,
  fontRole: AppFontRole,
  customFontsAvailable: boolean,
  japaneseFontsAvailable: boolean,
) {
  if (parentScript === "korean") return children;

  return React.Children.map(children, (child) => {
    if (typeof child !== "string" && typeof child !== "number") return child;

    const value = String(child);
    if (
      !KOREAN_CHARACTER_PATTERN.test(value) &&
      !JAPANESE_CHARACTER_PATTERN.test(value)
    ) return child;

    return value.split(SCRIPT_RUN_PATTERN).map((run, index) => {
      if (!run) return run;

      if (KOREAN_CHARACTER_PATTERN.test(run)) {
        return (
          <Text
            key={"korean-run-" + index}
            accessibilityLanguage="ko-KR"
            style={resolveFontStyle("korean", fontRole, customFontsAvailable)}
          >
            {run}
          </Text>
        );
      }

      if (
        JAPANESE_CHARACTER_PATTERN.test(run) &&
        parentScript !== "japanese"
      ) {
        return (
          <Text
            key={"japanese-run-" + index}
            accessibilityLanguage="ja-JP"
            style={resolveFontStyle("japanese", fontRole, japaneseFontsAvailable)}
          >
            {run}
          </Text>
        );
      }

      return run;
    });
  });
}

export const AppText = React.forwardRef<
  React.ComponentRef<typeof Text>,
  AppTextProps
>(function AppText(
  {
    align = 'start',
    lineContract = 'fluid',
    script,
    style,
    tone = 'default',
    variant = 'body',
    ...rest
  },
  ref,
) {
  const customFontsAvailable = React.useContext(AppFontsAvailableContext);
  const japaneseFontsAvailable = React.useContext(AppJapaneseFontsAvailableContext);
  const vocabularyText = React.useContext(VocabularyTextContext);
  const token: AppTypographyToken = AppTypography[variant];
  const resolvedScript = script ?? token.script;

  const safeStyle = sanitizeTextStyle(style);
  const normalizedChildren = normalizeKoreanTitle(
    rest.children,
    variant,
    resolvedScript,
  );
  const localizedChildren = React.Children.map(normalizedChildren, (child) =>
    typeof child === "string" && vocabularyText ? vocabularyText(child) : child,
  );
  const hasJapaneseText = containsJapaneseText(localizedChildren);
  const usesJapaneseMetrics = resolvedScript === 'japanese' || hasJapaneseText;
  const scale = React.useContext(AppTypographyScaleContext);
  const metrics = getResponsiveTypographyMetrics(token, variant, scale,
    usesJapaneseMetrics || resolvedScript === 'korean' || React.Children.toArray(localizedChildren).some(child => typeof child === 'string' && KOREAN_CHARACTER_PATTERN.test(child)));
  // Native Text still applies the OS fontScale; never multiply it here.
  const wrapJapaneseLabel = lineContract === 'localizedLabel' && usesJapaneseMetrics;
  const lineProps = AppTextLineContracts[wrapJapaneseLabel ? 'fluid' : lineContract];
  const baseStyle: TextStyle = {
    ...resolveFontStyle(
      resolvedScript,
      token.fontRole,
      resolvedScript === 'japanese' ? japaneseFontsAvailable : customFontsAvailable,
    ),
    color: AppTextTones[tone],
    fontSize: metrics.fontSize,
    lineHeight: usesJapaneseMetrics
      ? getJapaneseLineHeight(metrics.fontSize, metrics.lineHeight)
      : metrics.lineHeight,
    letterSpacing: usesJapaneseMetrics ? (token.japaneseLetterSpacing ?? 0) : token.letterSpacing,
    textAlign: AppTextAlignments[align],
    textTransform: usesJapaneseMetrics ? 'none' : token.textTransform,
    ...(wrapJapaneseLabel ? { flexShrink: 1 } : {}),
    // Keep Latin and Noto Sans KR on the same visual baseline on Android.
    // Every semantic token owns an explicit lineHeight, so the platform's
    // extra font padding is neither needed nor allowed to shift compact rows.
    includeFontPadding: false,
  };

  const renderedChildren = renderScriptAwareChildren(
    localizedChildren,
    resolvedScript,
    token.fontRole,
    customFontsAvailable,
    japaneseFontsAvailable,
  );
  const localizedRest = {
    ...rest,
    accessibilityLabel:
      typeof rest.accessibilityLabel === "string" && vocabularyText
        ? vocabularyText(rest.accessibilityLabel)
        : rest.accessibilityLabel,
    accessibilityHint:
      typeof rest.accessibilityHint === "string" && vocabularyText
        ? vocabularyText(rest.accessibilityHint)
        : rest.accessibilityHint,
  };

  return (
    <Text
      ref={ref}
      accessibilityLanguage={resolvedScript === "japanese" || hasJapaneseText ? "ja-JP" : undefined}
      {...localizedRest}
      {...lineProps}
      {...(wrapJapaneseLabel ? { adjustsFontSizeToFit: false } : {})}
      style={[baseStyle, safeStyle]}
    >
      {renderedChildren}
    </Text>
  );
});

/** Animated counterpart with the same semantic typography contract. */
export const AnimatedAppText = Animated.createAnimatedComponent(AppText);

export type AppTextInputProps = Omit<TextInputProps, 'style'> & {
  variant?: AppTextVariant;
  script?: AppTextScript;
  style?: StyleProp<TextStyle>;
};

/** Text input counterpart that follows the same semantic typography contract as AppText. */
export const AppTextInput = React.forwardRef<
  React.ComponentRef<typeof TextInput>,
  AppTextInputProps
>(function AppTextInput(
  { variant = 'body', script, style, ...rest },
  ref,
) {
  const customFontsAvailable = React.useContext(AppFontsAvailableContext);
  const japaneseFontsAvailable = React.useContext(AppJapaneseFontsAvailableContext);
  const vocabularyText = React.useContext(VocabularyTextContext);
  const token = AppTypography[variant];
  const resolvedScript = script ?? token.script;
  const scale = React.useContext(AppTypographyScaleContext);
  const metrics = getResponsiveTypographyMetrics(token, variant, scale, resolvedScript !== 'latin');
  const safeStyle = sanitizeTextStyle(style);
  const localizedRest = {
    ...rest,
    placeholder:
      typeof rest.placeholder === "string" && vocabularyText
        ? vocabularyText(rest.placeholder)
        : rest.placeholder,
    accessibilityLabel:
      typeof rest.accessibilityLabel === "string" && vocabularyText
        ? vocabularyText(rest.accessibilityLabel)
        : rest.accessibilityLabel,
    accessibilityHint:
      typeof rest.accessibilityHint === "string" && vocabularyText
        ? vocabularyText(rest.accessibilityHint)
        : rest.accessibilityHint,
  };

  return (
    <TextInput
      ref={ref}
      accessibilityLanguage={resolvedScript === 'japanese' ? 'ja-JP' : undefined}
      {...localizedRest}
      style={[
        resolveFontStyle(
          resolvedScript,
          token.fontRole,
          resolvedScript === 'japanese' ? japaneseFontsAvailable : customFontsAvailable,
        ),
        {
          color: AppTextTones.default,
          fontSize: metrics.fontSize,
          lineHeight: resolvedScript === 'japanese'
            ? getJapaneseLineHeight(metrics.fontSize, metrics.lineHeight)
            : metrics.lineHeight,
          letterSpacing: resolvedScript === 'japanese' ? 0 : token.letterSpacing,
          includeFontPadding: false,
        },
        safeStyle,
      ]}
    />
  );
});

export type AppMixedTextSegment = Readonly<{
  key?: React.Key;
  text: string | number;
  script: AppTextScript;
  tone?: AppTextTone;
  style?: StyleProp<TextStyle>;
  accessibilityLanguage?: TextProps['accessibilityLanguage'];
}>;

export type AppMixedTextProps = Omit<AppTextProps, 'children'> & {
  segments: readonly AppMixedTextSegment[];
};

/**
 * Renders one accessible text node and explicit script runs. Nested runs only
 * select a font (plus an optional tone/style), so the parent's metrics and line
 * contract remain authoritative for the complete sentence.
 */
export const AppMixedText = React.forwardRef<
  React.ComponentRef<typeof Text>,
  AppMixedTextProps
>(function AppMixedText(
  { segments, variant = 'body', ...rest },
  ref,
) {
  const customFontsAvailable = React.useContext(AppFontsAvailableContext);
  const japaneseFontsAvailable = React.useContext(AppJapaneseFontsAvailableContext);
  const vocabularyText = React.useContext(VocabularyTextContext);
  const token = AppTypography[variant];

  return (
    <AppText ref={ref} variant={variant} {...rest}>
      {segments.map((segment, index) => {
        const toneStyle: TextStyle | undefined = segment.tone
          ? { color: AppTextTones[segment.tone] }
          : undefined;
        const safeSegmentStyle = sanitizeTextStyle(segment.style);
        const localizedText =
          typeof segment.text === "string" && vocabularyText
            ? vocabularyText(segment.text)
            : segment.text;
        const renderedSegmentText = renderScriptAwareChildren(
          localizedText,
          segment.script,
          token.fontRole,
          customFontsAvailable,
          japaneseFontsAvailable,
        );
        const containsJapanese =
          typeof localizedText === "string" &&
          JAPANESE_CHARACTER_PATTERN.test(localizedText);

        return (
          <Text
            key={segment.key ?? index}
            accessibilityLanguage={segment.accessibilityLanguage ?? (
              segment.script === "japanese" || containsJapanese ? "ja-JP" : undefined
            )}
            style={[
              resolveFontStyle(
                segment.script,
                token.fontRole,
                segment.script === 'japanese' ? japaneseFontsAvailable : customFontsAvailable,
              ),
              toneStyle,
              safeSegmentStyle,
            ]}
          >
            {renderedSegmentText}
          </Text>
        );
      })}
    </AppText>
  );
});
