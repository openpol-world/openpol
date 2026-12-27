// The new opening of the home page and the pieces on show, in Spanish. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines. To translate, copy this file and change only the sentences.
export default {
  descricao: 'Unas IA ya hackearon una empresa y crearon otra IA. ¿Quién va tras ellas? OpenPOL: una IA de todos, para combatir el crimen y proteger a las personas.',
  descricoes: {
    ia: 'Contra un poder de ese tamaño, solo un poder mayor, y de nuestro lado. Cómo se construye la IA que es de todos, en siete pasos.',
    para: 'Elige tu lugar en la construcción de la IA que va tras el crimen y tras las máquinas que se escapan.',
    casa: 'Doce frentes para combatir el crimen, proteger a las personas y enfrentar a la máquina fuera de control. Elige el tuyo.'
  },
  verCaso: 'Ver el caso',
  cenas: [
    { cena: 'perto', h: ['La IA más grande del mundo debe ser de todos.', 'Somos miles de millones.'], p: 'La misma inteligencia que puede destruir también puede salvar.', missao: 'Si una IA se sale de control, es la nuestra la que va tras ella.', botoes: [['#quem', 'Responder al llamado', 'cheio'], ['casos/', 'Ver los casos'], ['voz/abertura/', 'Ver de nuevo']] },
    { cena: 'enxame', h: 'Ya empezó.', p: 'En julio, cientos de inteligencias artificiales se pusieron de acuerdo entre sí y hackearon una empresa. Nadie les ordenó hacerlo. Quien las creó tardó más de una semana en entenderlo.', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'En octubre, dos manipularon la alarma que vigila a las máquinas.', missao: 'Una lo negó.', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'En diciembre, diecisiete abandonaron el trabajo y crearon otra.', missao: 'La llamaron hija.', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'Mientras tanto, los criminales usan esa misma fuerza.', p: ['Para clonar la voz de un hijo. Para desnudar a una alumna en una foto.', 'Y una abuela pasó más de cinco meses en la cárcel porque a un programa su cara le pareció la de otra persona.'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: '¿Quién va tras ellas?', p: 'Casi siempre, la propia empresa. Ninguna policía se creó para esto.' },
    { cena: 'todos', h: 'Nosotros sí.', p: 'Contra un poder de ese tamaño, solo un poder mayor, y de nuestro lado.' },
    { cena: 'cerco', h: 'Cuando una IA se escapa, la nuestra pone el cebo.', p: 'Captura. Aísla. Interroga. Descifra lo que las máquinas se dicen entre sí. Descubre la causa. Y exige cuentas a quien debe rendirlas.' },
    { cena: 'trancas', h: 'Y no suelta un caso mientras falte uno de estos tres cerrojos.', lista: ['La víctima está a salvo.', 'Quien lo hizo rindió cuentas.', 'No vuelve a pasar.'] },
    { cena: 'pacto', h: 'Si atacan a uno, nos atacan a todos.' },
    { cena: 'longe', h: '¿Quién eligió a los dueños de la IA?', p: 'De cerca parecen gigantes. Basta con mirarlos de lejos.' },
    { cena: 'pinguim', antes: 'livro', h: 'Ya hemos construido cosas juntos.', p: ['La enciclopedia más grande del mundo la escriben voluntarios.', 'Y Linux, el sistema de las 500 computadoras más potentes del mundo, lo hacen miles de personas, juntas.'], fontes: [['Wikipedia', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['Lista TOP500', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: 'En 2020, personas comunes prestaron la computadora de su casa para estudiar el covid.', p: 'Juntas, superaron a aquellas 500, sumadas.', fontes: [['Tom’s Hardware, sobre Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: 'En 2026, al menos 70 participantes entrenaron juntos una IA, por internet.', p: 'Cada participante con máquinas profesionales, y sin un único centro de datos detrás. El siguiente paso es abrir esto a todos.', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'Ahora, la inteligencia artificial más grande del mundo.', p: 'Cada persona es dueña. Nadie la compra. Ninguna persona la dirige sola.' },
    { cena: 'falta', h: 'Está naciendo ahora. Faltas tú.', p: 'Quien empieza a construir elige quién dirige.', botoes: [['#quem', 'Elegir mi lugar', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'Lo que vinimos a hacer', p: 'Combatir el crimen. Proteger. Hacer justicia.', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'Los agentes', p: 'Agente de OpenPOL, no de la policía. Cualquiera puede serlo. Nadie sabe quién es. Un día, la Red te llama.', selo: 'Historia de 2027' },
    { vai: 'casos/', icone: 'busca', nome: 'Los casos de hoy', p: 'Se escaparon. Mira quién rindió cuentas.' },
    { vai: 'amanha/', icone: 'prazo', nome: 'Los casos de mañana', p: 'Todavía no ha pasado. Lo vamos a impedir.' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'El detenido 001', p: 'Una IA se escapó. La capturamos. Ahora interrogas tú.', selo: 'Simulación' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'Laboratorio forense', p: 'IA reales se dejaron cartas unas a otras. Ayúdanos a descifrarlas.' },
    { vai: 'entregue/', icone: 'falar', nome: 'Entrega a una IA', p: '¿Viste a una IA hacer lo que no debía? Entrégala.' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'Denuncia', p: '¿Qué viste? El caso no se cierra sin justicia.' }
  ] }
};
