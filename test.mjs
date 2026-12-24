// Checks the run-length encoding, city lettering, sector and binary shift code in index.html. Run with: node test.mjs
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

const grab = re => html.match(re)[0];
const { FONT, sectorsLit, doubled, WORDS, SIGNALS } = new Function([
  grab(/const FONT = \{[\s\S]*?\n\};/), grab(/const sectorsLit = .*/), grab(/const doubled = .*/), grab(/const WORDS = .*/), grab(/const SIGNALS = .*/),
  'return { FONT, sectorsLit, doubled, WORDS, SIGNALS };'
].join('\n'))();

// the city's lettering: every glyph is 7 rows of 5 bits, and every word it may spell has its letters
for (const [ch, glyph] of Object.entries(FONT)) assert.match(glyph, /^[0-9a-v]{7}$/, `glyph ${ch}`);
for (const ch of [...SIGNALS.join(''), ...'0123456789=+!']) assert.ok(FONT[ch], `no glyph for ${ch}`);
assert.ok(SIGNALS.length > WORDS.length && SIGNALS.every(w => /^[A-Z]{3,5}$/.test(w)), 'signals are 3 to 5 capital letters');

// sectors: the first win (10 points) lights one, and it stops at 8
assert.deepEqual([0, 9, 10, 39, 40, 639, 640, 99999].map(sectorsLit), [0, 0, 1, 1, 2, 7, 8, 8]);

// doubling a byte loses whatever goes past 128
assert.deepEqual([34, 68, 136, 255].map(doubled), [68, 136, 16, 254]);
console.log('ok: lettering, sectors and shifts');
