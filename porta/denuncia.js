// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The Report tab, assembled: the words of denuncia.<code>.js with what does not change from one language to another.
// It is only a simulation. Nothing written there leaves the device: no AI, no voice and no microphone, even with the server on (denuncia.test.js proves it).
import P from './denuncia.pt.js';

// aneis: the rings of the hive that light up. Each case has its own drawing, and the count is 1 in the center plus 6 per ring. dia: when the answer comes. antes: there may be danger, and the phone numbers come first
// aberta: the lock that does not turn (0, 1 or 2). The case ends open, and the screen says nobody dropped it
const CASOS = { golpe: { aneis: [1, 6], quem: 'policia', dia: 4 }, crime: { aneis: [1, 3, 6], quem: 'rio', dia: 6 }, ameaca: { aneis: [1, 4], quem: 'policia', dia: 3, antes: 'perigo' }, trabalho: { aneis: [1, 2, 5], quem: 'trabalho', dia: 5 }, animal: { aneis: [1, 5], quem: 'animal', dia: 2 },
  racismo: { aneis: [1, 4, 6], quem: 'promotoria', dia: 5 }, mulher: { aneis: [1, 3], quem: 'policia', dia: 2, antes: 'mulher' }, justica: { aneis: [1, 3, 5, 6], quem: 'corregedoria', dia: 7, aberta: 1 }, preso: { aneis: [1, 2, 3, 6], quem: 'trabalho', dia: 4, antes: 'perigo' }, autoridade: { aneis: [1, 2, 4, 6], quem: 'promotoria', dia: 9, aberta: 1 }, desastre: { aneis: [1, 3, 4, 6], quem: 'openpol', dia: 2 } };
/** The cases the AI opens by itself, in order. None of them asks for the phone numbers first: only the person chooses that */
export const SOZINHA = ['desastre', 'animal', 'racismo'];
// In Spanish, 43 recalls people who really disappeared. There, the scam has another drawing
const ANEIS_DA_LINGUA = { es: { golpe: [1, 2, 6] } };
/** How many accounts the case brings together: 1 in the centre and 6 per turn of each ring */
export const relatosDe = c => 1 + 6 * (c.aneis ?? [1]).reduce((a, b) => a + b, 0);
// Channels in Brazil that are not in modulos/: work and animals. They came from a summary of the official pages, with a second reading by the Review front
const TRABALHO = 'https://www.gov.br/pt-br/servicos/realizar-denuncia-trabalhista';
const MAIS = { br: [
  { id: 'trabalho', para: ['denuncia'], link: 'https://denuncia.sit.trabalho.gov.br/', fonte: TRABALHO, conferido: '2026-12-25' },
  { id: 'trabalho-escravo', para: ['denuncia'], link: 'https://ipetrabalhoescravo.trabalho.gov.br/', fonte: TRABALHO, conferido: '2026-12-25' },
  { id: 'animais', para: ['denuncia'], fonte: 'https://www.agenciasp.sp.gov.br/presenciou-uma-violencia-contra-animais-saiba-como-denunciar/', conferido: '2026-12-25' }
] };
// In languages where the sentence goes on after the colon, the fact starts in lower case. Not in German; in the others, the letter does not change
const MINUSCULA = ['pt', 'en', 'es', 'fr', 'ru', 'id', 'sw'];
/** "This is {nome:Nina}, ..." becomes pieces: what is text stays, and [words, what they give away] becomes a golden bar. The order is that of each language */
const pedacos = relato => relato.split(/(\{\w+:[^}]*\})/).filter(Boolean).map(p => { const m = p.match(/^\{(\w+):([^}]*)\}$/); return m ? [m[2], m[1]] : p; });
/** Joins the words of a language with the facts */
export const montar = P => ({ ...P,
  tirou: { ...P.tirou, texto: (l, fato) => P.tirou.texto(l, MINUSCULA.includes(P.sigla) ? fato[0].toLowerCase() + fato.slice(1) : fato) },
  canais: { ...P.canais, assuntos: [[P.canais.golpe, ['denuncia', 'golpe', 'boletim']], [P.canais.violencia, ['mulher', 'direitos']]] },
  mais: Object.fromEntries(Object.entries(MAIS).map(([pais, l]) => [pais, l.map(c => ({ ...c, ...P.mais[c.id] }))])),
  // A language that does not have the three locks yet keeps the earlier story, with the cases it already has
  casos: Object.fromEntries(Object.entries(CASOS).filter(([id]) => P.casos[id]).map(([id, { quem, ...c }]) => { c.aneis = ANEIS_DA_LINGUA[P.sigla]?.[id] ?? c.aneis; const t = P.casos[id], [destino, entrega] = P.chega[quem]; return [id, { ...t, ...c, relato: pedacos(t.relato), separa: ['fato', 'nao', 'opiniao'].map((q, i) => [q, t.separa[i]]), destino, entrega: entrega(relatosDe(c)) }]; }))
});
export default montar(P);
