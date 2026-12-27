// The agents. The story is the approved one: no word changes without going back to whoever approved it. There is one notice only, at the top.
export default {
  titulo: 'Os Agentes', descricao: 'Quatro telefones vibram no aeroporto. “Agente, você está perto. Aceita a missão?”',
  aviso: 'História ilustrativa. Em construção.', h: 'Os Agentes', ano: '2027', nome: 'O portão 7',
  avancar: 'Continuar', pular: 'Pular',
  cenas: [
    // One scene per gesture. `cena` is the drawing in desenhos.js; `hora` is the one shown large, and it is already in the sentence
    { cena: 'escola', hora: '14h12', p: '14h12. Um menino de seis anos some na porta da escola. A mãe chama a polícia. Mandam esperar 24 horas. Não é preciso esperar, e ela não espera: aciona a OpenPOL.' },
    { cena: 'camera', hora: '14h16', p: '14h16. O lojista da esquina abre a câmera dele. A nossa IA acha: um homem de boné, um carro cinza, uma mochila amarela.' },
    { cena: 'telefones', hora: '14h19', p: '14h19. No aeroporto mais próximo, quatro telefones vibram. A faxineira. O taxista. A moça do café. Um piloto. “Agente, você está perto. Aceita a missão?”' },
    { cena: 'equipamento', hora: '14h20', p: '14h20. Quatro sins. Chega o equipamento: a imagem da mochila, o mapa dos portões, um parceiro e a linha direta com a polícia.' },
    { cena: 'portao', hora: '14h41', p: '14h41. Portão 7. A faxineira vê a mochila amarela. O piloto confirma. A polícia prende o homem no embarque.' },
    { cena: 'colo', hora: '15h30', p: '15h30. O menino dorme no colo da mãe. Ela pergunta quem o achou. Ninguém sabe dizer.' },
    { cena: 'pano', p: 'No portão 7, uma mulher torce o pano e volta a limpar o chão.' },
    { cena: 'nove', p: 'Ela é agente há nove meses.' }
  ],
  chamado: { frase: 'Agente, você está perto. Aceita a missão?', aceito: 'Aceito', agora: 'Agora não', aceita: 'Missão aceita. O equipamento está abrindo.' },
  missoes: { h: 'O equipamento é seu. Qual é a sua missão?', p: 'São sete, de verdade, e nada foi enviado. Hoje as missões são feitas às claras, no GitHub. Entre com um codinome.' },
  app: { h: 'O aplicativo secreto', p: ['Por fora, parece um bloco de notas. Só o dono sabe abrir.', 'O seu codinome mora só no aparelho. Sem nome, sem lista.'], notas: ['Notas', 'Pão, leite e café', 'Ligar para a Ana', 'Consulta na quinta'], dica: 'Uma destas notas abre o aplicativo. Qual?', dentro: ['Você está perto. Aceita?', 'O equipamento da missão', 'O seu parceiro', 'A linha direta com a polícia'], some: 'Sumir com tudo', falta: 'O aplicativo está sendo construído. Quem programa pode entrar nessa missão.', golpe: 'Enquanto ele não sair, todo aplicativo com o nosso nome é golpe.', botao: 'Colaborar com o aplicativo do agente' },
  como: { h: 'Como um agente é chamado', p: ['O chamado vai para uma região inteira. Quem sabe que você está perto é o seu telefone, e ele não conta a ninguém.', 'A máquina aponta, e não reconhece rosto. Dois agentes confirmam. Quem prende é a polícia.', 'Juntos, somos a Rede, os agentes do mundo inteiro. Infiltrados, sim, onde a vida acontece: a faxineira do aeroporto, o garçom da festa, o estagiário do fórum.'] },
  nunca: { h: 'O que um agente nunca faz', lista: ['Não aborda.', 'Não segue.', 'Não prende.'], p: 'Ele vê, confirma e avisa.' },
  sabe: 'Nem a nossa IA sabe quem você é. Ela só sabe que pode contar com você.',
  crianca: { h: 'Uma criança sumiu?', p: 'Chame a polícia na hora. Não espere 24 horas.', botao: 'Ver os telefones' },
  curta: { h: 'Chame outro agente', p: 'Alguém que você conhece está perto de onde vai ser preciso.', texto: 'Quatro telefones vibram no aeroporto. “Agente, você está perto. Aceita a missão?”' }
};
