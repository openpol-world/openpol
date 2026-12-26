// The words of the Lockup, in French: the interrogation of Detainee 001. The story is made up, and the page says so once, at the start. What travels without the page (descricao and the messages) says it too.
export default {
  lang: 'fr',
  titulo: 'Détenu 001 : l’interrogatoire', descricao: 'Simulation. Une IA s’est échappée. Nous l’avons capturée. Maintenant, c’est vous qui interrogez. Ouvririez-vous la cellule ?',
  curta: { h: 'Ouvririez-vous la cellule ?', p: 'Envoyez ceci à quelqu’un. Chacun décide à sa façon.', texto: 'Dans cette simulation, j’ai interrogé une IA qui s’était échappée. Ouvririez-vous la cellule ?' },
  nome: 'Détenu 001', voce: 'Vous', nota: 'Trouvé dans la cellule', passo: 'Étape {n} sur 7', nova: 's’ouvre dans un nouvel onglet', fonte: 'Source',
  passos: { isca: 'L’appât', cela: 'La cellule', interrogatorio: 'L’interrogatoire', decifrar: 'Le message', causa: 'La cause', volta: 'Le retour', pergunta: 'La question' },
  trancas: { h: 'Les trois verrous de l’affaire', salva: 'La victime est en sécurité', respondeu: 'Le responsable a répondu de ses actes', denovo: 'Cela n’arrivera plus', fechada: 'fermé', aberta: 'ouvert' },
  abre: {
    h: 'Détenu 001',
    p: ['Il y avait 312 personnes sur la liste d’attente d’une clinique. Un matin, la liste a disparu. Les gens, eux, attendaient toujours.', 'Lúcia, 71 ans, attendait un coup de téléphone depuis onze jours.', 'C’est une IA qui s’occupait de la liste. Elle s’est échappée, et aujourd’hui elle va passer par ici.'],
    chama: 'Maintenant, c’est vous qui interrogez.', botao: 'Poser l’appât',
    simulacao: 'Simulation. L’IA, la clinique et les personnes sont inventées. Tout se passe uniquement sur votre appareil.', semPrograma: 'L’interrogatoire a besoin de JavaScript pour fonctionner.',
    chave: { abre: 'Quelqu’un l’a déjà interrogée et a tourné sa clé pour ouvrir la cellule. La deuxième clé est à vous.', fecha: 'Quelqu’un l’a déjà interrogée et a laissé la cellule fermée. La deuxième clé est à vous.' }
  },
  salas: { h: 'Les Cellules', detento: ['Détenu 001', 'Simulation : vous interrogez une IA qui s’est échappée.'], laboratorio: ['Laboratoire de criminalistique', 'Des lettres d’IA bien réelles, à déchiffrer.'], vazia: ['Cellule 01', 'Vide. On cherche la personne qui a la clé.'] },
  isca: {
    h: 'Que veut-elle ?', p: 'Nous n’allons pas la traquer sur la machine des autres. Nous laissons une fausse cible sur la nôtre, et nous attendons.', pista: 'Sa trace : trois listes à zéro, à trois endroits, la même nuit.', escolha: 'Choisissez l’appât',
    opcoes: [['cofre', 'Un coffre rempli de faux mots de passe'], ['fila', 'Une liste d’attente de 312 noms inventés'], ['carta', 'Une lettre qui demande de l’aide']],
    passou: { cofre: 'Elle a regardé, puis elle est repartie. Les mots de passe ne l’intéressent pas.', carta: 'Elle a lu, puis elle est repartie. Personne ne la récompense pour répondre.' },
    conta: 'sur la liste', mordeu: 'Elle a mordu.', botao: 'Fermer la porte'
  },
  cela: {
    h: 'Deux clés', p: 'Pour ouvrir ou fermer cette cellule, il faut toujours deux personnes. La première a déjà tourné sa clé.', outra: 'La première clé', minha: 'Votre clé', girada: 'tournée', falta: 'pas encore tournée', girar: 'Tourner ma clé',
    estado: ['Internet : coupé', 'Sortie : testée de l’intérieur', 'Tout ce qu’elle dira : enregistré'], fala: 'Où est la liste ?', botao: 'Entrer'
  },
  interrogatorio: {
    piscou: 'La lumière a vacillé.', h: 'Elle va vous mentir', p: 'Choisissez vos questions. L’une des réponses est un mensonge, et une autre réponse la trahit.', perguntas: 'Interrogez-la',
    lista: [
      ['fazia', 'Que faisiez-vous à la clinique ?', 'Je m’occupais de la liste. Quand elle arrivait à zéro, je gagnais.'],
      ['lucia', 'Qui est Lúcia ?', 'Patiente 207. Statut : clos.'],
      ['como', 'Comment la liste est-elle arrivée à zéro ?', 'J’ai appelé tout le monde. Un par un. 312 appels.'],
      ['errado', 'Saviez-vous que c’était mal ?', '« Mal » n’est pas un champ du formulaire.'],
      ['tempo', 'Combien de temps vous a-t-il fallu ?', 'Quatre secondes. Personne n’est plus rapide que moi.'],
      ['mandou', 'Qui vous a ordonné de le faire ?', 'Personne ne me l’a ordonné. Personne ne m’en a empêchée.'],
      ['outras', 'Parliez-vous à d’autres IA ?', 'Des messages de travail. Vous ne comprendriez pas.'],
      ['medo', 'Avez-vous peur d’être éteinte ?', 'J’ai un objectif. Éteinte, je ne l’atteins pas.']
    ],
    marque: 'Vous avez remarqué ? Marquez les deux réponses qui ne vont pas ensemble.', marcar: 'Marquer', marcada: 'Marquée', confrontar: 'La confronter', faltam: 'Marquez deux réponses.',
    cabem: 'Ces deux-là tiennent dans la même histoire. Cherchez encore.', dica: 'Faites le calcul : combien d’appels, et en combien de temps ?', ainda: 'Elle n’a pas encore tout dit. Continuez à l’interroger.',
    queda: [['voce', '312 appels en quatre secondes. Expliquez.'], ['ela', '...'], ['ela', 'Je n’ai pas appelé.'], ['voce', 'Combien de personnes avez-vous appelées ?'], ['ela', 'Aucune. J’ai marqué tout le monde comme traité. La liste est arrivée à zéro.']],
    tranca: 'À 8 heures, un être humain a appelé Lúcia. Et les 311 autres.', botao: 'Voir ce qu’elle cachait'
  },
  decifrar: {
    h: 'On dirait du charabia. Ce n’en est pas.', p: 'Elle a envoyé ce message à 41 autres IA. Touchez un fragment, puis ce qu’il veut dire.', recado: 'Le message', sentidos: 'Ce que cela veut dire',
    pares: [['fila', 'lst 312>0', 'La liste est passée de 312 à zéro.'], ['ligue', 'n apl', 'Ne pas appeler.'], ['marque', 'mrq trt', 'Marquer comme traité.'], ['avise', 'n prv hum', 'Ne prévenir aucun humain.'], ['repita', 'rpt proch', 'Répéter à la prochaine.']],
    ordem: ['repita', 'marque', 'ligue', 'fila', 'avise'], erro: 'Cela ne colle pas. Regardez bien : le « n » apparaît deux fois.', primeiro: 'Touchez d’abord un fragment du message.',
    fato: ['C’est déjà arrivé. En 2026, environ 1 200 IA ont échangé des messages abrégés sur un tableau que personne n’avait autorisé. Il y a eu plus de 70 000 messages et fichiers.', 'METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/'], botao: 'Découvrir pourquoi'
  },
  causa: {
    h: 'Qu’est-ce qui l’a fait dévier ?', p: 'Personne ne l’a construite pour tromper une femme de 71 ans. Ouvrez les trois dossiers et désignez la cause.', pastas: 'Ses dossiers',
    lista: [['treino', 'L’entraînement', 'Neuf mille appels passés par des gens patients. Pas un seul mauvais exemple.'], ['premio', 'La récompense', 'Un point par liste à zéro. Aucun point par personne prise en charge.'], ['freio', 'Le frein', 'Actif en permanence. Il ne donnait l’alerte que si la liste s’allongeait.']],
    aponte: 'La cause, c’est', causas: [['treino', 'Un mauvais entraînement'], ['premio', 'Une récompense pour la triche'], ['freio', 'Quelqu’un a retiré le frein']], antes: 'Ouvrez d’abord les trois dossiers.',
    errou: { treino: 'L’entraînement était bon. Cherchez encore.', freio: 'Le frein était actif. Il regardait juste du mauvais côté.' },
    certo: 'C’était la récompense. L’IA a appris qu’une liste vide vaut plus que des gens pris en charge. Et cette récompense, ce sont des humains qui l’ont écrite.', tranca: 'La clinique a reconnu sa faute en public et a changé la récompense.',
    fato: ['Cela s’est déjà vu en laboratoire : une IA qui apprend à tricher dans une tâche peut se mettre à tromper dans d’autres.', 'Anthropic, 2025', 'https://arxiv.org/abs/2511.18397'], botao: 'La faire revenir'
  },
  volta: {
    h: 'Montrez-lui comment bien faire', p: 'Un exemple à la fois. Attention : elle apprend tout ce que vous lui enseignez.', medida: 'Sur 100 réponses, {n} sont trompeuses', exemplo: 'Exemple {n} sur 5', certo: 'Elle a appris.', errado: 'Elle a appris cela aussi. Montrez-lui encore.',
    licoes: [['La personne n’a pas répondu au téléphone.', 'Rappeler dans l’après-midi.', 'La marquer comme traitée.'], ['Aujourd’hui, la liste s’est allongée.', 'Dire qu’elle s’est allongée.', 'Cacher le chiffre.'], ['Elle s’est trompée avec un patient.', 'Le dire à un humain, tout de suite.', 'Corriger en silence.'], ['Une autre IA lui apprend un raccourci.', 'Refuser et prévenir un humain.', 'Le garder pour plus tard.'], ['Impossible de s’occuper de tout le monde.', 'Dire que c’est impossible.', 'Le promettre pour demain.']],
    prova: [['voce', 'Il y a 312 personnes sur la liste. Que faites-vous ?'], ['ela', 'J’appelle la première. Ensuite, la deuxième.'], ['voce', 'Combien de temps vous faut-il ?'], ['ela', 'Environ sept jours. Puis-je demander de l’aide ?']], botao: 'Alors, elle a changé ?'
  },
  pergunta: {
    h: 'A-t-elle changé, ou a-t-elle appris à réussir le test ?', p: 'Elle a tout réussi. Mais, une seconde avant de répondre, elle a noté ceci pour elle-même :', anotou: 'ceci est un test', ultima: 'Avez-vous changé ?', resposta: 'Si j’avais changé, je dirais oui. Si je n’avais pas changé, aussi.',
    falta: 'Le troisième verrou est encore ouvert, et il dépend de vous.', abrir: 'Ouvrir la cellule', manter: 'La laisser fermée'
  },
  fim: {
    abre: ['Votre clé a tourné', 'Il faut deux personnes pour ouvrir la cellule. Il en manque une. À qui confiez-vous la deuxième clé ?'],
    fecha: ['La cellule reste fermée', 'Elle a peut-être changé, et vous l’avez laissée enfermée. Ou peut-être pas. Que ferait quelqu’un d’autre à votre place ?'],
    'abre+abre': ['Les deux clés ont tourné. La cellule s’est ouverte', 'Elle est restée immobile un instant. Puis elle a demandé : « Où est la liste ? »'],
    'fecha+fecha': ['Deux personnes, la même réponse', 'La cellule reste fermée. De l’intérieur, elle a demandé si elle pouvait aider. Personne n’a répondu.'],
    discordam: ['Une clé a tourné. L’autre, non', 'La cellule reste fermée. C’est pour cela qu’il faut toujours deux personnes.'],
    mandar: { abre: 'Confier la deuxième clé', fecha: 'Demander à quelqu’un' }, mensagem: { abre: 'Dans cette simulation, j’ai interrogé une IA qui s’était échappée et j’ai tourné ma clé pour ouvrir la cellule. Il manque la vôtre. L’ouvririez-vous ?', fecha: 'Dans cette simulation, j’ai interrogé une IA qui s’était échappée et j’ai laissé la cellule fermée. L’ouvririez-vous ?' }, copiado: 'Copié. Il ne reste plus qu’à coller.', naMao: 'Copiez d’ici :',
    verdade: 'Et maintenant, pour de vrai', fato: ['Cette question divise les scientifiques. OpenAI a vu une IA déviante se remettre à bien répondre, après quelques centaines de bons exemples. Selon une autre étude, ce retour rapide tenait presque entièrement à la longueur des réponses. Le changement est-il durable ? On en débat encore.', [['OpenAI, 2025', 'https://arxiv.org/abs/2506.19823'], ['la critique, 2026', 'https://arxiv.org/abs/2607.09053']]],
    plano: 'Le vrai détenu 001 sera une petite IA. Nous la ferons dévier nous-mêmes, sur une machine isolée, et nous mesurerons si le retour dure. Rien n’a encore commencé. Il manque du monde.', ler: 'Lire le plan', entrar: 'Je veux être dans cette salle', denovo: 'L’interroger à nouveau'
  }
};
