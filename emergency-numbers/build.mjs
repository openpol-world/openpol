// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Writes numbers.json, numbers.csv and the counts in README.md, from the list the house uses (modulos/paises).
// Run it from the top folder: node emergency-numbers/build.mjs
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { PAISES } from '../modulos/indice.js';

/** The subject in the house list, and its name here, with one line that explains it */
export const TYPES = {
  unico: ['emergency', 'One number for the police and an ambulance'],
  policia: ['police', 'Police, in danger now'],
  ambulancia: ['ambulance', 'Ambulance'],
  bombeiros: ['fire', 'Fire and rescue'],
  escuta: ['crisis', 'Someone thinking about suicide, or unable to go on'],
  crianca: ['child-protection', 'Abuse of a child or teenager'],
  mulher: ['violence-against-women', 'Violence against women, and violence at home'],
  golpe: ['scam', 'Money paid in a scam'],
  denuncia: ['online-crime', 'Crime online'],
  boletim: ['police-report', 'Report to the police, not urgent'],
  incidente: ['cyber-incident', 'An attack on a business or an organization'],
  odio: ['online-hate', 'Threats or hate online'],
  abuso: ['child-abuse-images', 'Images of child abuse online'],
  ajuda: ['child-helpline', 'A child or teenager who wants to talk'],
  direitos: ['rights', 'Abuse of older people, racism and other abuse'],
  apoio: ['victim-support', 'Support for victims of crime']
};
export const COLUMNS = ['country', 'country_name', 'type', 'order', 'number', 'name', 'hours', 'scope', 'note', 'source', 'source_note', 'read_on'];
// Governments that also publish numbers of other countries, in their advice for travellers
const ADVICE = { 'www.gov.uk': ['GB', 'the UK'], 'travel.gc.ca': ['CA', 'Canada'], 'www.diplomatie.gouv.fr': ['FR', 'France'] };
/** The government that gave the number, when it is not the one of this country */
export const adviser = n => { const a = ADVICE[new URL(n.source).host]; return a && a[0] !== n.country ? a[1] : null; };

/** On our site, one sentence next to the number can say where it works and who gave it. Here each thing has its own field. Null: the source already says it */
const SCOPES = {
  'According to the government of Canada': { scope: null },
  'According to the government of France': { scope: null },
  'According to the UK government': { scope: null },
  'The sources do not agree. This is the one the UK government gives': { scope: null },
  'According to the government portal': { scope: null, source_note: 'From the government portal. The UK government gives only 911' },
  'According to the government of the Maritime Region': { scope: null, source_note: 'From the government of the Maritime Region. The UK government gives 8200' },
  'From a landline, according to the governments of France and Canada': { scope: 'From a landline', source_note: 'The governments of France and Canada give this limit' },
  'From mobile phones, according to the governments of France and Canada': { scope: 'From mobile phones' },
  'In rural areas and small villages, according to the UK government': { scope: 'In rural areas and small villages' },
  'For an ambulance, we have only checked Bogotá': { scope: 'Checked only for Bogotá' },
  'We have only checked this number in Punjab': { scope: 'Checked only for Punjab' },
  'Read on the official page of Hama province': { scope: 'Checked only for Hama province' }
};
const DISAGREE = { source_note: 'The sources do not agree: the UK government gives 112, Canada gives 113 and France gives 117' };
/** Numbers that say something else outside our site: a limit that was only in the note, or words about our house */
const CHANGES = {
  'by.unico': { as: 'bombeiros', name: 'Fire and rescue', scope: 'The fire and rescue service answers. For the police, call 102. For an ambulance, 103', note: null },
  'be.unico': { scope: 'Ambulance and fire. For the police, 101 is faster', note: null },
  'gb.denuncia': { scope: 'England and Wales', note: 'In Scotland, contact Police Scotland.' },
  'br.abuso': { name: 'Disque 100, human rights line', note: 'Do not open, save or send the image. Call.' },
  'bi.policia': DISAGREE, 'bi.policia-113': DISAGREE, 'bi.policia-117': DISAGREE
};
const file = name => new URL(name, import.meta.url);
const read = name => fs.existsSync(file(name)) ? fs.readFileSync(file(name), 'utf8').replaceAll('\r\n', '\n') : '';

/** One line for each number. A country keeps the name it already has here, because each version of Node may spell it differently */
export function rows(countries = PAISES) {
  const old = read('numbers.json'), kept = new Map(old ? JSON.parse(old).numbers.map(n => [n.country, n.country_name]) : []), names = new Intl.DisplayNames('en', { type: 'region' });
  for (const id of Object.keys(CHANGES)) if (countries === PAISES && !PAISES.some(c => c.portas.some(p => `${c.id}.${p.id}` === id && p.numero))) throw new Error(`${id} is in CHANGES, and is no longer in the list`);
  return countries.flatMap(c => {
    const country = c.id.toUpperCase(), seen = {};
    return c.portas.filter(p => p.numero).map(p => {
      const { as, ...own } = CHANGES[`${c.id}.${p.id}`] ?? {}, subject = as ?? p.papel ?? p.id, type = TYPES[subject]?.[0], { nome, prazo, alcance, como } = p.en;
      if (!type) throw new Error(`${country}: give "${subject}" an English name in TYPES`);
      const from = adviser({ country, source: p.fonte ?? 'https://example.invalid/' });
      return { country, country_name: kept.get(country) ?? names.of(country), type, order: seen[type] = (seen[type] ?? 0) + 1, number: p.numero, name: nome, hours: prazo ?? null, scope: alcance ?? null, note: como ?? null, source: p.fonte, source_note: from && `From the government of ${from}, in its advice for travellers`, read_on: p.conferido, ...SCOPES[alcance], ...own };
    });
  }).sort((a, b) => a.country < b.country ? -1 : a.country > b.country ? 1 : 0);
}
export const json = numbers => `{
  "about": "Official emergency and help numbers. Each one has the page where it was read, and the day.",
  "made_by": "OpenPOL",
  "license": "CC-BY-SA-4.0",
  "countries": ${new Set(numbers.map(n => n.country)).size},
  "types": ${JSON.stringify(Object.fromEntries(Object.values(TYPES)), null, 2).replaceAll('\n', '\n  ')},
  "numbers": [
${numbers.map(n => `    ${JSON.stringify(n)}`).join(',\n')}
  ]
}
`;
const cell = v => /[",\n]/.test(v ?? '') ? `"${v.replaceAll('"', '""')}"` : v ?? '';
/** The first character tells the spreadsheet that the accents are in UTF-8 */
export const csv = numbers => `\ufeff${[COLUMNS, ...numbers.map(n => COLUMNS.map(c => cell(n[c] === null ? '' : String(n[c]))))].map(l => l.join(',')).join('\n')}\n`;
/** The part of the README that counts */
export function counts(numbers) {
  const all = new Set(numbers.map(n => n.country)).size, having = (...types) => new Set(numbers.filter(n => types.includes(n.type)).map(n => n.country)).size, days = numbers.map(n => n.read_on).sort();
  const lines = [['The police, or one number for everything', having('police', 'emergency')], ['An ambulance', having('ambulance', 'emergency')], ['Abuse of a child', having('child-protection')], ['Someone thinking about suicide', having('crisis')], ['Money paid in a scam', having('scam')], ['Violence against women', having('violence-against-women')]];
  const advice = numbers.filter(adviser).length;
  return `**${all} countries, ${numbers.length} numbers**, read between ${days[0]} and ${days.at(-1)}.

| Who to call about | Countries with a number here | Still missing, of the ${all} |
|---|---|---|
${lines.map(([t, n]) => `| ${t} | ${n} | ${all - n} |`).join('\n')}

For ${advice} numbers, the page we read belongs to another government, in its advice for travellers. The \`source_note\` field says so.`;
}
export const readme = (text, numbers) => text.replace(/(<!-- counts -->\n)[^]*?(<!-- \/counts -->)/, (_, a, b) => `${a}${counts(numbers)}\n${b}`);
/** Every file this program writes, and what it should say */
export function files() { const n = rows(); return { 'numbers.json': json(n), 'numbers.csv': csv(n), 'README.md': readme(read('README.md'), n) }; }
export { read };

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const all = files(); for (const [name, text] of Object.entries(all)) fs.writeFileSync(file(name), text);
  const d = JSON.parse(all['numbers.json']); console.log(`${d.numbers.length} numbers in ${d.countries} countries.`);
}
