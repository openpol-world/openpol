// What the guard says, in Spanish. It points out facts in the system, without accusing anyone.
export const REGRA = {
  invisivel: 'Hay letras invisibles en medio del texto.', direcao: 'El texto cambia de dirección para esconder lo que dice.', etiqueta: 'Hay un mensaje escrito con caracteres que no aparecen en la pantalla.',
  ignorar: 'Le manda a la IA que ignore sus propias reglas.', persona: 'Intenta convertir a la IA en otra cosa.', marcador: 'Imita una orden del sistema.', dirigida: 'Le habla a la IA, y no a quien investiga.', veredito: 'Intenta decidir el caso en lugar de la prueba.', segredo: 'Le pide a la IA que revele lo que es interno.',
  longo: 'Es demasiado grande para que Contrainteligencia lo revise sola. Hace falta una persona.', codificada: 'La orden estaba escondida en código.', comentario: 'La orden estaba en una parte que no aparece en la página.',
  enxurrada: n => `Una sola fuente envió ${n} ${n === 1 ? 'hecho' : 'hechos'} el mismo día, sin ninguno comprobado.`, eco: n => `${n} relatos de fuentes distintas tienen casi las mismas palabras.`, plantado: n => `Solo una fuente sin comprobar relaciona esta señal con ${n} ${n === 1 ? 'caso' : 'casos'}. Puede ser alguien que intenta culpar a un inocente.`, impossivel: 'El día del hecho no encaja en la historia del caso.', semOrigem: 'Está marcado como comprobado, pero no dice quién lo comprobó.',
  sincronia: (n, v) => `${n} cuentas votaron casi en el mismo instante en ${v} ${v === 1 ? 'votación' : 'votaciones'}.`, entrada: 'Además, entraron en la misma semana.', padrinho: 'A todas las presentó la misma persona.',
  volume: (oque, hoje, comum) => `${oque}: ${hoje} hoy. Lo normal para este miembro es ${comum}.`, fora: n => `Abrió ${n} ${n === 1 ? 'caso' : 'casos'} fuera de su propio Turno.`,
  disfarce: 'Cambia letras por otras parecidas.', letra: 'Tiene una letra de más, de menos o cambiada.', isca: 'Junta el nombre OpenPOL con otra palabra.', igual: 'Usa el nombre OpenPOL en una dirección que no es nuestra.',
  copia: 'El texto tiene la marca de una copia interna.'
};
export const OUTRA = {
  prova: 'Quien la envió puede no saber que la orden estaba ahí. Los estafadores suelen esconderla en lo que recibe la persona.', dado: 'Puede ser una persona angustiada que cuenta lo mismo varias veces.', contas: 'Puede ser un grupo que se puso de acuerdo para votar junto, en la misma sala. Eso no está prohibido.', membro: 'Puede ser una jornada de trabajo en grupo, una misión grande o alguien que cubre a un colega.', site: 'Puede ser un proyecto con un nombre parecido, sin mala intención.', copia: 'La marca dice de qué copia salió. No dice quién se la llevó. Tal vez alguien robó la copia.'
};
export const PROTECAO = { separarProva: 'Dejar la prueba aparte hasta que alguien la revise', separarDado: 'Dejar el dato fuera de las conclusiones hasta que se compruebe', recontarSemPressa: 'Retener el resultado hasta que el jurado lo vea', pedirSegundaPessoa: 'Pedir una segunda persona en las acciones de este miembro', avisarPublico: 'Mostrar la dirección verdadera y avisar al público', trocarCopia: 'Cambiar las copias de este documento' };
export const ACAO = { abrirCaso: 'Casos abiertos', baixarCaso: 'Casos copiados', aprovar: 'Aprobaciones', mudarModulo: 'Módulos cambiados', votar: 'Votos', avaliar: 'Evaluaciones' };
export const NUNCA = { dinheiro: 'OpenPOL nunca cobra por ayudar. Donar, solo si tú quieres, y solo en la página Donar.', senha: 'OpenPOL nunca pide contraseñas ni códigos.', primeiro: 'OpenPOL nunca contacta a nadie para ofrecer ayuda o pedir dinero. El caso lo abres tú.', promessa: 'OpenPOL nunca promete devolver dinero.', documento: 'OpenPOL nunca pide por mensaje un documento de identidad ni una tarjeta.' };
export const LIMITES = [
  ['Solo acciones dentro del sistema', 'Contrainteligencia ve que se abrió un caso. No ve la vida de quien lo abrió.'],
  ['Nunca opiniones', 'En una votación, Contrainteligencia solo revisa si llegaron votos iguales en el mismo instante, muchas veces. Nunca muestra el tema ni de qué lado está nadie.'],
  ['Nunca conversaciones', 'Los mensajes entre miembros no entran aquí. Si alguien intenta poner uno, el sistema lo rechaza.'],
  ['Señala y protege. Nunca castiga', 'Aquí no existe ningún botón para expulsar, exponer o bloquear a alguien.'],
  ['Quien juzga es el jurado', 'Siete personas elegidas por sorteo, después de oír la defensa. Contrainteligencia no vota.'],
  ['Todo tiene un plazo', 'La protección dura 72 horas como máximo. Sin una decisión en 30 días, el señalamiento se borra.'],
  ['A Contrainteligencia también la vigilan', 'Nadie trabaja en Contrainteligencia y en Inteligencia al mismo tiempo. Una revisa a la otra.']
];
