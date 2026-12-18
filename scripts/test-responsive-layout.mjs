import assert from "node:assert/strict";
import test from "node:test";
import ts from "typescript";
import { readFileSync } from "node:fs";
import { getCardImageFrame } from "../components/ui/responsive-card-image-layout.ts";
import { getImmersiveLandscapeLayout, getImmersivePhoneLandscapeLayout, IMMERSIVE_PORTRAIT_MEDIA_ASPECT_RATIO } from "../constants/immersive-layout.ts";
import { getViewportClass, getSafeContentWidth, getWebImmersiveSceneWidth, getWebImmersiveSceneFade, getHubGrid, getGridColumns, getGridItemWidth, getPedagogicalFrame, getTabletDialogFrame } from "../constants/responsive-layout.ts";

const source = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("portrait scene fills phones and grows continuously with browser width", () => {
  for (const height of [360, 768, 900, 1024, 1440, 2160]) {
    let previous = 0;
    for (let width = 320; width <= 3440; width++) {
      const sceneWidth = getWebImmersiveSceneWidth(width, height);
      const fade = getWebImmersiveSceneFade(width, sceneWidth);
      if (width > 320) {
        assert.ok(sceneWidth >= previous && sceneWidth - previous <= 1 + 1e-9);
      }
      assert.ok(sceneWidth <= Math.min(width, 1040));
      assert.ok(fade >= 0 && fade * 2 <= sceneWidth);
      if (width <= 680) {
        assert.equal(sceneWidth, width);
        assert.equal(fade, 0);
      }
      previous = sceneWidth;
    }
  }
  assert.ok(getWebImmersiveSceneWidth(768, 1024) > 720);
  assert.ok(getWebImmersiveSceneWidth(1440, 900) > getWebImmersiveSceneWidth(1024, 900));
  assert.ok(getWebImmersiveSceneWidth(1440, 900) >= getPedagogicalFrame(true, true, 32).maxWidth);
  assert.equal(getWebImmersiveSceneWidth(3440, 1440), 1040);
  assert.ok(getWebImmersiveSceneFade(1440, 1040) > 0);
});

test("Speak folding cards stay centered across mobile and tablet sizes", () => {
  const source = readFileSync(new URL("../app/(tabs)/speak.tsx", import.meta.url), "utf8");
  const ast = ts.createSourceFile("speak.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  assert.deepEqual(ast.parseDiagnostics, []);
  const helpers = ["getSpeakLayout", "getSceneCarouselMetrics", "circularDistance"].map(name => {
    const node = ast.statements.find(node => ts.isFunctionDeclaration(node) && node.name?.text === name);
    assert.ok(node, name);
    return node.getText(ast);
  }).join("\n");
  const { getSpeakLayout, getSceneCarouselMetrics, circularDistance } = new Function(
    ts.transpileModule(helpers, { compilerOptions: { target: ts.ScriptTarget.ES2020 } }).outputText +
      "\nreturn { getSpeakLayout, getSceneCarouselMetrics, circularDistance };"
  )();
  for (const [width, height] of [[280, 540], [320, 640], [360, 780], [384, 820], [430, 900], [600, 960], [768, 1024], [920, 1200], [480, 260], [560, 300], [720, 320], [780, 350], [820, 380], [1024, 600], [1280, 800], [1440, 900]]) {
    for (const fontScale of [1, 1.3, 2]) {
      const landscape = width > height;
      const layout = getSpeakLayout(width, height, landscape, fontScale);
      const m = getSceneCarouselMetrics(layout.stageWidth, fontScale, height, landscape);
      assert.ok(layout.stageWidth <= Math.min(920, width));
      if (layout.split) assert.ok(layout.introWidth + layout.stageWidth <= Math.min(920, width) + 1e-9);
      assert.ok(m.cardWidth <= layout.stageWidth * 0.60 && m.cardWidth <= 440);
      assert.ok(m.sideWidth < m.cardWidth && m.sideHeight < m.cardHeight);
      assert.ok(m.stageHeight >= m.cardHeight + (landscape ? 32 : 48));
      if (landscape) {
        assert.ok(m.cardHeight >= 230);
        assert.ok(m.cardHeight <= Math.max(230 + Math.max(0, fontScale - 1) * 145, height - 103));
        if (fontScale === 1 && height >= 340) assert.ok(m.stageHeight + 71 <= height + 1e-9);
      } else {
        assert.ok(m.cardHeight >= 310);
      }
      const left = (layout.stageWidth - m.cardWidth) / 2;
      assert.ok(Math.abs(left + m.cardWidth / 2 - layout.stageWidth / 2) < 1e-9);
    }
  }
  for (let position = -12; position < 12; position += 0.125) {
    for (let index = 0; index < 4; index++) {
      const d = circularDistance(index, position);
      assert.ok(d >= -2 && d < 2);
      assert.equal(d, circularDistance(index, position + 4));
    }
  }
  assert.equal(circularDistance(3, 0), -1);
  assert.equal(circularDistance(1, 0), 1);
  assert.match(source, /SPATIAL_GLOW_SOURCE/u);
  assert.match(source, /const rimWidth = 0\.5/u);
  assert.match(source, /strokeWidth=\{rimWidth\}/u);
  assert.match(source, /<SpatialInnerEdge\b/u);
  assert.match(source, /<SpatialPeripheralMask\b/u);
  assert.match(source, /blurRadius=\{2\.5\}/u);
  assert.match(source, /rotateY:/u);
  assert.match(source, /gesture\.dx/u);
  assert.match(source, /withDecay\(/u);
  assert.match(source, /scrollEnabled=\{!carouselTouchActive\}/u);
});


test("immersive routes share Web framing and retain the native ImageBackground", () => {
  const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
  for (const path of [
    "app/(tabs)/speak.tsx",
    "app/(tabs)/index.tsx",
    "app/(tabs)/grammar/index.tsx",
    "app/(tabs)/grammar/[stageId].tsx",
    "app/(tabs)/hangul/index.tsx",
    "app/(tabs)/hangul/assessment.tsx",
    "app/(tabs)/hangul/bridge.tsx",
    "app/(tabs)/comptage/index.tsx",
    "app/(tabs)/classificateur/index.tsx",
    "app/(tabs)/listen.tsx",
    "app/streak.tsx",
    "components/hangul/HangulLessonScreen.tsx",
    "components/comptage/CountingImmersionScreen.tsx",
    "components/classificateur/ClassifierImmersionScreen.tsx",
    ...["cafe", "metro", "restaurant", "airport", "cafeIA", "metroIA", "restaurantIA", "aeroportIA", "cafeMissions", "metroMissions", "restaurantMissions", "aeroportMissions"]
      .map(name => `app/lesson/${name}.tsx`),
    ...["index", "basics", "emotion", "famille", "gastronomie", "health", "kdrama", "lieux", "meteo", "nuit", "objets", "romance", "sante", "transport", "voyage", "work"]
      .map(name => `app/(tabs)/voc/${name}.tsx`),
  ]) {
    if (["components/hangul/HangulLessonScreen.tsx", "app/(tabs)/hangul/assessment.tsx", "app/(tabs)/hangul/bridge.tsx"].includes(path)) {
      assert.match(source(path), /<HangulLessonBackground\b/u, path);
    } else {
      assert.match(source(path), /<ResponsiveImmersiveBackground\b/u, path);
    }
  }
  assert.match(source("components/ui/responsive-immersive-background.tsx"), /return <ImageBackground \{\.\.\.props\}>\{children\}<\/ImageBackground>/u);
  const web = source("components/ui/responsive-immersive-background.web.tsx");
  assert.match(web, /getWebImmersiveSceneWidth\(width, height\)/u);
  assert.match(web, /onLayout=\{handleLayout\}/u);
  assert.match(web, /maskImage: edgeMask/u);
  assert.match(web, /WebkitMaskImage: edgeMask/u);
  assert.match(source("app/index.tsx"), /<ResponsiveImmersiveImage\s+source=\{HERO_IMAGE\}/u);
  assert.match(source("app/onboarding.tsx"), /<ResponsiveImmersiveImage\s+source=\{require\("\.\.\/assets\/images\/hero\.jpg"\)\}/u);
  assert.match(source("components/ui/responsive-immersive-image.tsx"), /export \{ Image as ResponsiveImmersiveImage \} from "expo-image"/u);
  assert.match(source("components/ui/responsive-immersive-image.web.tsx"), /<ResponsiveImmersiveBackground\b/u);
  assert.match(source("app/onboarding.tsx"), /<Image\s+source=\{scene.image\}/u);
  assert.doesNotMatch(web, /if\s*\(width\s*<\s*600\)/u);
});

test("native tablets remain tablets in both orientations", () => {
  for (const [width, height] of [[600, 960], [768, 1024], [834, 1194], [800, 1280], [1024, 1366]]) {
    assert.equal(getViewportClass(width, height, false), "tabletPortrait");
    assert.equal(getViewportClass(height, width, false), "tabletLandscape");
  }
});

test("rotated phones are not tablets and web desktop is preserved", () => {
  for (const [width, height] of [[360, 640], [390, 844], [430, 932], [480, 1024]]) {
    assert.ok(!getViewportClass(width, height, false).startsWith("tablet"));
    assert.ok(!getViewportClass(height, width, false).startsWith("tablet"));
  }
  assert.equal(getViewportClass(1280, 800, true), "desktop");
});

test("numeric content width accounts for safe areas exactly once", () => {
  assert.equal(getSafeContentWidth(834, 920, 28, 20, 10), 748);
  assert.equal(getSafeContentWidth(1280, 1120, 32, 50, 50), 1116);
  assert.equal(getSafeContentWidth(1280, 920, 32, 50, 50), 920);
  assert.equal(getSafeContentWidth(40, 920, 32, 10, 10), 0);
});

test("wide hub grids respect 330 dp minimum and fit the safe frame", () => {
  for (const width of [550, 600, 674, 900, 1017, 1018, 1120]) {
    const { columns, itemWidth } = getHubGrid(width, 14, true, true);
    assert.equal(columns, width >= 1018 ? 3 : width >= 674 ? 2 : 1);
    if (columns > 1) {
      assert.ok(itemWidth >= 330);
      assert.ok(Math.abs(itemWidth * columns + 14 * (columns - 1) - width) < 1e-8);
    }
  }
  assert.equal(getHubGrid(900, 16, false, true).columns, 2);
  assert.equal(getHubGrid(640, 14, true, false).columns, 2);
  assert.equal(getHubGrid(900, 14, true, false).columns, 3);
});

test("safe-area changes can reduce columns before overflow", () => {
  const width = getSafeContentWidth(1100, 1120, 32, 30, 30);
  assert.equal(getHubGrid(width, 14, true, true).columns, 2);
  assert.equal(getGridColumns(width, 330, 3, 14), 2);
  assert.equal(getGridItemWidth(width, 2, 14), 481);
});

test("pedagogical lesson frames leave phone styles unchanged", () => {
  for (const [width, height] of [[360, 640], [390, 844], [430, 932], [480, 1024]]) {
    for (const [w, h] of [[width, height], [height, width]]) {
      const viewport = getViewportClass(w, h, false);
      const wide = viewport.startsWith("tablet") || viewport === "desktop";
      assert.equal(getPedagogicalFrame(wide, w > h, 24), undefined);
    }
  }
});

test("lesson frame caps inner content and respects its safe parent", () => {
  for (const [width, height, padding] of [[600, 960, 24], [768, 1024, 28], [834, 1194, 28], [800, 1280, 28], [1024, 1366, 32], [1280, 800, 32], [1366, 1024, 32]]) {
    const viewport = getViewportClass(width, height, false);
    const frame = getPedagogicalFrame(viewport.startsWith("tablet"), width > height, padding);
    assert.equal(frame.width, "100%");
    assert.equal(frame.alignSelf, "center");
    assert.equal(frame.paddingHorizontal, padding);
    const cap = width > height ? 880 : 800;
    assert.equal(frame.maxWidth - 2 * padding, cap);
    for (const safeInsets of [0, 20, 100]) {
      const parentWidth = width - safeInsets;
      const actualWidth = Math.min(parentWidth, frame.maxWidth);
      assert.ok(actualWidth <= parentWidth);
      assert.equal(actualWidth - 2 * padding, Math.min(parentWidth - 2 * padding, cap));
    }
  }
});

test("public pedagogical screens share the same frame without replacing the scroll container", () => {
  const routes = [
    ...["basics", "gastronomie", "kdrama", "nuit", "romance", "sante", "transport", "work"].map(name => "app/(tabs)/voc/" + name + ".tsx"),
    "components/comptage/CountingImmersionScreen.tsx",
    ...["cafe", "metro", "restaurant", "airport"].map(name => "app/lesson/" + name + ".tsx"),
    "app/(tabs)/listen.tsx",
  ];
  for (const path of routes) {
    const source = readFileSync(new URL("../" + path, import.meta.url), "utf8");
    if (path === "app/(tabs)/listen.tsx") {
      assert.match(source, /const tabletFrame = usePedagogicalLayout\(\);/u, path);
      assert.match(source, /const pedagogicalFrame = tabletFrame \?\? \{ paddingHorizontal: responsive.horizontalPadding \};/u, path);
    } else {
      assert.match(source, /const pedagogicalFrame = usePedagogicalLayout\(\);/u, path);
    }
    assert.match(source, /contentContainerStyle=\{\[styles\.(scroll|content), pedagogicalFrame\]\}/u, path);
    assert.match(source, /<SafeAreaView/u, path);
    assert.match(source, /<(?:(?:Animated\.)?ScrollView)\b/u, path);
  }
  const listen = readFileSync(new URL("../app/(tabs)/listen.tsx", import.meta.url), "utf8");
  assert.match(listen, /styles\.header, landscapeHeaderStyle, pedagogicalFrame/u);
});

test("tablet immersion landscape fits the safe viewport and reserves transcript space", () => {
  for (const [windowWidth, windowHeight] of [[800, 600], [960, 600], [1024, 768], [1194, 834], [1280, 800], [1366, 1024], [1600, 1000]]) {
    for (const [horizontalSafeArea, topSafeArea, bottomSafeArea] of [[0, 0, 0], [24, 24, 24]]) {
      const layout = getImmersiveLandscapeLayout({ windowWidth, windowHeight, horizontalSafeArea, topSafeArea, bottomSafeArea, isWideViewport: true });
      assert.equal(layout.mode, "tablet");
      assert.equal(layout.primaryColumnWidth + layout.interactionColumnWidth + layout.columnGap + 2 * layout.horizontalPadding, windowWidth - horizontalSafeArea);
      assert.ok(layout.availableWidth <= 1200);
      assert.ok(layout.primaryColumnWidth >= 300 && layout.interactionColumnWidth >= 360);
      assert.ok(layout.mediaWidth <= layout.primaryColumnWidth && layout.mediaHeight >= 160 && layout.mediaHeight <= 480);
      assert.ok(Math.abs(layout.mediaWidth / layout.mediaHeight - IMMERSIVE_PORTRAIT_MEDIA_ASPECT_RATIO) < 1e-9);
      assert.ok(layout.transcriptMaxHeight >= 144);
      const bodyHeight = windowHeight - topSafeArea - bottomSafeArea - (44 + Math.max(6, topSafeArea * 0.15));
      assert.ok(layout.mediaHeight + layout.transcriptMaxHeight + 148 <= bodyHeight);
    }
  }
});

test("phone immersion landscape calculations are unchanged", () => {
  for (const [windowWidth, windowHeight] of [[640, 360], [844, 390], [932, 430], [1024, 480]]) {
    const args = { windowWidth, windowHeight, horizontalSafeArea: 40, topSafeArea: 20 };
    const { mode, ...layout } = getImmersiveLandscapeLayout({ ...args, isWideViewport: false });
    assert.equal(mode, "phone");
    assert.deepEqual(layout, getImmersivePhoneLandscapeLayout(args));
  }
});

test("portrait and insufficient tablet split space retain the stacked immersion layout", () => {
  for (const [windowWidth, windowHeight, horizontalSafeArea, isWideViewport] of [[800, 1280, 0, true], [390, 844, 0, false], [700, 600, 0, true], [800, 600, 150, true]]) {
    assert.equal(getImmersiveLandscapeLayout({ windowWidth, windowHeight, horizontalSafeArea, isWideViewport }), null);
  }
});

test("all four immersive simulations share the landscape layout without replacing the video or response scroll view", () => {
  for (const name of ["cafeIA", "metroIA", "restaurantIA", "aeroportIA"]) {
    const screen = readFileSync(new URL("../app/lesson/" + name + ".tsx", import.meta.url), "utf8");
    assert.match(screen, /const landscapeLayout = getImmersiveLandscapeLayout\(\{/u, name);
    assert.match(screen, /horizontalSafeArea: insets\.left \+ insets\.right/u, name);
    assert.match(screen, /bottomSafeArea: insets\.bottom/u, name);
    assert.match(screen, /const isSplitLandscape = landscapeLayout !== null/u, name);
    assert.match(screen, /enabled=\{isSplitLandscape\}/u, name);
    assert.match(screen, /maxHeight=\{landscapeLayout\?\.transcriptMaxHeight\}/u, name);
    assert.match(screen, /<VideoView\b/u, name);
    assert.match(screen, /<ScrollView\s+ref=\{scrollRef\}/u, name);
    assert.match(screen, /IMMERSIVE_TABLET_LANDSCAPE_STYLES\.transcriptCard/u, name);
  }
});

test("landscape tablet modal frame respects safe areas and explicit content caps", () => {
  for (const [width, height] of [[800, 600], [960, 600], [1024, 768], [1194, 834], [1280, 800], [1366, 1024]]) {
    for (const [left, right, top, bottom] of [[0, 0, 0, 0], [50, 16, 24, 24], [80, 60, 50, 40]]) {
      const frame = getTabletDialogFrame(width, height, true, left, right, top, bottom);
      assert.ok(frame.width + frame.leftInset + frame.rightInset <= width);
      assert.ok(frame.maxHeight + frame.topInset + frame.bottomInset <= height);
      assert.ok(frame.width <= 720 && frame.maxHeight <= 760);
      assert.ok(frame.leftInset >= left + 8 && frame.rightInset >= right + 8);
      assert.ok(frame.topInset >= top + 8 && frame.bottomInset >= bottom + 8);
      const explicit = getTabletDialogFrame(width, height, true, left, right, top, bottom, 460, 300);
      assert.equal(explicit.width, 460);
      assert.equal(explicit.maxHeight, 300);
    }
  }
});

test("tablet modal adaptation leaves phone and portrait frames unchanged", () => {
  for (const [width, height, wide] of [[390, 844, false], [844, 390, false], [800, 1280, true], [600, 960, true]]) {
    assert.equal(getTabletDialogFrame(width, height, wide, 0, 0, 0, 0), undefined);
  }
});

test("modal integration preserves mission actions and scrollable details", () => {
  const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
  const speak = source("app/(tabs)/speak.tsx");
  assert.doesNotMatch(speak, /ThemeModeSheet|<Modal\b/u);
  assert.match(speak, /router\.push\(\{ pathname: config\.guidedRoute, params: config\.guidedParams \}\)/u);
  for (const name of ["cafeMissions", "metroMissions", "restaurantMissions", "aeroportMissions"]) {
    assert.ok(speak.includes('guidedRoute: "/lesson/' + name + '"'), name);
    assert.match(source("app/lesson/" + name + ".tsx"), /onSectionChange=\{setSection\}/u);
  }
  const mission = source("components/immersion/MissionLaunchModal.tsx");
  assert.match(mission, /const useFixedActions = isPhoneLandscape \|\| isTabletLandscape/u);
  assert.match(mission, /onPress=\{handleStart\}/u);
  assert.match(mission, /onPress=\{onCancel\}/u);
  assert.match(mission, /\{details\}\s*<\/ScrollView>\s*\{actions\}/u);
  for (const path of [
    "components/cafe/CafeConversationSummaryModal.tsx",
    "components/metro/MetroConversationSummaryModal.tsx",
    "components/aeroport/AeroportConversationSummaryModal.tsx",
    "components/listen/ListenTrainingCompletionModal.tsx",
  ]) {
    const screen = source(path);
    assert.match(screen, /isTabletLandscape && styles\.tabletSheet/u, path);
    assert.match(screen, /<ScrollView/u, path);
    assert.match(screen, /accessibilityViewIsModal/u, path);
  }
});

test("card images fit their own container and blend only on wide cards", () => {
  for (const height of [154, 174, 180, 214, 372, 520]) {
    let previous = 0;
    for (let width = 100; width <= 1200; width++) {
      const { centralWidth, fade } = getCardImageFrame(width, height);
      assert.ok(centralWidth <= width && centralWidth >= previous);
      assert.ok(centralWidth - previous <= 1 || width === 100);
      assert.ok(fade >= 0 && fade * 2 <= centralWidth);
      assert.equal(fade === 0, centralWidth === width);
      if (width <= 400) assert.equal(centralWidth, width);
      previous = centralWidth;
    }
  }
  assert.deepEqual(getCardImageFrame(0, 0), { centralWidth: 0, fade: 0 });
  assert.deepEqual(getCardImageFrame(590, 520), { centralWidth: 590, fade: 0 });
  assert.ok(getCardImageFrame(900, 214).centralWidth < 900);
});

test("only the requested hub card images use the dedicated Web framing", () => {
  const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
  for (const path of ["app/(tabs)/voc/index.tsx", "app/(tabs)/comptage/index.tsx", "app/(tabs)/speak.tsx"]) {
    const screen = source(path);
    assert.equal((screen.match(/<ResponsiveCardBackground\b/gu) ?? []).length, path.endsWith("/speak.tsx") ? 0 : 2, path);
    if (path.endsWith("/speak.tsx")) assert.match(screen, /<PeripheralMaskedView\b/u, path);
    assert.match(screen, /<ResponsiveImmersiveBackground\b/u, path);
    assert.doesNotMatch(screen, /<ImageBackground\b/u, path);
  }
  assert.doesNotMatch(source("app/(tabs)/grammar/index.tsx"), /<ResponsiveCardBackground\b/u);
  assert.match(source("components/ui/responsive-card-background.tsx"), /export \{ ImageBackground as ResponsiveCardBackground \} from "react-native"/u);
  const web = source("components/ui/responsive-card-background.web.tsx");
  assert.match(web, /onLayout=\{handleLayout\}/u);
  assert.match(web, /imageFill: \{ width: "100%", height: "100%" \}/u);
  assert.match(web, /maskImage: edgeMask/u);
  assert.doesNotMatch(web, /useWindowDimensions/u);
});

test("onboarding spatial drag stays continuous across rerenders until finger release", () => {
  const source = readFileSync(new URL("../app/onboarding.tsx", import.meta.url), "utf8");
  const ast = ts.createSourceFile("onboarding.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const declaration = ast.statements.find(node => ts.isFunctionDeclaration(node) && node.name?.text === "SpatialCarousel");
  assert.ok(declaration);
  const { outputText } = ts.transpileModule(declaration.getText(ast), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  });
  const slots = [];
  let cursor = 0;
  let created = 0;
  let animationCount = 0;
  let prepareReaction;
  let reactToPosition;
  const selections = [];
  const touchStates = [];
  let starts = 0;
  const position = { value: 1 };
  const order = ["metro", "cafe", "restaurant", "airport"].map(key => ({ key }));
  const useMemo = (factory, deps) => {
    const index = cursor++;
    const previous = slots[index];
    if (!previous || deps.some((value, i) => !Object.is(value, previous.deps[i]))) {
      slots[index] = { value: factory(), deps };
    }
    return slots[index].value;
  };
  const hooks = {
    useRef: value => useMemo(() => ({ current: value }), []),
    useSharedValue: value => useMemo(() => ({ value }), []),
    useMemo,
    useCallback: (callback, deps) => useMemo(() => callback, deps),
    useEffect: () => {},
    useAnimatedReaction: (prepare, react) => { prepareReaction = prepare; reactToPosition = react; },
  };
  const bindings = {
    ...hooks,
    PanResponder: { create: config => { created++; return { panHandlers: config }; } },
    cancelAnimation: () => {},
    Easing: { out: value => value },
    withTiming: target => { animationCount++; return target; },
    withDecay: () => { animationCount++; return position.value; },
    runOnJS: callback => callback,
    SPATIAL_ORDER: order,
    wrapIndex: index => ((index % 4) + 4) % 4,
    View: "View",
    SpatialCard: "SpatialCard",
    styles: {},
  };
  const jsx = (type, props) => ({ type, props });
  const component = new Function("require", "exports", ...Object.keys(bindings),
    outputText + "\nreturn SpatialCarousel;")(
    () => ({ jsx, jsxs: jsx }), {}, ...Object.values(bindings),
  );
  const props = {
    selectedScene: "cafe", onSelect: scene => selections.push(scene), position,
    width: 320, height: 400, reduceMotion: false,
    onTouchActiveChange: active => touchStates.push(active),
    onStart: () => { starts++; },
  };
  const render = overrides => {
    cursor = 0;
    return component({ ...props, ...overrides }).props;
  };
  const initial = render();
  initial.onTouchStart();
  initial.onPanResponderGrant(null, { dy: 0 });
  initial.onPanResponderMove(null, { dy: -70 });
  assert.equal(position.value, 1 + 70 / 112);
  assert.equal(prepareReaction(), null, "selection must not change during finger contact");
  reactToPosition(prepareReaction(), 1);
  assert.deepEqual(selections, []);
  // Parent or layout rerenders must not replace the active responder or its baseline.
  const next = render({ selectedScene: "restaurant", height: 420 });
  assert.equal(created, 1);
  assert.equal(next.onPanResponderMove, initial.onPanResponderMove);
  next.onPanResponderMove(null, { dy: -300 });
  assert.equal(position.value, 1 + 300 / 112);
  assert.equal(animationCount, 0, "no snap or decay during the drag");
  next.onPanResponderMove(null, { dy: -420 });
  assert.equal(position.value, 4.75);
  next.onPanResponderRelease(null, { dy: 0, vy: 0 });
  assert.equal(position.value, 5, "release uses the last move, not reset release dy");
  assert.equal(animationCount, 1);
  assert.equal(prepareReaction(), 5);
  reactToPosition(prepareReaction(), null);
  assert.deepEqual(selections, ["cafe"]);
  assert.equal(touchStates.at(-1), false);
  const settled = render({ selectedScene: "cafe" });
  const cards = settled.children;
  assert.ok(Array.isArray(cards));
  cards[1].props.onPress();
  assert.equal(starts, 1, "centered card starts the existing immersion flow");
  cards[2].props.onPress();
  assert.equal(starts, 1, "peripheral card only selects");
  assert.equal(position.value, 6);
  assert.match(source, /scrollEnabled=\{needsScroll && !carouselTouchActive\}/u);
});

test("Hangul lesson screens use the shared responsive K-App chrome and lightweight card surfaces", () => {
  const chrome = source("components/hangul/HangulLessonChrome.tsx");
  assert.match(chrome, /<ResponsiveImmersiveBackground\b/u);
  assert.match(chrome, /contentFit="contain"/u);
  assert.match(chrome, /contentPosition="top center"/u);
  assert.match(chrome, /backOrReplace\("\/\(tabs\)\/hangul"\)/u);
  for (const path of ["components/hangul/HangulLessonScreen.tsx", "app/(tabs)/hangul/assessment.tsx", "app/(tabs)/hangul/bridge.tsx"]) {
    const screen = source(path);
    assert.match(screen, /<HangulLessonBackground\b/u, path);
    assert.match(screen, /<HangulLessonBrand\b/u, path);
    assert.match(screen, /<ScrollView\b/u, path);
    assert.doesNotMatch(screen, /<BlurView\b/u, path);
    assert.match(screen, /useHangulAudio\(/u, path);
    assert.match(screen, /useTranslation\("hangul"\)/u, path);
  }
  const lesson = source("components/hangul/HangulLessonScreen.tsx");
  assert.match(lesson, /colors=\{HV.progressGradient\}/u);
  assert.match(lesson, /discover\(item.id, item.audio\)/u);
  assert.match(lesson, /answerQuestion\(item.value\)/u);
});

test("Hangul tiles keep a finite height when large text makes the width 100%", () => {
  const hub = source("app/(tabs)/hangul/index.tsx");
  const metrics = hub.match(/const gap = responsive\.safeContentWidth[^;]+;[\s\S]*?const tileHeight =[^;]+;/u);
  assert.ok(metrics);
  const measure = new Function("responsive", "fontScale", metrics[0] + "\nreturn { tileWidth, tileHeight };");
  for (const safeContentWidth of [280, 360, 768, 1120]) {
    const responsive = {
      safeContentWidth,
      getGridItemWidth: (columns, gap) => getGridItemWidth(safeContentWidth, columns, gap),
    };
    for (const scale of [1, 1.3, 1.6, 1.61, 2.5]) {
      const { tileWidth, tileHeight } = measure(responsive, scale);
      assert.equal(tileWidth === "100%", scale > 1.6);
      assert.ok(Number.isFinite(tileHeight) && tileHeight >= 76 * scale);
    }
  }
});

test("Hangul artwork fits both viewport dimensions with an ambient extension", () => {
  const chrome = source("components/hangul/HangulLessonChrome.tsx");
  assert.match(chrome, /const artWidth = Math.min\(width, height \* ratio\);/u);
  assert.match(chrome, /const artHeight = artWidth \/ ratio;/u);
  assert.match(chrome, /const needsExtension = artWidth < width - 1 \|\| artHeight < height - 1;/u);
  assert.match(chrome, /\{needsExtension && <ResponsiveImmersiveBackground/u);
  for (const [width, height] of [[280, 540], [360, 800], [412, 915], [540, 280], [915, 412], [768, 1024], [1024, 768], [1440, 900]]) {
    for (const ratio of [9 / 16, 3 / 4, 1, 16 / 9]) {
      const artWidth = Math.min(width, height * ratio);
      const artHeight = artWidth / ratio;
      assert.ok(artWidth <= width + 1e-8 && artHeight <= height + 1e-8);
      assert.ok(Math.abs(artWidth / artHeight - ratio) < 1e-8);
      assert.ok(Math.abs(artWidth - width) < 1e-8 || Math.abs(artHeight - height) < 1e-8);
    }
  }
});

test("onboarding reflows into two columns when the safe landscape viewport permits", () => {
  const screen = source("app/onboarding.tsx");
  const ast = ts.createSourceFile("onboarding.tsx", screen, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const declaration = ast.statements.find(node => ts.isFunctionDeclaration(node) && node.name?.text === "getOnboardingLayout");
  assert.ok(declaration);
  const { outputText } = ts.transpileModule(declaration.getText(ast), { compilerOptions: { target: ts.ScriptTarget.ES2020 } });
  const layoutFor = new Function(outputText + "\nreturn getOnboardingLayout;")();
  for (const [width, height] of [[280, 540], [320, 640], [384, 820], [430, 900], [430, 250], [440, 250], [480, 260], [514, 254], [560, 320], [600, 300], [720, 340], [780, 384], [820, 390], [600, 960], [768, 1024], [1024, 1366], [1024, 768], [1280, 800], [1920, 1080]]) {
    for (const fontScale of [1, 1.25, 1.5, 2]) {
      const m = layoutFor(width, height, fontScale, 144, 100);
      assert.equal(m.split, width > height && width >= 440);
      assert.ok(m.contentWidth <= width && m.stageWidth > 0 && m.stageWidth <= m.rightWidth);
      if (m.split) {
        assert.ok(Math.abs(m.introWidth + m.gap + m.rightWidth - m.contentWidth) < 1e-8);
        assert.ok(m.introWidth >= 180 && m.introWidth <= 440);
        if (m.availableStage >= m.stageHeight) assert.ok(m.stageHeight + m.topPadding + m.bottomPadding + 8 <= height);
      } else {
        assert.equal(m.stageWidth, m.contentWidth);
        if (width < 600) assert.equal(m.contentWidth, Math.min(560, width - (width < 360 ? 48 : 64)));
      }
      const cardWidth = Math.min(m.stageWidth * 0.90, m.stageHeight * 0.88, 470);
      const cardHeight = Math.min(cardWidth * 0.72, m.stageHeight * 0.35);
      assert.ok(cardWidth > 0 && cardHeight > 0 && cardWidth <= m.stageWidth && cardHeight <= m.stageHeight);
    }
  }
  assert.match(screen, /\{split && returnAction\}/u);
  assert.match(screen, /\{!split && returnAction\}/u);
  assert.match(screen, /contentHeight > viewportHeight \+ 1/u);
  assert.match(screen, /safeViewport\?\.width \?\?/u);
  assert.match(screen, /safeViewport\?\.height \?\?/u);
  assert.match(screen, /setSafeViewport\(previous/u);
  assert.match(screen, /scrollEnabled=\{needsScroll && !carouselTouchActive\}/u);
});


test("onboarding path choices share the same adaptive card dimensions", () => {
  const screen = source("app/onboarding.tsx");
  const ast = ts.createSourceFile("onboarding.tsx", screen, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const declaration = ast.statements.find(node => ts.isFunctionDeclaration(node) && node.name?.text === "getPathChoiceLayout");
  assert.ok(declaration);
  const { outputText } = ts.transpileModule(declaration.getText(ast), { compilerOptions: { target: ts.ScriptTarget.ES2020 } });
  const layoutFor = new Function(outputText + "\nreturn getPathChoiceLayout;")();
  for (const [width, height, split] of [[232, 450, false], [296, 650, false], [366, 760, false], [680, 950, false], [732, 268, true], [1000, 620, true]]) {
    const layout = layoutFor(width, height, 1, 44, split);
    assert.equal(layout.horizontal, split);
    assert.ok(layout.cardHeight >= 116);
    assert.ok(layout.requiredHeight <= height);
    const large = layoutFor(width, height, 2, 88, split);
    assert.ok(large.cardHeight >= 158);
  }
  // A normal landscape phone must fit after its navigation/safe-area insets.
  const layoutDeclaration = ast.statements.find(node => ts.isFunctionDeclaration(node) && node.name?.text === "getOnboardingLayout");
  assert.ok(layoutDeclaration);
  const layoutSource = ts.transpileModule(layoutDeclaration.getText(ast), { compilerOptions: { target: ts.ScriptTarget.ES2020 } }).outputText;
  const immersionLayout = new Function(layoutSource + "\nreturn getOnboardingLayout;")();
  for (const [width, height] of [[748, 336], [780, 336], [800, 360], [320, 540], [360, 720], [768, 1024], [1024, 768]]) {
    const layout = immersionLayout(width, height, 1, 48, 52, 40);
    assert.ok(layout.availableStage >= layout.stageHeight, `${width}x${height}`);
    // Include the rendered header, page gap and both 12px carousel paddings.
    // Portrait also stacks the measured intro, return button and two body gaps.
    const renderedHeight = layout.topPadding + layout.bottomPadding + 48 + 8
      + layout.stageHeight + 2 * 12 + (layout.split ? 0 : 40 + 52 + 2 * 8);
    assert.ok(renderedHeight <= height, `${width}x${height}: content must fit without scrolling`);
  }
  const shortViewport = immersionLayout(748, 280, 1, 48, 52, 40);
  assert.ok(shortViewport.availableStage < shortViewport.stageHeight, "short viewports retain necessary scrolling");
  const largeText = immersionLayout(320, 540, 2, 96, 100, 100);
  assert.ok(largeText.availableStage < largeText.stageHeight, "large text retains necessary scrolling");
  assert.match(screen, /useState<OnboardingStep>\("choice"\)/u);
  assert.match(screen, /onPress: openHub/u);
  assert.match(screen, /onPress: \(\) => changeStep\("immersions"\)/u);
  assert.match(screen, /step === "choice" \? choiceContent : sceneContent/u);
  assert.match(screen, /minHeight: choiceLayout.cardHeight/u);
  assert.match(screen, /stepOpacity.value = withTiming\(0/u);
  assert.match(screen, /stepOpacity.value = withTiming\(1/u);
  assert.match(screen, /onStart=\{openImmersion\}/u);
  assert.match(screen, /router\.replace\("\/\(tabs\)" as any\)/u);
  assert.match(screen, /router\.push\(\{ pathname: ROUTES\[scene\]\.guided/u);
});
