// The Privacy page, in Arabic. Each sentence says only what the code does.
export default {
  lang: 'es', titulo: 'Privacidad', descricao: 'Qué se queda contigo, qué pasa por otras empresas y qué es público.',
  h: 'Privacidad', p: 'No necesitamos saber quién eres.',
  escreve: { h: 'Lo que escribes', p: 'Se queda en tu dispositivo. Solo sale si lo copias, lo descargas o lo envías. Si borras los datos del navegador, desaparece.' },
  contar: { h: 'Lo que contamos', p: 'La página, el país, el idioma, el tipo de dispositivo, el sitio del que vienes y los botones que tocas. Solo guardamos los totales. Sin cookies y sin guardar tu dirección de internet.', nao: 'Las páginas del SOS, de la Comisaría de OpenPOL y de protección de menores no envían nada. Si tu navegador pide que no te sigan, tu visita no se cuenta.' },
  outras: {
    h: 'Lo que pasa por otras empresas',
    site: 'El sitio está en GitHub, que por seguridad registra y guarda la dirección de internet de quien lo visita.',
    contagem: 'El conteo pasa por Cloudflare. Esa empresa ve tu dirección de internet para recibir el aviso, y nosotros no la guardamos.',
    voz: 'Si hablas en vez de escribir, tu voz puede pasar por la empresa que hace tu navegador.',
    clipe: 'El videoclip de la película viene de YouTube, y solo después de que tocas “Empezar” o el botón del videoclip.',
    outra: 'Al elegir otra moneda se abre un recuadro de NOWPayments, en inglés. Esa empresa sabrá que estuviste aquí. La donación pasa primero por la cuenta de OpenPOL en NOWPayments. Lo que puedes comprobar en el registro público es su llegada a la caja fuerte.'
  },
  publico: { h: 'Lo que es público', lista: ['Toda donación a la caja fuerte queda para siempre en el registro público de bitcoin. Tu nombre no aparece, pero sí la billetera de donde salió.', 'Lo que escribes en GitHub, como una misión o una idea, lo puede ver cualquiera.'] },
  comIA: {
    escreve: 'Se queda en tu dispositivo. Solo sale si lo copias, lo descargas, lo envías o hablas con nuestra IA. Si borras los datos del navegador, desaparece.',
    pais: 'Si el reloj y el idioma de tu dispositivo no bastan para saber tu país, nuestro servidor ve desde qué país llegó la solicitud, para mostrar los teléfonos correctos. No guardamos ese dato.',
    ia: { h: 'Nuestra IA', lista: ['Los números de emergencia y la página de protección de menores no envían nada de lo que escribes o tocas.', 'La Comisaría de OpenPOL solo envía a la IA lo que le digas, con el país y el idioma, cuando envías un mensaje o hablas. Es para mayores de 18 años. Si tienes menos, la página de protección de menores está en el SOS. Nada de lo que escribes en “Denuncia” sale de tu dispositivo.'], neocop: 'Neo (NeoCOP) es para mayores de 18 años. OpenPOL está naciendo y todavía no atiende casos.\nNeoCOP solo escucha con el micrófono encendido. Si hablas, tu voz puede pasar por la empresa que hace tu navegador, que la convierte en texto. No digas nombres, números de documento ni contraseñas.\nLo que le dices a NeoCOP solo sale de tu dispositivo cuando le escribes o le hablas. Lo que le dices va a Anthropic. Con eso van el idioma, la página y las pestañas de este sitio que están abiertas, y el texto del sitio que selecciones. Lo que escribes en la Comisaría de OpenPOL, en la Sala de crisis o en la página Conversación, el chat escrito con la IA, no se envía con eso.\nCuando hablas con NeoCOP, y en vivo en la Comisaría de OpenPOL, ElevenLabs convierte la respuesta en voz. Recibe solo el texto de la respuesta, y lo guarda. Ese texto puede repetir algo que dijiste.\nEn tu dispositivo, la conversación con NeoCOP se queda solo en esta pestaña del navegador. Se borra después de 30 minutos sin uso, o cuando entras en la Comisaría de OpenPOL, o cuando tocas “Terminar la conversación”.\nSi preguntas para qué sirve todo esto, NeoCOP puede abrir un videoclip de YouTube, que empieza solo. En ese momento, YouTube sabe que estás aquí.' },
    outras: 'Lo que le dices a nuestra IA pasa por Cloudflare y va a Anthropic, que puede guardarlo hasta por 30 días, y por años en algunos casos. No lo usa para entrenar a la IA.',
    nao: 'La Comisaría de OpenPOL, la página Contactos oficiales y la página de protección de menores no entran en el conteo. Si tu navegador pide que no te sigan, tu visita no se cuenta.'
  },
  muda: { h: 'Si algo cambia', p: 'El cambio aparece aquí y queda registrado en el código, a la vista de todos.' }
};
