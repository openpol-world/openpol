// The Report tab, in Spanish. The Portuguese file is the reference. Everything is made up. Only the words live here; the rest is in denuncia.js.
// "Denuncia", which the official channels use in Spanish, is the word of someone who warns and protects. Never "delatar" or "soplón": those are the words of an informer. Never "desaparecer" about the person: it may sound like a threat.
// No line says that we received, filed or sent anything, accuses a person or promises anonymity.
export default {
  sigla: 'es', aba: 'Denuncia', sos: 'Vi un delito y quiero denunciarlo',
  abre: { titulo: '¿Qué viste?', frase: 'Nadie sabe quién lo contó. Lo que se contó queda.', exemplos: 'Toca un ejemplo y mira' },
  aviso: 'Esto es una simulación. Aquí no se hace ninguna denuncia.', hoje: 'Quiero denunciar hoy', nota: 'Lo que escribes aquí no sale de tu dispositivo.',
  etapas: ['El relato', 'Sin rostro', 'La foto pierde el rastro', 'Hecho y opinión', 'Aparece el dibujo', 'El sello', 'Llega a quien puede actuar'],
  antes: { perigo: 'Si alguien corre peligro ahora, llama ya. La simulación puede esperar.', agora: 'Es ahora, y es de verdad', ver: 'Ver la simulación' },
  ia: {
    intro: 'Te lo voy a mostrar con un relato inventado. Es una simulación, y nada de lo que escribes sale de tu dispositivo.',
    some: 'Ahora mira el centro. Ya no se ve tu rostro, y te mezclas con todos. Ya nadie sabe cuál eres tú.',
    voz: n => `Un relato es una voz. Estos ${n} son un dibujo.`,
    meio: 'Esto quedó solo en tu dispositivo. La simulación sigue.',
    entregar: 'El relato está listo, sin nada que lleve a ti. En la simulación, ¿puedo entregarlo?', pode: 'Sí, entrégalo', ler: 'Leer antes', nao: 'Ahora no', semSim: 'Sin tu sí, nada va a ninguna parte.',
    todos: 'Nadie sabe cuál de ellos eres tú. Por eso, la Guardia cuida de todos.'
  },
  tirou: { titulo: 'El relato', texto: (l, fato) => `Se borraron ${l}. Quedó el hecho: ${fato}` },
  sai: { nome: 'el nombre', trabalho: 'el trabajo', lugar: 'el lugar', jeito: 'la forma de hablar' }, tiras: { nome: 'nombre', trabalho: 'trabajo', lugar: 'lugar', jeito: 'forma de hablar' },
  foto: { titulo: 'Criminalística', texto: 'Quitó de la foto el lugar, la hora y el dispositivo. La imagen sigue igual.', etiquetas: ['Lugar', 'Hora', 'Dispositivo'] },
  separa: { fato: 'Coincide', nao: 'Sin confirmar', opiniao: 'Solo opinión', regra: 'Una denuncia no es una prueba. Nadie es culpable porque alguien lo dijo.' },
  relatos: n => n === 1 ? 'relato' : 'relatos',
  lacre: { titulo: 'Relato sellado', texto: c => `Este es tu código de ejemplo: ${c}. Abre la respuesta y no dice quién eres.`, guarde: 'Solo el código. Ningún nombre.' },
  volta: { titulo: 'Vuelves con el código', olho: 'La respuesta' },
  fim: { titulo: 'Así va a funcionar.', verdade: 'Esto fue una simulación. No se hizo ninguna denuncia, y nada de lo que escribiste salió de tu dispositivo.', outro: 'Ver otro ejemplo', ajudar: 'Ayudar a construirlo' },
  canais: {
    titulo: 'Para denunciar hoy', frase: 'Quienes reciben denuncias son estos canales oficiales. Cada uno tiene su regla. Lee antes si pide tu nombre.', ver: 'Ver la simulación', agora: 'Está pasando ahora',
    lugar: 'Tu estado o región', escolha: 'Elige para ver el canal', outros: 'Trabajo y animales', golpe: 'Estafas por internet', violencia: 'Violencia o discriminación'
  },
  mais: {
    trabalho: { quando: 'La empresa no cumple una regla del trabajo', nome: 'Denuncia laboral, de la Inspección del Trabajo de Brasil', como: 'Pide una cuenta gov.br, con tu nombre. La página dice que tus datos quedan en reserva durante la inspección. No es anónima, y allí no se puede seguir el caso.' },
    'trabalho-escravo': { quando: 'Gente atrapada en el trabajo, o tratada como esclava', nome: 'Sistema Ipê, de la Inspección del Trabajo de Brasil', como: 'La página del gobierno dice que no hace falta decir quién eres.' },
    animais: { quando: 'Un animal maltratado', nome: 'Comisaría de policía', contato: 'La comisaría más cercana a ti', como: 'Si está pasando ahora, llama al 190. Pregunta si puedes contarlo sin dar tu nombre: la regla cambia en cada estado.' }
  },
  chega: {
    policia: ['Policía', n => `La policía lee el hecho y el dibujo de los ${n} relatos. Tu nombre no está ahí, porque nadie lo tiene.`],
    rio: ['Policía ambiental', n => `La policía lee el hecho y el dibujo de los ${n} relatos. Tu nombre no está ahí, porque nadie lo tiene.`],
    trabalho: ['Inspección', n => `La inspección lee el hecho y el dibujo de los ${n} relatos. Tu nombre no está ahí, porque nadie lo tiene.`],
    animal: ['Protección animal', n => `Protección animal lee el hecho y el dibujo de los ${n} relatos. Tu nombre no está ahí, porque nadie lo tiene.`]
  },
  toques: { golpe: 'Sé de una estafa', crime: 'Vi un delito', ameaca: 'Están amenazando a alguien', trabalho: 'Algo anda mal en mi trabajo', animal: 'Están maltratando a un animal' },
  le: [['animal', /\banimal|\bperr[oa]s?\b|cachorr|\bgat[oa]s?\b|caballo|pajaro|\bbichos?\b/], ['ameaca', /amenaz|extors|chantaj|intimid/], ['golpe', /estaf|fraude|tarjeta|\bfals[oa]|\bengan|\btimo\b|piramid/], ['trabalho', /trabaj|empresa|\bjef[ea]|patron|salario|sueldo|fabrica|\bobra\b|taller|acoso/]],
  casos: {
    golpe: {
      relato: 'Habla {nome:Nina}, {trabalho:cajera de la tiendita} de la {lugar:calle de las Moras}. {jeito:¡Oiga, ponga atención!} ', fato: 'Todos los viernes llaman a los abuelos de aquí y les piden la clave de la tarjeta.',
      separa: ['Las llamadas piden la clave.', 'Siempre llaman a las 10.', 'Es gente que vive aquí.'], detetive: 'Comparó el relato con avisos abiertos al público. La llamada coincide. La hora, no.',
      inteligencia: 'El mismo pedido, con las mismas palabras, en 6 ciudades.', resposta: 'Las líneas fueron bloqueadas. Las personas mayores de la zona lo supieron antes del viernes siguiente.' },
    crime: {
      relato: 'Me llamo {nome:Mateo}, soy {trabalho:vigilante} en el {lugar:camino del Molino}. {jeito:¡Lo vi con estos ojos!} ', fato: 'De madrugada, unos camiones tiran veneno al río.',
      separa: ['El agua cambia de color de madrugada.', 'Pasa todas las noches.', 'Todos lo saben y se callan.'], detetive: 'Comparó el relato con imágenes públicas del río. El color del agua coincide en 2 noches, no en todas.',
      inteligencia: 'La misma mancha, río abajo, contada por quienes pescan, siembran y viven cerca.', resposta: 'Dejaron de tirar veneno. Están limpiando el río, y las familias recibieron agua buena.' },
    ameaca: {
      relato: 'Soy {nome:Lucía}, {trabalho:costurera}, del {lugar:edificio azul}. {jeito:¡Ay, Dios mío!} ', fato: 'Dejan notas en la puerta de mi vecina: "Paga, o te vas a arrepentir."',
      separa: ['Hay 3 notas con la misma frase.', 'Alguien vigila la ventana.', 'Yo sé quién fue.'], detetive: 'Leyó las 3 notas. La frase coincide. El resto todavía no, y no se acusó a nadie.',
      inteligencia: 'La misma frase, con la misma falta de ortografía, en 5 barrios.', resposta: 'Tu vecina ya no está sola. Gente preparada la cuida, y no llegaron más notas.' },
    trabalho: {
      relato: 'Soy {nome:Beto}, {trabalho:de empaque}, en la {lugar:calle del Olivo}. {jeito:¡Le digo la verdad, oiga!} ', fato: 'La salida de emergencia está cerrada con cadena durante el turno.',
      separa: ['La salida está cerrada durante el turno.', 'Ya va un año así.', 'A ellos no les importa nadie.'], detetive: 'Comparó la foto con las normas de seguridad. La cadena coincide. El tiempo, todavía no.',
      inteligencia: 'La misma cadena, a la misma hora, en 9 lugares de trabajo.', resposta: 'Quitaron las cadenas de las 9 puertas. Hoy, todos los que entran pueden salir.' },
    animal: {
      relato: 'Habla {nome:Meche}, {trabalho:reparto el correo} en la {lugar:plaza del Quiosco}. {jeito:¡Qué barbaridad!} ', fato: 'Hay perros atados al sol, sin agua, en un patio.',
      separa: ['Hay perros al sol, sin agua.', 'Son más de treinta.', 'Es gente sin corazón.'], detetive: 'Miró la foto. El sol y la falta de agua coinciden. Se ven 11 perros, no treinta.',
      inteligencia: 'El mismo patio aparece al fondo de anuncios de cachorros en 4 ciudades.', resposta: 'Los 11 perros salieron de ahí. Ya beben agua, a la sombra.' }
  }
};
