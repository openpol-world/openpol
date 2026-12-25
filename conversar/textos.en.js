// AI conversation sentences, in English. What is said leaves the device: never write "stays only on this device" in this file.
export default {
  convite: { botao: 'Talk now', frase: 'An AI listens to you and shows who can help. It is not a person, and the conversation leaves this device.' },
  faixa: 'You are talking to an AI. OpenPOL does not take cases yet.',
  falar: 'Speak', escrever: 'Write', perigo: 'I’m in danger now', voltar: 'Back', delegacia: 'Go to the OpenPOL Station',
  abrindo: 'Checking if the conversation is open. If you are in danger, call now.',
  aceite: {
    titulo: 'You are about to talk to an AI, not to a person.',
    itens: [
      'OpenPOL is just being born and does not take cases yet.',
      {
        frase: 'What you say goes to Anthropic, the company that makes the AI Claude. The company keeps it for up to 30 days, and for years in some cases. It does not use it to train AI.',
        ver: 'See how long',
        prazos: ['If Anthropic’s safety system flags the conversation, the company keeps the conversation for up to 2 years, and the safety score, without the conversation, for up to 7.', 'The company may keep this data longer if the law requires it or to fight misuse of the service.'],
        pagina: 'Read it on Anthropic’s page'
      },
      'If you use your voice, it may pass through your browser’s company.',
      'Do not say names, ID numbers or passwords.'
    ],
    idade: 'This is for people aged 18 or over.', menor: 'If you are younger, tap here',
    aceita: 'By tapping Speak or Write, you agree to this.', semVoz: 'This browser cannot listen. You can write.'
  },
  oi: 'Hi. I am an AI. Tell me what happened, in your own way.',
  estados: { ouvindo: 'I’m listening', pensando: 'I’m thinking', falando: 'I’m speaking', respondendo: 'I’m replying', escrita: 'You can write', mudo: 'Silent. I can’t hear you.', fim: 'The conversation has ended' },
  voce: 'You', ia: 'AI', antes: 'What was said before',
  demora: 'This is taking a while. If you are in danger, do not wait for me.',
  controles: 'Conversation controls', calar: 'Stop the voice', parar: 'Stop the reply', mudo: 'Mute', ouvir: 'Unmute', apagar: 'Leave and erase',
  caixa: 'Tell me what happened', enviar: 'Send', vazio: 'Write a sentence first.',
  cartao: { passo: 'Do this now', passos: 'What to do, in this order', contatos: 'Who can help', leia: 'It is on your screen:', site: 'open the site with the button' },
  urgente: 'If you are in danger now, call',
  vozDesligada: 'I turned the voice off, so it does not draw attention.', discreta: 'If someone comes, tap Leave quickly.',
  semFala: 'This device has no voice for your language. The reply stays written here.',
  voz: { 'sem-ouvido': 'This browser cannot listen. You can write.', 'sem-licenca': 'The voice was not turned on. You can write.', microfone: 'The microphone is closed for this page. You can write.', lingua: 'This device cannot listen to your language. You can write.', rede: 'I could not hear you, the connection failed. You can write.', silencio: 'I heard nothing for a while. Tap Unmute, or write.' },
  falhas: { fechada: 'The conversation with the AI is closed right now. It will be back later.', demora: 'The reply took too long.', rede: 'The connection failed.', cortada: 'The reply stopped halfway.', recusa: 'The AI could not reply to that.', longa: 'That was too long. Tell it in fewer words.', ritmo: 'Many people are talking right now. Wait a minute.', cheia: 'Many people are talking right now. Wait a minute.', limite: 'The conversation reached its maximum size.', encerrada: 'This conversation has already ended.', outra: 'The AI did not reply.' },
  rede: 'These contacts still work:', tentar: 'Try again', recomecar: 'Start another conversation',
  crianca: 'The conversation with the AI ends here, with care. From now on, real people help you:',
  menor: 'I’m glad you came', menorFrase: 'The AI is only for adults, but there are real people who can listen to you. You did nothing wrong.',
  ligue: 'Call now', ligueFrase: 'The people who answer are from outside OpenPOL.',
  saiu: { titulo: 'Erased from this screen', frase: 'The conversation is no longer on this screen, and OpenPOL kept nothing. What was already sent may stay with Anthropic for up to 30 days, and for years in some cases. The browser still remembers that you opened this page.' }
};
