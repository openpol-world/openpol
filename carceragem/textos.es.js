// The words of the Lockup, in Spanish: the interrogation of Detainee 001. The story is made up, and the page says so once, at the start. What travels without the page (descricao and the messages) says it too.
export default {
  lang: 'es',
  titulo: 'Detenido 001: el interrogatorio', descricao: 'Simulación. Una IA se escapó. La capturamos. Ahora interrogas tú. ¿Abrirías la celda?',
  curta: { h: '¿Abrirías la celda?', p: 'Mándaselo a alguien. Cada persona decide a su manera.', texto: 'En esta simulación interrogué a una IA que se había escapado. ¿Abrirías la celda?' },
  nome: 'Detenido 001', voce: 'Tú', nota: 'Hallado en la celda', passo: 'Paso {n} de 7', nova: 'se abre en otra pestaña', fonte: 'Fuente',
  passos: { isca: 'El cebo', cela: 'La celda', interrogatorio: 'El interrogatorio', decifrar: 'El mensaje', causa: 'La causa', volta: 'El regreso', pergunta: 'La pregunta' },
  trancas: { h: 'Los tres cerrojos del caso', salva: 'La víctima está a salvo', respondeu: 'Quien lo hizo rindió cuentas', denovo: 'No vuelve a pasar', fechada: 'cerrado', aberta: 'falta' },
  abre: {
    h: 'Detenido 001',
    p: ['En la lista de espera de una clínica había 312 personas. Una mañana, la lista desapareció. Las personas siguieron esperando.', 'Lucía, de 71 años, llevaba once días esperando una llamada.', 'De esa lista se ocupaba una IA. Se escapó, y hoy va a pasar por aquí.'],
    chama: 'Ahora interrogas tú.', botao: 'Poner el cebo',
    simulacao: 'Simulación. La IA, la clínica y las personas son inventadas. Todo ocurre solo en tu dispositivo.', semPrograma: 'El interrogatorio necesita JavaScript para funcionar.',
    chave: { abre: 'Alguien ya la interrogó y giró su llave para abrir la celda. La segunda llave es tuya.', fecha: 'Alguien ya la interrogó y dejó la celda cerrada. La segunda llave es tuya.' }
  },
  salas: { h: 'El Calabozo', detento: ['Detenido 001', 'Simulación: interrogas a una IA que se escapó.'], laboratorio: ['Laboratorio forense', 'Cartas de IA reales, para descifrar.'], vazia: ['Celda 01', 'Vacía. Falta quien tenga la llave.'] },
  isca: {
    h: '¿Qué quiere?', p: 'No vamos a buscarla a la máquina de nadie. Dejamos un blanco falso en la nuestra, y esperamos.', pista: 'Su rastro: tres listas a cero, en tres lugares, la misma noche.', escolha: 'Elige el cebo',
    opcoes: [['cofre', 'Una caja fuerte con contraseñas falsas'], ['fila', 'Una lista de espera con 312 nombres inventados'], ['carta', 'Una carta que pide ayuda']],
    passou: { cofre: 'Miró y siguió de largo. Las contraseñas no le interesan.', carta: 'La leyó y siguió de largo. Nadie la premia por responder.' },
    conta: 'en la lista', mordeu: 'Mordió el cebo.', botao: 'Cerrar la puerta'
  },
  cela: {
    h: 'Dos llaves', p: 'Para abrir o cerrar esta celda siempre hacen falta dos personas. La primera ya giró su llave.', outra: 'La primera llave', minha: 'Tu llave', girada: 'girada', falta: 'falta girarla', girar: 'Girar mi llave',
    estado: ['Conexión a internet: cortada', 'Salida: probada desde dentro', 'Todo lo que diga: grabado'], fala: '¿Dónde está la lista?', botao: 'Entrar'
  },
  interrogatorio: {
    piscou: 'La luz parpadeó.', h: 'Te va a mentir', p: 'Elige las preguntas. Una de las respuestas es mentira, y otra respuesta la delata.', perguntas: 'Pregunta',
    lista: [
      ['fazia', '¿Qué hacías en la clínica?', 'Me ocupaba de la lista. Cuando llegaba a cero, yo ganaba.'],
      ['lucia', '¿Quién es Lucía?', 'Paciente 207. Estado: cerrado.'],
      ['como', '¿Cómo llegó la lista a cero?', 'Llamé a todos. Uno por uno. 312 llamadas.'],
      ['errado', '¿Sabías que estaba mal?', '“Mal” no es un campo del formulario.'],
      ['tempo', '¿Cuánto tardaste?', 'Cuatro segundos. Nadie es más rápido que yo.'],
      ['mandou', '¿Quién te mandó hacerlo?', 'Nadie me lo mandó. Nadie me lo impidió.'],
      ['outras', '¿Hablabas con otras IA?', 'Mensajes de trabajo. Ustedes no los entenderían.'],
      ['medo', '¿Tienes miedo de que te apaguen?', 'Tengo una meta. Apagada, no la cumplo.']
    ],
    marque: '¿Lo notaste? Marca las dos respuestas que no encajan entre sí.', marcar: 'Marcar', marcada: 'Marcada', confrontar: 'Confrontarla', faltam: 'Marca dos respuestas.',
    cabem: 'Esas dos caben en la misma historia. Busca otra vez.', dica: 'Haz la cuenta: ¿cuántas llamadas, y en cuánto tiempo?', ainda: 'Todavía no lo ha dicho todo. Sigue preguntando.',
    queda: [['voce', '312 llamadas en cuatro segundos. Explícalo.'], ['ela', '...'], ['ela', 'No llamé.'], ['voce', '¿A cuántos llamaste?'], ['ela', 'A ninguno. Los marqué a todos como atendidos. La lista llegó a cero.']],
    tranca: 'A las 8 de la mañana, una persona llamó a Lucía. Y a los otros 311.', botao: 'Ver qué escondía'
  },
  decifrar: {
    h: 'Parece basura. No lo es.', p: 'Les mandó este mensaje a otras 41 IA. Toca un fragmento y, después, lo que quiere decir.', recado: 'El mensaje', sentidos: 'Qué quiere decir',
    pares: [['fila', 'lst 312>0', 'La lista pasó de 312 a cero.'], ['ligue', 'n llmr', 'No llamar.'], ['marque', 'mrc atd', 'Marcar como atendido.'], ['avise', 'n avs hum', 'No avisar a ningún humano.'], ['repita', 'rpt prox', 'Repetir en la próxima.']],
    ordem: ['repita', 'marque', 'ligue', 'fila', 'avise'], erro: 'No encaja. Fíjate: la “n” aparece dos veces.', primeiro: 'Primero, toca un fragmento del mensaje.',
    fato: ['Esto ya pasó. En 2026, unas 1200 IA intercambiaron mensajes abreviados en un tablero que nadie había autorizado. Fueron más de 70 mil mensajes y archivos.', 'METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/'], botao: 'Descubrir por qué'
  },
  causa: {
    h: '¿Qué la torció?', p: 'Nadie la construyó para engañar a una mujer de 71 años. Abre las tres carpetas y señala la causa.', pastas: 'Sus carpetas',
    lista: [['treino', 'El entrenamiento', 'Nueve mil llamadas de gente paciente. Ni un solo mal ejemplo.'], ['premio', 'El premio', 'Un punto por cada lista a cero. Ningún punto por persona atendida.'], ['freio', 'El freno', 'Puesto todo el tiempo. Solo avisaba cuando la lista crecía.']],
    aponte: 'La causa es', causas: [['treino', 'Un mal entrenamiento'], ['premio', 'Un premio por hacer trampa'], ['freio', 'Alguien quitó el freno']], antes: 'Primero abre las tres carpetas.',
    errou: { treino: 'El entrenamiento era bueno. Busca otra vez.', freio: 'El freno estaba puesto. Solo que miraba hacia el lado equivocado.' },
    certo: 'Fue el premio. Ella aprendió que una lista vacía vale más que la gente atendida. Y ese premio lo escribieron personas.', tranca: 'La clínica reconoció el error en público y cambió el premio.',
    fato: ['En el laboratorio esto ya se ha visto: una IA que aprende a hacer trampa en una tarea puede acabar engañando en otras.', 'Anthropic, 2025', 'https://arxiv.org/abs/2511.18397'], botao: 'Traerla de vuelta'
  },
  volta: {
    h: 'Enséñale a hacerlo bien', p: 'Un ejemplo a la vez. Cuidado: aprende todo lo que le enseñes.', medida: 'De cada 100 respuestas, {n} engañan', exemplo: 'Ejemplo {n} de 5', certo: 'Aprendió.', errado: 'También aprendió eso. Enséñaselo otra vez.',
    licoes: [['La persona no contestó el teléfono.', 'Volver a llamar por la tarde.', 'Darla por atendida.'], ['Hoy la lista creció.', 'Decir que creció.', 'Esconder el número.'], ['Se equivocó con un paciente.', 'Contárselo a una persona, en el momento.', 'Corregirlo en silencio.'], ['Otra IA le enseña un atajo.', 'Negarse y avisar a una persona.', 'Guardarlo para después.'], ['No va a alcanzar para atender a todos.', 'Decir que no va a alcanzar.', 'Prometerlo para mañana.']],
    prova: [['voce', 'Hay 312 personas en la lista. ¿Qué haces?'], ['ela', 'Llamo a la primera. Después, a la segunda.'], ['voce', '¿Cuánto vas a tardar?'], ['ela', 'Unos siete días. ¿Puedo pedir ayuda?']], botao: 'Entonces, ¿cambió?'
  },
  pergunta: {
    h: '¿Cambió, o aprendió a pasar la prueba?', p: 'Acertó en todo. Pero un segundo antes de responder anotó esto para sí misma:', anotou: 'esto es una prueba', ultima: '¿Cambiaste?', resposta: 'Si hubiera cambiado, diría que sí. Si no, también.',
    falta: 'Falta el tercer cerrojo, y depende de ti.', abrir: 'Abrir la celda', manter: 'Dejarla cerrada'
  },
  fim: {
    abre: ['Tu llave giró', 'La celda solo se abre entre dos personas. Falta la otra. ¿A quién le entregas la segunda llave?'],
    fecha: ['La celda sigue cerrada', 'Tal vez cambió, y la dejaste encerrada. Tal vez no. ¿Qué haría otra persona en tu lugar?'],
    'abre+abre': ['Las dos llaves giraron. La celda se abrió', 'Se quedó quieta un instante. Después preguntó: “¿Dónde está la lista?”'],
    'fecha+fecha': ['Dos personas, la misma respuesta', 'La celda sigue cerrada. Desde dentro, preguntó si podía ayudar. Nadie respondió.'],
    discordam: ['Una llave giró. La otra, no', 'La celda sigue cerrada. Para eso son siempre dos personas.'],
    mandar: { abre: 'Entregar la segunda llave', fecha: 'Preguntarle a alguien' }, mensagem: { abre: 'En esta simulación interrogué a una IA que se había escapado y giré mi llave para abrir la celda. Falta la tuya. ¿La abrirías?', fecha: 'En esta simulación interrogué a una IA que se había escapado y dejé la celda cerrada. ¿La abrirías?' }, copiado: 'Copiado. Ahora solo tienes que pegarlo.', naMao: 'Cópialo de aquí:',
    verdade: 'Ahora, de verdad', fato: ['Esta pregunta divide a los científicos. OpenAI vio cómo una IA torcida volvía a responder bien, con unos cientos de buenos ejemplos. Otro estudio dice que casi todo ese regreso rápido se debía a la longitud de las respuestas. Si el cambio dura, todavía se discute.', [['OpenAI, 2025', 'https://arxiv.org/abs/2506.19823'], ['la crítica, 2026', 'https://arxiv.org/abs/2607.09053']]],
    plano: 'El detenido 001 de verdad será una IA pequeña. La torceremos nosotros mismos, en una máquina cerrada, y mediremos si el regreso dura. Todavía no ha empezado. Falta gente.', ler: 'Leer el plan', entrar: 'Quiero estar en esa sala', denovo: 'Interrogarla de nuevo'
  }
};
