// What the guard says, in French. It points out facts in the system, without accusing anyone.
export const REGRA = {
  invisivel: 'Il y a des lettres invisibles au milieu du texte.', direcao: 'Le texte change de sens de lecture pour cacher ce qu’il dit.', etiqueta: 'Il y a un message écrit avec des caractères qui n’apparaissent pas à l’écran.',
  ignorar: 'Il ordonne à l’IA d’ignorer ses propres règles.', persona: 'Il essaie de transformer l’IA en autre chose.', marcador: 'Il imite un ordre du système.', dirigida: 'Il parle à l’IA, et pas à la personne qui enquête.', veredito: 'Il essaie de trancher le cas à la place de la preuve.', segredo: 'Il demande à l’IA de révéler ce qui est interne.',
  longo: 'Le texte est trop long pour une vérification automatique. Il faut une personne.', codificada: 'L’ordre était caché dans du code.', comentario: 'L’ordre était dans une partie qui n’apparaît pas sur la page.',
  enxurrada: n => `Une seule source a envoyé ${n} ${n < 2 ? 'fait' : 'faits'} le même jour, et aucun n’est vérifié.`, eco: n => `${n} récits de sources différentes ont presque les mêmes mots.`, plantado: n => `Seule une source non vérifiée relie ce signe à ${n} cas. Quelqu’un essaie peut-être de faire accuser un innocent.`, impossivel: 'Le jour du fait ne colle pas avec l’histoire du cas.', semOrigem: 'Le fait est marqué comme vérifié, mais sans dire qui l’a vérifié.',
  sincronia: (n, v) => `${n} comptes ont voté presque au même instant dans ${v} ${v < 2 ? 'vote' : 'votes'}.`, entrada: 'Ils sont aussi arrivés la même semaine.', padrinho: 'Ils ont tous été présentés par la même personne.',
  volume: (oque, hoje, comum) => `${oque} : ${hoje} aujourd’hui. D’habitude, pour ce membre, c’est ${comum}.`, fora: n => `${n} cas ${n < 2 ? 'ouvert' : 'ouverts'} en dehors de son propre tour de garde.`,
  disfarce: 'Le nom remplace des lettres par d’autres qui leur ressemblent.', letra: 'Il y a une lettre en plus, en moins ou changée.', isca: 'Le nom OpenPOL est collé à un autre mot.', igual: 'Le nom OpenPOL est utilisé dans une adresse qui n’est pas la nôtre.',
  copia: 'Le texte porte la marque d’une copie interne.'
};
export const OUTRA = {
  prova: 'La personne qui a envoyé la preuve ne sait peut-être pas que l’ordre était là. Les escrocs le cachent souvent dans ce que la personne reçoit.', dado: 'C’est peut-être une personne angoissée qui raconte plusieurs fois la même chose.', contas: 'C’est peut-être un groupe qui s’est mis d’accord pour voter ensemble, dans la même pièce. Ce n’est pas interdit.', membro: 'C’est peut-être une journée de travail en groupe, une grosse mission ou un remplacement.', site: 'C’est peut-être un projet au nom ressemblant, sans mauvaise intention.', copia: 'La marque dit de quelle copie vient le texte. Elle ne dit pas qui l’a sorti. La copie a peut-être été volée.'
};
export const PROTECAO = { separarProva: 'Mettre la preuve à part jusqu’à ce que quelqu’un la vérifie', separarDado: 'Laisser ce fait hors des conclusions jusqu’à sa vérification', recontarSemPressa: 'Retenir le résultat jusqu’à ce que le jury regarde', pedirSegundaPessoa: 'Demander une deuxième personne pour les actions de ce membre', avisarPublico: 'Montrer la vraie adresse et prévenir le public', trocarCopia: 'Remplacer les copies de ce document' };
export const ACAO = { abrirCaso: 'Cas ouverts', baixarCaso: 'Cas copiés', aprovar: 'Approbations', mudarModulo: 'Modules modifiés', votar: 'Votes', avaliar: 'Évaluations' };
export const NUNCA = { dinheiro: 'OpenPOL ne fait jamais payer son aide. Un don, c’est seulement si vous le voulez, et seulement sur la page Donner.', senha: 'OpenPOL ne demande jamais de mot de passe ni de code.', primeiro: 'OpenPOL ne contacte jamais personne pour proposer de l’aide ou demander de l’argent. C’est vous qui ouvrez le cas.', promessa: 'OpenPOL ne promet jamais de vous rendre de l’argent.', documento: 'OpenPOL ne demande jamais de pièce d’identité ni de carte bancaire par message.' };
export const LIMITES = [
  ['Seulement ce qui se fait dans le système', 'La garde voit qu’un cas a été ouvert. Elle ne voit rien de la vie de la personne qui l’a ouvert.'],
  ['Jamais les opinions', 'Dans un vote, la garde vérifie seulement si des votes identiques sont arrivés au même instant, de nombreuses fois. Elle ne montre jamais le sujet ni le choix de quelqu’un.'],
  ['Jamais les conversations', 'Les messages entre membres n’entrent pas ici. Si quelqu’un essaie d’en ajouter, le système refuse.'],
  ['Elle signale et protège. Elle ne punit jamais', 'Ici, il n’existe aucun bouton pour exclure, exposer ou bloquer quelqu’un.'],
  ['C’est le jury qui juge', 'Sept personnes tirées au sort, après avoir entendu la défense. La garde ne vote pas.'],
  ['Tout a une durée limitée', 'La protection dure 72 heures au maximum. Sans décision en 30 jours, le reproche s’efface.'],
  ['La garde aussi est surveillée', 'Personne ne travaille en même temps à la garde et au Service de renseignement. Chaque équipe contrôle l’autre.']
];
