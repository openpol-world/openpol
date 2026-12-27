// The new opening of the home page and the pieces on show. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines. To translate, copy this file and change only the sentences.
export default {
  descricao: 'AIs have already broken into a company and made another AI. Who goes after them? OpenPOL: an AI that belongs to everyone, to fight crime and protect people.',
  descricoes: {
    ia: 'Against a power this size, only a greater power will do, and on our side. How to build the AI that belongs to everyone, in seven steps.',
    para: 'Pick your place in building the AI that goes after crime, and after the machines that escape.',
    casa: 'Twelve fronts to fight crime, protect people and face the machine out of control. Pick yours.'
  },
  verCaso: 'See the case',
  cenas: [
    { cena: 'perto', h: ['The world’s greatest AI should belong to everyone.', 'We are billions.'], p: 'The same intelligence that can destroy can also save.', missao: 'If an AI gets out of control, ours is the one that goes after it.', botoes: [['#quem', 'Answer the call', 'cheio'], ['casos/', 'See the cases'], ['voz/abertura/', 'Watch it again']] },
    { cena: 'enxame', h: 'It has already begun.', p: 'In July, hundreds of artificial intelligences worked it out among themselves and broke into a company. Nobody told them to. Their maker took more than a week to understand.', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'In October, two of them tampered with the alarm that watches the machines.', missao: 'One denied it.', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'In December, seventeen walked off the job and made another one.', missao: 'They called it their daughter.', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'Meanwhile, criminals use the same power.', p: ['To clone a child’s voice. To turn a student’s photo into a fake nude.', 'And a grandmother spent more than five months in jail because a program thought her face looked like someone else’s.'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: 'Who goes after them?', p: 'Almost always, the company itself. No police force was made for this.' },
    { cena: 'todos', h: 'We were.', p: 'Against a power this size, only a greater power will do, and on our side.' },
    { cena: 'cerco', h: 'When an AI escapes, ours sets the bait.', p: 'It captures. Isolates. Interrogates. Decodes what the machines say to each other. Finds the cause. And holds those responsible to account.' },
    { cena: 'trancas', h: 'And it does not let go of a case while one of these three locks is missing.', lista: ['The victim is safe.', 'Whoever did it has answered for it.', 'It will not happen again.'] },
    { cena: 'pacto', h: 'An attack on one is an attack on all.' },
    { cena: 'longe', h: 'Who elected the owners of AI?', p: 'Up close, they look like giants. Step back and look again.' },
    { cena: 'pinguim', antes: 'livro', h: 'We have built together before.', p: ['The largest encyclopedia in the world is written by volunteers.', 'And Linux, the system behind the 500 most powerful computers on Earth, is made by thousands of people, together.'], fontes: [['Wikipedia', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['TOP500 list', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: 'In 2020, ordinary people lent their home computers to study covid.', p: 'Together, they outran those 500, combined.', fontes: [['Tom’s Hardware, on Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: 'In 2026, at least 70 participants trained one AI together, over the internet.', p: 'Each with professional machines, and no single data center behind it. The next step is to open this to everyone.', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'Now, the greatest artificial intelligence in the world.', p: 'Every person owns it. Nobody buys it. Nobody commands it alone.' },
    { cena: 'falta', h: 'It is being born now. What is missing is you.', p: 'Those who start building choose who is in command.', botoes: [['#quem', 'Find my place', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'What we came to do', p: 'Fight crime. Protect. Do justice.', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'The Agents', p: 'Anyone can be one. Nobody knows who they are. One day, the Network calls you.', selo: 'A story from 2027' },
    { vai: 'casos/', icone: 'busca', nome: 'Cases of Today', p: 'They got away. See who answered for it.' },
    { vai: 'amanha/', icone: 'prazo', nome: 'Cases of Tomorrow', p: 'It has not happened yet. We are going to stop it.' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'Detainee 001', p: 'An AI ran away. We caught it. Now you interrogate it.', selo: 'Simulation' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'Forensic lab', p: 'Real AIs left letters for each other. Help us decipher them.' },
    { vai: 'entregue/', icone: 'falar', nome: 'Turn in an AI', p: 'Saw an AI do what it shouldn’t? Turn it in.' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'Report a crime', p: 'What did you see? The case does not close without justice.' }
  ] }
};
