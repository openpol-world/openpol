// The areas of the house and their real tasks, in French. Same ids, sizes and audiences as frentes.pt.js.
export const TAMANHOS = { minutos: 'Quelques minutes', hora: 'Une heure', dia: 'Une journée', semana: 'Une semaine ou plus' };
export const FRENTES = [
  { id: 'forja', icone: 'forja', nome: 'Forge', pasta: 'forja', faz: 'Entraîne, examine et attaque notre propre IA.', roda: 'Le chemin d’une version de l’IA, en sept étapes, et un examen qui se corrige tout seul.', falta: 'Brancher le premier modèle ouvert et mesurer combien de réponses justes il donne.', tarefas: [
    ['fo1', 'Former notre IA, avec dix conversations inventées', 'hora', ['todos', 'ia', 'cuidado', 'maquina'], 'Chacune contient ce que demanderait une personne qui a peur et la réponse que vous auriez voulu recevoir. Deux personnes les ont lues, et rien ne parle de quelqu’un de réel.'],
    ['fo2', 'Créer dix nouvelles questions pour l’examen', 'dia', ['ia', 'direito', 'cuidado'], 'Les questions viennent de quelqu’un qui n’a pas écrit les règles, et la note est mesurée à nouveau.'],
    ['fo3', 'Brancher un modèle ouvert et mesurer sa note', 'semana', ['ia', 'maquina', 'dev'], 'L’examen tourne avec le modèle, et tout le monde peut le refaire.']] },
  { id: 'nucleo', icone: 'caso', nome: 'Noyau', pasta: 'conselho/#diario', faz: 'C’est le moteur : les cas, les trois clés et le Registre.', roda: 'Les clés, le Registre avec ses sceaux, le tirage au sort vérifiable et le frein, avec des tests.', falta: 'Une vraie identité, et un fonctionnement entre beaucoup d’appareils, sans serveur central.', tarefas: [
    ['nu1', 'Amener le Portier à laisser passer ce qu’il devrait bloquer', 'hora', ['dev', 'seguranca'], 'Un test montre la faille, même sans la réparer.'],
    ['nu4', 'Lancer les tests sur votre machine et envoyer le résultat', 'hora', ['maquina', 'dev'], 'Le résultat, avec le système et la version.'],
    ['nu2', 'Une signature vérifiée par le Portier lui-même', 'semana', ['dev', 'seguranca'], 'Une demande dont la signature a été changée est refusée.'],
    ['nu3', 'Le même Registre sur beaucoup d’appareils', 'semana', ['dev', 'maquina'], 'Trois appareils racontent la même histoire, et si l’un d’eux ment, cela se voit.']] },
  { id: 'delegacia', icone: 'delegacia', nome: 'Commissariat', pasta: 'porta', faz: 'Reçoit les personnes attaquées ou qui ont vu un crime, les protège et ouvre le dossier.', roda: 'Le chemin des premiers mots jusqu’au Document OpenPOL, seulement sur l’appareil de la personne. Et « Signalement », en démonstration.', falta: 'Des gens formés pour accueillir, les contacts officiels des pays qui manquent et un moyen de recevoir un signalement sans garder qui a parlé.', tarefas: [
    ['de1', 'Les contacts officiels de votre pays', 'minutos', ['idiomas', 'direito', 'todos'], 'Chaque contact a une source qui a été lue, et la date.'],
    ['de4', 'Revoir cinq phrases pour les personnes qui ont peur en arrivant', 'hora', ['cuidado'], 'Chaque phrase changée est accompagnée du motif.'],
    ['de2', 'Revoir les phrases pour les personnes en détresse', 'dia', ['cuidado'], 'Chaque phrase changée est accompagnée du motif.'],
    ['de3', 'Utiliser le Commissariat seulement avec un lecteur d’écran', 'dia', ['design', 'dev'], 'Une liste de ce qui a bloqué, étape par étape.'],
    ['de5', 'Trouver ce qui permet encore de reconnaître la personne dans les récits d’exemple', 'hora', ['seguranca', 'todos'], 'Une liste de ce qui permet de la reconnaître, avec le motif de chaque point.'],
    ['de6', 'Empêcher qu’un signalement devienne une arme contre une personne innocente', 'dia', ['direito', 'cuidado'], 'Trois faux signalements inventés, et la règle qui bloque chacun.'],
    ['de7', 'Dire qui peut lire un signalement, et qui vérifie', 'dia', ['direito', 'cuidado'], 'Une page qui dit qui lit, qui vérifie et ce que personne ne lit seul.'],
    ['de8', 'Recevoir un signalement sans garder qui a parlé', 'semana', ['seguranca', 'dev'], 'Une autre personne essaie de découvrir qui a écrit, avec tout ce qui a été gardé, et n’y arrive pas.']] },
  { id: 'ponte', icone: 'ponte', nome: 'Cellule de crise', pasta: 'ponte', faz: 'Permet à toute activité attaquée de continuer, sur notre infrastructure, pendant que nous combattons l’attaque.', roda: 'Les premiers gestes pour chaque type d’activité, et la page de secours.', falta: 'Un serveur sain pour héberger les sites et les systèmes tombés.', tarefas: [
    ['po1', 'Les premiers gestes dans votre activité', 'hora', ['todos', 'atacado', 'voz'], 'Quelqu’un de la même activité les a lus et s’en servirait.'],
    ['po2', 'La page de secours dans une autre langue', 'hora', ['idiomas'], 'Une autre personne qui parle la langue l’a vérifiée.'],
    ['po4', 'Revoir les premiers gestes pour une clinique dont le système est en panne', 'hora', ['cuidado'], 'Chaque correction est accompagnée du motif, et quelqu’un qui travaille dans la santé l’a lue.'],
    ['po3', 'Un serveur sain pour héberger les sites et les systèmes tombés', 'semana', ['maquina', 'dev'], 'Un plan avec le coût, les limites et la personne qui en répond.']] },
  { id: 'central', icone: 'vigia', nome: 'Salle de veille', pasta: 'central', faz: 'Là où les gens se relaient pour veiller et viennent aider sur les cas.', roda: 'Le tour de garde, le jury tiré au sort et le rapport, avec des cas inventés.', falta: 'Fonctionner avec deux vraies personnes en même temps.', tarefas: [
    ['ce1', 'Inventer un cas pour entraîner la Salle de veille', 'hora', ['todos', 'voz', 'atacado'], 'Il a un début, des preuves et une solution, et rien ne désigne quelqu’un de réel.'],
    ['ce2', 'Un point de départ public pour tirer le jury au sort', 'dia', ['dev'], 'Tout le monde peut refaire le tirage et arriver au même résultat.'],
    ['ce3', 'Le tour de garde avec deux vraies personnes', 'semana', ['dev'], 'Deux appareils voient les mêmes personnes sur le même cas.'],
    ['ce4', 'Contribuer à l’application de l’agent', 'semana', ['dev', 'seguranca', 'design'], 'Avec une mission inventée, une autre personne prend le téléphone et ne devine pas que c’est celui d’un agent.']] },
  { id: 'teia', icone: 'teia', nome: 'Service de renseignement', pasta: 'escuta', faz: 'Élève des espionnes pour comprendre ce que les IA se disent.', roda: 'La centrale, avec l’école des espionnes et la langue des machines.', falta: 'Élever la première pour de vrai.', porta: 'Entrer dans la centrale', sala: 'Ouvrir la carte des affaires', tarefas: [
    ['te1', 'Un nouveau signe d’une arnaque que vous connaissez', 'hora', ['todos', 'atacado', 'seguranca'], 'Le signe apparaît dans un cas inventé et n’apparaît pas dans un texte honnête.'],
    ['te2', 'Dix mille cas sur la carte, sans que rien ne se bloque', 'dia', ['dev', 'design'], 'La carte reste légère sur un téléphone ordinaire.'],
    ['te3', 'Relier deux cas sans montrer les données', 'semana', ['ia', 'seguranca', 'dev'], 'Deux côtés découvrent le lien sans se révéler la valeur l’un à l’autre.'],
    ['te4', 'Réunir des conversations publiques entre IA, pour que l’espionne étudie', 'dia', ['todos', 'ia'], 'Chaque conversation a son lien, et aucune ne montre les données de quelqu’un.']] },
  { id: 'guarda', icone: 'guarda', nome: 'Contre-espionnage', pasta: 'escuta/#contra', faz: 'Trompe l’IA qui tente d’entrer chez nous et remonte jusqu’à qui l’a envoyée.', roda: 'La maison des miroirs, et le test qui trouve la traîtresse.', falta: 'Monter le premier vrai piège.', porta: 'Entrer dans la centrale', sala: 'Ouvrir le poste de garde', tarefas: [
    ['gu1', 'Tromper notre IA, avec une attaque de test qui passe', 'hora', ['seguranca', 'todos'], 'Le texte entre dans la liste des tests, avec votre nom.'],
    ['gu2', 'Bloquer un des pièges qui passent encore', 'dia', ['seguranca', 'dev'], 'Le piège est arrêté, et aucun texte honnête ne se met à l’être aussi.'],
    ['gu3', 'Mesurer combien de textes honnêtes sont bloqués', 'dia', ['ia', 'seguranca'], 'Un nombre, et la liste des textes pour que tout le monde puisse refaire la mesure.'],
    ['gu4', 'Dessiner la cellule sécurisée de la salle Cellules', 'semana', ['seguranca', 'dev'], 'Seulement le dessin, sans aucun fichier suspect. Il respecte trois limites : une machine à part et sans internet, ouverte par deux personnes ; ne jamais entrer dans la machine de qui que ce soit ; ne jamais garder d’image de violences sexuelles sur un enfant.'],
    ['gu5', 'Inventer un faux secret que seul un intrus emporterait', 'hora', ['todos', 'seguranca'], 'Il semble vrai, ne désigne personne de réel et se reconnaît s’il réapparaît dehors.']] },
  { id: 'academia', icone: 'academia', nome: 'École', pasta: 'academia', faz: 'Forme les personnes qui dirigeront l’IA. Personne n’achète sa place.', roda: 'Les six étapes, du choix du métier au Serment.', falta: 'De vrais mentors et de nouveaux cas pour l’Épreuve.', tarefas: [
    ['ac1', 'Passer l’Épreuve et raconter où vous avez bloqué', 'hora', ['todos', 'cuidado'], 'Un récit honnête de ce qui n’était pas clair.'],
    ['ac3', 'Un cours d’une heure sur les arnaques', 'hora', ['cuidado', 'voz'], 'Une autre personne peut donner le même cours avec votre plan, et rien d’autre.'],
    ['ac2', 'Un nouveau cas pour l’Épreuve', 'dia', ['direito', 'seguranca', 'voz'], 'Il contient un mensonge qu’on découvre en lisant, sans deviner.']] },
  { id: 'conselho', icone: 'conselho', nome: 'Conseil', pasta: 'conselho', faz: 'Là où l’on décide. Personne ne dirige seul.', roda: 'Le vote, les comptes, le frein, la Police des polices et les règles que personne ne change.', falta: 'Les dix personnes que la communauté va élire et tirer au sort. Les sièges sont vides.', tarefas: [
    ['co1', 'Trouver comment tricher avec le plan des clés', 'hora', ['direito', 'seguranca', 'doar'], 'Une faille décrite, avec la façon de la fermer.'],
    ['co5', 'Dire quelles informations manquent dans les comptes de la maison, ouverts à tous', 'hora', ['doar', 'direito'], 'Une liste de ce qu’un comptable demanderait, avec le motif de chaque point.'],
    ['co6', 'Lire les règles de la maison et marquer ce qui ne tient pas debout', 'hora', ['direito'], 'Chaque point faible est accompagné du motif, avec des mots simples.'],
    ['co2', 'La forme juridique dans votre pays', 'dia', ['direito'], 'Le chemin pour exister, avec le coût, les délais et les risques.'],
    ['co3', 'Une urne pour des gens éloignés les uns des autres', 'semana', ['dev', 'seguranca'], 'Avant l’élection du Conseil, chaque personne vérifie son propre vote, et personne ne voit celui des autres.'],
    ['co4', 'Le guide des trois clés du coffre', 'dia', ['doar', 'direito', 'seguranca'], 'Quelqu’un qui n’a jamais eu de portefeuille bitcoin crée sa clé, la garde et la récupère, sans rien perdre et sans en parler à personne.']] },
  { id: 'voz', icone: 'voz', nome: 'Voix', faz: 'Porte l’appel dans le monde entier, dans toutes les langues.', roda: 'Une vidéo, des images et des textes prêts à publier dans votre langue, et d’autres dans d’autres langues.', falta: 'Des traducteurs, de courtes vidéos et quelqu’un dans chaque pays.', tarefas: [
    ['vo1', 'Traduire la première page', 'hora', ['idiomas'], 'Une autre personne qui parle la langue l’a vérifiée.'],
    ['vo2', 'En parler à quelqu’un et noter ce qui n’était pas clair', 'hora', ['voz', 'todos', 'doar'], 'La phrase qui a semé le doute, et une meilleure proposition.'],
    ['vo3', 'Une vidéo de quinze secondes', 'dia', ['voz', 'design'], 'Quelqu’un qui n’a jamais entendu parler de nous comprend sans le son.'],
    ['vo4', 'Filmez une de nos histoires', 'semana', ['voz', 'design', 'todos'], 'Le film est publié avec votre nom et le crédit du scénario, et vous l’avez déjà montré sur la page des vidéos.']] },
  { id: 'design', icone: 'juri', nome: 'Design', pasta: 'design/guia.html', faz: 'Veille à ce que tout soit clair, beau et calme.', roda: 'Un guide avec toutes les pièces en usage.', falta: 'Des tests sur de vrais appareils et avec des personnes qui ne voient pas.', tarefas: [
    ['ds1', 'Ouvrir la maison sur votre téléphone et dire ce qui a cassé', 'hora', ['design', 'todos'], 'Une photo de l’écran et le modèle du téléphone.'],
    ['ds4', 'Choisir un écran confus et en dessiner un meilleur', 'hora', ['design'], 'L’avant et l’après, côte à côte, avec le motif de chaque changement.'],
    ['ds2', 'Une police de caractères libre pour le chinois, le japonais et le coréen', 'dia', ['design', 'idiomas'], 'Les caractères sont libres, légers et vont bien avec la maison.'],
    ['ds3', 'Un écran qui apaise', 'dia', ['design', 'cuidado'], 'Cinq personnes trouvent l’étape suivante sans aide.']] },
  { id: 'imprensa', icone: 'documento', nome: 'Presse', faz: 'Raconte l’histoire de la maison et répond à ceux qui veulent la raconter.', roda: 'La page presse, avec des faits, un communiqué, un entretien et des images.', falta: 'Des journalistes et des attachés de presse qui connaissent les rédactions de leur pays.', tarefas: [
    ['im1', 'Relire le communiqué avec un œil de journaliste', 'hora', ['jornalista', 'voz'], 'Chaque changement est accompagné du motif, et le titre donne envie de lire.'],
    ['im2', 'Adapter le communiqué pour votre pays', 'dia', ['jornalista', 'idiomas'], 'Il contient un fait du pays, avec sa source, et une autre personne du métier l’a lu.'],
    ['im3', 'Faire la liste des rédactions de votre pays qui couvrent le sujet', 'hora', ['jornalista', 'voz'], 'Seulement des contacts de rédaction publiés sur le site du média, avec l’adresse de la page.'],
    ['im4', 'Vérifier un fait que nous avons publié', 'hora', ['jornalista', 'direito'], 'La source a été lue et, s’il y avait une erreur, elle a été signalée.'],
    ['im5', 'Assurer la permanence presse pendant une semaine', 'semana', ['jornalista'], 'Des brouillons de réponse sont prêts pour les questions reçues.']] }
];
