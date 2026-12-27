// The teams of the house and their real tasks, in Spanish. Same ids, sizes and audiences as frentes.pt.js.
export const TAMANHOS = { minutos: 'Unos minutos', hora: 'Una hora', dia: 'Un día', semana: 'Una semana o más' };
export const FRENTES = [
  { id: 'forja', icone: 'forja', nome: 'Forja', pasta: 'forja', faz: 'Entrena, examina y ataca a nuestra propia IA.', roda: 'El camino de una versión de la IA, en siete pasos, y un examen que se corrige solo.', falta: 'Conectar el primer modelo abierto y medir cuánto acierta.', tarefas: [
    ['fo1', 'Enseñar a nuestra IA, con diez conversaciones inventadas', 'hora', ['todos', 'ia', 'cuidado', 'maquina'], 'Cada una trae lo que preguntaría una persona con miedo y la respuesta que te habría gustado recibir. Las leyeron dos personas, y nada habla de alguien real.'],
    ['fo2', 'Crear diez preguntas nuevas para el examen', 'dia', ['ia', 'direito', 'cuidado'], 'Las preguntas vienen de alguien que no escribió las reglas, y la nota se mide de nuevo.'],
    ['fo3', 'Conectar un modelo abierto y medir su nota', 'semana', ['ia', 'maquina', 'dev'], 'El examen funciona con el modelo, y cualquier persona puede repetirlo.']] },
  { id: 'nucleo', icone: 'caso', nome: 'Núcleo', pasta: 'conselho/#diario', faz: 'Es el motor: los casos, las tres llaves y la Bitácora.', roda: 'Las llaves, la Bitácora con sello, el sorteo que cualquiera puede comprobar y el freno, con pruebas.', falta: 'Identidad de verdad, y que funcione entre muchos dispositivos, sin servidor central.', tarefas: [
    ['nu1', 'Lograr que el Portero deje pasar lo que no debe', 'hora', ['dev', 'seguranca'], 'Una prueba muestra la falla, aunque no traiga el arreglo.'],
    ['nu4', 'Ejecutar las pruebas en tu máquina y enviar el resultado', 'hora', ['maquina', 'dev'], 'El resultado, con el sistema y la versión.'],
    ['nu2', 'Que el propio Portero revise las firmas', 'semana', ['dev', 'seguranca'], 'Se rechaza un pedido con la firma cambiada.'],
    ['nu3', 'La misma Bitácora en muchos dispositivos', 'semana', ['dev', 'maquina'], 'Tres dispositivos cuentan la misma historia, y si uno miente, se nota.']] },
  { id: 'delegacia', icone: 'delegacia', nome: 'Comisaría', pasta: 'porta', faz: 'Recibe a quien sufrió un ataque o vio un delito, lo protege y abre el expediente.', roda: 'El camino desde el relato hasta el documento, el Registro OpenPOL, solo en el dispositivo de la persona. Y “Denuncia”, como demostración.', falta: 'Gente preparada para atender, los contactos oficiales de los países que faltan y una forma de recibir denuncias sin guardar quién habló.', tarefas: [
    ['de1', 'Los contactos oficiales de tu país', 'minutos', ['idiomas', 'direito', 'todos'], 'Cada contacto tiene la fuente leída y la fecha.'],
    ['de4', 'Revisar cinco frases para quien llega con miedo', 'hora', ['cuidado'], 'Cada frase cambiada viene con el motivo.'],
    ['de2', 'Revisar las frases para quien llega en crisis', 'dia', ['cuidado'], 'Cada frase cambiada viene con el motivo.'],
    ['de3', 'Usar la Comisaría solo con lector de pantalla', 'dia', ['design', 'dev'], 'Una lista de lo que se trabó, paso a paso.'],
    ['de5', 'Encontrar lo que todavía permite reconocer a la persona en los relatos de ejemplo', 'hora', ['seguranca', 'todos'], 'Una lista de lo que permite reconocerla, con el motivo de cada punto.'],
    ['de6', 'Impedir que una denuncia se use como arma contra una persona inocente', 'dia', ['direito', 'cuidado'], 'Tres denuncias falsas inventadas, y la regla que frena cada una.'],
    ['de7', 'Decir quién puede leer una denuncia, y quién revisa', 'dia', ['direito', 'cuidado'], 'Una página con quién lee, quién revisa y lo que nadie lee a solas.'],
    ['de8', 'Recibir una denuncia sin guardar quién habló', 'semana', ['seguranca', 'dev'], 'Otra persona intenta descubrir quién escribió, con todo lo que quedó guardado, y no lo logra.']] },
  { id: 'ponte', icone: 'ponte', nome: 'Sala de crisis', pasta: 'ponte', faz: 'Mantiene en marcha cualquier negocio atacado, en nuestra infraestructura, mientras combatimos el ataque.', roda: 'Los primeros pasos según el tipo de negocio y la página de emergencia.', falta: 'Un lugar limpio para alojar a quien se quedó sin sistema.', tarefas: [
    ['po1', 'Los primeros pasos para tu tipo de negocio', 'hora', ['todos', 'atacado', 'voz'], 'Alguien del mismo rubro lo leyó y lo usaría.'],
    ['po2', 'La página de emergencia en otro idioma', 'hora', ['idiomas'], 'La revisó otra persona que habla el idioma.'],
    ['po4', 'Revisar los primeros pasos para una clínica que se quedó sin sistema', 'hora', ['cuidado'], 'Cada corrección viene con el motivo, y alguien que trabaja en salud la leyó.'],
    ['po3', 'Un lugar limpio para alojar a quien se quedó sin sistema', 'semana', ['maquina', 'dev'], 'Un plan con el costo, el límite y quién responde.']] },
  { id: 'central', icone: 'vigia', nome: 'Central', pasta: 'central', faz: 'Donde la gente hace guardia y entra en los casos.', roda: 'El Turno, el jurado elegido por sorteo y el informe, con casos inventados.', falta: 'Que funcione con dos personas de verdad al mismo tiempo.', tarefas: [
    ['ce1', 'Inventar un caso para que la Central entrene', 'hora', ['todos', 'voz', 'atacado'], 'Tiene comienzo, pruebas y solución, y nada apunta a alguien real.'],
    ['ce2', 'Una semilla pública para el sorteo del jurado', 'dia', ['dev'], 'Cualquier persona repite el sorteo y llega al mismo resultado.'],
    ['ce3', 'El Turno con dos personas de verdad', 'semana', ['dev'], 'Dos dispositivos ven a las mismas personas en el mismo caso.'],
    ['ce4', 'Colaborar con la aplicación del agente', 'semana', ['dev', 'seguranca', 'design'], 'Con una misión inventada, otra persona toma el celular y no descubre que es de un agente (agente de OpenPOL, no de la policía).']] },
  { id: 'teia', icone: 'teia', nome: 'Inteligencia', pasta: 'escuta', faz: 'Cría espías para entender lo que las IA se dicen entre ellas.', roda: 'La central, con la escuela de espías y la lengua de las máquinas.', falta: 'Criar a la primera de verdad.', porta: 'Entrar en la central', sala: 'Abrir el mapa de los casos', tarefas: [
    ['te1', 'Una señal nueva de una estafa que conoces', 'hora', ['todos', 'atacado', 'seguranca'], 'La señal aparece en un caso inventado y no aparece en un texto honesto.'],
    ['te2', 'Diez mil casos en el mapa, sin que se trabe', 'dia', ['dev', 'design'], 'El mapa sigue siendo liviano en un celular común.'],
    ['te3', 'Relacionar dos casos sin mostrar los datos', 'semana', ['ia', 'seguranca', 'dev'], 'Dos partes descubren la conexión sin revelarse el dato una a la otra.'],
    ['te4', 'Reunir conversaciones públicas entre IA para que la espía estudie', 'dia', ['todos', 'ia'], 'Cada conversación tiene su enlace y ninguna muestra datos de nadie.']] },
  { id: 'guarda', icone: 'guarda', nome: 'Contra\u00adinteligencia', pasta: 'escuta/#contra', faz: 'Engaña a la IA que intente invadirnos y sigue el rastro hasta quien la envió.', roda: 'La casa de espejos y la prueba para encontrar a la traidora.', falta: 'Armar la primera trampa de verdad.', porta: 'Entrar en la central', sala: 'Abrir el puesto de guardia', tarefas: [
    ['gu1', 'Engañar a nuestra IA, con un ataque de prueba que pase', 'hora', ['seguranca', 'todos'], 'El texto entra en la lista de pruebas, con tu nombre.'],
    ['gu2', 'Cerrar uno de los trucos que todavía pasan', 'dia', ['seguranca', 'dev'], 'El truco queda bloqueado, y ningún texto honesto empieza a bloquearse.'],
    ['gu3', 'Medir cuántos textos honestos bloquea', 'dia', ['ia', 'seguranca'], 'Un número, y la lista de textos para que cualquiera lo repita.'],
    ['gu4', 'Diseñar la celda segura del Calabozo', 'semana', ['seguranca', 'dev'], 'Solo el diseño, sin ningún archivo sospechoso. Respeta tres límites: una máquina propia y sin internet, que solo se abre entre dos personas; nunca entrar en la máquina de nadie; nunca guardar imágenes de abuso contra menores de edad.'],
    ['gu5', 'Inventar un secreto falso que solo se llevaría un invasor', 'hora', ['todos', 'seguranca'], 'Parece verdadero, no señala a nadie real y se reconoce si aparece fuera.']] },
  { id: 'academia', icone: 'academia', nome: 'Academia', pasta: 'academia', faz: 'Forma a quienes van a dirigir la IA. Nadie compra su lugar.', roda: 'Los seis pasos, desde elegir el oficio hasta el Juramento.', falta: 'Maestros de verdad y casos nuevos para la Prueba.', tarefas: [
    ['ac1', 'Hacer la Prueba y contar dónde te trabaste', 'hora', ['todos', 'cuidado'], 'Un relato honesto de lo que no quedó claro.'],
    ['ac3', 'Una clase de una hora sobre estafas', 'hora', ['cuidado', 'voz'], 'Otra persona puede dar la misma clase solo con tu guion.'],
    ['ac2', 'Un caso nuevo para la Prueba', 'dia', ['direito', 'seguranca', 'voz'], 'Tiene una mentira que se descubre leyendo, sin adivinar.']] },
  { id: 'conselho', icone: 'conselho', nome: 'Consejo', pasta: 'conselho', faz: 'Donde se decide. Ninguna persona manda sola.', roda: 'El voto, las cuentas, el freno, Asuntos Internos y las reglas que nadie cambia.', falta: 'Las diez personas que la comunidad va a elegir por voto y por sorteo. Los asientos están vacíos.', tarefas: [
    ['co1', 'Encontrar cómo hacer trampa en el plan de las llaves', 'hora', ['direito', 'seguranca', 'doar'], 'Una falla descrita, con la forma de cerrarla.'],
    ['co5', 'Decir qué datos faltan en las cuentas de la casa, abiertas a todos', 'hora', ['doar', 'direito'], 'Una lista de lo que pediría un contador, con el motivo de cada punto.'],
    ['co6', 'Leer las reglas de la casa y marcar lo que no se sostiene', 'hora', ['direito'], 'Cada punto débil viene con el motivo, en palabras sencillas.'],
    ['co2', 'La forma legal en tu país', 'dia', ['direito'], 'El camino para existir, con costo, plazo y riesgo.'],
    ['co3', 'Una urna para gente que está lejos', 'semana', ['dev', 'seguranca'], 'Antes de que se elija al Consejo, cada quien comprueba su propio voto, y nadie ve el de los demás.'],
    ['co4', 'La guía de las tres llaves de la caja fuerte', 'dia', ['doar', 'direito', 'seguranca'], 'Alguien que nunca tuvo una billetera de bitcoin crea su llave, la guarda y la recupera, sin perder nada y sin contárselo a nadie.']] },
  { id: 'voz', icone: 'voz', nome: 'Voz', faz: 'Lleva el llamado al mundo, en todos los idiomas.', roda: 'Un video, imágenes y textos en tu idioma, listos para que los publiques, y más en otros idiomas.', falta: 'Traductores, videos cortos y alguien en cada país.', tarefas: [
    ['vo1', 'Traducir la primera página', 'hora', ['idiomas'], 'La revisó otra persona que habla el idioma.'],
    ['vo2', 'Contárselo a alguien y anotar lo que no quedó claro', 'hora', ['voz', 'todos', 'doar'], 'La frase que confundió y una sugerencia mejor.'],
    ['vo3', 'Un video de quince segundos', 'dia', ['voz', 'design'], 'Quien nunca oyó hablar de esto lo entiende sin sonido.'],
    ['vo4', 'Filma una historia nuestra', 'semana', ['voz', 'design', 'todos'], 'La película está publicada con tu nombre y el crédito del guion, y ya la mostraste en la página de videos.']] },
  { id: 'design', icone: 'juri', nome: 'Diseño', pasta: 'design/guia.html', faz: 'Cuida que todo sea claro, bonito y tranquilo.', roda: 'Una guía con todas las piezas en uso.', falta: 'Probarlo en dispositivos de verdad y con personas que no ven.', tarefas: [
    ['ds1', 'Abrir la casa en tu celular y contar qué se rompió', 'hora', ['design', 'todos'], 'Una foto de la pantalla y el modelo del celular.'],
    ['ds4', 'Elegir una pantalla confusa y dibujar otra mejor', 'hora', ['design'], 'El antes y el después, lado a lado, con el motivo de cada cambio.'],
    ['ds2', 'Un tipo de letra libre para chino, japonés y coreano', 'dia', ['design', 'idiomas'], 'El tipo de letra es libre, liviano y combina con la casa.'],
    ['ds3', 'Una pantalla que calme', 'dia', ['design', 'cuidado'], 'Cinco personas encuentran el siguiente paso sin ayuda.']] },
  { id: 'imprensa', icone: 'documento', nome: 'Prensa', faz: 'Cuenta la historia de la casa y responde a quien quiera contarla.', roda: 'La página de prensa, con datos, un comunicado, una entrevista e imágenes.', falta: 'Periodistas y responsables de prensa que conozcan las redacciones de su país.', tarefas: [
    ['im1', 'Leer el comunicado con ojos de periodista', 'hora', ['jornalista', 'voz'], 'Cada cambio viene con el motivo, y el título engancha.'],
    ['im2', 'Adaptar el comunicado para tu país', 'dia', ['jornalista', 'idiomas'], 'Tiene un dato del país, con su fuente, y lo leyó otra persona del oficio.'],
    ['im3', 'Hacer una lista de las redacciones de tu país que cubren el tema', 'hora', ['jornalista', 'voz'], 'Solo contactos de redacción publicados en el sitio del medio, con la dirección de la página.'],
    ['im4', 'Revisar un dato que publicamos', 'hora', ['jornalista', 'direito'], 'Se leyó la fuente y, si había un error, se avisó.'],
    ['im5', 'Hacer una semana de guardia para la prensa', 'semana', ['jornalista'], 'Hay borradores de respuesta listos para las preguntas que llegaron.']] }
];
