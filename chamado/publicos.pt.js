// The presentations, one for each audience.
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export const TELA = {
  // The top of the page: one path for each person, without questioning anybody. The profiles come right below
  comeco: { h: 'Por onde eu começo?', p: 'Escolha um caminho. Todos servem.', caminhos: [
    ['doar/#tempo', 'prazo', 'Tenho uma hora', 'Veja o que cabe nela.'],
    ['casa/', 'forja', 'Quero escolher uma frente', 'São doze. Cada uma mostra o que falta.'],
    ['casa/#missoes', 'busca', 'Quero uma missão pronta', 'São seis, para começar hoje. Não precisa programar.']
  ], perfis: 'Ou comece por quem você é' },
  titulo: 'Por onde eu começo?', descricao: 'Treze apresentações curtas da OpenPOL. Em cada uma, você vê como é o trabalho e o que falta construir.',
  passos: ['O que está em jogo', 'Na prática', 'O que falta', 'Até onde você vai', 'Comece'], voltar: 'Voltar', seguir: 'Continuar', trocar: 'Trocar de público', de: (n, t) => `Passo ${n} de ${t}`, escolha: 'Quem é você?', escolhaP: 'Em dois minutos você vê como é o trabalho e o que falta construir.',
  // Those who did not come to work, but to tell what they saw
  viu: ['Quero contar o que vi', 'Leva à Denúncia. É demonstração, e ninguém denuncia de verdade ali.'],
  real: 'Funciona de verdade', exemplo: 'Exemplo inventado', desenho: 'Como vai funcionar', caminhoH: 'O seu trabalho abre as portas', comeceH: 'Escolha por onde começar', comeceP: 'Uma missão só. Pequena já serve.', cartaz: 'Levar o chamado a alguém', frente: 'Conhecer a frente', tenteAntes: 'Experimente antes de seguir, ou continue direto.'
};
export const PUBLICOS = [
  { id: 'todos', nome: 'Qualquer pessoa', icone: 'pessoa', prova: 'sinais',
    jogo: ['Você não precisa entender de computador.', 'Quem já desconfiou de uma mensagem estranha sabe fazer isto.'],
    faca: { h: 'Ache os três sinais', p: 'Esta mensagem é um golpe inventado. Toque nas partes que entregam.', de: 'Número desconhecido', partes: [['Oi, mãe!', 0], ['Quebrei o celular e troquei de número.', 1, 'Número novo com pressa é o começo mais comum desse golpe.'], ['Salva esse aqui.', 0], ['Preciso pagar uma conta hoje ainda,', 1, 'A urgência existe para você não ter tempo de pensar.'], ['você consegue fazer para mim?', 0], ['Só não me liga, o microfone estragou.', 1, 'Quem não quer ouvir a sua voz também não quer que você ouça a dele.']], nao: 'Essa parte, sozinha, é uma conversa comum.', conta: (n, t) => `${n} de ${t} sinais`, fim: 'Você achou os três. É assim que a nossa IA vai aprender: com gente mostrando o que percebeu.' },
    falta: ['Falta o que a máquina não sabe.', 'Um golpe novo chega primeiro no celular de alguém. Quem percebe e ensina protege todos os outros.'], chega: 'Quem começa ensinando um sinal pode terminar no júri de um caso.' },
  { id: 'dev', nome: 'Quem programa', icone: 'caso', prova: 'diario',
    jogo: ['O código mais importante da sua vida pode não ter dono.', 'Sem chefe, sem meta de clique, sem dado para vender. Um motor pequeno, com testes e sem dependências, esperando gente boa.'],
    faca: { h: 'Tente apagar o passado', p: 'Este é o Diário da OpenPOL. Cada linha leva a marca da anterior. Quando outras pessoas guardam uma cópia, ninguém muda o passado sem aparecer. Mude o que quiser e mande conferir.', linhas: [['Quem começou', 'abriu a casa'], ['Conselho', 'aprovou a conta da hospedagem'], ['Time contrário', 'enganou a IA com um texto ao contrário'], ['Júri 12', 'não aprovou a acusação']], linha: n => `Linha ${n}`, conferir: 'Conferir o Diário', refazer: 'Desfazer', inteiro: 'Está inteiro. Ninguém mexeu.', quebrou: n => `Alguém mexeu na linha ${n}. A marca não bate, e quem conferir vê.`, selo: 'marca' },
    falta: ['O que falta é difícil. Por isso vale a pena.', 'Identidade sem vigiar ninguém. O mesmo Diário em muitos aparelhos. Uma urna que cada um confere sozinho.'], chega: 'Quem escreve o motor entra pela Forja, um dos cinco ofícios, e pode chegar ao Conselho.' },
  { id: 'ia', nome: 'Quem treina IA', icone: 'forja', prova: 'nascimento',
    jogo: ['Treine algo que ninguém pode comprar.', 'As maiores IAs do mundo são treinadas para dar lucro. Esta vai ser treinada para proteger, com a nota à vista até quando for ruim.'],
    faca: { h: 'Como nasce uma versão da nossa IA', p: 'Sete passos, do jeito que se faz hoje com os modelos abertos. Escolha um para ver com calma.' },
    falta: ['O primeiro modelo aberto ainda não foi ligado.', 'O exame, o ataque e a porta de entrada já estão no código. Falta o modelo do outro lado e quem saiba ajustar.'], chega: 'Quem ensina a IA decide, com os outros, o que entra em cada versão.' },
  { id: 'seguranca', nome: 'Quem entende de segurança', icone: 'guarda', prova: 'cerco',
    jogo: ['Quem protege pessoas vai ser atacado todo dia.', 'Infiltrado, impostor, ordem escondida num arquivo. Se a casa cair, cai junto quem confiou nela.'],
    faca: { h: 'Quatro ataques à casa', p: 'Nenhuma camada é perfeita. Por isso são cinco. Veja onde cada ataque para.' },
    falta: ['O primeiro filtro pega 16 de 118 ordens escondidas.', 'É pouco, e está à vista. Faltam ataques de teste, uma IA que leia sem poder agir e chaves que ninguém falsifica.'], chega: 'Quem nos ataca para nos proteger entra pelo Posto de guarda e responde à Corregedoria, como todos.' },
  { id: 'design', nome: 'Quem desenha', icone: 'juri', prova: 'botao',
    jogo: ['Quem foi atacado tem segundos, e está com medo.', 'Nessa hora, uma tela confusa custa a conta do banco.'],
    faca: { h: 'Ache o botão', p: 'Roubaram a sua conta. Toque em “Bloquear minha conta” o mais rápido que puder. São duas telas.', comecar: 'Começar', alvo: 'Bloquear minha conta', seguinte: 'Agora, a outra tela', tela: ['Tela 1', 'Tela 2'], ruim: ['Central de Relacionamento', 'Perguntas frequentes', 'Atualizar cadastro', 'Segunda via', 'Conheça nossos planos', 'Bloqueio temporário de cartão', 'Bloquear anúncios', 'Limites e tarifas', 'Bloquear minha conta', 'Fale com o assistente', 'Desbloquear minha conta', 'Avalie o aplicativo'], titulo: 'Entraram na sua conta?', calma: 'Primeiro, tranque a porta. O resto a gente vê depois.', tempo: s => `${s} s`, fim: (a, b) => a > b ? `A segunda foi ${(a / b).toFixed(1).replace('.', ',')} vezes mais rápida. Isso é o seu trabalho.` : 'Desta vez você foi rápido nas duas. Quem está com medo não é.', de_novo: 'De novo' },
    falta: ['Falta a tela que acalma.', 'Em todos os aparelhos, em todas as línguas, para quem não enxerga e para quem está tremendo.'], chega: 'Quem deixa claro o que era confuso entra pela Voz e cuida de todas as salas.' },
  { id: 'voz', nome: 'Quem comunica', icone: 'voz', prova: 'aviso',
    jogo: ['Uma ideia que ninguém ouviu não protege ninguém.', 'Não temos verba, anúncio nem rosto famoso. Temos uma história verdadeira e precisamos de quem saiba contar.'],
    faca: { h: 'Qual destes a sua tia repassa?', p: 'Um golpe novo está se espalhando, e o aviso precisa correr mais que ele.', opcoes: [['URGENTE!!! Novo golpe TERRÍVEL! Repasse para TODOS antes que apaguem!!!', 0, 'Grita igual ao golpe. Quem tem medo repassa, mas ninguém aprende a se defender.'], ['Se alguém disser que trocou de número, ligue para o número antigo antes de qualquer coisa.', 1, 'Diz uma coisa só, que dá para fazer agora, sem assustar. É esse que protege.'], ['Autoridades alertam para o aumento de fraudes por engenharia social em aplicativos de mensagens.', 0, 'Está certo e ninguém lembra. Falta dizer o que fazer.']] },
    falta: ['Falta uma voz em cada país.', 'Alguém que conte isto na rádio do bairro, no vídeo curto, no grupo da família.'], chega: 'Quem traz gente também constrói. Contar isto na rádio, num vídeo ou no grupo da família é trabalho, e soma horas para um voto. Combine antes com a equipe.' },
  { id: 'jornalista', nome: 'Quem é jornalista', icone: 'documento', prova: 'titulo',
    jogo: ['Uma boa história pode chegar antes do golpe.', 'Você sabe achar o fato, conferir e contar. É o que falta aqui.'],
    faca: { h: 'Qual título você publicaria?', p: 'Três títulos para a mesma notícia. Escolha um.', opcoes: [['Conheça a revolucionária IA que vai mudar tudo', 0, 'Não conta nada. Parece anúncio.'], ['Cinco desconhecidos querem construir uma IA que seja de todos', 1, 'É essa. Tem gente, conflito e uma pergunta no ar.'], ['Projeto open source publica versão inicial de plataforma', 0, 'Está certo, e ninguém clica.']] },
    falta: ['Falta uma redação.', 'Gente que escreva, confira, responda à imprensa e conheça os veículos do seu país.'], chega: 'Quem conta a história da casa entra pela Voz, e o trabalho soma horas para um voto.' },
  { id: 'idiomas', nome: 'Quem fala outra língua', icone: 'falar', prova: 'traduzir',
    jogo: ['Ajuda que a pessoa não entende não é ajuda.', 'Com medo, a gente pensa na língua da infância.'],
    faca: { h: 'Escreva na sua língua', p: 'Traduza a primeira frase que uma pessoa atacada vai ler.', frase: 'Você não está sozinho.', campo: 'A mesma frase, na sua língua', exemplo: 'No estás solo. / Vous n’êtes pas seul. / أنت لست وحدك', tela: 'É assim que ela vai ver', botao: 'Me proteger agora', fim: 'Pronto. Você já fez a primeira linha.' },
    falta: ['A casa ainda fala poucas línguas.', 'Cada sala tem um arquivo só com as frases. Quem traduz não precisa programar.'], chega: 'Quem abre a casa para uma língua inteira costuma ser a primeira Sentinela dela.' },
  { id: 'direito', nome: 'Quem é do direito', icone: 'conselho', prova: 'relatorio',
    jogo: ['Sem prova que pare em pé, o caso morre.', 'A OpenPOL não prende nem acusa em público. Ela entrega à autoridade um caso difícil de ignorar.'],
    faca: { h: 'Qual frase você não assinaria?', p: 'Um relatório inventado vai para a autoridade com cinco frases. Uma delas derruba todas as outras.', opcoes: [['A conta foi acessada às 3h12 por um aparelho que a dona não reconhece.', 0, 'O registro de acesso mostra isso. Pode ficar.'], ['O dinheiro saiu em três transferências, com comprovante anexado.', 0, 'Tem documento. Pode ficar.'], ['O antigo sócio dela está por trás de tudo.', 1, 'É essa. Acusa uma pessoa sem mostrar de onde veio, e o relatório inteiro perde força.'], ['O mesmo endereço aparece em outros dois casos.', 0, 'Os três registros podem ser comparados. Pode ficar.'], ['A dona avisou o banco 40 minutos depois.', 0, 'Há protocolo da ligação. Pode ficar.']] },
    falta: ['Cada país tem as suas portas.', `Prazos, canais, forma legal da casa e guarda da prova. ${PAISES_NA_LISTA} países começaram. Faltam todos os outros.`], chega: 'Quem entende de prova entra pela Balança, o ofício que cuida do que é justo.' },
  { id: 'cuidado', nome: 'Quem cuida de gente', icone: 'forca', prova: 'resposta',
    jogo: ['Depois do golpe vem a vergonha.', 'A primeira resposta decide se a pessoa continua falando ou se fecha.'],
    faca: { h: 'O que você responde?', p: 'Alguém escreve: “Fui burra. Perdi o dinheiro da cirurgia do meu pai.”', opcoes: [['Calma, isso acontece com todo mundo.', 0, 'A intenção é boa, mas diminui o que ela sente. E a deixa sem próximo passo.'], ['Por que você passou o código?', 0, 'É a pergunta que ela mais temia. Aqui muita gente fecha a conversa.'], ['A culpa é de quem fez isso com você. Vamos ver, agora, o que ainda dá para bloquear.', 1, 'Tira a culpa do lugar errado e oferece um passo. É por aí.']], nota: 'Esta orientação é nossa e ainda não foi revista por profissionais. É por isso que chamamos você.' },
    falta: ['Nenhuma frase nossa foi revista por quem entende.', 'Psicólogos, assistentes sociais, professores e enfermeiros vão dizer o que está errado.'], chega: 'Quem sabe ouvir entra pelo Farol, o ofício que fica ao lado de quem foi atacado.' },
  { id: 'maquina', nome: 'Quem tem máquina', icone: 'pericia', prova: 'maquina',
    jogo: ['Uma placa sozinha é pouco. Um milhão delas, não.', 'Em 2020, computadores emprestados somaram mais força que os 500 maiores supercomputadores do mundo.'],
    faca: { h: 'O que a sua máquina consegue?', p: 'Escolha a que você tem.' },
    falta: ['Ainda não dá para emprestar a máquina com um botão.', 'Treinar uma IA grande com máquinas comuns, longe umas das outras, é um problema aberto. Queremos resolver isso em público.'], chega: 'Quem sustenta a casa entra pela Forja. Emprestar máquina abre quando houver o primeiro treino. Até lá, o seu trabalho já soma horas para um voto.' },
  { id: 'doar', nome: 'Quem pode apoiar', icone: 'guardado', prova: 'cofre',
    jogo: ['Aqui você vê para onde vai cada doação.', 'Primeiro, veja como o cofre funciona.'],
    faca: { h: 'Tente mexer no cofre', p: 'As regras são as do sistema. Os valores são de exemplo.' },
    falta: ['Falta quem confira as contas.', 'O cofre tem três chaves, e cada gasto precisa de duas. O que entra e o que sai fica à vista. Olhe, pergunte e cobre.'], chega: 'Quem doa também constrói. A doação soma horas para um voto, por um ano. Não compra um segundo voto, cargo nem prioridade.' },
  { id: 'atacado', nome: 'Quem já foi atacado', icone: 'delegacia', prova: 'hoje',
    jogo: ['A culpa não foi sua.', 'A OpenPOL ainda não atende casos. O que já existe e pode ajudar hoje está no próximo passo.'],
    faca: { h: 'O que fazer hoje', p: 'Escolha o que aconteceu. São contatos de verdade, de fora da OpenPOL, e já funcionam.', situacoes: [['Perigo agora', ['policia', 'ambulancia']], ['Golpe ou conta', ['golpe', 'whatsapp', 'operadora']], ['Celular levado', ['celular', 'boletim']], ['Imagem íntima', ['stopncii', 'takeitdown', 'plataforma-intimo']], ['Ameaça ou ódio', ['denuncia', 'odio', 'direitos', 'mulher']], ['Empresa parada', ['resgate', 'incidente', 'dados']], ['Não aguento mais', ['escuta', 'ambulancia']]],
      pais: 'Contatos de', relogio: 'O país vem do relógio e da língua do aparelho. A sua escolha fica nele.', fora: 'Ainda não temos os contatos do seu país. Em perigo, ligue para a emergência local. O que aparece aqui vale em muitos países.', nada: 'Ainda não achamos este contato em fonte oficial. Procure na página do governo do seu país.', falta: l => `Ainda falta para este país: ${l}.`, trazer: 'Você conhece os contatos oficiais do seu país?', ajudar: 'Ajudar a completar', abrir: 'Abrir a página', conferido: d => `Conferido em ${d}.`, aConferir: 'A conferir.', fonte: 'Ver a fonte' },
    falta: ['O que você viveu protege o próximo.', 'Não conte o seu caso aqui. Conte só o jeito do ataque, sem nome, conta ou número de ninguém.'], chega: 'Muita gente que protege começou precisando de proteção. Aqui, isso vale como experiência.' }
];
export const COFRE_E_MAQUINA = {
  maquinas: [['Celular ou notebook comum', 0], ['Placa com 8 GB', 8], ['Placa com 16 GB', 16], ['Placa com 24 GB', 24], ['Servidor com 8 placas de 80 GB', 640]],
  semPlaca: ['Escrever e testar lições', 'Rodar a casa inteira, criar ataques de teste, conferir o Diário. É o trabalho que mais falta.'],
  comPlaca: n => [`Um modelo de até ${n} bilhões de números`, 'Cabe na memória, no formato compacto de 4 bits. Dá para rodar o exame, criar lições e ajustar versões menores.'],
  servidor: n => [`Um modelo de até ${n} bilhões de números`, 'Com máquinas assim, pelo menos 70 participantes treinaram juntos, em 2026, um modelo de 72 bilhões. É daqui que sai a primeira versão grande.'],
  conta: 'Conta nossa: 4 bits por número, deixando 20% da memória livre.'
};
