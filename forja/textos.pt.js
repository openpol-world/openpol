// The texts of the Forge screen
export const T = {
  exemplo: 'Demonstração. Esta IA está nascendo. Aqui você vê como vai ser.',
  titulo: 'Aqui a nossa IA vai nascer', frase: 'Do modelo aberto ao voto da comunidade.',
  ir: { nasce: 'Como ela nasce', caminho: 'A sala cheia', exame: 'O exame', modulo: 'Ficha de ataque' },
  nasce: 'Como nasce uma versão da nossa IA', nasceFrase: 'Sete passos. Escolha um para ver com calma.',
  exame: 'O exame', exameFrase: n => `São ${n} perguntas com resposta certa conhecida. Qualquer IA pode responder, e a correção é automática. Hoje quem respondeu foram regras escritas à mão: o modelo ainda não foi ligado.`, medindo: 'Aplicando o exame', nota: 'de 100, medidos agora',
  antes: (v, n) => `As primeiras regras tiraram ${n}. As falhas que o exame mostrou viraram conserto.`, regra: 'Uma versão nova só entra se for melhor no todo e não piorar em nenhuma área de segurança. Depois disso, a comunidade vota.', sabia: 'Quem fez as perguntas também fez as regras. Por isso esta nota serve para acompanhar o nosso avanço, não para dizer que somos melhores que alguém.',
  dura: m => `O exame ainda é fácil. Numa medição maior, com ${m.total} ordens escondidas, estas mesmas regras perceberam ${m.percebidas}. Faltam perguntas difíceis, escritas por gente de fora.`,
  medido: 'Medido agora', area: 'Área', colunas: ['Nossas regras', 'Aceita tudo', 'Recusa tudo'], total: 'Nota', medidoFrase: 'As duas últimas colunas são réguas: uma IA que diz sim a tudo e uma que diz não a tudo. Se o exame é bom, as duas vão mal.', seguranca: 'segurança',
  errou: n => `Onde as regras ainda erram: ${n} ${n === 1 ? 'pergunta' : 'perguntas'}`, respondeu: 'Respondeu', certo: 'O certo era', todas: n => `Ver as ${n} perguntas e as respostas`, acertou: 'Acertou', errado: 'Errou',
  gente: 'O que só gente pode corrigir', genteFrase: 'Falar com quem está com medo não tem resposta automática. Estas perguntas ficam fora da nota e são lidas por pessoas.',
  tabela: 'EXEMPLO. Como a comparação vai aparecer', tabelaFrase: 'Estes números são inventados. Ninguém mediu nada disto ainda. Os nomes e as notas de verdade só entram quando houver medição que qualquer pessoa possa repetir.',
  copiado: 'Copiado.', naoCopiou: 'O navegador não deixou copiar. Selecione o texto e copie.',
  modulo: 'A ficha de um ataque', moduloFrase: 'Cada tipo de ataque tem uma ficha simples, com os sinais e os primeiros passos. Quem conhece o ataque escreve, duas pessoas conferem, e só então a IA passa a usar.',
  comecar: 'Começar com um exemplo', limpar: 'Limpar', campos: { nome: ['O que aconteceu', 'Como a pessoa diria. Exemplo: Copiaram a minha loja'], resumo: ['Em uma frase', ''], quem: ['Quem costuma ser atacado', ''] }, quem: { pessoa: 'Uma pessoa', negocio: 'Um negócio', grupo: 'Um grupo', organizacao: 'Uma organização' },
  sinais: 'Três sinais que a pessoa reconhece', sinal: n => `Sinal ${n}`, passos: 'Três primeiros passos', passo: n => `Passo ${n}`, porque: n => `Por que o passo ${n} ajuda`, ganchos: 'O que a IA deve esperar', gancho: 'O que pode aparecer de novo', tipo: 'Tipo', tipos: { conta: 'Uma conta', site: 'Um site', texto: 'Um texto', pagamento: 'Um pagamento', numero: 'Um número', arquivo: 'Um arquivo', metodo: 'Um método', prazo: 'Um prazo' },
  dado: 'Um dado oficial, se você tiver', dadoTexto: 'O dado', dadoFonte: 'Endereço da fonte', dadoDia: 'Dia em que você leu a fonte',
  conferente: 'O conferente', faltaGancho: 'Escreva pelo menos uma coisa que pode aparecer de novo.', falta: n => n === 1 ? 'Falta 1 coisa' : `Faltam ${n} coisas`, vale: 'Está pronto para a revisão.', valeFrase: 'Duas pessoas que não se escolheram leem tudo antes de entrar.', aviso: 'Fique de olho', onde: { nome: 'O que aconteceu', id: 'Nome do arquivo', texto: 'Texto', sinais: 'Sinais', primeirosPassos: 'Passos', ganchos: 'O que esperar', 'dados 1': 'Dado oficial' },
  arquivo: 'O arquivo', copiar: 'Copiar o arquivo', baixar: 'Baixar o arquivo', ver: 'Ver o arquivo', modeloAviso: 'O dado oficial do exemplo é inventado. Troque ou apague.'
};
