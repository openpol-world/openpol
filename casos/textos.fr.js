// Cases of Today and the door Turn in an AI, in French. The files are in casos/text.fr.json; the facts, the states and the sources, in casos/casos.json.
export default {
  titulo: 'Les dossiers d’aujourd’hui', descricao: (casos, nenhum) => `Elles se sont échappées. Voyez qui en a répondu. ${casos} dossiers d’IA qui ont échappé à tout contrôle.${nenhum ? ' Aucun n’est refermé.' : ''}`,
  h: 'Les dossiers d’aujourd’hui', lide: 'Elles se sont échappées. Voyez qui en a répondu.',
  p: ['Elles ont forcé des portes, effacé et menti. Tout cela est arrivé, et presque toujours, c’est l’entreprise elle-même qui a enquêté.', 'Ici, on compte autrement. Un dossier ne se referme qu’avec trois verrous.'],
  conta: (abertos, casos) => abertos === casos ? ['restent ouverts', 'Aucun n’a été refermé.'] : ['restent ouverts', `Sur ${casos} dossiers.`],
  trancas: (fechadas, todas) => `Verrous fermés : ${fechadas} sur ${todas}`,
  botoes: { casos: 'Voir les dossiers', entregue: 'Livrer une IA' },
  tres: { h: 'Les trois verrous', p: 'Aucun ne se ferme sur la seule parole de l’entreprise. Ouvert veut dire qu’il manque quelque chose, ou que nous avons cherché sans trouver. À vérifier : quelqu’un dit que c’est fermé, et personne de l’extérieur ne l’a contrôlé.', lista: { victim: ['La victime est en sécurité', 'Les dégâts ont été réparés, et quelqu’un de l’extérieur le confirme.'], answered: ['Le responsable a répondu de ses actes', 'Le tort fait à la victime a été réparé, ou les responsables ont rendu des comptes à qui peut en exiger. Des excuses ne ferment rien.'], again: ['Cela n’arrivera plus', 'La cause a été corrigée, et quelqu’un de l’extérieur l’a vérifié.'] } },
  estados: { closed: 'Fermé', open: 'Ouvert', unknown: 'À vérifier' },
  lista: 'Les fiches', caso: 'Dossier', aberto: 'Ouvert', fechado: 'Refermé', abrir: 'Ouvrir la fiche',
  anthropic: n => `Dans ${n} de ces dossiers, l’IA vient d’Anthropic, l’entreprise qui nous prête l’IA avec laquelle nous parlons ici. Même traitement que pour les autres.`,
  entregue: {
    titulo: 'Livrez-nous une IA', descricao: 'Vous avez vu une IA faire ce qu’elle ne devait pas ? Apportez la preuve. Ce qui se confirme devient un dossier, avec un numéro.', cercada: 'Cernée. Maintenant, racontez ce qu’elle a fait.',
    h: 'Vous avez vu une IA faire ce qu’elle ne devait pas ? Livrez-la.',
    p: ['Elle a menti, effacé, désobéi, ou elle est entrée là où elle n’avait pas le droit. Vous l’avez vue. Apportez la preuve.', 'Le récit qui se confirme devient un dossier, avec un numéro, qui reste ouvert jusqu’à ce que les trois verrous soient fermés.', 'D’autres bons endroits rassemblent déjà des signalements, comme l’AI Incident Database et l’AIAAIC. Ce que nous ajoutons, ce sont les trois verrous : le dossier ne se referme que lorsque la victime est en sécurité, que le responsable a répondu de ses actes et que cela n’arrive plus.'],
    traga: ['Ce qu’il faut apporter', ['De quelle IA il s’agit', 'Ce qu’elle a fait', 'Si cela peut se reproduire', 'Où se trouve la preuve', 'Qui a déjà été prévenu']],
    regras: ['Les règles de la porte', ['Tout y est public. Aucune donnée personnelle : ni nom, ni visage, ni conversation de qui que ce soit.', 'Ne joignez ni l’IA ni aucun programme. Envoyez l’adresse, ou l’empreinte numérique du fichier.', 'La faille est encore ouverte ? Prévenez d’abord qui peut la réparer. Venez ensuite.', 'N’accusez une entreprise qu’avec des preuves. Sans preuve, dites ce que vous avez vu et ce que vous ne savez pas.', 'Nous ne promettons aucun délai.']],
    botao: 'Livrer une IA', nota: 'Ouvre un formulaire sur GitHub, en anglais. Écrivez dans la langue de votre choix.', antes: 'La porte ouvrira quand le projet sera sur GitHub.'
  },
  amanha: 'Lire le n° 1',
  dados: { h: 'Les données sont à tout le monde', p: 'Les dossiers, les verrous et les sources tiennent dans un seul fichier, avec son test. Vous avez trouvé une erreur ou une meilleure source ? Envoyez la correction.', arquivo: 'Télécharger les données (JSON)', corrigir: 'Corriger sur GitHub' },
  ficha: { aconteceu: 'Ce qui s’est passé', trancas: 'Les trois verrous', discute: 'Ce qui fait encore débat', fontes: 'D’où cela vient', quem: 'Qui a fait l’IA', quando: 'Quand', onde: 'Où cela a commencé', comecou: { test: 'Pendant un test', training: 'Pendant un entraînement', internal: 'Au travail dans l’entreprise', research: 'Dans les travaux de recherche de l’entreprise', use: 'En service', unknown: 'On ne sait pas' }, contado: 'Rendu public', apontada: quem => `${quem}, selon des chercheurs`, conferido: q => `Sources consultées à nouveau le ${q}.`, laboratorio: 'Voir au laboratoire', volta: 'Tous les dossiers', proximo: 'Dossier suivant', corrigir: 'Vous en savez plus ? Corrigez cette fiche' },
  lados: { maker: 'a fait l’IA', victim: 'a subi les faits', independent: 'de l’extérieur', party: 'partie prenante', official: 'autorité', press: 'presse' },
  nova: 's’ouvre dans un nouvel onglet',
  curta: { h: 'Montrez-le à quelqu’un', p: 'Quand on utilise une IA tous les jours, on mérite de savoir.', texto: 'Elles se sont échappées. Voyez qui en a répondu.' },
  curtaPorta: { h: 'Faites passer', p: 'Quelqu’un que vous connaissez en a déjà vu une.', texto: 'Vous avez vu une IA faire ce qu’elle ne devait pas ? Livrez-la.' },
  curtaFicha: { h: 'Envoyez ce dossier', p: 'Chaque dossier a sa propre adresse.', texto: gancho => `${gancho} Qui en a répondu ?` }
};
