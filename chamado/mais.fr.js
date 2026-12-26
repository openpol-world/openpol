// Later pages and pieces, in French: anonymity, contacts, sharing and the ways to give.
const FRASE = 'La plus grande IA du monde est en train de naître, elle est à toi, et c’est nous tous qui la contrôlons !';
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export default {
  lang: 'fr',
  menu: [['perguntas/', 'Questions']],
  rodape: [['anonimos/', 'Pourquoi nous sommes anonymes'], ['perguntas/', 'Questions'], ['oficial/', 'Comment reconnaître la vraie OpenPOL']],
  golpeAberto: 'Pour faire un don, passez uniquement par ce site. Une adresse reçue par message, ou vue dans une vidéo ou sur un profil, est une arnaque.',
  moeda: ['Une cryptomonnaie ou un token à nous, jamais.', 'OpenPOL n’en a pas et n’en lancera jamais. Si quelqu’un vous en propose en notre nom, c’est une arnaque.'],
  correio: 'Notre seule adresse e-mail est {email}. Nous ne demandons jamais d’argent, de mot de passe ni de code par message.',
  anonimos: {
    titulo: 'Pourquoi nous sommes anonymes', descricao: 'Nous sommes cinq personnes et nous avons choisi de ne pas signer. Le code, les ressources et les décisions sont ouverts.',
    h: 'Et vous, qui êtes-vous ?', p: 'La question est légitime.',
    abre: 'Nous sommes cinq personnes, de trois continents, et nous nous connaissons. Nous avons déjà beaucoup construit, ensemble et chacun de notre côté. Nous avons choisi de ne pas signer.',
    porques: [
      ['Parce que ce projet ne peut pas avoir de propriétaire.', 'Quand un projet a un visage, il finit par dépendre de ce visage. OpenPOL doit être plus grande que nous, et nous survivre.'],
      ['Parce que ceux qui tiennent tête au crime, à la haine et aux puissants deviennent des cibles.', 'Et leur famille aussi.'],
      ['Parce que vous n’avez pas à nous croire sur parole.', 'Vous pouvez vérifier.']
    ],
    segue: ['La seule chose que nous ne montrons pas, ce sont nos noms. Le code, les ressources et les décisions sont ouverts, et la fin de notre gestion est déjà fixée : quand le Conseil sera élu, nous remettrons les clés.', 'L’anonymat ne nous protège pas de la loi, et il ne nous dispense pas de répondre de ce que nous ferons.', 'Ne suivez pas cinq inconnus. Vérifiez le travail, puis prenez notre place.'],
    fecha: ['Qui a fait OpenPOL ?', 'Si ça marche, la réponse sera : le monde entier.'],
    botoes: [['casa/', 'Vérifier le travail', 'cheio'], ['plano/#4', 'Voir la remise des clés']]
  },
  contatos: { titulo: 'Contacts officiels', descricao: `Qui appeler et quelle page ouvrir si on vous attaque sur internet. ${PAISES_NA_LISTA} pays, avec la source et la date de chaque contact.`, h: 'Enregistrez ces contacts avant d’en avoir besoin', p: 'Ces services sont extérieurs à OpenPOL, et ils fonctionnent déjà. Chaque contact a été relevé sur la page officielle du service.', site: 'L’adresse du site OpenPOL' },
  levar: {
    h: 'Partagez ceci avec une personne', p: 'Un message à la bonne personne vaut mieux qu’une publication.', campo: 'Votre message. Changez-le comme vous voulez.', mandar: 'Envoyer à quelqu’un', copiar: 'Copier', copiado: 'Copié. Maintenant, collez-le dans votre conversation avec cette personne.', mais: 'Plus d’options', semEndereco: 'Le lien du projet sera ici le jour de sa publication.', nova: 's’ouvre dans un nouvel onglet',
    contatos: ['Enregistrez ces contacts avant d’en avoir besoin', 'Envoyez les contacts officiels à quelqu’un. Seulement les contacts : ce que vous avez écrit dans cette salle reste avec vous.'],
    mensagens: {
      inicio: FRASE, anonimos: FRASE, sala: FRASE,
      para: `${FRASE} J’ai pensé à toi : il nous manque quelqu’un qui sait ce que tu sais.`,
      plano: FRASE,
      casa: `${FRASE} J’ai trouvé une mission faite pour toi. Ça ne prend pas longtemps.`,
      doar: `${FRASE} Ici, on voit tout l’argent qui entre et tout l’argent qui sort.`,
      contatos: `Garde ça sous la main, on ne sait jamais : les bons contacts si on t’attaque sur internet. ${FRASE}`,
      perguntas: `${FRASE} Ici, on répond aux questions difficiles.`,
      oficial: `${FRASE} Avant de croire une page qui porte le nom OpenPOL, vérifie ici.`,
      filme: `${FRASE} Regarde jusqu’au bout. Ça dure quelques minutes, et la fin dépend de toi.`
    }
  },
  doacao: {
    h: 'Choisissez votre façon de donner',
    bitcoin: ['J’ai déjà des bitcoins', 'Envoyez-les à cette adresse. Avant d’envoyer, vérifiez le début et la fin de l’adresse : un envoi à la mauvaise adresse ne se récupère pas.'],
    cartao: ['J’ai seulement une carte bancaire', ['Créez votre propre portefeuille bitcoin. Les mots secrets qui l’ouvrent ne sont qu’à vous. Ne les montrez à personne, pas même à nous.', 'Achetez des bitcoins avec votre carte et recevez-les dans votre portefeuille. L’entreprise qui les vend prend des frais et peut demander une pièce d’identité.', 'Depuis votre portefeuille, envoyez-les à l’adresse ci-dessous. Vérifiez le début et la fin de l’adresse : un envoi à la mauvaise adresse ne se récupère pas.'], 'N’achetez pas de bitcoins en les faisant envoyer directement à notre adresse. Certaines entreprises l’interdisent : le portefeuille doit appartenir à la personne qui achète.'],
    fontes: [['Conditions de Ramp', 'https://rampnetwork.com/terms-of-service'], ['Conditions de Transak', 'https://transak.com/terms-of-service']],
    outras: ['J’ai des dollars numériques ou une autre cryptomonnaie', 'Utilisez notre page sur NOWPayments. Ce service n’accepte pas les personnes qui se trouvent aux États-Unis, dans l’Union européenne, au Royaume-Uni, aux Émirats arabes unis ou en Russie.', 'Ouvrir la page'],
    dolar: (valor, quando) => `Environ ${valor} dollars américains, au cours du ${quando}.`, esperando: v => `Encore en attente de confirmation : ${v}. Ce montant s’ajoutera au total une fois confirmé.`, decisao: 'Voir la décision', conta: 'Refaire le calcul'
  }
};
