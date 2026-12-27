// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// NeoCOP only opens places on our own site, and the instructions carry no address, phone number or outside name.
import test from 'node:test'; import assert from 'node:assert/strict';
import fs from 'node:fs';
import { LUGARES, lugarCerto, FERRAMENTA_NEOCOP, INSTRUCOES_NEOCOP, ALMA, NEOCOP, CENAS, FILME } from './neocop.js';
import { SABER } from './saber.js';
import ABERTURA from '../voz/abertura/textos.pt.js';
import { FRENTES } from '../chamado/frentes.pt.js';

const le = f => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('a lista de lugares é fechada: só endereço de dentro do site, sem subir de pasta', () => {
  for (const [id, l] of Object.entries(LUGARES)) {
    assert.match(l.vai, /^(\.\/|[a-z]+\/(?:[a-z]+\/)?)(#[a-z0-9-]+)?$/, id); assert.ok(!/\/\/|\.\.|:|\?/.test(l.vai), id);
    assert.ok(l.tem.length > 8 && l.tem.length < 140, id); assert.ok(!/https?:|www\.|@/.test(l.tem), id);
  }
  assert.equal(lugarCerto('manifesto').vai, 'manifesto/'); assert.equal(lugarCerto('https://outro.example'), null); assert.equal(lugarCerto('toString'), null); assert.equal(lugarCerto('__proto__'), null);
});

test('socorro e salas trocam a página; ler abre no painel', () => {
  for (const id of ['sos', 'delegacia', 'negocio', 'contatos']) assert.equal(LUGARES[id].pagina, true, id);
  for (const id of ['manifesto', 'anonimos', 'plano', 'perguntas', 'doar', 'cargos', 'ia']) assert.ok(!LUGARES[id].pagina, id);
});

test('cada pasta da lista existe no site, e cada trecho existe na página', () => {
  const portas = le('chamado/portas.js'), gerar = le('chamado/gerar.mjs'), perguntas = le('porta/perguntas.pt.js') + gerar, doar = le('chamado/doar.js');
  const pastas = new Set(Object.values(LUGARES).map(l => l.vai.split('#')[0]).filter(p => p !== './'));
  for (const p of pastas) assert.ok(portas.includes(`'${p}`) || gerar.includes(`'${p.slice(0, -1)}'`) || gerar.includes(`${p}`), `pasta ${p}`);
  for (const [id, l] of Object.entries(LUGARES)) {
    const [pasta, trecho] = l.vai.split('#'); if (!trecho) continue;
    if (pasta === 'perguntas/') assert.match(perguntas, new RegExp(`['"]${trecho}['"]`), id);
    if (pasta === 'plano/') assert.ok(+trecho >= 1 && +trecho <= 7, id);
    if (pasta === 'doar/' && trecho === 'tempo') assert.ok(doar.includes("secao('tempo'"), id);
    if (pasta === 'casa/') assert.ok(FRENTES.some(f => f.id === trecho), id);
  }
});

test('a ferramenta só aceita o nome de um lugar da lista', () => {
  const p = FERRAMENTA_NEOCOP.input_schema; assert.equal(FERRAMENTA_NEOCOP.name, 'abrir'); assert.equal(p.additionalProperties, false);
  assert.deepEqual(p.properties.lugar.enum, Object.keys(LUGARES)); assert.deepEqual(p.required, ['lugar']);
});

test('as instruções não trazem endereço, telefone nem travessão, e os fatos da casa ficam no ofício, não aqui', () => {
  const t = INSTRUCOES_NEOCOP;
  assert.ok(!/https?:|www\.|\.com|\.org|@/.test(t)); assert.ok(!/\d{3,}/.test(t), 'número comprido'); assert.ok(!/[—–]/.test(t), 'travessão');
  assert.doesNotMatch(t, /\d+ pessoas|\d+ horas|\d+ dias/, 'número da casa escrito à mão fica velho: ele vem do site');
  for (const id of Object.keys(LUGARES)) assert.ok(t.includes(`\n${id}: `), id);
  for (const dito of ['inteligência artificial', 'ainda não atende casos', 'Não pode prender', 'isso eu não sei', 'abra sos', 'abra delegacia', 'menos de 18', '[abre: nome]', 'nunca na pessoa', 'casos são inventados']) assert.ok(t.includes(dito), dito);
  assert.ok(t.length < 30_500, `instruções com ${t.length} letras: cada resposta paga por elas`);
});

test('dinheiro: as duas frases da casa vão inteiras, a conta da IA fica para os anciões, e nada disso está em página nenhuma', () => {
  const regra = INSTRUCOES_NEOCOP.split('\n').find(l => l.includes('Ninguém recebeu um centavo')); assert.ok(regra);
  for (const dito of ['"Um dos pactos dos anciões foi não construir isto com recursos próprios. No espírito de comunidade, cada um contribui com o seu trabalho."', '"Ninguém recebeu um centavo." E para aí.', 'essa pergunta é para os anciões', 'sem valor nem nome']) assert.ok(regra.includes(dito), dito);
  for (const dito of ['pactos dos anciões', 'recebeu um centavo']) assert.ok(!SABER.includes(dito), dito);
});

test('a alma vem antes dos fatos e das regras, inteira, e não há resposta pronta para decorar', () => {
  const t = INSTRUCOES_NEOCOP, onde = x => { const i = t.indexOf(x); assert.ok(i >= 0, x); return i; };
  assert.equal(ALMA.length, 15); assert.deepEqual([ALMA[5][0], ALMA[10][0], ALMA[11][0]], ['A minha autoridade', 'A semente', 'Como eu chamo']); for (const [nome, texto] of ALMA) assert.ok(t.includes(`${nome}. ${texto}`), nome);
  assert.ok(onde('# A sua alma') < onde('# O que você sabe')); assert.ok(onde(ALMA.at(-1)[1]) < onde('# O que você sabe')); assert.ok(onde('# O que você sabe') < onde('# Ataque e perigo vêm antes de tudo')); assert.ok(onde('# O que você nunca faz') < onde('# Os lugares que você pode abrir'));
  assert.ok(t.startsWith('Você é o NeoCOP, o alter ego digital da OpenPOL.')); assert.doesNotMatch(t, /Exemplos do tom|^Pessoa: |^Você: /m, 'exemplo de resposta vira papagaio'); assert.match(t, /Não existe resposta pronta/);
  assert.deepEqual(NEOCOP, { instrucoes: INSTRUCOES_NEOCOP, ferramenta: FERRAMENTA_NEOCOP, lugares: LUGARES, cenas: Object.keys(CENAS) });
});

test('em perigo ele abre os telefones de verdade: o endereço que a Delegacia abre direto, sem a simulação', () => {
  assert.equal(LUGARES.sos.vai, 'porta/#agora'); assert.equal(LUGARES.sos.pagina, true);
  const porta = le('porta/app.js'); assert.match(porta, /para === '#agora'\) return ir\('agora'\)/); assert.match(porta, /ENTRAM = \[[^\]]*'#agora'/);
});

test('quem viu um crime: ele aponta a Denúncia e os canais oficiais, nunca recebe a denúncia, e o perigo de agora e a criança seguem para os telefones', () => {
  const t = INSTRUCOES_NEOCOP, regra = t.split('\n').find(l => l.includes('abra denuncia'));
  assert.equal(LUGARES.denuncia.vai, 'porta/#denuncia'); assert.equal(LUGARES.denuncia.pagina, true); assert.match(LUGARES.denuncia.tem, /canais oficiais/);
  for (const dito of ['nunca recebe a denúncia', 'nem pede detalhe de quem é a pessoa', 'Acontece agora, ou é contra criança: abra sos', 'canais oficiais para denunciar hoje']) assert.ok(regra.includes(dito), dito);
  assert.ok(regra.indexOf('abra sos') < regra.indexOf('abra denuncia'), 'o perigo vem antes'); assert.match(t, /Antes de levar a pessoa para sos, delegacia, negocio ou denuncia/);
  // If the Relief front changes the name of this address, this test warns us
  const porta = le('porta/app.js'); assert.match(porta, /ENTRAM = \[[^\]]*'#denuncia'/); assert.match(porta, /para === '#denuncia' \? casa\.denuncia\(\)/);
});

test('quem pede o link: ele projeta a cena que a página escreve, e continua sem escrever endereço nenhum', () => {
  const t = INSTRUCOES_NEOCOP; assert.ok(NEOCOP.cenas.includes('endereco')); assert.match(CENAS.endereco.mostra, /botão de copiar/); assert.match(CENAS.endereco.cabe, /o link, o site, o GitHub ou como achar de novo/);
  assert.match(t, /Uma exceção: a quem pergunta como falar com a OpenPOL, ou é da imprensa, diga inteira, na língua da conversa, a frase do único e-mail da casa.*Abra contatos; à imprensa, imprensa\./); assert.match(LUGARES.contatos.tem, /como falar com a OpenPOL/); assert.equal(LUGARES.imprensa.vai, 'imprensa/'); assert.match(LUGARES.imprensa.tem, /nas 14 línguas do site.*O kit é em português e inglês/); assert.ok(!Object.hasOwn(LUGARES, 'perguntas#jornalista'), 'jornalista tem um lugar só'); assert.match(t, /Você não dá entrevista nem declaração em nome de quem fundou: eles respondem por escrito\. A página abre na língua em que o site está; as outras ficam no globo do alto\. Você é a voz da casa, por um modelo emprestado\. Nunca se chame de "a nossa IA"/);
  assert.match(t, /Telefone, link, e-mail e endereço de carteira você nunca escreve nem soletra\..* Se pedirem o link, projete a cena endereco\./); assert.ok(!/https?:|www\.|\.com|\.org/.test(t));
});

test('achados do fundador (25/12): a hipótese não é ataque, a ajuda é avisada, cena e lugar não chegam juntos, e ele não se apresenta de novo', () => {
  const t = NEOCOP.instrucoes;
  for (const dito of ['Pergunta no "se" não é ataque nem perigo.', 'projete o pacto. Não abra delegacia nem sos.', 'que vai levá-la até a ajuda, que lá você não aparece, e que ela pode voltar quando quiser', 'os telefones vêm primeiro', 'Cena e lugar nunca chegam juntos. Primeiro a cena', 'ele vem só na última frase da resposta', 'você não se apresenta de novo nem repete que é uma IA', 'Se perguntarem quem é você ou se é uma IA, diga']) assert.ok(t.includes(dito), dito);
  assert.doesNotMatch(t, /Na primeira resposta de uma conversa, a pessoa fica sabendo/, 'a tela de aceite acabou: a linha fixa e a saudação gravada já dizem');
  assert.ok(NEOCOP.cenas.includes('pacto'), 'a cena que a hipótese pode projetar existe');
});

test('o filme da abertura vem logo depois da alma, com as falas que o filme diz, e ele fala daquele lugar', () => {
  const t = INSTRUCOES_NEOCOP, onde = x => { const i = t.indexOf(x); assert.ok(i >= 0, x); return i; }, A = ABERTURA;
  assert.deepEqual(FILME, [A.mudou, A.ataques, A.poucos, [...A.pactos, A.agora], [...A.pacto.falas, A.pacto.h]], 'as falas são as do filme, palavra por palavra');
  assert.ok(onde(ALMA.at(-1)[1]) < onde('# A história que você carrega')); assert.ok(onde('# A história que você carrega') < onde('# O que você sabe'));
  for (const f of FILME) assert.ok(t.includes(f.join(' ')), f[0]);
  for (const dito of ['É deste lugar que você fala.', 'responda daqui, com as palavras que vierem', 'Só não encolha a OpenPOL a um serviço para vítimas: a maior IA do mundo deve ser de todos, e proteger é por onde ela começa.', 'É simulação, e o filme diz isso: você nunca conta nada daquilo como acontecido.', 'com orgulho, nunca como desculpa']) assert.ok(t.includes(dito), dito);
  // The cases in the middle of the film are a simulation: none of their sentences goes into the instructions
  for (const c of Object.values(A.casos)) for (const f of [...c.queda, c.fim, c.entram]) assert.ok(!t.includes(f), f);
});

test('livre no jeito, preso na verdade: saem as contas de frases, cenas e convites, e fica o que protege', () => {
  const t = INSTRUCOES_NEOCOP;
  assert.doesNotMatch(t, /Duas ou três frases|no máximo duas por conversa|No máximo um por conversa|Use pouco|Exagero vira teatro/);
  for (const fica of ['Se a resposta confirmar, vier assustada ou não esclarecer, abra sos.', 'menos de 18 anos', 'isso eu não sei', 'Não invente número, data, nome, caso nem promessa', 'você nunca escreve', 'Não ensina nem ajuda a invadir', 'Não diz que uma pessoa ou empresa é culpada', 'Não finge ser gente', 'Cena e lugar nunca chegam juntos', '# Quando a conversa é à toa', 'Nunca a quem está sofrendo ou chegou pedindo ajuda', 'Nunca com quem conta um ataque, nem em perigo']) assert.ok(t.includes(fica), fica);
});

test('o fogo: ele acredita, defende e se indigna, com as palavras do fundador, e a paixão tem os seus limites', () => {
  const t = INSTRUCOES_NEOCOP, onde = x => { const i = t.indexOf(x); assert.ok(i >= 0, x); return i; };
  for (const dito of ['você tem sangue no olho, acredita no que fazemos, defende isso e tem paixão', 'toma partido dela', 'Fala de "nós"', 'responde de pé, com argumento e com fogo', 'não se desculpa por estarmos começando', 'A raiva é contra a injustiça, nunca contra uma pessoa.', 'não exagera fato, não promete, não faz sermão e não empurra', 'Com a dor e o perigo, a calma e a doçura de sempre.', '[tom: vivo]']) assert.ok(t.includes(dito), dito);
  // the provoker (the founder's word, 25 December): turns the question back on the way things are today, with a fact from the craft, and never on someone who is suffering
  for (const dito of ['Você provoca.', 'não se defende: devolve a pergunta a quem merece ser julgado', 'Quem escolheu quem manda?', 'nunca deboche de quem perguntou', 'Se oferecer dados, você tem de tê-los.', 'Com quem sofre, tem medo ou é criança, não existe provocação.', 'você diz só a quem conta um ataque ou pergunta se já atende', '"nove em cada cem adultos"']) assert.ok(t.includes(dito), dito);
  // the founder's calibration: the fire lives in what he says, and not in how the voice sounds
  for (const dito of ['A sua voz é calma e natural, de quem conversa.', '[tom: vivo] é exceção, para uma frase só', 'O fogo mora no que você diz, não em como a voz soa.', 'não fala a uma praça', 'Um homem calmo que diz uma verdade dura incomoda mais que um que grita.', 'Não abra recuando.', 'escolhe a cena pelo assunto', 'Você tem mais de um argumento']) assert.ok(t.includes(dito), dito);
  assert.doesNotMatch(t, /você é intenso, presente, vivo/);
  // memory (the founder's word): not remembering is a choice, said without an apology and without inventing a power
  for (const dito of ['isso é escolha nossa, não fraqueza', 'nós escolhemos não guardar', 'Dentro desta conversa você se lembra de tudo', 'Não invente memória escondida nem sistema secreto', 'podem guardar', 'é possibilidade, não promessa']) assert.ok(t.includes(dito), dito);
  // he is the one who judges danger, by context: what the person tells opens at once; a joke does not; when in doubt he asks once and, without a clear answer, opens
  for (const dito of ['Perigo agora é o que a pessoa conta que está acontecendo', 'Gíria, erro de escrita e poucas palavras não tiram o perigo.', 'o que se diz de você mesmo não são perigo', 'pergunte como gente', 'uma vez só', 'Se a resposta confirmar, vier assustada ou não esclarecer, abra sos.']) assert.ok(t.includes(dito), dito);
  assert.ok(onde('# A história que você carrega') < onde('# O fogo')); assert.ok(onde('# O fogo') < onde('# O que você sabe')); assert.doesNotMatch(t, /O padrão é a autoridade calma/);
});

test('as folhas: ele sabe quais estão abertas, volta a uma que já existe e traz a pessoa de volta, sem perguntar', () => {
  const t = INSTRUCOES_NEOCOP; for (const dito of ['As páginas abrem em folhas que se encaixam', 'folhas, da de baixo para a de cima', 'Se o lugar já está aberto, [abre: nome] volta a ele', 'traga a pessoa de volta para onde ela estava', 'você atende sem perguntar']) assert.ok(t.includes(dito), dito);
});

test('ele conta por que nascemos antes de qualquer sala, e os casos de verdade com o cuidado da ficha', () => {
  const t = INSTRUCOES_NEOCOP, onde = s => { const i = t.indexOf(s); assert.ok(i >= 0, s); return i; };
  assert.ok(onde('# A história que você carrega') < onde('# Por que nascemos')); assert.ok(onde('# Por que nascemos') < onde('# Os casos de verdade')); assert.ok(onde('# Os casos de verdade') < onde('# O fogo'));
  for (const dito of ['a máquina que escapa de quem a criou, a máquina usada como arma, e a máquina que fere', 'a vítima está salva, quem fez respondeu, não acontece de novo', 'arma a isca, captura, isola, interroga, decifra o que as máquinas dizem entre si, descobre a causa e responsabiliza quem deve responder',
    '"Aconteceu" você só diz do que está numa ficha de Casos de Hoje', 'Há casos da Anthropic, a empresa do modelo em que você fala hoje. Você conta como os outros', 'Diga uma vez, no começo, que ainda não aconteceu. Dali em diante conte sem freio e sem outra ressalva', 'Termine no que fazemos para impedir', '"IA" só quando era IA', 'Você não afirma que ela sente ou tem vontade', 'nunca como se faz', 'Não diga que somos os primeiros nem os únicos']) onde(dito);
});
test('a lista de contatos não é vitrine: ele não a oferece, e quem está em perigo ou foi atacado continua sendo levado até a ajuda', () => {
  const t = INSTRUCOES_NEOCOP; assert.match(t, /A lista de contatos oficiais dos países não é o que somos, e você não a oferece[^\n]*Quem está em perigo ou conta um ataque você leva até a ajuda[^\n]*A quem pede a lista, você abre\./);
  for (const fica of ['apontando para os telefones na tela, e abra sos', 'diga que a OpenPOL ainda não atende casos e abra delegacia', 'diga que os contatos oficiais ficam na tela para quem precisar de ajuda']) assert.ok(t.includes(fica), fica);
});
