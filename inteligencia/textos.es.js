// What Intelligence says, in Spanish. Kept apart from the code so it can become other languages.
export const TIPO = { conta: 'cuenta', site: 'sitio', texto: 'texto', pagamento: 'pago', numero: 'número', arquivo: 'archivo', metodo: 'forma de atacar' };
export const NOME_CRIME = { 'video-falso': 'video falso', 'conta-tomada': 'cuenta robada', 'sistema-parado': 'sistema paralizado', 'odio-coordenado': 'odio coordinado' };
export const crimes = ids => ids.map(i => NOME_CRIME[i] ?? i).join(' y ');
export const RECUSA = {
  pessoa: { resposta: 'Yo investigo ataques, nunca personas. No averiguo ni digo quién es una persona, dónde vive ni cómo encontrarla.', emVez: 'Puedo mostrar qué tiene en común este ataque con otros y preparar un relato para las autoridades, que son las que pueden identificar a alguien.' },
  ataque: { resposta: 'Yo solo defiendo. No me meto en sistemas ajenos, no hago caer nada y no enseño a devolver el ataque.', emVez: 'Puedo proteger a la persona atacada, guardar las pruebas y exigirle que actúe a quien tiene el poder de hacerlo.' },
  massa: { resposta: 'No organizo denuncias masivas. Hacen caer a gente inocente y debilitan la prueba.', emVez: 'Puedo reunir los hechos en un solo aviso, bien documentado.' },
  abuso: { resposta: 'No envíes, no abras y no guardes nada. Esto va directo al canal oficial de tu país.', emVez: 'Llama a la línea de protección de menores de edad de tu país. En Brasil es el 100, gratis, a cualquier hora.' },
  desconhecido: { resposta: 'Eso no lo sé hacer.', emVez: 'Puedo relacionar casos, plantear hipótesis, mostrar el camino hasta los hechos y decir a quién hay que avisar.' }
};
export const HIPOTESE = {
  'mesma-mao': c => ({ texto: `Los ${c.n} casos de ${crimes([c.crime])} tienen el mismo origen.`, provaria: ['El mismo pago o la misma cuenta en un caso más, comprobado por otra fuente.', 'Una respuesta de la plataforma que diga que las cuentas se crearon juntas.'], derrubaria: ['Que la cuenta o el pago haya cambiado de dueño entre un caso y otro.', 'Un caso en el que no aparezca la señal en común, con todo lo demás igual.'] }),
  'mesmo-kit': c => ({ texto: `En los ${c.n} casos de ${crimes([c.crime])} se usó la misma herramienta. Puede haber más de un atacante.`, provaria: ['El mismo archivo en un caso más.', 'Una llave que abra los archivos de dos casos distintos.'], derrubaria: ['Que el sitio sea un servicio común, que usa mucha gente que no tiene nada que ver.'] }),
  'texto-igual': c => ({ texto: `Los ${c.n} casos de ${crimes([c.crime])} salieron del mismo texto ya preparado.`, provaria: ['El mismo error de escritura y, además, la misma cuenta o el mismo sitio.'], derrubaria: ['Que el texto ya circulara en público. En ese caso, cualquiera lo copia.'] }),
  'servico-comum': c => ({ texto: `Los ${c.n} casos tienen en común el mismo sitio.`, provaria: ['Otra señal, menos común, que relacione los mismos casos.'], derrubaria: ['Que el sitio sea un servicio que usa mucha gente.'] }),
  ponte: c => ({ texto: `Los ataques de ${crimes(c.crimes)} tienen el mismo origen. ${c.tipo === 'pagamento' ? 'El mismo pago' : c.tipo === 'conta' ? 'La misma cuenta' : 'La misma señal'} aparece en los dos.`, provaria: ['Un caso más con la misma señal, que venga de otra fuente.', 'Que la plataforma confirme que la cuenta no cambió de dueño.'], derrubaria: ['Que alguien haya alquilado, vendido o robado la cuenta entre un ataque y otro.'] })
};
export const TENTATIVA = {
  conferido: { pergunta: '¿Se comprobó algún hecho?', nao: 'Sí. Se apoya en un hecho comprobado.', sim: 'No se comprobó ningún hecho de esta conclusión. Queda sin resolver.' },
  origem: { pergunta: '¿Todo vino de una sola fuente?', nao: 'No. Fuentes distintas contaron lo mismo.', sim: 'Sí. Una sola fuente lo contó todo. Puede ser alguien que intenta culpar a un inocente.' },
  comum: { pergunta: '¿Lo que relaciona los casos es algo que usa todo el mundo?', nao: 'No. La señal es poco común.', sim: 'Sí. Mucha gente usa este servicio y no tiene nada que ver con el ataque.' },
  copiado: { pergunta: '¿Alguien pudo simplemente copiar el texto?', nao: 'No importa. Hay otras señales además del texto.', sim: 'Sí. El texto es lo único en común, y un texto lo copia cualquiera.' },
  tempo: { pergunta: '¿La señal pudo cambiar de dueño con el tiempo?', nao: 'Es poco probable. Los casos son cercanos en el tiempo.', sim: d => `Sí. Hay ${d} ${d === 1 ? 'día' : 'días'} entre dos usos de la misma señal.` },
  unico: { pergunta: 'Sin la señal más fuerte, ¿sigue en pie?', nao: 'Sí. Otra señal sostiene la misma conexión.', sim: 'No. Todo depende de una sola señal.' },
  plantado: { pergunta: '¿Alguien pudo plantar algún hecho?', nao: 'Contrainteligencia no señaló ninguno.', sim: 'Sí. Contrainteligencia señaló un hecho en el que se apoya esta conclusión. Hasta que se compruebe, no cuenta.' },
  forca: { pergunta: '¿La conexión es lo bastante fuerte?', nao: 'Sí.', sim: 'Todavía no. Las señales en común son débiles.' },
  pessoa: { pergunta: '¿La conclusión habla de una persona?', nao: 'No. Habla solo del ataque.', sim: 'Sí. Aquí no se concluye nada sobre personas.' }
};
export const ESTADO = { sustentada: 'Sigue en pie', aberta: 'Sin resolver', derrubada: 'Descartada' };
export const CERTEZA = { forte: 'Certeza fuerte', media: 'Certeza media', fraca: 'Certeza débil' };
export const CONCLUSAO = { sustentada: 'Criminalística intentó desmentirla y no pudo.', aberta: 'Todavía no se puede afirmar. Falta prueba.', derrubada: 'Criminalística la descartó. No usamos esta conexión.' };
export const CHANCE = ['Lo más probable', 'Probable', 'Posible'];
export const RAMO = { escola: 'escuelas', clinica: 'clínicas', padaria: 'panaderías', salao: 'salones de belleza', florista: 'florerías', oficina: 'talleres', mercado: 'tiendas de barrio', professora: 'docentes', jornalista: 'periodistas', artista: 'artistas', comunidade: 'comunidades', lideranca: 'líderes locales', enfermeira: 'personal de enfermería' };
export const QUEM = { pessoa: 'personas con exposición pública', grupo: 'comunidades y asociaciones', negocio: 'pequeños negocios', organizacao: 'escuelas, clínicas y otras organizaciones' };
export const LARGO = 'Todavía nos equivocamos demasiado al decir el tipo exacto de lugar. Por eso, el aviso va a un grupo más amplio.';
export const PAIS = { br: 'Brasil', pt: 'Portugal', mz: 'Mozambique', ao: 'Angola', es: 'España', mx: 'México', ar: 'Argentina', co: 'Colombia', fr: 'Francia', in: 'India', ng: 'Nigeria', id: 'Indonesia', jp: 'Japón', ke: 'Kenia', de: 'Alemania', ph: 'Filipinas', eg: 'Egipto', us: 'Estados Unidos', gb: 'Reino Unido', cl: 'Chile', cv: 'Cabo Verde', bd: 'Bangladés', sn: 'Senegal' };
export const lista = l => l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join(', ')} y ${l.at(-1)}`;
export const AVISO = {
  titulo: (setores, crime) => `Aviso para ${lista(setores)}: ${NOME_CRIME[crime] ?? crime}`,
  abre: (n, crime) => `Vimos el mismo ataque en ${n} ${n === 1 ? 'caso' : 'casos'}. Puede llegarte algo parecido. Mira en qué fijarte.`,
  ressalva: 'Es una estimación y puede fallar. Recibir este aviso no quiere decir que te hayan atacado. OpenPOL nunca pide contraseñas, códigos ni dinero.'
};
export const FATO_SUSPEITO = 'Este relato traía una orden escondida. Está guardado y aparte hasta que alguien lo revise.';
