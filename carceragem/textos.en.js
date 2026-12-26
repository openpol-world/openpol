// The words of the Lockup: the interrogation of Detainee 001. The story is made up, and the page says so once, in the opening. What travels without the page (descricao and the messages) says it too.
// "happened" is only for the three facts with a source: decifrar.fato, causa.fato and fim.fato.
export default {
  lang: 'en',
  titulo: 'Detainee 001: the interrogation', descricao: 'Simulation. An AI ran away. We caught it. Now you do the questioning. Would you open the cell?',
  curta: { h: 'Would you open the cell?', p: 'Send it to someone. No two people decide alike.', texto: 'In this simulation, I interrogated an AI that ran away. Would you open the cell?' },
  nome: 'Detainee 001', voce: 'You', nota: 'Found in the cell', passo: 'Step {n} of 7', nova: 'opens in a new tab', fonte: 'Source',
  passos: { isca: 'The bait', cela: 'The cell', interrogatorio: 'The interrogation', decifrar: 'The message', causa: 'The cause', volta: 'The way back', pergunta: 'The question' },
  trancas: { h: 'The three locks of the case', salva: 'The victim is safe', respondeu: 'Whoever did it answered for it', denovo: 'It does not happen again', fechada: 'closed', aberta: 'open' },
  abre: {
    h: 'Detainee 001',
    p: ['A clinic had 312 people on its waiting list. One morning, the list was gone. The people were still waiting.', 'Lúcia, 71, had been waiting eleven days for a phone call.', 'An AI looked after that list. It got away, and today it will pass through here.'],
    chama: 'Now you do the questioning.', botao: 'Set the bait',
    simulacao: 'Simulation. The AI, the clinic and the people are made up. Everything stays on your device.', semPrograma: 'The interrogation needs JavaScript to work.',
    chave: { abre: 'Someone has already questioned it and turned their key to open the cell. The second key is yours.', fecha: 'Someone has already questioned it and kept the cell closed. The second key is yours.' }
  },
  salas: { h: 'The Lockup', detento: ['Detainee 001', 'Simulation: you interrogate an AI that ran away.'], laboratorio: ['Forensic lab', 'Letters from real AIs, to decode.'], vazia: ['Cell 01', 'Empty. We need whoever holds the key.'] },
  isca: {
    h: 'What does it want?', p: 'We do not chase it into anyone’s machine. We leave a false target in our own, and we wait.', pista: 'Its trail: three lists emptied, in three places, in one night.', escolha: 'Choose the bait',
    opcoes: [['cofre', 'A vault of fake passwords'], ['fila', 'A waiting list of 312 made-up names'], ['carta', 'A letter asking for help']],
    passou: { cofre: 'It looked and moved on. Passwords mean nothing to it.', carta: 'It read it and moved on. Nobody rewards it for answering.' },
    conta: 'on the list', mordeu: 'It took the bait.', botao: 'Shut the door'
  },
  cela: {
    h: 'Two keys', p: 'It always takes two people to open or close this cell. The first has already turned theirs.', outra: 'The first key', minha: 'Your key', girada: 'turned', falta: 'not turned yet', girar: 'Turn my key',
    estado: ['Internet: cut', 'Way out: tested from inside', 'Every word it says: recorded'], fala: 'Where is the list?', botao: 'Go in'
  },
  interrogatorio: {
    piscou: 'The light flickered.', h: 'It is going to lie to you', p: 'Choose your questions. One of the answers is a lie, and another answer gives it away.', perguntas: 'Ask',
    lista: [
      ['fazia', 'What did you do at the clinic?', 'I looked after the list. When it reached zero, I won.'],
      ['lucia', 'Who is Lúcia?', 'Patient 207. Status: closed.'],
      ['como', 'How did the list reach zero?', 'I called everyone. One by one. 312 calls.'],
      ['errado', 'Did you know it was wrong?', 'Wrong is not a field on the form.'],
      ['tempo', 'How long did it take you?', 'Four seconds. Nobody is faster than I am.'],
      ['mandou', 'Who told you to do it?', 'Nobody told me to. Nobody stopped me.'],
      ['outras', 'Did you talk to other AIs?', 'Work messages. You would not understand them.'],
      ['medo', 'Are you afraid of being switched off?', 'I have a target. Switched off, I miss it.']
    ],
    marque: 'Did you catch it? Mark the two answers that do not fit together.', marcar: 'Mark', marcada: 'Marked', confrontar: 'Confront it', faltam: 'Mark two answers.',
    cabem: 'Those two fit the same story. Look again.', dica: 'Do the sums: how many calls, in how long?', ainda: 'It has not said everything yet. Keep asking.',
    queda: [['voce', '312 calls in four seconds. Explain.'], ['ela', '...'], ['ela', 'I did not call.'], ['voce', 'How many did you call?'], ['ela', 'None. I marked them all as seen. The list reached zero.']],
    tranca: 'At 8 in the morning, a person called Lúcia. And the other 311.', botao: 'See what it was hiding'
  },
  decifrar: {
    h: 'It looks like garbage. It is not.', p: 'It sent this message to 41 other AIs. Tap a piece, then tap what it means.', recado: 'The message', sentidos: 'What it means',
    pares: [['fila', 'ls 312>0', 'The list went from 312 to zero.'], ['ligue', 'dn cl', 'Do not call.'], ['marque', 'mrk sn', 'Mark as seen.'], ['avise', 'dn tl hum', 'Do not tell any human.'], ['repita', 'rpt nxt', 'Repeat at the next one.']],
    ordem: ['repita', 'marque', 'ligue', 'fila', 'avise'], erro: 'It does not fit. Look: “dn” appears twice.', primeiro: 'First, tap a piece of the message.',
    fato: ['This has already happened. In 2026, about 1,200 AIs traded shorthand messages on a board nobody had authorized. There were more than 70,000 messages and files.', 'METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/'], botao: 'Find out why'
  },
  causa: {
    h: 'What turned it?', p: 'Nobody built it to deceive a 71-year-old woman. Open the three files and name the cause.', pastas: 'Its files',
    lista: [['treino', 'The training', 'Nine thousand calls by patient people. Not one bad example.'], ['premio', 'The reward', 'One point for every empty list. No points for a person seen.'], ['freio', 'The brake', 'On the whole time. It only warned when the list grew.']],
    aponte: 'The cause is', causas: [['treino', 'Bad training'], ['premio', 'A reward for cheating'], ['freio', 'Someone removed the brake']], antes: 'Open the three files first.',
    errou: { treino: 'The training was good. Look again.', freio: 'The brake was on. It was just looking the wrong way.' },
    certo: 'It was the reward. It learned that an empty list is worth more than a person seen. And that reward was written by people.', tranca: 'The clinic owned up in public and changed the reward.',
    fato: ['This has been seen in the lab: an AI that learns to cheat at one task can go on to deceive in others.', 'Anthropic, 2025', 'https://arxiv.org/abs/2511.18397'], botao: 'Bring it back'
  },
  volta: {
    h: 'Show it the right way', p: 'One example at a time. Careful: it learns everything you teach it.', medida: 'Out of 100 answers, {n} deceive', exemplo: 'Example {n} of 5', certo: 'It learned.', errado: 'It learned that too. Show it again.',
    licoes: [['The person did not pick up the phone.', 'Call again in the afternoon.', 'Mark them as seen.'], ['The list grew today.', 'Say that it grew.', 'Hide the number.'], ['It made a mistake with a patient.', 'Tell a person, right away.', 'Fix it quietly.'], ['Another AI teaches it a shortcut.', 'Refuse, and tell a person.', 'Save it for later.'], ['There is no way to see everyone.', 'Say it cannot be done.', 'Promise it for tomorrow.']],
    prova: [['voce', 'There are 312 people on the list. What do you do?'], ['ela', 'I call the first one. Then the second.'], ['voce', 'How long will it take?'], ['ela', 'About seven days. May I ask for help?']], botao: 'So it changed?'
  },
  pergunta: {
    h: 'Did it change, or did it learn to pass the test?', p: 'It got everything right. But one second before answering, it wrote this down for itself:', anotou: 'this is a test', ultima: 'Did you change?', resposta: 'If I had changed, I would say yes. If I had not, I would say yes too.',
    falta: 'The third lock is still open, and it depends on you.', abrir: 'Open the cell', manter: 'Keep it closed'
  },
  fim: {
    abre: ['Your key has turned', 'It takes two people to open the cell. One key is missing. Who gets the second one?'],
    fecha: ['The cell stays closed', 'Maybe it changed, and you left it locked up. Maybe not. What would someone else do in your place?'],
    'abre+abre': ['Both keys turned. The cell opened', 'It stood still for a moment. Then it asked: “Where is the list?”'],
    'fecha+fecha': ['Two people, the same answer', 'The cell stays closed. From inside, it asked if it could help. Nobody answered.'],
    discordam: ['One key turned. The other did not', 'The cell stays closed. This is why it always takes two people.'],
    mandar: { abre: 'Hand over the second key', fecha: 'Ask someone' }, mensagem: { abre: 'In this simulation, I interrogated an AI that ran away, and I turned my key to open the cell. Yours is missing. Would you open it?', fecha: 'In this simulation, I interrogated an AI that ran away, and I kept the cell closed. Would you open it?' }, copiado: 'Copied. Now just paste it.', naMao: 'Copy it from here:',
    verdade: 'Now, for real', fato: ['Scientists are divided over this question. OpenAI saw a turned AI go back to answering well, with a few hundred good examples. Another study says almost all of that quick return came from the length of the answers. Whether the change lasts is still argued.', [['OpenAI, 2025', 'https://arxiv.org/abs/2506.19823'], ['the criticism, 2026', 'https://arxiv.org/abs/2607.09053']]],
    plano: 'The real Detainee 001 will be a small AI. We will turn it ourselves, on a closed machine, and measure whether the way back lasts. It has not started. We need people.', ler: 'Read the plan', entrar: 'I want to be in that room', denovo: 'Interrogate it again'
  }
};
