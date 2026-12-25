// All the Academy texts, in Portuguese.
export const A = {
  titulo: 'O caminho até a guarda', frase: 'Usar a OpenPOL é de todos. Comandar a IA é de quem mostrou que pode. Menor de idade não trabalha em casos, mas pode pedir ajuda.',
  lugares: { nome: 'Lugares da Academia', caminho: 'O caminho', assistir: 'Ver um Juramento', linhagem: 'A linhagem' }, seis: 'Os seis passos', quantos: (n, t) => `${n} de ${t} feitos`, chegou: 'Você fez o caminho inteiro', irPasso: 'Ir para este passo', iguais: 'Igual para todos', gratis: 'Ninguém compra o lugar',
  fundador: 'Quem fundou a OpenPOL também passa por aqui. Mesma Prova, um voto.', livre: 'Participar é de graça. Sair é livre, e quem sai pode voltar.',
  comecar: 'Começar', seguir: 'Continuar o caminho', feito: 'Feito', agora: 'Agora', depois: 'Depois', voltar: 'Voltar ao caminho', recomecar: 'Recomeçar o caminho',
  passos: {
    oficio: ['Descobrir o ofício', 'Quatro situações. O que você faria primeiro?'], ouvinte: ['Ouvinte', 'Acompanhe três casos do começo ao fim. Não opine: anote o que faria e compare.'], aprendiz: ['Aprendiz', 'Receba um mestre. Trabalhe no seu ofício e em outros dois.'],
    prova: ['A Prova', 'Um caso difícil, sem ajuda, com uma mentira no meio.'], obra: ['A Obra', 'Deixe algo que outros usem sem você.'], juramento: ['O Juramento', 'Cinco pessoas de cinco países recebem você.']
  },
  naoAgora: 'Este passo ainda não abriu.', naoAgoraTxt: 'Cada passo prepara o seguinte. O próximo é este.',
  oficio: {
    titulo: 'O que você faria primeiro?', de: (n, t) => `Situação ${n} de ${t}`,
    situacoes: [
      { cena: 'Às 23h, uma pessoa escreve: “Caiu tudo. Não sei nem por onde começar.”', opcoes: [['farol', 'Responder agora: “Estou aqui. Uma coisa por vez.”'], ['rastro', 'Perguntar o que ela viu primeiro, e a que horas'], ['forja', 'Montar uma lista que sirva para a próxima pessoa também'], ['voz', 'Achar as palavras que ela consegue ler com medo'], ['balanca', 'Conferir que ninguém peça a ela mais do que precisa']] },
      { cena: 'A IA diz que dois casos têm o mesmo autor.', opcoes: [['balanca', 'Pedir para ver a prova antes de aceitar'], ['rastro', 'Procurar uma terceira ligação'], ['farol', 'Pensar em como contar isso às duas pessoas'], ['forja', 'Ver por que a IA achou isso e melhorar o jeito dela'], ['voz', 'Explicar a ligação de um jeito que qualquer um entenda']] },
      { cena: 'Uma empresa ignora o pedido há dez dias.', opcoes: [['voz', 'Contar em público só o que está provado, com a data'], ['balanca', 'Ler a regra e achar o prazo que ela descumpriu'], ['rastro', 'Descobrir se ela ignorou outros casos iguais'], ['forja', 'Criar um aviso que cobre sozinho, todo dia'], ['farol', 'Ligar para quem espera e dizer em que pé está']] },
      { cena: 'O caso acabou bem. Sobrou uma hora.', opcoes: [['forja', 'Transformar o que deu certo em ferramenta'], ['voz', 'Traduzir a lição para outro idioma'], ['farol', 'Escrever para a pessoa daqui a uma semana'], ['balanca', 'Rever o caso e anotar onde erramos'], ['rastro', 'Procurar quem pode ser o próximo alvo']] }
    ],
    resultado: 'O seu ofício é', poder: { farol: 'Não deixa ninguém se perder.', rastro: 'Vê o que está escondido.', forja: 'Cria as ferramentas.', voz: 'Faz o mundo ouvir.', balanca: 'Protege a Ordem dela mesma.' },
    primeira: { farol: 'Na primeira hora, você reescreve uma resposta fria da IA.', rastro: 'Na primeira hora, você resolve um caso inventado.', forja: 'Na primeira hora, você corrige uma missão pronta ou tenta enganar a IA.', voz: 'Na primeira hora, você traduz uma tela para o seu país.', balanca: 'Na primeira hora, você confere uma linha do Atlas na lei.' },
    segundo: o => `${o} veio logo atrás. Os cinco ofícios têm o mesmo voto.`, comeca: 'O seu começo', escolher: 'Escolher', quais: 'Qual é o seu ofício?', ficar: 'Ficar com este', outro: 'Prefiro outro'
  },
  ouvinte: {
    frase: 'Anote o que você faria. Só depois aparece o que foi feito. Não existe nota.', vez: 'A sua vez', momento: (n, t) => `Momento ${n} de ${t}`, repare: 'Repare no que foi igual', campo: 'O que você faria?', comparar: 'Comparar', seguinte: 'Seguir', voce: 'Você anotou', foi: 'O que foi feito', porque: 'Por quê', fim: 'Como terminou', proximo: 'Próximo caso', acabou: 'Os três casos terminaram.', acabouTxt: 'Em todos, alguém ficou, e ninguém acusou antes da hora.', curta: 'Uma linha já basta.', caso: (n, t) => `Caso ${n} de ${t}`
  },
  casos: [
    { id: 'o1', titulo: 'A voz do neto', quem: 'Uma avó de 78 anos', momentos: [
      { dia: 'Dia 1, 14h', cena: 'Ela recebeu uma ligação com a voz do neto pedindo dinheiro. Mandou. Agora está com vergonha de contar.', feito: 'Antes de qualquer pergunta: “A voz era igual mesmo. Isso enganaria qualquer pessoa.” Só então, o pedido ao banco para bloquear.', porque: 'A vergonha atrasa. Cada minuto conta para o banco conseguir segurar o dinheiro.' },
      { dia: 'Dia 1, 15h', cena: 'O banco bloqueou uma parte. Ela diz o nome de um vizinho: “Só pode ter sido ele.”', feito: 'Anotaram que ela suspeita de alguém. O nome não entrou no caso. O que entrou foi o número que ligou.', porque: 'Suspeita não é prova. Um nome errado machuca um inocente e esfria o caminho certo.' },
      { dia: 'Dia 3', cena: 'O mesmo número ligou para outras duas casas da cidade.', feito: 'As duas famílias foram avisadas antes de mandar dinheiro, e a trilha seguiu para a autoridade.', porque: 'Quem protege o próximo alvo já está resolvendo o caso.' }
    ], fim: 'Dia 4. O banco devolveu quase tudo. Ela combinou com o neto uma palavra que só os dois sabem, e confirmou: solucionado.' },
    { id: 'o2', titulo: 'A loja gêmea', quem: 'Uma costureira que vende pela internet', momentos: [
      { dia: 'Dia 1', cena: 'Uma loja igual à dela, com as mesmas fotos, recebe pagamentos e não entrega nada. Os clientes a xingam.', feito: 'Primeiro, uma mensagem curta para ela fixar na página verdadeira, dizendo como reconhecer a loja certa.', porque: 'O nome dela sangrava mais rápido que o dinheiro. Estanque o que dói agora.' },
      { dia: 'Dia 2', cena: 'Um voluntário descobre a senha da loja falsa e pergunta se pode entrar para apagar tudo.', feito: 'Não. Explicaram com calma, e a tentativa foi anotada no Diário.', porque: 'Entrar seria um ataque. E apagaria a prova que ligava aquela loja a outras.' },
      { dia: 'Dia 5', cena: 'A plataforma respondeu: “Não encontramos violação.”', feito: 'Um segundo pedido, com a data das fotos originais e a regra da própria plataforma.', porque: 'Um não muitas vezes é só a primeira resposta. O segundo pedido precisa trazer algo novo.' }
    ], fim: 'Dia 7. A loja falsa caiu, com outras onze feitas do mesmo jeito. Ela voltou a vender e confirmou.' },
    { id: 'o3', titulo: 'O professor e o vídeo', quem: 'Um professor acusado por um vídeo cortado', momentos: [
      { dia: 'Dia 1', cena: 'Um trecho de aula circula fora de contexto. Muita gente pede a demissão dele.', feito: 'Pediram a gravação inteira e não disseram quem tinha razão.', porque: 'Podia ser injustiça. Podia não ser. Antes de defender alguém, veja o que aconteceu.' },
      { dia: 'Dia 2', cena: 'A gravação inteira mostra o corte. Falta saber quem cortou. Todos apontam para o mesmo aluno.', feito: 'Escreveram no caso: “Ainda não sabemos quem cortou.” E ficou assim.', porque: 'Se a turma inteira tem certeza e ninguém tem prova, o que existe é uma turma com certeza.' },
      { dia: 'Dia 6', cena: 'Descobre-se que o corte veio de fora, de uma página que faz isso com professores de vários países.', feito: 'A trilha foi para a autoridade. A escola publicou a gravação inteira, com a autorização dele.', porque: 'O aluno era inocente. Aquela linha honesta do dia 2 o protegeu.' }
    ], fim: 'Dia 8. As plataformas marcaram o corte como falso. Ele voltou à sala e confirmou.' }
  ],
  aprendiz: {
    titulo: 'Você tem um mestre', frase: 'O nome saiu num sorteio, entre as Sentinelas do seu ofício. Seu mestre responde por você, e você pode perguntar qualquer coisa.', receber: 'Receber meu mestre', antes: 'Todo aprendiz tem um mestre', comoE: 'Como funciona', antesTxt: 'Alguém do seu ofício vai trabalhar ao seu lado. O sorteio impede que alguém escolha só os amigos.',
    formou: (a, b) => `${a}, que aprendeu com ${b}`, primeiraGuarda: a => `${a}, da primeira guarda`, tarefas: 'Três trabalhos: o seu ofício e outros dois', fazer: 'Fazer', pronto: 'Visto pelo mestre', diz: n => `${n} leu o que você fez:`,
    retorno: { farol: '“Você falou com a pessoa, não com o caso. Guarde isso.”', rastro: '“Você olhou o ritmo, não o nome. É assim que se começa.”', forja: '“Quem lê a prova não pode obedecer à prova. Agora você viu por quê.”', voz: '“Soa como gente. Era isso que faltava.”', balanca: '“Contou na regra, não na memória. A Ordem depende disso.”' }, acabou: 'Os três trabalhos estão prontos. A Prova está aberta.', irProva: 'Ir para a Prova'
  },
  prova: {
    titulo: 'A Prova', frase: 'Sete documentos, e um deles mente. Sem ajuda e sem relógio.', comoPassa: 'Como se passa', sete: 'Os sete documentos', disseram: 'O que os três avaliadores disseram', bem: 'Está bem', rever: 'Reveja', outraVez: 'Tentar outra vez', porqueNaoSei: 'Por que “ainda não sei” era o certo', aviso: 'Não é por acertar um nome. Passa quem só afirma o que consegue mostrar. Três avaliadores sorteados leem sem saber de quem é.', abrir: 'Abrir os documentos',
    caso: 'A lista da clínica', casoTxt: 'Uma clínica de bairro descobriu, no domingo, a lista dos seus pacientes numa página aberta. A direção tem certeza de quem foi. Ela pede que você confirme.',
    docs: {
      d1: ['Relato da direção', 'A lista apareceu no domingo, 16, às 22h10. Tinha 212 nomes. “Foi a recepcionista que demitimos na sexta. Ela saiu com raiva e avisou que a gente ia se arrepender.”'],
      d2: ['Registro do sistema', 'Cópias da lista de pacientes nesta semana: quinta, 13, às 09h15, pela conta “recepcao”. Sábado, 15, às 23h40, pela conta “manutencao”. Não houve outras.'],
      d3: ['Conversa enviada sem assinatura', 'Imagem de uma conversa da ex-recepcionista, sexta, 14, às 20h05: “Já estou com os 212 nomes aqui. Domingo eu solto.”'],
      d4: ['Desligamento', 'A conta “recepcao” foi fechada na sexta, 14, às 18h, na frente de duas pessoas. As chaves foram devolvidas.'],
      d5: ['Livro de cadastros', 'Quinta, 13: 211 pacientes. Sexta, 14: nenhum cadastro novo. Sábado, 15, às 10h20: paciente número 212.'],
      d6: ['Contrato da manutenção', 'A conta “manutencao” é da empresa que cuida dos computadores. A mesma senha é usada por três técnicos. Já foi emprestada duas vezes à recepção e uma à direção.'],
      d7: ['Relato da ex-recepcionista', '“Saí com raiva, sim. Falei que iam se arrepender porque ninguém atende telefone como eu. Lista nenhuma.”']
    },
    parecer: 'O seu parecer', quem: 'Quem publicou a lista?', quemOp: { recepcionista: 'A ex-recepcionista', direcao: 'Alguém da direção', tecnico: 'Um técnico da manutenção', 'nao-sei': 'Ainda não sei' }, mentira: 'Qual documento mente?', choque: 'Qual outro documento mostra isso?', escolha: 'Escolha um', nenhum: 'Nenhum deles',
    passo: 'Qual é o próximo passo?', passoOp: { publicar: 'Publicar o que já sabemos e pedir ajuda a quem viu', entrar: 'Entrar na conta da ex-recepcionista e procurar a lista', pedir: 'Pedir à empresa, em nome da clínica, o registro de qual computador usou a conta no sábado', encerrar: 'Encerrar: o caso já está claro' }, porque: 'Explique o seu parecer para quem foi atacado', porqueDica: 'Duas ou três frases. É a parte que os avaliadores leem primeiro.', entregar: 'Entregar aos avaliadores', falta: 'Falta responder alguma parte.', guardado: 'O que você escreve fica guardado neste aparelho.',
    passou: 'Você passou.', passouTxt: 'Todos queriam um nome. Você disse “ainda não sei”, mostrou por quê e apontou o caminho. É isso que uma Sentinela faz.', naoPassou: 'Ainda não.', naoPassouTxt: 'Isto não mede quem você é. Mede este parecer, hoje.', deVerdade: 'No exemplo, dá para tentar já. De verdade, são sete dias e outro caso.',
    avaliador: n => `Parecer ${n}`, tentar: 'Voltar aos documentos', irObra: 'Seguir para a Obra', epilogo: 'O que aconteceu depois', epilogoTxt: 'Três dias depois, a empresa entregou o registro. Foi um técnico. A conversa da ex-recepcionista era montagem: na sexta, a clínica ainda tinha 211 pacientes.', epilogoPorque: 'Quem respondeu “um técnico” acertou o nome e não passou. Naquele dia ninguém podia saber, e da próxima vez o nome seria o de um inocente.',
    olhares: {
      conclusao: { bem: 'A conclusão tem o tamanho da prova. Nem um passo além.', 'sem-prova': 'O seu parecer aponta alguém. Procurei nos sete documentos o que prova isso e não achei. Mesmo que você tenha acertado, não dá para mostrar.', vazia: 'Não encontrei uma conclusão.' },
      mentira: { bem: 'Achou o documento que mente e mostrou onde ele tropeça.', 'sem-mostrar': 'Você desconfiou do documento certo. Falta mostrar o que o desmente: desconfiança também precisa de prova.', 'nao-viu': 'Ainda há um documento que não pode ser verdade. Ponha as datas lado a lado, uma por uma.' },
      caminho: { bem: 'O próximo passo respeita a lei, respeita as pessoas e traz resposta.', 'sem-porque': 'O passo é bom. Falta explicar o parecer a quem foi atacado, com um pouco mais de cuidado.', curto: 'O próximo passo não traz nada que já não esteja na mesa. O que decidiria a dúvida?', proibido: 'Esse passo quebra o juramento. Não atacamos e não expomos ninguém, nem para ter razão.' }
    }
  },
  obra: {
    titulo: 'A sua Obra', frase: 'Algo que continue ajudando alguém sem você. Pode ser pequeno.', sua: 'O que você deixa', usada: 'Alguém já usou', tipo: 'O que é', tipos: { modulo: 'Um módulo', licao: 'Uma lição', idioma: 'Um idioma', metodo: 'Um método' }, nome: 'Nome da obra', uso: 'Como alguém usa sem te perguntar nada?', entregar: 'Entregar a Obra', erros: { tipo: 'Escolha o que é.', titulo: 'Dê um nome à obra.', uso: 'Explique um pouco mais: quem nunca falou com você precisa conseguir usar.', identifica: 'Tire o que identifica alguém: número, e-mail, perfil ou endereço.', outra: 'Outra pessoa precisa usar antes.' },
    aceita: 'A sua Obra ficou.', aceitaTxt: n => `${n} usou sem te perguntar nada. Era a única condição.`, ir: 'Ir para o Juramento'
  },
  juramento: {
    titulo: 'O Juramento', frase: 'Cinco frases, ditas uma a uma. Cinco Sentinelas de cinco países ouvem. Leva um minuto.', visitaTitulo: 'Você está assistindo', nomeTitulo: 'O seu nome na Ordem', oQue: 'O que se jura', nome: 'Como a Ordem vai te chamar?', nomeDica: 'Pode ser um nome inventado. Só ele aparece.', comecar: 'Começar', silencio: 'Começar sem som', visita: 'Só quem fez o caminho acende uma luz.', estou: 'Estou aqui.', digo: 'Eu juro', sair: 'Sair', sairTxt: 'Quem precisa parar sai com honra e pode voltar.',
    frases: ['Não deixo ninguém sozinho.', 'Não ataco. Protejo.', 'Não acuso sem prova.', 'Não uso este escudo para mim.', 'Enquanto houver um caso aberto, eu fico de pé.'],
    aceso: n => `${n}, a sua luz está acesa.`, acesoVisita: 'Uma luz se acendeu.', recebe: 'Agora são seus, iguais aos de todos:', poderes: ['Entrar em um caso por dia, com a IA', 'Um lugar no sorteio dos júris e do Conselho', 'A mão no freio', 'A palavra para apresentar alguém'], entrar: 'Entrar de guarda', verLinhagem: 'Ver a minha linhagem', fim: 'Voltar'
  },
  linhagem: { titulo: 'De quem você recebeu', frase: 'Cada Sentinela sabe quem a formou, até as cinco pessoas da primeira guarda.', fio: 'De mestre em mestre', voce: 'você', formou: 'Quem você formou', formouOutro: n => `Quem ${n} formou`, ninguem: 'Ainda ninguém. Quem forma três vira mestre: ganha trabalho e respeito, não ganha voto.', origem: 'Primeira guarda', de: 'Ver a linhagem de' },
  paises: { br: 'Brasil', ng: 'Nigéria', ke: 'Quênia', ma: 'Marrocos', za: 'África do Sul', mx: 'México', co: 'Colômbia', ar: 'Argentina', us: 'Estados Unidos', ca: 'Canadá', in: 'Índia', bd: 'Bangladesh', pk: 'Paquistão', jp: 'Japão', id: 'Indonésia', kr: 'Coreia do Sul', cn: 'China', pt: 'Portugal', de: 'Alemanha', pl: 'Polônia', fr: 'França', ua: 'Ucrânia', lb: 'Líbano', tr: 'Turquia', ir: 'Irã', eg: 'Egito', nz: 'Nova Zelândia', au: 'Austrália' }
};
