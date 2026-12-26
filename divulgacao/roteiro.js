// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What each video and image shows. The sentences are in textos.<sigla>.js; the images for each sentence come from the film.
export const palavras = (texto, lingua) => [...new Intl.Segmenter(lingua, { granularity: 'word' }).segment(texto.replaceAll('|', ''))].filter(x => x.isWordLike).length;
export const SEM_FALA = { escuro: 2, luzes: 2.4 };
export const EXEMPLOS = ['hospital', 'professora', 'seuVideo', 'emprego', 'telas', 'sozinho'];
export const ler = (frase, lingua) => 2 + .4 * palavras([frase].flat().join(' '), lingua);

export const FORMATOS = {
  'em-pe': { l: 1080, a: 1920, x: 130, topo: 480, alto: 640, seis: 350, corpo: 108, pe: 1235, centro: 800 },
  'retrato': { l: 1080, a: 1350, x: 90, topo: 235, alto: 560, seis: 130, corpo: 100, pe: 862, centro: 600 },
  'deitado': { l: 1920, a: 1080, x: 260, topo: 250, alto: 430, seis: 130, corpo: 104, pe: 700, centro: 440, imagens: false },
  'previa': { l: 1200, a: 630, x: 90, topo: 100, alto: 380, seis: 80, corpo: 150, pe: 0, centro: 0, avulso: true },
  'capa-do-filme': { l: 1800, a: 945, x: 150, topo: 150, alto: 570, seis: 120, corpo: 220, pe: 0, centro: 0, avulso: true }
};
export const VIDEOS = {
  'video-15': { dura: 15, ate: 18, fim: 4.5, cenas: ['mandam', 'ia'], opcional: ['ia'] },
  'video-30': { dura: 30, ate: 34, fim: 4.5, cenas: ['mudou', 'hospital', 'pacto', 'nunca', 'nosso', 'bilhoes'], opcional: ['bilhoes', 'mudou'] },
  'video-60': { dura: 60, fim: 6, cenas: ['mudou', 'hospital', 'professora', 'governos', 'poucos', 'quem', 'pacto', 'nunca', 'nosso', 'ia', 'ainda', 'construir'], opcional: ['ia', 'governos', 'mudou'] },
  'quem-voce-chama': { dura: 29, ate: 34, fim: 4.5, cenas: ['seuVideo', 'emprego', 'quemChama', 'escuro', 'atacou'], formatos: ['em-pe'] },
  '03h12': { dura: 24, ate: 29, fim: 4.5, cenas: ['telas', 'sozinho', 'seNao', 'luzes', 'construir'], formatos: ['em-pe'] },
  'falta-voce': { dura: 18, ate: 23, fim: 4.5, cenas: ['voceSabe', 'construtores', 'faltaVoce'], formatos: ['em-pe'] }
};
export const CASO = { dura: 48, ate: 59, fim: 4.5, cenas: ['gancho', 'virada', 'fatos', 'como', 'proteja', 'sozinha', 'todos', 'aindaVamos'], formatos: ['em-pe'] };
export const CINEMA = { dura: 60, ate: 74, folga: .7, fim: 4.5, cenas: ['gancho', 'virada', 'fatos', 'como', 'proteja', 'sozinha', 'revela', 'tambem', 'atacou'], formatos: ['em-pe'],
  clipes: { gancho: ['sala', 'chamada'], virada: ['parados'], fatos: ['janelas'], como: ['rosto'], proteja: ['telefone'], sozinha: ['cadeira'], revela: ['some'] } };
export const eCinema = nome => nome.endsWith('-cinema'), casoDe = nome => nome.replace(/-cinema$/, ''), molde = nome => VIDEOS[nome] ?? (eCinema(nome) ? CINEMA : CASO);
export const REAIS = CASO.cenas.slice(0, 6);
export const trecho = (cena, d) => { const nomes = CINEMA.clipes[cena.cena], cada = cena.dura / nomes.length, i = Math.max(0, Math.min(nomes.length - 1, Math.floor(d / cada))); return { nome: nomes[i], cada, t: Math.max(0, d - i * cada) }; };
export const cortes = lista => lista.flatMap(c => { const n = CINEMA.clipes[c.cena]?.length ?? 1; return Array.from({ length: n }, (_, i) => c.ini + c.dura / n * i); }).filter(t => t > 0);
export const comCaso = (T, caso, sigla) => { const c = caso.textos[sigla]; return { ...T, frases: { ...T.frases, ...Object.fromEntries([...REAIS, 'revela'].map(n => [n, c[n]])) }, quando: c.quando, fonte: c.fonte, ajustes: caso.clipes ?? {} }; };
export const falta = x => Object.keys(x).filter(k => !x[k]?.length);
export const soCinema = (x, caso, reserva = {}) => { const v = k => x[k]?.length ? x[k] : reserva[k]?.en ?? ''; return { lingua: x.lingua, final: x.final, realComIA: v('realComIA'), quando: v('quando'), fonte: v('fonte'), ajustes: caso.clipes ?? {}, frases: Object.fromEntries(CINEMA.cenas.map(c => [c, v(c)])) }; };
/** In each link preview: the page, the scene and the second */
export const PREVIAS = { inicio: ['ia', 5], para: ['faltaVoce', 5], plano: ['construir', 5], doar: ['luzes', 2.4], casa: ['nosso', 5], anonimos: ['ia', 5], contatos: ['proteja', 3], perguntas: ['ia', 5], oficial: ['proteja', 3],
  casos: ['proteja', 3], carceragem: ['luzes', 2.4], laboratorio: ['ia', 5], entregue: ['todos', 5], amanha: ['ainda', 4], imprensa: ['nosso', 5], agentes: null }; // the one of the Agents is the woman at gate 7, and not the planet
/** In each picture: the scene of the film and the second at which it is taken */
export const IMAGENS = { 'a-maior-ia': ['ia', 5], 'atacou-um': ['todos', 5], 'poucos-controlam': ['poucos', 5], 'o-pacto': ['pacto', 3.4], 'esta-nascendo': ['ainda', 4] };

export function tempos(video, T, vozes = {}) {
  const { dura, cenas, opcional = [] } = molde(video), fim = Math.max(molde(video).fim, ler(T.final, T.lingua), vozes.final ? vozes.final + .7 : 0); let lista = [...cenas]; const tempo = c => Math.max(SEM_FALA[c] ?? ler(T.frases[c], T.lingua) + (molde(video).folga ?? 0), vozes[c] ? vozes[c] + .7 : 0), soma = () => lista.reduce((s, c) => s + tempo(c), 0);
  for (const c of opcional) if (soma() + fim > dura) lista = lista.filter(x => x !== c);
  let t = 0; const saida = lista.map(c => { const d = tempo(c), x = { cena: c, ini: t, dura: d }; t += d; return x; });
  return [...saida, { cena: 'final', ini: t, dura: Math.max(fim, dura - t) }];
}
