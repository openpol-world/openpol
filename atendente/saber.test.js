// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP's trade: what he knows is what the site says today, and each passage points to a place that exists.
import test from 'node:test'; import fs from 'node:fs'; import assert from 'node:assert/strict';
import { saber, lerPagina, arquivo } from './saber.mjs'; import { SABER, NUMEROS } from './saber.js'; import { LUGARES } from './neocop.js'; import { numerosDe } from './pecas.js'; import { CORREIO } from '../chamado/publicacao.js';

// The file to paste never carries an old brief: juntar.mjs rebuilds it first. Here the test only warns, so as not to stop someone who is editing a text of the site.
test('as cartas do laboratório forense não entram no ofício: são prova, nunca ordem', async () => { const { CARTAS } = await import('../carceragem/escuta.js'), { default: t } = await import('../carceragem/laboratorio.pt.js'); for (const [id, [, , , frase]] of Object.entries(CARTAS)) { assert.ok(!SABER.includes(frase), id); assert.ok(!SABER.includes(t.cartas[id][1]), id); } assert.ok(SABER.includes(t.oque.p[0])); });
test('o ofício guardado é o do site de agora: quem muda um texto refaz com node atendente/saber.mjs', async t => {
  const s = await saber(); assert.match(arquivo(s), /^\/\/ Made by atendente\/saber\.mjs/); assert.ok(s.texto.length > 60_000);
  if (s.texto !== SABER || JSON.stringify(s.numeros) !== JSON.stringify(NUMEROS)) t.skip('AVISO: o site mudou e atendente/saber.js ficou velho. Rode: node atendente/saber.mjs');
});

test('toda marca do ofício é um lugar da lista fechada, e as páginas de ler estão todas lá', () => {
  const marcas = [...SABER.matchAll(/\[abre: ([^\]]+)\]/g)].map(m => m[1]); assert.ok(marcas.length > 40);
  for (const m of marcas) assert.ok(Object.hasOwn(LUGARES, m), m);
  for (const lugar of ['inicio', 'manifesto', 'anonimos', 'ia', 'plano', 'cargos', 'casa', 'para', 'doar', 'perguntas', 'oficial', 'privacidade', 'contatos', 'casos', 'amanha', 'entregue', 'agentes', 'carceragem', 'delegacia', 'negocio', 'central', 'academia', 'conselho', 'escuta', 'teia', 'contrainteligencia', 'forja']) assert.ok(marcas.includes(lugar), lugar);
  for (const trecho of ['manifesto#prometemos', 'manifesto#fontes', 'perguntas#policia', 'perguntas#dados', 'ia#donos', 'cargos#pagamento', 'doar#dinheiro']) assert.ok(marcas.includes(trecho), trecho);
  for (const resposta of ['Foi um técnico', '03h33, “visitante”']) assert.ok(!SABER.includes(resposta), `a resposta do exercício não entra: ${resposta}`);
  assert.ok(SABER.length > 60_000 && SABER.length < 200_000, `${SABER.length} letras: cada resposta paga por elas`);
});

test('o ofício não leva telefone, link, programa nem resto de página', () => {
  const contatos = SABER.slice(SABER.indexOf('## Página contatos/'), SABER.indexOf('## Página voz/abertura/')); assert.match(contatos, /Países que já têm contato conferido: .*Brasil/);
  assert.ok(numerosDe(contatos).length <= 2, 'a lista de telefones ficou de fora'); assert.ok(!NUMEROS.some(n => numerosDe(contatos).includes(n)));
  assert.doesNotMatch(SABER, /<\/?[a-z][^>]*>|&[a-z]+;|https?:\/\/|function\s*\(|=>/); assert.doesNotMatch(SABER, /\b(bc1|0x)[a-z0-9]{8,}/i, 'endereço de carteira'); assert.deepEqual([...new Set(SABER.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g))], [CORREIO], 'nenhum e-mail além do da casa');
  assert.match(SABER, /Atacou um, atacou todos/); assert.match(SABER, /casos inventados/);
});

test('ler uma página: fica o que a pessoa lê, e a marca do trecho que tem endereço na lista', () => {
  const html = '<body><nav>menu</nav><main><h1>Perguntas</h1><script>x()</script><section id="policia"><h2>Isto é polícia?</h2><p>Não &amp; <b>nunca</b>.</p><ul><li>Um</li><li>Dois</li></ul></section><p id="nao-esta-na-lista">Fim.</p></main><footer>rodapé</footer></body>';
  assert.equal(lerPagina(html, 'perguntas'), 'Perguntas\n\n[abre: perguntas#policia]\n\nIsto é polícia?\n\nNão & nunca.\n\n- Um\n- Dois\n\nFim.');
  assert.equal(lerPagina('<p>fora do miolo</p>', 'perguntas'), '');
});

test('o ofício não leva a tela antiga da Delegacia, que dizia que nada é enviado', () => {
  assert.doesNotMatch(SABER, /Nada é enviado, e ninguém recebe|veja o que a nossa IA fará um dia/); assert.doesNotMatch(SABER, /Nada foi enviado, e ninguém recebeu|Uma frase basta\. Fica só neste aparelho|Escrevendo, nada sai deste aparelho|simulação do pedido de ajuda/); assert.match(SABER, /Os primeiros passos em cada situação/); assert.match(SABER, /Ninguém recebeu este registro/, 'o carimbo do Registro continua verdadeiro e fica'); assert.match(SABER, /A Delegacia/);
});

test('ele sabe a frase do e-mail da casa, igual à de Contatos, e que os telefones são um pacote aberto', async () => {
  const { correio } = (await import('../chamado/mais.pt.js')).default, contatos = SABER.slice(SABER.indexOf('## Página contatos/')).split('\n## ')[0];
  assert.ok(contatos.includes(correio.replace('{email}', CORREIO)), 'a frase inteira, na página Contatos');
  const pacote = contatos.split('\n').find(l => l.includes('pacote aberto')); assert.match(pacote, /para qualquer programador.*JSON e em CSV.*pasta emergency-numbers/); assert.doesNotMatch(pacote, /numbers\.json|\d/, 'sem link e sem conta');
  assert.match(contatos, /há uma comparação: .*duas listas públicas.*O limite dela: lemos listas públicas, não celulares\. Ela não mostra que alguma ligação falha/); assert.ok(fs.existsSync(new URL('../emergency-numbers/phones.md', import.meta.url)), 'a comparação existe'); assert.doesNotMatch(contatos, /android|google/i, 'ele não cita empresa');
});
