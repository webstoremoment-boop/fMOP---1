// Linux port of the HTML packing step of Build-Web.ps1 (-LocalPreview).
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const root = process.argv[2];
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const wasm = fs.readFileSync(path.join(root, 'build/web/simulator.wasm'));
const ver = /^#define FM1_RELEASE_VERSION "(V[0-9]+)"\s*$/m.exec(rd('app/version.h'))[1];
const sha = crypto.createHash('sha256').update(wasm).digest('hex');
const sim = JSON.stringify({schema:1,release_version:ver,sha256:sha,source_sha256:sha,sample_bank:'synthesized-demo',data:wasm.toString('base64')});
let web = rd('sdk/Update.html.in');
web = web.replace(/<a\b[^>]*href="\/\*FM1_SOURCE_URL\*\/"[^>]*>(.*?)<\/a>/g, '<span>$1 (local preview)</span>');
const esc = (s) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const notices = ['APP: GPLv3 with the FM1 SDK linking exception; no warranty. Local preview build.'];
for (const f of ['THIRD_PARTY.md','LICENSE.md']) notices.push(`\n===== ${f} =====\n` + rd(f));
const rep = {
  '/*FM1_SOURCE_URL*/': '', '/*FM1_PAYLOAD*/': 'const FM1_PACKAGE = null;',
  '/*FM1_SIMULATOR*/': 'const FM1_SIMULATOR = ' + sim + ';',
  '/*FM1_I18N*/': rd('sdk/I18n.js'), '/*FM1_SCRIPT*/': rd('sdk/WebUpdate.js'),
  '/*FM1_SIM_SCRIPT*/': rd('sdk/Simulator.js'), '/*FM1_SAMPLE_SCRIPT*/': rd('sdk/Samples.js'),
  '/*FM1_NOTICES*/': esc(notices.join('\n')),
};
for (const [k, v] of Object.entries(rep)) web = web.split(k).join(v);
if (/\/\*FM1_[A-Z_]+\*\//.test(web)) throw new Error('Unexpanded placeholder');
fs.mkdirSync(path.join(root, 'build/preview'), {recursive:true});
fs.writeFileSync(path.join(root, 'build/preview/index.html'), web);
console.log('Preview: build/preview/index.html', wasm.length, 'bytes wasm');
