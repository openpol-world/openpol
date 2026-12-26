// What this house costs, where the AI starts, what each person risks, who is here and the help button, in Spanish.
export default {
  lang: 'es',
  sos: 'SOS, pedir ayuda. Demostración',
  pedimos: { h: 'Una plataforma así cuesta trabajo humano y recursos materiales. Las dos cosas pesan.', p: 'Por eso pedimos las dos juntas, desde el primer día.', botao: 'Ver cuánto cuesta' },
  maquina: 'Se podrán prestar máquinas o crédito de cómputo cuando haya un primer entrenamiento de la IA. Hasta entonces, cuenta en GitHub lo que tienes, a la vista de todos: ayuda a planear, y todavía no suma horas.',
  primeiro: { p: 'Primer paso: conectar un modelo abierto y publicar la nota que saque en nuestro examen.', botao: 'Ver la misión' },
  base: { h: 'De dónde parte', p: ['Empezamos con un modelo abierto de 2,8 billones de parámetros, hecho por una empresa, Moonshot AI.', 'Al mismo tiempo, vamos a entrenar el nuestro desde cero, empezando por uno pequeño.', 'Cada paso lo vota la Red, los agentes de OpenPOL, no de la policía.'], fonte: ['Ficha oficial del modelo', 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro'] },
  quem: { h: 'Quién está aquí', p: 'Personas de verdad, con el apodo que cada una eligió.', recado: q => `Mensaje de ${q}` },
  pais: { p: 'Un solo contacto ya ayuda. Es una misión de minutos: encontrar el número en la página oficial y guardar la fuente y la fecha.', relogio: 'El país sale del reloj y del idioma de tu dispositivo. Tu elección se queda en él.', botao: 'Ver la misión' },
  fila: { h: 'A quién se atiende primero', p: ['La fila va según la gravedad: primero, las vidas en peligro y los niños; después, los ataques que están pasando ahora; después, lo demás. Si hay empate, quien llegó primero.', 'Nadie se adelanta en la fila por donar.', 'Una empresa que necesite garantías puede hacer funcionar su propia copia, con sus propias máquinas.', 'Una empresa que dona aumenta la capacidad para todos.'] },
  semSaida: 'Todavía no ha salido nada de la caja fuerte.',
  outraMoeda: { botao: 'Donar con otra moneda', aviso: 'Este recuadro es de NOWPayments. Al abrirlo, esa empresa sabe que estuviste aquí. La donación pasa primero por la cuenta de OpenPOL en NOWPayments. Lo que puedes comprobar en el registro público es su llegada a la caja fuerte.', minimo: 'El mínimo es de unos 13 dólares, y cambia. Cobran una comisión del 1%, según su página de precios.', onde: 'Esa empresa no atiende a quienes están en Estados Unidos, la Unión Europea, el Reino Unido, los Emiratos Árabes Unidos ni Rusia.',
    ingles: 'El recuadro es de ellos y está en inglés.', endereco: 'La dirección que aparece aquí es de NOWPayments, solo para esta donación. El dinero pasa primero por la cuenta de OpenPOL en esa empresa, y después sigue hacia nuestra caja fuerte.', titulo: 'Recuadro de donación de NOWPayments' },
  custo: {
    h: 'Cuánto cuesta nuestra IA', p: 'Cinco escalones, de lo que ya se puede hacer a lo más difícil.', selo: 'Estimación nuestra', colunas: ['Escalón', 'Máquinas', 'Dinero'],
    degraus: [
      ['Usar un modelo ya hecho', 'Un modelo abierto trabaja con nuestras reglas, alquilado a quien ya lo mantiene encendido.', 'Ninguna nuestra', v => `US$ ${v} por caso`],
      ['Especializar uno pequeño', 'Un modelo abierto pequeño estudia las estafas y cómo acompañar a la gente.', '8 tarjetas de video por 10 horas', v => `US$ ${v} por ronda`],
      ['Ajustar el grande', 'El modelo de 2,8 billones de parámetros aprende nuestro trabajo.', '16 tarjetas de video, como mínimo', v => `US$ ${v} por día de entrenamiento`],
      ['Mantener encendido el grande', 'Día y noche, en máquinas alquiladas solo para nosotros.', '16 tarjetas de video, como mínimo', (a, b) => `US$ ${a} a ${b} por mes`],
      ['Entrenar uno nuestro desde cero', 'Con 72 mil millones de parámetros, el tamaño de uno que ya se entrenó en grupo, por internet. El primero va a ser pequeño y cuesta menos.', '135 tarjetas de video por 54 días', (a, b) => `US$ ${a} a ${b}`]
    ],
    abrir: 'Ver el cálculo completo', conta: [
      ['Usar un modelo ya hecho', 'El cálculo por caso está aquí abajo, en “Cuánto cuesta proteger a alguien”.'],
      ['Especializar uno pequeño', '8 tarjetas de video × 10 horas × US$ 11 por hora. Ese es el precio que leímos para ajustar el modelo grande. Usar el mismo para uno pequeño es una suposición nuestra.'],
      ['Ajustar el grande', '16 tarjetas de video × 24 horas × US$ 11 por hora. El número de tarjetas es una suposición: solo para guardar el modelo hacen falta 1,4 terabytes, y pusimos el doble para poder trabajar.'],
      ['Mantener encendido el grande', '16 tarjetas de video × 730 horas, entre US$ 5,14 y US$ 8,81 por hora.'],
      ['Entrenar uno nuestro desde cero', '110 mil pasos, 30 por ronda, 21 minutos por ronda, con 17 grupos de 8 tarjetas de video en promedio, entre US$ 5,29 y US$ 8,81 por hora. El total no está en el estudio: el cálculo es nuestro.']
    ],
    nota: 'Es solo la máquina, sin contar el trabajo de las personas, los datos ni los intentos que salen mal. No hemos probado nada de esto. Los precios son del 24 de diciembre de 2026 y cambian todas las semanas.',
    fontes: [['Alquiler de tarjetas de video', 'https://singularityresearchfund.com/gpu-prices'], ['Ajuste del modelo grande', 'https://explainx.ai/blog/kimi-k3-1-pro-together-ai-api-2-10-pricing-lora-b200-job-cost-december-2026'], ['Entrenamiento en grupo por internet', 'https://arxiv.org/html/2603.08163v2']]
  }
};
