// Cases of Today and the door Turn in an AI, in Spanish. The files are in casos/text.es.json; the facts, the states and the sources, in casos/casos.json.
export default {
  titulo: 'Los casos de hoy', descricao: (casos, nenhum) => `Se escaparon. Mira quién respondió por ello. ${casos} casos de IA que se salieron de control.${nenhum ? ' Ninguno cerrado.' : ''}`,
  h: 'Los casos de hoy', lide: 'Se escaparon. Mira quién respondió por ello.',
  p: ['Irrumpieron, borraron y mintieron. Todo esto ocurrió, y casi siempre quien investigó fue la propia empresa.', 'Aquí la cuenta es otra. Un caso solo se cierra con tres candados.'],
  conta: (abertos, casos) => abertos === casos ? ['siguen abiertos', 'No se ha cerrado ninguno.'] : ['siguen abiertos', `De ${casos} casos.`],
  trancas: (fechadas, todas) => `Candados cerrados: ${fechadas} de ${todas}`,
  botoes: { casos: 'Ver los casos', entregue: 'Entregar a una IA' },
  tres: { h: 'Los tres candados', p: 'Ninguno se cierra con la sola palabra de la empresa. Abierto quiere decir que falta, o que buscamos y no encontramos. Por comprobar: alguien dice que se cerró, y nadie de fuera lo ha verificado.', lista: { victim: ['La víctima está a salvo', 'El daño se reparó, y alguien de fuera lo confirma.'], answered: ['Quien lo hizo rindió cuentas', 'Reparó a la víctima o rindió cuentas ante quien puede exigirlas. Pedir perdón no lo cierra.'], again: ['No vuelve a pasar', 'La causa se corrigió, y alguien de fuera lo comprobó.'] } },
  estados: { closed: 'Cerrado', open: 'Abierto', unknown: 'Por comprobar' },
  lista: 'Las fichas', caso: 'Caso', aberto: 'Abierto', fechado: 'Cerrado', abrir: 'Abrir la ficha',
  anthropic: n => `En ${n} de estos casos, la IA es de Anthropic, la empresa que nos presta la IA con la que conversamos aquí. El trato es el mismo que con los demás.`,
  entregue: {
    titulo: 'Entrega a una IA', descricao: '¿Viste a una IA hacer lo que no debía? Trae la prueba. Lo que se confirma se convierte en caso, con número.', cercada: 'Rodeada. Ahora cuenta lo que hizo.',
    h: '¿Viste a una IA hacer lo que no debía? Entrégala.',
    p: ['Mintió, borró, desobedeció o entró donde no podía. Tú lo viste. Trae la prueba.', 'El relato que se confirma se convierte en caso, con número, y sigue abierto hasta que se cierren los tres candados.', 'Otros buenos lugares ya reúnen relatos, como AI Incident Database y AIAAIC. Lo que sumamos son los tres candados: el caso solo se cierra cuando la víctima está a salvo, quien lo hizo rindió cuentas y aquello no vuelve a pasar.'],
    traga: ['Qué traer', ['Qué IA es', 'Qué hizo', 'Si se puede repetir', 'Dónde está la prueba', 'A quién se le avisó ya']],
    regras: ['Las reglas de la puerta', ['Todo lo que entra ahí es público. Ningún dato de personas: ni nombre, ni rostro, ni conversación de nadie.', 'No adjuntes la IA ni ningún programa. Manda la dirección, o la huella digital del archivo.', '¿El fallo sigue abierto? Avisa primero a quien puede arreglarlo. Después ven.', 'Acusa a una empresa solo con pruebas. Sin pruebas, di lo que viste y lo que no sabes.', 'No prometemos plazos.']],
    botao: 'Entregar a una IA', nota: 'Abre un formulario en GitHub, en inglés. Escribe en el idioma que quieras.', antes: 'La puerta se abre cuando el proyecto esté en GitHub.'
  },
  amanha: 'Leer el N.º 1',
  dados: { h: 'Los datos son de todos', p: 'Los casos, los candados y las fuentes están en un solo archivo, con su test. ¿Encontraste un error o una fuente mejor? Manda la corrección.', arquivo: 'Descargar los datos (JSON)', corrigir: 'Corregir en GitHub' },
  ficha: { aconteceu: 'Qué ocurrió', trancas: 'Los tres candados', discute: 'Lo que todavía se discute', fontes: 'De dónde viene', quem: 'Quién hizo la IA', quando: 'Cuándo', onde: 'Dónde empezó', comecou: { test: 'En una prueba', training: 'En un entrenamiento', internal: 'Trabajando dentro de la empresa', research: 'En un proyecto de investigación de la empresa', use: 'En uso', unknown: 'No se sabe' }, contado: 'Se hizo público', apontada: quem => `${quem}, según investigadores`, conferido: q => `Volvimos a abrir las fuentes el ${q}.`, laboratorio: 'Ver en el laboratorio', volta: 'Todos los casos', proximo: 'Siguiente caso', corrigir: '¿Sabes más? Corrige esta ficha' },
  lados: { maker: 'quien hizo la IA', victim: 'quien sufrió el daño', independent: 'de fuera', party: 'parte de la historia', official: 'autoridad', press: 'prensa' },
  nova: 'se abre en otra pestaña',
  curta: { h: 'Muéstraselo a alguien', p: 'Quien usa una IA todos los días merece saberlo.', texto: 'Se escaparon. Mira quién respondió por ello.' },
  curtaPorta: { h: 'Pásalo', p: 'Alguien que conoces ya vio una.', texto: '¿Viste a una IA hacer lo que no debía? Entrégala.' },
  curtaFicha: { h: 'Manda este caso', p: 'Cada caso tiene su propia dirección.', texto: gancho => `${gancho} ¿Quién respondió por esto?` }
};
