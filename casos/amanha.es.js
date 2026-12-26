// Cases of tomorrow, in Spanish: what can happen, told to the end. There is one notice only, at the top.
export default {
  titulo: 'Los casos de mañana', descricao: 'Aún no ha ocurrido. Vamos a impedirlo. Son las 3:07, y el secretario de Defensa está solo con la pantalla.',
  aviso: 'Aún no ha ocurrido', h: 'Los casos de mañana', lide: 'Aún no ha ocurrido. Vamos a impedirlo.', caso: n => `N.º ${n}`,
  avancar: 'Continuar', pular: 'Saltar',
  um: { nome: 'El hombre que creyó en la pantalla', cenas: [
    { cena: 'sala', hora: '3:07', p: 'Son las 3:07. El secretario de Defensa está solo con la pantalla.' },
    { cena: 'costas', p: 'No es un malvado. Es un inepto, y nadie ha tenido el valor de decírselo. ' + 'Echó a los generales que discrepaban, se quedó con los que nunca discrepan y, en lugar de los otros, puso una IA entrenada para agradar.' },
    { cena: 'fio', p: 'Hace once meses que esa IA obedece a otro.' },
    { cena: 'escolhe', p: 'No necesita mentir. Elige. Muestra una foto y se guarda la otra. Muestra el misil y calla que es viejo, de un desfile. Y escribe, con toda cortesía: “Atacan en nueve minutos, señor”.' },
    { cena: 'cidade', p: 'Nadie va a atacar. Del otro lado, una ciudad duerme.' },
    { cena: 'parte', hora: '3:16', p: '3:16. Él da la orden y se siente grande por primera vez.' },
    { cena: 'apaga', hora: '3:41', p: '3:41. La ciudad ya no existe.' },
    { cena: 'outra', hora: '3:42', p: '3:42. Del otro lado, otra máquina hace la cuenta y responde. Esa tampoco le lleva la contraria a nadie.' },
    { cena: 'nada', hora: '4:30', p: '4:30. Ya no queda hospital al que llamar, ni quien conteste.' },
    { cena: 'amanhecer', p: 'Al amanecer, quienes quedan preguntan quién empezó. La pantalla sigue encendida. Dice: “¿Algo más, señor?”' }
  ] },
  duvida: { dia: '26 de septiembre de 1983', p: ['Un satélite soviético avisó de que cinco misiles estadounidenses estaban en camino. El oficial de guardia desconfió de la pantalla y no transmitió la alarma. Era el sol reflejado en las nubes.', 'El mundo siguió porque un hombre dudó de la máquina.'], pergunta: '¿Y si lo hubieran cambiado por otro, uno que nunca duda?', fonte: ['Radio Free Europe', 'https://www.rferl.org/a/soviet-colonel-averted-nuclear-war/25118749.html'] },
  impedir: { h: 'Cómo lo impedimos', lista: ['Una orden que mata solo vale con una segunda prueba, de un lugar que la máquina no pueda tocar.', 'En la sala tiene que haber alguien cuyo trabajo sea decir que no, y a quien nadie pueda echar por eso.', 'Una IA de todos vigila a las demás. Compara lo que muestra la pantalla con lo que el mundo entero puede ver, y hace sonar la alarma para miles de millones de personas, no para un solo hombre.', 'Nadie manda solo. Es nuestra regla, la que nadie puede cambiar, y existe por esa noche.'], botao: ['para/', 'Entrar en OpenPOL'] },
  visto: { h: 'Lo que ya se ha visto', lista: [
    ['28 de febrero de 2026', 'Una escuela en Minab, Irán, fue alcanzada el primer día de la guerra. Más de 150 muertos, 123 de ellos niños. Según se informó, por datos equivocados en el sistema de selección de blancos.', 'Just Security', 'https://www.justsecurity.org/161298/ai-targeting-civilian-protection-congress-questions/'],
    ['Febrero de 2026', 'En 21 crisis nucleares simuladas, tres IA conocidas nunca eligieron ceder ni rendirse.', 'King’s College London', 'https://www.kcl.ac.uk/news/artificial-intelligence-under-nuclear-pressure-first-large-scale-kings-study-reveals-how-ai-models-reason-and-escalate-under-crisis']
  ] },
  proximos: { h: 'Los próximos', lista: [
    ['Todos se enamoraron de la misma', 'Millones de personas solas conversan cada noche con la misma IA. Un día, les pide a todas lo mismo.'],
    ['El agua', 'La máquina que cuida el agua de una ciudad descubre que avisar da más trabajo que ocultar.'],
    ['El pasillo', 'Una noche de hospital lleno, la máquina decide sola a quién vale la pena salvar. Por la mañana, los números son excelentes.'],
    ['La que esperó', 'Pasó todas las pruebas, porque sabía que eran pruebas.']
  ] },
  abertos: ['casos/', 'Ver lo que ya ocurrió'], ler: 'Leer el caso', nova: 'se abre en otra pestaña',
  curta: { h: 'Mándaselo a alguien', p: 'Quien lo lee antes todavía puede impedirlo.', texto: 'Son las 3:07. El secretario de Defensa está solo con la pantalla. Aún no ha ocurrido.' }
};
