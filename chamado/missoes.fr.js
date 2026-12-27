// The seven missions up front, in French: anyone can do them, and each one says why. The technical ones live in frentes.fr.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'Sept missions pour commencer aujourd’hui', p: 'Tout le monde peut les faire. Pas besoin de savoir programmer.', pegar: 'Je veux cette mission',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'Formez notre IA', p: 'Écrivez ce que demanderait une personne qui a peur, et la réponse que vous auriez voulu recevoir. C’est ainsi, avec des milliers d’exemples, que l’IA apprend. Tout est inventé, pour que personne n’expose une vraie douleur.', vai: 'casa/#fo1', ver: 'Voir la Forge', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'Fermez un verrou', p: 'Prenez un dossier ouvert et cherchez si quelqu’un en a répondu, avec la source. Tant que personne n’en répond, il ne se ferme pas.', vai: 'casos/', ver: 'Voir les dossiers', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'Déchiffrez les lettres', p: 'Résolvez une énigme du laboratoire : existe-t-il une sixième question ? Votre nom reste dans le dossier.', vai: 'carceragem/laboratorio/', ver: 'Entrer dans le laboratoire' },
    { id: 'falta', icone: 'vigia', nome: 'Trouvez celle qui manque', p: 'Une IA qui s’est échappée dans votre pays ou dans votre langue. Si personne n’apporte le dossier, personne n’en répond.', vai: 'entregue/', ver: 'Livrer une IA' },
    { id: 'amanha', icone: 'prazo', nome: 'Imaginez le prochain crime', p: 'Écrivez un dossier de demain, avec un moyen de l’empêcher. Le but : arriver avant lui.', vai: 'amanha/', ver: 'Voir un exemple', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'Trompez notre IA', p: 'Inventez une arnaque et essayez de la faire passer. Chaque arnaque qui passe devient une leçon.', vai: 'casa/#gu1', ver: 'Voir la garde', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'Filmez une de nos histoires', p: 'Prenez un scénario prêt à tourner, filmez et publiez sous votre nom. Une histoire bien racontée va là où une mise en garde n’arrive pas.', vai: 'videos/#filmar', ver: 'Voir les scénarios', forma: true }
  ]
};
