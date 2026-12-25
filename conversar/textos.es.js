// AI conversation sentences, in Spanish. What is said leaves the device: never write "stays only on this device" in this file.
export default {
  convite: { botao: 'Conversar ahora', frase: 'Una IA te escucha y te muestra quién puede ayudar. No es una persona, y la conversación sale de este dispositivo.' },
  faixa: 'Hablas con una IA. OpenPOL todavía no atiende casos.',
  falar: 'Hablar', escrever: 'Escribir', perigo: 'Hay peligro ahora', voltar: 'Volver', delegacia: 'Ir a la Comisaría de OpenPOL',
  abrindo: 'Viendo si la conversación está abierta. Si hay peligro, llama ya.',
  aceite: {
    titulo: 'Vas a hablar con una IA, no con una persona.',
    itens: [
      'OpenPOL está naciendo y todavía no atiende casos.',
      {
        frase: 'Lo que digas va a Anthropic, la empresa que hace la IA Claude. Esa empresa lo guarda hasta 30 días, y durante años en algunos casos. No lo usa para entrenar a la IA.',
        ver: 'Ver los plazos',
        prazos: ['Si el sistema de seguridad de Anthropic marca la conversación, la empresa la guarda hasta 2 años, y la puntuación de seguridad, sin la conversación, hasta 7.', 'La empresa puede guardar estos datos más tiempo si la ley lo exige o para combatir el mal uso del servicio.'],
        pagina: 'Leer en la página de Anthropic, en inglés'
      },
      'Si usas la voz, puede pasar por la empresa de tu navegador.',
      'No digas nombres, números de documento ni contraseñas.'
    ],
    idade: 'Es para mayores de 18 años.', menor: 'Si tienes menos, toca aquí',
    aceita: 'Al tocar Hablar o Escribir, aceptas esto.', semVoz: 'Este navegador no puede escuchar. Puedes escribir.'
  },
  oi: 'Hola. Soy una IA. Cuéntame qué pasó, a tu manera.',
  estados: { ouvindo: 'Te estoy escuchando', pensando: 'Estoy pensando', falando: 'Estoy hablando', respondendo: 'Estoy respondiendo', escrita: 'Puedes escribir', mudo: 'En silencio. No te oigo.', fim: 'La conversación terminó' },
  voce: 'Tú', ia: 'IA', antes: 'Lo que ya se dijo',
  demora: 'Está tardando. Si hay peligro, no me esperes.',
  controles: 'Controles de la conversación', calar: 'Parar la voz', parar: 'Parar la respuesta', mudo: 'Silenciar', ouvir: 'Activar micrófono', apagar: 'Salir y borrar',
  caixa: 'Cuenta qué pasó', enviar: 'Enviar', vazio: 'Primero escribe una frase.',
  cartao: { passo: 'Haz esto ahora', passos: 'Qué hacer, en este orden', contatos: 'Quién puede ayudar', leia: 'Está en tu pantalla:', site: 'abre el sitio con el botón' },
  urgente: 'Si hay peligro ahora, llama',
  vozDesligada: 'Apagué la voz, para no llamar la atención.', discreta: 'Si llega alguien, toca Salir rápido.',
  semFala: 'Este dispositivo no tiene voz para tu idioma. La respuesta queda escrita aquí.',
  voz: { 'sem-ouvido': 'Este navegador no puede escuchar. Puedes escribir.', 'sem-licenca': 'La voz no se activó. Puedes escribir.', microfone: 'El micrófono está cerrado para esta página. Puedes escribir.', lingua: 'Este dispositivo no entiende tu idioma por voz. Puedes escribir.', rede: 'No pude oírte, falló la conexión. Puedes escribir.', silencio: 'No oí nada por un rato. Toca Activar micrófono, o escribe.' },
  falhas: { fechada: 'La conversación con la IA está cerrada ahora. Volverá más tarde.', demora: 'La respuesta tardó demasiado.', rede: 'Falló la conexión.', cortada: 'La respuesta se cortó a la mitad.', recusa: 'La IA no pudo responder a esto.', longa: 'Quedó demasiado largo. Cuéntalo con menos palabras.', ritmo: 'Hay mucha gente hablando ahora. Espera un minuto.', cheia: 'Hay mucha gente hablando ahora. Espera un minuto.', limite: 'La conversación llegó al tamaño máximo.', encerrada: 'Esta conversación ya terminó.', outra: 'La IA no respondió.' },
  rede: 'Estos contactos siguen funcionando:', tentar: 'Intentar de nuevo', recomecar: 'Empezar otra conversación',
  crianca: 'La conversación con la IA termina aquí, con cariño. Ahora quien ayuda es gente de verdad:',
  menor: 'Qué bueno que viniste', menorFrase: 'La IA es solo para personas adultas, pero hay gente de verdad que puede escucharte. No hiciste nada malo.',
  ligue: 'Llama ahora', ligueFrase: 'Quienes atienden son personas de fuera de OpenPOL.',
  saiu: { titulo: 'Borrado de esta pantalla', frase: 'La conversación ya no está en esta pantalla, y OpenPOL no guardó nada. Lo que ya se envió puede quedar en Anthropic hasta 30 días, y durante años en algunos casos. El navegador todavía recuerda que abriste esta página.' }
};
