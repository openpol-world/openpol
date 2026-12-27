// The agents, in Spanish. The story is the approved one: no word changes without going back to whoever approved it. There is one notice only, at the top.
export default {
  titulo: 'Los agentes', descricao: 'Cuatro teléfonos vibran en el aeropuerto. “Agente, estás cerca. ¿Aceptas la misión?”',
  aviso: 'Historia ilustrativa. En construcción.', h: 'Los agentes de OpenPOL, no de la policía', ano: '2027', nome: 'La puerta 7',
  avancar: 'Continuar', pular: 'Saltar',
  cenas: [
    { cena: 'escola', hora: '14:12', p: '14:12. Un niño de seis años desaparece en la puerta de la escuela. La madre llama a la policía. Le dicen que espere 24 horas. No hace falta esperar, y ella no espera: llama a OpenPOL.' },
    { cena: 'camera', hora: '14:16', p: '14:16. El comerciante de la esquina comparte su cámara. Nuestra IA encuentra el rastro: un hombre con gorra, un auto gris, una mochila amarilla.' },
    { cena: 'telefones', hora: '14:19', p: '14:19. En el aeropuerto más cercano, cuatro teléfonos vibran. La mujer de la limpieza. El taxista. La chica del café. Un piloto. “Agente, estás cerca. ¿Aceptas la misión?”' },
    { cena: 'equipamento', hora: '14:20', p: '14:20. Cuatro síes. Llega el equipamiento: la imagen de la mochila, el mapa de las puertas, un compañero y la línea directa con la policía.' },
    { cena: 'portao', hora: '14:41', p: '14:41. Puerta 7. La mujer de la limpieza ve la mochila amarilla. El piloto confirma. La policía detiene al hombre en el embarque.' },
    { cena: 'colo', hora: '15:30', p: '15:30. El niño duerme en brazos de su madre. Ella pregunta quién lo encontró. Nadie lo sabe.' },
    { cena: 'pano', p: 'En la puerta 7, una mujer escurre el trapo y vuelve a limpiar el suelo.' },
    { cena: 'nove', p: 'Hace nueve meses que es agente.' }
  ],
  chamado: { frase: 'Agente, estás cerca. ¿Aceptas la misión?', aceito: 'Acepto', agora: 'Ahora no', aceita: 'Misión aceptada. Se está abriendo tu equipamiento.' },
  missoes: { h: 'El equipamiento es tuyo. ¿Cuál es tu misión?', p: 'Son siete, de verdad, y no se ha enviado nada. Hoy las misiones se hacen a la vista de todos, en GitHub. Entra con un nombre en clave.' },
  app: { h: 'La aplicación secreta', p: ['Por fuera, parece un bloc de notas. Solo tú sabes abrirla.', 'Tu nombre en clave vive solo en el aparato. Sin nombre, sin lista.'], notas: ['Notas', 'Pan, leche y café', 'Llamar a Lucía', 'Médico el jueves'], dica: 'Una de estas notas abre la aplicación. ¿Cuál?', dentro: ['Estás cerca. ¿Aceptas?', 'El equipamiento de la misión', 'Tu compañero', 'La línea directa con la policía'], some: 'Hacer desaparecer todo', falta: 'La aplicación se está construyendo. Si sabes programar, puedes entrar en esta misión.', golpe: 'Mientras nuestra aplicación no salga, toda aplicación con nuestro nombre es una estafa.', botao: 'Colaborar con la aplicación del agente' },
  como: { h: 'Cómo recibe el llamado un agente', p: ['El llamado va a una región entera. Quien sabe que estás cerca es tu teléfono, y no se lo cuenta a nadie.', 'La máquina señala, y no reconoce rostros. Dos agentes confirman. Quien detiene es la policía.', 'Juntos somos la Red, los agentes del mundo entero. De incógnito, sí, donde transcurre la vida: la mujer de la limpieza del aeropuerto, el camarero de la fiesta, el pasante del juzgado.'] },
  nunca: { h: 'Lo que un agente nunca hace', lista: ['No aborda a nadie.', 'No sigue a nadie.', 'No detiene a nadie.'], p: 'Ve, confirma y avisa.' },
  sabe: 'Ni siquiera nuestra IA sabe quién eres. Solo sabe que puede contar contigo.',
  crianca: { h: '¿Desapareció un niño o una niña?', p: 'Llama a la policía de inmediato. No esperes 24 horas.', botao: 'Ver los números de teléfono' },
  curta: { h: 'Llama a otro agente', p: 'Alguien que conoces está cerca de donde va a hacer falta.', texto: 'Cuatro teléfonos vibran en el aeropuerto. “Agente, estás cerca. ¿Aceptas la misión?”' }
};
