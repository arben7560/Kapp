const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const ts = require('typescript');

const root = path.resolve(__dirname, '../..');
const audioRoot = path.join(root, 'assets/audio/voc');
const routes = ['gastronomie', 'basics', 'transport', 'kdrama', 'romance', 'nuit', 'sante', 'work'];
const slash = (value) => value.replaceAll('\\', '/');
const relative = (value) => slash(path.relative(root, value));
const hash = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
function properties(node) {
  assert.ok(ts.isObjectLiteralExpression(node));
  return new Map(node.properties.map((p) => {
    assert.ok(ts.isPropertyAssignment(p));
    return [p.name.text, p.initializer];
  }));
}
function declaration(source, name) {
  let initializer;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(source) === name) initializer = node.initializer;
    ts.forEachChild(node, visit);
  }
  visit(source);
  assert.ok(initializer, name);
  return initializer;
}
function parse(file) {
  const text = fs.readFileSync(file, 'utf8');
  return { text, ast: ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX) };
}
function filename(text) {
  const name = text.normalize('NFC').replace(/[<>:"/\\|?*\u0000-\u001f]/gu, '').replace(/\s+/gu, ' ').trim().replace(/[.!… ]+$/gu, '');
  assert.match(name, /[가-힣]/u, text);
  assert.ok(Buffer.byteLength(name + '.mp3') <= 255, text);
  return name;
}

const hubFile = path.join(root, 'app/(tabs)/voc/index.tsx');
const hub = parse(hubFile);
const themes = new Map(declaration(hub.ast, 'THEMES').elements.map((theme) => {
  const p = properties(theme);
  return [p.get('route').text.split('/').at(-1), p.get('title').text];
}));
const mapping = [];
const snapshots = [];
const summary = [];
for (const route of routes) {
  const file = path.join(root, `app/(tabs)/voc/${route}.tsx`);
  const { text, ast } = parse(file);
  const constants = new Map();
  function collect(node) {
    if (ts.isVariableDeclaration(node) && node.initializer && ts.isObjectLiteralExpression(node.initializer)) {
      for (const [key, value] of properties(node.initializer)) {
        if (ts.isCallExpression(value) && value.expression.getText(ast) === 'require' && value.arguments[0]?.text?.includes('/audio/voc/')) {
          constants.set(`${node.name.getText(ast)}.${key}`, value.arguments[0]);
        }
      }
    }
    ts.forEachChild(node, collect);
  }
  collect(ast);
  const scenes = declaration(ast, 'SCENES');
  assert.equal(scenes.elements.length, 3);
  const used = new Set();
  const replacements = [];
  const moduleName = themes.get(route);
  summary.push({ module: moduleName, submodules: [] });
  function add(audio, korean, sceneName, kind, index, evidence) {
    const ref = constants.get(audio);
    assert.ok(ref, audio);
    assert.ok(!used.has(audio), audio);
    used.add(audio);
    const oldAbsolute = path.resolve(path.dirname(file), ref.text);
    const prefix = kind === 'Dialogue' ? `${String(index + 1).padStart(2, '0')} - ` : '';
    const newAbsolute = path.join(audioRoot, moduleName, sceneName, kind, `${prefix}${filename(korean)}.mp3`);
    assert.ok(newAbsolute.startsWith(audioRoot + path.sep));
    assert.ok(fs.existsSync(oldAbsolute), oldAbsolute);
    assert.ok(!fs.existsSync(newAbsolute), newAbsolute);
    const newRequire = slash(path.relative(path.dirname(file), newAbsolute));
    replacements.push({ start: ref.getStart(ast), end: ref.getEnd(), value: JSON.stringify(newRequire) });
    mapping.push({ module: moduleName, submodule: sceneName, kind, korean, oldPath: relative(oldAbsolute), newPath: relative(newAbsolute), source: relative(file), audio, sha256: hash(oldAbsolute), ...(evidence ? { evidence } : {}) });
  }
  for (const scene of scenes.elements) {
    const p = properties(scene);
    const title = p.get('title').text;
    summary.at(-1).submodules.push(title);
    for (const [field, kind, koreanField] of [['dialogue', 'Dialogue', 'kr'], ['expressions', 'Expressions', 'word']]) {
      p.get(field).elements.forEach((item, index) => {
        const fields = properties(item);
        add(fields.get('audio').getText(ast), fields.get(koreanField).text, title, kind, index);
      });
    }
  }
  // This declaration remains in the screen although its card was removed in d9043e8.
  // Its original Korean label is preserved in that commit's parent.
  if (route === 'basics' && constants.has('POLITESSE_AUDIO.voici') && !used.has('POLITESSE_AUDIO.voici')) {
    add('POLITESSE_AUDIO.voici', '여기 있습니다', 'Politesse', 'Expressions', 0, 'git d9043e889417bc319b2c3d48f7c9f80364248cc7: removed card originally labelled 여기 있습니다');
  }
  assert.equal(used.size, constants.size, route);
  let updated = text;
  for (const r of replacements.sort((a, b) => b.start - a.start)) updated = updated.slice(0, r.start) + r.value + updated.slice(r.end);
  snapshots.push({ file: relative(file), before: text, after: updated });
}
assert.equal(mapping.length, 270);
assert.equal(new Set(mapping.map((m) => m.newPath.toLocaleLowerCase())).size, 270);
const originalMp3 = walk(audioRoot).filter((file) => file.endsWith('.mp3')).map(relative).sort();
assert.deepEqual(mapping.map((m) => m.oldPath).sort(), originalMp3);
const oldDirectories = [...new Set(originalMp3.map((file) => file.split('/').slice(0, 4).join('/')))];
const output = path.join(root, 'artifacts/voc-reorganization');
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(path.join(output, 'mapping.json'), JSON.stringify({ summary, files: mapping }, null, 2) + '\n');
fs.writeFileSync(path.join(__dirname, 'source-snapshots.json'), JSON.stringify(snapshots));
console.log(JSON.stringify({ summary, mp3: mapping.length, maxPathLength: Math.max(...mapping.map((m) => path.join(root, m.newPath).length)), sample: mapping.slice(0, 4).map((m) => m.newPath) }, null, 2));

if (process.argv.includes('--apply')) {
  for (const item of mapping) {
    const destination = path.join(root, item.newPath);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.renameSync(path.join(root, item.oldPath), destination);
    assert.equal(hash(destination), item.sha256);
  }
  for (const item of snapshots) fs.writeFileSync(path.join(root, item.file), item.after);
  function removeEmpty(directory) {
    const resolved = path.resolve(directory);
    assert.ok(resolved.startsWith(audioRoot + path.sep));
    for (const entry of fs.readdirSync(resolved, { withFileTypes: true })) {
      if (entry.isDirectory()) removeEmpty(path.join(resolved, entry.name));
    }
    if (fs.readdirSync(resolved).length === 0) fs.rmdirSync(resolved);
  }
  for (const directory of oldDirectories) removeEmpty(path.join(root, directory));
  console.log('Applied: 270 MP3 moved without changing their bytes; 8 source files updated.');
}
