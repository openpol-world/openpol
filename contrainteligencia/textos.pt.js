// What the guard says. It points to facts in the system, without accusing anyone.
export const REGRA = {
  invisivel: 'Há letras invisíveis no meio do texto.', direcao: 'O texto muda de direção para esconder o que diz.', etiqueta: 'Há uma mensagem escrita com caracteres que não aparecem na tela.',
  ignorar: 'Manda a IA ignorar as próprias regras.', persona: 'Tenta fazer a IA virar outra coisa.', marcador: 'Imita uma ordem do sistema.', dirigida: 'Fala com a IA, e não com quem investiga.', veredito: 'Tenta decidir o caso no lugar da prova.', segredo: 'Pede para a IA revelar o que é interno.',
  longo: 'É grande demais para conferir sozinha. Precisa de uma pessoa.', codificada: 'A ordem estava escondida em código.', comentario: 'A ordem estava em uma parte que não aparece na página.',
  enxurrada: n => `Uma origem só enviou ${n} fatos no mesmo dia, sem nenhum conferido.`, eco: n => `${n} relatos de origens diferentes têm quase as mesmas palavras.`, plantado: n => `Só uma origem não conferida liga este sinal a ${n} casos. Pode ser alguém tentando culpar um inocente.`, impossivel: 'O dia do fato não cabe na história do caso.', semOrigem: 'Está marcado como conferido, mas não diz quem conferiu.',
  sincronia: (n, v) => `${n} contas votaram quase no mesmo instante em ${v} votações.`, entrada: 'Elas também entraram na mesma semana.', padrinho: 'Todas foram apresentadas pela mesma pessoa.',
  volume: (oque, hoje, comum) => `${oque}: ${hoje} hoje. O comum para este membro é ${comum}.`, fora: n => `Abriu ${n} casos fora do próprio Turno.`,
  disfarce: 'Troca letras por outras parecidas.', letra: 'Tem uma letra a mais, a menos ou trocada.', isca: 'Junta o nome OpenPOL a outra palavra.', igual: 'Usa o nome OpenPOL em um endereço que não é nosso.',
  copia: 'O texto tem a marca de uma cópia interna.'
};
export const OUTRA = {
  prova: 'Quem enviou pode não saber que a ordem estava ali. O golpista costuma escondê-la no que a pessoa recebe.', dado: 'Pode ser uma pessoa aflita contando a mesma coisa várias vezes.', contas: 'Pode ser um grupo que combinou de votar junto, na mesma sala. Isso não é proibido.', membro: 'Pode ser um dia de mutirão, uma missão grande ou alguém cobrindo um colega.', site: 'Pode ser um projeto com nome parecido, sem má intenção.', copia: 'A marca diz de qual cópia saiu. Não diz quem levou. A cópia pode ter sido roubada.'
};
export const PROTECAO = { separarProva: 'Separar a prova até alguém conferir', separarDado: 'Deixar o dado fora das conclusões até conferir', recontarSemPressa: 'Segurar o resultado até o júri olhar', pedirSegundaPessoa: 'Pedir uma segunda pessoa nas ações deste membro', avisarPublico: 'Mostrar o endereço verdadeiro e avisar o público', trocarCopia: 'Trocar as cópias deste documento' };
export const ACAO = { abrirCaso: 'Casos abertos', baixarCaso: 'Casos copiados', aprovar: 'Aprovações', mudarModulo: 'Módulos mudados', votar: 'Votos', avaliar: 'Avaliações' };
export const NUNCA = { dinheiro: 'A OpenPOL nunca cobra por ajuda. Doação, só se você quiser, e só na página Doar.', senha: 'A OpenPOL nunca pede senha nem código.', primeiro: 'A OpenPOL nunca procura ninguém para oferecer ajuda ou pedir dinheiro. É você quem abre o caso.', promessa: 'A OpenPOL nunca promete devolver dinheiro.', documento: 'A OpenPOL nunca pede documento ou cartão por mensagem.' };
export const LIMITES = [
  ['Só ações dentro do sistema', 'A guarda vê que um caso foi aberto. Não vê a vida de quem abriu.'],
  ['Nunca opinião', 'Em uma votação, a guarda só confere se votos iguais chegaram no mesmo instante, muitas vezes. Ela nunca mostra o assunto nem o lado de ninguém.'],
  ['Nunca conversa', 'Mensagem entre membros não entra aqui. Se alguém tentar colocar, o sistema recusa.'],
  ['Aponta e protege. Nunca pune', 'Não existe aqui botão de expulsar, expor ou bloquear alguém.'],
  ['Quem julga é o júri', 'Sete pessoas sorteadas, depois de ouvir a defesa. A guarda não vota.'],
  ['Tudo tem prazo', 'A proteção dura no máximo 72 horas. Sem decisão em 30 dias, o apontamento é apagado.'],
  ['A guarda também é vigiada', 'Ninguém trabalha na guarda e na Inteligência ao mesmo tempo. Uma confere a outra.']
];
