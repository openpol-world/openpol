// The Report tab, in French. The Portuguese file is the reference. Everything is made up. Only the words live here; the rest is in denuncia.js.
// « Signaler », like « signalement », is the word of someone who warns and protects. Never « dénoncer », « dénonciation » or « délation »: those are the words of an informer. Never « disparaître » about the person: it may sound like a threat.
// No line says that we received, filed or sent anything, accuses a person or promises anonymity.
export default {
  sigla: 'fr', aba: 'Signalement', sos: 'J’ai vu un crime ou un délit et je veux le signaler',
  abre: { titulo: 'Qu’avez-vous vu ?', frase: 'Personne ne sait qui l’a raconté. Ce qui a été raconté reste.', exemplos: 'Touchez un exemple et regardez' },
  aviso: 'Ceci est une simulation. Aucun signalement n’est fait ici.', hoje: 'Je veux signaler aujourd’hui', nota: 'Ce que vous écrivez ici ne quitte pas votre appareil.',
  etapas: ['Le récit', 'Sans visage', 'La photo perd ses traces', 'Fait et opinion', 'Le dessin apparaît', 'Le sceau', 'Entre les mains de qui peut agir'],
  antes: { perigo: 'Si quelqu’un est en danger maintenant, appelez tout de suite. La simulation peut attendre.', agora: 'C’est maintenant, et c’est réel', ver: 'Voir la simulation' },
  ia: {
    intro: 'Je vous montre avec un récit inventé. C’est une simulation, et rien de ce que vous écrivez ne quitte votre appareil.',
    some: 'Maintenant, regardez au centre. On ne voit plus votre visage, et vous vous fondez parmi les autres. Personne ne sait plus qui vous êtes parmi eux.',
    voz: n => `Un récit est une voix. Ces ${n} récits forment un dessin.`,
    meio: 'Ceci est resté sur votre appareil seulement. La simulation continue.',
    entregar: 'Le récit est prêt, sans rien qui mène à vous. Dans la simulation, puis-je le remettre ?', pode: 'Oui, vous pouvez', ler: 'Lire avant', nao: 'Pas maintenant', semSim: 'Sans votre oui, rien ne part nulle part.',
    todos: 'Personne ne sait où vous êtes parmi eux. Alors la Garde veille sur tous.'
  },
  tirou: { titulo: 'Le récit', texto: (l, fato) => `Retirés : ${l}. Le fait est resté : ${fato}` },
  sai: { nome: 'le nom', trabalho: 'le métier', lugar: 'le lieu', jeito: 'la façon de parler' }, tiras: { nome: 'nom', trabalho: 'métier', lugar: 'lieu', jeito: 'façon de parler' },
  foto: { titulo: 'Police scientifique', texto: 'A retiré de la photo le lieu, l’heure et l’appareil. L’image reste la même.', etiquetas: ['Lieu', 'Heure', 'Appareil'] },
  separa: { fato: 'Concorde', nao: 'Non confirmé', opiniao: 'Simple opinion', regra: 'Un signalement n’est pas une preuve. Personne n’est coupable parce que quelqu’un l’a dit.' },
  relatos: n => n === 1 ? 'récit' : 'récits',
  lacre: { titulo: 'Récit scellé', texto: c => `Voici votre code d’exemple : ${c}. Il ouvre la réponse et ne dit pas qui vous êtes.`, guarde: 'Seulement le code. Aucun nom.' },
  volta: { titulo: 'Vous revenez avec le code', olho: 'La réponse' },
  fim: { titulo: 'Voilà comment ça marchera.', verdade: 'C’était une simulation. Aucun signalement n’a été fait, et rien de ce que vous avez écrit n’a quitté votre appareil.', outro: 'Voir un autre exemple', ajudar: 'Aider à construire' },
  canais: {
    titulo: 'Pour signaler aujourd’hui', frase: 'Ce sont ces canaux officiels qui reçoivent les signalements. Chacun a sa règle. Vérifiez d’abord s’il demande votre nom.', ver: 'Voir la simulation', agora: 'Cela se passe maintenant',
    lugar: 'Votre État ou région', escolha: 'Choisissez pour voir le canal', outros: 'Travail et animaux', golpe: 'Arnaques en ligne', violencia: 'Violence ou discrimination'
  },
  mais: {
    trabalho: { quando: 'L’entreprise ne respecte pas une règle du travail', nome: 'Signalement à l’Inspection du travail du Brésil', como: 'Il faut un compte gov.br, à votre nom. La page dit que vos données restent confidentielles pendant le contrôle. Ce n’est pas anonyme, et on ne peut pas suivre le dossier sur ce site.' },
    'trabalho-escravo': { quando: 'Des gens retenus au travail, ou traités en esclaves', nome: 'Système Ipê, de l’Inspection du travail du Brésil', como: 'La page du gouvernement dit que vous n’avez pas besoin de dire qui vous êtes.' },
    animais: { quando: 'Un animal maltraité', nome: 'Commissariat de police', contato: 'Le commissariat le plus proche de vous', como: 'Si cela se passe maintenant, appelez le 190. Demandez si vous pouvez parler sans donner votre nom : la règle change dans chaque État.' }
  },
  chega: {
    policia: ['Police', n => `La police lit le fait et le dessin des ${n} récits. Votre nom n’y est pas, car personne ne l’a.`],
    rio: ['Police de l’environnement', n => `La police lit le fait et le dessin des ${n} récits. Votre nom n’y est pas, car personne ne l’a.`],
    trabalho: ['Inspection du travail', n => `L’inspection lit le fait et le dessin des ${n} récits. Votre nom n’y est pas, car personne ne l’a.`],
    animal: ['Protection animale', n => `La protection animale lit le fait et le dessin des ${n} récits. Votre nom n’y est pas, car personne ne l’a.`]
  },
  toques: { golpe: 'Je connais une arnaque', crime: 'J’ai vu un délit', ameaca: 'On menace quelqu’un', trabalho: 'Il y a un problème à mon travail', animal: 'On maltraite un animal' },
  le: [['animal', /\banima(l|ux)\b|\bchien|\bchiot|\bchat(s|te|tes|on|ons)?\b|cheval|chevaux|oiseau/], ['ameaca', /menac|extors|chantage|intimid/], ['golpe', /arnaqu|escroqu|fraud|\bfau(x|sses?)\b|carte bancaire|pyramid/], ['trabalho', /travail|\bboulot|entreprise|patron|\bchef\b|usine|atelier|chantier|salaire|harcel/]],
  casos: {
    golpe: {
      relato: 'Ici {nome:Odile}, {trabalho:caissière à la supérette} de la {lugar:rue des Mûriers}. {jeito:Écoutez-moi bien, hein !} ', fato: 'Chaque vendredi, on appelle les personnes âgées d’ici et on leur demande le code de leur carte.',
      separa: ['Les appels demandent le code.', 'Ils appellent toujours à 10 h.', 'Ce sont des gens d’ici.'], detetive: 'A comparé le récit avec des alertes publiques. L’appel concorde. L’heure, non.',
      inteligencia: 'La même demande, avec les mêmes mots, dans 6 villes.', resposta: 'Les lignes ont été bloquées. Les personnes âgées du coin l’ont su avant le vendredi suivant.' },
    crime: {
      relato: 'Je m’appelle {nome:Bruno}, je suis {trabalho:veilleur de nuit}, {lugar:chemin du Moulin}. {jeito:Je l’ai vu, de mes yeux vu !} ', fato: 'Avant l’aube, des camions déversent du poison dans la rivière.',
      separa: ['L’eau change de couleur avant l’aube.', 'Cela arrive toutes les nuits.', 'Tout le monde sait et se tait.'], detetive: 'A comparé le récit avec des images publiques de la rivière. La couleur de l’eau concorde pour 2 nuits, pas pour toutes.',
      inteligencia: 'La même tache, en aval, racontée par ceux qui pêchent, cultivent et vivent tout près.', resposta: 'Le déversement s’est arrêté. On nettoie la rivière, et les familles ont reçu de l’eau potable.' },
    ameaca: {
      relato: 'C’est {nome:Léa}, {trabalho:couturière}, de l’{lugar:immeuble bleu}. {jeito:Oh là là, mon Dieu !} ', fato: 'On laisse des mots sur la porte de ma voisine : « Payez, ou vous le regretterez. »',
      separa: ['Il y a 3 mots avec la même phrase.', 'Quelqu’un surveille la fenêtre.', 'Je sais qui a fait ça.'], detetive: 'A lu les 3 mots. La phrase concorde. Le reste pas encore, et personne n’a été accusé.',
      inteligencia: 'La même phrase, avec la même faute, dans 5 quartiers.', resposta: 'Votre voisine n’est plus seule. Des gens formés veillent sur elle, et il n’y a plus eu de mots.' },
    trabalho: {
      relato: 'Moi, c’est {nome:Théo}, {trabalho:de l’emballage}, {lugar:rue du Lavoir}. {jeito:Franchement, je vous jure !} ', fato: 'La sortie de secours est fermée par une chaîne pendant le service.',
      separa: ['La sortie est fermée pendant le service.', 'Cela dure depuis un an.', 'Personne ne compte pour eux.'], detetive: 'A comparé la photo avec les règles de sécurité. La chaîne concorde. La durée, pas encore.',
      inteligencia: 'La même chaîne, aux mêmes heures, dans 9 lieux de travail.', resposta: 'Les chaînes ont été retirées des 9 portes. Aujourd’hui, tous ceux qui entrent peuvent sortir.' },
    animal: {
      relato: 'Ici {nome:Sylvie}, {trabalho:la factrice} de la {lugar:place du Kiosque}. {jeito:C’est pas Dieu possible !} ', fato: 'Il y a des chiens attachés au soleil, sans eau, dans une cour.',
      separa: ['Il y a des chiens au soleil, sans eau.', 'Ils sont plus de trente.', 'Ces gens n’ont pas de cœur.'], detetive: 'A regardé la photo. Le soleil et le manque d’eau concordent. On y voit 11 chiens, pas trente.',
      inteligencia: 'La même cour apparaît au fond d’annonces de chiots dans 4 villes.', resposta: 'Les 11 chiens sont sortis de là. Ils boivent de l’eau, à l’ombre.' }
  }
};
