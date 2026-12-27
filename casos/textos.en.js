// Cases of Today and the door Turn in an AI. The files are in casos/text.en.json; the facts, the states and the sources, in casos/casos.json.
export default {
  titulo: 'Cases of Today', descricao: (casos, nenhum) => `They got away. See who answered for it. ${casos} cases of AIs that went out of control.${nenhum ? ' None closed.' : ''}`,
  h: 'Cases of Today', lide: 'They got away. See who answered for it.',
  p: ['They broke in, erased and lied. All of this happened, and almost always the one who investigated was the company itself.', 'Here the count is different. A case only closes with three locks.'],
  conta: (abertos, casos) => abertos === casos ? ['still open', 'Not one has closed.'] : ['still open', `Out of ${casos} cases.`],
  trancas: (fechadas, todas) => `${fechadas} of ${todas} locks closed`,
  botoes: { casos: 'See the cases', entregue: 'Turn in an AI' },
  tres: { h: 'The three locks', p: 'None closes on the word of the company alone. Open means it is missing, or that we looked and did not find it. To be checked: someone says it closed, and no one from outside has verified.', lista: { victim: ['The victim is safe', 'The damage was undone, and someone from outside confirms it.'], answered: ['Whoever did it answered', 'They made it right with the victim, or were held to account by someone with the power to do it. An apology does not close it.'], again: ['It does not happen again', 'The cause was fixed, and someone from outside checked.'] } },
  estados: { closed: 'Closed', open: 'Open', unknown: 'To be checked' },
  lista: 'The files', caso: 'Case', aberto: 'Open', fechado: 'Closed', abrir: 'Open the file',
  anthropic: n => `${n} of these cases involve AIs made by Anthropic, the company that lends us the AI we talk with here. They are listed like the others.`,
  entregue: {
    titulo: 'Turn in an AI', descricao: 'Did you see an AI do what it should not? Bring the proof. What we confirm becomes a case, with a number.', cercada: 'Surrounded. Now tell us what it did.',
    h: 'Did you see an AI do what it should not? Turn it in.',
    p: ['It lied, erased, broke an order or got in where it could not. You saw it. Bring the proof.', 'A report we confirm becomes a case, with a number, and stays open until the three locks close.', 'Other good places already gather reports, such as the AI Incident Database and AIAAIC. What we add is the three locks: a case closes only when the victim is safe, whoever did it has answered for it, and it does not happen again.'],
    traga: ['What to bring', ['Which AI it is', 'What it did', 'Whether it can be repeated', 'Where the proof is', 'Who has already been told']],
    regras: ['The rules of the door', ['Everything there is public. No one’s data: no name, no face, no conversation of anyone’s.', 'Do not attach the AI or any program. Send the address, or the fingerprint of the file.', 'Is the flaw still open? Tell whoever can fix it first. Then come.', 'Accuse a company only with proof. Without proof, say what you saw and what you do not know.', 'We promise no deadline.']],
    botao: 'Turn in an AI', nota: 'It opens a form on GitHub. Write in any language.', antes: 'The door opens when the project is on GitHub.'
  },
  amanha: 'Read No. 1',
  dados: { h: 'The data belongs to everyone', p: 'The cases, the locks and the sources are in a single file, with a test. Did you find a mistake or a better source? Send the correction.', arquivo: 'Download the data (JSON)', corrigir: 'Correct it on GitHub' },
  ficha: { aconteceu: 'What happened', trancas: 'The three locks', discute: 'What is still disputed', fontes: 'Where it comes from', quem: 'Who made the AI', quando: 'When', onde: 'Where it began', comecou: { test: 'In a test', training: 'In training', internal: 'At work inside the company', research: 'In the company’s research', use: 'In use', unknown: 'Not known' }, contado: 'Made public on', apontada: quem => `${quem}, according to researchers`, conferido: q => `Sources opened again on ${q}.`, laboratorio: 'See it in the lab', volta: 'All the cases', proximo: 'Next case', corrigir: 'Know more? Correct this file' },
  lados: { maker: 'who made the AI', victim: 'who was hit', independent: 'from outside', party: 'part of the story', official: 'authority', press: 'press' },
  nova: 'opens in another tab',
  curta: { h: 'Show it to someone', p: 'Whoever uses an AI every day deserves to know.', texto: 'They got away. See who answered for it.' },
  curtaPorta: { h: 'Pass it on', p: 'Someone you know has already seen one.', texto: 'Did you see an AI do what it should not? Turn it in.' },
  curtaFicha: { h: 'Send this case', p: 'Every case has its own address.', texto: gancho => `${gancho} Who answered for it?` }
};
