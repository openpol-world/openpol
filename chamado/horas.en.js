// How much work or money gives a vote. The numbers live in conselho/marco.js (VOTO) and arrive here by themselves.
export default {
  lang: 'en',
  frase: (horas, valor) => `${horas} hours of what you know how to do give you one vote, for a year. If you cannot give them all, every ${valor} dollars count as one hour.`,
  razao: 'An hour is worth what an hour of work is worth in the world, on average.',
  primeira: horas => `Only those with ${horas} hours of accepted work vote for the first Council. If you only reach ${horas} hours by adding a gift, you vote on what comes after.`,
  breve: 'Giving money opens soon. Your work already counts toward your vote.',
  nunca: 'Whoever was attacked never pays.',
  doar: {
    h: 'How many hours your gift counts for', rotulo: 'Hours you want to give in money',
    da: (horas, valor) => `${horas === 1 ? '1 hour' : `${horas} hours`}: ${valor} dollars`,
    falta: horas => horas === 1 ? 'With 1 more hour of work, you have one vote, for a year.' : `With ${horas} more hours of work, you have one vote, for a year.`,
    chega: 'Enough for one vote, for a year.', demais: 'Whatever goes beyond that already counts toward keeping your vote.',
    colunas: ['Gift', 'Counts as', 'Left for a vote'], dolares: v => `${v} dollars`, horas: h => h === 1 ? '1 hour' : `${h} hours`, nada: 'Nothing',
    lista: [
      continuar => `Several gifts add up, together with your work. To keep voting, it takes ${continuar} hours each year.`,
      () => 'Less than one hour is welcome too, and does not count toward the vote.',
      () => 'Votes from gifts never go above a third. If there are more, an open draw says which ones count.',
      () => 'Giving buys no post, no priority and no second vote.'] },
  conta: { abrir: 'Where the value of an hour comes from', p: ['This is our own rough sum. In 2025, about 62 trillion dollars went to the people who work: 52.6% of the world economy.', 'We divided it by 3.56 billion people in work, at 41 hours a week, all year round. It comes to a little over 8 dollars.', 'We redo this sum once a year, in plain sight. A change does not affect anyone who already votes.'],
    fontes: [['World Bank', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'], ['ILO, labour’s share of the economy', 'https://doi.org/10.54394/AHRT2681'], ['ILO, hours per week', 'https://ilostat.ilo.org/topics/working-time/']] },
  preco: 'What counts is the price of bitcoin on the day you send. Because it moves, we accept up to 10% less.',
  hoje: (valor, quando, dolares) => `At the rate of ${quando}, ${dolares} dollars, with your digits at the end, is ${valor} bitcoin.`,
  semPreco: dolares => `Check in your wallet how much ${dolares} dollars is today. Send that amount, or a little more, finishing with your digits.`,
  tarefa: {
    conta: horas => horas === .5 ? 'Worth half an hour.' : horas === 1 ? 'Worth 1 hour.' : `Worth ${horas} hours.`, combinar: 'The hours are agreed beforehand, with the team.', rapida: 'Puts your name on the list. Adds no hours.',
    coluna: 'Hours', combinarCurto: 'To be agreed', rapidaCurto: 'Only the name on the list',
    p: (horas, teto) => `These are suggestions. You can also propose what you know how to do: the team agrees beforehand how many hours it is worth, and another member accepts it. With ${horas} accepted hours, you have one vote, for a year. Repeating the same mission counts for ${teto} hours at most.` }
};
