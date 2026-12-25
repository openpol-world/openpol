// For those who donate money and want it to count as hours toward the vote: linking it to a GitHub account. Rules in GOVERNANCE.md.
export default {
  lang: 'pt-BR',
  h: 'Quero que a minha doação conte horas',
  aviso: 'Isto liga o seu apelido a esta doação, em público, para sempre.',
  porque: 'O endereço é público, e qualquer um poderia dizer que uma doação é sua. Por isso, o aviso vem antes do envio.',
  passos: [
    'Escolha quantas horas e sorteie quatro algarismos, que vão no fim do valor. O sorteio acontece no seu aparelho.',
    'Abra um aviso no GitHub, com a sua conta e esses quatro algarismos. Se outra conta já abriu um aviso com eles, sorteie outros.',
    'Depois do aviso, envie da sua carteira de bitcoin um valor que termine com eles. O aviso vence em 48 horas, e um envio conta para uma pessoa só.'],
  sortear: 'Sortear os meus algarismos', outro: 'Sortear outros', seu: 'são os seus quatro algarismos', abrir: 'Abrir o aviso no GitHub',
  exemplo: f => `Quer doar 0,0005 bitcoin? Envie 0,0005${f}.`,
  taxa: 'A taxa da rede vai à parte. Se a sua carteira tira a taxa do valor, os últimos algarismos mudam e não dá para conferir.',
  direto: 'Por enquanto, só o bitcoin enviado direto conta. Pelo quadro da NOWPayments, só quem entra na conta deles veria qual envio é o seu, e queremos que qualquer pessoa possa conferir.',
  voto: 'Para votar com doação, a conta do GitHub precisa ter seis meses ou mais no dia em que a votação abre. Só com trabalho, não importa a idade da conta.',
  empresa: ['A sua empresa quer apoiar?', 'Ela pode sustentar esta casa. Não ganha voto nem prioridade. Ganha o nosso agradecimento público, se quiser, e uma internet mais segura para todos.'],
  semPrograma: 'Para sortear os algarismos, ligue o JavaScript do navegador.'
};
