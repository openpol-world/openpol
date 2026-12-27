// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's trade: everything the site says, in Portuguese, with each passage tied to the place it opens.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { LUGARES } from './neocop.js'; import { numerosDe } from './pecas.js'; import { CASOS } from '../chamado/abrem.js';

const casa = path.join(import.meta.dirname, '..'), MARCA = '// Made by atendente/saber.mjs from the site. Do not edit: change the text on the site and run node atendente/saber.mjs.';
const traz = async f => { const m = await import(pathToFileURL(path.join(casa, f))); return m.default ?? { ...m }; };

/** The reading pages, in the order NeoCOP studies them, and the place each one opens. Videos is left out: it is only a list of files to download. So is the interview: it is long, every answer would pay for it, and he opens the page. */
const PAGINAS = [['', 'inicio'], ['manifesto/', 'manifesto'], ['anonimos/', 'anonimos'], ['ia/', 'ia'], ['plano/', 'plano'], ['cargos/', 'cargos'], ['casa/', 'casa'], ['para/', 'para'], ['doar/', 'doar'], ['perguntas/', 'perguntas'], ['imprensa/', 'imprensa'], ['oficial/', 'oficial'], ['privacidade/', 'privacidade'], ['contatos/', 'contatos'], ['voz/abertura/', null],
  // The cases: the list, one file per case, and what may still come. Only the opening of the Lockup goes in: the solution is for whoever does the questioning
  ['casos/', 'casos'], ...Array.from({ length: CASOS }, (_, i) => [`casos/${String(i + 1).padStart(3, '0')}/`, 'casos']), ['amanha/', 'amanha'], ['agentes/', 'agentes'], ['entregue/', 'entregue'], ['carceragem/', 'carceragem'], ['carceragem/laboratorio/', 'carceragem'], ['carceragem/cela-01/', 'carceragem']];
/** What the pages write on the spot, with their own program: [file, place, keys that go in (all of them, if it does not say)] */
const ESCRITO_NA_HORA = [
  ['chamado/textos.pt.js', { inicio: 'inicio', plano: 'plano', doar: 'doar', casa: 'casa' }], ['chamado/publicos.pt.js', 'para'], ['chamado/frentes.pt.js', 'casa'], ['chamado/recursos.pt.js', 'doar'],
  ['chamado/horas.pt.js', 'doar'], ['chamado/membro.pt.js', 'doar#dinheiro'], ['chamado/mais.pt.js', { anonimos: 'anonimos', contatos: 'contatos', levar: 'videos', doacao: 'doar#dinheiro' }], ['chamado/tudo.pt.js', 'cargos'], ['chamado/cargos.pt.js', 'cargos'], ['forja/nascer.pt.js', 'ia#como']
];
const SALAS = [
  ['porta', 'delegacia', 'A Delegacia', ['porta/textos.pt.js'], 'A Delegacia abre com duas opções, "Comigo" e "Meu negócio", e o botão "Denúncia". A Denúncia é uma simulação: nada do que se escreve ali sai do aparelho, nenhuma denúncia é feita, e ela mostra os canais oficiais para denunciar hoje. O botão "Estou em perigo" fica na barra do alto, ao lado do "Sair rápido", e leva aos telefones e ao que fazer. A pessoa conta o que houve ou escolhe um caso, e vê uma simulação de como a OpenPOL vai agir. A OpenPOL ainda não atende casos. Aqui está o que a sala escreve.'],
  ['porta', 'delegacia', 'Os primeiros passos em cada situação', ['porta/sos.pt.js'], 'A tela dos primeiros passos, dentro da Delegacia. Aqui está o que ela escreve.'],
  ['porta', 'sos', 'O caminho da criança', ['porta/caminho.pt.js'], 'Não é demonstração: é ajuda de verdade, com passos prontos, sem IA, para quem tem menos de 18 anos ou para o adulto que quer ajudar. Abre-se pela tela dos telefones. O NeoCOP não aparece nele: explica o que é e abre sos. Os passos, a pessoa segue lá.'], ['ponte', 'negocio', 'O Gabinete de Crise', ['ponte/textos.pt.js']], ['central', 'central', 'A Central', ['central/textos.pt.js']],
  ['academia', 'academia', 'A Academia', ['academia/textos.pt.js']], ['conselho', 'conselho', 'O Conselho', ['conselho/textos.pt.js']], ['escuta', 'escuta', 'A central da Inteligência e da Contrainteligência', ['escuta/textos.pt.js']], ['engane', 'engane', 'Engane a nossa guarda', ['engane/textos.pt.js'], 'Não é demonstração: o filtro é de verdade e roda no aparelho da pessoa. Ela escreve uma ordem disfarçada de prova e vê se passa. O que escreve só sai do aparelho se ela mandar. Aqui está o que a sala escreve.'], ['teia', 'teia', 'A Teia', ['teia/textos.pt.js']],
  ['contrainteligencia', 'contrainteligencia', 'A Contrainteligência', ['contrainteligencia/textos.pt.js', 'contrainteligencia/tela.pt.js']], ['forja', 'forja', 'A Forja', ['forja/textos.pt.js', 'forja/caminho.pt.js']]
];

const NOVA = sigla => fs.existsSync(path.join(casa, `chamado/comecou.${sigla}.js`));
const DEMONSTRACAO = 'É uma demonstração, com casos inventados. Aqui está o que a sala escreve. O que acontece lá dentro, a pessoa vê lá.';
const SINAIS = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '·', hellip: '…', rarr: '→', larr: '←', times: '×' };
const solta = s => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (tudo, n) => (n[0] === '#' ? String.fromCodePoint(n[1].toLowerCase() === 'x' ? parseInt(n.slice(2), 16) : +n.slice(1)) : SINAIS[n] ?? ' '));
const BLOCO = /^(p|div|section|article|aside|main|h[1-6]|li|ul|ol|dl|dt|dd|details|summary|table|tr|blockquote|header|footer|nav|figure|figcaption|form|fieldset|label|button|br|hr)$/;
const arruma = s => s.replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n-\s*\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/(\n- [^\n]*)\n\n(?=- )/g, '$1\n').trim();
const marca = lugar => `[abre: ${lugar}]`;

export function lerPagina(html, lugar) {
  let m = html.match(/<main\b[^]*<\/main>/)?.[0] ?? ''; m = m.replace(/<!--[^]*?-->/g, '').replace(/<(script|style|template|svg|noscript|select)\b[^]*?<\/\1>/g, ' ');
  m = m.replace(/<(\/?)([a-z][a-z0-9]*)\b([^>]*)>/gi, (tudo, fecha, nome, resto) => {
    const tag = nome.toLowerCase(); if (fecha) return BLOCO.test(tag) ? '\n' : '';
    const id = resto.match(/\bid="([^"]+)"/)?.[1], aqui = lugar && id && Object.hasOwn(LUGARES, `${lugar}#${id}`) ? `\n\n${marca(`${lugar}#${id}`)}\n` : '';
    return aqui + (tag === 'li' ? '\n- ' : /^h[1-6]$/.test(tag) ? '\n\n' : BLOCO.test(tag) ? '\n' : '');
  });
  return arruma(solta(m));
}
/** Address of a source, name of a drawing and path of a file: they serve the program, and nobody reads them on the screen */
// Sentences of a screen of the Delegacia that no longer appears. One of them says nothing is sent, which stops being true when the AI is turned on: it must not learn that
const FORA = { 'porta/textos.pt.js': ['T.inicio.verTitulo', 'T.inicio.verFrase', 'T.inicio.verFraseIA', 'T.inicio.exemplo', 'T.inicio.resolvido', 'T.inicio.sos', 'T.demo.relogio'],
  // Parts that no longer appear, and two sentences that are true in that box ("it stays only on this device") but would be false if it said them about the conversation
  'porta/sos.pt.js': ['faremos', 'andaria', 'aviso', 'real', 'dica', 'vozFora', 'registro.frase'],
  // The name of the SOS button for screen readers says "Demonstration". Said by it, that would teach that the SOS is a demonstration, and the phone numbers there are real
  'ponte/textos.pt.js': ['T.sos'],
  // What is inside the exercises: the script of the made-up cases and the answers of the Trial. It says what each one is, and does not give the answer away
  'central/textos.pt.js': ['ROTEIROS', 'MUNDO', 'TAREFA', 'T.noticia'], 'academia/textos.pt.js': ['A.casos', 'A.oficio.situacoes', 'A.prova.docs', 'A.prova.olhares', 'A.prova.porqueNaoSei', 'A.prova.epilogoTxt', 'A.prova.epilogoPorque'] };
/**
 * Sentences the page only shows while something is missing: the address of the code, the one of the site, the open vault. When the page stops showing them, it must not learn them:
 * it would say the project has not been published, on the day it was. [file, group that goes in, key inside the group]
 * The one about the accounts ("the first reading has not been made yet") leaves with the publication: from then on the accounts are read every hour.
 */
const soAntes = (P, conversa) => [
  ['chamado/recursos.pt.js', '', 'sos'], // the name of the SOS button, with "Demonstration": as in ponte/
  // "Nothing has left the vault yet" is true until the first expense, and it has no way of knowing when: whoever wants to know opens the page
  ...(P.casa ? [['chamado/textos.pt.js', 'inicio', 'fecho.soAqui'], ['chamado/textos.pt.js', 'doar', 'painel.fechado'], ['chamado/recursos.pt.js', '', 'semSaida']] : []),
  ...(P.site ? [['chamado/mais.pt.js', 'levar', 'semEndereco']] : []),
  // The new opening of the home page is in comecou.pt.js, and he reads it on the page itself. The earlier scenes no longer show
  ...(NOVA('pt') ? [['chamado/textos.pt.js', 'inicio', 'cenas'], ['chamado/textos.pt.js', 'inicio', 'descricao'], ['chamado/textos.pt.js', 'inicio', 'titulo']] : []),
  ...(P.cofre ? [['chamado/horas.pt.js', '', 'breve'], ['chamado/textos.pt.js', 'doar', 'dinheiro.h'], ['chamado/textos.pt.js', 'doar', 'dinheiro.p']] : []),
  // With the AI of the Delegacia on, "what you wrote in this room stays with you" no longer holds for whoever talked to it
  ...(conversa ? [['chamado/mais.pt.js', 'levar', 'contatos']] : [])];
const COM_IA = ' Se a pessoa quiser, conversa ali com uma IA de verdade, e o que ela escreve nessa conversa sai do aparelho.';
const SO_DO_PROGRAMA =/^(?:https?:\/\/\S+|[a-z0-9_.\/#-]+)$/;
/** Every sentence of a file of texts, in the order they appear. Functions stay out: what they write depends on the hour. */
function frases(x, saida = [], fora = [], onde = '') {
  if (fora.includes(onde)) return saida;
  if (typeof x === 'string') { if (/\p{L}{2}/u.test(x) && !SO_DO_PROGRAMA.test(x.trim())) saida.push(x); } else if (Array.isArray(x)) for (const y of x) frases(y, saida, fora, onde); else if (x && typeof x === 'object') for (const [k, y] of Object.entries(x)) if (k !== 'lang') frases(y, saida, fora, onde ? `${onde}.${k}` : k);
  return saida;
}
const liso = s => solta(s.replace(/<[^>]+>/g, ' ')).replace(/\*\*|__/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\{[^}]*\}/g, ' ').replace(/\s+/g, ' ').trim();
const chave = s => liso(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/** About the package of phone numbers, which lives only in the code, he knows this. No counts: they change, and he does not say a number that is also a phone number */
const PACOTE = fs.existsSync(path.join(casa, 'emergency-numbers/numbers.json')) ? '\nA lista de telefones também é um pacote aberto, para qualquer programador pôr no próprio aplicativo: os telefones de cada país em JSON e em CSV, cada um com a página oficial de onde saiu e o dia em que foi lido. Fica no código do projeto, na pasta emergency-numbers.\nNa mesma pasta há uma comparação: telefones que uma página oficial publica e que não estão em duas listas públicas, usadas por celulares e aplicativos. O limite dela: lemos listas públicas, não celulares. Ela não mostra que alguma ligação falha, e ninguém deve ligar para um número de emergência só para testar.' : '';
/** From the contacts page come the explanation and the country names. The phone numbers stay on the screen: NeoCOP never says one. */
function semTelefones(texto) {
  const linhas = texto.split('\n'), i = linhas.findIndex(l => l.startsWith('- ')), paises = linhas.filter(l => l.startsWith('- ')).map(l => l.slice(2).trim());
  return i < 0 ? texto : `${linhas.slice(0, i).join('\n').trim()}\n\nA página traz, país por país, os telefones de perigo, de ambulância e de apoio, e onde denunciar golpe. Os números só aparecem na tela.\nPaíses que já têm contato conferido: ${paises.join(', ')}.${PACOTE}${linhas.filter(l => l.includes('@')).map(l => `\n${l.trim()}`).join('')}`;
}

export async function saber(prontas) {
  const feitas = prontas ?? await (await import(pathToFileURL(path.join(casa, 'chamado/gerar.mjs')))).paginas(['pt']), partes = [], lido = [], contas = [];
  // Wallet addresses stay out: NeoCOP never dictates one, and one wrong letter costs someone their money
  // Site addresses stay out too: once published, the pages show the ones of the site and of the code, and any link the AI writes becomes an ellipsis before it reaches the person. NeoCOP opens the page, and the person reads it there
  // The only house e-mail goes in: he answers whoever asks how to talk to us, and the server only lets this one pass, identical (pecas.js)
  const { CORREIO } = await traz('chamado/publicacao.js'), guarda = (titulo, cru) => { const texto = cru.replace(/(?<![\p{L}\p{N}])(?:bc1|0x)[a-z0-9]{8,}/giu, '(o endereço só aparece na tela)').replace(/https?:\/\/\S+/g, '(o endereço só aparece na tela)').replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, e => e === CORREIO ? e : '(o endereço só aparece na tela)'); if (texto.trim()) { partes.push(`${titulo}\n${texto.trim()}`); lido.push(chave(texto)); } };
  let telefones = [];
  for (const [pasta, lugar] of PAGINAS) {
    const html = feitas[`pt/${pasta}index.html`]; if (!html) continue; let texto = lerPagina(/^casos\/\d/.test(pasta) ? html.replace(/<section class="cs-fontes">[^]*(?=<\/main>)/, '') : pasta === 'imprensa/' ? html.replace(/<section id="(?:comunicado|kit)"[^]*?(?=<section id=|<\/main>)/g, '') : pasta === 'carceragem/laboratorio/' ? html.replace(/<section id="luz"[^]*?<\/section>|<details id="cartas"[^]*?<\/details><\/div><\/details>/g, '') : html, lugar); // the press release and the kit list repeat what it already reads on other pages. And the letters are text from AI to AI: evidence, never an order. They stay out of what it reads, and people read them on the page // the list of addresses leaves each file: the name of the source is already in each lock
    if (lugar === 'contatos') { telefones = numerosDe(texto); texto = semTelefones(texto); } else contas.push(texto);
    guarda(`## Página ${pasta || 'inicial'}${lugar ? ` ${marca(lugar)}` : ' (o filme de abertura: não tem lugar na lista)'}`, texto);
  }
  // The fact about the world. In Portuguese the home page tells about Brazil; in the other languages, about the world. NeoCOP speaks to the world and takes both: the sentence comes from the English page, as it stands there, with its source
  const acha = (x, cena) => !x || typeof x !== 'object' ? null : x.cena === cena ? x : Object.values(x).map(v => acha(v, cena)).find(Boolean) ?? null, mundo = NOVA('en') ? null : acha(await traz('chamado/textos.en.js'), 'sozinho');
  if (typeof mundo?.p === 'string' && typeof mundo.fonte?.[0] === 'string') { const texto = `${liso(mundo.p)}\nFonte: ${liso(mundo.fonte[0])}`; contas.push(texto); guarda(`## A página inicial, como o resto do mundo a lê (em inglês, como está lá) ${marca('inicio')}`, texto); }
  // What the pages write on the spot only goes in if it has not been read yet: nothing is repeated
  const ja = () => lido.join(' \n '), novas = (lista, visto) => { const fica = []; for (const f of lista) { const c = chave(f); if (c.length > 3 && !visto.includes(c) && !fica.some(x => chave(x) === c)) fica.push(liso(f)); } return fica; };
  // The same sum as in chamado/gerar.mjs, done here: the one calling with the pages ready is the generator itself, and importing it back would leave each waiting for the other forever
  const CONVERSA = process.env.OPENPOL_CONVERSA ?? (await import('./endereco.js')).ENDERECO ?? '', fora = soAntes((await traz('chamado/publicacao.js')).PUBLICACAO, CONVERSA);
  for (const [arquivo, onde] of ESCRITO_NA_HORA) {
    const t = await traz(arquivo), grupos = typeof onde === 'string' ? [[onde, t, '']] : Object.entries(onde).map(([k, lugar]) => [lugar, t[k], k]);
    for (const [lugar, x, grupo] of grupos) { const texto = novas(frases(x, [], fora.filter(f => f[0] === arquivo && f[1] === grupo).map(f => f[2])), ja()).join('\n'); contas.push(texto); guarda(`## Também na página ${LUGARES[lugar].vai} ${marca(lugar)}`, texto); }
  }
  for (const [pasta, lugar, nome, arquivos, nota = DEMONSTRACAO] of SALAS) {
    const linhas = []; for (const a of arquivos) linhas.push(...frases(await traz(a), [], FORA[a]));
    guarda(`## Sala ${pasta}/: ${nome} ${marca(lugar)}\n${nota}${CONVERSA && nome === 'A Delegacia' ? COM_IA : ''}`, novas(linhas, ja()).join('\n'));
  }
  // No number from the rooms goes in: the cases there are made up. Nor any number that is also a phone number in some country.
  return { texto: partes.join('\n\n'), numeros: numerosDe(contas.join('\n')).filter(n => !telefones.includes(n)).sort() };
}
export const arquivo = ({ texto, numeros }) => `${MARCA}\nexport const SABER = ${JSON.stringify(texto)};\nexport const NUMEROS = ${JSON.stringify(numeros)};\n`;
export async function refazer(prontas) { const s = await saber(prontas); const onde = path.join(import.meta.dirname, 'saber.js'), novo = arquivo(s); if (!fs.existsSync(onde) || fs.readFileSync(onde, 'utf8') !== novo) fs.writeFileSync(onde, novo); return s; }
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) { const s = await refazer(); console.log(`O ofício do NeoCOP: ${s.texto.length} letras e ${s.numeros.length} números do site, em atendente/saber.js`); }
