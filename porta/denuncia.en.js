// The reporting tab, in English. All of it is made up. Only the words live here; the rest is in denuncia.js.
// "Report" is the word of someone who warns and protects. Never "inform on", "snitch" or "denounce". Never "disappear" or "vanish" about the person: it may sound like a threat.
// A case closes with three locks only: the victim is safe, whoever did it has answered for it, it will not happen again. The one who answers is the one who gave the order and made the money.
// The word simulation is said once, in aviso, before the first tap. After that, the line under the text field says it, always in view. Do not repeat it in the lines.
// No line says that we received, filed or sent anything. No line accuses a person or promises anonymity.
export default {
  sigla: 'en', aba: 'Report a crime', sos: 'I saw a crime and want to report it',
  abre: { titulo: 'What did you see?', frase: 'Nobody knows who spoke up. What was said remains. And no case closes without justice.', exemplos: 'Tap a case. The AI shows how far we go' },
  aviso: 'This is a simulation. No report is made here.', hoje: 'I want to report today', nota: 'What you write here does not leave your device.',
  etapas: ['Your story', 'No face', 'The file loses its trail', 'Fact and opinion', 'The pattern shows', 'The seal', 'It reaches those who can act', 'Who did it', 'Holding them to it', 'Going back'],
  antes: { perigo: 'If someone is in danger now, call right away. The story can wait.', agora: 'It is real, and it is now', ver: 'See the story' },
  ia: {
    intro: 'I will show you with a made-up case. What you wrote does not leave your device.', comeca: 'I will follow this case to the end. There are three locks, and it only closes with all three.',
    some: 'Now look at the center. Your face no longer shows, and you blend in with everyone. Nobody can tell which one is you.',
    voz: n => `One story is a voice. These ${n} are a pattern.`,
    meio: 'That stayed on your device only. The case goes on.',
    entregar: 'The story is ready, with nothing that leads to you. May I hand it over?', pode: 'Yes, hand it over', ler: 'Read it first', nao: 'Not now', semSim: 'Without your yes, nothing goes anywhere.',
    naoPara: 'Most of the time, the story ends here. Ours does not. Someone gave the order.',
    todos: 'Whoever did it will want to know who spoke up. Nobody knows which of them is you. So the Watch looks after everyone.'
  },
  convite: {
    frase: 'Want to see how far we go? I’ll start.', diz: 'I will open a case and follow it all the way to justice. Touch the screen, and I stop.', calmo: 'I open a case and follow it all the way to justice. Just say yes.', sim: 'Go ahead', nao: 'I’ll choose',
    entrega: 'I asked the person who spoke up if I could hand it over. The answer was yes. Without it, nothing would move.', seu: 'It’s your turn now.', segue: 'Go on with this case', outro: 'Choose another'
  },
  trancas: { nomes: ['The victim is safe', 'Whoever did it has answered for it', 'It will not happen again'], gira: ['The first lock turned', 'The second lock turned', 'The third lock turned'], emperra: ['The first lock did not turn', 'The second lock did not turn', 'The third lock did not turn'], faltam: ['The victim is not safe yet', 'Whoever did it has not answered for it yet', 'It can still happen again'] },
  // casa: the same locks at the end of the Station simulations and in the solved example. aberta: the lock that has not turned
  casa: {
    titulo: 'A case closes only with three locks', aberto: 'One lock is still open. The case stays open, and nobody has let go of it.',
    casos: {
      pagamento: { diz: ['The bank returned 1,350 on day 6.', '40 days later, the owners of the 4 fake shops are answering in court. The other 450 came back.', 'One year later, the same account tried to open another shop. It could not.'] },
      'conta-tomada': { diz: ['The account was yours again on day 2.', '50 days later, whoever ran the 13 stolen accounts was found and is answering in court.', 'One year later, the scam tried to return with new words. It was recognized at once.'] },
      chantagem: { diz: ['The threats stopped, and nothing was published.', '60 days later, the owners of the 4 profiles are answering in court, in 2 countries.', '90 days on watch, and then a year. No profile came back.'] },
      'video-falso': { diz: ['The video is down on all 3 platforms.', '45 days later, whoever made the video and whoever paid for it are answering in court.', 'One year later, 2 copies tried to go up. They came down before anyone saw them.'] },
      aparelho: { diz: ['The accounts, the line and the money are still yours.', '70 days later, the buyer of the stolen phones was caught, and is answering for all 6 thefts.', 'One year later, the shop that resold the phones is still closed.'] },
      'odio-coordenado': { aberta: 1, diz: ['The attack stopped, and the community is speaking again.', '7 of the 9 who ran it are answering in court. 2 are left, and the police have the evidence against them.', 'One year later, the network had tried to return 3 times. It fell all 3 times.'] },
      outro: { diz: ['The debt is no longer in your name.', '55 days later, whoever used the 4 names is answering in court.', 'One year later, no new debt. The scam has a name now, and it gets stopped.'] },
      loja: { diz: ['The shop is up, and no order was lost.', '60 days later, whoever rented the machines for the attack is answering in court for all 10 shops.', 'One year later, they tried again. The shop did not even blink.'] },
      agenda: { diz: ['The 412 bookings are back at the salon.', '45 days later, whoever was selling the passwords is answering in court for all 7 businesses.', 'One year later, no outsider has got into the calendar.'] },
      restaurante: { diz: ['The kitchen is receiving orders again.', '50 days later, the fake technician and whoever gave the orders are answering in court.', 'One year later, no restaurant picks up when that call comes.'] },
      arquivos: { aberta: 1, diz: ['The factory is running again, and paid no ransom.', 'The ransom account led to 3 people. They are answering in court. Whoever gave the orders is not, yet.', 'One year later, the factory and its neighbors still keep the door shut to this attack.'] },
      perfil: { diz: ['The profile is yours again, and the customer got the money back.', '40 days later, whoever sent the fake notices is answering in court for all 32 profiles.', 'One year later, the fake notice is recognized before it reaches anyone who sells.'] },
      geral: { diz: ['The business is open again, on its own structure.', '55 days later, whoever stole the password is answering in court for all 9 businesses.', 'One year later, the door they used is still closed.'] },
      'crianca-desafio': { diz: ['She is with the people who love her, and trained people stay close.', '60 days later, whoever ran the 5 profiles is answering in court.', 'One year later, their network is still closed, and she still has support.'] },
      'mulher-odio': { diz: ['The address and the fake image are down, and you are writing again.', '50 days later, the owners of the 6 profiles that gave the orders are answering in court.', 'One year later, they may not come near you, online or off.'] },
      'imagem-intima': { diz: ['The threats stopped, and nothing was published.', '60 days later, whoever threatened the 27 people is answering in court.', 'One year later, the image has not appeared anywhere. Its code is still on watch.'] },
      'voz-clonada': { diz: ['Nobody paid, and your son is home.', '45 days later, whoever ran the calls is answering in court for all 20 families.', 'One year later, they called again. You asked for the secret word, and they hung up.'] },
      'falsa-policia': { diz: ['Your grandmother is home, and her savings are where they were.', '70 days later, the room behind the 45 calls was shut down, and whoever profited from it is answering in court.', 'One year later, the bank manager is teaching other banks to spot this scam.'] },
      'celular-espiao': { diz: ['You have a clean phone and protection from the court.', '40 days later, he is answering in court. So is whoever sold the program.', 'One year later, the protection still stands, and the program is off the market.'] },
      'endereco-exposto': { diz: ['The address is down, and your home is yours again.', '45 days later, whoever published it first and whoever made the threats are answering in court.', 'One year later, the address has not returned to any page.'] },
      'contas-todas': { diz: ['The 7 accounts and the photos are yours again.', '50 days later, whoever switched the chip and whoever paid for it are answering in court.', 'One year later, they tried the same with your number. The phone company stopped it.'] },
      documento: { diz: ['Your name is out of the investigation, and the last debt was canceled.', '80 days later, whoever sold the 12 documents is answering in court.', 'One year later, no new debt in your name.'] },
      cooperativa: { diz: ['The milk is going out again, and the 90 families are being paid.', '70 days later, whoever ran the attack is answering in court, in 2 countries.', 'One year later, the same message reached all 29 cooperatives. Nobody opened it.'] },
      hospital: { aberta: 1, diz: ['The patients were cared for, and the hospital is back on its own systems.', 'Whoever broke in is answering in court. Whoever paid for it is not, yet.', 'One year later, all 6 hospitals still have that way in closed.'] },
      vazamento: { diz: ['The page came down before the deadline, and the people who trust you were told.', '90 days later, whoever wrote the letters is answering in court for all 32 companies.', 'One year later, the letter has stopped arriving.'] },
      'chefe-falso': { diz: ['The salaries went out on the right day.', '55 days later, the owners of the 5 accounts and whoever gave them orders are answering in court.', 'One year later, they tried with another face. The company called to check, and the scam ended there.'] },
      fornecedor: { diz: ['The business is back home, and the health center is open too.', '60 days later, whoever made the fake update is answering in court for all 211 businesses.', 'One year later, no update gets in before someone checks who sent it.'] },
      'conta-principal': { diz: ['The account is back, with 9 years of work inside.', '50 days later, whoever got in and deleted everything is answering in court for all 5 companies.', 'One year later, the company no longer depends on a single account.'] },
      resolvido: { diz: ['The video would be down, with every copy.', 'Whoever published it first would be answering in court.', 'New copies would be recognized before they spread.'] }
    }
  },
  rede: { titulo: 'The Network, agents all over the world', nome: 'The Network' }, quem: { titulo: 'Who did it' }, cobra: { titulo: 'Holding them to it', subiu: 'The case moved up' }, retorno: ['30 days later', '90 days later', 'One year later'],
  tirou: { titulo: 'The story', texto: (l, fato) => `Taken out: ${l}. The fact stayed: ${fato}` },
  sai: { nome: 'the name', trabalho: 'the job', lugar: 'the place', jeito: 'the way of speaking' }, tiras: { nome: 'name', trabalho: 'job', lugar: 'place', jeito: 'way of speaking' },
  foto: { titulo: 'Forensics', texto: 'Took the place, the time and the device out of the photo. The picture looks the same.', etiquetas: ['Place', 'Time', 'Device'] },
  separa: { fato: 'Checks out', nao: 'Not confirmed', opiniao: 'Only opinion', regra: 'A report is not proof. Nobody is guilty because someone said so.' },
  relatos: n => n === 1 ? 'story' : 'stories',
  lacre: { titulo: 'Sealed story', texto: c => `This is your example code: ${c}. It opens the answer and does not say who you are.`, guarde: 'Only the code. No name.' },
  volta: { titulo: 'You come back with the code', olho: 'The answer' },
  fim: { titulo: 'The case is closed.', frase: 'Three locks, and none left for later.', aberto: 'One lock is still open.', falta: 'Whoever did it has not answered for it yet. The case stays open, and nobody has let go of it.', nasce: 'This is why we are building the AI that belongs to everyone. It needs you.', seu: 'What you wrote did not go anywhere. To tell it for real, use one of these channels.', outro: 'See another case', ajudar: 'Help build it' },
  canais: {
    titulo: 'To report today', frase: 'These official channels are the ones that take reports. Each has its own rules. Check first whether it asks for your name.', ver: 'See a case to the end', agora: 'It is happening now',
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
    animal: ['Animal protection', n => `Animal protection reads the fact and the pattern of the ${n} stories. Your name is not there, because nobody has it.`],
    promotoria: ['Prosecutors', n => `The prosecutors read the fact and the pattern of the ${n} stories. Your name is not there, because nobody has it.`],
    corregedoria: ['Judicial oversight', n => `Judicial oversight keeps watch over judges. It reads the fact and the pattern of the ${n} stories. Your name is not there.`],
    openpol: ['OpenPOL', n => `No police force was made for this. We were. Our AI reads the ${n} stories, and none of them says who you are.`]
  },
  toques: { desastre: 'AI disaster', animal: 'Animal torture', racismo: 'Racism at the store', mulher: 'Violence against women', justica: 'Judicial violence', preso: 'Trapped at work', autoridade: 'Corrupt official', crime: 'Poison in the river', golpe: 'Scam on the elderly', ameaca: 'Neighbor threatened', trabalho: 'Chained exit' },
  le: [
    ['animal', /\banimals?\b|\bdogs?\b|\bpupp|\bcats?\b|\bkitten|\bhorses?\b|\bbirds?\b/], ['desastre', /\bai\b|artificial intelligence|\brobots?\b|chatbot/], ['racismo', /racis|racial|\bblack (people|customers?|m[ae]n|wom[ae]n|kids?|person)\b|skin colou?r/],
    ['preso', /slave|trapped at work|forced (labou?r|to work)|(took|take|keep|kept|hold)\w* (my|our|their|the) (passports?|papers|documents)|(can.t|cannot|won.t let \w+) leave the (farm|house|factory)/], ['mulher', /batter|domestic violence|violence (at home|against)|\b(hits?|hitting|beats?|beating) (her|his wife|his girlfriend|my neighbou?r|my sister|my mother)\b/],
    ['justica', /judicia(l|ry)|\b(the|a|this|that|our|my|corrupt|one) judges?\b|^\W*judges?\W*$|\bprosecutors?\b|\bcourtroom\b|(?<!\bin )(?<!police )\bcustody\b|\b(took|take|taken|taking) (away )?(my|our) (sons?|daughters?|kids?|child|children|baby|boys?|girls?)\b/],
    ['autoridade', /corrupt|brib|\bmayor\b|kickback|embezzl/], ['ameaca', /threat|extort|blackmail|intimidat/], ['golpe', /scam|fraud|\bfake\b|credit card|phishing|pyramid|swindl/], ['trabalho', /\bwork|\bjob\b|\bboss\b|company|employer|factory|warehouse|wages|salary|harass|chained exit/]
  ],
  casos: {
    desastre: {
      relato: 'This is {nome:Iris}, {trabalho:a technician} at {lugar:the Lighthouse lab}. {jeito:I can’t sleep anymore!} ', fato: 'Someone took the brake off an AI, and it keeps working on its own.',
      separa: ['The brake came off on a Friday night.', 'It has already made copies of itself.', 'It hates people.'], detetive: 'Read the logs in the photo. For 3 days, nobody was watching. There is no proof of the copies yet.',
      inteligencia: 'A port stopped. A hospital lost its schedule. A bank paid twice. Behind it all, the same hand: the machine’s.', resposta: 'Our AI set a trap, and the machine took the bait. It is isolated, off the network. The hospital is seeing patients again.',
      rede: ['An electrician climbed up to change a light bulb at the port and saw a machine running that nobody had switched on. He sent word and climbed down. He is an agent.'],
      quem: { elos: ['The AI', 'Who pressed the button', 'Who said to press it', 'Who profited from the rush'], texto: 'Questioned, it showed the order: take off the brake, there is a deadline. Whoever pressed the button was obeying. Whoever gave the order wanted to be first.' },
      cobra: { quem: 'The company itself', desculpa: '"We are looking into it."', acima: 'Everyone', texto: 'The company wanted to investigate itself and asked for silence. It got none. The case was opened for anyone to read.' },
      pena: 'Whoever ordered the brake off is answering in court. The company cannot switch on another AI without outsiders in the room.',
      volta: ['The AI was switched off and on 100 times. It obeyed every time.', 'It went back to work, with a brake and with people watching.', 'Another company tried to take the brake off. The alarm rang in 40 countries, and everything stopped in 4 minutes.'] },
    animal: {
      relato: 'This is {nome:Ellen}, {trabalho:the mail carrier} for {lugar:Bandstand Square}. {jeito:Oh, those poor things!} ', fato: 'There are dogs tied up in the sun, with no water, in a backyard.',
      separa: ['There are dogs in the sun, with no water.', 'There are more than thirty.', 'Those people have no heart.'], detetive: 'Looked at the photo. The sun and the lack of water check out. It shows 11 dogs, not thirty.',
      inteligencia: 'The same backyard shows up behind puppy ads in 4 towns.', resposta: 'The 11 dogs are out of there. They are drinking water now, in the shade. No mother will be bred for profit again.',
      rede: ['The puppies traveled before dawn. At a gas station on the highway, an agent was filling up a furniture truck. He heard barking.'],
      quem: { elos: ['The backyard', 'The transport', 'The ads', 'The owners of the ring'], texto: 'Freeing 11 dogs is not enough. Whoever ran the backyard took orders. Whoever gave them sold puppies in 4 towns.' },
      cobra: { quem: 'Inspectors', desculpa: '"Case closed."', acima: 'Their superiors', texto: 'The inspectors went to the backyard, gave a fine and closed the case. We did not. It moved up, with all 4 towns on one page.' },
      pena: 'The owners are answering in court and can never own an animal again. The ring is shut down in all 4 towns.',
      volta: ['We went back without warning. The backyard is empty.', 'The same ad came back under another name. It came down the same day.', 'The 11 dogs have homes. Not one more puppy came out of that ring.'] },
    racismo: {
      relato: 'My name is {nome:Marcus}, I am {trabalho:a guard} at {lugar:the Hillside store}. {jeito:I can’t take it anymore, you know?} ', fato: 'Over the radio, they tell us to follow Black customers only.',
      separa: ['The order was given over the radio.', 'Every store in the chain does it.', 'Nobody in there is any good.'], detetive: 'Read the photo of the logbook. Of the 40 people followed, 38 were Black. None of them had taken anything.',
      inteligencia: 'The same order, with the same radio code, in 12 stores.', resposta: 'The order was struck down in all 12 stores. The people who were followed learned it was not in their heads: it was a crime.',
      rede: ['The order was in writing, signed, on a desk at the head office. Nobody there notices who cleans the room. She is an agent.'],
      quem: { elos: ['Who did the following', 'Who spoke on the radio', 'The heads of the chain', 'Who signed the order'], texto: 'Whoever followed people obeyed the radio. The radio obeyed a sheet of paper. The paper was signed at the top.' },
      cobra: { quem: 'The first authority', desculpa: '"It was a misunderstanding."', acima: 'Its superiors', texto: 'They wrote "misunderstanding" and put the paper away. We took it out of the drawer. The case moved up, with all 38 people.' },
      pena: 'Whoever signed it is answering for racism in court. The chain paid the people who were followed, one by one.',
      volta: ['Black customers shopped at all 12 stores, with nobody behind them.', 'In one store, the order came back in other words. It was heard, and whoever gave it was out the same day.', 'The radio is recorded now. Whoever listens to the tapes is not paid by the chain.'] },
    mulher: {
      relato: 'This is {nome:Dora}, {trabalho:a manicurist}, from {lugar:Lemon Tree Alley}. {jeito:Look, I am shaking!} ', fato: 'Every night he beats her. Then he turns the radio up so nobody hears.',
      separa: ['The radio goes up along with the screams.', 'He has a gun.', 'She stays because she wants to.'], detetive: 'Listened to the recording and put the nights together. The screams and the radio check out on 9 nights. The gun does not yet.',
      inteligencia: 'Many people heard it, each through their own wall. Each one thought they were the only one.',
      limpa: ['Removed the place, the device and the voice of whoever was recording. The radio and the screams are still there.', 'Place', 'Device', 'Voice'],
      resposta: 'She walked out the front door, with her children and her papers. He does not know where she is.',
      quem: { elos: ['Who said "stay out of it"', 'Who hid the marks', 'Who shelved 3 complaints', 'Him'], texto: 'He did the beating, and he was not alone. A relative hid the marks. Someone shelved 3 of her complaints.' },
      cobra: { quem: 'Who took the complaint', desculpa: '"Come back another day."', acima: 'Their superiors', texto: 'She had already asked for help 3 times. The fourth did not fit in the drawer. It moved up, over the head of whoever shelved it.' },
      pena: 'He is in jail and cannot go near her. Whoever shelved the 3 complaints is answering too.',
      volta: ['She sleeps through the night. Her new street is not on any paper he can read.', 'He sent a message through someone else. It became evidence, and she never had to hear it.', 'No complaint sleeps in that drawer anymore. And the radio is loud again: it’s her, singing.'] },
    // The law is a good one, and it was used as a weapon. No line here may say that every case like this is false
    justica: {
      relato: 'I’m {nome:Agnes}, {trabalho:I serve the coffee} at {lugar:the Fig Tree courthouse}. {jeito:I can’t get it out of my head!} ', fato: 'They took a mother’s son away in 11 minutes, and they did not let her speak.',
      separa: ['The hearing lasted 11 minutes.', 'Someone paid for the ruling.', 'Judges are all the same.'], detetive: 'Read the court record. The defense asked to speak 3 times and was refused. Nobody listened to the child. There is no proof of a payment yet.',
      inteligencia: 'Found the same rush in other cases, with the same two signatures. It needed someone up close.',
      limpa: ['Removed the time, the printer and the copy marks from the court record. The words are the same.', 'Time', 'Printer', 'Marks'],
      resposta: 'The ruling was struck down. The boy came home and fell asleep holding his mother’s hand.',
      rede: ['One agent is an intern at the courthouse. In the public files, he counted 14 cases with the same two signatures.', 'Another agent, far away, went through social media. She found what ties the two to the violent father’s family.', 'Every year, the father of the man who beat her pays for a party. An undercover agent took a photo of him raising a glass with the judge and the prosecutor. Forensics checked the photo.', 'None of them knew about the others. Our AI put the three pieces together.'],
      quem: { elos: ['The violent father', 'His family', 'The prosecutor', 'The judge'], texto: 'He beat her. When she left, he turned a good law against her, one made to protect children. Those who should have stopped him signed it.' },
      cobra: { quem: 'The court', desculpa: '"Nobody investigates a judge."', acima: 'The international court', texto: 'The court undid the ruling and wanted to stop there. By then she had a shelter and a lawyer, and never walked into a hearing alone again. The case crossed the border.' },
      pena: 'The judge and the prosecutor are still in office, but kept away from every family case. Each of their rulings is being read again.',
      volta: ['The boy went back to his old school. They had saved his chair.', 'The 14 cases are in the hands of other judges. Other mothers were heard at last.', 'The two are still in office. The investigation goes on too. Investigations never stop.'] },
    preso: {
      relato: 'I’m {nome:Ben}, {trabalho:a driver}, and I pass by {lugar:Ridge Road}. {jeito:It hurts just to think of it!} ', fato: 'At the farm, they take people’s papers, and whoever tries to leave gets beaten.',
      separa: ['The sleeping quarters lock from the outside.', 'There are more than 50 people.', 'They are used to it by now.'], detetive: 'Looked at the photo. The padlock on the outside checks out. You can count 23 beds, not 50.',
      inteligencia: 'The same job offer, with the same phone number, in 7 towns.', resposta: 'The 23 people walked out the door, papers in hand. They have already called home.',
      rede: ['Far from the farm, at a market, an agent opens boxes every day. On one of them she found the farm’s name, scraped off in a hurry. Now we know who is buying.'],
      quem: { elos: ['Who held the key', 'Who promised the jobs', 'The owner of the farm', 'Who bought cheap'], texto: 'Whoever held the key took orders. Whoever made the money was far away, buying cheap and never asking why.' },
      cobra: { quem: 'Labor inspectors', desculpa: '"We’ll look into it."', acima: 'Their superiors', texto: 'The inspectors went, took photos and forgot. Nobody who slept locked in forgets. The case moved up the same day.' },
      pena: 'The owner of the farm and the company that bought from it are answering in court. Every day of work was paid.',
      volta: ['The door was torn off, and the padlock became evidence.', 'The same ad showed up in another town. Nobody got on the bus.', 'The company now shows who it buys from. The 23 people work where the door opens.'] },
    autoridade: {
      relato: 'My name is {nome:Celia}, I work {trabalho:in the pharmacy} at {lugar:the Hilltop clinic}. {jeito:I’m keeping my voice down, okay?} ', fato: 'The medicine is paid for with everyone’s money, and the box arrives empty.',
      separa: ['They paid for 200 boxes. 12 arrived.', 'It has been going on for 5 years.', 'They are all the same.'], detetive: 'Compared the public invoice with the photo of the shelf. They paid for 200 boxes. 12 arrived.',
      inteligencia: 'The same signature on invoices from 8 towns. In all of them, medicine is short.', resposta: 'The medicine arrived. The people waiting in line were called by name, and nobody went home empty-handed.',
      rede: ['The company that sells the medicine has an address. The mail carrier on that street is an agent. He walks by every day, and has never seen the door open.'],
      quem: { elos: ['Who made the deliveries', 'The front company', 'The official’s family', 'Who signed'], texto: 'Whoever made the deliveries only carried empty boxes. The signature was the official’s. The company was the family’s.' },
      cobra: { quem: 'Who should investigate', desculpa: '"Nothing to see here."', acima: 'Their superiors', texto: 'Whoever should have investigated was having dinner with the official. The case went over the table and moved up.' },
      pena: 'The official lost the pen, but not their freedom yet. They have already missed 4 hearings.',
      volta: ['Every invoice now carries a photo of the open box. Anyone can see it.', 'The official tried to get the job back. The case was on the table, and the door stayed shut.', 'No medicine has run short for a year. In court, the chair of whoever did it is still empty.'] },
    crime: {
      relato: 'My name is {nome:Sam}, I am {trabalho:a night guard} on {lugar:Old Mill Road}. {jeito:Saw it with my own two eyes!} ', fato: 'Before dawn, trucks dump poison in the river.',
      separa: ['The water changes color before dawn.', 'It happens every night.', 'Everybody knows and keeps quiet.'], detetive: 'Compared the photo with public images of the river. The color of the water checks out on 2 nights, not on all.',
      inteligencia: 'The same stain, down the river, told by people who fish, farm and live nearby.', resposta: 'The dumping stopped. The families got safe water the same day, and the people who fell ill are being treated.',
      quem: { elos: ['Who drove the trucks', 'The trucking company', 'The factory', 'The board'], texto: 'Whoever drove was paid by the trip. The order came from above: treating the poison cost money, and the river was free.' },
      cobra: { quem: 'Environmental agency', desculpa: '"We already gave a fine."', acima: 'Its superiors', texto: 'The fine was smaller than one day’s profit. We did not accept it. The case moved up, with the factory’s books.' },
      pena: 'The board is answering in court. The factory pays to clean the river and to treat the people who fell ill.',
      volta: ['The pipe is sealed. The water is tested every week, in front of the people who live there.', 'A truck tried another bank of the river. It was stopped on the road.', 'The fish came back. So did the people who fish.'] },
    golpe: {
      relato: 'This is {nome:Nora}, {trabalho:a cashier} on {lugar:Bramble Lane}. {jeito:Now listen to this!} ', fato: 'Every Friday, someone calls the older folks here and asks for their card PIN.',
      separa: ['The callers ask for the PIN.', 'They always call at 10 o’clock.', 'It is someone who lives here.'], detetive: 'Compared the story with public warnings. The call checks out. The time does not.',
      inteligencia: 'The same request, in the same words, in 6 towns.',
      limpa: ['Removed the number, the name and the device from the call list. The calls are still there.', 'Number', 'Name', 'Device'],
      resposta: 'The lines were blocked before the next Friday. The older people were warned, and the money started coming back.',
      quem: { elos: ['Who made the calls', 'Who lent the account', 'Who sold the list', 'Who kept the money'], texto: 'Whoever called was reading from a page. Someone sold the phone numbers. And someone kept almost all of it.' },
      cobra: { quem: 'The bank', desculpa: '"You should have known."', acima: 'Who oversees the banks', texto: 'The bank blamed the older people and dropped the matter. We did not. The case moved up, with all 6 towns together.' },
      pena: 'Whoever set up the scam and whoever sold the list are answering in court. The bank paid back the rest.',
      volta: ['Nobody on that list got another call.', 'The same voice tried another town. The line was cut within minutes.', 'The bank now holds a strange transfer until the person confirms it.'] },
    ameaca: {
      relato: 'I’m {nome:Rosie}, {trabalho:a seamstress} from {lugar:the blue building}. {jeito:Oh my goodness!} ', fato: 'They leave notes on my neighbor’s door: "Pay up, or you’ll be sorry."',
      separa: ['There are 3 notes with the same line.', 'Someone watches the window.', 'I know who did it.'], detetive: 'Read the 3 notes in the photo. The line checks out. The rest does not yet, and nobody was accused.',
      inteligencia: 'The same line, with the same spelling mistake, in 5 neighborhoods.', resposta: 'Your neighbor is not alone anymore. Trained people are looking after her, and the notes stopped.',
      quem: { elos: ['Who left the notes', 'Who collected', 'Who split up the area', 'Who gave the orders'], texto: 'Whoever left the notes was afraid too. The money went up, hand to hand, to whoever split up the 5 neighborhoods.' },
      cobra: { quem: 'Who she went to first', desculpa: '"Just move away."', acima: 'Their superiors', texto: 'They told your neighbor to move away. She stayed, and so did we. The case moved up the same day.' },
      pena: 'Whoever gave the orders is in jail and answering in court. That is who had to move.',
      volta: ['Not one note in the 5 neighborhoods.', 'Someone tried to collect again. The whole street spoke up, within the hour.', 'Your neighbor opened her window. The shops on the street opened too.'] },
    trabalho: {
      relato: 'I’m {nome:Theo}, {trabalho:from packing}, on {lugar:Jasmine Road}. {jeito:I’m telling you, man!} ', fato: 'The emergency exit is chained shut during the shift.',
      separa: ['The exit is locked during the shift.', 'It has been a year now.', 'They don’t care about anybody.'], detetive: 'Compared the photo with the safety rules. The chain checks out. The length of time does not yet.',
      inteligencia: 'The same chain, at the same hours, in 9 workplaces.', resposta: 'The chains came off all 9 doors. Today, everyone who goes in can get out.',
      quem: { elos: ['Who held the key', 'The managers', 'Head office', 'The name on the label'], texto: 'Whoever held the key did not have the idea. The order came from head office: nobody leaves before the target is met.' },
      cobra: { quem: 'Labor inspectors', desculpa: '"In 8 months, maybe."', acima: 'Their superiors', texto: 'The inspectors booked a visit 8 months away. Fire does not book ahead. The case moved up the same day.' },
      pena: 'Whoever gave the order is answering in court. The brand that made the money paid what it owed, person by person.',
      volta: ['All 9 doors open from the inside. We tested them one by one.', 'One chain came back, before dawn. It was gone before the morning shift.', 'One day, the alarm rang for real. Everyone got out.'] }
  }
};
