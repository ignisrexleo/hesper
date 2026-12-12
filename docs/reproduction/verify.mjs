import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const docs = fileURLToPath(new URL('.', import.meta.url));
const [mode, target] = process.argv.slice(2);
const inventories = { source: 'source-files.tsv', pages: 'pages-sha256.tsv', native: 'native-web-sha256.tsv' };
if (!(mode in inventories) || !target) {
  console.error('Usage: node verify.mjs <source|pages|native> <directory>');
  process.exit(2);
}
const root = resolve(target);
const rows = readFileSync(join(docs, inventories[mode]), 'utf8').trimEnd().split('\n').slice(1).map(line => line.split('\t'));
const expected = new Set(rows.map(([, , path]) => path));
let failures = 0;
for (const [knownHash, count, path] of rows) {
  try {
    const bytes = readFileSync(join(root, path));
    const hash = createHash('sha256').update(bytes).digest('hex');
    if (bytes.length !== Number(count) || hash !== knownHash) throw Error('bytes do not match');
  } catch (error) {
    console.error(`${path}: ${error.message}`);
    failures++;
  }
}
function scan(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const key = relative(root, path);
    if (mode === 'pages' && (key === '.nojekyll' || key === '.git')) continue;
    if (statSync(path).isDirectory()) scan(path);
    else if (!expected.has(key)) { console.error(`${key}: unexpected file`); failures++; }
  }
}
if (mode !== 'source') scan(root);
if (failures) process.exitCode = 1;
else console.log(`${mode}: verified all ${rows.length} SHA-256 hashes and file lengths`);
