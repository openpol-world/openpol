// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Imports the phone numbers checked by research: node modulos/lotes/juntar.mjs <telefones-do-mundo.json>
//  · Only a contact with "situacao": "conferido por texto" gets in. The "achado" field never goes to the screen.
//  · Only a country with the police or the single number checked gets in. Without that, the screen says we do not have the country yet.
//  · Every "alcance" and every "nota" must be read by a person, in textos.mjs, in Portuguese and in English.
//  · Contacts read by hand on the official page come from A_MAO, in textos.mjs, and stay when this runs again.
import fs from 'node:fs'; import { gzipSync } from 'node:zlib'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { LIDOS, PADRAO, A_MAO } from './textos.mjs';
const CONFERIDO = 'conferido por texto', aqui = import.meta.dirname, so = n => n.replace(/[^\d+*#]/g, '');
const OUTROS_FUSOS = { cn: ['Asia/Chongqing', 'Asia/Harbin', 'Asia/Kashgar', 'PRC'], vn: ['Asia/Saigon', 'Asia/Ho_Chi_Minh'], np: ['Asia/Katmandu', 'Asia/Kathmandu'], ca: ['America/Montreal', 'America/Nipigon', 'America/Thunder_Bay', 'America/Rainy_River', 'America/Pangnirtung', 'America/Yellowknife', 'America/Coral_Harbour', 'America/Atikokan'], bd: ['Asia/Dhaka', 'Asia/Dacca'], tr: ['Europe/Istanbul', 'Asia/Istanbul'], jp: ['Japan'], kr: ['ROK'], eg: ['Egypt'], pl: ['Poland'], au: ['Australia/ACT', 'Australia/NSW', 'Australia/Canberra', 'Australia/Victoria', 'Australia/Queensland', 'Australia/Currie'], kz: ['Asia/Qyzylorda', 'Asia/Qostanay'], ru: ['Asia/Ulan_Ude'], ua: ['Europe/Kyiv', 'Europe/Uzhgorod', 'Europe/Zaporozhye'], cu: ['Cuba'], id: ['Asia/Ujung_Pandang'] };
const doNode = id => { try { const l = new Intl.Locale(`und-${id}`); return l.getTimeZones?.() ?? l.timeZones ?? []; } catch { return []; } };

// A page read before that did not open today does not disprove the number: keep it, with the old date, only if research still gives the same number.
const naoAbriu = (x, tinha) => x.situacao !== CONFERIDO && tinha && /não abriu|respondeu \d{3}/.test(x.nota ?? '') && so(String(x.achado ?? '')) === so(tinha.numero) ? { ...x, situacao: CONFERIDO, numero: tinha.numero, nota: null, conferido: tinha.conferido } : x;

export function montar(pesquisa, jaTemos, antes = []) {
  const paises = [], fora = [], faltaLer = [];
  for (const p of pesquisa.paises) {
    if (jaTemos.includes(p.id)) continue;
    const lidas = p.portas.map(x => naoAbriu(x, antes.find(a => a.id === p.id)?.portas.find(a => a.id === x.id))).filter(x => x.situacao === CONFERIDO && x.numero), de = id => lidas.find(x => x.id === id), policia = de('policia'), ambulancia = de('ambulancia'), unico = de('unico');
    if (!policia && !unico) { if (lidas.length) fora.push(`${p.nome} (${p.id})`); continue; }
    const igual = (a, b) => a && b && so(a.numero) === so(b.numero), li = x => `${x.alcance ?? ''} | ${x.nota ?? ''}`;
    const deFora = new Set(); if (unico) { const outraPolicia = policia && !igual(policia, unico), outraAmbulancia = ambulancia && !igual(ambulancia, unico); if (!outraPolicia && !outraAmbulancia) { deFora.add(policia); deFora.add(ambulancia); } else if (igual(policia, unico) && ambulancia) deFora.add(unico); else { if (!outraPolicia) deFora.add(policia); if (!outraAmbulancia) deFora.add(ambulancia); } }
    const portas = [];
    for (const x of lidas) {
      const chave = `${p.id}.${x.id}`, lido = LIDOS[chave], temAlgo = li(x) !== ' | ';
      if (temAlgo && (!lido || lido[0] !== li(x)) && !(deFora.has(x) && unico && li(x) === li(unico))) faltaLer.push(`'${chave}': [${JSON.stringify(li(x))}, {}],`);
      if (deFora.has(x)) continue;
      const t = lido?.[1] ?? {}, base = PADRAO[x.id], par = k => t[k] ?? base?.[k], nome = par('nome') ?? [x.nome, x.en?.nome ?? x.nome], q = k => i => par(k) ? { [k]: par(k)[i] } : {};
      const partes = i => ({ nome: nome[i], ...q('prazo')(i), ...q('alcance')(i), ...q('como')(i) });
      portas.push({ id: t.id ?? x.id, numero: t.numero ?? x.numero.trim(), ...partes(0), en: partes(1), fonte: t.fonte ?? x.fonte, conferido: t.conferido ?? x.conferido });
    }
    // The second number of a subject comes right after the first
    const mao = A_MAO[p.id] ?? [], juntas = [...portas.flatMap(x => [x, ...mao.filter(m => m.papel === x.id)]), ...mao.filter(m => !portas.some(x => x.id === m.papel))];
    paises.push({ tipo: 'pais', id: p.id, nome: p.nome, idiomas: p.idiomas, fusos: [...new Set([...p.fusos, ...doNode(p.id), ...(OUTROS_FUSOS[p.id] ?? [])])].sort(), portas: juntas });
  }
  return { paises: paises.sort((a, b) => a.id < b.id ? -1 : 1), fora, faltaLer };
}
export const escrito = (paises, lido) => `// Feito por modulos/lotes/juntar.mjs com a pesquisa de ${lido}. Não mude aqui: mude em lotes/textos.mjs e rode de novo.\n// Cada telefone foi encontrado por um programa no texto de uma página oficial e de uma segunda, de outra casa. Os que têm data de 26/12 foram relidos ou lidos à mão, na página que está em "fonte".\nexport default [\n${paises.map(({ portas, ...p }) => `${JSON.stringify(p).slice(0, -1)},"portas":[\n${portas.map(x => `  ${JSON.stringify(x)}`).join(',\n')}\n]}`).join(',\n')}\n];\n`;

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  if (!process.argv[2]) { console.error('Diga o arquivo da pesquisa: node modulos/lotes/juntar.mjs <telefones-do-mundo.json>'); process.exit(1); }
  const pesquisa = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), { FEITOS_A_MAO } = await import('../indice.js'), { paises, fora, faltaLer } = montar(pesquisa, FEITOS_A_MAO.map(p => p.id), (await import('../paises/conferidos.js')).default);
  if (faltaLer.length) { console.error(`Nada foi escrito. Falta ler isto e pôr em modulos/lotes/textos.mjs:\n${faltaLer.join('\n')}`); process.exit(1); }
  const dono = new Map(FEITOS_A_MAO.flatMap(p => p.fusos.map(f => [f, p.id]))), brigam = paises.flatMap(p => p.fusos.filter(f => dono.has(f) || !dono.set(f, p.id)).map(f => `${f}: ${dono.get(f)} e ${p.id}`));
  if (brigam.length) { console.error(`Nada foi escrito. O mesmo fuso está em dois países:\n${brigam.join('\n')}`); process.exit(1); }
  const arquivo = escrito(paises, pesquisa.lido); fs.writeFileSync(path.join(aqui, '../paises/conferidos.js'), arquivo);
  fs.writeFileSync(path.join(aqui, '../quantos.js'), `// Quantos países a lista tem. Feito por modulos/lotes/juntar.mjs. Os textos usam este número, para nenhum ficar velho.\nexport const PAISES_NA_LISTA = ${paises.length + FEITOS_A_MAO.length};\n`);
  for (const f of ['README.md', 'README.pt.md', '.github/ISSUE_TEMPLATE/config.yml']) { const g = path.join(aqui, '../..', f), s = fs.readFileSync(g, 'utf8'), n = s.replace(/(?<=official contacts of |contatos oficiais de )(?:\d+|eleven|onze)(?= (?:countries|países)\b)/g, String(paises.length + FEITOS_A_MAO.length)); if (n !== s) fs.writeFileSync(g, n); }
  console.log(`${paises.length} países vieram da pesquisa. Com os ${FEITOS_A_MAO.length} feitos à mão, são ${paises.length + FEITOS_A_MAO.length}.`); if (fora.length) console.log(`Sem polícia nem número único conferido, ainda não entram: ${fora.join(', ')}.`);
  console.log(`Sem ambulância conferida, e a tela diz isso: ${paises.filter(p => !p.portas.some(x => ['ambulancia', 'unico'].includes(x.id))).map(p => p.id).join(', ')}.`); console.log(`A lista pesa ${(gzipSync(arquivo).length / 1024).toFixed(1)} KB na rede.`);
}
