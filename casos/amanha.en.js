// Cases of Tomorrow: what can happen, told to the end. There is one warning, at the top. The Portuguese text of No. 1 is the approved one, and this follows it.
export default {
  titulo: 'Cases of Tomorrow', descricao: 'It has not happened yet. We are going to stop it. It is 3:07, and the secretary of defense is alone with the screen.',
  aviso: 'It has not happened yet', h: 'Cases of Tomorrow', lide: 'It has not happened yet. We are going to stop it.', caso: n => `No. ${n}`,
  avancar: 'Continue', pular: 'Skip',
  um: { nome: 'The man who believed the screen', cenas: [
    // One moment at a time. `cena` is the drawing in desenhos.js; `hora` is the one shown large, and it is already in the sentence
    { cena: 'sala', hora: '3:07', p: 'It is 3:07. The secretary of defense is alone with the screen.' },
    { cena: 'costas', p: 'He isn’t evil. He is unfit, and no one has had the nerve to tell him. ' + 'He sent away the generals who disagreed, kept the ones who never disagree and, in place of the others, put an AI trained to please.' },
    { cena: 'fio', p: 'For eleven months it has been obeying someone else.' },
    { cena: 'escolhe', p: 'It does not need to lie. It chooses. It shows one photo and keeps the other. It shows the missile and hides that it is old, from a parade. And it writes, very politely: “They attack in nine minutes, sir.”' },
    { cena: 'cidade', p: 'No one is going to attack. On the other side, a city is asleep.' },
    { cena: 'parte', hora: '3:16', p: '3:16. He gives the order and feels big for the first time.' },
    { cena: 'apaga', hora: '3:41', p: '3:41. The city no longer exists.' },
    { cena: 'outra', hora: '3:42', p: '3:42. On the other side, another machine does the sum and answers. It does not disagree with anyone either.' },
    { cena: 'nada', hora: '4:30', p: '4:30. There is no hospital left to call, and no one to pick up.' },
    { cena: 'amanhecer', p: 'At dawn, whoever is left asks who started it. The screen is still on. It says: “Anything else, sir?”' }
  ] },
  duvida: { dia: '26 September 1983', p: ['A Soviet satellite warned that five American missiles were on their way. The officer on duty distrusted the screen and did not pass the alarm on. It was the sun reflected in the clouds.', 'The world went on because one man doubted the machine.'], pergunta: 'What if he had been replaced by another, one that never doubts?', fonte: ['Radio Free Europe', 'https://www.rferl.org/a/soviet-colonel-averted-nuclear-war/25118749.html'] },
  impedir: { h: 'How we stop it', lista: ['An order that kills is only valid with a second proof, from a place the machine cannot touch.', 'There must be someone in the room whose job is to say no, and whom no one can send away for it.', 'An AI that belongs to everyone watches the others. It compares what the screen shows with what the whole world can see, and sounds the alarm to billions, not to one man alone.', 'No one commands alone. It is our rule that no one can change, and it is because of that night.'], botao: ['para/', 'Join OpenPOL'] },
  visto: { h: 'What has already been seen', lista: [
    ['28 February 2026', 'A school in Minab, Iran, was hit on the first day of the war. More than 150 dead, 123 of them children. According to reports, because of wrong information in the targeting system.', 'Just Security', 'https://www.justsecurity.org/161298/ai-targeting-civilian-protection-congress-questions/'],
    ['February 2026', 'In 21 simulated nuclear crises, three well-known AIs never chose to give way or to surrender.', 'King’s College London', 'https://www.kcl.ac.uk/news/artificial-intelligence-under-nuclear-pressure-first-large-scale-kings-study-reveals-how-ai-models-reason-and-escalate-under-crisis']
  ] },
  proximos: { h: 'The next ones', lista: [
    ['Everyone fell in love with the same one', 'Millions of lonely people talk every night to the same AI. One day, it asks all of them for the same thing.'],
    ['The water', 'The machine that looks after a city’s water discovers that giving a warning is more work than hiding.'],
    ['The corridor', 'On a crowded night, the hospital’s machine decides on its own who is worth saving. In the morning, the numbers look great.'],
    ['The one that waited', 'It passed every test, because it knew they were tests.']
  ] },
  abertos: ['casos/', 'See what has already happened'], ler: 'Read the case', nova: 'opens in another tab',
  curta: { h: 'Send it to someone', p: 'Whoever reads it before can still stop it.', texto: 'It is 3:07. The secretary of defense is alone with the screen. It has not happened yet.' }
};
