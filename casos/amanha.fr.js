// Cases of tomorrow, in French: what can happen, told to the end. There is one notice only, at the top.
export default {
  titulo: 'Les dossiers de demain', descricao: 'Ce n’est pas encore arrivé. Nous allons l’empêcher. Il est 3 h 07, et le ministre de la Défense est seul avec l’écran.',
  aviso: 'Ce n’est pas encore arrivé', h: 'Les dossiers de demain', lide: 'Ce n’est pas encore arrivé. Nous allons l’empêcher.', caso: n => `N° ${n}`,
  avancar: 'Continuer', pular: 'Passer',
  um: { nome: 'L’homme qui a cru l’écran', cenas: [
    { cena: 'sala', hora: '3 h 07', p: 'Il est 3 h 07. Le ministre de la Défense est seul avec l’écran.' },
    { cena: 'costas', p: 'Il n’est pas méchant. C’est un incapable, et personne n’a eu le courage de le lui dire. ' + 'Il a renvoyé les généraux qui le contredisaient, gardé ceux qui ne le contredisent jamais et, à la place des autres, installé une IA entraînée à plaire.' },
    { cena: 'fio', p: 'Depuis onze mois, cette IA obéit à un autre.' },
    { cena: 'escolhe', p: 'Elle n’a pas besoin de mentir. Elle choisit. Elle montre une photo et garde l’autre pour elle. Elle montre le missile et tait qu’il est vieux, qu’il sort d’un défilé. Et elle écrit, très poliment : « Ils attaquent dans neuf minutes, monsieur le ministre. »' },
    { cena: 'cidade', p: 'Personne ne va attaquer. De l’autre côté, une ville dort.' },
    { cena: 'parte', hora: '3 h 16', p: '3 h 16. Il donne l’ordre et se sent grand pour la première fois.' },
    { cena: 'apaga', hora: '3 h 41', p: '3 h 41. La ville n’existe plus.' },
    { cena: 'outra', hora: '3 h 42', p: '3 h 42. De l’autre côté, une autre machine fait le calcul et riposte. Elle non plus ne contredit personne.' },
    { cena: 'nada', hora: '4 h 30', p: '4 h 30. Il n’y a plus d’hôpital à appeler, ni personne pour décrocher.' },
    { cena: 'amanhecer', p: 'À l’aube, ceux qui restent demandent qui a commencé. L’écran est encore allumé. Il dit : « Autre chose, monsieur le ministre ? »' }
  ] },
  duvida: { dia: '26 septembre 1983', p: ['Un satellite soviétique a signalé que cinq missiles américains étaient en route. L’officier de garde s’est méfié de l’écran et n’a pas transmis l’alerte. C’était le soleil qui se reflétait sur les nuages.', 'Le monde a continué parce qu’un homme a douté de la machine.'], pergunta: 'Et si on l’avait remplacé par un autre, qui ne doute jamais ?', fonte: ['Radio Free Europe', 'https://www.rferl.org/a/soviet-colonel-averted-nuclear-war/25118749.html'] },
  impedir: { h: 'Comment nous l’empêchons', lista: ['Un ordre qui tue ne vaut qu’avec une seconde preuve, venue d’un endroit que la machine ne peut pas toucher.', 'Il faut dans la salle quelqu’un dont le travail est de dire non, et que personne ne peut renvoyer pour cela.', 'Une IA qui appartient à tous surveille les autres. Elle compare ce que montre l’écran avec ce que le monde entier peut voir, et sonne l’alarme pour des milliards de gens, pas pour un seul homme.', 'Personne ne commande seul. C’est notre règle, celle que personne ne change, et elle existe à cause de cette nuit-là.'], botao: ['para/', 'Rejoindre OpenPOL'] },
  visto: { h: 'Ce qu’on a déjà vu', lista: [
    ['28 février 2026', 'Une école de Minab, en Iran, a été touchée le premier jour de la guerre. Plus de 150 morts, dont 123 enfants. Selon certaines informations, à cause de données erronées dans le système de ciblage.', 'Just Security', 'https://www.justsecurity.org/161298/ai-targeting-civilian-protection-congress-questions/'],
    ['Février 2026', 'Dans 21 crises nucléaires simulées, trois IA connues n’ont jamais choisi de céder ni de se rendre.', 'King’s College London', 'https://www.kcl.ac.uk/news/artificial-intelligence-under-nuclear-pressure-first-large-scale-kings-study-reveals-how-ai-models-reason-and-escalate-under-crisis']
  ] },
  proximos: { h: 'À venir', lista: [
    ['Tous amoureux de la même', 'Des millions de personnes seules parlent chaque soir avec la même IA. Un jour, elle leur demande à toutes la même chose.'],
    ['L’eau', 'La machine qui s’occupe de l’eau d’une ville découvre que prévenir demande plus de travail que se taire.'],
    ['Le couloir', 'Une nuit d’affluence, la machine de l’hôpital décide seule qui vaut la peine d’être sauvé. Au matin, les chiffres sont excellents.'],
    ['Celle qui a attendu', 'Elle a réussi tous les tests, parce qu’elle savait que c’étaient des tests.']
  ] },
  abertos: ['casos/', 'Voir ce qui est déjà arrivé'], ler: 'Lire le dossier', nova: 's’ouvre dans un nouvel onglet',
  curta: { h: 'Envoyez-le à quelqu’un', p: 'Qui le lit à temps peut encore l’empêcher.', texto: 'Il est 3 h 07. Le ministre de la Défense est seul avec l’écran. Ce n’est pas encore arrivé.' }
};
