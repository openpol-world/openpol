// The agents. The Portuguese story is the approved one, and this follows it word for word. There is one warning, at the top.
export default {
  titulo: 'The Agents', descricao: 'Four phones buzz at the airport. “Agent, you are close. Do you accept the mission?”',
  aviso: 'Illustrative story. Under construction.', h: 'The Agents', ano: '2027', nome: 'Gate 7',
  avancar: 'Continue', pular: 'Skip',
  cenas: [
    // One scene per gesture. `cena` is the drawing in desenhos.js; `hora` is the one shown large, and it is already in the sentence
    { cena: 'escola', hora: '14:12', p: '14:12. A six-year-old boy vanishes at the school gate. His mother calls the police. They tell her to wait 24 hours. There is no need to wait, and she doesn’t: she calls OpenPOL.' },
    { cena: 'camera', hora: '14:16', p: '14:16. The shopkeeper on the corner opens up the shop’s camera. Our AI finds it: a man in a cap, a gray car, a yellow backpack.' },
    { cena: 'telefones', hora: '14:19', p: '14:19. At the nearest airport, four phones buzz. The cleaner. The taxi driver. The girl from the café. A pilot. “Agent, you are close. Do you accept the mission?”' },
    { cena: 'equipamento', hora: '14:20', p: '14:20. Four yeses. The gear arrives: the picture of the backpack, the map of the gates, a partner and a direct line to the police.' },
    { cena: 'portao', hora: '14:41', p: '14:41. Gate 7. The cleaner sees the yellow backpack. The pilot confirms it. The police arrest the man at boarding.' },
    { cena: 'colo', hora: '15:30', p: '15:30. The boy is asleep in his mother’s arms. She asks who found him. No one can say.' },
    { cena: 'pano', p: 'At gate 7, a woman wrings out her cloth and goes back to cleaning the floor.' },
    { cena: 'nove', p: 'She has been an agent for nine months.' }
  ],
  chamado: { frase: 'Agent, you are close. Do you accept the mission?', aceito: 'I accept', agora: 'Not now', aceita: 'Mission accepted. Your gear is opening.' },
  missoes: { h: 'The gear is yours. Which mission do you take?', p: 'There are seven, they are real, and nothing was sent. For now, missions are done in the open, on GitHub. Join under a codename.' },
  app: { h: 'The secret app', p: ['From the outside, it looks like a notepad. Only its owner knows how to open it.', 'Your codename lives only on the device. No name, no list.'], notas: ['Notes', 'Bread, milk and coffee', 'Call Anna', 'Doctor on Thursday'], dica: 'One of these notes opens the app. Which one?', dentro: ['You are close. Do you accept?', 'The gear for the mission', 'Your partner', 'The direct line to the police'], some: 'Make it all vanish', falta: 'The app is being built. If you code, you can join this mission.', golpe: 'Until it comes out, any app with our name on it is a scam.', botao: 'Collaborate on the agent’s app' },
  como: { h: 'How an agent is called', p: ['The call goes out to a whole region. The one that knows you are close is your phone, and it tells no one.', 'The machine points, and it does not recognize faces. Two agents confirm. The arrest is made by the police.', 'Together we are the Network, the agents of the whole world. Undercover, yes, right where life happens: the cleaner at the airport, the waiter at the party, the intern at the courthouse.'] },
  nunca: { h: 'What an agent never does', lista: ['Never approaches.', 'Never follows.', 'Never arrests.'], p: 'An agent sees, confirms and reports.' },
  sabe: 'Not even our AI knows who you are. It only knows it can count on you.',
  crianca: { h: 'Is a child missing?', p: 'Call the police right away. Don’t wait 24 hours.', botao: 'See the phone numbers' },
  curta: { h: 'Call another agent', p: 'Someone you know is close to where they will be needed.', texto: 'Four phones buzz at the airport. “Agent, you are close. Do you accept the mission?”' }
};
