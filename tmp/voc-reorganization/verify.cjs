const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../..');
const audioRoot = path.join(root, 'assets/audio/voc');
const { summary, files } = JSON.parse(fs.readFileSync(path.join(root, 'artifacts/voc-reorganization/mapping.json'), 'utf8'));
const snapshots = JSON.parse(fs.readFileSync(path.join(__dirname, 'source-snapshots.json'), 'utf8'));
const normalize = (value) => value.replaceAll('\\', '/');
function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
const dirs = (directory) => fs.readdirSync(directory, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
assert.deepEqual(dirs(audioRoot), summary.map((s) => s.module).sort());
for (const module of summary) {
  assert.equal(module.submodules.length, 3);
  assert.deepEqual(dirs(path.join(audioRoot, module.module)), [...module.submodules].sort());
  for (const scene of module.submodules) assert.deepEqual(dirs(path.join(audioRoot, module.module, scene)), ['Dialogue', 'Expressions']);
}
const references = [];
for (const snapshot of snapshots) {
  const source = fs.readFileSync(path.join(root, snapshot.file), 'utf8');
  assert.equal(source, snapshot.after, snapshot.file);
  const mask = (text) => text.replace(/require\("[^"\n]*\/audio\/voc\/[^"\n]+"\)/gu, 'require("VOC_AUDIO")');
  assert.equal(mask(source), mask(snapshot.before), 'Only MP3 paths may change: ' + snapshot.file);
  for (const [, requested] of source.matchAll(/require\("([^"\n]*\/audio\/voc\/[^"\n]+)"\)/gu)) {
    const absolute = path.resolve(root, path.dirname(snapshot.file), requested);
    assert.ok(fs.statSync(absolute).isFile());
    references.push(normalize(path.relative(root, absolute)));
  }
}
assert.equal(references.length, 270);
assert.deepEqual([...references].sort(), files.map((f) => f.newPath).sort());
assert.deepEqual(walk(audioRoot).filter((f) => f.endsWith('.mp3')).map((f) => normalize(path.relative(root, f))).sort(), [...references].sort());
for (const file of files) {
  assert.match(path.basename(file.newPath), /[가-힣]/u);
  assert.ok(!fs.existsSync(path.join(root, file.oldPath)));
  const actualHash = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, file.newPath))).digest('hex');
  assert.equal(actualHash, file.sha256, file.newPath);
}
const report = { modules: summary.length, submodules: summary.reduce((n, m) => n + m.submodules.length, 0), mp3: files.length, references: references.length, sha256Unchanged: true, sourceChangesLimitedToAudioPaths: true };
fs.writeFileSync(path.join(root, 'artifacts/voc-reorganization/verification.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
