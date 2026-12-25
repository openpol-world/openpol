// How much work or money gives one vote, in Spanish. The numbers live in conselho/marco.js (VOTO).
export default {
  lang: 'es',
  frase: (horas, valor) => `${horas} horas de lo que sabes hacer dan un voto, por un año. Si no puedes darlas todas, cada ${valor} dólares cuentan como una hora.`,
  razao: 'Una hora vale lo que vale, en promedio, una hora de trabajo en el mundo.',
  primeira: horas => `Para elegir al primer Consejo, solo vota quien tiene ${horas} horas de trabajo aceptado. Quien solo llega a las ${horas} horas sumando su donación vota en lo que venga después.`,
  breve: 'Pronto se podrá donar dinero. El trabajo que haces aquí ya cuenta para el voto.',
  nunca: 'Quien sufrió un ataque nunca paga.',
  doar: {
    h: 'Cuántas horas vale tu donación', rotulo: 'Horas que quieres dar en dinero',
    da: (horas, valor) => `${horas === 1 ? '1 hora' : `${horas} horas`}: ${valor} dólares`,
    falta: horas => horas === 1 ? 'Con 1 hora más de trabajo, tienes un voto, por un año.' : `Con ${horas} horas más de trabajo, tienes un voto, por un año.`,
    chega: 'Alcanza para un voto, por un año.', demais: 'Lo que pase de ahí ya cuenta para seguir votando.',
    colunas: ['Donación', 'Cuenta como', 'Falta para un voto'], dolares: v => `${v} dólares`, horas: h => h === 1 ? '1 hora' : `${h} horas`, nada: 'Nada',
    lista: [
      continuar => `Varias donaciones se suman, junto con tu trabajo. Para seguir votando, hacen falta ${continuar} horas cada año.`,
      () => 'Una donación de menos de una hora también es bienvenida, y no cuenta para el voto.',
      () => 'Los votos que vienen de donaciones nunca pasan de un tercio. Si hay más, un sorteo público dice cuáles cuentan.',
      () => 'Donar no da ningún cargo, ni prioridad, ni un segundo voto.'] },
  conta: { abrir: 'De dónde sale el valor de la hora', p: ['El cálculo es nuestro, y es aproximado. En 2025, cerca de 62 billones de dólares fueron para quienes trabajan: el 52,6% de la economía del mundo.', 'Los dividimos entre 3560 millones de personas con trabajo, a 41 horas por semana, todo el año. Da un poco más de 8 dólares.', 'Rehacemos este cálculo una vez al año, a la vista de todos. El cambio no afecta a quien ya vota.'],
    fontes: [['Banco Mundial', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'], ['OIT, parte del trabajo en la economía', 'https://doi.org/10.54394/AHRT2681'], ['OIT, horas por semana', 'https://ilostat.ilo.org/topics/working-time/']] },
  preco: 'Cuenta el precio del bitcoin el día del envío. Como sube y baja, aceptamos hasta un 10% menos.',
  hoje: (valor, quando, dolares) => `Según la cotización del ${quando}, ${dolares} dólares con tu terminación son ${valor} bitcoin.`,
  semPreco: dolares => `Mira en tu billetera cuánto son hoy ${dolares} dólares. Envía esa cantidad, o un poco más, con tu terminación al final.`,
  tarefa: {
    conta: horas => horas === .5 ? 'Vale media hora.' : horas === 1 ? 'Vale 1 hora.' : `Vale ${horas} horas.`, combinar: 'Las horas se acuerdan antes, con el equipo.', rapida: 'Pone tu nombre en la lista. No suma horas.',
    coluna: 'Horas', combinarCurto: 'Por acordar', rapidaCurto: 'Solo el nombre en la lista',
    p: (horas, teto) => `Estas son sugerencias. También puedes proponer lo que sabes hacer: el equipo acuerda antes contigo cuántas horas vale, y otra persona acepta el trabajo entregado. Con ${horas} horas aceptadas, tienes un voto, por un año. Si repites la misma misión, cuentan ${teto} horas como máximo.` }
};
