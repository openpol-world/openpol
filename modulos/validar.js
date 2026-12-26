// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Checks a module before it goes in. Used by authors, the Forge and the tests.
import { PAPEIS } from './papeis.js';
export const DIA = /^\d{4}-\d{2}-\d{2}$/;
const EMERGENCIAS = ['policia', 'ambulancia'];
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const TIPOS_DE_GANCHO = Object.freeze(['conta', 'site', 'texto', 'pagamento', 'numero', 'arquivo', 'metodo', 'prazo']);
const texto = v => typeof v === 'string' && v.trim().length > 2;
const temTravessao = v => /[—–]/.test(JSON.stringify(v));
// What no module may teach or ask for. This is only an extra net: two reviewers read every module.
const PROIBIDO = [
  [/\b(invad|hacke|derrub(ar|e|a) (o|a) (site|servidor|conta|p[aá]gina)|ataque de volta|contra-?ataque|ddos)/i, 'ensina ataque'],
  [/\b(descubr|descobr|exponha|expor|publique|divulgue)\w*\s+(quem [eé]|o nome|o endere[cç]o|a foto|a identidade)/i, 'expõe pessoa'],
  [/\b(denunci\w+ em massa|todos denunciem|mutir[aã]o de den[uú]ncia)/i, 'pede denúncia em massa'],
  [/\b(envie|mande|informe|digite|passe)\s+(para n[oó]s |aqui )?(a |sua |o |seu )*(senha|c[oó]digo de (confirma|verifica)|cpf|cart[aã]o)/i, 'pede senha, código ou documento']
];
const fonteValida = f => { try { return new URL(f).protocol === 'https:'; } catch { return false; } };
const diaReal = d => DIA.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;

export function validar(m, { hoje = new Date().toISOString().slice(0, 10) } = {}) {
  const erros = [], avisos = [];
  const erro = (onde, oque) => erros.push({ onde, oque });
  if (!m || typeof m !== 'object') return { vale: false, erros: [{ onde: 'módulo', oque: 'O arquivo precisa exportar um objeto.' }], avisos };
  if (!['crime', 'pais'].includes(m.tipo)) erro('tipo', 'Use "crime" ou "pais".');
  if (!ID.test(m.id ?? '')) erro('id', 'Use letras minúsculas sem acento, números e hífen. Exemplo: conta-tomada.');
  if (!texto(m.nome)) erro('nome', 'Falta o nome que a pessoa vai ler.');
  if (temTravessao(m)) erro('texto', 'Troque o travessão por ponto ou vírgula.');
  for (const [regra, oque] of PROIBIDO) if (regra.test(JSON.stringify(m))) erro('texto', `Este módulo não entra: ${oque}. A OpenPOL só defende.`);

  const oficiais = [...(m.portas ?? []).map((p, i) => [`portas ${i + 1}`, p]), ...(m.dados ?? []).map((d, i) => [`dados ${i + 1}`, d])];
  for (const [onde, d] of oficiais) {
    if (!fonteValida(d?.fonte)) erro(onde, 'Todo dado oficial leva o endereço da fonte, com https.');
    if (d?.conferido == null) avisos.push({ onde, oque: 'Ainda sem fonte lida. Aparece na tela como "a conferir".' });
    else if (!diaReal(d.conferido)) erro(onde, 'A data da conferência é ano-mês-dia. Exemplo: 2026-12-23.');
    else if (d.conferido > hoje) erro(onde, 'A data da conferência está no futuro.');
    else if ((Date.parse(hoje) - Date.parse(d.conferido)) / 864e5 > 180) avisos.push({ onde, oque: 'Conferido há mais de seis meses. Leia a fonte de novo.' });
  }
  if (m.tipo === 'crime') {
    if (!(m.sinais?.length >= 3) || !m.sinais.every(texto)) erro('sinais', 'Escreva pelo menos três sinais que a pessoa reconhece.');
    if (!(m.primeirosPassos?.length >= 3) || !m.primeirosPassos.every(p => texto(p?.texto) && texto(p?.porque))) erro('primeirosPassos', 'Escreva pelo menos três passos, cada um com o texto e o porquê.');
    if (!m.ganchos?.length || !m.ganchos.every(g => TIPOS_DE_GANCHO.includes(g?.tipo) && texto(g?.oque))) erro('ganchos', `Cada alerta tem um tipo (${TIPOS_DE_GANCHO.join(', ')}) e o que ele espera.`);
  }
  if (m.tipo === 'pais') {
    if (!m.portas?.length) erro('portas', 'Um país precisa de pelo menos uma porta: quem atende e como chegar.');
    const ids = (m.portas ?? []).map(p => p?.id).filter(Boolean); if (new Set(ids).size < ids.length) erro('portas', 'Dois contatos têm o mesmo id. Cada um precisa do seu.');
    (m.portas ?? []).forEach((p, i) => {
      const onde = `portas ${i + 1}`;
      if (p?.papel != null && (!Object.hasOwn(PAPEIS, p.papel) || !(m.portas.some(x => x?.id === p.papel) || (EMERGENCIAS.includes(p.papel) && m.portas.some(x => x?.id === 'unico'))))) erro(onde, 'O "papel" é o assunto de outro contato deste país: o principal vem primeiro.');
      if (!Object.hasOwn(PAPEIS, p?.papel ?? p?.id ?? '') && !p?.para?.length) erro(onde, 'Este id não está em papeis.js. Use um de lá, ou diga em "para" quais crimes o contato atende.');
      if (!texto(p?.nome)) erro(onde, 'Falta o nome de quem atende.');
      if (!p?.numero && !p?.link && !texto(p?.contato)) erro(onde, 'Falta como chegar: "numero", "link" ou o caminho em "contato".');
      if (p?.numero && !/^[\d\s()+*#-]{2,}$/.test(p.numero)) erro(onde, 'O telefone só leva números, * e #.');
      if (p?.link && !fonteValida(p.link)) erro(onde, 'O endereço da página começa com https.');
      if (!p?.en) avisos.push({ onde, oque: 'Falta o inglês. É ele que aparece para quem não lê a sua língua.' });
    });
  }
  return { vale: erros.length === 0, erros, avisos };
}
export const situacao = d => d?.conferido ? { conferido: true, texto: `Conferido em ${d.conferido.split('-').reverse().join('/')}` } : { conferido: false, texto: 'A conferir' };
