import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const root = resolve(import.meta.dirname, "..");
const cache = new Map();
const portable = (file) => relative(root, file).replaceAll("\\", "/");

export function getAudioAuditData(sourceFile) {
  const file = resolve(root, sourceFile);
  return evaluate(readFileSync(file, "utf8"), file);
}

export function getStaticAudioConstant(sourceFile, name) {
  const file = resolve(root, sourceFile);
  const ast = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  const statement = ast.statements.find((node) => ts.isVariableStatement(node) &&
    node.declarationList.declarations.some((declaration) => declaration.name.getText(ast) === name));
  if (!statement) throw new Error(`Missing audio constant: ${sourceFile}/${name}`);
  return evaluate(`${statement.getText(ast)}\nexports.value = ${name};`, file).value;
}

function evaluate(source, file) {
  const module = { exports: {} };
  runInNewContext(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, {
    module, exports: module.exports,
    require(request) {
      const target = request.startsWith("@/") ? resolve(root, request.slice(2)) : resolve(dirname(file), request);
      if (!request.startsWith(".") && !request.startsWith("@/")) throw new Error(`Unexpected runtime dependency: ${request}`);
      if (/\.(mp3|mp4|png|jpg|webp)$/iu.test(target)) return portable(target);
      const resolved = [target, `${target}.ts`, `${target}.tsx`, join(target, "index.ts")].find((path) => existsSync(path) && extname(path));
      if (!resolved) throw new Error(`Unresolved data dependency: ${request}`);
      if (!cache.has(resolved)) cache.set(resolved, evaluate(readFileSync(resolved, "utf8"), resolved));
      return cache.get(resolved);
    },
  }, { timeout: 5000 });
  return module.exports;
}

// Evaluate the actual scene constants, without importing React or rendering a screen.
export function getAudioSceneAssociations(sourceFile) {
  const file = resolve(root, sourceFile);
  const source = readFileSync(file, "utf8");
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const sceneStatement = ast.statements.find((statement) => ts.isVariableStatement(statement) &&
    statement.declarationList.declarations.some((declaration) => declaration.name.getText(ast) === "SCENES"));
  if (!sceneStatement) return [];
  let audioMapName;
  for (const statement of ast.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (/_EXPRESSION_AUDIO$/u.test(declaration.name.getText(ast))) audioMapName = declaration.name.getText(ast);
    }
  }
  const declarations = ast.statements.filter((statement) => statement.pos <= sceneStatement.pos &&
    (!ts.isImportDeclaration(statement) || statement.moduleSpecifier.text.includes("/data/")))
    .map((statement) => statement.getText(ast)).join("\n");
  const { scenes, audioMap } = evaluate(`${declarations}\nexports.scenes = SCENES; exports.audioMap = ${audioMapName ?? "undefined"};`, file);
  return scenes.flatMap((scene) => ["dialogue", "expressions"].flatMap((kind) =>
    (scene[kind] ?? []).flatMap((item, index) => {
      // Memo screens render only their expression toolbox; their dialogues are display context.
      if (audioMap && kind === "dialogue") return [];
      return [{ source: sourceFile, scene: scene.id, kind, index, text: item.kr ?? item.word,
        asset: audioMap ? audioMap[scene.id]?.[index] : item.audio }];
    }),
  ));
}
