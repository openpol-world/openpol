// Steps for those whose work has stopped, by kind of place (French).
const REDE = { acao: 'Coupez les appareils touchés du réseau. N’effacez rien.', porque: 'Cela freine l’attaque et garde les preuves pour les personnes qui vont enquêter.' };
const BANCO = { acao: 'Appelez la banque, au numéro inscrit sur la carte, et racontez ce qui s’est passé.', porque: 'Demandez de surveiller les nouveaux paiements et de bloquer les accès que vous ne reconnaissez pas.' };
const CONTAS = { acao: 'N’acceptez aucun changement de compte pour vos paiements.', porque: 'Dans la confusion, un faux message « nous avons changé de banque » passe facilement. Vérifiez de vive voix, à un numéro que vous aviez déjà.' };
const RESGATE = { acao: 'Ne payez pas la rançon. Consultez d’abord No More Ransom.', porque: 'Payer ne garantit pas de récupérer quoi que ce soit. Le site réunit des clés pour certaines attaques.', contato: 'resgate' };
const AVISO = { acao: 'Prévenez l’équipe et les clients par un moyen que l’attaque n’a pas touché.', porque: 'Les gens qui savent ce qui s’est passé ne paient pas de fausse facture, et ils vous attendent.', vai: 'avisos' };
const HOJE = [
  { acao: 'Publiez la page de secours.', porque: 'Une page simple dit que vous êtes toujours là et comment vous joindre.', vai: 'pagina' },
  { acao: 'Créez un moyen de contact provisoire, sur un appareil sain et avec de nouveaux mots de passe.', porque: 'L’ancien est peut-être aux mains de l’attaquant.' },
  { acao: 'Si vous avez une assurance, prévenez-la avant de toucher aux machines.', porque: 'Le contrat peut l’exiger.' },
  { acao: 'Portez aussi plainte à la police, et gardez le numéro.', porque: 'La banque, l’assurance et les plateformes le demandent souvent.' },
  { acao: 'Si des données de personnes ont pu fuiter, vérifiez aujourd’hui le délai pour prévenir.', porque: 'La loi ne donne souvent que quelques jours. Parlez à la personne qui s’en occupe chez vous.', contato: 'dados' }];
const TRES = [
  { acao: 'Recommencez à prendre des commandes dans un nouveau tableau, sur un appareil sain.', porque: 'Retapez seulement le nécessaire. Ne copiez aucun fichier de la machine touchée.' },
  { acao: 'Faites venir un service informatique de confiance pour trouver par où l’attaque est entrée.', porque: 'Tout rallumer avant cela peut faire revenir l’attaque.' },
  { acao: 'Testez la sauvegarde sur un appareil à part.', porque: 'Une sauvegarde jamais testée peut ne pas s’ouvrir.' },
  { acao: 'Signalez l’attaque au service qui s’en occupe dans votre pays.', porque: 'Il rassemble les cas et peut vous conseiller. Mettez de côté les traces, avec la date et l’heure.', contato: 'incidente' }];
const t = (nome, hora, hoje = [], tres = []) => ({ nome, hora: [...hora, REDE, AVISO, BANCO, CONTAS, RESGATE], hoje: [...hoje, ...HOJE], tres: [...tres, ...TRES] });
export const TIPOS = {
  saude: t('Hôpital, clinique ou cabinet', [
    { acao: 'D’abord, les patients. Lancez votre plan de secours et passez au papier.', porque: 'Les soins n’attendent pas le système : noms, allergies, médicaments et horaires sous la main, vérifiés par deux personnes.' },
    { acao: 'Prévenez le service d’urgence qui vous envoie des patients et les établissements voisins.', porque: 'Ils doivent savoir ce que vous pouvez recevoir maintenant, et ce que vous ne pouvez pas.' }],
    [{ acao: 'Appelez les personnes qui ont un examen ou une opération aujourd’hui ou demain.', porque: 'L’agenda papier et la mémoire de l’équipe aident à refaire la liste.' }]),
  escola: t('École, crèche ou centre de cours', [
    { acao: 'Notez sur papier les arrivées et les départs : qui peut venir chercher chaque élève.', porque: 'La sécurité des enfants passe avant les notes et avant le système.' }],
    [{ acao: 'Prévenez les familles par un mot sur papier et par le moyen qu’elles connaissent déjà.', porque: 'Un nouveau numéro, tout seul, ressemble à une arnaque.' }], [{ acao: 'Refaites sur papier la liste de présence et les contacts, classe par classe.', porque: 'C’est la base pour que tout reprenne, sans dépendre de la machine touchée.' }]),
  comercio: t('Magasin, restaurant ou livraison', [
    { acao: 'Continuez à vendre sur papier : commande, montant, nom et téléphone.', porque: 'Une feuille par commande garde la porte ouverte aujourd’hui.' },
    { acao: 'N’encaissez que par votre terminal de paiement ou par l’application officielle de la banque.', porque: 'Et sur un appareil que l’attaque n’a pas touché.' }], [], [{ acao: 'Comptez le stock de ce qui se vend le plus.', porque: 'Dix articles bien comptés suffisent pour vendre sans se tromper.' }]),
  servico: t('Bureau, atelier, salon ou service', [
    { acao: 'Refaites sur papier l’agenda d’aujourd’hui et de demain.', porque: 'Le téléphone, les reçus et la mémoire de l’équipe aident.' }], [{ acao: 'Voyez avec votre comptable les paiements de cette semaine.', porque: 'Les salaires et les impôts ont une date. Votre comptable a une copie d’une partie des données.' }]),
  publico: t('Association, ONG ou service public', [
    { acao: 'Continuez à recevoir les gens sur place, avec un formulaire papier.', porque: 'Les gens qui dépendent de vous ne doivent pas trouver porte close.' },
    { acao: 'Faites la liste des personnes en danger si votre aide s’arrête, et appelez-les en premier.', porque: 'Tout le monde ne peut pas attendre le retour du système.' }])
};
export const ETAPAS = { hora: 'Première heure', hoje: 'Dans la journée', tres: 'D’ici le troisième jour' };
export const MOCHILA = [
  ['papel', 'Une liste de contacts sur papier', 'Banque, comptable, assurance, service informatique, fournisseurs et dix clients. Une feuille prête à imprimer se trouve plus bas.'],
  ['copia', 'Une copie des données hors du réseau', 'Un disque qui reste débranché. Tous les trois mois, vérifiez qu’il s’ouvre.'],
  ['etapas', 'La vérification en deux étapes sur les comptes principaux', 'E-mail, banque, messagerie et réseaux sociaux. Gardez les codes de récupération sur papier.'],
  ['dominio', 'L’adresse du site au nom de l’entreprise', 'Avec un accès pour vous, pas seulement pour la personne qui a fait le site.'],
  ['pagina', 'La page de secours prête', 'Faites-la maintenant, au calme, et gardez le fichier hors du réseau.'],
  ['avisos', 'Les messages déjà écrits', 'Pour les clients, les fournisseurs et l’équipe.'],
  ['pessoas', 'Qui décide et qui remplace', 'Deux noms pour parler à la banque et deux pour parler au public.'],
  ['ensaio', 'Un exercice de 30 minutes', '« Demain, rien ne s’allume. » Chaque personne dit ce qu’elle ferait. Notez ce qui a manqué.']
];
