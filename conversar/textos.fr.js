// AI conversation sentences, in French. What is said leaves the device: never write "stays only on this device" in this file.
export default {
  convite: { botao: 'Parler maintenant', frase: 'Une IA vous écoute et vous montre qui peut aider. Ce n’est pas une personne, et la conversation quitte cet appareil.' },
  faixa: 'Vous parlez à une IA. OpenPOL ne prend pas encore de vrais cas.',
  falar: 'Parler', escrever: 'Écrire', perigo: 'Danger immédiat', voltar: 'Retour', delegacia: 'Aller au Commissariat d’OpenPOL',
  abrindo: 'Nous regardons si la conversation est ouverte. En cas de danger, appelez tout de suite.',
  aceite: {
    titulo: 'Vous allez parler à une IA, pas à une personne.',
    itens: [
      'OpenPOL est en train de naître et ne prend pas encore de vrais cas.',
      {
        frase: 'Ce que vous dites va chez Anthropic, l’entreprise qui fait l’IA Claude. Cette entreprise le garde jusqu’à 30 jours, et pendant des années dans certains cas. Elle ne s’en sert pas pour entraîner l’IA.',
        ver: 'Voir les durées',
        prazos: ['Si le système de sécurité d’Anthropic signale la conversation, l’entreprise la garde jusqu’à 2 ans, et le score de sécurité, sans la conversation, jusqu’à 7 ans.', 'L’entreprise peut garder ces données plus longtemps si la loi l’exige ou pour lutter contre les utilisations abusives du service.'],
        pagina: 'Lire sur la page d’Anthropic, en anglais'
      },
      'Si vous utilisez la voix, elle peut passer par l’entreprise de votre navigateur.',
      'Ne donnez ni nom, ni numéro de pièce d’identité, ni mot de passe.'
    ],
    idade: 'C’est réservé aux personnes de 18 ans ou plus.', menor: 'Si vous êtes plus jeune, touchez ici',
    aceita: 'En touchant Parler ou Écrire, vous acceptez cela.', semVoz: 'Ce navigateur ne peut pas écouter. Vous pouvez écrire.'
  },
  oi: 'Bonjour. Je suis une IA. Racontez ce qui s’est passé, à votre façon.',
  estados: { ouvindo: 'Je vous écoute', pensando: 'Je réfléchis', falando: 'Je parle', respondendo: 'Je réponds', escrita: 'Vous pouvez écrire', mudo: 'En silence. Je ne vous entends pas.', fim: 'La conversation est terminée' },
  voce: 'Vous', ia: 'IA', antes: 'Ce qui a déjà été dit',
  demora: 'C’est long. En cas de danger, ne m’attendez pas.',
  controles: 'Commandes de la conversation', calar: 'Arrêter de parler', parar: 'Arrêter la réponse', mudo: 'Couper le micro', ouvir: 'Réactiver l’écoute', apagar: 'Quitter et effacer',
  caixa: 'Racontez ce qui s’est passé', enviar: 'Envoyer', vazio: 'Écrivez d’abord une phrase.',
  cartao: { passo: 'Faites ceci maintenant', passos: 'Quoi faire, dans cet ordre', contatos: 'Qui peut aider', leia: 'C’est sur votre écran :', site: 'ouvrez le site avec le bouton' },
  urgente: 'En cas de danger immédiat, appelez',
  vozDesligada: 'J’ai coupé la voix, pour ne pas attirer l’attention.', discreta: 'Si quelqu’un arrive, touchez Quitter vite.',
  semFala: 'Cet appareil n’a pas de voix pour votre langue. La réponse reste écrite ici.',
  voz: { 'sem-ouvido': 'Ce navigateur ne peut pas écouter. Vous pouvez écrire.', 'sem-licenca': 'La voix n’a pas été activée. Vous pouvez écrire.', microfone: 'Le micro est fermé pour cette page. Vous pouvez écrire.', lingua: 'Cet appareil ne comprend pas votre langue à l’oral. Vous pouvez écrire.', rede: 'Je n’ai pas pu vous entendre, la connexion a échoué. Vous pouvez écrire.', silencio: 'Je n’ai rien entendu pendant un moment. Touchez Réactiver l’écoute, ou écrivez.' },
  falhas: { fechada: 'La conversation avec l’IA est fermée en ce moment. Elle reviendra plus tard.', demora: 'La réponse a mis trop de temps.', rede: 'La connexion a échoué.', cortada: 'La réponse s’est arrêtée au milieu.', recusa: 'L’IA n’a pas pu répondre à cela.', longa: 'C’était trop long. Racontez en moins de mots.', ritmo: 'Beaucoup de gens parlent en ce moment. Attendez une minute.', cheia: 'Beaucoup de gens parlent en ce moment. Attendez une minute.', limite: 'La conversation a atteint sa taille maximale.', encerrada: 'Cette conversation est déjà terminée.', outra: 'L’IA n’a pas répondu.' },
  rede: 'Ces contacts restent valables :', tentar: 'Réessayer', recomecar: 'Commencer une autre conversation',
  crianca: 'La conversation avec l’IA s’arrête ici. Prends bien soin de toi. Maintenant, ce sont de vraies personnes qui aident :',
  menor: 'C’est bien que tu sois là', menorFrase: 'L’IA est réservée aux adultes, mais de vraies personnes peuvent t’écouter. Tu n’as rien fait de mal.',
  ligue: 'Appelez maintenant', ligueFrase: 'Les personnes qui répondent ne font pas partie d’OpenPOL.',
  saiu: { titulo: 'Effacé de cet écran', frase: 'La conversation n’est plus sur cet écran, et OpenPOL n’a rien gardé. Ce qui a déjà été envoyé peut rester chez Anthropic jusqu’à 30 jours, et pendant des années dans certains cas. Le navigateur se souvient encore que vous avez ouvert cette page.' }
};
