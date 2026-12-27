// The agents, in French. The story is the approved one: no word changes without going back to whoever approved it. There is one notice only, at the top.
export default {
  titulo: 'Les Agents', descricao: 'Quatre téléphones vibrent à l’aéroport. « Agent, vous êtes tout près. Acceptez-vous la mission ? »',
  aviso: 'Récit illustratif. En construction.', h: 'Les Agents', ano: '2027', nome: 'Porte 7',
  avancar: 'Continuer', pular: 'Passer',
  cenas: [
    { cena: 'escola', hora: '14 h 12', p: '14 h 12. Un garçon de six ans disparaît devant l’école. Sa mère appelle la police. On lui dit d’attendre 24 heures. Rien n’oblige à attendre, et elle n’attend pas : elle appelle OpenPOL.' },
    { cena: 'camera', hora: '14 h 16', p: '14 h 16. Le commerçant du coin donne accès à sa caméra. Notre IA repère un homme à casquette, une voiture grise, un sac à dos jaune.' },
    { cena: 'telefones', hora: '14 h 19', p: '14 h 19. À l’aéroport le plus proche, quatre téléphones vibrent. La femme de ménage. Le chauffeur de taxi. La serveuse du café. Un pilote. « Agent, vous êtes tout près. Acceptez-vous la mission ? »' },
    { cena: 'equipamento', hora: '14 h 20', p: '14 h 20. Quatre oui. L’équipement arrive : l’image du sac à dos, le plan des portes, un coéquipier et la ligne directe avec la police.' },
    { cena: 'portao', hora: '14 h 41', p: '14 h 41. Porte 7. La femme de ménage voit le sac à dos jaune. Le pilote confirme. La police arrête l’homme à l’embarquement.' },
    { cena: 'colo', hora: '15 h 30', p: '15 h 30. Le petit dort dans les bras de sa mère. Elle demande qui l’a retrouvé. Personne ne sait.' },
    { cena: 'pano', p: 'Porte 7, une femme essore sa serpillière et se remet à laver le sol.' },
    { cena: 'nove', p: 'Elle est agente depuis neuf mois.' }
  ],
  chamado: { frase: 'Agent, vous êtes tout près. Acceptez-vous la mission ?', aceito: 'J’accepte', agora: 'Pas maintenant', aceita: 'Mission acceptée. Votre équipement s’ouvre.' },
  missoes: { h: 'L’équipement est à vous. Quelle est votre mission ?', p: 'Il y en a sept, bien réelles, et rien n’a été envoyé. Aujourd’hui, les missions se font au grand jour, sur GitHub. Entrez sous un nom de code.' },
  app: { h: 'L’application secrète', p: ['De l’extérieur, on dirait un bloc-notes. Personne d’autre que vous ne sait l’ouvrir.', 'Votre nom de code n’existe que sur l’appareil. Pas de nom, pas de liste.'], notas: ['Notes', 'Pain, lait et café', 'Appeler Julie', 'Médecin jeudi'], dica: 'L’une de ces notes ouvre l’application. Laquelle ?', dentro: ['Vous êtes tout près. Vous acceptez ?', 'L’équipement de la mission', 'Votre coéquipier', 'La ligne directe avec la police'], some: 'Tout faire disparaître', falta: 'L’application est en construction. Si vous savez programmer, vous pouvez rejoindre cette mission.', golpe: 'Tant que notre application n’est pas sortie, toute application qui porte notre nom est une arnaque.', botao: 'Contribuer à l’application de l’agent' },
  como: { h: 'Comment un agent reçoit l’appel', p: ['L’appel part vers toute une région. Seul votre téléphone sait que vous êtes tout près, et il ne le dit à personne.', 'La machine donne la piste, et elle ne reconnaît pas les visages. Deux agents confirment. C’est la police qui arrête.', 'Ensemble, nous sommes le Réseau, les agents du monde entier. Incognito, oui, là où la vie se passe : la femme de ménage de l’aéroport, le serveur de la fête, le stagiaire du tribunal.'] },
  nunca: { h: 'Ce qu’un agent ne fait jamais', lista: ['Il n’aborde personne.', 'Il ne suit personne.', 'Il n’arrête personne.'], p: 'Il voit, il confirme, il prévient.' },
  sabe: 'Même notre IA ne sait pas qui vous êtes. Elle sait seulement qu’elle peut compter sur vous.',
  crianca: { h: 'Un enfant a disparu ?', p: 'Appelez la police immédiatement. N’attendez pas 24 heures.', botao: 'Voir les numéros de téléphone' },
  curta: { h: 'Appelez un autre agent', p: 'Quelqu’un que vous connaissez est tout près de là où il faudra être.', texto: 'Quatre téléphones vibrent à l’aéroport. « Agent, vous êtes tout près. Acceptez-vous la mission ? »' }
};
