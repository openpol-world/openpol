// Later pages and pieces, in Spanish: anonymity, contacts, sharing and the ways to give.
const FRASE = '¡La IA más grande del mundo está naciendo, es tuya y la controlamos entre todos!';
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export default {
  lang: 'es',
  menu: [['perguntas/', 'Preguntas']],
  rodape: [['anonimos/', 'Por qué somos anónimos'], ['perguntas/', 'Preguntas'], ['oficial/', 'Cómo saber que es la verdadera OpenPOL']],
  golpeAberto: 'Dona solo desde este sitio. Si una dirección te llega por mensaje, video o perfil, es una estafa.',
  moeda: ['Moneda o token propios, nunca.', 'OpenPOL no tiene ninguno y nunca lo va a lanzar. Si alguien te ofrece uno en nuestro nombre, es una estafa.'],
  correio: 'Nuestro único correo es {email}. Nunca pedimos dinero, contraseñas ni códigos por mensaje.',
  anonimos: {
    titulo: 'Por qué somos anónimos', descricao: 'Somos cinco personas y decidimos no firmar con nuestro nombre. El código, los recursos y las decisiones están abiertos.',
    h: '¿Quiénes son ustedes?', p: 'Es una pregunta justa.',
    abre: 'Somos cinco personas, de tres continentes, y nos conocemos. Ya hemos construido mucho, juntos y por separado. Decidimos no firmar con nuestro nombre.',
    porques: [
      ['Porque esto no puede tener dueño.', 'Cuando un proyecto tiene una cara, empieza a depender de esa cara. OpenPOL tiene que ser más grande que nosotros, y seguir viva sin nosotros.'],
      ['Porque quien enfrenta al crimen, al odio y al poder queda en la mira.', 'Y su familia también.'],
      ['Porque no necesitas creernos.', 'Puedes comprobarlo.']
    ],
    segue: ['Lo único que no mostramos es el nombre. El código, los recursos y las decisiones están abiertos, y nuestra gestión ya tiene un final marcado: cuando se elija al Consejo, entregamos las llaves.', 'El anonimato no nos protege de la ley, ni de responder por lo que hagamos.', 'No sigas a cinco desconocidos. Revisa el trabajo, y después ocupa nuestro lugar.'],
    fecha: ['¿Quién hizo OpenPOL?', 'Si sale bien, la respuesta va a ser: el mundo.'],
    botoes: [['casa/', 'Revisar el trabajo', 'cheio'], ['plano/#4', 'Ver la entrega de las llaves']]
  },
  contatos: { titulo: 'Contactos oficiales', descricao: `A dónde llamar y qué abrir si alguien te ataca por internet. ${PAISES_NA_LISTA} países, con la fuente y la fecha de cada contacto.`, h: 'Guarda esto antes de necesitarlo', p: 'Son servicios de fuera de OpenPOL, y ya funcionan. Cada contacto se leyó en su página oficial.', site: 'La dirección web de OpenPOL' },
  levar: {
    h: 'Llévale esto a una persona', p: 'Un mensaje a la persona indicada vale más que una publicación.', campo: 'Tu mensaje. Cámbialo como quieras.', mandar: 'Mandárselo a alguien', copiar: 'Copiar', copiado: 'Copiado. Ahora pégalo en tu chat con esa persona.', mais: 'Más', semEndereco: 'El enlace va aquí el día en que se publique el proyecto.', nova: 'se abre en otra pestaña',
    contatos: ['Guarda esto antes de necesitarlo', 'Mándale los contactos oficiales a alguien. Solo eso: lo que escribiste en esta sala se queda contigo.'],
    mensagens: {
      inicio: FRASE, anonimos: FRASE, sala: FRASE,
      para: `${FRASE} Me acordé de ti: falta alguien que sepa lo que tú sabes.`,
      plano: FRASE,
      casa: `${FRASE} Encontré una misión hecha para ti. Lleva poco tiempo.`,
      doar: `${FRASE} Aquí se puede ver todo lo que entra y todo lo que sale.`,
      contatos: `Guarda esto antes de necesitarlo: a quién acudir si alguien te ataca por internet. ${FRASE}`,
      perguntas: `${FRASE} Aquí están respondidas las preguntas difíciles.`,
      oficial: `${FRASE} Antes de creerle a cualquier página con el nombre OpenPOL, compruébalo aquí.`,
      filme: `${FRASE} Míralo hasta el final. Son pocos minutos, y la última parte te toca a ti.`
    }
  },
  doacao: {
    h: 'Elige cómo donar',
    bitcoin: ['Ya tengo bitcoin', 'Envíalo a esta dirección. Antes de enviar, comprueba el principio y el final de la dirección: un envío equivocado no se recupera.'],
    cartao: ['Solo tengo tarjeta', ['Crea tu propia billetera de bitcoin. Las palabras secretas que la abren son solo tuyas. No se las muestres a nadie, ni siquiera a nosotros.', 'Compra bitcoin con la tarjeta y recíbelo en tu billetera. La empresa que lo vende cobra una comisión y puede pedirte un documento de identidad.', 'Desde tu billetera, envíalo a la dirección de abajo. Comprueba el principio y el final de la dirección: un envío equivocado no se recupera.'], 'No compres bitcoin para que llegue directo a nuestra dirección. Hay empresas que lo prohíben: la billetera tiene que ser de quien compra.'],
    fontes: [['Reglas de Ramp', 'https://rampnetwork.com/terms-of-service'], ['Reglas de Transak', 'https://transak.com/terms-of-service']],
    outras: ['Tengo dólares digitales u otra moneda digital', 'Usa nuestra página en NOWPayments. No atiende a quienes están en Estados Unidos, la Unión Europea, el Reino Unido, los Emiratos Árabes Unidos ni Rusia.', 'Abrir la página'],
    dolar: (valor, quando) => `Cerca de US$ ${valor}, según la cotización del ${quando}.`, esperando: v => `Todavía en confirmación: ${v}. Se suma cuando se confirme.`, decisao: 'Ver la decisión', conta: 'Rehacer el cálculo'
  }
};
