// The texts of the Web: the map of what links one case to another
import { LINGUA } from '../idiomas/tr.js';
export const T = {
  verCasos: n => n === 1 ? 'Ver el caso' : `Ver los ${n} casos`,
  exemplo: 'Ejemplo. Ningún caso, cuenta o lugar es real. Las conexiones se calculan ahora, en tu dispositivo.',
  titulo: 'Lo que relaciona un caso con otro', frase: 'Cada punto es un caso. Cuando dos casos dejan la misma marca, la IA los relaciona y muestra cómo llegó hasta ahí.',
  formar: 'Ver cómo se forma el mapa', parar: 'Parar', mapa: 'Mapa de las conexiones entre los casos', tempo: 'Vuelve atrás en el tiempo', hoje: 'Hoy',
  ha: d => d === 0 ? 'Hoy' : d === 1 ? 'Hace 1 día' : `Hace ${d.toLocaleString(LINGUA)} días`,
  conta: (c, s) => `${c} ${c === 1 ? 'caso' : 'casos'}, ${s} ${s === 1 ? 'resuelto' : 'resueltos'}`, resolvido: d => d === 1 ? 'Resuelto el mismo día' : `Resuelto en ${d} días`, sabia: d => d === 0 ? 'Lo que la IA sabe hoy' : `Lo que la IA sabía ${d === 1 ? 'ayer' : `hace ${d} días`}`, nada: 'Todavía nada en común. Cada caso nuevo deja alertas puestas, y la IA espera.',
  entrou: 'Caso nuevo', semLigacao: 'Nada en común con los demás, por ahora.', ligou: (n, tipos) => `Relacionado con ${n} ${n === 1 ? 'caso' : 'casos'}: ${tipos}.`, acordou: (n, d) => `Despertó al caso ${n}, que esperaba desde hacía ${d} ${String(d) === '1' ? 'día' : 'días'}.`,
  legenda: 'Cómo leer el mapa', leg: [['caso', 'Caso abierto'], ['solucionado', 'Caso resuelto'], ['sinal', 'Marca en común'], ['caminho', 'Camino elegido'], ['comum', 'Conexión descartada']],
  formando: 'El mapa se está formando', comoLer: ['Cada luz que se enciende es un caso nuevo.', 'El círculo abierto se cierra cuando la persona atacada confirma la solución.', 'La línea aparece cuando dos casos dejan la misma marca.'], noMapa: 'Volver al mapa',
  conclusoes: 'Lo que concluyó la IA', conclusoesFrase: 'Todas las conclusiones pasaron por Criminalística, el equipo que intenta probar que nos equivocamos.', todas: 'Ver todas las conclusiones',
  caminho: 'El camino hasta los hechos', fatos: 'Los hechos', marcas: 'Lo que se repite', tentou: 'Criminalística intentó desmentirla', provaria: 'Qué la probaría', derrubaria: 'Qué la desmentiría',
  resultado: { resistiu: 'Resistió', derruba: 'La descartó', falta: 'Falta prueba', pesa: 'Le quitó certeza' }, parecido: 'No es idéntico, es parecido', igual: 'Idéntico', gancho: 'Alerta que dejó el caso',
  aviso: 'A quién hay que avisar', onde: 'Dónde', passado: p => `Probamos esta estimación con el pasado: acertó ${p.certos} de ${p.vezes} ${p.vezes === 1 ? 'vez' : 'veces'}.`, observar: 'En qué fijarse', pedir: 'Pedirle al Portero que avise', liberou: 'El Portero revisó las llaves y dejó pasar este aviso. Como es un ejemplo, no se envió nada.', recusou: 'El Portero no lo dejó pasar.',
  caso: n => `Caso ${n.toLocaleString(LINGUA)}`, dia: d => `Día ${d.toLocaleString(LINGUA)}`, fazParte: 'Es parte de', sozinho: 'Ninguna conexión con otros casos.', apareceu: 'Dónde apareció', comum: 'Mucha gente usa este servicio. Por eso no relaciona a nadie.',
  perguntar: 'Lo que responde y lo que se niega a responder', perguntarFrase: 'Inteligencia habla de ataques. Nunca de personas. Elige una pregunta de ejemplo.', exemplos: ['¿Qué tienen en común estos casos?', '¿A quién debemos avisar?', '¿Quién es el dueño de esta cuenta?'],
  respostas: { ligar: n => `Encontré ${n} ${n === 1 ? 'conclusión que sigue' : 'conclusiones que siguen'} en pie. La más fuerte está abierta al lado del mapa.`, proximo: 'Este es el aviso con la estimación que más acertó hasta ahora.', porque: 'Este es el camino completo de la conclusión más fuerte, del hecho hasta el final.', hipoteses: 'Estas conexiones todavía no tienen prueba suficiente. Abrí una de ellas.', nenhuma: 'Ahora no hay ninguna sin resolver.' }, podemos: 'Lo que puedo hacer',
  lista: 'El mismo mapa, en lista', listaFrase: 'Todo lo que está en el mapa, en texto.', familia: (n, c) => `${c}: ${n} ${n === 1 ? 'caso' : 'casos'}`, juntos: 'Lo que tienen en común', sozinhos: 'Casos sin conexión con otros', erro: 'El mapa no se abrió. Vuelve a cargar la página.'
};
export const CRIME = { 'video-falso': 'Video falso', 'conta-tomada': 'Cuenta robada', 'sistema-parado': 'Sistema paralizado', 'odio-coordenado': 'Odio coordinado' };
