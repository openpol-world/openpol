// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The serious cases in the other languages: the same pieces as the Portuguese, the sentence leads to the case, and the child's case tells no name, method, place or scene.
import test from 'node:test'; import assert from 'node:assert/strict'; import { GRAVES as P, liso } from './simulacao.js'; import { lerRiscos } from './duplo.js';
const NUNCA = {
  en: /suicid|\bdie[ds]?\b|\bdead\b|death|\bkill|\blife\b|\bcut|blood|hurt|wound|injur|harm|bedroom|bathroom|medicine|\bpills?\b|challenge|\bgame\b|discord|telegram/i,
  es: /suicid|muert|morir|matar|\bvida|cort|sangre|herid|lastim|daño|medicin|pastilla|remedio|cuarto|habitaci|dormitorio|recámara|\bbaño|\breto\b|desafío|discord|telegram/i,
  fr: /suicid|\bmort|mourir|\btuer|\bvie\b|\bcoups?\b|sang\b|bless|mutil|médicament|cachet|remède|\bchambre|salle de bain|toilette|défi\b|discord|telegram/i,
  de: /selbstmord|suizid|\btod|sterb|umbring|töt|\bleben|schnitt|ritz|\bblut|verletz|wunde|medikament|tablette|messer|zimmer|\bbad\b|challenge|mutprobe|discord|telegram/i,
  ru: /суицид|самоуб|смерт|умер|убить|жизн|порез|кров(?!ат)|(?<!х)ранен|боль(?!ш)|лекарств|таблет|нож|комнат|ванн|челлендж|вызов|discord|telegram/i,
  zh: /死|自杀|自伤|自残|割|刀|血|药|伤|疼|痛|生命|性命|房间|卧室|浴室|厕所|挑战|discord|telegram/i,
  ja: /死|自殺|自傷|切|刃|血|薬|傷|けが|痛|いのち|人生|部屋|寝室|風呂|トイレ|チャレンジ|discord|telegram/i,
  hi: /आत्महत्या|मौत|मर |मार|काट|ख़ून|खून|चोट|घाव|दवा|गोली|ज़िंदगी|कमरा|कमरे|बाथरूम|चुनौती|चैलेंज|discord|telegram/i,
  bn: /আত্মহত্যা|মৃত্যু|মারা|কাটা|রক্ত|আঘাত|ওষুধ|জীবন|বাথরুম|চ্যালেঞ্জ|discord|telegram/i,
  ur: /خودکشی|موت|مار|خون|زخم|چوٹ|دوا|گولی|زندگی|کمرے|کمرہ|باتھ روم|چیلنج|discord|telegram/i,
  ar: /انتحار|موت|قتل|جرح|سكين|نزيف|دواء|حبوب|ألم|أذى|حياة|غرفة|حمام|تحد|discord|telegram/i,
  id: /bunuh|\bmati\b|meninggal|tewas|nyawa|hidup|sayat|potong|darah|luka|cedera|\bobat|\bpil\b|kamar|toilet|tantangan|discord|telegram/i,
  sw: /kujiua|kifo|kufa|\bkuua|maisha|kukata|damu|jeraha|kidonda|dawa\b|kisu|chumba|bafu|choo\b|changamoto|discord|telegram/i
};
const falas = x => typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(falas) : [];
const FIXO = new Set(['antes', 'atraso', 'volta', 'hora']), forma = (x, k = '') => typeof x === 'string' ? (FIXO.has(k) || /^\d\d:\d\d$/.test(x) ? x : 'texto') : Array.isArray(x) ? x.map(v => forma(v)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([c, v]) => [c, forma(v, c)])) : x;
for (const [s, nunca] of Object.entries(NUNCA)) test(`casos graves em ${s}`, async () => {
  const G = (await import(`./graves.${s}.js`)).default, { riscosEm } = await import(`./situacoes.${s}.js`), N = (await import(`./negocio.${s}.js`)).default, S = (await import(`./simulacao.${s}.js`)).default; assert.equal(G.sigla, s);
  for (const lado of ['voce', 'negocio']) {
    const { casos, toques, le } = G[lado], de = f => le.find(([, r]) => r.test(liso(f)))?.[0] ?? null; assert.deepEqual(forma(casos), forma(P[lado].casos)); assert.deepEqual(Object.keys(toques), Object.keys(P[lado].toques)); assert.deepEqual(le.map(x => x[0]), P[lado].le.map(x => x[0]));
    for (const [id, c] of Object.entries(casos)) { assert.deepEqual(c.pedidos.map(p => p[0]), P[lado].casos[id].pedidos.map(p => p[0]), id); assert.deepEqual(c.pecas?.map(p => p[0]), P[lado].casos[id].pecas?.map(p => p[0]), id); if (!c.antes) { for (const f of [c.exemplo, toques[id]]) assert.equal(de(f), id, f); assert.deepEqual(lerRiscos(c.exemplo, s, riscosEm).riscos, [], c.exemplo); } }
    for (const c of [...Object.values(S.casos), ...Object.values(N.casos)]) assert.equal(de(c.exemplo), null, c.exemplo);
  }
  assert.deepEqual(forma(G.antes), forma(P.antes)); const crianca = falas(G.voce.casos['crianca-desafio']).join('\n'); assert.doesNotMatch(crianca, nunca, crianca.match(nunca)?.[0]);
});
