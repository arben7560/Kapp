import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

function load(path, dependencies = {}) {
  const { outputText, diagnostics } = ts.transpileModule(read(path), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 },
    reportDiagnostics: true,
    fileName: path,
  });
  assert.equal(diagnostics?.filter(d => d.category === ts.DiagnosticCategory.Error).length, 0, path);
  const exports = {};
  new Function("exports", "require", outputText)(exports, name => {
    assert.ok(name in dependencies, name);
    return dependencies[name];
  });
  return exports;
}

const constants = load("constants/navigation.ts");

test("standard navigation is a single 220 ms fade, with onboarding unchanged", () => {
  assert.equal(constants.APP_STACK_OPTIONS.animation, "fade");
  assert.equal(constants.APP_STACK_OPTIONS.animationDuration, 220);
  assert.equal(constants.APP_STACK_OPTIONS.animationTypeForReplace, "pop");
  assert.equal(constants.ONBOARDING_FADE_MS, 420);
  const root = read("app/_layout.tsx");
  assert.match(root, /\.\.\.APP_STACK_OPTIONS/u);
  assert.equal((root.match(/animationDuration: ONBOARDING_FADE_MS/gu) ?? []).length, 2);
  assert.doesNotMatch(root, /animation: "none"/u);
  assert.match(read("app/(tabs)/_layout.tsx"), /screenOptions=\{APP_STACK_OPTIONS\}/u);
});

test("back uses history; a missing history replaces only the current route", () => {
  for (const canGoBack of [true, false]) {
    const calls = [];
    const router = {
      canGoBack: () => canGoBack,
      back: () => calls.push(["back"]),
      replace: href => calls.push(["replace", href]),
      dismissTo: href => calls.push(["dismissTo", href]),
    };
    const navigation = load("lib/backNavigation.ts", { "expo-router": { router } });
    navigation.backOrReplace("/(tabs)/voc");
    assert.deepEqual(calls, canGoBack ? [["back"]] : [["replace", "/(tabs)/voc"]]);
    navigation.returnTo("/(tabs)/grammar");
    assert.deepEqual(calls.at(-1), ["dismissTo", "/(tabs)/grammar"]);
  }
});

test("each module has a persistent animated stack and a separate translation scope for every screen", () => {
  const jsx = (type, props) => ({ type, props });
  const provider = () => null;
  const stack = () => null;
  for (const [module, lesson, params, expected] of [
    ["grammar", "[stageId]", { stageId: "present-actions" }, "/grammar/present-actions"],
    ["grammar", "[stageId]", { stageId: ["sentence-structure"] }, "/grammar/sentence-structure"],
    ["voc", "gastronomie", undefined, "/voc/gastronomie"],
    ["comptage", "base", undefined, "/comptage/base"],
    ["classificateur", "animals", undefined, "/classificateur/animals"],
  ]) {
    const path = `app/(tabs)/${module}/_layout.tsx`;
    const layout = load(path, {
      "react/jsx-runtime": { jsx, jsxs: jsx },
      "expo-router": { Stack: stack },
      "../../../constants/navigation": constants,
      "../../../lib/i18n/ContentLocalizationProvider": { ContentLocalizationProvider: provider },
    });
    const tree = layout.default();
    assert.equal(tree.type, stack);
    assert.equal(tree.props.screenOptions, constants.APP_STACK_OPTIONS);
    assert.equal(layout.unstable_settings.initialRouteName, "index");
    const hub = tree.props.screenLayout({ route: { name: "index" }, children: "hub" });
    const sub = tree.props.screenLayout({ route: { name: lesson, params }, children: "lesson" });
    assert.equal(hub.type, provider);
    assert.equal(hub.props.pathname, "/" + module);
    assert.equal(sub.props.pathname, expected);
    assert.equal(hub.props.children, "hub");
    assert.equal(sub.props.children, "lesson");
  }
});

test("Grammar returns to its hub and expression cleanup remains before navigation", () => {
  assert.match(read("app/(tabs)/grammar/[stageId].tsx"), /onPress=\{\(\) => returnTo\("\/\(tabs\)\/grammar"\)\}/u);
  for (const scene of ["cafe", "metro", "restaurant"]) {
    assert.match(read(`app/lesson/${scene}.tsx`), /stopAudio\(\);\s*returnTo\("\/\(tabs\)\/speak"\)/u);
  }
  for (const scene of ["cafeIA", "metroIA", "restaurantIA", "aeroportIA"]) {
    const source = read(`app/lesson/${scene}.tsx`);
    const exit = source.slice(source.indexOf("const handleExit ="), source.indexOf("const handleOpenVocabulary ="));
    assert.match(exit, /cancelSpeechRecognition\(\)/u);
    assert.match(exit, /backOrReplace\("\/\(tabs\)\/speak"\)/u);
    assert.ok(exit.indexOf("cancelSpeechRecognition()") < exit.indexOf("backOrReplace("));
  }
  const button = read("components/ui/app-back-button.tsx");
  assert.ok(button.indexOf("if (onPress)") < button.indexOf("SPEAK_EXPRESSION_ROUTES.has(pathname)"));
});
