// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { pagina, conferir, aviso, lado } from './pagina.js'; import { dossie, responder } from './dossie.js'; import { TIPOS, MOCHILA } from './passos.pt.js'; import { AVISOS } from './textos.pt.js';
import { PAISES, chegar } from '../modulos/indice.js'; import { CASOS } from '../nucleo/exemplos.js';
const bom = { nome: 'Padaria de Exemplo', contato: '(00) 90000-0000', funciona: 'Balcão das 7h às 19h', horario: 'Segunda a sábado' };
const caso = () => structuredClone(CASOS.find(c => c.numero === 4812));

test('a página não tem programa, formulário, link nem campo', () => { const p = pagina(bom); assert.doesNotMatch(p, /<script|<form|<input|<a\s|https?:|<iframe|\son\w+=/i); assert.match(p, /Padaria de Exemplo/); assert.match(p, /não pede pagamento/); });
test('o que a empresa escreve não vira código', () => { const p = pagina({ ...bom, nome: '<img src=x onerror=alert(1)>', situacao: '"><script>x</script>' }); assert.doesNotMatch(p, /<img|<script/i); });
test('link, meio de pagamento e documento são recusados', () => {
  const e = (c, t) => conferir({ ...bom, [c]: t })[c];
  assert.equal(e('situacao', 'veja em https://x.test'), 'link'); assert.equal(e('contato', 'padaria-nova.com'), 'link'); assert.equal(e('funciona', 'Chave Pix: 11999990000'), 'pagamento');
  assert.equal(e('funciona', '123e4567-e89b-12d3-a456-426614174000'), 'pagamento'); assert.equal(e('funciona', '00190.00009 01234.567004 00000.000000 1 90000000010000'), 'pagamento'); assert.equal(e('funciona', 'CPF 123.456.789-09'), 'documento'); assert.equal(e('funciona', '4111 1111 1111 1111'), 'documento');
  assert.equal(conferir({}).nome, 'falta'); assert.throws(() => pagina({ ...bom, situacao: 'www.x.test' }));
});
test('telefone, e-mail e frase comum passam', () => { for (const c of ['(00) 90000-0000', '00 90000-0000', '+55 00 90000-0000', '0800 000 0000', 'contato@exemplo.com.br', 'Rua de Exemplo, 100. Telefones 3000-0000 e 3000-0001']) assert.deepEqual(conferir({ ...bom, contato: c }), {}, c); assert.deepEqual(conferir({ ...bom, funciona: 'Não pague boleto nem Pix sem ligar.' }), {}); });
test('todo tipo de lugar tem as três etapas, e todo contato existe', () => { for (const t of Object.values(TIPOS)) for (const e of ['hora', 'hoje', 'tres']) { assert.ok(t[e].length >= 3); for (const p of t[e]) { assert.ok(p.acao && p.porque); if (p.contato) assert.match(chegar('br', p.contato).link, /^https:/); } } assert.match(TIPOS.saude.hora[0].acao, /pacientes/); assert.equal(new Set(MOCHILA.map(m => m[0])).size, MOCHILA.length); });
test('os avisos funcionam vazios e preenchidos', () => { for (const k of Object.keys(AVISOS)) { assert.doesNotMatch(aviso(k, {}), /undefined|null/); assert.match(aviso(k, bom), /Padaria de Exemplo/); assert.match(aviso(k, bom), /90000-0000/); } });
test('o dossiê público não leva título, relato, pista nem fato por conferir', () => { const c = caso(), t = JSON.stringify(dossie(c)); for (const x of [c.titulo, c.relato, ...c.ganchos.map(g => g.valor), c.fatos.find(f => f.confianca !== 'conferido').texto]) assert.ok(!t.includes(x)); assert.equal(dossie(c).atraso, c.dia - c.prazos[0].ate); });
test('sem autorização ou sem fato conferido, não há relógio público', () => { const a = caso(); a.autorizado = false; assert.throws(() => dossie(a)); const b = caso(); b.fatos.forEach(f => { f.confianca = 'provável'; }); assert.throws(() => dossie(b)); });
test('a resposta sai inteira, e só quem foi atacado fecha', () => {
  const d = dossie(caso()), texto = 'Removemos o vídeo hoje, às dez horas.'; const r = responder(d, { tipo: 'resolvi', texto }); assert.equal(r.resposta.texto, texto); assert.equal(r.relogio, 'conferindo'); assert.equal(d.resposta, null);
  const c = responder(d, { tipo: 'contesto', texto, fato: 'f2' }); assert.equal(c.relogio, 'revisao'); assert.equal(c.fatos.find(f => f.id === 'f2').contestado, true);
  const p = responder(d, { tipo: 'prazo', texto, dias: 5 }); assert.equal(p.atraso, d.atraso); assert.equal(p.relogio, 'correndo');
  for (const [x, e] of [[{ tipo: 'toString', texto }, 'tipo'], [{ tipo: 'resolvi', texto: '' }, 'texto'], [{ tipo: 'contesto', texto }, 'fato'], [{ tipo: 'prazo', texto, dias: 99 }, 'dias']]) assert.throws(() => responder(d, x), { message: e });
});
test('a Ponte não pede arquivo nem senha, e não promete', () => { const ler = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8'); assert.doesNotMatch(ler('app.js') + ler('index.html'), /type: 'file'|type="file"|type: 'password'|fetch\(/); assert.doesNotMatch(ler('textos.pt.js') + ler('passos.pt.js'), /—|é seguro|vamos recuperar|garantimos/i); });
test('os passos valem em qualquer país: nenhum número, órgão ou pagamento de um lugar só', () => { const t = JSON.stringify([TIPOS, MOCHILA]) + fs.readFileSync(new URL('textos.pt.js', import.meta.url), 'utf8'); assert.doesNotMatch(t, /\b(190|192)\b|ANPD|CERT\.br|por Pix/); for (const m of PAISES) assert.ok(chegar(m.id, 'policia').numero && chegar(m.id, 'resgate').link, m.id); });
test('link e dado de pagamento de qualquer país são recusados, e telefone, data, horário e e-mail passam', () => {
  const erro = (campo, v) => conferir({ ...bom, [campo]: v })[campo];
  for (const v of ['DE89370400440532013000', 'IBAN DE89 3704 0044 0532 0130 00', 'gb29nwbk60161331926819', '032180000118359719', 'cuenta: 12345678', 'Cuenta No. 0012345678', 'Kontonummer 1234567', 'account number: 00012345', 'sort code 12-34-56', 'padaria@okaxis', 'loja.nome@ybl', 'bKash 01712345678', 'bKash: ০১৭১২৩৪৫৬৭৮', 'M-Pesa 0712345678', '123456789012', '1234567890123', 'счёт 40817810099910004312', '口座番号 1234567', 'حساب: ١٢٣٤٥٦٧٨', '0x' + 'A1'.repeat(20), 'bc1' + 'q2'.repeat(18)])
    for (const campo of ['situacao', 'contato']) assert.ok(['pagamento', 'documento'].includes(erro(campo, v)), `${campo}: ${v} passou`);
  for (const v of ['1234 5678 9012', '4111 1111 1111 1111']) assert.ok(erro('situacao', v), v);
  for (const v of ['padaria.de', 'veja em boulangerie-exemple.fr', 'tienda.es/pago', 'EXAMPLE.DE', 'пример.рф', 'loja.online', 'pay.example.in']) assert.equal(erro('contato', v), 'link', v);
  for (const v of ['(11) 5555-0100', '+55 11 95555 0100', '0800 111 0111', '+49 351 4567 89012', '0812 3456 78901', '+44 20 7946 0958', '1-800-555-0199', '+91 98765 43210', 'balcao@padaria.example', 'Rua das Flores, 123, sala 45', 'Fale no balcão. Voltamos em breve.', 'São 3 lojas: 11 5555-0100 / 11 5555-0101', '+880 1712-345678', '٠١٢٣٤٥٦٧٨٩'])
    assert.equal(erro('contato', v), undefined, v);
  for (const v of ['Seg a sex 08-12 13-18, sáb 09-13', '8h às 18h', '24.12.2026 08:00 - 18:00', '9 a.m. to 5 p.m.', '0800-1200 1300-1800', 'Desde 24-12-2026 08:30']) for (const c of ['horario']) assert.equal(erro(c, v), undefined, v);
  for (const v of ['Paramos em 24/12/2026, às 08h30. São 1.200 pedidos.', 'Attack on 2026-12-24 at 10.30am. Our S.A. office is open.', 'St.Pauli ist offen.', 'Your account is safe since 2023.']) assert.equal(erro('situacao', v), undefined, v);
});
test('a página gerada diz para que lado se lê', () => { assert.match(pagina(bom), /<html lang="pt-BR" dir="ltr">/); assert.equal(lado('ar-u-nu-latn'), 'rtl'); assert.equal(lado('ur-u-nu-latn'), 'rtl'); assert.equal(lado('en-u-nu-latn'), 'ltr'); });
