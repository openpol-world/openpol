// How much work or money gives one vote, in Arabic. The numbers live in conselho/marco.js (VOTO).
export default {
  lang: 'pt-BR',
  frase: (horas, valor) => `${horas} horas do que você sabe fazer dão um voto, por um ano. Se não puder dar todas, cada ${valor} dólares contam uma hora.`,
  razao: 'Uma hora vale o que vale, em média, uma hora de trabalho no mundo.',
  primeira: horas => `Na primeira cúpula, só vota quem tem ${horas} horas de trabalho aceito. Quem só chega às ${horas} horas somando a doação vota no que vier depois.`,
  breve: 'A doação em dinheiro abre em breve. O seu trabalho já conta para o voto.',
  nunca: 'Quem foi atacado nunca paga.',
  doar: {
    h: 'Quantas horas vale a sua doação', rotulo: 'Horas que você quer dar em dinheiro',
    da: (horas, valor) => `${horas === 1 ? '1 hora' : `${horas} horas`}: ${valor} dólares`,
    falta: horas => horas === 1 ? 'Com mais 1 hora de trabalho, você tem um voto, por um ano.' : `Com mais ${horas} horas de trabalho, você tem um voto, por um ano.`,
    chega: 'Basta para um voto, por um ano.', demais: 'O que passar disso já conta para continuar votando.',
    colunas: ['Doação', 'Conta', 'Falta para um voto'], dolares: v => `${v} dólares`, horas: h => h === 1 ? '1 hora' : `${h} horas`, nada: 'Nada',
    lista: [
      continuar => `Várias doações se somam, junto com o seu trabalho. Para continuar votando, são ${continuar} horas a cada ano.`,
      () => 'Menos do que uma hora também é bem-vindo, e não conta para o voto.',
      () => 'Os votos por doação nunca passam de um terço. Se houver mais, um sorteio aberto diz quais contam.',
      () => 'Doar não dá cargo, prioridade nem um segundo voto.'] },
  conta: { abrir: 'De onde vem o valor da hora', p: ['A conta é nossa, por alto. Em 2025, cerca de 62 trilhões de dólares foram para quem trabalha: 52,6% da economia do mundo.', 'Dividimos por 3,56 bilhões de pessoas ocupadas, com 41 horas por semana, o ano inteiro. Dá pouco mais de 8 dólares.', 'Refazemos essa conta uma vez por ano, à vista. A mudança não atinge quem já vota.'],
    fontes: [['Banco Mundial', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'], ['OIT, parte do trabalho na economia', 'https://doi.org/10.54394/AHRT2681'], ['OIT, horas por semana', 'https://ilostat.ilo.org/topics/working-time/']] },
  preco: 'Conta o preço do bitcoin no dia do envio. Como ele oscila, aceitamos até 10% a menos.',
  hoje: (valor, quando, dolares) => `Pela cotação de ${quando}, ${dolares} dólares, já com os seus algarismos no fim, são ${valor} bitcoin.`,
  semPreco: dolares => `Veja na sua carteira quanto dá ${dolares} dólares hoje. Envie esse valor, ou um pouco mais, terminando com os seus algarismos.`,
  tarefa: {
    conta: horas => horas === .5 ? 'Vale meia hora.' : horas === 1 ? 'Vale 1 hora.' : `Vale ${horas} horas.`, combinar: 'As horas são combinadas antes, com a equipe.', rapida: 'Põe o seu nome na lista. Não soma horas.',
    coluna: 'Horas', combinarCurto: 'A combinar', rapidaCurto: 'Só o nome na lista',
    p: (horas, teto) => `Estas são sugestões. Você também pode propor o que sabe fazer: a equipe combina antes quantas horas vale, e outra pessoa aceita. Com ${horas} horas aceitas, você tem um voto, por um ano. Da mesma missão repetida, contam ${teto} horas no máximo.` }
};
