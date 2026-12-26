// The press page. The words came from the people who started this: none changes here without their yes.
// Numbers the house can count (countries, languages) come from the code, so none goes stale. {email}, {site} and {codigo} come from chamado/publicacao.js.
import { PAISES_NA_LISTA } from '../modulos/quantos.js'; import { IDIOMAS } from '../idiomas/lista.js';
export default {
  titulo: 'Presse', descricao: 'Des faits, un communiqué, un entretien et des images d’OpenPOL, pour raconter cette histoire, pour ou contre nous.',
  h: 'Presse', lide: 'Tout ce qu’il vous faut pour raconter cette histoire, pour ou contre nous.', p: 'Vous pouvez copier, citer et utiliser les images sans demander. Si vous trouvez une erreur de notre part, racontez-la aussi.',
  botoes: { escrever: 'Nous écrire', kit: 'Télécharger le kit', real: 'Ce qui est réel et ce qui ne l’est pas' }, assunto: 'Presse',
  contato: { h: 'Contact', p: ['C’est notre seule adresse e-mail. Indiquez votre média et votre délai.', 'Nous répondons par écrit ; nous ne donnons pas d’entretien avec un nom, un visage ou une voix.'] },
  indice: 'Sur cette page', copiar: 'Copier', copiarEmail: 'Copier l’adresse e-mail', copiado: 'Copié.', naMao: 'Le texte est sélectionné. Copiez-le avec le clavier ou avec le menu du téléphone.', aspas: ['« ', ' »'],
  palavras: { h: 'En quelques mots', lista: [
    ['Une phrase', 'OpenPOL est un projet ouvert pour construire une intelligence artificielle qui appartienne à tous, en commençant par protéger les personnes attaquées sur internet.'],
    ['Un paragraphe', 'OpenPOL est un projet ouvert et mondial pour construire une intelligence artificielle qui appartienne à tous. Son premier travail sera d’aider des personnes, de petites entreprises et des groupes attaqués sur internet. Le projet a été ouvert au public le 25 décembre 2026 par cinq personnes de trois continents, qui ont choisi de ne pas signer. Le code et les règles sont publics. Le projet est en construction et ne prend pas encore de cas.']
  ] },
  real: { h: 'Ce qui est réel et ce qui ne l’est pas', colunas: [
    ['Utile dès aujourd’hui', [`Les contacts officiels de ${PAISES_NA_LISTA} pays, avec la source et la date`, 'Les premiers gestes pour une activité attaquée', 'La liste ouverte des numéros d’urgence', 'NeoCOP, qui discute grâce à un modèle emprunté, réservé aux personnes de 18 ans ou plus', 'Tout le code, à lire et à tester']],
    ['En démonstration', ['Le Commissariat, avec des cas inventés', '« Signalement » : rien n’est envoyé à personne', 'Les autres salles du site']],
    ['N’existe pas encore', ['Notre propre IA', 'La prise en charge de cas', 'L’enquête sur de vrais cas', 'Les Cellules, qui ne sont qu’une idée', 'Le Conseil élu']]
  ] },
  fatos: { h: 'Les faits', lista: [
    ['Ouverture au public', 'Le 25 décembre 2026.'],
    ['Qui a commencé', 'Cinq personnes, de trois continents, sans signature.'],
    ['Langues du site', `${IDIOMAS.length}.`],
    ['Contacts officiels', `${PAISES_NA_LISTA} pays.`],
    ['Tests automatiques', 'Plus de 1 200. Tout le monde peut les lancer.'],
    ['Remise des clés', 'Quand il y aura 50 personnes, de 10 pays, avec chacune 12 heures de travail accepté, et que la liste sera restée ouverte 21 jours, la communauté choisira le premier Conseil. Les fondateurs gardent un siège sur onze.'],
    ['Argent', 'Des dons en bitcoin, dans un portefeuille public. Chaque dépense demande deux clés sur trois. Aujourd’hui, les trois sont chez des fondateurs. Un million de dollars vaut autant que douze heures de travail : un vote. Les votes obtenus par des dons ne dépassent jamais un tiers, et ils ne comptent pas dans le choix du premier Conseil.'],
    ['Cryptomonnaie ou token', 'Il n’y en a pas et il n’y en aura jamais.'],
    ['Technologie empruntée', 'NeoCOP utilise un modèle d’Anthropic, et la voix vient d’ElevenLabs.'],
    ['Fait avec une IA', 'Des personnes ont réfléchi, choisi et dirigé ; une IA a écrit avec elles le code et les textes.']
  ] },
  casa: { h: 'Dans la maison', lista: [
    ['Le Commissariat', 'Démonstration', 'La personne raconte ce qui s’est passé et voit comment l’aide se déroulerait : protéger d’abord, ouvrir le cas, suivre les pistes et demander des comptes à ceux qui peuvent régler le problème. Les cas sont inventés.'],
    ['Signalement', 'Démonstration', 'On y voit comment une personne pourrait raconter un crime ou un délit sans montrer son visage. Le récit perd le nom, le lieu et la façon de parler ; la photo perd ses traces ; le fait et l’opinion sont séparés. Rien de ce qu’on y écrit ne quitte l’appareil. Et la règle est à l’écran : un signalement n’est pas une preuve.'],
    ['L’enquête', 'N’existe pas encore', 'Quand la maison ouvrira, l’IA et des gens formés suivront les pistes ensemble, et la personne qui vérifie n’est jamais celle qui a enquêté. Personne ne pirate, ne se fait passer pour quelqu’un d’autre ni ne parle à la personne suspecte. Les preuves vont aux autorités.'],
    ['Les Cellules', 'Encore une idée', '« Nous n’enfermons pas les gens. Nous enfermons les menaces. » Ce serait une machine isolée, sans internet, où l’on étudie les virus et les arnaques pour en faire une protection. Il faut toujours deux personnes pour ouvrir une cellule. Il manque quelqu’un pour dessiner la cellule sécurisée.'],
    ['NeoCOP', 'Fonctionne, avec un modèle emprunté', 'C’est la voix qui accueille chaque personne qui arrive. Il discute par écrit ou à l’oral, tourne sur le modèle d’une autre entreprise et a une limite d’utilisation par jour. Il n’appelle jamais personne, ne demande jamais d’argent et ne demande jamais de mot de passe.'],
    ['Le Conseil', 'Pas encore élu', 'Onze sièges : cinq par élection, cinq par tirage au sort et un pour les fondateurs. L’argent n’achète ni siège ni deuxième vote.']
  ] },
  historias: { h: 'Des histoires à raconter', cuidado: 'Attention', lista: [
    { h: 'Les numéros qui manquent.', p: 'Nous avons lu les listes publiques de numéros d’urgence que les applications et les téléphones utilisent. Dans 13 pays, un numéro officiel ne figure pas dans libphonenumber ; dans 8, il ne figure pas dans la liste d’Android.', cuidado: 'nous avons lu des listes, nous n’avons pas testé de téléphones. Cela ne prouve pas qu’un appel échoue.', liga: 'Voir la comparaison (en anglais)' },
    { h: 'Une IA peut-elle appartenir à tous ?', p: 'Un projet qui critique les grandes entreprises et reconnaît utiliser aujourd’hui la technologie de l’une d’elles.' },
    { h: 'Des fondateurs dont la sortie est écrite dans les règles.', p: 'Cinq inconnus ont écrit la règle qui leur retire la direction.' },
    { h: 'Faire confiance à qui ne signe pas.', p: 'Ils demandent que personne ne les croie sur parole, et que tout le monde vérifie. Est-ce suffisant ?' },
    { h: 'Une police sans police.', p: 'Ce qu’une communauté peut faire contre le crime numérique, et où elle doit s’arrêter.' }
  ] },
  frases: { h: 'Des phrases à citer', atribui: 'l’une des personnes qui ont fondé OpenPOL, et qui ne signent pas', p: 'Toutes viennent de l’entretien approuvé.', como: 'Attribution', lista: [
    'Nous ne cherchons pas l’approbation. Nous cherchons des personnes prêtes à nous aider à repérer ce que nous n’arrivons pas encore à voir.',
    'Nous ne demandons pas une confiance inconditionnelle. Nous voulons offrir les conditions pour qu’elle se construise.',
    'Nous n’allons pas promettre une aide, une sécurité ou une assistance que nous ne sommes pas encore en mesure d’apporter.',
    'Cela n’aurait aucun sens de défendre la décentralisation pour le monde et de garder, au sein même du projet, une structure centralisée en permanence.'
  ], ler: 'Lire l’entretien en entier' },
  dificeis: { h: 'Les questions difficiles', lista: [
    ['Êtes-vous la police ?', 'Nous ne sommes pas une autorité. « Police numérique » est le nom d’une idée : des gens ordinaires qui se protègent ensemble. Nous n’arrêtons personne, nous ne punissons personne, nous n’attaquons personne et nous ne remplaçons la police d’aucun pays.'],
    ['Pourquoi faire confiance à des gens qui ne donnent pas leur identité ?', 'Ne nous faites pas confiance : vérifiez. Le code, les règles et les comptes sont ouverts. L’anonymat ne nous protège pas de la loi.'],
    ['Qui contrôle l’argent ?', 'Aujourd’hui, les fondateurs. Deux d’entre eux, ensemble, peuvent faire sortir l’argent du coffre. Nous le disons parce que c’est une vraie limite, et elle ne prendra fin que lorsque le Conseil élu recevra les clés.'],
    ['Vous critiquez les grandes entreprises et vous utilisez la technologie de l’une d’elles ?', 'Oui. C’est par là que nous pouvons commencer, et ce n’est pas là que nous voulons rester.'],
    ['Est-ce une première mondiale ?', 'D’autres projets aident les victimes, et certains le font très bien. Ce que nous n’avons pas trouvé ailleurs, c’est cet ensemble : un code et des règles ouverts, une IA qui appartienne à la communauté et la remise des clés inscrite dans les règles. Si vous en connaissez un autre, dites-le-nous.'],
    ['Avez-vous un lien avec OpenPol.org ?', 'Non. C’est un autre projet, qui porte un nom proche.'],
    ['Et si ça ne marche pas ?', 'Le code est ouvert. D’autres peuvent continuer sans nous.']
  ] },
  glossario: { h: 'Glossaire', lista: [
    ['OpenPOL', 'le projet. POL s’écrit en majuscules.'], ['NeoCOP', 'le personnage qui discute sur le site. Aujourd’hui, il parle grâce à un modèle emprunté.'],
    ['Commissariat', 'la salle qui montre comment seront aidées les personnes qui ont subi une attaque.'], ['Signalement', 'la partie du Commissariat pour les personnes qui ont vu un crime ou un délit.'],
    ['Dossier numérique', 'la trace écrite d’un cas, du début à la solution.'], ['Cellules', 'l’idée d’une machine isolée pour étudier les menaces. On n’y enferme personne.'],
    ['Sentinelle', 'une personne qui a suivi l’entraînement et réussi l’Épreuve pour participer aux cas. Il n’y en a encore aucune.'], ['Agent ou agente de patrouille', 'la personne qui répondra en premier et cherchera les arnaques dans ce que tout le monde peut voir.'],
    ['Conseil', 'le groupe de onze personnes qui dirigera, par élection et par tirage au sort.'], ['Fondateurs', 'les cinq personnes qui ont commencé.'], ['Coffre', 'le portefeuille public des dons.'],
    ['Mission', 'une tâche ouverte à tout le monde. Douze heures acceptées donnent un vote, pour un an.'],
    ['Modèle d’IA', 'le programme entraîné qui comprend et qui écrit.'], ['Modèle ouvert', 'un modèle que tout le monde peut télécharger et utiliser.'],
    ['Deepfake', 'une image, une voix ou une vidéo fausse, faite par une IA, qui imite quelqu’un.']
  ] },
  comunicado: { h: 'Communiqué', copiar: 'Copier le communiqué', titulo: 'OpenPOL ouvre au public et invite le monde à construire une IA qui appartienne à tous',
    sub: 'Créé par cinq personnes qui ne signent pas, le projet commence par la protection des personnes attaquées sur internet, et ses règles prévoient déjà que ces cinq personnes quittent la direction.', dia: 'Le 26 décembre 2026.',
    texto: [
      'OpenPOL, un projet communautaire pour construire une intelligence artificielle qui n’appartienne à aucune entreprise, est ouvert au public. Le premier travail de cette IA sera d’aider des personnes, de petites entreprises et des groupes attaqués sur internet.',
      `Le projet est en construction et le dit ouvertement : il ne prend pas encore de cas et n’a pas encore sa propre IA. Sur le site, disponible en ${IDIOMAS.length} langues, on trouve les contacts officiels de ${PAISES_NA_LISTA} pays et une démonstration, avec des cas inventés, de ce que pourraient être un commissariat numérique et un système de signalement.`,
      'Le premier élément prêt à l’emploi est une liste ouverte de numéros d’urgence. En la comparant à deux listes publiques utilisées par des applications et des téléphones, le projet a constaté que, dans 13 pays, au moins un numéro officiel ne figure pas dans libphonenumber ; dans 8, au moins un ne figure pas dans la liste publique d’Android. La comparaison porte sur les listes, pas sur les appareils, et ne montre pas qu’un appel échoue.',
      'Les cinq fondateurs, de trois continents, ont choisi de ne pas donner leur identité. Quand il y aura 50 personnes, de 10 pays, avec chacune 12 heures de travail accepté, la communauté choisira un Conseil de onze personnes. Les fondateurs garderont un siège.',
      '« Nous ne demandons pas une confiance inconditionnelle. Nous voulons offrir les conditions pour qu’elle se construise », dit l’une des cinq personnes.',
      'Le code est ouvert. Le projet reçoit des dons en bitcoin dans un portefeuille public et affirme qu’il ne lancera jamais ni cryptomonnaie ni token.'
    ],
    sobre: ['À propos d’OpenPOL', 'projet ouvert et mondial pour construire une IA qui appartienne à tous, en commençant par la protection des personnes attaquées sur internet. OpenPOL n’est pas une autorité et ne remplace la police d’aucun pays.'],
    onde: { site: 'Site', codigo: 'Code', email: 'Presse' } },
  kit: { h: 'Kit de presse', p: 'La presse peut utiliser le nom, le symbole, le visage de NeoCOP et les captures d’écran pour parler d’OpenPOL, pour ou contre nous, sans demander. Les captures et les textes du kit sont en anglais.', tudo: 'Tout télécharger en un seul fichier', videos: ['videos/', 'Les vidéos'], permissao: 'L’autorisation, par écrit (en anglais)', trabalhar: ['casa/#imprensa', 'Je veux travailler avec vous'],
    imagens: { simbolo: 'Le symbole, pour fond clair', 'simbolo-escuro': 'Le symbole, pour fond sombre', neocop: 'NeoCOP', capa: 'La couverture', 'tela-inicio': 'La page d’accueil', 'tela-delegacia': 'Le Commissariat, avec un cas inventé', 'tela-denuncia': '« Signalement », avec un cas inventé', 'tela-neocop': 'La conversation avec NeoCOP', 'tela-contatos': 'Les contacts officiels', 'tela-plano': 'Le plan' },
    textos: { comunicado: 'Le communiqué, en texte (en anglais)', entrevista: 'L’entretien, en texte (en anglais)' } }
};
