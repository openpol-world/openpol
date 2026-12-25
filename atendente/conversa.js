// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The page side of the conversation. Messages live only in this tab's memory: close it and they are gone.
import { eventos, encerra } from './pecas.js';
import { ENDERECO } from './endereco.js';

export const PRAZOS = Object.freeze({ primeira: 20_000, inteira: 60_000 });
const LETRAS = 1500;

export async function estaAberta({ endereco = ENDERECO, buscar = (...a) => fetch(...a), prazo = 4000, sala = 'aberto' } = {}) {
  if (!endereco) return false;
  try { const r = await buscar(`${endereco}/estado`, { signal: AbortSignal.timeout(prazo), credentials: 'omit', cache: 'no-store' }); return r.ok && (await r.json())[sala] === true; } catch { return false; }
}

/**
 * criarConversa({ lingua, pais, aoTexto, aoMostrar, aoAcabar, aoFalhar })
 *   aoTexto(pedaco, { tom, som })  a piece of what the AI says, always in whole sentences. With voice: the tone of the sentence and the number of the sound that says it (the `n` of aoSom)
 *   turnos                     the turns kept from before, [{ de: 'pessoa' | 'ia', texto, tela?, fones? }]: the conversation goes on from them. fones: true in any turn says that the phone numbers have already appeared in this conversation, even without the screen: with it NeoCOP never says goodbye
 *   passos: true               only in NeoCOP: the page knows how to lead sentence by sentence. `aoMostrar` then receives, between sentences, { lugar, vai, pagina }, { faz: 'expandir' | 'recolher' | 'fechar' | 'voltar' } or { faz: 'aba', aba }
 *   cenas: true                only in NeoCOP: the page knows how to project. `aoTexto` may receive { cena }, a name from the closed list (CENAS, in neocop.js), for the sentence that arrives
 *   aqui()                     only in NeoCOP: where the person is: { onde, painel: 'fechado' | 'aberto' | 'expandido', aba, abas, selecionou }
 *   querVoz()                  only in NeoCOP: return true to also ask for the sound of each sentence
 *   aoSom({ n, audio, falhou, modelo })  a sentence as sound (mp3 in base64), in the order of n. `falhou`: the voice stopped, and the text goes on. `modelo`: which voice model spoke
 *   aoMostrar(tela)            { perigo, quem, situacao, passo, contato: [ids] }: the page looks up the texts in the project's lists
 *   caminho                    '/conversa' (the Station) or '/neocop' (NeoCOP: his screen is { lugar, vai, pagina }, and the place is checked in neocop.js)
 *   aoAcabar({ motivo, cortes, custo })  'vez' (it is the person's turn), 'crianca' (whoever is speaking may be under 18), 'limite' or 'despedida' (NeoCOP said goodbye to idle talk): in the last three the conversation ended here
 *   aoFalhar({ codigo, texto, apagar })  show the safety screen. `texto` is the turn that was not answered; `apagar`: take off the screen what the AI has already said
 */
export function criarConversa({ endereco = ENDERECO, caminho = '/conversa', lingua, pais, buscar = (...a) => fetch(...a), prazos = PRAZOS, querVoz = () => false, aoSom = () => {}, passos = false, cenas = false, aqui = () => null, turnos: guardados = [], aoTexto = () => {}, aoMostrar = () => {}, aoAcabar = () => {}, aoFalhar = () => {} }) {
  // The turns the page kept, so the conversation goes on when the whole page changes. Only what has the shape of a turn gets in
  let turnos = (Array.isArray(guardados) ? guardados : []).filter(t => (t?.de === 'pessoa' || t?.de === 'ia') && typeof t.texto === 'string' && t.texto.trim()).map(t => ({ de: t.de, texto: t.texto.slice(0, LETRAS), ...(t.tela && typeof t.tela === 'object' && { tela: structuredClone(t.tela) }), ...(t.fones === true && { fones: true }) })), atual = null, encerrada = null;

  async function dizer(fala) {
    const texto = String(fala ?? '').trim(); if (!texto) return 'vazia';
    if (!endereco) { aoFalhar({ codigo: 'fechada', texto, apagar: false }); return 'falha'; }
    if (encerrada) { aoFalhar({ codigo: 'encerrada', texto, apagar: false }); return 'falha'; }
    if (texto.length > LETRAS) { aoFalhar({ codigo: 'longa', texto, apagar: false }); return 'falha'; }
    parar();
    const eu = atual = { para: new AbortController(), dito: '', tela: null }, minha = { de: 'pessoa', texto };
    turnos.push(minha);
    let demorou = false, fim = null; const estoura = () => { demorou = true; eu.para.abort(); };
    const inteira = setTimeout(estoura, prazos.inteira); let primeira = setTimeout(estoura, prazos.primeira);
    const falhar = codigo => { turnos = turnos.filter(t => t !== minha); aoFalhar({ codigo, texto, apagar: codigo === 'recusa' }); return 'falha'; };
    try {
      const lugar = aqui();
      const r = await buscar(`${endereco}${caminho}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lingua, pais, turnos, ...(querVoz() === true && { voz: true }), ...(passos && { passos: true }), ...(cenas && { cenas: true }), ...(lugar && { aqui: lugar }) }), signal: eu.para.signal, credentials: 'omit', referrerPolicy: 'origin', cache: 'no-store' });
      if (!r.ok || !r.body) { const x = await r.json().catch(() => null); if (atual !== eu) return 'parada'; return falhar(x?.erro ?? 'fora'); }
      for await (const e of eventos(r.body)) {
        if (atual !== eu) return 'parada';
        clearTimeout(primeira); primeira = null;
        if (e.tipo === 'texto') { eu.dito += e.texto; aoTexto(e.texto, { tom: e.tom, som: e.som, cena: e.cena }); }
        else if (e.tipo === 'tela') { eu.tela = e.tela; aoMostrar(e.tela); }
        else if (e.tipo === 'som') aoSom({ n: e.n, audio: e.audio, falhou: e.falhou === true, ...(typeof e.modelo === 'string' && { modelo: e.modelo }), ...(Number.isFinite(e.ms) && { ms: e.ms }) });
        else if (e.tipo === 'erro') return falhar(e.codigo ?? 'fora');
        else if (e.tipo === 'fim') { fim = { motivo: e.motivo, cortes: e.cortes ?? 0, ...(Number.isFinite(e.custo) && { custo: e.custo }) }; break; }
      }
      if (atual !== eu) return 'parada';
      if (!fim) return falhar('cortada');
      guardar(eu); if (fim.motivo !== 'vez') encerrada = fim.motivo; atual = null; aoAcabar(fim); return 'fim';
    } catch { return atual !== eu ? 'parada' : falhar(demorou ? 'demora' : 'rede'); }
    finally { clearTimeout(primeira); clearTimeout(inteira); if (atual === eu) atual = null; }
  }
  const guardar = x => { if (x.dito.trim()) turnos.push({ de: 'ia', texto: x.dito.trim().slice(0, LETRAS), ...(x.tela && { tela: x.tela }) }); };
  function parar() { if (!atual) return; const x = atual; atual = null; guardar(x); if (encerra(x.tela)) encerrada = 'crianca'; x.para.abort(); }
  return {
    dizer, parar,
    esquecer() { atual?.para.abort(); atual = null; turnos = []; encerrada = null; },
    lembrar(texto) { turnos.push({ de: 'ia', texto }); },
    get turnos() { return structuredClone(turnos); }, get encerrada() { return encerrada; }, get ocupada() { return !!atual; }
  };
}
