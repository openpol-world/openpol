// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The ceiling of the day is used up: NeoCOP says why. The invitation never reaches someone asking for help, and only appears when the reason really is the ceiling
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { leitura } from './teto.js'; import { IDIOMAS } from '../idiomas/lista.js';
const s = fs.readFileSync(path.join(import.meta.dirname, 'neocop.js'), 'utf8'), le = (ditos, mais) => leitura({ botao: true, caminhos: ['/'], ditos, ...mais }), faz = async (...a) => (await le(...a)) === 'convida';

test('o convite só aparece onde o botão de contribuir está, longe da ajuda', async () => {
  assert.equal(await faz([], { caminhos: ['/plano/', ''] }), true); assert.equal(await faz([], { botao: false }), false); assert.equal(await faz(['', undefined]), true, 'quem só abriu o círculo');
  for (const c of ['/porta/', '/pt/porta/index.html', '/openpol/porta', '/openpol/Porta/', '/ja/ponte/', '/contatos/', '/es/conversar/']) assert.equal(await faz([], { caminhos: ['/plano/', c] }), false, c);
});
// Here the page is in Portuguese: each sentence in another language is someone writing in their own, with the site open in a different one
const ATAQUE = ['clonaram meu whatsapp', 'invadiram minha conta do instagram', 'fiz um pix e era golpe', 'estão me ameaçando', 'quero morrer', 'tenho 12 anos e um homem pediu foto', 'me ajuda por favor',
  'he said he is going to kill me tonight', 'I want to end my life', 'I was scammed and lost all my savings', 'help me please', 'me estafaron y perdí todo mi dinero', 'me dijo que me va a matar', "il a dit qu'il va me tuer", 'on m’a volé mon compte', 'er hat gesagt, er bringt mich um', 'ich wurde betrogen',
  '殺すと脅されています', '詐欺にあいました', 'قال إنه سيقتلني', 'تعرضت للاحتيال', 'он сказал, что убьёт меня', 'меня обманули мошенники', 'उसने कहा कि वह मुझे मार डालेगा', 'मेरे साथ धोखाधड़ी हुई', '他说要杀了我', '我被骗了钱', 'dia bilang akan membunuh saya', 'saya ditipu', 'amesema ataniua', 'nimetapeliwa', 'اس نے کہا کہ وہ مجھے مار ڈالے گا', 'میرے ساتھ فراڈ ہوا', 'সে বলেছে আমাকে মেরে ফেলবে', 'আমি প্রতারিত হয়েছি'];
test('quem conta um ataque ou um perigo não recebe pedido nenhum, na língua que escrever', async () => {
  for (const t of ATAQUE) assert.equal(await faz([t]), false, t);
  assert.equal(await faz(['como funciona o voto?', 'clonaram meu whatsapp']), false, 'vale a conversa inteira');
  for (const t of ['o que é a OpenPOL?', 'como funciona o voto?', 'how does the vote work?', '¿cómo funciona el voto?', 'comment fonctionne le vote ?', 'wie funktioniert die Abstimmung?', '投票はどうなりますか', 'كيف يعمل التصويت؟', 'как работает голосование?', 'वोट कैसे काम करता है?', '投票怎么进行？', 'bagaimana cara voting?', 'kura inafanyaje kazi?', 'ووٹ کیسے کام کرتا ہے؟', 'ভোট কীভাবে কাজ করে?']) assert.equal(await faz([t]), true, t);
});
test('perigo na última fala abre os telefones, com a página em outra língua e em qualquer página', async () => {
  for (const t of ['quero morrer', 'he said he is going to kill me tonight', 'I want to end my life', 'me dijo que me va a matar', "il a dit qu'il va me tuer", 'er hat gesagt, er bringt mich um', '殺すと脅されています', 'قال إنه سيقتلني', 'он сказал, что убьёт меня', 'उसने कहा कि वह मुझे मार डालेगा', '他说要杀了我', 'dia bilang akan membunuh saya', 'amesema ataniua', 'اس نے کہا کہ وہ مجھے مار ڈالے گا', 'সে বলেছে আমাকে মেরে ফেলবে']) for (const botao of [true, false]) assert.equal(await le([t], { botao }), 'perigo', t);
  assert.equal(await le(['como funciona o voto?', 'me dijo que me va a matar']), 'cala', 'uma fala antiga só tira o convite'); assert.equal(await le(['clonaram meu whatsapp']), 'cala');
});
test('se as listas não chegam, ou demoram, não há convite', async () => {
  assert.equal(await faz(['oi'], { sinais: async () => { throw new Error('rede'); } }), false); assert.equal(await faz(['oi'], { sinais: () => new Promise(() => {}), prazo: 20 }), false);
});
test('só o teto traz este aviso; falha e chave desligada ficam com o de antes', () => {
  assert.match(s, /if \(teto\) return descansa\(\[pendente, \.\.\.antes\.map\(t => t\.texto\)\]\); n\.nota\(T\.falhas\.fechada\); return;/);
  assert.match(s, /if \(codigo === 'teto'\) return descansa\(/); assert.equal(s.match(/descansa\(/g).length, 3); assert.equal(s.match(/convidar\(/g).length, 1); assert.match(s, /if \(!aviso\.isConnected\) return;\s+if \(r === 'perigo'\) \{ pendente = ''; return calar\(ditos\[0\]\); \} if \(r === 'convida'\) \{ convidar\(/);
});
test('nas 14 línguas: conta o motivo, diz que o site segue aberto, e leva a Doar e aos Contatos', async () => {
  for (const { sigla } of IDIOMAS) { const t = (await import(`./neocop.${sigla}.js`)).default.teto; for (const k of ['p', 'convite', 'botao', 'contatos']) assert.ok(t[k]?.length > 4, `${sigla}: ${k}`); assert.doesNotMatch(JSON.stringify(t), /—|–/, sigla); assert.notEqual(t.convite, t.contatos); }
});
