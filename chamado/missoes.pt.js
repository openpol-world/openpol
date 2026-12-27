// The seven missions up front: anyone can do them, and each one says why. The technical ones live in frentes.pt.js.
// vai: the page where it starts. The mission appears only when the page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'Sete missões para começar hoje', p: 'Qualquer pessoa faz. Não precisa saber programar.', pegar: 'Quero esta missão',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'Ensine a nossa IA', p: 'Escreva o que uma pessoa com medo perguntaria, e a resposta que você queria ter recebido. É assim, com milhares delas, que a IA aprende. Tudo inventado, para ninguém expor uma dor de verdade.', vai: 'casa/#fo1', ver: 'Ver a Forja', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'Feche uma tranca', p: 'Pegue um caso aberto e descubra se alguém respondeu por ele, com a fonte. Sem resposta, o caso não fecha.', vai: 'casos/', ver: 'Ver os casos', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'Decifre as cartas', p: 'Resolva um enigma do laboratório: existe uma sexta pergunta? O seu nome fica no caso.', vai: 'carceragem/laboratorio/', ver: 'Entrar no laboratório' },
    { id: 'falta', icone: 'vigia', nome: 'Ache a que falta', p: 'Uma IA que escapou no seu país ou na sua língua. Caso que ninguém traz, ninguém cobra.', vai: 'entregue/', ver: 'Entregar uma IA' },
    { id: 'amanha', icone: 'prazo', nome: 'Imagine o próximo crime', p: 'Escreva um Caso de Amanhã, com um jeito de impedir. É para chegar antes dele.', vai: 'amanha/', ver: 'Ver um exemplo', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'Engane a nossa IA', p: 'Invente um golpe e tente passar por ela. Cada golpe que passa vira lição.', vai: 'casa/#gu1', ver: 'Ver a guarda', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'Filme uma história nossa', p: 'Pegue um roteiro pronto, filme e publique com o seu nome. Uma história bem contada chega aonde um aviso não chega.', vai: 'videos/#filmar', ver: 'Ver os roteiros', forma: true }
  ]
};
