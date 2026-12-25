// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Tests the "country still missing" sentence: right name and article, and silence when we have the country.
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { fraseQueFalta, siglaDoFuso, SIGLAS } from './falta.js'; import { PAISES } from '../modulos/indice.js'; import pt from './falta.pt.js'; import en from './falta.en.js';
const temos = new Set(PAISES.map(p => p.id)), seFalta = (id, frase) => temos.has(id) ? null : frase, diz = fuso => fraseQueFalta(fuso, 'mundo'), nome = (l, s) => new Intl.DisplayNames(l, { type: 'region' }).of(s);

test('o país vem do fuso, com o artigo certo', () => {
  assert.equal(diz('America/Montevideo'), seFalta('uy', 'Falta o Uruguai. Ajude a achar os números certos.')); assert.equal(diz('Europe/Athens'), seFalta('gr', 'Falta a Grécia. Ajude a achar os números certos.'));
  assert.equal(pt.frase('PH', nome('pt', 'PH')), 'Faltam as Filipinas. Ajude a achar os números certos.'); assert.equal(pt.frase('NL', nome('pt', 'NL')), 'Faltam os Países Baixos. Ajude a achar os números certos.'); assert.equal(diz('Europe/Andorra'), seFalta('ad', 'Falta Andorra. Ajude a achar os números certos.'));
  assert.equal(en.frase('CL', nome('en', 'CL')), 'Chile is missing. Help us find the right numbers.'); assert.equal(en.frase('PH', nome('en', 'PH')), 'The Philippines is missing. Help us find the right numbers.');
});
test('quem já tem país na lista, por fuso ou por escolha, não vê a frase', () => { for (const p of PAISES) for (const f of p.fusos) assert.equal(diz(f), null, f); assert.equal(fraseQueFalta('America/Montevideo', 'ar'), null); });
test('sem país certo, a frase é geral; sem lugar nenhum, não há frase', () => { assert.equal(siglaDoFuso('Asia/Taipei'), null); for (const f of ['Asia/Taipei', 'America/Puerto_Rico', 'Europe/Lugar_Novo']) assert.equal(diz(f), pt.geral); for (const f of ['UTC', 'Etc/GMT+3', undefined]) assert.equal(fraseQueFalta(f ?? 'UTC', 'mundo'), null); });
test('cada país da lista tem nome nas duas línguas, sem parêntese nem sobra', () => {
  assert.equal(new Set(SIGLAS).size, SIGLAS.length); for (const s of SIGLAS) { assert.match(pt.frase(s, nome('pt', s)), /^Faltam? [^()]+\. Ajude a achar os números certos\.$/, s); assert.match(en.frase(s, nome('en', s)), /^[^()]+ is missing\. Help us find the right numbers\.$/, s); }
});
test('nada é pedido nem enviado para saber o país', () => assert.doesNotMatch(fs.readFileSync(new URL('falta.js', import.meta.url), 'utf8'), /fetch|geolocation|XMLHttp|sendBeacon|https?:/));
test('no Windows, o nome do país vem com a língua; na dúvida, silêncio, porque a tela pergunta', () => {
  assert.equal(fraseQueFalta('Africa/Lagos', 'mundo', ['pt-AO', 'pt']), seFalta('ao', 'Falta Angola. Ajude a achar os números certos.')); assert.equal(fraseQueFalta('Europe/Berlin', 'mundo', ['sv-SE']), seFalta('se', 'Falta a Suécia. Ajude a achar os números certos.'));
  assert.equal(fraseQueFalta('Asia/Shanghai', 'mundo', ['zh-HK']), pt.geral); for (const l of [[], ['en-US'], ['it-IT']]) assert.equal(fraseQueFalta('Europe/Berlin', 'mundo', l), null);
});
test('no SOS só há o que protege: o convite para achar telefones mora nas outras telas', async () => {
  const fs = await import('node:fs'), ler = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8'); assert.doesNotMatch(ler('sos.js'), /falta\.js|casa\/#de1|sc-ajudar/); assert.match(ler('cartoes.js'), /export const oQueFalta[^\n]+casa\/#de1/);
});
