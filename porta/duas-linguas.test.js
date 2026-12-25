// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Tests two-language requests, and that the SOS sentence is understood in any language of the house.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
globalThis.document = { documentElement: { lang: 'zh-CN' }, createElement: t => ({ tag: t, atrs: {}, filhos: [], setAttribute(k, v) { this.atrs[k] = v; }, append(...f) { this.filhos.push(...f); } }) };
const { linguasDeLa, daOutra, emDuas } = await import('./duas-linguas.js'), { mudar } = await import('../modulos/onde.js'), { PAISES } = await import('../modulos/indice.js'), { entender } = await import('./pedidos.js');

test('o pedido também sai na língua do país; onde ela falta, em inglês; sem país certo, só na da pessoa', () => {
  assert.deepEqual(linguasDeLa('zh', 'br'), ['pt', 'en']); assert.deepEqual(linguasDeLa('pt', 'br'), []); assert.deepEqual(linguasDeLa('zh', 'it'), ['en']); assert.deepEqual(linguasDeLa('en', 'it'), []); assert.deepEqual(linguasDeLa('es', 'us'), ['en']); assert.deepEqual(linguasDeLa('fr', 'ca'), []); assert.deepEqual(linguasDeLa('zh', 'mundo'), []);
  for (const p of PAISES) for (const l of ['pt', 'zh', 'ar']) assert.ok(p.idiomas.includes(l) || linguasDeLa(l, p.id).length > 0, `${p.id} ${l}`);
});
test('as frases da outra língua chegam inteiras e avisam uma vez; o texto traz as duas, a do país primeiro', async () => {
  for (const [peca, faz] of [['acionar', f => f.textos.banco({ situacao: 'pagamento', valor: '3000元' })], ['caminho', f => f.relato.policia({ quem: 'eu', hoje: '24' })]]) {
    mudar('br'); let vezes = 0; assert.equal(daOutra(peca, 'zh', () => vezes++), null); for (let n = 0; n < 400 && !vezes; n++) await new Promise(r => setTimeout(r, 5)); assert.equal(vezes, 1); const pt = daOutra(peca, 'zh'); assert.equal(pt.sigla, 'pt');
    const { texto, papel } = emDuas([[pt.sigla, faz(pt)], ['zh', '你好']]); assert.match(texto, /^Português\n\n[^]*Peço que[^]*----------[^]*中文\n\n你好$/); assert.deepEqual(papel.map(p => p.atrs.lang), ['pt', 'zh']);
    mudar('cn'); assert.equal(daOutra(peca, 'zh'), null);
  }
  assert.equal(emDuas([['pt', 'Um texto.']]).texto, 'Um texto.', 'uma língua só sai sem título');
  for (const f of ['acionar.js', 'caminho.js']) assert.match(fs.readFileSync(new URL(f, import.meta.url), 'utf8'), /emDuas\(\[\.\.\.\(O \?/);
});
const hoje = new Date('2026-12-24T15:00:00Z'), dia = d => d.toISOString().slice(0, 10), le = (sigla, t) => entender(t, dia, hoje, sigla);
test('valor, dia e forma de pagamento são lidos nas 14 línguas', () => {
  const frases = {
    pt: ['ontem paguei R$ 300 por Pix em um golpe no Instagram.', 'R$ 300', 'pix'], en: ['Yesterday I paid $300 by card in a scam on Instagram', '$300', 'cartao'], es: ['Ayer pagué 300 pesos con tarjeta en una estafa en Instagram', '300 pesos', 'cartao'], fr: ['Hier, j’ai payé 300 € par carte dans une arnaque sur Instagram', '300 €', 'cartao'], de: ['Gestern habe ich 300 Euro per Überweisung bezahlt, auf Instagram', '300 Euro', 'transferencia'], ru: ['Вчера я заплатил 3000 рублей банковской картой, Instagram', '3000 рублей', 'cartao'], id: ['Kemarin saya bayar Rp 300.000 lewat transfer bank di Instagram', 'Rp 300.000', 'transferencia'], sw: ['Jana nililipa shilingi 3000 kwa kadi ya benki, Instagram', 'shilingi 3000', 'cartao'],
    zh: ['昨天我在Instagram上被骗了，用银行卡付了3000元。', '3000元', 'cartao'], ja: ['昨日、Instagramの詐欺で、クレジットカードで3万円を払いました。', '3万円', 'cartao'], bn: ['গতকাল Instagram-এ ক্রেডিট কার্ড দিয়ে ৩০০০ টাকা দিয়েছি', '৩০০০ টাকা', 'cartao'], ar: ['أمس دفعت 300 ريال ببطاقة بنكية على Instagram', '300 ريال', 'cartao'], hi: ['मैंने Instagram पर क्रेडिट कार्ड से ₹3000 दिए', '₹3000', 'cartao'], ur: ['میں نے Instagram پر کریڈٹ کارڈ سے 3000 روپے دیے', '3000 روپے', 'cartao']
  };
  for (const [l, [t, valor, meio]] of Object.entries(frases)) assert.deepEqual(le(l, t), { valor, meio, plataforma: 'instagram', ...(!['hi', 'ur'].includes(l) && { quando: '2026-12-23' }) }, l);
});
test('milhar separado por espaço sai inteiro, e pedaço de número não vira valor', () => {
  for (const e of [' ', '\u00a0', '\u202f']) { assert.equal(le('ru', `Вчера я заплатил 3${e}000 рублей`).valor, `3${e}000 рублей`); assert.equal(le('fr', `j’ai payé 12${e}500,50 euros`).valor, `12${e}500,50 euros`); assert.equal(le('fr', `€ 1${e}200${e}000`).valor, `€ 1${e}200${e}000`); }
  assert.equal(le('ru', 'я заплатил 3\u2009000 рублей').valor, undefined); assert.equal(le('pt', 'paguei 0,50 reais').valor, '0,50 reais'); assert.equal(le('zh', '付了0.5元').valor, '0.5元');
  assert.equal(le('es', 'pagué por transferencia').meio, 'transferencia'); assert.equal(le('ar', 'حوّلت المال').meio, 'transferencia');
});
test('o que tem dois sentidos não vira resposta', () => {
  assert.equal(le('de', 'Ich bin hier').quando, undefined, '"hier" em alemão é aqui'); assert.equal(le('hi', 'कल मैंने पैसे दिए').quando, undefined, 'ontem ou amanhã'); for (const t of ['paguei 2 vezes', 'moro na rua 300', 'I have 3 realistic options', 'tenho 300 amigos']) assert.equal(le('pt', t).valor, undefined, t);
  assert.equal(le('zh', '2026年12月23日转账5000块钱').quando, '2026年12月23日'); assert.equal(le('zh', '他的主页是https://example.com/abc，很可怕').endereco, 'https://example.com/abc');
});
