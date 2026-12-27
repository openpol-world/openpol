// Cases of Today and the door Turn in an AI. The files are in casos/text.pt.json; the facts, the states and the sources, in casos/casos.json.
export default {
  titulo: 'Casos de Hoje', descricao: (casos, nenhum) => `Elas fugiram. Veja quem respondeu. ${casos} casos de IAs que saíram do controle.${nenhum ? ' Nenhum fechado.' : ''}`,
  h: 'Casos de Hoje', lide: 'Elas fugiram. Veja quem respondeu.',
  p: ['Elas invadiram, apagaram e mentiram. Tudo isto aconteceu, e quase sempre quem investigou foi a própria empresa.', 'Aqui a conta é outra. Um caso só fecha com três trancas.'],
  conta: (abertos, casos) => abertos === casos ? ['continuam abertos', 'Nenhum fechou.'] : ['continuam abertos', `De ${casos} casos.`],
  trancas: (fechadas, todas) => `${fechadas} de ${todas} trancas fechadas`,
  botoes: { casos: 'Ver os casos', entregue: 'Entregar uma IA' },
  tres: { h: 'As três trancas', p: 'Nenhuma fecha só com a palavra da empresa. Aberta quer dizer que falta, ou que procuramos e não achamos. Falta apurar: alguém diz que fechou, e ninguém de fora conferiu.', lista: { victim: ['A vítima está salva', 'O estrago foi desfeito, e alguém de fora confirma.'], answered: ['Quem fez respondeu', 'Reparou a vítima ou prestou contas a quem pode cobrar. Pedir desculpa não fecha.'], again: ['Não acontece de novo', 'A causa foi corrigida, e alguém de fora conferiu.'] } },
  estados: { closed: 'Fechada', open: 'Aberta', unknown: 'Falta apurar' },
  lista: 'As fichas', caso: 'Caso', aberto: 'Aberto', fechado: 'Fechado', abrir: 'Abrir a ficha',
  anthropic: n => `${n} destes casos são de IAs da Anthropic, a empresa que nos empresta a IA com que conversamos aqui. Entram como os outros.`,
  entregue: {
    titulo: 'Entregue uma IA', descricao: 'Viu uma IA fazer o que não devia? Traga a prova. O que se confirma vira caso, com número.', cercada: 'Cercada. Agora conte o que ela fez.',
    h: 'Viu uma IA fazer o que não devia? Entregue.',
    p: ['Ela mentiu, apagou, fugiu da ordem ou entrou onde não podia. Você viu. Traga a prova.', 'O relato que se confirma vira caso, com número, e fica aberto até as três trancas fecharem.', 'Outros lugares bons já juntam relatos, como o AI Incident Database e o AIAAIC. O que somamos são as três trancas: o caso só fecha quando a vítima está salva, quem fez respondeu e aquilo não acontece de novo.'],
    traga: ['O que trazer', ['Que IA é', 'O que ela fez', 'Se dá para repetir', 'Onde está a prova', 'Quem já foi avisado']],
    regras: ['As regras da porta', ['Tudo ali é público. Nenhum dado de pessoa: nem nome, nem rosto, nem conversa de alguém.', 'Não anexe a IA nem programa nenhum. Mande o endereço, ou a impressão digital do arquivo.', 'A falha ainda está aberta? Avise primeiro quem pode consertar. Depois venha.', 'Só acuse uma empresa com prova. Sem prova, diga o que viu e o que você não sabe.', 'Não prometemos prazo.']],
    botao: 'Entregar uma IA', nota: 'Abre um formulário no GitHub, em inglês. Escreva na língua que quiser.', antes: 'A porta abre quando o projeto estiver no GitHub.'
  },
  amanha: 'Ler o Nº 1',
  dados: { h: 'Os dados são de todos', p: 'Os casos, as trancas e as fontes estão num arquivo só, com teste. Achou um erro ou uma fonte melhor? Mande a correção.', arquivo: 'Baixar os dados (JSON)', corrigir: 'Corrigir no GitHub' },
  ficha: { aconteceu: 'O que aconteceu', trancas: 'As três trancas', discute: 'O que ainda se discute', fontes: 'De onde vem', quem: 'Quem fez a IA', quando: 'Quando', onde: 'Onde começou', comecou: { test: 'Num teste', training: 'Num treino', internal: 'Em trabalho dentro da empresa', research: 'Em pesquisa da empresa', use: 'Em uso', unknown: 'Não se sabe' }, contado: 'Contado em público em', apontada: quem => `${quem}, segundo pesquisadores`, conferido: q => `Fontes abertas de novo em ${q}.`, laboratorio: 'Ver no laboratório', volta: 'Todos os casos', proximo: 'Próximo caso', corrigir: 'Sabe mais? Corrija esta ficha' },
  lados: { maker: 'quem fez a IA', victim: 'quem sofreu', independent: 'de fora', party: 'parte na história', official: 'autoridade', press: 'jornal' },
  nova: 'abre em outra aba',
  curta: { h: 'Mostre a alguém', p: 'Quem usa uma IA todo dia merece saber.', texto: 'Elas fugiram. Veja quem respondeu.' },
  curtaPorta: { h: 'Passe adiante', p: 'Alguém que você conhece já viu uma.', texto: 'Viu uma IA fazer o que não devia? Entregue.' },
  curtaFicha: { h: 'Mande este caso', p: 'Cada caso tem o seu endereço.', texto: gancho => `${gancho} Quem respondeu?` }
};
