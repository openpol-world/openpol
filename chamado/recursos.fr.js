// What this house costs, where the AI starts, what each person risks, who is here and the help button, in French.
export default {
  lang: 'fr',
  sos: 'SOS, demander de l’aide. Démonstration',
  pedimos: { h: 'Une plateforme comme celle-ci a un coût, en travail humain et en matériel. Les deux pèsent lourd.', p: 'C’est pourquoi nous demandons les deux ensemble, dès le premier jour.', botao: 'Voir ce que ça coûte' },
  maquina: 'Prêter une machine ou des crédits de calcul sera possible quand il y aura un premier entraînement de l’IA. D’ici là, dites sur GitHub ce que vous avez, de façon visible par tous : cela aide à prévoir, mais n’ajoute pas encore d’heures.',
  primeiro: { p: 'Premier pas : brancher un modèle ouvert et publier sa note à notre examen.', botao: 'Voir la mission' },
  base: { h: 'D’où part notre IA', p: ['Nous commençons avec un modèle ouvert de 2 800 milliards de paramètres, créé par une entreprise, Moonshot AI.', 'En parallèle, nous allons entraîner notre propre IA à partir de zéro, en commençant petit.', 'Le Réseau, les agents du monde entier, vote à chaque étape.'], fonte: ['Fiche officielle du modèle', 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro'] },
  quem: { h: 'Qui est là', p: 'De vraies personnes, sous le pseudo que chacune a choisi.', recado: q => `Message du ${q}` },
  pais: { p: 'Un seul contact aide déjà. C’est une mission de quelques minutes : trouver le numéro sur la page officielle, puis noter la source et la date.', relogio: 'Le pays est déduit de l’horloge et de la langue de votre appareil. Votre choix y reste.', botao: 'Voir la mission' },
  fila: { h: 'Qui reçoit de l’aide en premier', p: ['L’ordre de passage suit la gravité : d’abord les personnes en danger de mort et les enfants, puis les attaques en cours, puis le reste. À gravité égale, c’est l’ordre d’arrivée qui compte.', 'Un don ne fait passer personne avant les autres.', 'Une entreprise qui a besoin de garanties peut faire tourner sa propre copie, sur ses propres machines.', 'Une entreprise qui donne augmente la capacité pour tout le monde.'] },
  semSaida: 'Rien n’est encore sorti du coffre.',
  outraMoeda: { botao: 'Donner une autre cryptomonnaie', aviso: 'Ce cadre appartient à NOWPayments. Quand vous l’ouvrez, ce service sait que vous avez visité cette page. Le don passe d’abord par le compte d’OpenPOL chez NOWPayments. Ce que vous pouvez vérifier dans le registre public, c’est son arrivée dans le coffre.', minimo: 'Le minimum est d’environ 13 dollars, et il varie. NOWPayments prend des frais de 1 %, d’après sa page de tarifs.', onde: 'Ce service n’accepte pas les personnes qui se trouvent aux États-Unis, dans l’Union européenne, au Royaume-Uni, aux Émirats arabes unis ou en Russie.',
    ingles: 'Le cadre est fourni par ce service, et il est en anglais.', endereco: 'L’adresse qui s’affiche ici appartient à NOWPayments et ne sert que pour ce don. L’argent passe d’abord par le compte d’OpenPOL chez ce service, puis part vers notre coffre.', titulo: 'Cadre de don de NOWPayments' },
  custo: {
    h: 'Ce que coûte notre IA', p: 'Cinq paliers, de ce qu’on peut déjà faire au plus difficile.', selo: 'Notre estimation', colunas: ['Palier', 'Machines', 'Argent'],
    degraus: [
      ['Donner nos règles à une IA', 'Un modèle ouvert travaille avec nos règles. Il est loué auprès d’un service qui le fait déjà tourner.', 'Aucune à nous', v => `${v} dollars par cas`],
      ['Spécialiser une petite IA', 'Un petit modèle ouvert étudie les arnaques et l’accueil des personnes attaquées.', '8 cartes graphiques pendant 10 heures', v => `${v} dollars par session d’entraînement`],
      ['Ajuster la grande', 'Le modèle de 2 800 milliards de paramètres apprend notre travail.', '16 cartes graphiques, au minimum', v => `${v} dollars par jour d’entraînement`],
      ['Garder la grande allumée', 'Jour et nuit, sur des machines louées seulement pour nous.', '16 cartes graphiques, au minimum', (a, b) => `${a} à ${b} dollars par mois`],
      ['Entraîner la nôtre à partir de zéro', 'Avec 72 milliards de paramètres, la taille d’une IA déjà entraînée en groupe, par internet. Notre première sera petite et coûtera moins cher.', '135 cartes graphiques pendant 54 jours', (a, b) => `${a} à ${b} dollars`]
    ],
    abrir: 'Voir le calcul complet', conta: [
      ['Donner nos règles à une IA', 'Le calcul par cas est juste en dessous, dans « Ce que coûte la protection d’une personne ».'],
      ['Spécialiser une petite IA', '8 cartes × 10 heures × 11 dollars par heure. C’est le prix que nous avons relevé pour ajuster le grand modèle. L’appliquer à un petit est une supposition de notre part.'],
      ['Ajuster la grande', '16 cartes × 24 heures × 11 dollars par heure. Le nombre de cartes est une supposition : rien que pour stocker le modèle, il faut 1,4 téraoctet, et nous avons doublé pour pouvoir travailler.'],
      ['Garder la grande allumée', '16 cartes × 730 heures, entre 5,14 et 8,81 dollars par heure.'],
      ['Entraîner la nôtre à partir de zéro', '110 000 pas d’entraînement, 30 par cycle, 21 minutes par cycle, avec 17 groupes de 8 cartes en moyenne, entre 5,29 et 8,81 dollars par heure. Le total ne figure pas dans l’étude : le calcul est de nous.']
    ],
    nota: 'Ces montants couvrent seulement les machines, sans compter le travail des gens, les données ni les essais ratés. Nous n’avons rien testé de tout cela. Les prix datent du 24 décembre 2026 et changent chaque semaine.',
    fontes: [['Location de cartes graphiques', 'https://singularityresearchfund.com/gpu-prices'], ['Ajustement du grand modèle', 'https://explainx.ai/blog/kimi-k3-1-pro-together-ai-api-2-10-pricing-lora-b200-job-cost-december-2026'], ['Entraînement en groupe par internet', 'https://arxiv.org/html/2603.08163v2']]
  }
};
