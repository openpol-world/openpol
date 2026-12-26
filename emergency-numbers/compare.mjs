// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Compares our official numbers with two public lists that phones and apps use, and prints what is not there.
// It only reads. Run it from the top folder:
//   node emergency-numbers/compare.mjs            the versions named in phones.md
//   node emergency-numbers/compare.mjs --latest   the lists as they are today
import { pathToFileURL } from 'node:url';
import { adviser, read } from './build.mjs';

const GOOGLE = 'https://raw.githubusercontent.com/google/libphonenumber', ANDROID = 'https://android.googlesource.com/platform/packages/services/Telephony/+';
export const VERSIONS = {
  libphonenumber: { read: '9c0e0539bbf0d8e698305a98cc3fe40ea597b8c9', latest: 'master', at: v => `${GOOGLE}/${v}/resources/ShortNumberMetadata.xml`, text: s => s },
  // The branch is android17-qpr2-release. The public "main" branch is older: it stopped in March 2025
  android: { read: '4e887b7f5bf0e2e8a3b07449477a0c02b1da9ce4', latest: 'refs/heads/android17-qpr2-release', at: v => `${ANDROID}/${v}/ecc/input/eccdata.txt?format=TEXT`, text: s => Buffer.from(s, 'base64').toString('utf8') }
};
export const KINDS = ['police', 'ambulance', 'emergency'];

// ---------- the two lists ----------
/** Every number from 2 to 5 digits that a pattern accepts */
const all = pattern => { const r = new RegExp(`^(?:${pattern})$`), out = []; for (let size = 2; size <= 5; size++) for (let i = 0; i < 10 ** size; i++) { const n = String(i).padStart(size, '0'); if (r.test(n)) out.push(n); } return out; };
/** libphonenumber keeps a pattern for each country. We read "emergency", and "expandedEmergency" too, to be fair */
export function libphonenumber(xml) {
  const list = new Map();
  for (const [, country, inside] of xml.matchAll(/<territory id="(\w\w)">([^]*?)<\/territory>/g)) {
    const pattern = tag => inside.match(new RegExp(`<${tag}>[^]*?<nationalNumberPattern>([^]*?)</nationalNumberPattern>`))?.[1].replace(/\s/g, '');
    list.set(country, ['emergency', 'expandedEmergency'].map(pattern).filter(Boolean)
      .flatMap(all).sort((a, b) => a.length - b.length || (a < b ? -1 : 1)).map(number => ({ number, kinds: [] })));
  }
  return list;
}
/** Android keeps the numbers of each country, and who answers each one */
export function android(text) {
  const list = new Map();
  for (const block of text.split(/^countries \{/m).slice(1)) list.set(block.match(/iso_code: "(\w\w)"/)[1], [...block.matchAll(/eccs \{([^]*?)\n {2}\}/g)].map(([, e]) => ({ number: e.match(/phone_number: "([^"]+)"/)[1], kinds: [...e.matchAll(/types: (\w+)/g)].map(m => m[1].toLowerCase()) })));
  return list;
}
export const PARSE = { libphonenumber, android };

// ---------- what we do not count, and why ----------
const PART = 'We only know that it answers in part of the country', EUROPE = 'The list has 112, the European emergency number, for every service';
const REASONS = {
  both: {
    'GD 434': PART, 'GD 724': PART, 'GD 774': PART, 'PE 106': PART, 'PK 1122': PART, 'TG 119': PART,
    'JO 193': 'We could not open the official page again on the day we compared',
    'TD 2020': 'It may no longer work',
    'TJ 02': 'It is for landlines. The list has 102, its pair for mobile phones'
  },
  libphonenumber: {},
  android: {
    'CZ 155': EUROPE, 'CZ 158': EUROPE, 'GR 100': EUROPE, 'LI 117': EUROPE, 'LU 113': EUROPE, 'LV 110': EUROPE, 'SI 113': EUROPE,
    'DE 110': 'Taken out on purpose in 2019, for a legal requirement (Android bug 137052208)',
    'PL 997': 'Taken out on purpose in 2023, because each operator routes it differently (Android bug 301446552)',
    'PL 999': 'Taken out on purpose in 2023, because each operator routes it differently (Android bug 301446552)',
    'LB 140': 'The page we read belongs to the Red Cross, not to the government',
    'ZA 10111': 'The government gives 112 for mobile phones, and the list has it',
    'ZA 10177': 'The government gives 112 for mobile phones, and the list has it'
  }
};
/** Why this number is not counted, or null */
export function reason(name, n) {
  if (name === 'android' && ['112', '911'].includes(n.number)) return 'The Android code says that 112 and 911 must always be available, in every country';
  const from = adviser(n); if (from) return `The page we read is travel advice from ${from}, not from the government of the country`;
  return REASONS[name][`${n.country} ${n.number}`] ?? REASONS.both[`${n.country} ${n.number}`] ?? null;
}

// ---------- the comparison ----------
/** { missing, explained, unknown }: our numbers that are not in the list, the ones that have a reason, and the countries the list does not have */
export function compare(name, numbers, list) {
  const found = new Map(), unknown = new Set();
  for (const n of numbers.filter(n => KINDS.includes(n.type))) {
    const theirs = list.get(n.country), digits = n.number.replace(/\s/g, '');
    if (!theirs) { unknown.add(n.country); continue; }
    if (theirs.some(t => t.number === digits)) continue;
    const key = `${n.country} ${digits}`, known = found.get(key); if (known) { known.kinds.push(n.type); known.sources.add(n.source); continue; }
    found.set(key, { country: n.country, name: n.country_name, number: digits, kinds: [n.type], sources: new Set([n.source]), theirs, why: reason(name, n) });
  }
  const l = [...found.values()]; return { missing: l.filter(x => !x.why), explained: l.filter(x => x.why), unknown: [...unknown] };
}
const said = t => t.kinds.length ? `${t.number} (${['police', 'ambulance', 'fire'].every(k => t.kinds.includes(k)) ? 'everything' : t.kinds.map(k => k.replaceAll('_', ' ')).join(', ')})` : t.number, host = u => new URL(u).host.replace(/^www\./, '');
/** The rows of the table in phones.md, one for each country */
export function table(missing) {
  const countries = Map.groupBy(missing, m => m.country);
  return [...countries.values()].map(l => ({ name: l[0].name, row: `| ${l[0].name} | ${l.map(m => `${m.number} (${m.kinds.join(', ')})`).join(', ')} | ${l[0].theirs.map(said).join(', ')} | ${[...new Set(l.flatMap(m => [...m.sources]))].map(s => `[${host(s)}](${s})`).join(', ')} |` })).sort((a, b) => a.name < b.name ? -1 : 1).map(x => x.row);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { numbers } = JSON.parse(read('numbers.json')), latest = process.argv.includes('--latest');
  for (const [name, v] of Object.entries(VERSIONS)) {
    const url = v.at(latest ? v.latest : v.read), answer = await fetch(url).catch(e => ({ ok: false, status: e.message }));
    if (!answer.ok) { console.error(`Could not read ${url}: ${answer.status}`); process.exitCode = 1; continue; }
    const { missing, explained, unknown } = compare(name, numbers, PARSE[name](v.text(await answer.text()))), rows = table(missing);
    console.log(`\n# ${name}\n${url}\n\n${rows.length} countries, ${missing.length} numbers that are not there:\n\n${rows.join('\n')}`);
    console.log(`\nNot there either, and not counted:\n${explained.map(x => `- ${x.name}, ${x.number}: ${x.why}.`).join('\n')}`);
    if (unknown.length) console.log(`\nCountries that are not in this list: ${unknown.join(', ')}`);
  }
}
