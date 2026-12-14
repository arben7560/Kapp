import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { basename, dirname, extname, join, relative, resolve } from "node:path";
import ts from "typescript";
import { getAudioAuditData, getAudioSceneAssociations, getStaticAudioConstant } from "./audio-audit-scenes.mjs";

const root = resolve(import.meta.dirname, "..");
const require = createRequire(import.meta.url);
const expoRequire = createRequire(require.resolve("@expo/cli", { paths: [require.resolve("expo/package.json")] }));
const { getAndroidResourceIdentifier } = expoRequire("@react-native/asset-utils");
const mediaExtension = /\.(mp3|wav|m4a|aac|ogg|flac|mp4|webm|mov)$/i;
const normalize = (file) => relative(root, file).replaceAll("\\", "/");
function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(join(directory, entry.name)) : [join(directory, entry.name)],
  );
}
const sourceFiles = [...["app", "components", "hooks", "lib", "data", "constants", "services", "plugins"]
  .flatMap((directory) => files(join(root, directory)))
  .filter((file) => /\.[cm]?[jt]sx?$/.test(file)),
  ...readdirSync(root).filter((file) => /\.[cm]?[jt]sx?$/.test(file)).map((file) => join(root, file))];
const references = [];
const errors = [];
const directoryEntries = new Map();
for (const file of sourceFiles) {
  const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  function visit(node) {
    let value;
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "require" &&
        node.arguments.length === 1 && ts.isStringLiteralLike(node.arguments[0])) value = node.arguments[0].text;
    if (ts.isImportDeclaration(node) && ts.isStringLiteralLike(node.moduleSpecifier)) value = node.moduleSpecifier.text;
    if (value && mediaExtension.test(value)) {
      const target = value.startsWith("@/") ? resolve(root, value.slice(2)) : resolve(dirname(file), value);
      const entry = { source: normalize(file), line: source.getLineAndCharacterOfPosition(node.getStart()).line + 1, asset: normalize(target) };
      references.push(entry);
      try {
        if (!statSync(target).isFile() || statSync(target).size === 0) errors.push({ ...entry, error: "Empty/non-file asset" });
        let current = root;
        for (const part of relative(root, target).split(/[\\/]/)) {
          if (!directoryEntries.has(current)) directoryEntries.set(current, readdirSync(current));
          if (!directoryEntries.get(current).includes(part)) { errors.push({ ...entry, error: "Path case mismatch", part }); break; }
          current = join(current, part);
        }
      } catch { errors.push({ ...entry, error: "Missing asset" }); }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}
const assets = [...new Set(references.map(({ asset }) => asset))].sort();
const resourceGroups = new Map();
const contentGroups = new Map();
const assetHashes = new Map();
const androidResources = [];
for (const asset of assets) {
  const extension = extname(asset);
  const identifier = getAndroidResourceIdentifier({ name: basename(asset, extension), httpServerLocation: "/assets/" + dirname(asset), type: extension.slice(1) });
  resourceGroups.set(identifier, [...(resourceGroups.get(identifier) ?? []), asset]);
  if (!errors.some((entry) => entry.asset === asset)) {
    const hash = createHash("sha256").update(readFileSync(join(root, asset))).digest("hex");
    assetHashes.set(asset, hash);
    androidResources.push({ asset, resource: `res/raw/${identifier}${extension}`, sha256: hash });
    contentGroups.set(hash, [...(contentGroups.get(hash) ?? []), asset]);
  }
}
const collisions = [...resourceGroups].filter(([, paths]) => paths.length > 1).map(([identifier, paths]) => ({ identifier, paths }));
const duplicates = [...contentGroups.values()].filter((paths) => paths.length > 1);
const supplied = files(join(root, "assets")).filter((file) => mediaExtension.test(file)).map(normalize);
const unreferenced = supplied.filter((file) => !assets.includes(file));
const associations = sourceFiles.filter((file) => /app[\\/]\(tabs\)[\\/](voc|comptage)[\\/]|app[\\/]lesson[\\/]/u.test(file))
  .flatMap((file) => getAudioSceneAssociations(normalize(file)));
const associationErrors = [];
const phrasesByHash = new Map();
const phrase = (text) => text.normalize("NFC").replace(/[^\p{L}\p{N}]/gu, "");
for (const entry of associations) {
  if (!entry.asset || !assetHashes.has(entry.asset)) {
    associationErrors.push({ ...entry, error: "Missing recording for displayed phrase" });
    continue;
  }
  if (/\/(Dialogue|Expressions)\//u.test(entry.asset)) {
    const stem = basename(entry.asset, extname(entry.asset)).replace(/__[a-f0-9]{12}$/u, "").replace(/^\d+ - /u, "");
    if (phrase(stem) !== phrase(entry.text)) associationErrors.push({ ...entry, error: "Filename does not match displayed Korean" });
  }
  const hash = assetHashes.get(entry.asset);
  phrasesByHash.set(hash, [...(phrasesByHash.get(hash) ?? []), entry]);
}
for (const entries of phrasesByHash.values()) {
  if (new Set(entries.map(({ text }) => phrase(text))).size > 1) {
    associationErrors.push({ error: "Identical recording assigned to different Korean phrases", entries });
  }
}
const listenAudio = getStaticAudioConstant("app/(tabs)/listen.tsx", "LISTEN_AUDIO_BY_ID");
const { ACTIVE_LISTEN_EXERCISES } = getAudioAuditData("data/listen/activeExercises.ts");
const { CAFE_SESSION, CAFE_LISTEN_AUDIO } = getAudioAuditData("data/listen/cafe.ts");
const listenAssociations = [
  ...ACTIVE_LISTEN_EXERCISES.map((exercise) => ({ id: exercise.id, asset: listenAudio[exercise.id], expected: exercise.audioAsset })),
  ...CAFE_SESSION.map((exercise) => ({ id: exercise.id, asset: exercise.audioSource, expected: CAFE_LISTEN_AUDIO[exercise.id] })),
];
for (const entry of listenAssociations) {
  if (!entry.asset || entry.asset !== entry.expected || !assetHashes.has(entry.asset)) {
    associationErrors.push({ ...entry, error: "Listening exercise does not play its declared recording" });
  }
}
const summary = { sourceFiles: sourceFiles.length, references: references.length, referencedMedia: assets.length, pathErrors: errors.length, androidCollisionGroups: collisions.length, collidingFiles: collisions.reduce((sum, item) => sum + item.paths.length, 0), sceneAssociations: associations.length, listenAssociations: listenAssociations.length, associationErrors: associationErrors.length, identicalContentGroups: duplicates.length, unreferencedMedia: unreferenced.length };
const report = { summary, errors, associationErrors, collisions, duplicates, unreferenced, associations, listenAssociations, references, androidResources };
mkdirSync(join(root, "tmp/audio-audit"), { recursive: true });
writeFileSync(join(root, "tmp/audio-audit/assets.json"), JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
if (errors.length || collisions.length || associationErrors.length) process.exitCode = 1;
