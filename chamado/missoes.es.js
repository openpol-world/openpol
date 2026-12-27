// The seven missions up front, in Spanish: anyone can do them, and each one says why. The technical ones live in frentes.es.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'Siete misiones para empezar hoy', p: 'Cualquier persona puede hacerlas. No hace falta saber programar.', pegar: 'Quiero esta misión',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'Enséñale a nuestra IA', p: 'Escribe lo que preguntaría una persona con miedo, y la respuesta que te habría gustado recibir. Así, con miles de ellas, aprende la IA. Todo inventado, para que nadie exponga un dolor de verdad.', vai: 'casa/#fo1', ver: 'Ver la Forja', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'Cierra un cerrojo', p: 'Toma un caso abierto y averigua si alguien rindió cuentas por él, con la fuente. Mientras nadie rinda cuentas, el caso no se cierra.', vai: 'casos/', ver: 'Ver los casos', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'Descifra las cartas', p: 'Resuelve un enigma del laboratorio: ¿existe una sexta pregunta? Tu nombre queda en el caso.', vai: 'carceragem/laboratorio/', ver: 'Entrar al laboratorio' },
    { id: 'falta', icone: 'vigia', nome: 'Encuentra la que falta', p: 'Una IA que se escapó en tu país o en tu idioma. Por un caso que nadie trae, nadie rinde cuentas.', vai: 'entregue/', ver: 'Entregar a una IA' },
    { id: 'amanha', icone: 'prazo', nome: 'Imagina el próximo crimen', p: 'Escribe uno de los casos de mañana, con una forma de impedirlo. Se trata de llegar antes que él.', vai: 'amanha/', ver: 'Ver un ejemplo', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'Engaña a nuestra IA', p: 'Inventa una estafa e intenta que la IA no la detecte. Cada estafa que pasa se convierte en lección.', vai: 'casa/#gu1', ver: 'Ver la guardia', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'Filma una historia nuestra', p: 'Toma un guion ya listo, fílmalo y publícalo con tu nombre. Una historia bien contada llega adonde un aviso no llega.', vai: 'videos/#filmar', ver: 'Ver los guiones', forma: true }
  ]
};
