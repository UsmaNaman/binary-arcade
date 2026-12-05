// Checks the run-length encoding helpers in index.html. Run with: node test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const code = html.match(/function runsOf[\s\S]*?\nconst rleText[^\n]*\nfunction rleDecode[\s\S]*?\n\}\n/)[0];
const { runsOf, rleText, rleDecode } = new Function(`${code}; return { runsOf, rleText, rleDecode };`)();

assert.equal(rleText('00011110'), '3W 4B 1W');
assert.equal(rleDecode('3W 4B 1W'), '00011110');
assert.equal(rleDecode('3w4b1w'), '00011110', 'lower case and no spaces are fine');
for (const bad of ['', '3', 'W', '3X', '0W', '9W', '3W 4B 1']) assert.equal(rleDecode(bad), null, `rejects "${bad}"`);

// every picture in the game survives squash then unsquash
const rows = [...new Set(html.match(/'[01]{8}'/g).map(r => r.slice(1, -1)))];
assert.ok(rows.length > 20, 'found the picture rows');
for (const row of rows) assert.equal(rleDecode(rleText(row)), row, row);
console.log(`ok: ${rows.length} rows round-trip`);
