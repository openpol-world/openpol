// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Whoever is afraid presses a button. A number that only appears inside a sentence has to be read, kept in the head and dialed.
import { test } from 'node:test'; import assert from 'node:assert/strict';
import { PAISES, MUNDO, juntar, todosDe, chegar, pais } from './indice.js'; import { validar } from './validar.js'; import { PAPEIS } from './papeis.js'; import { paraVoz } from '../conversar/regras.js';
const so = t => t.replace(/[^\d*#]/g, '');
// What stays in the sentence, and why. A new number came in? Make it a contact. Only what the button already solves comes here
const NA_FRASE = {
  'O botão ao lado chama o mesmo lugar': ['gb 112', 'ke 112', 'ug 112', 'ie 999', 'bs 919', 'fr 18', 'de 08001110222', 'de 116123', 'in 18008914416'],
  'É para escrever, não para ligar': ['pt 3060', 'us 88788', 'es 600000016', 'br 61996110100', 'br 5561996110100', 'fr 114', 'fr 33700']
};
// Hours, days, ages, deadlines and amounts are not phone numbers
const semMedida = t => t.replace(/\d{1,2}\/\d{1,2}\/\d{4}/g, ' ').replace(/\d{1,2}h(\d{2})?/g, ' ').replace(/\b(De )?\d+ (a \d+ )?(anos|horas|dias|tipos|países|de \p{L}+)/gu, ' ').replace(/opção \d|Tecle \d|primeiras \d+/g, ' ').replace(/Linha da criança \d+/g, ' ').replace(/país(es)? são \d+/g, ' ');
const numerosDe = t => [...semMedida(t).matchAll(/[*#+]?\(?\d[\d()]*(?:[ -][\d()]*\d)*/g)].map(m => so(m[0])).filter(n => n.length >= 2);
test('todo telefone escrito numa frase tem o seu botão no mesmo país, ou um motivo', () => {
  const pode = new Set(Object.values(NA_FRASE).flat()), usados = new Set(); let vistos = 0;
  for (const m of PAISES) {
    const botoes = new Set(m.portas.filter(p => p.numero).map(p => so(p.numero)));
    for (const p of m.portas) for (const campo of ['nome', 'como', 'alcance', 'prazo', 'quando']) for (const t of [p[campo], p.en?.[campo]]) for (const n of numerosDe((t ?? '').replace(/\d+ January \d{4}/g, ' ').replace(/\b(1[0-2]|[1-9])(:\d\d)? ?(am|pm)\b|\b(\d+ hours|option \d|Press \d|18 kinds|\d+ (working |business )?days)/g, ' ').replace(/\b\d+ (to|and) \d+( years)?|\b(under|over|aged?|than) \d+|\d+ (December|January|years)|\d+-year/g, ' '))) {
      vistos++; const chave = `${m.id} ${n}`; if (pode.has(chave)) usados.add(chave); assert.ok(botoes.has(n) || pode.has(chave), `${m.id} ${p.id} ${campo}: "${t}" manda discar ${n}, e não há botão`);
    }
  }
  assert.ok(vistos > 80, String(vistos)); assert.deepEqual([...pode].filter(x => !usados.has(x)), [], 'motivo sem frase: tire da lista');
});
test('o segundo número vem logo depois do primeiro, no mesmo assunto, com nome, fonte e dia', () => {
  let n = 0; for (const m of PAISES) for (const p of m.portas) if (p.papel) {
    n++; assert.ok(Object.hasOwn(PAPEIS, p.papel) && !Object.hasOwn(PAPEIS, p.id), `${m.id} ${p.id}`); assert.ok(p.conferido >= '2026-12-26', `${m.id} ${p.id}`);
    const c = juntar(m.id, [p.papel]), i = c.findIndex(x => x.nome === p.nome && x.numero === p.numero); assert.ok(i > 0, `${m.id} ${p.id}`); assert.ok(c[i].outro && !c[0].outro); assert.deepEqual(c[i].ids, [p.papel]); assert.equal(todosDe(m.id, p.papel)[0], chegar(m.id, p.papel));
    assert.ok((p.numero ?? p.link) !== (c[0].numero ?? c[0].link) && (p.alcance || p.prazo !== c[0].prazo || p.nome !== c[0].nome || p.id.endsWith('-outro')), `${m.id} ${p.id}: a pessoa precisa saber quando usar este`);
  }
  assert.ok(n >= 20, String(n)); assert.deepEqual(todosDe('br', 'policia').map(p => p.numero), ['190']); assert.equal(todosDe('mundo', 'policia').length, 1);
});
test('os países da lista de 26/12: o que a pessoa vê, na ordem', () => {
  const ve = (id, ...ids) => juntar(id, ids).map(c => c.numero ?? c.link);
  assert.deepEqual(ve('vu', 'policia', 'ambulancia'), ['111', '1111', '115', '112']); assert.deepEqual(ve('tj', 'policia'), ['102', '02']); assert.deepEqual(ve('gd', 'ambulancia'), ['434', '724', '774']);
  assert.deepEqual(ve('ua', 'crianca'), ['0 800 500 225', '116 111']); assert.deepEqual(ve('uy', 'escuta', 'crianca'), ['*0767', '0800 0767', '0800 5050', '*5050']); assert.deepEqual(ve('tg', 'policia'), ['117', '161']);
  assert.deepEqual(ve('ad', 'ambulancia'), ['116']); assert.deepEqual(ve('ca', 'escuta', 'golpe'), ['988', '1-888-495-8501']); assert.deepEqual(ve('fr', 'policia', 'ambulancia'), ['17', '112', '15', 'https://www.info.urgence114.fr/']);
  assert.deepEqual(ve('ar', 'policia', 'ambulancia', 'escuta', 'mulher'), ['911', '107', '0800 345 1435', '135', '144', '137']); assert.deepEqual(ve('jo', 'policia', 'ambulancia'), ['911', '193']); assert.deepEqual(ve('bi', 'policia'), ['112', '113', '117']); assert.deepEqual(ve('td', 'policia'), ['117', '2020']); assert.deepEqual(ve('tg', 'ambulancia'), ['119', '8200']); assert.deepEqual(ve('jp', 'golpe'), ['#9110', '188']);
  for (const [id, numero] of Object.entries({ sg: '1799', my: '997', th: '1441', ph: '1326', kr: '1394', cn: '96110', nl: '088-786 7372', nz: '0508 638 723' })) assert.equal(ve(id, 'golpe')[0], numero, id);
  assert.ok(ve('pt', 'golpe').includes('800 219 090')); assert.ok(ve('pt', 'golpe')[0].startsWith('https://'));
});
test('o aviso diz de quem é cada número', () => {
  assert.deepEqual(juntar('ar', ['policia', 'ambulancia']).map(c => c.ids), [['policia', 'ambulancia'], ['ambulancia']]); for (const l of ['pt', 'en']) { assert.match(juntar('ar', ['ambulancia'], l)[1].alcance, /Buenos Aires/); assert.match(juntar('vu', ['policia'], l)[1].alcance, /Vodafone/); assert.match(juntar('jp', ['golpe'], l)[1].prazo, /29.*3/); }
});
test('na voz, o segundo número não tira a vez de outro assunto', () => {
  const v = (id, ...ids) => paraVoz(juntar(id, ids)).map(c => c.numero); assert.deepEqual(v('vu', 'policia', 'ambulancia', 'escuta'), ['111', '1111', '115', '112', undefined]); assert.ok(v('uy', 'policia', 'escuta').includes('0800 0767')); assert.equal(v('br', 'policia', 'ambulancia', 'escuta', 'mulher').length, 3);
});
test('um segundo número sem o primeiro não passa', () => {
  const mexe = (id, faz) => { const m = structuredClone(pais(id)); faz(m); return validar(m).vale; }; assert.ok(mexe('vu', () => {}));
  assert.equal(mexe('vu', m => { m.portas = m.portas.filter(p => p.id !== 'ambulancia'); }), false); assert.equal(mexe('vu', m => { m.portas[1].papel = 'nao-existe'; }), false); assert.ok(MUNDO.portas.every(p => !p.papel));
});
