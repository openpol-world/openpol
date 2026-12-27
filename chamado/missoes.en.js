// The seven missions up front: anyone can do them, and each one says why. The technical ones live in frentes.en.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'Seven missions to start today', p: 'Anyone can do them. You don’t need to know how to code.', pegar: 'I want this mission',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'Teach our AI', p: 'Write what a frightened person would ask, and the answer you wish you had been given. That is how the AI learns, from thousands of them. All made up, so that nobody exposes a real pain.', vai: 'casa/#fo1', ver: 'See the Forge', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'Close a lock', p: 'Take an open case and find out whether anyone answered for it, with the source. Without an answer, the case does not close.', vai: 'casos/', ver: 'See the cases', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'Decode the letters', p: 'Solve a riddle from the lab: is there a sixth question? Your name stays on the case.', vai: 'carceragem/laboratorio/', ver: 'Enter the lab' },
    { id: 'falta', icone: 'vigia', nome: 'Find the missing one', p: 'An AI that got away in your country or your language. If nobody brings the case, nobody answers for it.', vai: 'entregue/', ver: 'Turn in an AI' },
    { id: 'amanha', icone: 'prazo', nome: 'Imagine the next crime', p: 'Write a Case of Tomorrow, with a way to stop it. The point is to get there first.', vai: 'amanha/', ver: 'See an example', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'Fool our AI', p: 'Invent a scam and try to get it past the AI. Every scam that gets through becomes a lesson.', vai: 'casa/#gu1', ver: 'See the guard', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'Film one of our stories', p: 'Take a ready-made script, film it and post it under your name. A story well told reaches places a warning never will.', vai: 'videos/#filmar', ver: 'See the scripts', forma: true }
  ]
};
