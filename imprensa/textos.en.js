// The press page. The words came from the people who started this, on 26/12/2026: none changes here without their yes.
// Numbers the house can count (countries, languages) come from the code, so none goes stale. {email}, {site} and {codigo} come from chamado/publicacao.js.
import { PAISES_NA_LISTA } from '../modulos/quantos.js'; import { IDIOMAS } from '../idiomas/lista.js';
export default {
  titulo: 'Press', descricao: 'Facts, press release, interview and images of OpenPOL, to tell this story, for or against us.',
  h: 'Press', lide: 'Everything you need to tell this story, for or against us.', p: 'Copy, quote and use the images without asking. If you find a mistake of ours, report that too.',
  botoes: { escrever: 'Write to us', kit: 'Download the press kit', real: 'What is real and what is not' }, assunto: 'Press',
  contato: { h: 'Contact', p: ['It is our only email address. Tell us your outlet and your deadline.', 'We answer in writing; we do not give interviews with a name, a face or a voice.'] },
  indice: 'On this page', copiar: 'Copy', copiarEmail: 'Copy the email', copiado: 'Copied.', naMao: 'The text is selected. Copy it with the keyboard or the phone’s menu.', aspas: ['“', '”'],
  palavras: { h: 'In a few words', lista: [
    ['One sentence', 'OpenPOL is an open project to build an artificial intelligence that belongs to everyone, starting with protecting people who are attacked online.'],
    ['One paragraph', 'OpenPOL is an open, worldwide project to build an artificial intelligence that belongs to everyone. Its first job will be to help people, small businesses and groups attacked online. It opened to the public on December 25, 2026, started by five people from three continents who chose not to sign their names. The code and the rules are public. The project is under construction and does not take cases yet.']
  ] },
  real: { h: 'What is real and what is not', colunas: [
    ['Useful today', [`Official contacts for ${PAISES_NA_LISTA} countries, with source and date`, 'First steps for a business under attack', 'The open set of emergency numbers', 'NeoCOP, which talks through a borrowed model, for adults only', 'All the code, to read and test']],
    ['Demonstration', ['The Station, with made-up cases', 'Report a crime: nothing is sent to anyone', 'The other rooms on the site']],
    ['Does not exist yet', ['Our own AI', 'Taking cases', 'Investigating real cases', 'The Lockup, which is only an idea', 'The elected Council']]
  ] },
  fatos: { h: 'The facts', lista: [
    ['Opened to the public', 'December 25, 2026.'],
    ['Who started it', 'Five people, from three continents, unsigned.'],
    ['Site languages', `${IDIOMAS.length}.`],
    ['Official contacts', `${PAISES_NA_LISTA} countries.`],
    ['Automated tests', 'More than 1,200. Anyone can run them.'],
    ['Handing over command', 'Once there are 50 people from 10 countries with 12 hours of accepted work each, and the list has stayed open for 21 days, the community chooses the first Council. The founders keep one seat of eleven.'],
    ['Money', 'Bitcoin donations, in a public wallet. Every expense needs two of three keys. Today founders hold all three. A million dollars is worth the same as twelve hours of work: one vote. Votes from gifts never go above a third, and they do not count when the first Council is chosen.'],
    ['Coin or token', 'There is none, and there never will be.'],
    ['Borrowed technology', 'NeoCOP uses a model by Anthropic, and the voice is by ElevenLabs.'],
    ['Made with AI', 'People did the thinking, choosing and directing; an AI wrote the code and the texts with them.']
  ] },
  casa: { h: 'Inside the house', lista: [
    ['The Station', 'Demonstration', 'You say what happened and see how help would work: protect first, open the case, follow the leads and press those who can fix it. The cases are made up.'],
    ['Report a crime', 'Demonstration', 'It shows how someone could tell what they saw without showing their face. The story loses the name, the place and the way of speaking; the photo loses its trail; fact and opinion are separated. Nothing written there leaves the device. And the rule is on the screen: a report is not proof.'],
    ['Investigation', 'Does not exist yet', 'When the house opens, the AI and trained people will follow leads together, and whoever checks a finding is never the one who investigated. Nobody breaks in, pretends to be someone else or talks to the suspect. The evidence goes to the authorities.'],
    ['The Lockup', 'Still an idea', '“We do not lock up people. We lock up threats.” It would be an isolated machine, with no internet, where viruses and scams are studied and turned into protection. Each cell opens only with two people. We still need someone to design the safe cell.'],
    ['NeoCOP', 'Works, borrowed', 'The voice that greets whoever arrives. It talks by text or voice, runs on another company’s model and has a daily limit. It never calls anyone, never asks for money and never asks for a password.'],
    ['The Council', 'Not elected yet', 'Eleven seats: five elected, five drawn by lot and one for the founders. Money buys no seat and no second vote.']
  ] },
  historias: { h: 'Stories to tell', cuidado: 'Careful', lista: [
    { h: 'The missing numbers.', p: 'We read the public emergency lists that apps and phones use. In 13 countries an official number is not in libphonenumber; in 8 it is not in Android’s list.', cuidado: 'we read lists, we did not test phones. This does not prove that any call fails.', liga: 'See the comparison' },
    { h: 'Can an AI belong to everyone?', p: 'A project that criticizes big companies and admits it runs on one of them today.' },
    { h: 'Founders with an exit rule.', p: 'Five strangers wrote the rule that takes command out of their own hands.' },
    { h: 'Trusting people who do not sign.', p: 'They ask nobody to believe them, and everybody to check. Is that enough?' },
    { h: 'Policing without police.', p: 'What a community can do about digital crime, and where it has to stop.' }
  ] },
  frases: { h: 'Quotes you can use', atribui: 'one of OpenPOL’s founders, who do not sign their names', p: 'All from the approved interview.', como: 'Attribution', lista: [
    'We are not looking for approval. We are looking for people willing to help us find what we cannot see yet.',
    'We do not ask for unconditional trust. We want to offer the conditions for it to be built.',
    'We will not promise help, safety or assistance that we are not yet able to give.',
    'It would make no sense to defend decentralization for the world and keep a permanently centralized structure inside the project itself.'
  ], ler: 'Read the full interview' },
  dificeis: { h: 'Hard questions', lista: [
    ['Are you police?', 'We are not an authority. “Digital police” is the name of an idea: ordinary people protecting each other. We do not arrest, punish or attack anyone, and we do not replace the police of any country.'],
    ['Why trust people who do not identify themselves?', 'Do not trust us: check. The code, the rules and the accounts are open. Anonymity does not put us above the law.'],
    ['Who controls the money?', 'Today, the founders. Two of them, together, can move the funds. We say so because it is a real limit, and it ends only when the elected Council receives the keys.'],
    ['You criticize big companies and use the technology of one of them?', 'Yes. It is where we can start, and not where we want to stay.'],
    ['Is it the first in the world?', 'Other projects help victims, and some do it very well. What we have not found elsewhere is this combination: open code and rules, an AI that belongs to the community, and a written rule for handing over command. If you know of another, tell us.'],
    ['Are you connected to OpenPol.org?', 'No. It is a different project with a similar name.'],
    ['What if it fails?', 'The code is open. Others can go on without us.']
  ] },
  glossario: { h: 'Glossary', lista: [
    ['OpenPOL', 'the project. Write POL in capitals.'], ['NeoCOP', 'the character that talks on the site. Today it speaks through a borrowed model.'],
    ['Station', 'the room that shows how people who were attacked will be helped.'], ['Report a crime', 'the part of the Station for people who saw a crime.'],
    ['Digital Case', 'the record of a case, from start to solution.'], ['Lockup', 'the idea of an isolated machine to study threats. It holds no people.'],
    ['Sentinel', 'someone who completed the training and the exam to work on cases. There are none yet.'], ['Patrol officer', 'the first to answer, who also looks for scams in plain sight.'],
    ['Council', 'the eleven people who will be in command, by election and by lot.'], ['Founders', 'the five people who started it.'], ['Vault', 'the public donations wallet.'],
    ['Mission', 'a task open to anyone. Twelve accepted hours give one vote, for one year.'],
    ['AI model', 'the trained program that understands and writes.'], ['Open model', 'one that anyone can download and use.'],
    ['Deepfake', 'a fake image, voice or video, made with AI, that imitates someone.']
  ] },
  comunicado: { h: 'Press release', copiar: 'Copy the press release', titulo: 'OpenPOL opens to the public and invites the world to build an AI that belongs to everyone',
    sub: 'Started by five people who do not sign their names, the project begins by protecting people attacked online, and has already written the rule that removes its founders from command.', dia: 'December 26, 2026.',
    texto: [
      'OpenPOL, a community project to build an artificial intelligence that belongs to no company, is now open to the public. The first job of that AI will be to help people, small businesses and groups attacked online.',
      `The project is under construction and says so: it does not take cases yet and does not have its own AI yet. Visitors to the site, available in ${IDIOMAS.length} languages, will find official contacts for ${PAISES_NA_LISTA} countries and a demonstration, with made-up cases, of how a digital police station and a crime reporting system could work.`,
      'The first thing ready to use is an open list of emergency numbers. Comparing it with two public lists used by apps and phones, the project found that in 13 countries at least one official number is not in libphonenumber; in 8, at least one is not in Android’s public list. The comparison covered the lists, not devices, and does not show that any call fails.',
      'The five founders, from three continents, chose not to identify themselves. Once there are 50 contributors from 10 countries, with 12 hours of accepted work each, the community will choose a Council of eleven. The founders will keep one seat.',
      '“We do not ask for unconditional trust. We want to offer the conditions for it to be built,” says one of them.',
      'The code is open. The project takes bitcoin donations in a public wallet and says it will never launch a coin or token.'
    ],
    sobre: ['About OpenPOL', 'an open, worldwide project to build an AI that belongs to everyone, starting with protecting people attacked online. It is not an authority and does not replace the police of any country.'],
    onde: { site: 'Site', codigo: 'Code', email: 'Press' } },
  kit: { h: 'Press kit', p: 'The press may use the name, the symbol, the face of NeoCOP and the screenshots to report on OpenPOL, for or against us, without asking.', tudo: 'Download everything in one file', videos: ['videos/', 'The videos'], permissao: 'The permission, in writing', trabalhar: ['casa/#imprensa', 'I want to work with you'],
    imagens: { simbolo: 'The symbol, for light backgrounds', 'simbolo-escuro': 'The symbol, for dark backgrounds', neocop: 'NeoCOP', capa: 'The cover', 'tela-inicio': 'The home page', 'tela-delegacia': 'The Station, with a made-up case', 'tela-denuncia': 'Report a crime, with a made-up case', 'tela-neocop': 'Talking to NeoCOP', 'tela-contatos': 'The official contacts', 'tela-plano': 'The plan' },
    textos: { comunicado: 'The press release, as text', entrevista: 'The interview, as text' } }
};
