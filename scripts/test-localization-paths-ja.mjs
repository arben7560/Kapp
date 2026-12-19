import "./i18n-node-loader.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const { resolveGrammarText } = await import("../lib/i18n/grammarText.ts");
const { getContentLocalizationScope } = await import("../lib/i18n/contentLocalizationScope.ts");
const { immersionScenes } = await import("../data/immersionScenes.ts");

const read = (file) => readFileSync(new URL("../app/" + file, import.meta.url), "utf8");

test("l'avis d'une ancienne session A1 se traduit avec l'apostrophe de l'écran et celle du catalogue historique", () => {
  const screen = read("(tabs)/grammar/[stageId].tsx");
  const source = screen.match(/Cette session date de l[’']ancienne révision A1\.[^<]+/u)?.[0]
    .trim().replace(/\s+/gu, " ");
  assert.ok(source);
  const scope = getContentLocalizationScope("/grammar/a1-validation");
  assert.equal(scope.namespace, "grammar");
  for (const apostrophe of ["’", "'"]) {
    const original = source.replace(/l[’']ancienne/u, "l" + apostrophe + "ancienne");
    assert.equal(resolveGrammarText(scope.module, original, "fr"), original);
    assert.equal(resolveGrammarText(scope.module, original, "ja"),
      "以前のA1復習結果です。もう一度受けると25問と分野別の結果を確認できます。");
  }
});

// Execute just the real route guard, without loading the mobile application.
// Model the two possible JSX outputs as the child marker or redirect target.
function routeGuard(dev, qa) {
  const layout = read("_layout.tsx");
  assert.match(layout, /<ReleaseRouteGuard>[\s\S]*?<Stack\b[\s\S]*?<\/ReleaseRouteGuard>/u);
  const source = layout.match(/const enableHiddenRoutesQa\b[\s\S]*?function ReleaseRouteGuard\b[\s\S]*?\n\}/u)?.[0];
  assert.ok(source);
  const { outputText } = ts.transpileModule(source, {
    fileName: "guard.tsx",
    compilerOptions: { jsx: ts.JsxEmit.React, target: ts.ScriptTarget.ES2022 },
  });
  let pathname;
  const guard = runInNewContext(outputText + "\nReleaseRouteGuard", {
    __DEV__: dev,
    process: { env: { EXPO_PUBLIC_ENABLE_HIDDEN_ROUTES_QA: qa } },
    usePathname: () => pathname,
    Redirect: "redirect",
    React: {
      Fragment: "fragment",
      createElement: (type, props, child) => type === "redirect" ? props.href : child,
    },
  });
  return (path) => {
    pathname = path;
    return guard({ children: "visible" });
  };
}

test("les contenus historiques restent masqués en production, y compris si le drapeau QA est défini", () => {
  const hidden = [
    "/profile", "/review", "/assimilation",
    "/listen/CafeListen", "/listen/MetroListen", "/listen/RestaurantListen", "/listen/index-quiz",
    "/immersion", "/immersion/convenience-night",
    ...immersionScenes.map(({ id }) => "/immersion/" + id),
  ];
  for (const [dev, qa] of [[false, undefined], [false, "1"], [true, undefined], [true, "1"]]) {
    const check = routeGuard(dev, qa);
    for (const path of hidden) {
      assert.equal(check(path), dev && qa === "1" ? "visible" : "/", path);
    }
    for (const path of ["/listen", "/grammar/a1-validation", "/lesson/cafeIA", "/lesson/metroIA", "/lesson/restaurantIA"]) {
      assert.equal(check(path), "visible", path);
    }
  }
});
