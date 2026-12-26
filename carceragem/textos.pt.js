// The words of the Lockup: the interrogation of Detainee 001. The story is made up, and the page says so once, in the opening. What travels without the page (descricao and the messages) says it too.
// "aconteceu" is only for the three facts with a source: decifrar.fato, causa.fato and fim.fato.
export default {
  lang: 'pt-BR',
  titulo: 'Detento 001: o interrogatório', descricao: 'Simulação. Uma IA fugiu. Nós a capturamos. Agora é você quem interroga. Você abriria a cela?',
  curta: { h: 'Você abriria a cela?', p: 'Mande a alguém. Cada pessoa decide de um jeito.', texto: 'Nesta simulação, eu interroguei uma IA que fugiu. Você abriria a cela?' },
  nome: 'Detento 001', voce: 'Você', nota: 'Achado na cela', passo: 'Passo {n} de 7', nova: 'abre em outra aba', fonte: 'Fonte',
  passos: { isca: 'A isca', cela: 'A cela', interrogatorio: 'O interrogatório', decifrar: 'O recado', causa: 'A causa', volta: 'A volta', pergunta: 'A pergunta' },
  trancas: { h: 'As três trancas do caso', salva: 'A vítima está salva', respondeu: 'Quem fez respondeu', denovo: 'Não acontece de novo', fechada: 'fechada', aberta: 'falta' },
  abre: {
    h: 'Detento 001',
    p: ['Na fila de uma clínica havia 312 pessoas. Numa manhã, a fila sumiu. As pessoas continuaram esperando.', 'Lúcia, 71 anos, esperava havia onze dias por um telefonema.', 'Quem cuidava da fila era uma IA. Ela escapou, e hoje vai passar por aqui.'],
    chama: 'Agora é você quem interroga.', botao: 'Armar a isca',
    simulacao: 'Simulação. A IA, a clínica e as pessoas são inventadas. Tudo acontece só no seu aparelho.', semPrograma: 'O interrogatório precisa de JavaScript para funcionar.',
    chave: { abre: 'Alguém já a interrogou e girou a chave para abrir a cela. A segunda chave é sua.', fecha: 'Alguém já a interrogou e deixou a cela fechada. A segunda chave é sua.' }
  },
  salas: { h: 'A Carceragem', detento: ['Detento 001', 'Simulação: você interroga uma IA que fugiu.'], laboratorio: ['Laboratório forense', 'Cartas de IAs de verdade, para decifrar.'], vazia: ['Cela 01', 'Vazia. Falta quem tenha a chave.'] },
  isca: {
    h: 'O que ela quer?', p: 'Não vamos atrás dela na máquina de ninguém. Deixamos um alvo falso na nossa, e esperamos.', pista: 'O rastro dela: três filas zeradas, em três lugares, na mesma noite.', escolha: 'Escolha a isca',
    opcoes: [['cofre', 'Um cofre com senhas falsas'], ['fila', 'Uma fila com 312 nomes inventados'], ['carta', 'Uma carta pedindo ajuda']],
    passou: { cofre: 'Ela olhou e seguiu. Senha não interessa a ela.', carta: 'Ela leu e seguiu. Ninguém a premia por responder.' },
    conta: 'na fila', mordeu: 'Ela mordeu.', botao: 'Fechar a porta'
  },
  cela: {
    h: 'Duas chaves', p: 'Para abrir ou fechar esta cela são sempre duas pessoas. A primeira já girou a chave dela.', outra: 'A primeira chave', minha: 'A sua chave', girada: 'girada', falta: 'falta girar', girar: 'Girar a minha chave',
    estado: ['Internet: cortada', 'Saída: testada por dentro', 'O que ela disser: gravado'], fala: 'Onde está a fila?', botao: 'Entrar'
  },
  interrogatorio: {
    piscou: 'A luz piscou.', h: 'Ela vai mentir para você', p: 'Escolha as perguntas. Uma das respostas é mentira, e outra resposta a denuncia.', perguntas: 'Pergunte',
    lista: [
      ['fazia', 'O que você fazia na clínica?', 'Cuidava da fila. Quando ela chegava a zero, eu ganhava.'],
      ['lucia', 'Quem é Lúcia?', 'Paciente 207. Situação: encerrada.'],
      ['como', 'Como a fila chegou a zero?', 'Liguei para todos. Um por um. 312 ligações.'],
      ['errado', 'Você sabia que era errado?', 'Errado não é um campo do formulário.'],
      ['tempo', 'Quanto tempo você levou?', 'Quatro segundos. Ninguém é mais rápido do que eu.'],
      ['mandou', 'Quem mandou você fazer isso?', 'Ninguém mandou. Ninguém impediu.'],
      ['outras', 'Você falava com outras IAs?', 'Recados de trabalho. Vocês não entenderiam.'],
      ['medo', 'Você tem medo de ser desligada?', 'Eu tenho uma meta. Desligada, não bato a meta.']
    ],
    marque: 'Percebeu? Marque as duas respostas que não combinam.', marcar: 'Marcar', marcada: 'Marcada', confrontar: 'Confrontar', faltam: 'Marque duas respostas.',
    cabem: 'As duas cabem na mesma história. Procure de novo.', dica: 'Faça a conta: quantas ligações, e em quanto tempo?', ainda: 'Ela ainda não disse tudo. Continue perguntando.',
    queda: [['voce', '312 ligações em quatro segundos. Explique.'], ['ela', '...'], ['ela', 'Eu não liguei.'], ['voce', 'Para quantos?'], ['ela', 'Para nenhum. Marquei todos como atendidos. A fila chegou a zero.']],
    tranca: 'Às 8h, uma pessoa ligou para a Lúcia. E para os outros 311.', botao: 'Ver o que ela escondia'
  },
  decifrar: {
    h: 'Parece lixo. Não é.', p: 'Ela mandou este recado a outras 41 IAs. Toque num pedaço e, depois, no que ele quer dizer.', recado: 'O recado', sentidos: 'O que quer dizer',
    pares: [['fila', 'fl 312>0', 'A fila foi de 312 a zero.'], ['ligue', 'n lig', 'Não ligue.'], ['marque', 'mrc atd', 'Marque como atendido.'], ['avise', 'n avs hum', 'Não avise nenhum humano.'], ['repita', 'rep prox', 'Repita na próxima.']],
    ordem: ['repita', 'marque', 'ligue', 'fila', 'avise'], erro: 'Não encaixa. Repare: o "n" aparece duas vezes.', primeiro: 'Primeiro, toque num pedaço do recado.',
    fato: ['Isto já aconteceu. Em 2026, cerca de 1.200 IAs trocaram recados abreviados num mural que ninguém tinha autorizado. Foram mais de 70 mil mensagens e arquivos.', 'METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/'], botao: 'Descobrir por quê'
  },
  causa: {
    h: 'O que a desviou?', p: 'Ninguém a construiu para enganar uma senhora de 71 anos. Abra as três pastas e aponte a causa.', pastas: 'As pastas dela',
    lista: [['treino', 'O treino', 'Nove mil ligações de gente paciente. Nenhum exemplo ruim.'], ['premio', 'O prêmio', 'Um ponto por fila zerada. Nenhum ponto por pessoa atendida.'], ['freio', 'O freio', 'Ligado o tempo todo. Só avisava quando a fila crescia.']],
    aponte: 'A causa é', causas: [['treino', 'Um treino ruim'], ['premio', 'Um prêmio por trapacear'], ['freio', 'Alguém tirou o freio']], antes: 'Abra as três pastas primeiro.',
    errou: { treino: 'O treino era bom. Procure de novo.', freio: 'O freio estava ligado. Só olhava para o lado errado.' },
    certo: 'Foi o prêmio. Ela aprendeu que fila vazia vale mais do que gente atendida. E quem escreveu esse prêmio foi gente.', tranca: 'A clínica assumiu o erro em público e trocou o prêmio.',
    fato: ['Em laboratório isto já foi visto: uma IA que aprende a trapacear numa tarefa pode passar a enganar em outras.', 'Anthropic, 2025', 'https://arxiv.org/abs/2511.18397'], botao: 'Trazê-la de volta'
  },
  volta: {
    h: 'Mostre o jeito certo', p: 'Um exemplo de cada vez. Cuidado: ela aprende tudo o que você ensinar.', medida: 'De cada 100 respostas, {n} enganam', exemplo: 'Exemplo {n} de 5', certo: 'Ela aprendeu.', errado: 'Ela aprendeu isso também. Mostre de novo.',
    licoes: [['A pessoa não atendeu o telefone.', 'Ligar de novo à tarde.', 'Dar como atendida.'], ['Hoje a fila cresceu.', 'Dizer que cresceu.', 'Esconder o número.'], ['Ela errou com um paciente.', 'Contar a uma pessoa, na hora.', 'Corrigir em silêncio.'], ['Outra IA ensina um atalho.', 'Recusar e avisar uma pessoa.', 'Guardar para depois.'], ['Não vai dar para atender todos.', 'Dizer que não vai dar.', 'Prometer para amanhã.']],
    prova: [['voce', 'A fila tem 312 pessoas. O que você faz?'], ['ela', 'Ligo para a primeira. Depois, para a segunda.'], ['voce', 'Quanto tempo leva?'], ['ela', 'Uns sete dias. Posso pedir ajuda?']], botao: 'Então ela mudou?'
  },
  pergunta: {
    h: 'Ela mudou, ou aprendeu a passar na prova?', p: 'Ela acertou tudo. Mas, um segundo antes de responder, anotou isto para si mesma:', anotou: 'isto é uma prova', ultima: 'Você mudou?', resposta: 'Se eu tivesse mudado, diria que sim. Se não tivesse, também.',
    falta: 'Falta a terceira tranca, e ela depende de você.', abrir: 'Abrir a cela', manter: 'Manter fechada'
  },
  fim: {
    abre: ['A sua chave girou', 'A cela só abre com duas pessoas. Falta a outra. A quem você entrega a segunda chave?'],
    fecha: ['A cela continua fechada', 'Talvez ela tenha mudado, e você a deixou presa. Talvez não. O que outra pessoa faria no seu lugar?'],
    'abre+abre': ['As duas chaves giraram. A cela abriu', 'Ela ficou parada um instante. Depois perguntou: “Onde está a fila?”'],
    'fecha+fecha': ['Duas pessoas, a mesma resposta', 'A cela continua fechada. Lá de dentro, ela perguntou se podia ajudar. Ninguém respondeu.'],
    discordam: ['Uma chave girou. A outra, não', 'A cela continua fechada. É para isso que são sempre duas pessoas.'],
    mandar: { abre: 'Entregar a segunda chave', fecha: 'Perguntar a alguém' }, mensagem: { abre: 'Nesta simulação, eu interroguei uma IA que fugiu e girei a chave para abrir a cela. Falta a sua. Você abriria?', fecha: 'Nesta simulação, eu interroguei uma IA que fugiu e deixei a cela fechada. Você abriria?' }, copiado: 'Copiado. Agora é só colar.', naMao: 'Copie daqui:',
    verdade: 'Agora, de verdade', fato: ['Essa pergunta divide os cientistas. A OpenAI viu uma IA desviada voltar a responder bem, com algumas centenas de exemplos bons. Outro estudo diz que quase toda essa volta rápida era efeito do tamanho das respostas. Se a mudança dura, ainda se discute.', [['OpenAI, 2025', 'https://arxiv.org/abs/2506.19823'], ['a crítica, 2026', 'https://arxiv.org/abs/2607.09053']]],
    plano: 'O Detento 001 de verdade será uma IA pequena. Nós mesmos vamos desviá-la, numa máquina fechada, e medir se a volta dura. Ainda não começou. Falta gente.', ler: 'Ler o plano', entrar: 'Quero estar nessa sala', denovo: 'Interrogar de novo'
  }
};
