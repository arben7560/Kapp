const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const expected = {
  EAS_BUILD_PROFILE: 'internalUnlock',
  KAPP_BUILD_PROFILE: 'internalUnlock',
  EXPO_PUBLIC_DEV_UNLOCK_ALL: '0',
  EXPO_PUBLIC_INTERNAL_PREMIUM_ACCESS: '1',
  EXPO_PUBLIC_ENABLE_NATIVE_IAP: '0',
  EXPO_PUBLIC_REVENUECAT_STORE: 'platform',
};
for (const [name, value] of Object.entries(expected)) {
  assert.equal(process.env[name], value, `Unexpected internalUnlock setting: ${name}`);
}
const root = path.resolve(__dirname, '..');
const configuration = {};
vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(root, 'lib/paywall/config.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText, { exports: configuration, process: { env: expected }, __DEV__: false });
assert.equal(configuration.DEV_UNLOCK_ALL, true, 'Release Premium must be unlocked');
assert.equal(configuration.ENABLE_NATIVE_IAP, false, 'Native purchases must be disabled');
assert.equal(configuration.IS_REVENUECAT_TEST_STORE, false, 'Test Store must be disabled');
require(path.join(root, 'app.config.js'))({ config: JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8')).expo });
console.log('internalUnlock verified in release mode: Premium unlocked, native purchases disabled, Test Store disabled.');
