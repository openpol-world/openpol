// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Tests of the voice with a fake browser.
import test from 'node:test'; import assert from 'node:assert/strict';
import { criarVoz, ondeOuve, escolherVoz } from './voz.js';

const VOZES = [{ lang: 'en-US', localService: true, name: 'en' }, { lang: 'pt-PT', localService: true, name: 'pt' }, { lang: 'pt-BR', localService: false, name: 'fora' }, { lang: 'pt_BR', localService: true, name: 'br' }];
function navegador({ disponivel = 'available', vozes = VOZES, ouvido = true, boca = true } = {}) {
  const g = { ouvidos: [], ditas: [], cortes: 0 };
  if (ouvido) { g.SpeechRecognition = class { constructor() { g.ouvidos.push(this); } start() { this.ligado = true; } abort() { this.ligado = false; } }; if (disponivel) g.SpeechRecognition.available = async o => { g.pergunta = o; return disponivel; }; }
  if (boca) { g.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } }; g.speechSynthesis = { getVoices: () => vozes, speak: u => { if (u.text) g.ditas.push(u); }, cancel: () => { g.cortes++; } }; }
  g.ouvir = (t, isFinal = true) => { const r = g.ouvidos.at(-1); r.onresult({ results: [].concat(t).map(x => Object.assign([{ transcript: x }], { isFinal })) }); }; return g;
}
const criar = (g, mais) => { const v = [], voz = criarVoz({ lingua: 'pt', global: g, aoEstado: e => v.push(e), aoOuvir: t => v.push(['ouviu', t]), aoInterromper: () => v.push('interrompeu'), aoFalhar: c => v.push(['falhou', c]), ...mais }); return { voz, v }; };
const relogio = t => { t.mock.timers.enable({ apis: ['setTimeout'] }); return n => t.mock.timers.tick(n); };

test('a volta inteira: ouve, pensa, fala frase por frase, ouve de novo', async t => {
  const anda = relogio(t), g = navegador(), { voz, v } = criar(g); await voz.comecar(); assert.equal(g.ouvidos[0].processLocally, true); assert.equal(g.ouvidos[0].lang, 'pt-BR'); assert.deepEqual(g.pergunta, { langs: ['pt-BR'], processLocally: true });
  g.ouvir('caí num', false); anda(1000); g.ouvir('caí num golpe'); anda(1799); assert.equal(voz.estado, 'ouvindo'); anda(1); assert.deepEqual(v, ['ouvindo', 'pensando', ['ouviu', 'caí num golpe']]); assert.equal(g.ouvidos[0].ligado, false);
  voz.chegou('Sinto mui'); assert.equal(g.ditas.length, 0); voz.chegou('to. A culpa não é sua. Respi'); assert.equal(voz.estado, 'falando'); assert.deepEqual(g.ditas.map(u => u.text), ['Sinto muito.']); assert.equal(g.ditas[0].voice.name, 'br'); g.ditas[0].onend(); assert.equal(g.ditas[1].text, 'A culpa não é sua.'); g.ditas[1].onend(); assert.equal(voz.estado, 'falando');
  voz.acabou(); assert.equal(g.ditas[2].text, 'Respi'); g.ditas[2].onend(); assert.equal(voz.estado, 'ouvindo'); assert.equal(g.ouvidos.at(-1).ligado, true);
});
test('sem licença, nenhum som sai do aparelho; com licença, sai', async () => {
  for (const disponivel of ['downloadable', 'unavailable', null]) { const g = navegador({ disponivel }), { voz, v } = criar(g); await voz.comecar(); assert.equal(g.ouvidos.length, 0); assert.deepEqual(v, [['falhou', 'sem-licenca']]); assert.equal(voz.estado, 'parada'); }
  const g = navegador({ disponivel: null }), { voz } = criar(g, { licenca: true }); await voz.comecar(); assert.equal(g.ouvidos.length, 1); assert.equal(g.ouvidos[0].processLocally, undefined);
  assert.equal(await ondeOuve('pt', navegador()), 'aparelho'); assert.equal(await ondeOuve('pt', navegador({ disponivel: null })), 'empresa'); assert.equal(await ondeOuve('pt', {}), 'nao');
});
test('sem microfone no navegador, a pessoa digita e a IA ainda fala', async () => {
  const g = navegador({ ouvido: false }), { voz, v } = criar(g); await voz.comecar(); assert.deepEqual(v, [['falhou', 'sem-ouvido']]); voz.chegou('Oi. '); voz.acabou(); assert.equal(g.ditas[0].text, 'Oi.'); g.ditas[0].onend(); assert.equal(voz.estado, 'parada'); assert.equal(voz.podeOuvir, false); assert.equal(voz.podeFalar, true);
});
test('sem voz para a língua, só texto: nunca uma voz de outra língua', async t => {
  const anda = relogio(t); for (const o of [{ boca: false }, { vozes: [VOZES[0]] }, { vozes: [VOZES[2]] }, { vozes: [] }]) { const g = navegador(o), { voz } = criar(g); await voz.comecar(); g.ouvir('oi'); anda(1800); voz.chegou('Olá. '); assert.equal(voz.podeFalar, false); voz.acabou(); assert.equal(g.ditas.length, 0); assert.equal(voz.estado, 'ouvindo'); }
  assert.equal(escolherVoz([VOZES[2]], 'pt', true).name, 'fora'); assert.equal(escolherVoz(VOZES, 'pt').name, 'br'); assert.equal(escolherVoz(VOZES, 'ja'), null);
});
test('o toque cala na hora e volta a ouvir', async t => {
  const anda = relogio(t), g = navegador(), { voz, v } = criar(g); await voz.comecar(); g.ouvir('oi'); anda(1800); voz.chegou('Uma frase. Outra frase. '); const cortes = g.cortes; voz.calar(); assert.equal(g.cortes, cortes + 1); assert.deepEqual(v.slice(-2), ['interrompeu', 'ouvindo']); g.ditas[0].onend(); assert.equal(g.ditas.length, 1);
});
test('falar por cima da IA também cala; a nossa própria voz no microfone, não', async t => {
  const anda = relogio(t), g = navegador(), { voz, v } = criar(g); await voz.comecar(); g.ouvir('oi'); anda(1800); voz.chegou('A culpa é de quem enganou você. '); assert.equal(g.ouvidos.length, 2);
  g.ouvir('a culpa é de quem'); g.ouvir('hum', false); assert.equal(voz.estado, 'falando'); g.ouvir(['a culpa é de quem', 'espera ele está aqui']); assert.equal(voz.estado, 'ouvindo'); assert.ok(v.includes('interrompeu')); anda(1800); assert.deepEqual(v.at(-1), ['ouviu', 'espera ele está aqui']);
  const h = navegador(), b = criar(h, { porCima: false }); await b.voz.comecar(); h.ouvir('oi'); anda(1800); b.voz.chegou('Oi. '); assert.equal(h.ouvidos.length, 1);
});
test('microfone negado não vira laço; o silêncio longo avisa e para', async t => {
  const anda = relogio(t); for (const [error, codigo] of [['not-allowed', 'microfone'], ['network', 'rede'], ['language-not-supported', 'lingua']]) { const g = navegador(), { voz, v } = criar(g); await voz.comecar(); const r = g.ouvidos[0]; r.onerror({ error }); r.onend(); anda(9999); assert.equal(g.ouvidos.length, 1); assert.deepEqual(v.at(-1), ['falhou', codigo]); assert.equal(voz.estado, 'parada'); }
  const g = navegador(), { voz, v } = criar(g); await voz.comecar(); for (let i = 0; i < 5; i++) { g.ouvidos.at(-1).onerror({ error: 'no-speech' }); g.ouvidos.at(-1).onend(); anda(250); } assert.deepEqual(v.at(-1), ['falhou', 'silencio']); assert.equal(g.ouvidos.length, 5); await voz.comecar(); assert.equal(voz.estado, 'ouvindo');
});
test('o navegador desligou o ouvido no meio: o que já foi dito não se perde', async t => { relogio(t); const g = navegador(), { voz, v } = criar(g); await voz.comecar(); g.ouvir('meu irmão', false); g.ouvidos[0].onend(); assert.deepEqual(v.at(-1), ['ouviu', 'meu irmão']); assert.equal(voz.estado, 'pensando'); });
test('a voz que esquece de avisar que acabou não prende a conversa', async t => { const anda = relogio(t), g = navegador(), { voz } = criar(g); await voz.comecar(); g.ouvir('oi'); anda(1800); voz.chegou('Um. Dois. '); anda(4600); assert.equal(g.ditas[1]?.text, 'Dois.'); });
test('conversa encerrada: fala o que falta e não volta a ouvir', async t => { const anda = relogio(t), g = navegador(), { voz } = criar(g); await voz.comecar(); g.ouvir('oi'); anda(1800); voz.chegou('Fim. '); voz.acabou({ continua: false }); g.ditas[0].onend(); assert.equal(voz.estado, 'parada'); });
test('parar apaga tudo, mesmo antes de o microfone abrir', async () => { const g = navegador(), { voz } = criar(g), a = voz.comecar(), b = voz.comecar(); voz.parar(); await a; await b; assert.equal(g.ouvidos.length, 0); assert.equal(voz.estado, 'parada'); });
