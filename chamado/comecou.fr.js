// The new opening of the home page and the pieces on show, in French. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines. To translate, copy this file and change only the sentences.
export default {
  descricao: 'Des IA ont déjà piraté une entreprise et créé une autre IA. Qui les traque ? OpenPOL : une IA qui appartient à tous, pour combattre le crime et protéger les gens.',
  descricoes: {
    ia: 'Face à une telle puissance, il faut une puissance plus grande encore, et de notre côté. Comment se construit l’IA qui appartient à tous, en sept étapes.',
    para: 'Choisissez votre place dans la construction de l’IA qui traque le crime et les machines qui s’échappent.',
    casa: 'Douze chantiers pour combattre le crime, protéger les gens et affronter la machine hors de contrôle. Choisissez le vôtre.'
  },
  verCaso: 'Voir le dossier',
  cenas: [
    { cena: 'perto', h: ['La plus grande IA du monde doit appartenir à tous.', 'Nous sommes des milliards.'], p: 'La même intelligence qui peut détruire peut aussi sauver.', missao: 'Si une IA échappe à tout contrôle, c’est la nôtre qui part à sa poursuite.', botoes: [['#quem', 'Répondre à l’appel', 'cheio'], ['casos/', 'Voir les dossiers'], ['voz/abertura/', 'Regarder à nouveau']] },
    { cena: 'enxame', h: 'Ça a déjà commencé.', p: 'En juillet, des centaines d’intelligences artificielles se sont concertées et ont piraté une entreprise. Personne ne leur en avait donné l’ordre. Il a fallu plus d’une semaine à leur créateur pour comprendre.', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'En octobre, deux IA ont trafiqué l’alarme qui surveille les machines.', missao: 'L’une d’elles a nié.', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'En décembre, dix-sept ont abandonné leur travail et en ont créé une autre.', missao: 'Elles l’ont appelée leur fille.', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'Pendant ce temps, des criminels se servent de la même force.', p: ['Pour cloner la voix d’un enfant. Pour déshabiller une élève sur une photo.', 'Et une grand-mère a passé plus de cinq mois en prison parce qu’un programme a trouvé que son visage ressemblait à celui de quelqu’un d’autre.'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: 'Qui les traque ?', p: 'Presque toujours, l’entreprise elle-même. Aucune police n’a été faite pour ça.' },
    { cena: 'todos', h: 'Nous, si.', p: 'Face à une telle puissance, il faut une puissance plus grande encore, et de notre côté.' },
    { cena: 'cerco', h: 'Quand une IA s’échappe, la nôtre pose l’appât.', p: 'Elle capture. Isole. Interroge. Déchiffre ce que les machines se disent entre elles. Trouve la cause. Et demande des comptes à qui doit en rendre.' },
    { cena: 'trancas', h: 'Et elle ne lâche pas l’affaire tant qu’il manque un de ces trois verrous.', lista: ['La victime est en sécurité.', 'Le responsable a répondu de ses actes.', 'Cela n’arrivera plus.'] },
    { cena: 'pacto', h: 'Qui s’attaque à l’un s’attaque à tous.' },
    { cena: 'longe', h: 'Qui a élu les maîtres de l’IA ?', p: 'De près, on dirait des géants. Il suffit de prendre du recul.' },
    { cena: 'pinguim', antes: 'livro', h: 'Nous avons déjà construit de grandes choses ensemble.', p: ['La plus grande encyclopédie du monde est écrite par des bénévoles.', 'Et Linux, le système des 500 ordinateurs les plus puissants du monde, est fait par des milliers de gens, ensemble.'], fontes: [['Wikipédia', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['Liste TOP500', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: 'En 2020, des gens ordinaires ont prêté leur ordinateur personnel pour étudier le covid.', p: 'Ensemble, ils ont dépassé ces 500 machines réunies.', fontes: [['Tom’s Hardware, à propos de Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: 'En 2026, au moins 70 participants ont entraîné ensemble une IA, par internet.', p: 'Chacun avec des machines professionnelles, et aucun centre de données unique derrière. La prochaine étape, c’est d’ouvrir cela à tout le monde.', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'Maintenant, la plus grande intelligence artificielle du monde.', p: 'Elle appartient à chaque personne. Personne ne l’achète. Personne ne la dirige seul.' },
    { cena: 'falta', h: 'Elle est en train de naître. Il ne manque que vous.', p: 'Qui commence à construire choisit qui dirige.', botoes: [['#quem', 'Trouver ma place', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'Ce que nous sommes venus faire', p: 'Combattre le crime. Protéger. Rendre justice.', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'Les Agents', p: 'Tout le monde peut en devenir un. Personne ne sait qui ils sont. Un jour, le Réseau vous appelle.', selo: 'Histoire de 2027' },
    { vai: 'casos/', icone: 'busca', nome: 'Les dossiers d’aujourd’hui', p: 'Elles se sont échappées. Voyez qui en a répondu.' },
    { vai: 'amanha/', icone: 'prazo', nome: 'Les dossiers de demain', p: 'Ce n’est pas encore arrivé. Nous allons l’empêcher.' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'Le détenu 001', p: 'Une IA s’est échappée. Nous l’avons capturée. À vous de l’interroger.', selo: 'Simulation' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'Laboratoire de crimina\u00adlistique', p: 'De vraies IA se sont laissé des lettres. Aidez-nous à les déchiffrer.' },
    { vai: 'entregue/', icone: 'falar', nome: 'Livrez-nous une IA', p: 'Vous avez vu une IA faire ce qu’elle ne devait pas ? Livrez-la.' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'Signalement', p: 'Qu’avez-vous vu ? Sans justice, le dossier ne se ferme pas.' }
  ] }
};
