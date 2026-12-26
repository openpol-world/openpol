// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "No GitHub account?": the block helps, promises no prize, stores nothing, and the message only leaves by the person's own hand
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import pt from './sem-conta.pt.js'; import en from './sem-conta.en.js';
const le = f => fs.readFileSync(path.join(import.meta.dirname, f), 'utf8'), programa = le('sem-conta.js');
test('os dois jeitos estão nas línguas que já têm o arquivo, com os mesmos passos', async () => {
  assert.equal(pt.pedir.mensagem, 'Eu não tenho conta no GitHub. Você, que programa, assina por mim?');
  for (const f of fs.readdirSync(import.meta.dirname).filter(f => /^sem-conta\.\w\w\.js$/.test(f))) { const x = (await import(`./${f}`)).default; assert.equal(x.criar.passos.length, 4, f); assert.match(x.criar.passos[3], /Star/, f); assert.match(x.criar.idade, /[1١۱१১]\s?[3٣۳३৩]/, `${f}: a idade que o GitHub pede`); assert.match(x.pedir.mensagem, /GitHub/, f); assert.ok(x.h && x.p && x.criar.h && x.criar.p && x.criar.abrir && x.criar.botao && x.criar.projeto && x.doar && x.jaDoei && x.pedir.h && x.pedir.p, f); }
  assert.equal(en.lang, 'en');
});
test('nada é guardado nem enviado por conta própria', () => {
  assert.doesNotMatch(programa, /localStorage|sessionStorage|fetch\(|sendBeacon|openpol-gesto/); assert.equal(programa.match(/navigator\.share\(/g).length, 1);
  assert.match(programa, /https:\/\/github\.com\/signup/);
});
test('aparece depois de assinar o pacto', () => assert.match(le('pagina.js'), /function assinado[\s\S]*?sem-conta\.js/));
test('em Doar, antes do toque em "Já doei" só o botão está na página', () => {
  assert.match(le('doar.js'), /\$\('#membro'\)\?\.before\(jaDoei\(\)\)/); assert.doesNotMatch(le('doar.js'), /semConta/);
  assert.match(programa, /export const jaDoei = \(\) => el\('div\.op-botoes\.ch-ja-doei', fala\(S\), botao\(S\.jaDoei, e => \{/, 'o agradecimento, a estrela e o bloco só nascem dentro do toque');
});
test('todo texto que se manda leva o endereço da casa dentro dele: entregue à parte, muitos aplicativos o perdem', () => {
  for (const f of ['levar.js', 'sem-conta.js', 'videos.js', 'cartaz.js', '../voz/abertura/roteiro.js']) { const p = fs.readFileSync(new URL(f, import.meta.url), 'utf8'); assert.match(p, /navigator\.share/, f); assert.doesNotMatch(p, /navigator\.share\(\{[^\n]*?(\burl:|, url \})/, `${f}: o endereço vai no texto, e não em url`); }
  const semConta = fs.readFileSync(new URL('sem-conta.js', import.meta.url), 'utf8'); assert.match(semConta, /recado = \[P\.mensagem, site\]/);
});
