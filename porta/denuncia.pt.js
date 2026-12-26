// The Report tab: no one knows who told, and what was told stays. Requested by the founder, December 25, 2026.
// Only the words live here. What does not change with the language (the drawing of each case, the day of the answer, the addresses) is in denuncia.js.
// Everything is made up. No text says that we received, registered or sent anything, none accuses a person, and none promises anonymity.
// aba is the name of the button beside the switch, and sos is the button for whoever is at the phone numbers, from the Order front. The pages of the house quote aba by name: change it here, change it there.
// For whoever translates: the name of the tab is the word of someone who warns and protects, never of an informer. Nothing like "vanish" or "disappear" for the person: it may sound like a threat.
// The examples must sound local: a common name, a common job, a real way of speaking, and no place or case that exists.
export default {
  sigla: 'pt', aba: 'Denúncia', sos: 'Vi um crime e quero denunciar',
  abre: { titulo: 'O que você viu?', frase: 'Ninguém sabe quem contou. O que foi contado fica.', exemplos: 'Toque num exemplo e veja' },
  aviso: 'Isto é uma simulação. Nenhuma denúncia é feita aqui.', hoje: 'Quero denunciar hoje', nota: 'O que você escreve aqui não sai do seu aparelho.',
  etapas: ['O relato', 'Sem rosto', 'A foto perde o rastro', 'Fato e opinião', 'O desenho aparece', 'O lacre', 'Chega a quem pode agir'],
  antes: { perigo: 'Se alguém corre perigo agora, ligue já. A simulação pode esperar.', agora: 'É agora, de verdade', ver: 'Ver a simulação' },
  ia: {
    intro: 'Vou mostrar com um relato inventado. É uma simulação, e nada do que você escreve sai do seu aparelho.',
    some: 'Agora olhe o centro. Você perde o rosto e se mistura a todo mundo. Ninguém sabe mais qual é você.',
    voz: n => `Um relato é uma voz. Estes ${n} são um desenho.`,
    meio: 'Isto ficou só no seu aparelho. A simulação continua.',
    entregar: 'O relato está pronto, sem nada que leve a você. Na simulação, posso entregar?', pode: 'Pode entregar', ler: 'Ler antes', nao: 'Agora não', semSim: 'Sem o seu sim, nada vai a lugar nenhum.',
    todos: 'Ninguém sabe qual deles é você. Por isso, a Guarda cuida de todos.'
  },
  tirou: { titulo: 'O relato', texto: (l, fato) => `Saíram ${l}. Ficou o fato: ${fato}` },
  // How the list of what was taken out appears in the sentence above
  sai: { nome: 'o nome', trabalho: 'o trabalho', lugar: 'o lugar', jeito: 'o jeito de falar' }, tiras: { nome: 'nome', trabalho: 'trabalho', lugar: 'lugar', jeito: 'jeito de falar' },
  foto: { titulo: 'Perícia', texto: 'Tirou da foto o lugar, a hora e o aparelho. A imagem continua igual.', etiquetas: ['Lugar', 'Hora', 'Aparelho'] },
  separa: { fato: 'Confere', nao: 'Não se confirmou', opiniao: 'Só opinião', regra: 'Denúncia não é prova. Ninguém é culpado porque alguém falou.' },
  // The word that goes under the number, in the scene
  relatos: n => n === 1 ? 'relato' : 'relatos',
  lacre: { titulo: 'Relato lacrado', texto: c => `Este é o seu código de exemplo: ${c}. Ele abre a resposta e não diz quem você é.`, guarde: 'Só o código. Nenhum nome.' },
  volta: { titulo: 'Você volta com o código', olho: 'A resposta' },
  fim: { titulo: 'Assim vai funcionar.', verdade: 'Isto foi uma simulação. Nenhuma denúncia foi feita, e nada do que você escreveu saiu do seu aparelho.', outro: 'Ver outro exemplo', ajudar: 'Ajudar a construir' },
  canais: {
    titulo: 'Para denunciar hoje', frase: 'Quem recebe denúncia são estes canais oficiais. Cada um tem a sua regra. Leia antes se ele pede o seu nome.', ver: 'Ver a simulação', agora: 'Está acontecendo agora',
    lugar: 'O seu estado ou região', escolha: 'Escolha para ver o canal', outros: 'Trabalho e animais',
    golpe: 'Golpe na internet ou no Pix', violencia: 'Violência ou discriminação'
  },
  // The words of three channels in Brazil. The address, the source and the day it was read are in denuncia.js
  mais: {
    trabalho: { quando: 'Regra do trabalho que a empresa não cumpre', nome: 'Denúncia trabalhista, da Inspeção do Trabalho', como: 'Pede conta gov.br, com o seu nome. A página diz que os seus dados ficam em sigilo na fiscalização. Não é anônima, e não dá para acompanhar por ali.' },
    'trabalho-escravo': { quando: 'Gente presa ao trabalho, ou tratada como escrava', nome: 'Sistema Ipê, da Inspeção do Trabalho', como: 'A página do governo diz que você não precisa dizer quem é.' },
    animais: { quando: 'Animal maltratado', nome: 'Delegacia de polícia', contato: 'A delegacia mais perto de você', como: 'Se está acontecendo agora, ligue 190. Pergunte se pode contar sem dar o nome: a regra muda em cada estado.' }
  },
  // Who reads the account at the end, and the sentence with the number of accounts in the case
  chega: {
    policia: ['Polícia', n => `A polícia lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`],
    rio: ['Polícia ambiental', n => `A polícia lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`],
    trabalho: ['Fiscalização', n => `A fiscalização lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`],
    animal: ['Polícia ambiental', n => `A polícia lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`]
  },
  toques: { golpe: 'Sei de um golpe', crime: 'Vi um crime', ameaca: 'Estão ameaçando alguém', trabalho: 'Tem coisa errada onde trabalho', animal: 'Estão maltratando um animal' },
  // How the person's sentence picks the example. The first that fits counts; if none fits, it is the crime
  le: [['animal', /animal|animais|cachorr|\bcao\b|\bcaes\b|\bgat[oa]s?\b|cavalo|passaro|bicho/], ['ameaca', /ameac|extors|chantag|intimid/], ['golpe', /golp|fraud|pix|cartao|falso|falsa|\bengan|estelionat|piramide/], ['trabalho', /trabalh|empresa|chefe|patrao|patroa|firma|salario|fabrica|obra\b|oficina|assedio/]],
  // relato: what is between braces gives the person away and becomes a golden bar: name, work, place and manner, in the order of your language. After it comes the fact, which stays.
  // separa: what checks out, what was not confirmed and what is only opinion, in this order. resposta: what the person reads when they come back with the code
  casos: {
    golpe: {
      relato: 'Aqui é a {nome:Nina}, {trabalho:caixa do mercadinho} da {lugar:rua das Amoras}. {jeito:Ói, presta atenção!} ', fato: 'Toda sexta, ligam para os idosos daqui e pedem a senha do cartão.',
      separa: ['As ligações pedem a senha.', 'Ligam sempre às 10h.', 'É gente que mora aqui.'], detetive: 'Comparou o relato com avisos abertos ao público. A ligação confere. A hora, não.',
      inteligencia: 'O mesmo pedido, com as mesmas palavras, em 6 cidades.', resposta: 'As linhas foram bloqueadas. Os idosos da região souberam antes da próxima sexta.' },
    crime: {
      relato: 'Meu nome é {nome:Davi}, sou {trabalho:vigia} na {lugar:estrada do Moinho}. {jeito:Vi com estes olhos!} ', fato: 'De madrugada, caminhões despejam veneno no rio.',
      separa: ['A água muda de cor de madrugada.', 'Acontece toda noite.', 'Todo mundo sabe e se cala.'], detetive: 'Comparou o relato com imagens abertas do rio. A cor da água confere em 2 noites, e não em todas.',
      inteligencia: 'A mesma mancha, rio abaixo, contada por quem pesca, planta e mora perto.', resposta: 'O despejo parou. O rio está sendo limpo, e as famílias receberam água boa.' },
    ameaca: {
      relato: 'Sou a {nome:Lia}, {trabalho:costureira}, do {lugar:prédio azul}. {jeito:Valha-me Deus!} ', fato: 'Deixam bilhetes na porta da vizinha: "Pague, ou vai se arrepender."',
      separa: ['Há 3 bilhetes com a mesma frase.', 'Alguém fica olhando a janela.', 'Eu sei quem foi.'], detetive: 'Leu os 3 bilhetes. A frase confere. O resto ainda não, e ninguém foi acusado.',
      inteligencia: 'A mesma frase, com o mesmo erro de escrita, em 5 bairros.', resposta: 'A sua vizinha não está mais sozinha. Gente treinada cuida dela, e os bilhetes pararam.' },
    trabalho: {
      relato: 'Eu sou o {nome:Tito}, {trabalho:da costura}, na {lugar:rua do Tear}. {jeito:Vou te contar, viu!} ', fato: 'A saída de emergência fica trancada com corrente durante o turno.',
      separa: ['A saída fica trancada no turno.', 'Já faz um ano.', 'Eles não ligam para ninguém.'], detetive: 'Comparou a foto com a regra de segurança. A corrente confere. O tempo, ainda não.',
      inteligencia: 'A mesma corrente, no mesmo horário, em 9 lugares de trabalho.', resposta: 'As correntes saíram das 9 portas. Hoje, todo mundo que entra consegue sair.' },
    animal: {
      relato: 'Quem fala é a {nome:Bia}, {trabalho:carteira} da {lugar:praça do Coreto}. {jeito:Gente do céu!} ', fato: 'Há cães presos no sol, sem água, num quintal.',
      separa: ['Há cães no sol, sem água.', 'São mais de trinta.', 'É gente sem coração.'], detetive: 'Olhou a foto. O sol e a falta de água conferem. Ela mostra 11 cães, e não trinta.',
      inteligencia: 'O mesmo quintal aparece ao fundo de anúncios de filhotes em 4 cidades.', resposta: 'Os 11 cães saíram de lá. Já bebem água, na sombra.' }
  }
};
