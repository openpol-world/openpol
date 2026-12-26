// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { PAISES } from '../modulos/indice.js';
import { files, read, rows, COLUMNS, TYPES } from './build.mjs';
const data = JSON.parse(read('numbers.json')), top = path.join(import.meta.dirname, '..');

test('the files say the same as the list of the house', () => {
  for (const [name, text] of Object.entries(files())) assert.ok(read(name) === text, `${name} is different from modulos/paises. Run: node emergency-numbers/build.mjs`);
});
test('no number of the list is left out, and none is repeated', () => {
  assert.equal(data.countries, PAISES.length);
  assert.equal(data.numbers.length, PAISES.flatMap(p => p.portas).filter(p => p.numero).length);
  assert.equal(new Set(data.numbers.map(n => `${n.country} ${n.type} ${n.number}`)).size, data.numbers.length);
});
test('every number has a country, a kind of help, a page and a day', () => {
  for (const n of data.numbers) {
    const who = `${n.country} ${n.type} ${n.number}`;
    assert.deepEqual(Object.keys(n), COLUMNS, who); assert.match(n.country, /^[A-Z]{2}$/, who); assert.ok(n.country_name && n.name, who);
    assert.ok(data.types[n.type], who); assert.match(n.number, /\d/, who); assert.match(n.source, /^https?:\/\//, who); assert.match(n.read_on, /^\d{4}-\d\d-\d\d$/, who);
  }
});
test('the texts do not speak of our house, because they appear in other people’s apps', () => {
  for (const n of data.numbers) for (const c of ['name', 'hours', 'scope', 'note', 'source_note']) assert.doesNotMatch(n[c] ?? '', /openpol|neocop|\b(we|our|ours|us)\b/i, `${n.country} ${n.type} ${n.number}: ${c}`);
});
test('scope only says the limits, and source_note says who gave the number', () => {
  for (const n of data.numbers) {
    const who = `${n.country} ${n.type} ${n.number}`; assert.doesNotMatch(n.scope ?? '', /according to|the sources|official page/i, who);
    assert.doesNotMatch(n.note ?? '', /^(only )?for (england|scotland|wales)/i, `${who}: a limit goes in scope`);
    if (n.type === 'emergency') assert.doesNotMatch(n.note ?? '', /for the police, call/i, `${who}: it does not answer for the police`);
  }
  const by = data.numbers.filter(n => n.country === 'BY'), one = type => by.find(n => n.type === type && n.order === 1)?.number;
  assert.deepEqual(['police', 'ambulance', 'fire', 'emergency'].map(one), ['102', '103', '112', undefined]);
});
test('a subject with no English name stops the program', () => {
  assert.throws(() => rows([{ id: 'zz', portas: [{ id: 'novo', numero: '1', en: {} }] }]), /TYPES/); assert.equal(new Set(Object.values(TYPES).map(t => t[0])).size, Object.keys(TYPES).length);
});
test('the spreadsheet has the same numbers as the JSON', () => {
  const lines = read('numbers.csv').replace(/^\ufeff/, '').trimEnd().split('\n').map(l => [...l.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(m => m[1]?.replaceAll('""', '"') ?? m[2]));
  assert.deepEqual(lines[0], COLUMNS); assert.deepEqual(lines.slice(1), data.numbers.map(n => COLUMNS.map(c => String(n[c] ?? ''))));
});
test('the example in the README works', () => {
  const code = read('README.md').match(/```js\n([^]*?)```/)[1], r = spawnSync(process.execPath, ['--input-type=module', '-e', code], { cwd: top, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /^10111 https:\/\/\S+ \d{4}-\d\d-\d\d\n$/);
});
test('the Wikidata table only has numbers and pages that are in the list', () => {
  const s = read('wikidata.md'), lines = s.split('\n').filter(l => /\| \[Q\d+\]/.test(l)); let total = 0;
  const name = { 'The Bahamas': 'Bahamas' };
  for (const l of lines) {
    const [, country, there, , missing, page] = l.split('|').map(x => x.trim()), ours = data.numbers.filter(n => n.country_name === (name[country] ?? country)); assert.ok(ours.length, country);
    const numbers = [...missing.matchAll(/\*\*(\d+)\*\*/g)].map(m => m[1]); assert.ok(numbers.length, country); total += numbers.length;
    for (const n of numbers) { assert.ok(ours.some(o => o.number === n), `${country}: ${n}`); assert.ok(!there.split(', ').includes(n), `${country}: ${n} is there`); }
    assert.ok(ours.some(o => page.includes(`(${o.source})`)), `${country}: page`);
  }
  assert.ok(s.includes(`**${lines.length} countries, ${total} numbers**`)); assert.doesNotMatch(s, /\bwrong\b/i);
});
