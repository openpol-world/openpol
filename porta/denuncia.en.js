// The reporting tab, in English. The Portuguese file rules. All of it is made up. Only the words live here; the rest is in denuncia.js.
// "Report" is the word of someone who warns and protects. Never "inform on", "snitch" or "denounce". Never "disappear" or "vanish" about the person: it may sound like a threat.
// No line says that we received, filed or sent anything. No line accuses a person or promises anonymity.
export default {
  sigla: 'en', aba: 'Report a crime', sos: 'I saw a crime and want to report it',
  abre: { titulo: 'What did you see?', frase: 'Nobody knows who spoke up. What was said remains.', exemplos: 'Tap an example and see' },
  aviso: 'This is a simulation. No report is made here.', hoje: 'I want to report today', nota: 'What you write here does not leave your device.',
  etapas: ['Your story', 'No face', 'The photo loses its trail', 'Fact and opinion', 'The pattern shows', 'The seal', 'It reaches those who can act'],
  antes: { perigo: 'If someone is in danger now, call right away. The simulation can wait.', agora: 'It is real, and it is now', ver: 'See the simulation' },
  ia: {
    intro: 'I will show you with a made-up story. It is a simulation, and nothing you write leaves your device.',
    some: 'Now look at the center. Your face no longer shows, and you blend in with everyone. Nobody can tell which one is you.',
    voz: n => `One story is a voice. These ${n} are a pattern.`,
    meio: 'That stayed on your device only. The simulation goes on.',
    entregar: 'The story is ready, with nothing that leads to you. In the simulation, may I hand it over?', pode: 'Yes, hand it over', ler: 'Read it first', nao: 'Not now', semSim: 'Without your yes, nothing goes anywhere.',
    todos: 'Nobody knows which of them is you. So the Watch looks after everyone.'
  },
  tirou: { titulo: 'The story', texto: (l, fato) => `Taken out: ${l}. The fact stayed: ${fato}` },
  sai: { nome: 'the name', trabalho: 'the job', lugar: 'the place', jeito: 'the way of speaking' }, tiras: { nome: 'name', trabalho: 'job', lugar: 'place', jeito: 'way of speaking' },
  foto: { titulo: 'Forensics', texto: 'Took the place, the time and the device out of the photo. The picture looks the same.', etiquetas: ['Place', 'Time', 'Device'] },
  separa: { fato: 'Checks out', nao: 'Not confirmed', opiniao: 'Only opinion', regra: 'A report is not proof. Nobody is guilty because someone said so.' },
  relatos: n => n === 1 ? 'story' : 'stories',
  lacre: { titulo: 'Sealed story', texto: c => `This is your example code: ${c}. It opens the answer and does not say who you are.`, guarde: 'Only the code. No name.' },
  volta: { titulo: 'You come back with the code', olho: 'The answer' },
  fim: { titulo: 'This is how it will work.', verdade: 'This was a simulation. No report was made, and nothing you wrote left your device.', outro: 'See another example', ajudar: 'Help build it' },
  canais: {
    titulo: 'To report today', frase: 'These official channels are the ones that take reports. Each has its own rules. Check first whether it asks for your name.', ver: 'See the simulation', agora: 'It is happening now',
    lugar: 'Your state or region', escolha: 'Choose to see the channel', outros: 'Work and animals', golpe: 'Online scams', violencia: 'Violence or discrimination'
  },
  mais: {
    trabalho: { quando: 'The company breaks labor rules', nome: 'Labor report, to Brazil’s Labor Inspection', como: 'It needs a gov.br account, in your name. The page says your details are kept confidential during the inspection. It is not anonymous, and you cannot follow the case there.' },
    'trabalho-escravo': { quando: 'People trapped at work, or treated as slaves', nome: 'Ipê System, from Brazil’s Labor Inspection', como: 'The government page says you do not need to say who you are.' },
    animais: { quando: 'A mistreated animal', nome: 'Police station', contato: 'The police station closest to you', como: 'If it is happening now, call 190. Ask if you can tell it without giving your name: the rule changes in each state.' }
  },
  chega: {
    policia: ['Police', n => `The police read the fact and the pattern of the ${n} stories. Your name is not there, because nobody has it.`],
    rio: ['Environmental agency', n => `The agency reads the fact and the pattern of the ${n} stories. Your name is not there, because nobody has it.`],
    trabalho: ['Labor inspectors', n => `The inspectors read the fact and the pattern of the ${n} stories. Your name is not there, because nobody has it.`],
    animal: ['Animal protection', n => `Animal protection reads the fact and the pattern of the ${n} stories. Your name is not there, because nobody has it.`]
  },
  toques: { golpe: 'I know about a scam', crime: 'I saw a crime', ameaca: 'Someone is being threatened', trabalho: 'Something is wrong at my job', animal: 'An animal is being mistreated' },
  le: [['animal', /\banimals?\b|\bdogs?\b|\bpupp|\bcats?\b|\bkitten|\bhorses?\b|\bbirds?\b/], ['ameaca', /threat|extort|blackmail|intimidat/], ['golpe', /scam|fraud|\bfake\b|credit card|phishing|pyramid|swindl/], ['trabalho', /\bwork|\bjob\b|\bboss\b|company|employer|factory|warehouse|wages|salary|harass/]],
  casos: {
    golpe: {
      relato: 'This is {nome:Nora}, {trabalho:a cashier} on {lugar:Bramble Lane}. {jeito:Now listen to this!} ', fato: 'Every Friday, someone calls the older folks here and asks for their card PIN.',
      separa: ['The callers ask for the PIN.', 'They always call at 10 o’clock.', 'It is someone who lives here.'], detetive: 'Compared the story with public warnings. The call checks out. The time does not.',
      inteligencia: 'The same request, in the same words, in 6 towns.', resposta: 'The lines were blocked. The older people in the area heard about it before the next Friday.' },
    crime: {
      relato: 'My name is {nome:Sam}, I am {trabalho:a night guard} on {lugar:Old Mill Road}. {jeito:Saw it with my own two eyes!} ', fato: 'Before dawn, trucks dump poison in the river.',
      separa: ['The water changes color before dawn.', 'It happens every night.', 'Everybody knows and keeps quiet.'], detetive: 'Compared the story with public images of the river. The color of the water checks out on 2 nights, not on all.',
      inteligencia: 'The same stain, down the river, told by people who fish, farm and live nearby.', resposta: 'The dumping stopped. The river is being cleaned, and the families got safe water.' },
    ameaca: {
      relato: 'I’m {nome:Rosie}, {trabalho:a seamstress} from {lugar:the blue building}. {jeito:Oh my goodness!} ', fato: 'They leave notes on my neighbor’s door: "Pay up, or you’ll be sorry."',
      separa: ['There are 3 notes with the same line.', 'Someone watches the window.', 'I know who did it.'], detetive: 'Read the 3 notes. The line checks out. The rest does not yet, and nobody was accused.',
      inteligencia: 'The same line, with the same spelling mistake, in 5 neighborhoods.', resposta: 'Your neighbor is not alone anymore. Trained people are looking after her, and the notes stopped.' },
    trabalho: {
      relato: 'I’m {nome:Theo}, {trabalho:from packing}, on {lugar:Jasmine Road}. {jeito:I’m telling you, man!} ', fato: 'The emergency exit is chained shut during the shift.',
      separa: ['The exit is locked during the shift.', 'It has been a year now.', 'They don’t care about anybody.'], detetive: 'Compared the photo with the safety rules. The chain checks out. The length of time does not yet.',
      inteligencia: 'The same chain, at the same hours, in 9 workplaces.', resposta: 'The chains came off all 9 doors. Today, everyone who goes in can get out.' },
    animal: {
      relato: 'This is {nome:Ellen}, {trabalho:the mail carrier} for {lugar:Bandstand Square}. {jeito:Oh, those poor things!} ', fato: 'There are dogs tied up in the sun, with no water, in a backyard.',
      separa: ['There are dogs in the sun, with no water.', 'There are more than thirty.', 'Those people have no heart.'], detetive: 'Looked at the photo. The sun and the lack of water check out. It shows 11 dogs, not thirty.',
      inteligencia: 'The same backyard shows up behind puppy ads in 4 towns.', resposta: 'The 11 dogs are out of there. They are drinking water now, in the shade.' }
  }
};
