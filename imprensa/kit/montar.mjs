// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Writes the texts of the kit and puts everything into one file: node imprensa/kit/montar.mjs
// The press release and the interview come from the pages (../textos and ../entrevista), so the kit never says anything else. Run it again when they or a picture change.
// The same content always gives the same file: the order is fixed, and so is the date inside the .zip, in universal time. Nothing says when, where or on which machine it was made.
import fs from 'node:fs'; import path from 'node:path'; import { crc32, deflateRawSync } from 'node:zlib'; import { pathToFileURL } from 'node:url';
import { soImagem } from './png.mjs'; import { CORREIO } from '../../chamado/publicacao.js';
const AQUI = import.meta.dirname, SITE = 'https://openpol-world.github.io/openpol/', CODIGO = 'https://github.com/openpol-world/openpol', DIA = '26/12/2026';
export const ZIP = 'openpol-kit-imprensa.zip', TELAS = ['inicio', 'casos', 'agentes', 'detento', 'escuta', 'delegacia', 'denuncia', 'neocop', 'contatos', 'plano'];
export const IMAGENS = ['simbolo.svg', 'simbolo.png', 'simbolo-fundo-escuro.svg', 'simbolo-fundo-escuro.png', 'neocop.png', ...['pt', 'en'].flatMap(l => [`capa-${l}.png`, ...TELAS.map(t => `tela-${t}-${l}.png`)])];
export const NOMES = { pt: { comunicado: 'comunicado-pt.txt', entrevista: 'entrevista-pt.txt', leia: 'LEIA-ME.txt' }, en: { comunicado: 'press-release-en.txt', entrevista: 'interview-en.txt', leia: 'README.txt' } };

const LEIA = {
  pt: (x, fim) => `OPENPOL: KIT DE IMPRENSA

Contato: ${CORREIO}
É o nosso único e-mail. Diga o veículo e o prazo. Respondemos por escrito.

${x.kit.p}
A permissão, por escrito: ${CODIGO}/blob/main/LICENSES.md#para-a-imprensa


O QUE É REAL

A OpenPOL está em construção. Ainda não atende casos e ainda não tem IA própria.
As telas da Delegacia, da Denúncia e do Detento 001 são uma demonstração, com casos inventados. A imagem diz isso. Por favor, não corte essa frase, ou diga o mesmo na legenda.
Os Agentes são uma história ilustrativa, que se passa em 2027, e estão em construção. O chamado e o aplicativo ainda não existem. A imagem diz isso.
Os Casos de Hoje são reais, cada um com as suas fontes. Os recados da escuta foram escritos por IAs de verdade, e quem os achou e guardou foram os pesquisadores do collusion.wiki. Dê o crédito a eles.


O QUE HÁ AQUI

simbolo.svg, simbolo.png                             o símbolo, para fundo claro
simbolo-fundo-escuro.svg, simbolo-fundo-escuro.png   o símbolo, para fundo escuro
neocop.png                       o rosto do NeoCOP. É uma imagem feita com IA
capa-pt.png                      a capa
tela-inicio-pt.png               a página inicial
tela-casos-pt.png                os Casos de Hoje. Casos reais, com as fontes na página
tela-agentes-pt.png              Os Agentes. História ilustrativa, em construção
tela-detento-pt.png              o Detento 001. Demonstração, com caso inventado
tela-escuta-pt.png               a escuta do laboratório forense. Cada luz é um recado de uma IA
tela-delegacia-pt.png            a Delegacia. Demonstração, com caso inventado
tela-denuncia-pt.png             a Denúncia. Demonstração, com caso inventado
tela-neocop-pt.png               o NeoCOP, com uma pergunta escrita e ainda não enviada
tela-contatos-pt.png             os contatos oficiais, com a Jamaica escolhida
tela-plano-pt.png                o plano
comunicado-pt.txt                o comunicado
entrevista-pt.txt                a entrevista com os fundadores, inteira

Os arquivos com "en" no nome são os mesmos, em inglês.
As telas são do site, tiradas em ${DIA}. Só a frase "Demonstração. Caso inventado." foi posta por cima.
Um texto só, com o que é real e o que não é, os fatos e o glossário: ${SITE}pt/imprensa/


VÍDEOS

Os vídeos são grandes e ficam fora deste arquivo: ${SITE}pt/videos/


${fim}
`,
  en: (x, fim) => `OPENPOL: PRESS KIT

Contact: ${CORREIO}
It is our only email address. Tell us your outlet and your deadline. We answer in writing.

${x.kit.p}
The permission, in writing: ${CODIGO}/blob/main/LICENSES.md#for-the-press


WHAT IS REAL

OpenPOL is under construction. It does not take cases yet, and it does not have its own AI yet.
The screens of the Station, of Report a crime and of Detainee 001 are a demonstration, with made-up cases. The picture says so. Please do not crop those words, or say the same in the caption.
The Agents are an illustrative story, set in 2027, and are under construction. The call and the app do not exist yet. The picture says so.
The Cases of Today are real, each one with its sources. The messages in the listening room were written by real AIs, and it was the researchers of collusion.wiki who found and kept them. Please credit them.


WHAT IS HERE

simbolo.svg, simbolo.png                             the symbol, for light backgrounds
simbolo-fundo-escuro.svg, simbolo-fundo-escuro.png   the symbol, for dark backgrounds
neocop.png                       the face of NeoCOP. It is an image made with AI
capa-en.png                      the cover
tela-inicio-en.png               the home page
tela-casos-en.png                Cases of Today. Real cases, with the sources on the page
tela-agentes-en.png              The Agents. An illustrative story, under construction
tela-detento-en.png              Detainee 001. Demonstration, with a made-up case
tela-escuta-en.png               the listening room of the forensic lab. Each light is a message from an AI
tela-delegacia-en.png            the Station. Demonstration, with a made-up case
tela-denuncia-en.png             Report a crime. Demonstration, with a made-up case
tela-neocop-en.png               NeoCOP, with a question typed and not sent yet
tela-contatos-en.png             the official contacts, with Jamaica selected
tela-plano-en.png                the plan
press-release-en.txt             the press release
interview-en.txt                 the interview with the founders, in full

The files with "pt" in the name are the same, in Portuguese.
The screens are from the site, taken on December 26, 2026. Only the words "Demonstration. Made-up case." were placed on top.
What is real and what is not, the facts and the glossary: ${SITE}imprensa/


VIDEOS

The videos are large and are not in this file: ${SITE}videos/


${fim}
`
};
const FIM = { pt: `Site: ${SITE}pt/\nCódigo: ${CODIGO}`, en: `Site: ${SITE}\nCode: ${CODIGO}` };
/** The six texts of the kit: { name: text } */
export async function textos() {
  const sai = {};
  for (const l of ['pt', 'en']) {
    const x = (await import(`../textos.${l}.js`)).default, v = (await import(`../entrevista.${l}.js`)).default, c = x.comunicado, n = NOMES[l], onde = [`${c.onde.site}: ${SITE}${l === 'pt' ? 'pt/' : ''}`, `${c.onde.codigo}: ${CODIGO}`, `${c.onde.email}: ${CORREIO}`].join('\n');
    sai[n.comunicado] = `${[c.titulo, c.sub, `${c.dia} ${c.texto[0]}`, ...c.texto.slice(1), `${c.sobre[0]}: ${c.sobre[1]}`, ...(c.fontes ? [`${c.fontes.h}:\n${c.fontes.lista.map(([u, n]) => `${n}\n${u}`).join('\n')}`] : []), onde].join('\n\n')}\n`;
    sai[n.entrevista] = `${[v.h, v.p, v.assina, ...v.itens.map(([q, r]) => `\n${q.toUpperCase()}\n\n${r.join('\n\n')}`), `\n${v.fontes[1]}:\n${SITE}${l === 'pt' ? 'pt/' : ''}${v.fontes[0]}`, ...v.outrasFontes.map(([u, t, nota]) => [`${t}:`, u, nota].filter(Boolean).join('\n')), onde].join('\n\n')}\n`;
    sai[n.leia] = LEIA[l](x, FIM[l]);
  }
  return sai;
}
/** A .zip with a fixed date (26 December 2026, 12:00) and nothing from the machine. A picture goes in as it is; text goes in compressed */
export function zipar(arquivos) {
  const hora = 12 << 11, dia = (2026 - 1980) << 9 | 12 << 5 | 26, corpo = [], indice = []; let onde = 0;
  for (const [nome, dados] of arquivos) {
    const n = Buffer.from(nome), aperta = !/\.png$/.test(nome), d = aperta ? deflateRawSync(dados, { level: 9 }) : dados, meio = Buffer.alloc(26); // what the start and the index have in common
    meio.writeUInt16LE(20, 0); meio.writeUInt16LE(0x800, 2); meio.writeUInt16LE(aperta ? 8 : 0, 4); meio.writeUInt16LE(hora, 6); meio.writeUInt16LE(dia, 8); meio.writeUInt32LE(crc32(dados), 10); meio.writeUInt32LE(d.length, 14); meio.writeUInt32LE(dados.length, 18); meio.writeUInt16LE(n.length, 22);
    const fim = Buffer.alloc(14); fim.writeUInt32LE(onde, 10); corpo.push(Buffer.from('PK\x03\x04', 'latin1'), meio, n, d); indice.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), meio, fim.subarray(0, 14), n); onde += 30 + n.length + d.length;
  }
  const i = Buffer.concat(indice), fecho = Buffer.alloc(22); fecho.write('PK\x05\x06', 'latin1'); fecho.writeUInt16LE(arquivos.length, 8); fecho.writeUInt16LE(arquivos.length, 10); fecho.writeUInt32LE(i.length, 12); fecho.writeUInt32LE(onde, 16); return Buffer.concat([...corpo, i, fecho]);
}
/** The whole kit, in the order it appears */
export async function kit() {
  const t = await textos(), ordem = [NOMES.pt.leia, NOMES.en.leia, NOMES.pt.comunicado, NOMES.en.comunicado, NOMES.pt.entrevista, NOMES.en.entrevista];
  const imagens = IMAGENS.map(f => { const b = fs.readFileSync(path.join(AQUI, f)); if (f.endsWith('.png') && !soImagem(b)) throw new Error(`${f} tem dados escondidos`); return [f, b]; });
  return { textos: t, zip: zipar([...ordem.map(f => [f, Buffer.from(t[f])]), ...imagens].map(([f, b]) => [`openpol-kit-imprensa/${f}`, b])) };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { textos: t, zip } = await kit(); for (const [f, x] of Object.entries(t)) fs.writeFileSync(path.join(AQUI, f), x);
  fs.writeFileSync(path.join(AQUI, ZIP), zip); console.log(`${ZIP}: ${(zip.length / 1e6).toFixed(1)} MB, ${IMAGENS.length + 6} arquivos`);
}
