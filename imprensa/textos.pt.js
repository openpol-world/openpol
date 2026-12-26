// The press page. The text came from those who started it, on 26 December 2026: no word changes here without their yes.
// The numbers the house can count (countries, languages) come from the code, so none goes stale. {email}, {site} and {codigo} come from chamado/publicacao.js.
// A language that does not have its own yet shows the English one, and the link says so (chamado/portas.js). The kit exists in Portuguese and in English.
import { PAISES_NA_LISTA } from '../modulos/quantos.js'; import { IDIOMAS } from '../idiomas/lista.js';
export default {
  titulo: 'Imprensa', descricao: 'Fatos, comunicado, entrevista e imagens da OpenPOL, para contar esta história, a favor ou contra.',
  h: 'Imprensa', lide: 'Tudo o que você precisa para contar esta história, a favor ou contra.', p: 'Pode copiar, citar e usar as imagens sem pedir. Se achar um erro nosso, conte também.',
  botoes: { escrever: 'Escrever para nós', kit: 'Baixar o kit', real: 'O que é real e o que não é' }, assunto: 'Imprensa',
  contato: { h: 'Contato', p: ['É o nosso único e-mail. Diga o veículo e o prazo.', 'Respondemos por escrito; não damos entrevista com nome, rosto ou voz.'] },
  indice: 'Nesta página', copiar: 'Copiar', copiarEmail: 'Copiar o e-mail', copiado: 'Copiado.', naMao: 'O texto está marcado. Copie com o teclado ou com o menu do celular.', aspas: ['“', '”'],
  palavras: { h: 'Em poucas palavras', lista: [
    ['Uma frase', 'A OpenPOL é um projeto aberto para construir uma inteligência artificial que pertença a todos, começando por proteger quem é atacado na internet.'],
    ['Um parágrafo', 'A OpenPOL é um projeto aberto e mundial para construir uma inteligência artificial que pertença a todos. O primeiro trabalho dela será ajudar pessoas, pequenos negócios e grupos atacados na internet. Foi aberta ao público em 25 de dezembro de 2026 por cinco pessoas de três continentes, que escolheram não assinar. O código e as regras são públicos. O projeto está em construção e ainda não atende casos.']
  ] },
  real: { h: 'O que é real e o que não é', colunas: [
    ['Já serve hoje', [`Contatos oficiais de ${PAISES_NA_LISTA} países, com fonte e data`, 'Primeiros passos para um negócio atacado', 'O pacote aberto de telefones de emergência', 'O NeoCOP, que conversa por um modelo emprestado, para maiores de 18 anos', 'O código inteiro, para ler e testar']],
    ['É demonstração', ['A Delegacia, com casos inventados', 'A Denúncia: nada é enviado a ninguém', 'As outras salas do site']],
    ['Ainda não existe', ['A nossa própria IA', 'Atendimento de casos', 'Investigação de casos reais', 'A Carceragem, que é só uma ideia', 'A cúpula eleita']]
  ] },
  fatos: { h: 'Os fatos', lista: [
    ['Aberta ao público', '25 de dezembro de 2026.'],
    ['Quem começou', 'Cinco pessoas, de três continentes, sem assinatura.'],
    ['Línguas do site', `${IDIOMAS.length}.`],
    ['Contatos oficiais', `${PAISES_NA_LISTA} países.`],
    ['Testes automáticos', 'Mais de 1.200. Qualquer pessoa pode rodar.'],
    ['Entrega do comando', 'Quando houver 50 pessoas, de 10 países, com 12 horas de trabalho aceito cada uma, e a lista tiver ficado aberta por 21 dias, a comunidade escolhe a primeira cúpula. Quem começou fica com uma cadeira de onze.'],
    ['Dinheiro', 'Doações em bitcoin, numa carteira pública. Cada gasto precisa de duas de três chaves. Hoje, as três estão com fundadores. Um milhão de dólares vale o mesmo que doze horas de trabalho: um voto. Os votos por doação nunca passam de um terço, e não contam na escolha da primeira cúpula.'],
    ['Moeda ou token', 'Não existe e nunca vai existir.'],
    ['Tecnologia emprestada', 'O NeoCOP usa um modelo da Anthropic, e a voz é da ElevenLabs.'],
    ['Feita com IA', 'Pessoas pensaram, escolheram e dirigiram; uma IA escreveu com elas o código e os textos.']
  ] },
  casa: { h: 'Por dentro da casa', lista: [
    ['A Delegacia', 'Demonstração', 'A pessoa conta o que aconteceu e vê como seria o atendimento: proteger primeiro, abrir o caso, seguir as pistas e cobrar quem pode resolver. Os casos são inventados.'],
    ['A Denúncia', 'Demonstração', 'Mostra como alguém poderia contar um crime sem mostrar o rosto. O relato perde o nome, o lugar e o jeito de falar; a foto perde o rastro; fato e opinião são separados. Nada do que se escreve ali sai do aparelho. E a regra está na tela: denúncia não é prova.'],
    ['A Investigação', 'Ainda não existe', 'Quando a casa abrir, a IA e gente treinada vão seguir pistas juntas, e quem confere nunca é quem investigou. Ninguém invade, finge ser outra pessoa nem fala com o suspeito. A prova vai para a autoridade.'],
    ['A Carceragem', 'Ainda é uma ideia', '“Não prendemos pessoas. Prendemos ameaças.” Seria uma máquina isolada, sem internet, onde vírus e golpes são estudados para virar proteção. Cada cela só abre com duas pessoas. Falta quem desenhe a cela segura.'],
    ['O NeoCOP', 'Funciona, emprestado', 'É a voz que recebe quem chega. Conversa por texto ou por voz, funciona num modelo de outra empresa e tem limite de uso por dia. Nunca liga para ninguém, nunca pede dinheiro e nunca pede senha.'],
    ['A cúpula', 'Ainda não eleita', 'Onze cadeiras: cinco eleitas, cinco sorteadas e uma de quem começou. Dinheiro não compra cadeira nem um segundo voto.']
  ] },
  historias: { h: 'Histórias para contar', cuidado: 'Cuidado', lista: [
    { h: 'Os telefones que faltam.', p: 'Lemos as listas públicas de emergência que programas e celulares usam. Em 13 países, um número oficial não está na libphonenumber; em 8, não está na lista do Android.', cuidado: 'lemos listas, não testamos celulares. Isso não prova que uma ligação falhe.', liga: 'Ver a comparação' },
    { h: 'Dá para uma IA ser de todos?', p: 'Um projeto que critica as grandes empresas e admite que hoje usa a tecnologia de uma delas.' },
    { h: 'Fundadores com a saída escrita em regra.', p: 'Cinco desconhecidos escreveram a regra que tira o comando das mãos deles.' },
    { h: 'Confiar em quem não assina.', p: 'Eles pedem que ninguém acredite, e que todos confiram. Isso basta?' },
    { h: 'Uma polícia sem polícia.', p: 'O que uma comunidade pode fazer contra o crime digital, e onde precisa parar.' }
  ] },
  frases: { h: 'Frases para citar', atribui: 'um dos fundadores da OpenPOL, que não assinam', p: 'Todas são da entrevista aprovada.', como: 'Atribuição', lista: [
    'Não estamos procurando aprovação. Estamos procurando pessoas dispostas a ajudar a identificar o que ainda não conseguimos enxergar.',
    'Não pedimos confiança incondicional. Queremos oferecer condições para que ela seja construída.',
    'Não vamos prometer atendimento, segurança ou assistência que ainda não temos condições de oferecer.',
    'Não faria sentido defender descentralização para o mundo e manter uma estrutura permanentemente centralizada dentro do próprio projeto.'
  ], ler: 'Ler a entrevista inteira' },
  dificeis: { h: 'Perguntas difíceis', lista: [
    ['Vocês são polícia?', 'Não somos autoridade. “Polícia digital” é o nome de uma ideia: gente comum se protegendo junta. Não prendemos, não punimos, não atacamos e não substituímos a polícia de nenhum país.'],
    ['Por que confiar em quem não se identifica?', 'Não confie: confira. O código, as regras e as contas estão abertos. O anonimato não nos livra da lei.'],
    ['Quem controla o dinheiro?', 'Hoje, os fundadores. Dois deles, juntos, podem mover o cofre. Dizemos isso porque é um limite de verdade, e ele só acaba quando a cúpula eleita receber as chaves.'],
    ['Vocês criticam as grandes empresas e usam a tecnologia de uma delas?', 'Sim. É por onde dá para começar, e não é onde queremos ficar.'],
    ['É a primeira do mundo?', 'Existem outros projetos que ajudam vítimas, e alguns fazem isso muito bem. O que não encontramos em outro lugar é este conjunto: código e regras abertos, uma IA que pertença à comunidade e a entrega do comando marcada em regra. Se você conhece outro, conte para nós.'],
    ['Têm ligação com a OpenPol.org?', 'Não. É outro projeto, com nome parecido.'],
    ['E se der errado?', 'O código está aberto. Outras pessoas podem continuar sem nós.']
  ] },
  glossario: { h: 'Glossário', lista: [
    ['OpenPOL', 'o projeto. Escreve-se com POL em maiúsculas.'], ['NeoCOP', 'o personagem que conversa no site. Hoje fala por um modelo emprestado.'],
    ['Delegacia', 'a sala que mostra como será atendido quem sofreu um ataque.'], ['Denúncia', 'a parte da Delegacia para quem viu um crime.'],
    ['Inquérito Digital', 'o registro de um caso, do começo à solução.'], ['Carceragem', 'a ideia de uma máquina isolada para estudar ameaças. Não guarda pessoas.'],
    ['Sentinela', 'quem passou no treino e na prova para entrar em casos. Ainda não há nenhuma.'], ['Patrulheiro', 'quem vai fazer o primeiro atendimento e procurar golpes à vista de todos.'],
    ['Cúpula', 'o grupo de onze pessoas que vai comandar, por eleição e sorteio. Na entrevista, ela se chama Conselho.'], ['Anciões', 'as cinco pessoas que começaram.'], ['Cofre', 'a carteira pública das doações.'],
    ['Missão', 'uma tarefa aberta a qualquer pessoa. Doze horas aceitas dão um voto, por um ano.'],
    ['Modelo de IA', 'o programa treinado que entende e escreve.'], ['Modelo aberto', 'aquele que qualquer um pode baixar e usar.'],
    ['Deepfake', 'imagem, voz ou vídeo falso, feito por IA, que imita alguém.']
  ] },
  comunicado: { h: 'Comunicado', copiar: 'Copiar o comunicado', titulo: 'OpenPOL abre ao público e convida o mundo a construir uma IA que seja de todos',
    sub: 'Projeto criado por cinco pessoas que não assinam começa pela proteção de quem é atacado na internet, e já marcou em regra a saída delas do comando.', dia: '26 de dezembro de 2026.',
    texto: [
      'Está aberta ao público a OpenPOL, um projeto comunitário para construir uma inteligência artificial que não pertença a nenhuma empresa. O primeiro trabalho dessa IA será ajudar pessoas, pequenos negócios e grupos atacados na internet.',
      `O projeto está em construção e diz isso abertamente: ainda não atende casos e ainda não tem IA própria. Quem visita o site, disponível em ${IDIOMAS.length} línguas, encontra contatos oficiais de ${PAISES_NA_LISTA} países e uma demonstração, com casos inventados, de como funcionariam uma delegacia digital e um sistema de denúncia.`,
      'A primeira coisa pronta para uso é uma lista aberta de telefones de emergência. Ao compará-la com duas listas públicas usadas por programas e celulares, o projeto viu que, em 13 países, pelo menos um número oficial não está na libphonenumber; em 8, não está na lista pública do Android. A comparação foi feita com as listas, não com aparelhos, e não mostra que alguma ligação falhe.',
      'Os cinco fundadores, de três continentes, escolheram não se identificar. Quando houver 50 colaboradores de 10 países, com 12 horas de trabalho aceito cada um, a comunidade escolherá uma cúpula de onze pessoas. Os fundadores ficarão com uma cadeira.',
      '“Não pedimos confiança incondicional. Queremos oferecer condições para que ela seja construída”, diz um deles.',
      'O código é aberto. O projeto recebe doações em bitcoin numa carteira pública e afirma que nunca lançará moeda ou token.'
    ],
    sobre: ['Sobre a OpenPOL', 'projeto aberto e mundial para construir uma IA que seja de todos, começando pela proteção de quem é atacado na internet. Não é autoridade e não substitui a polícia de nenhum país.'],
    onde: { site: 'Site', codigo: 'Código', email: 'Imprensa' } },
  kit: { h: 'Kit de imprensa', p: 'A imprensa pode usar o nome, o símbolo, o rosto do NeoCOP e as fotos de tela para noticiar a OpenPOL, a favor ou contra, sem pedir.', tudo: 'Baixar tudo num arquivo só', videos: ['videos/', 'Os vídeos'], permissao: 'A permissão, por escrito', trabalhar: ['casa/#imprensa', 'Quero trabalhar com vocês'],
    imagens: { simbolo: 'O símbolo, para fundo claro', 'simbolo-escuro': 'O símbolo, para fundo escuro', neocop: 'O NeoCOP', capa: 'A capa', 'tela-inicio': 'A página inicial', 'tela-delegacia': 'A Delegacia, com caso inventado', 'tela-denuncia': 'A Denúncia, com caso inventado', 'tela-neocop': 'A conversa com o NeoCOP', 'tela-contatos': 'Os contatos oficiais', 'tela-plano': 'O plano' },
    textos: { comunicado: 'O comunicado, em texto', entrevista: 'A entrevista, em texto' } }
};
