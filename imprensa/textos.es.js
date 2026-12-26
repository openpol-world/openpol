// The press page. The words came from the people who started this: none changes here without their yes.
// Numbers the house can count (countries, languages) come from the code, so none goes stale.
import { PAISES_NA_LISTA } from '../modulos/quantos.js'; import { IDIOMAS } from '../idiomas/lista.js';
export default {
  titulo: 'Prensa', descricao: 'Datos, comunicado, entrevista e imágenes de OpenPOL, para contar esta historia, a favor o en contra.',
  h: 'Prensa', lide: 'Todo lo que necesitas para contar esta historia, a favor o en contra.', p: 'Puedes copiar, citar y usar las imágenes sin pedir permiso. Si encuentras un error nuestro, cuéntalo también.',
  botoes: { escrever: 'Escribirnos', kit: 'Descargar el kit', real: 'Qué es real y qué no' }, assunto: 'Prensa',
  contato: { h: 'Contacto', p: ['Es nuestro único correo. Di de qué medio eres y qué plazo tienes.', 'Respondemos por escrito; no damos entrevistas con nombre, rostro ni voz.'] },
  indice: 'En esta página', copiar: 'Copiar', copiarEmail: 'Copiar el correo', copiado: 'Copiado.', naMao: 'El texto está seleccionado. Cópialo con el teclado o con el menú del celular.', aspas: ['“', '”'],
  palavras: { h: 'En pocas palabras', lista: [
    ['Una frase', 'OpenPOL es un proyecto abierto para construir una inteligencia artificial que sea de todos, y empieza por proteger a quien sufre un ataque en internet.'],
    ['Un párrafo', 'OpenPOL es un proyecto abierto y mundial para construir una inteligencia artificial que sea de todos. Su primer trabajo será ayudar a personas, pequeños negocios y grupos atacados en internet. Lo abrieron al público, el 25 de diciembre de 2026, cinco personas de tres continentes que decidieron no firmar con su nombre. El código y las reglas son públicos. El proyecto está en construcción y todavía no atiende casos.']
  ] },
  real: { h: 'Qué es real y qué no', colunas: [
    ['Ya sirve hoy', [`Contactos oficiales de ${PAISES_NA_LISTA} países, con fuente y fecha`, 'Primeros pasos para un negocio atacado', 'El paquete abierto de teléfonos de emergencia', 'NeoCOP, que conversa con un modelo prestado, para mayores de 18 años', 'Todo el código, para leerlo y probarlo']],
    ['Es una demostración', ['La Comisaría, con casos inventados', '“Denuncia”: no se le envía nada a nadie', 'Las otras salas del sitio']],
    ['Todavía no existe', ['Nuestra propia IA', 'La atención de casos', 'La investigación de casos reales', 'El Calabozo, que es solo una idea', 'El Consejo elegido']]
  ] },
  fatos: { h: 'Los datos', lista: [
    ['Apertura al público', '25 de diciembre de 2026.'],
    ['Quién lo empezó', 'Cinco personas, de tres continentes, sin firma.'],
    ['Idiomas del sitio', `${IDIOMAS.length}.`],
    ['Contactos oficiales', `${PAISES_NA_LISTA} países.`],
    ['Pruebas automáticas', 'Más de 1200. Cualquier persona puede ejecutarlas.'],
    ['Entrega del mando', 'Cuando haya 50 personas, de 10 países, con 12 horas de trabajo aceptado cada una, y la lista haya estado abierta 21 días, la comunidad elige al primer Consejo. A quienes empezaron les queda un asiento de once.'],
    ['Dinero', 'Donaciones en bitcoin, en una billetera pública. Cada gasto necesita dos de tres llaves. Hoy, las tres las tienen fundadores. Un millón de dólares vale lo mismo que doce horas de trabajo: un voto. Los votos por donación nunca pasan de un tercio, y no cuentan en la elección del primer Consejo.'],
    ['Moneda o token', 'No existe y nunca va a existir.'],
    ['Tecnología prestada', 'NeoCOP usa un modelo de Anthropic, y la voz es de ElevenLabs.'],
    ['Hecho con IA', 'Hubo personas que pensaron, eligieron y dirigieron; una IA escribió con ellas el código y los textos.']
  ] },
  casa: { h: 'La casa por dentro', lista: [
    ['La Comisaría', 'Demostración', 'La persona cuenta lo que pasó y ve cómo sería la atención: primero proteger, después abrir el caso, seguir las pistas y exigirle respuesta a quien puede resolverlo. Los casos son inventados.'],
    ['Denuncia', 'Demostración', 'Muestra cómo alguien podría contar un delito sin mostrar la cara. El relato pierde el nombre, el lugar y la forma de hablar; la foto pierde el rastro; los hechos se separan de las opiniones. Nada de lo que se escribe ahí sale del dispositivo. Y la regla está en la pantalla: una denuncia no es una prueba.'],
    ['Investigación', 'Todavía no existe', 'Cuando la casa abra, la IA y gente entrenada seguirán juntas las pistas, y quien comprueba nunca es quien investigó. Nadie entra por la fuerza en ningún sistema, se hace pasar por otra persona ni habla con el sospechoso. Las pruebas van a la autoridad.'],
    ['El Calabozo', 'Todavía es una idea', '“No encerramos personas. Encerramos amenazas.” Sería una máquina aislada, sin internet, donde se estudian virus y estafas para convertirlos en protección. Cada celda solo se abre entre dos personas. Falta quien diseñe la celda segura.'],
    ['NeoCOP', 'Funciona, con un modelo prestado', 'Es la voz que recibe a quien llega. Conversa por texto o por voz, funciona con un modelo de otra empresa y tiene un límite de uso por día. Nunca llama a nadie, nunca pide dinero y nunca pide contraseñas.'],
    ['El Consejo', 'Todavía sin elegir', 'Once asientos: cinco por elección, cinco por sorteo y uno de quienes empezaron. El dinero no compra un asiento ni un segundo voto.']
  ] },
  historias: { h: 'Historias para contar', cuidado: 'Cuidado', lista: [
    { h: 'Los teléfonos que faltan.', p: 'Leímos las listas públicas de emergencia que usan los programas y los celulares. En 13 países, un número oficial no está en libphonenumber; en 8, no está en la lista de Android.', cuidado: 'leímos listas, no probamos celulares. Esto no demuestra que una llamada falle.', liga: 'Ver la comparación (en inglés)' },
    { h: '¿Puede una IA ser de todos?', p: 'Un proyecto que critica a las grandes empresas y admite que hoy usa la tecnología de una de ellas.' },
    { h: 'Fundadores con la salida escrita en las reglas.', p: 'Cinco personas a las que nadie conoce escribieron la regla que les quita el mando de las manos.' },
    { h: 'Confiar en quien no firma.', p: 'Piden que nadie les crea y que todo el mundo compruebe. ¿Basta con eso?' },
    { h: 'Una policía sin policía.', p: 'Qué puede hacer una comunidad contra el crimen digital, y dónde tiene que detenerse.' }
  ] },
  frases: { h: 'Frases para citar', atribui: 'una de las personas que fundaron OpenPOL, que no firman', p: 'Todas son de la entrevista aprobada.', como: 'Atribución', lista: [
    'No buscamos aprobación. Buscamos personas dispuestas a ayudar a identificar lo que todavía no alcanzamos a ver.',
    'No pedimos confianza incondicional. Queremos ofrecer las condiciones para que se construya.',
    'No vamos a prometer atención, seguridad ni asistencia que todavía no estamos en condiciones de ofrecer.',
    'No tendría sentido defender la descentralización para el mundo y mantener una estructura permanentemente centralizada dentro del propio proyecto.'
  ], ler: 'Leer la entrevista completa' },
  dificeis: { h: 'Preguntas difíciles', lista: [
    ['¿Son policías?', 'No somos una autoridad. “Policía digital” es el nombre de una idea: gente común que se protege entre sí. No detenemos, no castigamos, no atacamos y no reemplazamos a la policía de ningún país.'],
    ['¿Por qué confiar en quien no se identifica?', 'No confíes: comprueba. El código, las reglas y las cuentas están abiertos. El anonimato no nos libra de la ley.'],
    ['¿Quién controla el dinero?', 'Hoy, los fundadores. Dos de ellos, juntos, pueden mover la caja fuerte. Lo decimos porque es un límite de verdad, y solo se acaba cuando el Consejo elegido reciba las llaves.'],
    ['¿Critican a las grandes empresas y usan la tecnología de una de ellas?', 'Sí. Es por donde se puede empezar, y no es donde queremos quedarnos.'],
    ['¿Es la primera del mundo?', 'Hay otros proyectos que ayudan a las víctimas, y algunos lo hacen muy bien. Lo que no encontramos en otro lugar es este conjunto: código y reglas abiertos, una IA que sea de la comunidad y la entrega del mando fijada en una regla. Si conoces otro, cuéntanos.'],
    ['¿Tienen relación con OpenPol.org?', 'No. Es otro proyecto, con un nombre parecido.'],
    ['¿Y si sale mal?', 'El código está abierto. Otras personas pueden seguir sin nosotros.']
  ] },
  glossario: { h: 'Glosario', lista: [
    ['OpenPOL', 'el proyecto. Se escribe con POL en mayúsculas.'], ['NeoCOP', 'el personaje que conversa en el sitio. Hoy habla con un modelo prestado.'],
    ['Comisaría', 'la sala que muestra cómo se atenderá a quien sufrió un ataque.'], ['Denuncia', 'la parte de la Comisaría para quien vio un delito.'],
    ['Expediente Digital', 'el registro de un caso, del comienzo a la solución.'], ['Calabozo', 'la idea de una máquina aislada para estudiar amenazas. No encierra personas.'],
    ['Centinela', 'quien completó el entrenamiento y aprobó la Prueba para entrar en los casos. Todavía no hay nadie.'], ['Patrullero o patrullera', 'quien dará la primera atención y buscará estafas en lo que cualquiera puede ver.'],
    ['Consejo', 'el grupo de once personas que va a dirigir, por elección y por sorteo.'], ['Fundadores', 'las cinco personas que empezaron.'], ['Caja fuerte', 'la billetera pública de las donaciones.'],
    ['Misión', 'una tarea abierta a cualquier persona. Doce horas aceptadas dan un voto, por un año.'],
    ['Modelo de IA', 'el programa entrenado que entiende y escribe.'], ['Modelo abierto', 'el que cualquiera puede descargar y usar.'],
    ['Deepfake', 'imagen, voz o video falso, hecho con IA, que imita a alguien.']
  ] },
  comunicado: { h: 'Comunicado', copiar: 'Copiar el comunicado', titulo: 'OpenPOL abre al público e invita al mundo a construir una IA que sea de todos',
    sub: 'El proyecto, creado por cinco personas que no firman con su nombre, empieza por proteger a quien sufre un ataque en internet y ya dejó fijada en una regla la salida de sus fundadores del mando.', dia: '26 de diciembre de 2026.',
    texto: [
      'Ya está abierto al público OpenPOL, un proyecto comunitario para construir una inteligencia artificial que no sea de ninguna empresa. El primer trabajo de esa IA será ayudar a personas, pequeños negocios y grupos atacados en internet.',
      `El proyecto está en construcción y lo dice abiertamente: todavía no atiende casos y todavía no tiene una IA propia. Quien visita el sitio, disponible en ${IDIOMAS.length} idiomas, encuentra contactos oficiales de ${PAISES_NA_LISTA} países y una demostración, con casos inventados, de cómo funcionarían una comisaría digital y un sistema de denuncias.`,
      'Lo primero que ya está listo para usarse es una lista abierta de teléfonos de emergencia. Al compararla con dos listas públicas que usan los programas y los celulares, el proyecto vio que, en 13 países, al menos un número oficial no está en libphonenumber; en 8, al menos uno no está en la lista pública de Android. La comparación se hizo con las listas, no con dispositivos, y no demuestra que alguna llamada falle.',
      'Los cinco fundadores, de tres continentes, decidieron no identificarse. Cuando haya 50 colaboradores de 10 países, con 12 horas de trabajo aceptado cada uno, la comunidad elegirá un Consejo de once personas. A los fundadores les quedará un asiento.',
      '“No pedimos confianza incondicional. Queremos ofrecer las condiciones para que se construya”, dice una de las cinco personas.',
      'El código es abierto. El proyecto recibe donaciones en bitcoin en una billetera pública y afirma que nunca lanzará una moneda ni un token.'
    ],
    sobre: ['Sobre OpenPOL', 'proyecto abierto y mundial para construir una IA que sea de todos, que empieza por proteger a quien sufre un ataque en internet. No es una autoridad y no reemplaza a la policía de ningún país.'],
    onde: { site: 'Sitio', codigo: 'Código', email: 'Prensa' } },
  kit: { h: 'Kit de prensa', p: 'La prensa puede usar el nombre, el símbolo, el rostro de NeoCOP y las capturas de pantalla para informar sobre OpenPOL, a favor o en contra, sin pedir permiso. Las pantallas y los textos del kit están en inglés.', tudo: 'Descargar todo en un solo archivo', videos: ['videos/', 'Los videos'], permissao: 'El permiso, por escrito (en inglés)', trabalhar: ['casa/#imprensa', 'Quiero trabajar con ustedes'],
    imagens: { simbolo: 'El símbolo, para fondo claro', 'simbolo-escuro': 'El símbolo, para fondo oscuro', neocop: 'NeoCOP', capa: 'La portada', 'tela-inicio': 'La página de inicio', 'tela-delegacia': 'La Comisaría, con un caso inventado', 'tela-denuncia': '“Denuncia”, con un caso inventado', 'tela-neocop': 'La conversación con NeoCOP', 'tela-contatos': 'Los contactos oficiales', 'tela-plano': 'El plan' },
    textos: { comunicado: 'El comunicado, en texto (en inglés)', entrevista: 'La entrevista, en texto (en inglés)' } }
};
