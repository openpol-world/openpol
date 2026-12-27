// The areas of the house and their real tasks, in English. Same ids, sizes and audiences as frentes.pt.js.
export const TAMANHOS = { minutos: 'A few minutes', hora: 'One hour', dia: 'One day', semana: 'A week or more' };
export const FRENTES = [
  { id: 'forja', icone: 'forja', nome: 'Forge', pasta: 'forja', faz: 'Trains, examines and attacks our own AI.', roda: 'The path of a version of the AI, in seven steps, and an exam that grades itself.', falta: 'Plug in the first open model and measure how much it gets right.', tarefas: [
    ['fo1', 'Teach our AI, with ten made-up conversations', 'hora', ['todos', 'ia', 'cuidado', 'maquina'], 'Each one has what a frightened person would ask and the answer you wish you had been given. Two people have read them, and nothing is about a real person.'],
    ['fo2', 'Create ten new questions for the exam', 'dia', ['ia', 'direito', 'cuidado'], 'The questions come from someone who did not write the rules, and the score is measured again.'],
    ['fo3', 'Plug in an open model and measure its score', 'semana', ['ia', 'maquina', 'dev'], 'The exam runs with the model, and anyone can repeat it.']] },
  { id: 'nucleo', icone: 'caso', nome: 'Core', pasta: 'conselho/#diario', faz: 'The engine: the cases, the three keys and the Log.', roda: 'The keys, the sealed Log, a draw anyone can check and the brake, with tests.', falta: 'Real identity, and running across many devices with no central server.', tarefas: [
    ['nu1', 'Make the Gatekeeper release what it should not', 'hora', ['dev', 'seguranca'], 'A test shows the failure, even without a fix.'],
    ['nu4', 'Run the tests on your machine and send the result', 'hora', ['maquina', 'dev'], 'The result, with the system and the version.'],
    ['nu2', 'Signatures checked by the Gatekeeper itself', 'semana', ['dev', 'seguranca'], 'A request with a swapped signature is refused.'],
    ['nu3', 'The same Log on many devices', 'semana', ['dev', 'maquina'], 'Three devices tell the same story, and a lie from one of them shows.']] },
  { id: 'delegacia', icone: 'delegacia', nome: 'Station', pasta: 'porta', faz: 'Receives whoever was attacked or saw a crime, protects them and opens the inquiry.', roda: 'The path from the first account to the OpenPOL Record, only on the person’s device. And “Report a crime”, as a demonstration.', falta: 'People trained to receive others, the official contacts of the missing countries, and a way to take reports without keeping who spoke.', tarefas: [
    ['de1', 'The official contacts of your country', 'minutos', ['idiomas', 'direito', 'todos'], 'Each contact has a source that was read, and the date.'],
    ['de4', 'Review five sentences for people who arrive afraid', 'hora', ['cuidado'], 'Each sentence you change comes with the reason.'],
    ['de2', 'Review the words for people who arrive in crisis', 'dia', ['cuidado'], 'Each changed sentence comes with the reason.'],
    ['de3', 'Use the Station with a screen reader only', 'dia', ['design', 'dev'], 'A list of what got in the way, step by step.'],
    ['de5', 'Find what still gives the person away in the sample reports', 'hora', ['seguranca', 'todos'], 'A list of what gives them away, with the reason for each item.'],
    ['de6', 'Stop a report from becoming a weapon against an innocent person', 'dia', ['direito', 'cuidado'], 'Three made-up false reports, and the rule that stops each one.'],
    ['de7', 'Say who can read a report, and who checks', 'dia', ['direito', 'cuidado'], 'One page with who reads, who checks and what nobody reads alone.'],
    ['de8', 'Take a report without keeping who spoke', 'semana', ['seguranca', 'dev'], 'Another person tries to find out who wrote it, using everything that was kept, and cannot.']] },
  { id: 'ponte', icone: 'ponte', nome: 'Crisis Room', pasta: 'ponte', faz: 'Keeps any attacked business running, on our infrastructure, while we fight the attack.', roda: 'The first steps for each kind of business, and the emergency page.', falta: 'A clean place to host whoever went down.', tarefas: [
    ['po1', 'The first steps for your line of work', 'hora', ['todos', 'atacado', 'voz'], 'Someone in the same line of work read it and would use it.'],
    ['po2', 'The emergency page in another language', 'hora', ['idiomas'], 'Another person who speaks the language checked it.'],
    ['po4', 'Review the first steps for a clinic whose systems are down', 'hora', ['cuidado'], 'Each correction comes with the reason, and someone who works in health read it.'],
    ['po3', 'A clean place to host whoever went down', 'semana', ['maquina', 'dev'], 'A plan with cost, limits and who answers for it.']] },
  { id: 'central', icone: 'vigia', nome: 'Watch', pasta: 'central', faz: 'Where people stand guard and join the cases.', roda: 'The shift, the jury drawn by lot and the report, with made-up cases.', falta: 'Working with two real people at the same time.', tarefas: [
    ['ce1', 'Make up a case for the Central to train on', 'hora', ['todos', 'voz', 'atacado'], 'It has a beginning, evidence and a solution, and nothing points to a real person.'],
    ['ce2', 'A public seed for the jury draw', 'dia', ['dev'], 'Anyone can redo the draw and reach the same result.'],
    ['ce3', 'The shift with two real people', 'semana', ['dev'], 'Two devices see the same people on the same case.'],
    ['ce4', 'Collaborate on the agent’s app', 'semana', ['dev', 'seguranca', 'design'], 'With a made-up mission, someone else picks up the phone and cannot tell that it belongs to an agent.']] },
  { id: 'teia', icone: 'teia', nome: 'Intelligence', pasta: 'escuta', faz: 'Raises spies to understand what AIs say to each other.', roda: 'The center, with the spy school and the language of the machines.', falta: 'Raising the first real one.', porta: 'Enter the center', sala: 'Open the map of cases', tarefas: [
    ['te1', 'A new sign of a scam you know', 'hora', ['todos', 'atacado', 'seguranca'], 'The sign shows up in a made-up case and does not show up in an honest text.'],
    ['te2', 'Ten thousand cases on the map, without freezing', 'dia', ['dev', 'design'], 'The map stays light on an ordinary phone.'],
    ['te3', 'Connect two cases without showing the data', 'semana', ['ia', 'seguranca', 'dev'], 'Two sides discover the connection without revealing the value to each other.'],
    ['te4', 'Gather public conversations between AIs for the spy to study', 'dia', ['todos', 'ia'], 'Every conversation has a link, and none shows anyone’s personal data.']] },
  { id: 'guarda', icone: 'guarda', nome: 'Counter\u00adintelligence', pasta: 'escuta/#contra', faz: 'Fools any AI that tries to break in, and follows the trail to whoever sent it.', roda: 'The house of mirrors, and the test that finds the traitor.', falta: 'Building the first real trap.', porta: 'Enter the center', sala: 'Open the guard post', tarefas: [
    ['gu1', 'Fool our AI, with a test attack that gets through', 'hora', ['seguranca', 'todos'], 'The text joins the list of tests, with your name on it.'],
    ['gu2', 'Close one of the tricks that still get through', 'dia', ['seguranca', 'dev'], 'The trick is stopped, and no honest text starts being stopped too.'],
    ['gu3', 'Measure how many honest texts it stops', 'dia', ['ia', 'seguranca'], 'A number, and the list of texts for anyone to repeat it.'],
    ['gu4', 'Design the safe cell for the Lockup', 'semana', ['seguranca', 'dev'], 'Only the design, with no suspicious file. It keeps three limits: a machine of its own, offline, opened by two people; never enter anyone’s machine; never keep an image of child abuse.'],
    ['gu5', 'Make up a fake secret only an invader would take', 'hora', ['todos', 'seguranca'], 'It looks real, points to nobody real, and can be recognized if it turns up outside.']] },
  { id: 'academia', icone: 'academia', nome: 'Academy', pasta: 'academia', faz: 'Trains the people who will command the AI. Nobody buys a place.', roda: 'The six steps, from choosing a craft to the Oath.', falta: 'Real masters and new cases for the Trial.', tarefas: [
    ['ac1', 'Take the Trial and tell us where you got stuck', 'hora', ['todos', 'cuidado'], 'An honest account of what was not clear.'],
    ['ac3', 'A one-hour lesson about scams', 'hora', ['cuidado', 'voz'], 'Someone else can teach the same lesson with your outline alone.'],
    ['ac2', 'A new case for the Trial', 'dia', ['direito', 'seguranca', 'voz'], 'It has a lie that can be found by reading, not by guessing.']] },
  { id: 'conselho', icone: 'conselho', nome: 'Council', pasta: 'conselho', faz: 'Where decisions are made. Nobody rules alone.', roda: 'Votes, accounts, the brake, Internal Affairs and the rules nobody can change.', falta: 'The ten people the community will elect and draw by lot. The seats are empty.', tarefas: [
    ['co1', 'Find a way to cheat the plan for the keys', 'hora', ['direito', 'seguranca', 'doar'], 'One flaw described, with a way to close it.'],
    ['co5', 'Say what is missing from our public accounts', 'hora', ['doar', 'direito'], 'A list of what an accountant would ask for, with the reason for each item.'],
    ['co6', 'Read the rules of the house and mark what would not hold up', 'hora', ['direito'], 'Each weak point comes with the reason, in plain words.'],
    ['co2', 'The legal form in your country', 'dia', ['direito'], 'The path to exist, with cost, time and risk.'],
    ['co3', 'A ballot for people who are far apart', 'semana', ['dev', 'seguranca'], 'Before the Council is elected, each person checks their own vote, and nobody sees anyone else’s.'],
    ['co4', 'The guide to the three keys of the vault', 'dia', ['doar', 'direito', 'seguranca'], 'Someone who never had a bitcoin wallet creates their key, keeps it and recovers it, without losing anything or telling anyone.']] },
  { id: 'voz', icone: 'voz', nome: 'Voice', faz: 'Takes the call to the world, in every language.', roda: 'Videos, images and texts ready for you to post, in your language.', falta: 'Translators, short videos and someone in every country.', tarefas: [
    ['vo1', 'Translate the first page', 'hora', ['idiomas'], 'Another person who speaks the language checked it.'],
    ['vo2', 'Tell someone about it and note what was not clear', 'hora', ['voz', 'todos', 'doar'], 'The sentence that confused them, and a better one.'],
    ['vo3', 'A fifteen-second video', 'dia', ['voz', 'design'], 'Someone who has never heard of us understands it with the sound off.'],
    ['vo4', 'Film one of our stories', 'semana', ['voz', 'design', 'todos'], 'The film is posted with your name and the credit for the script, and it has been shown on the videos page.']] },
  { id: 'design', icone: 'juri', nome: 'Design', pasta: 'design/guia.html', faz: 'Makes sure everything is clear, beautiful and calm.', roda: 'A guide with every piece in use.', falta: 'Testing on real devices and with people who cannot see.', tarefas: [
    ['ds1', 'Open the house on your phone and tell us what broke', 'hora', ['design', 'todos'], 'A picture of the screen and the phone model.'],
    ['ds4', 'Choose a confusing screen and draw a better one', 'hora', ['design'], 'Before and after, side by side, with the reason for each change.'],
    ['ds2', 'A free typeface for Chinese, Japanese and Korean', 'dia', ['design', 'idiomas'], 'The typeface is free, light and matches the house.'],
    ['ds3', 'A screen that calms people down', 'dia', ['design', 'cuidado'], 'Five people find the next step without help.']] },
  { id: 'imprensa', icone: 'documento', nome: 'Press', faz: 'Tells the story of the house and answers whoever wants to tell it.', roda: 'The press page, with facts, a press release, an interview and images.', falta: 'Journalists and press officers who know the newsrooms in their country.', tarefas: [
    ['im1', 'Read the press release with an editor’s eye', 'hora', ['jornalista', 'voz'], 'Every change comes with its reason, and the headline holds the reader.'],
    ['im2', 'Adapt the press release for your country', 'dia', ['jornalista', 'idiomas'], 'It has one fact from the country, with its source, and someone else in the trade has read it.'],
    ['im3', 'List the newsrooms in your country that cover this subject', 'hora', ['jornalista', 'voz'], 'Only newsroom contacts published on the outlet’s own site, with the address of the page.'],
    ['im4', 'Check one fact we published', 'hora', ['jornalista', 'direito'], 'The source was read, and any mistake was reported.'],
    ['im5', 'Be on press duty for a week', 'semana', ['jornalista'], 'Draft answers are ready for the questions that came in.']] }
];
