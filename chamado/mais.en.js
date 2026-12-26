// Pages and pieces that came later: anonymity, contacts, sharing and the ways to give.
const FRASE = 'The world’s greatest AI is being born, it is yours, and all of us are in control!';
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export default {
  lang: 'en',
  menu: [['perguntas/', 'Questions']],
  rodape: [['anonimos/', 'Why we are anonymous'], ['perguntas/', 'Questions'], ['oficial/', 'How to know it is really OpenPOL']],
  golpeAberto: 'Give only from this site. An address that reaches you by message, video or profile is a scam.',
  moeda: ['No coin or token of our own, ever.', 'OpenPOL has none and will never issue one. If someone offers you one in our name, it is a scam.'],
  correio: 'Our only email is {email}. We never ask for money, a password or a code by message.',
  anonimos: {
    titulo: 'Why we are anonymous', descricao: 'We are five people, and we chose not to sign. The code, the resources and the decisions are open.',
    h: 'Who are you?', p: 'It is a fair question.',
    abre: 'We are five people, from three continents, and we know one another. We have built a lot, together and apart. We chose not to sign.',
    porques: [
      ['Because this cannot have an owner.', 'When a project has a face, it comes to depend on that face. OpenPOL needs to be bigger than us, and to outlive us.'],
      ['Because whoever stands up to crime, hatred and power becomes a target.', 'And so does their family.'],
      ['Because you do not need to believe us.', 'You can check.']
    ],
    segue: ['The only thing we do not show is our names. The code, the resources and the decisions are open, and our time in charge has an end already set: when the Council is elected, we hand over the keys.', 'Being anonymous does not protect us from the law, or from answering for what we do.', 'Do not follow five strangers. Check the work, and then take our place.'],
    fecha: ['Who made OpenPOL?', 'If it works, the answer will be: the world.'],
    botoes: [['casa/', 'Check the work', 'cheio'], ['plano/#4', 'See the handover of the keys']]
  },
  contatos: { titulo: 'Official contacts', descricao: `Who to call and what to open if someone attacks you online. ${PAISES_NA_LISTA} countries, with the source and the date of each contact.`, h: 'Save this before you need it', p: 'These services are outside OpenPOL, and they already work. Each contact was read on its official page.', site: 'The OpenPOL web address' },
  levar: {
    h: 'Take this to one person', p: 'A message to the right person is worth more than a post.', campo: 'Your message. Change it as you like.', mandar: 'Send to someone', copiar: 'Copy', copiado: 'Copied. Now paste it in your chat with that person.', mais: 'More', semEndereco: 'The address goes here on the day the project is published.', nova: 'opens in a new tab',
    contatos: ['Save this before you need it', 'Send the official contacts to someone. Only those: what you wrote in this room stays with you.'],
    mensagens: {
      inicio: FRASE, anonimos: FRASE, sala: FRASE,
      para: `${FRASE} I thought of you: it needs someone who knows what you know.`,
      plano: FRASE,
      casa: `${FRASE} I found a mission that is so you. It does not take long.`,
      doar: `${FRASE} Here you can see everything that comes in and everything that goes out.`,
      contatos: `Save this before you need it: the right contacts if someone attacks you online. ${FRASE}`,
      perguntas: `${FRASE} The hard questions are answered here.`,
      oficial: `${FRASE} Before you trust any page with the name OpenPOL, check here.`,
      filme: `${FRASE} Watch it to the end. It takes a few minutes, and the last part is up to you.`
    }
  },
  doacao: {
    h: 'Choose your way',
    bitcoin: ['I have bitcoin', 'Send it to this address. Check how it starts and how it ends before you send: a wrong transfer does not come back.'],
    cartao: ['I only have a card', ['Create your own bitcoin wallet. Its secret words are yours alone. Do not show them to anyone, not even to us.', 'Buy bitcoin with your card, into your own wallet. The company that sells it charges a fee and may ask for an ID.', 'From your wallet, send it to the address below. Check how it starts and how it ends: a wrong transfer does not come back.'], 'Do not buy straight into our address. Some companies forbid it: the wallet has to belong to the person buying.'],
    fontes: [['Ramp’s terms', 'https://rampnetwork.com/terms-of-service'], ['Transak’s terms', 'https://transak.com/terms-of-service']],
    outras: ['I have digital dollars or another currency', 'Use our page on NOWPayments. It does not serve people in the United States, the European Union, the United Kingdom, the United Arab Emirates or Russia.', 'Open the page'],
    dolar: (valor, quando) => `About US$ ${valor}, at the rate of ${quando}.`, esperando: v => `Still confirming: ${v}. It joins the total only afterwards.`, decisao: 'See the decision', conta: 'Redo the sums'
  }
};
