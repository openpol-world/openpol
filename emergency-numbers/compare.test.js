// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from './build.mjs';
import { compare, table, reason, PARSE, VERSIONS } from './compare.mjs';
// No internet here: samples/ has a piece of each list, copied from the versions that phones.md names
const { numbers } = JSON.parse(read('numbers.json')), page = read('phones.md');
const lists = { libphonenumber: PARSE.libphonenumber(read('samples/libphonenumber.xml')), android: PARSE.android(read('samples/android.txt')) };
const results = Object.fromEntries(Object.entries(lists).map(([name, list]) => [name, compare(name, numbers.filter(n => list.has(n.country)), list)]));

test('the program reads both lists', () => {
  const l = PARSE.libphonenumber('<territory id="ZZ"><shortCode><nationalNumberPattern>123</nationalNumberPattern></shortCode><emergency><nationalNumberPattern>\n 1(?:\n 1[02]|\n 99\n )\n</nationalNumberPattern></emergency></territory>');
  assert.deepEqual(l.get('ZZ').map(n => n.number), ['110', '112', '199']);
  const a = PARSE.android('revision: 1\ncountries {\n  iso_code: "ZZ"\n  eccs {\n    phone_number: "17"\n    types: POLICE\n    types: FIRE\n  }\n  ecc_fallback: "112"\n}\n');
  assert.deepEqual(a.get('ZZ'), [{ number: '17', kinds: ['police', 'fire'] }]);
});
test('a number that is there is not counted, and one that is not there is', () => {
  const n = (number, type, more) => ({ country: 'ZZ', country_name: 'Testland', type, number, source: 'https://police.example/', ...more }), list = new Map([['ZZ', [{ number: '17', kinds: ['police'] }]]]);
  const { missing, explained, unknown } = compare('android', [n('17', 'police'), n('1 17', 'police'), n('117', 'ambulance'), n('112', 'emergency'), n('5', 'scam'), n('9', 'police', { country: 'YY' })], list);
  assert.deepEqual(missing.map(m => [m.number, m.kinds]), [['117', ['police', 'ambulance']]]); assert.deepEqual(explained.map(m => m.number), ['112']); assert.deepEqual(unknown, ['YY']);
  assert.equal(reason('libphonenumber', n('112', 'emergency')), null); assert.match(reason('android', n('8', 'police', { source: 'https://www.gov.uk/x' })), /travel advice from the UK/);
});
test('the tables and the counts of the page are what the program finds', () => {
  const rows = [...page.matchAll(/^\| .* \| .*\d+ \((?:police|ambulance|emergency).*$/gm)].map(m => m[0]), found = Object.fromEntries(Object.entries(results).map(([k, r]) => [k, table(r.missing)]));
  assert.deepEqual(rows, [...found.libphonenumber, ...found.android], 'phones.md is different from what compare.mjs finds');
  for (const [name, title] of [['libphonenumber', 'libphonenumber'], ['android', 'Android']]) assert.ok(page.includes(`## ${title}: ${found[name].length} countries, ${results[name].missing.length} numbers`), name);
  assert.ok(page.includes(`| **${found.libphonenumber.length}** | ${results.libphonenumber.missing.length} |`)); assert.ok(page.includes(`| **${found.android.length}** | ${results.android.missing.length} |`));
  const names = r => new Set(r.missing.map(m => m.name)), both = [...names(results.libphonenumber)].filter(n => names(results.android).has(n)).sort(); assert.equal(both.length, 5); for (const n of both) assert.match(page.match(/^Five countries.*$/m)[0], new RegExp(n));
  assert.ok(page.includes(`In ${new Set(numbers.map(n => n.country)).size - new Set(numbers.filter(n => ['ambulance', 'emergency'].includes(n.type)).map(n => n.country)).size} of them, we have no number for an ambulance`));
});
test('every reason is still needed, and every row has one official page or more', () => {
  const used = new Set(Object.values(results).flatMap(r => r.explained.map(x => `${x.country} ${x.number}`))), source = read('compare.mjs');
  for (const [, key] of source.matchAll(/'([A-Z]{2} \d+)':/g)) assert.ok(used.has(key), `${key} has a reason, and does not need it`);
  for (const r of Object.values(results)) for (const m of r.missing) assert.ok(m.sources.size, m.name);
});
test('the page names the versions the program reads, and is fair', () => {
  for (const v of Object.values(VERSIONS)) assert.ok(page.includes(v.read), v.read);
  for (const [name, f] of [['libphonenumber', 'samples/libphonenumber.xml'], ['android', 'samples/android.txt']]) { assert.ok(read(f).includes(VERSIONS[name].read), f); assert.match(read(f), /Apache License 2\.0/); }
  assert.doesNotMatch(page, /\bwrong\b|—/i); assert.ok(page.indexOf('We read files, not phones') < page.indexOf('## libphonenumber:'));
});
