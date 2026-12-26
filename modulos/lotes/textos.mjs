// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What the screen says, written after reading the "alcance" and the "nota" of each phone number that came from the research.
// Each line: 'country.contact': [what was read, what the screen shows]. If the research changes, the text read no longer matches and juntar.mjs stops, until someone reads it again.
//   prazo    when it answers and how much it costs
// alcance  for whom, or where, the number does NOT work. It sits beside the number, on every screen
//   como     replaces the usual sentence of the subject (see PADRAO)
//   fonte    the page that counts, when the one from the research is no longer good, with `conferido`, the day it was read
//   numero   replaces the main number, when the same page has one that serves more people; the one from the research becomes the second door, in A_MAO
//   id       changes the subject, when the line is not for everyone
//   {}       it was read, and there is nothing to tell the person
const LIVRE = ['De graça', 'Free'], DIA_E_NOITE = ['Atende 24 horas', 'Open 24 hours'], HOJE = '2026-12-26', LINEA_AZUL = ['Segunda a sexta, das 8h às 20h. Sábado e domingo, das 9h às 19h. De graça', 'Monday to Friday, 8 am to 8 pm. Saturday and Sunday, 9 am to 7 pm. Free'], LIVRE_24 = ['Atende 24 horas, de graça', 'Open 24 hours, free'];
const FALHA = ['O governo britânico avisa que o atendimento pode falhar', 'The UK government warns that calls may not be answered'], PUNJAB = ['Só conferimos este número no Punjab', 'We have only checked this number in Punjab'], JOVENS = ['Para jovens', 'For young people'];

export const PADRAO = {
  policia: { nome: ['Polícia', 'Police'], como: ['Se há risco para a vida, ligue antes de qualquer outra coisa.', 'If a life is at risk, call before anything else.'] },
  ambulancia: { nome: ['Ambulância', 'Ambulance'], como: ['Diga onde a pessoa está e o que aconteceu.', 'Say where the person is and what happened.'] },
  unico: { nome: ['Número de emergência', 'Emergency number'], como: ['Polícia, bombeiros e ambulância no mesmo número.', 'Police, fire and ambulance on the same number.'] },
  escuta: { como: ['Fale com alguém quando ficar pesado demais.', 'Talk to someone when it gets too heavy.'] },
  crianca: { como: ['Para crianças em dificuldade ou em risco.', 'For children in distress or at risk.'] }
};
export const LIDOS = {
  'cn.escuta': ['Norma oficial exige ao menos 18 horas por dia | ', { prazo: ['Pelo menos 18 horas por dia', 'At least 18 hours a day'] }],
  'pk.ambulancia': ['Serviço Rescue 1122, mantido por governo provincial (site do Punjab) | ', { alcance: PUNJAB }],
  'pk.escuta': ['Segunda a sexta, 9h30 às 17h; ligação tarifada | ', { numero: '0800 22444', prazo: ['De segunda a sexta, das 9h30 às 17h, de graça. No Ramadã, só até as 15h', 'Monday to Friday, 9:30 am to 5 pm, free. During Ramadan, only until 3 pm'], conferido: HOJE }],
  'pk.crianca': ['Órgão de proteção à criança do Punjab | ', { alcance: PUNJAB }],
  'ng.unico': ['Nem todos os estados têm central 112 | ', { alcance: ['Nem todos os estados têm central. O governo britânico avisa que não há serviço nacional de ambulância', 'Not every state has a call centre. The UK government warns that there is no national ambulance service'] }],
  'ng.ambulancia': ['Nem todos os estados têm central 112 | O aviso britânico diz que não há serviço nacional de ambulância.', {}],
  'ng.crianca': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'bd.unico': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'bd.escuta': ['12 horas por dia, segundo o site | Confira o horário: as fontes não coincidem.', { prazo: ['Todos os dias, 12 horas por dia', 'Every day, 12 hours a day'] }],
  'bd.crianca': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'ru.unico': ['Gratuito, funciona mesmo sem chip | ', { prazo: LIVRE }],
  'jp.escuta': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'jp.crianca': ['Até 18 anos; 16h às 21h; fechado de 29/12 a 3/1; gratuito | ', { prazo: ['Das 16h às 21h, de graça. Fecha de 29 de dezembro a 3 de janeiro', '4 pm to 9 pm, free. Closed from 29 December to 3 January'], alcance: ['Até 18 anos', 'Up to age 18'] }],
  'ph.unico': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'vn.policia': ['Atendimento só em vietnamita | ', { alcance: ['Só atende em vietnamita', 'Vietnamese only'] }],
  'vn.ambulancia': ['Atendimento só em vietnamita | ', { alcance: ['Só atende em vietnamita', 'Vietnamese only'] }],
  'vn.escuta': ['Quarta a domingo, 13h às 20h30 | ', { prazo: ['De quarta a domingo, das 13h às 20h30', 'Wednesday to Sunday, 1 pm to 8:30 pm'] }],
  'vn.crianca': ['Atendimento em vietnamita | ', { alcance: ['Só atende em vietnamita', 'Vietnamese only'] }],
  'tr.crianca': ['24 horas; atende em turco, árabe e curdo | Linha social para família, mulheres e crianças, não só infantil; a segunda fonte é uma reportagem antiga.', { prazo: LIVRE_24, como: ['Linha do governo para crianças, mulheres e famílias. Também atende em árabe e curdo.', 'Government line for children, women and families. It also answers in Arabic and Kurdish.'] }],
  'th.unico': [' | Para ambulância há também o número próprio 1669.', {}],
  'th.escuta': ['24 horas | ', { prazo: DIA_E_NOITE }],
  'th.crianca': ['24 horas | ', { prazo: DIA_E_NOITE }],
  'za.unico': ['Só a partir de celular | ', { alcance: ['Só funciona de celular', 'Works from mobile phones only'] }],
  'za.escuta': ['24 horas, ligação gratuita | ', { prazo: LIVRE_24 }],
  'it.policia': [' | 112 é dos Carabinieri e número europeu; a Polícia de Estado também atende no 113.', {}],
  'it.escuta': ['24 horas | ', { prazo: DIA_E_NOITE }],
  'it.crianca': ['24 horas, gratuito | ', { prazo: LIVRE_24 }],
  'ke.unico': [' | O governo do Quênia indica também o 112 como alternativa.', { como: ['Polícia, bombeiros e ambulância. O 112 também funciona.', 'Police, fire and ambulance. 112 works too.'] }],
  'ke.crianca': ['24 horas, gratuito | ', { prazo: LIVRE_24 }],
  'kr.escuta': ['24 horas | ', { prazo: DIA_E_NOITE }],
  'kr.crianca': [' | Linha voltada a jovens; não é exclusiva de proteção infantil.', { alcance: JOVENS }],
  'ca.escuta': ['24 horas, ligação ou SMS, inglês e francês | ', { prazo: DIA_E_NOITE, como: ['Ligue ou mande mensagem. Atende em inglês e francês.', 'Call or text. It answers in English and French.'] }],
  'ca.crianca': ['24 horas | ', { prazo: DIA_E_NOITE }],
  'pl.policia': [' | O 112 também chama a polícia.', {}],
  'pl.ambulancia': ['Chamada gratuita. | ', { prazo: LIVRE }],
  'pl.unico': ['Chamada gratuita. | ', { prazo: LIVRE }],
  'pl.escuta': ['24 horas; para adultos em crise emocional. | ', { prazo: DIA_E_NOITE, alcance: ['Para adultos', 'For adults'] }],
  'pl.crianca': ['24 horas, gratuita; para crianças e jovens. | ', { prazo: LIVRE_24 }],
  'uz.unico': ['Gratuito, 24 horas; uzbeque, caracalpaque, russo e línguas estrangeiras. | ', { prazo: LIVRE_24 }],
  // The source says this is a line for women. Others in crisis would reach the wrong place, so the subject changes.
  'uz.escuta': ['Para mulheres que sofrem violência ou em risco de suicídio. | ', { id: 'mulher', como: ['Para mulheres que sofrem violência ou pensam em morrer.', 'For women facing violence or thinking about suicide.'] }],
  'uz.crianca': ['24 horas. | ', { prazo: DIA_E_NOITE }],
  'my.unico': ['Chamada gratuita. | ', { prazo: LIVRE }],
  'my.ambulancia': [' | O aviso britânico indica também 112 a partir de telemóvel.', {}],
  'my.escuta': ['Todos os dias, das 8h à meia-noite. | ', { prazo: ['Todos os dias, das 8h à meia-noite', 'Every day, 8 am to midnight'] }],
  'gh.policia': [' | O aviso britânico lista também 999 e 192; outras páginas indicam 191.', {}],
  'gh.unico': ['Gratuito, mesmo sem saldo. | ', { prazo: ['De graça, mesmo sem saldo', 'Free, even with no credit'] }],
  'gh.escuta': ['24 horas, gratuita. | ', { prazo: LIVRE_24 }],
  'np.escuta': ['Gratuita. | A ONU fala em serviço 24 horas; horário atual não confirmado.', { prazo: LIVRE }],
  'np.crianca': ['Gratuita. | ', { prazo: LIVRE }],
  'au.escuta': ['24 h | ', { prazo: DIA_E_NOITE }],
  'au.crianca': ['24 h; de 5 a 25 anos | ', { prazo: DIA_E_NOITE, alcance: ['De 5 a 25 anos', 'Ages 5 to 25'] }],
  'bf.policia': ['Segundo o Reino Unido, fora de Uagadugu é improvável que haja resposta | ', { alcance: ['Fora de Uagadugu, o governo britânico avisa que é difícil alguém atender', 'Outside Ouagadougou, the UK government warns that an answer is unlikely'] }],
  'sy.policia': [' | A fonte oficial é a página da província de Hama.', { alcance: ['Lido na página oficial da província de Hama', 'Read on the official page of Hama province'] }],
  'sy.ambulancia': [' | A fonte oficial é a página da província de Hama.', { alcance: ['Lido na página oficial da província de Hama', 'Read on the official page of Hama province'] }],
  'mw.policia': ['Gratuito; o Reino Unido avisa que os números de emergência não são confiáveis | ', { prazo: LIVRE, alcance: FALHA }],
  'zm.escuta': ['Gratuita, 24 horas. | ', { prazo: LIVRE_24 }],
  'ro.crianca': ['Gratuita; horário diverge: o site informa dias úteis das 10h às 20h, a Child Helpline International todos os dias das 8h às 20h. | ', { prazo: ['De segunda a sexta, das 10h às 20h, de graça', 'Monday to Friday, 10 am to 8 pm, free'] }],
  'kz.escuta': [' | O portal do governo chama o 150 de serviço de apoio psicológico; a Child Helpline International o lista como linha para crianças e jovens.', {}],
  'kz.unico': [' | ', { como: ['Central única de emergências do país.', 'The country’s single emergency centre.'] }],
  'td.policia': [' | O regulador e o Reino Unido listam também o 2020; o Canadá lista só o 2020.', { conferido: HOJE }],
  'so.policia': [' | O Reino Unido avisa que os números de emergência podem falhar.', { alcance: FALHA }],
  'nl.escuta': ['Gratuita, 24 horas; só de dentro dos Países Baixos. | ', { prazo: LIVRE_24, alcance: ['Só funciona dentro dos Países Baixos', 'Works only inside the Netherlands'] }],
  'nl.crianca': ['Gratuita, todos os dias das 11h às 21h. | ', { prazo: ['Todos os dias, das 11h às 21h, de graça', 'Every day, 11 am to 9 pm, free'] }],
  'id.policia': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'id.unico': ['Gratuito; serviço mantido por cidades e distritos, não cobre todo o país | A segunda fonte é a Wikipédia; o aviso britânico cita 112 só para bombeiros.', { prazo: LIVRE, alcance: ['Só funciona em parte das cidades', 'Works in some cities only'], como: ['Central de emergências, nas cidades que já têm.', 'Emergency centre, in the cities that have one.'] }],
  'id.escuta': ['Depois de ligar, ramal 8; 24 horas | Disque 119 e escolha o ramal 8.', { prazo: DIA_E_NOITE, alcance: ['Depois de ligar, escolha o ramal 8', 'After calling, choose extension 8'] }],
  // The official page gives 999 as the police number and lists the ambulance apart: it goes in as police, not as a single number.
  'ug.unico': [' | A polícia de Uganda indica também o 112.', { id: 'policia', nome: ['Polícia', 'Police'], como: ['Se há risco para a vida, ligue antes de qualquer outra coisa. O 112 também funciona.', 'If a life is at risk, call before anything else. 112 works too.'] }],
  'ua.unico': ['Segundo o aviso de viagem do Canadá, só do celular. | A página oficial descreve a implantação por regiões; 102 e 103 continuam a funcionar.', { alcance: ['Só de celular, e pode não funcionar em todas as regiões. O 102 e o 103 continuam valendo', 'From mobile phones only, and may not work in every region. 102 and 103 still work'] }],
  'ua.crianca': ['116 111 só de telemóvel; de fixo, 0 800 500 225. | ', { numero: '0 800 500 225', prazo: ['Em dias úteis, das 12h às 20h', 'Weekdays, noon to 8 pm'], fonte: 'https://www.unicef.org/ukraine/stories/hot-lines', conferido: HOJE }],
  'pe.ambulancia': ['SAMU não cobre necessariamente todo o país. | ', { alcance: ['Pode não atender em todo o país', 'May not cover the whole country'] }],
  // The foot of the police page: "Policía Nacional Civil 110"
  'gt.policia': [' | ', { fonte: 'https://www.pnc.gob.gt/', conferido: HOJE }],
  'gt.escuta': ['Gratuita, 24 horas, 7 dias (desde outubro de 2026). | ', { prazo: LIVRE_24 }],
  'gt.crianca': [' | Para denúncias 24 horas a PGN publica também +502 3060 4300.', {}],
  'bi.policia': [' | O aviso do Canadá diverge e indica outro número (113) para a polícia.', { alcance: ['As fontes não coincidem. Este é o do governo britânico', 'The sources do not agree. This is the one the UK government gives'], fonte: 'https://www.gov.uk/foreign-travel-advice/burundi/getting-help', conferido: HOJE }],
  'be.unico': [' | Para a polícia, o número direto é mais rápido.', { como: ['Ambulância e bombeiros. Para a polícia, ligar direto para o 101 é mais rápido.', 'Ambulance and fire. For the police, calling 101 directly is faster.'] }],
  'be.crianca': ['Gratuito | O site da linha é em neerlandês.', { prazo: LIVRE, alcance: ['O site da linha é em neerlandês', 'The helpline’s website is in Dutch'] }],
  'jo.ambulancia': [' | O portal do governo (jordan.gov.jo) lista outro número (193) para ambulância.', {}],
  'jo.unico': [' | ', { fonte: 'https://www.gov.uk/foreign-travel-advice/jordan/getting-help', conferido: HOJE }],
  // The page speaks of psychological help for the whole population, and has parts for children and teenagers. It does not speak of abuse.
  'do.crianca': [' | ', { id: 'ajuda', como: ['Ajuda psicológica de graça, para toda a população.', 'Free psychological help, for everyone.'], conferido: HOJE }],
  'do.unico': ['Não cobre todo o país | ', { alcance: ['Não funciona em todo o país', 'Does not work in the whole country'] }],
  'cz.policia': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'cz.ambulancia': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'cz.unico': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'cz.escuta': ['Para adultos, 24 horas | ', { prazo: DIA_E_NOITE, alcance: ['Para adultos', 'For adults'] }],
  'tn.policia': ['Cidades; em zonas rurais o Reino Unido indica a Guarda Nacional | ', { alcance: ['Nas cidades', 'In cities'], fonte: 'https://www.gov.uk/foreign-travel-advice/tunisia/getting-help', conferido: HOJE }],
  'tj.policia': ['De celular, discar 102; os atendentes não falam inglês | ', { numero: '102', alcance: ['De celular. Não atende em inglês', 'From mobile phones. No English spoken'], conferido: HOJE }],
  'pg.policia': [' | O aviso do Canadá ainda indica 000 para a polícia em Port Moresby e diz não haver número central no resto do país.', { alcance: ['O governo do Canadá avisa que pode não atender fora de Port Moresby', 'The government of Canada warns that it may not work outside Port Moresby'] }],
  // This line is for people suffering violence, not for people thinking about dying, so the subject changes.
  'pg.escuta': ['Aconselhamento voltado a violência de gênero e familiar, não específico para suicídio | ', { id: 'mulher', como: ['Para quem sofre violência de gênero ou na família.', 'For people facing gender-based or family violence.'] }],
  'gr.crianca': ['', { nome: ['Το Χαμόγελο του Παιδιού (O Sorriso da Criança)', 'Το Χαμόγελο του Παιδιού (The Smile of the Child)'] }],
  'gr.ambulancia': [' | Existe também o 166 (EKAB), que não teve duas fontes aprovadas na checagem.', {}],
  'tg.policia': [' | O aviso do Canadá indica 161 para ligações de celular; o britânico cita também 177.', { alcance: ['De telefone fixo, segundo os governos da França e do Canadá', 'From a landline, according to the governments of France and Canada'], conferido: HOJE }],
  // The ministry of emergencies says that 112 and 101 are its numbers. In Lida, 112 is the single number. The police and the ambulance have their own numbers, checked
  'by.unico': [' | Slonim descreve o 112 como equivalente ao 101 (bombeiros e resgate); Lida, como número único.', { como: ['Quem atende são os bombeiros e o resgate. Para a polícia, ligue 102. Para a ambulância, 103.', 'The fire and rescue service answers. For the police, call 102. For an ambulance, 103.'], fonte: 'https://mchs.gov.by/', conferido: HOJE }],
  'il.crianca': ['Voltada a danos e violência contra crianças e adolescentes na internet | ', { alcance: ['Para o que acontece na internet', 'For what happens online'] }],
  'ch.escuta': ['Ligação paga (CHF 0,20 a 0,70 por chamada) | ', { nome: ['Die Dargebotene Hand, La Main Tendue, Telefono Amico (143)', 'Die Dargebotene Hand, La Main Tendue, Telefono Amico (143)'], prazo: ['Atende 24 horas. A sua operadora pode cobrar a ligação', 'Open 24 hours. Your phone company may charge for the call'] }],
  'rs.policia': [' | A fonte oficial é o anúncio da mudança de numeração válida desde 2013.', {}],
  'bg.crianca': ['24 horas, gratuito | ', { prazo: LIVRE_24 }],
  'sg.escuta': ['24 horas | ', { prazo: DIA_E_NOITE }],
  'sg.crianca': ['Para crianças do ensino primário; horário limitado em dias úteis (a partir das 14h30) | ', { prazo: ['Dias úteis, das 14h30 às 17h', 'Weekdays, 2:30 pm to 5 pm'], alcance: ['Para crianças do ensino primário', 'For primary school children'] }],
  'dk.escuta': ['Todos os dias, das 9h às 5h | ', { prazo: ['Todos os dias, das 9h às 5h da manhã seguinte', 'Every day, 9 am to 5 am the next morning'] }],
  'sk.escuta': ['Gratuito, 24 horas | ', { prazo: LIVRE_24 }],
  'fi.escuta': ['24 horas; finlandês (há atendimento em sueco) | ', { prazo: DIA_E_NOITE, como: ['Atende em finlandês. Também há atendimento em sueco.', 'It answers in Finnish. Support in Swedish is also available.'] }],
  'fi.crianca': ['Gratuito, todos os dias do ano | ', { prazo: ['Todos os dias, de graça. Não atende o dia todo', 'Every day, free. Not open all day'] }],
  'nz.crianca': ['24 horas; para jovens | ', { prazo: DIA_E_NOITE, alcance: JOVENS }],
  'ie.unico': [' | O 999 também funciona.', { como: ['Polícia, bombeiros e ambulância. O 999 também funciona.', 'Police, fire and ambulance. 999 works too.'] }],
  'ie.escuta': ['24 horas, gratuito | ', { prazo: LIVRE_24 }],
  'ie.crianca': ['24 horas | ', { prazo: DIA_E_NOITE }],
  'pa.ambulancia': [' | O aviso do Reino Unido indica também o 103 para ambulância.', {}],
  'pa.escuta': ['24 horas, gratuito | ', { prazo: LIVRE_24 }],
  'hr.policia': [' | O número direto da polícia, 192, só teve uma fonte (regulador HAKOM).', {}],
  'hr.ambulancia': [' | O número direto de emergência médica, 194, só teve fonte do governo do país.', {}],
  'uy.escuta': ['24 horas; *0767 é para telemóvel | O governo indica também o 0800 0767.', { prazo: DIA_E_NOITE, alcance: ['Só de celular', 'From mobile phones only'], conferido: HOJE }],
  'uy.crianca': ['Denúncias de violência contra crianças; por telemóvel, *5050 | ', { prazo: LINEA_AZUL, como: ['Para denunciar violência contra crianças. Em perigo agora, ligue 911.', 'To report violence against children. In danger now, call 911.'], conferido: HOJE }],
  'jm.ambulancia': [' | O aviso do Canadá indica 911 para atendimento médico.', { fonte: 'https://jis.gov.jm/keep-emergency-numbers-close-says-jfb/', conferido: HOJE }],
  'si.escuta': ['24 horas, gratuita | ', { prazo: LIVRE_24 }],
  'lv.escuta': ['24 horas | ', { prazo: DIA_E_NOITE }],
  'ee.escuta': ['Atendimento em estoniano | ', { alcance: ['Atende em estoniano', 'It answers in Estonian'] }],
  'lu.unico': [' | A polícia também tem número próprio, 113.', {}],
  'me.policia': [' | A página oficial é de 2021 e está marcada como arquivo de governo anterior.', {}],
  'bs.unico': [' | O 919 também é indicado.', { como: ['Polícia, bombeiros e ambulância. O 919 também funciona.', 'Police, fire and ambulance. 919 works too.'] }],
  'vu.policia': ['111 pela rede Digicel; pela rede TVL a polícia indica 1111 | ', { fonte: 'https://www.trbr.vu/attachments/article/91/emergency_numbers.pdf', conferido: HOJE }],
  'gd.ambulancia': ["Hospital Geral (St George's); Princess Alice: 724; Princess Royal (Carriacou): 774 | ", { alcance: ['Hospital Geral, em St George’s', 'General Hospital, in St George’s'], conferido: HOJE }],
  // The government news is from 2015. Today the number is on the first page of the ministry
  'py.ambulancia': [' | ', { fonte: 'https://www.mspbs.gov.py/', conferido: HOJE }]
};

/** Read by hand on the official page, outside the world survey. They go in after the survey's contacts, only for a country already on the list. */
const NCCIA = { nome: 'Linha do crime digital', numero: '1799', como: 'Da agência do governo que cuida de crimes na internet.', en: { nome: 'Cyber crime line', como: 'From the government agency that deals with crime online.' }, fonte: 'https://pid.gov.pk/site/press_detail/29307', conferido: '2026-12-25' };
// A second number of the same subject carries `papel`, the subject, and an id of its own. It comes right after the first, with a button. Nobody can tap a number that only appears in a sentence.
const POLICIA = { nome: 'Polícia', como: PADRAO.policia.como[0] }, POLICE = { nome: 'Police', como: PADRAO.policia.como[1] }, AMBULANCIA = { nome: 'Ambulância', como: PADRAO.ambulancia.como[0] }, AMBULANCE = { nome: 'Ambulance', como: PADRAO.ambulancia.como[1] };
const ESCUTA = PADRAO.escuta.como, CRIANCA = PADRAO.crianca.como, BANCO = ['Avise também o seu banco.', 'Tell your bank too.'], SEM_HORA = ['A página oficial não diz o horário', 'The official page does not give the hours'];
const PELO_CANADA = ['Segundo o governo do Canadá', 'According to the government of Canada'], canada = lugar => `https://travel.gc.ca/destinations/${lugar}`;
export const A_MAO = {
  ad: [{ id: 'ambulancia', ...AMBULANCIA, numero: '116', en: AMBULANCE, fonte: 'https://www.policia.ad/', conferido: HOJE }],
  // Three governments, three numbers. The national police did not open any page that day
  bi: [
    { id: 'ambulancia', ...AMBULANCIA, numero: '112', en: AMBULANCE, fonte: 'https://www.gov.uk/foreign-travel-advice/burundi/getting-help', conferido: HOJE },
    { id: 'policia-113', papel: 'policia', ...POLICIA, numero: '113', alcance: PELO_CANADA[0], en: { ...POLICE, alcance: PELO_CANADA[1] }, fonte: canada('burundi'), conferido: HOJE },
    { id: 'policia-117', papel: 'policia', ...POLICIA, numero: '117', alcance: 'Segundo o governo da França', en: { ...POLICE, alcance: 'According to the government of France' }, fonte: 'https://www.diplomatie.gouv.fr/fr/information-par-pays/burundi/conseils-aux-voyageurs-contacts-utiles', conferido: HOJE }
  ],
  ca: [
    { id: 'escuta', nome: '9-8-8: Suicide Crisis Helpline', numero: '988', prazo: DIA_E_NOITE[0], como: 'Ligue ou mande mensagem. Atende em inglês e francês.', en: { nome: '9-8-8: Suicide Crisis Helpline', prazo: DIA_E_NOITE[1], como: 'Call or text. It answers in English and French.' }, fonte: 'https://988.ca/', conferido: HOJE },
    { id: 'golpe', nome: 'Canadian Anti-Fraud Centre', numero: '1-888-495-8501', prazo: 'De segunda a sexta, das 10h às 16h45, hora do leste. Fecha nos feriados', como: `Recebe denúncias de golpe. ${BANCO[0]}`, en: { nome: 'Canadian Anti-Fraud Centre', prazo: 'Monday to Friday, 10 am to 4:45 pm, Eastern time. Closed on holidays', como: `Takes reports of scams. ${BANCO[1]}` }, fonte: 'https://antifraudcentre-centreantifraude.ca/report-signalez-eng.htm', conferido: HOJE }
  ],
  // The Canton page says what it is for: dissuading, answering doubts and reporting. Whoever has already been scammed calls 110: notice from a court at m.thepaper.cn/newsDetail_forward_30012450
  cn: [{ id: 'golpe', nome: 'Linha da polícia contra golpes', numero: '96110', prazo: SEM_HORA[0], como: `Para dúvidas e denúncias de golpe. Se já perdeu dinheiro, ligue 110. ${BANCO[0]}`, en: { nome: 'Police line against scams', prazo: SEM_HORA[1], como: `For questions and reports about scams. If you have already lost money, call 110. ${BANCO[1]}` }, fonte: 'https://www.gz.gov.cn/xw/zwlb/bmdt/content/post_7808186.html', conferido: HOJE }],
  gd: [
    { id: 'ambulancia-princess-alice', papel: 'ambulancia', ...AMBULANCIA, numero: '724', alcance: 'Hospital Princess Alice', en: { ...AMBULANCE, alcance: 'Princess Alice Hospital' }, fonte: 'https://www.gov.gd/emergency-services', conferido: HOJE },
    { id: 'ambulancia-carriacou', papel: 'ambulancia', ...AMBULANCIA, numero: '774', alcance: 'Hospital Princess Royal, em Carriacou', en: { ...AMBULANCE, alcance: 'Princess Royal Hospital, in Carriacou' }, fonte: 'https://www.gov.gd/emergency-services', conferido: HOJE }
  ],
  id: [
    { id: 'golpe', nome: 'IASC, centro oficial contra golpes', link: 'https://iasc.ojk.go.id/', como: 'Faça a queixa neste site o quanto antes, com o comprovante da transferência. Registre também na polícia. O dinheiro pode não voltar.', en: { nome: 'IASC, the official anti-scam centre', como: 'Report on this site as soon as you can, with the proof of the transfer. Report to the police too. The money may not come back.' }, fonte: 'https://iasc.ojk.go.id/', conferido: HOJE },
    { id: 'golpe-telefone', papel: 'golpe', nome: 'OJK, autoridade financeira', numero: '157', prazo: SEM_HORA[0], como: 'Para dúvidas. A queixa é feita no site.', en: { nome: 'OJK, the financial authority', prazo: SEM_HORA[1], como: 'For questions. The report is made on the site.' }, fonte: 'https://iasc.ojk.go.id/', conferido: HOJE }
  ],
  jm: [{ id: 'ambulancia-outro', papel: 'ambulancia', ...AMBULANCIA, numero: '911', alcance: PELO_CANADA[0], en: { ...AMBULANCE, alcance: PELO_CANADA[1] }, fonte: canada('jamaica'), conferido: HOJE }],
  jp: [
    { id: 'golpe', nome: 'Linha de orientação da polícia', numero: '#9110', prazo: 'Em dias úteis, das 8h30 às 17h15. Fora disso, muda de uma província para outra', como: 'Para contar um golpe ou tirar uma dúvida. Em perigo agora, ligue 110.', en: { nome: 'Police advice line', prazo: 'Weekdays, 8:30 am to 5:15 pm. Outside these hours, it varies between prefectures', como: 'To report a scam or ask a question. In danger now, call 110.' }, fonte: 'https://www.npa.go.jp/hanzaihigai/whitepaper/2026/zenbun/part3_siryo/siryo-10.html', conferido: HOJE },
    { id: 'golpe-consumidor', papel: 'golpe', nome: 'Linha do consumidor', numero: '188', prazo: 'Em dias úteis, depende da cidade. No fim de semana e nos feriados, das 10h às 16h. Fecha de 29 de dezembro a 3 de janeiro. A ligação é paga', alcance: 'Não funciona em alguns telefones pela internet e celulares pré-pagos', como: 'Para compra, cobrança ou contrato suspeito.', en: { nome: 'Consumer hotline', prazo: 'On weekdays, it depends on the city. At weekends and on public holidays, 10 am to 4 pm. Closed from 29 December to 3 January. The call is charged', alcance: 'Does not work on some internet phones and prepaid mobiles', como: 'For a suspicious purchase, charge or contract.' }, fonte: 'https://www.kokusen.go.jp/map/', conferido: HOJE }
  ],
  // The government portal gives both. 911 answers everything, and comes first
  jo: [{ id: 'ambulancia-193', papel: 'ambulancia', ...AMBULANCIA, numero: '193', alcance: 'Segundo o portal do governo', en: { ...AMBULANCE, alcance: 'According to the government portal' }, fonte: 'https://jordan.gov.jo/EN/List/Contact_Us_2', conferido: HOJE }],
  kr: [{ id: 'golpe', nome: 'Central da polícia contra golpes', numero: '1394', prazo: DIA_E_NOITE[0], como: `Orienta quem caiu em golpe e recebe números suspeitos. Se está acontecendo agora, ligue 112. ${BANCO[0]}`, en: { nome: 'Police centre against scams', prazo: DIA_E_NOITE[1], como: `Guides people who fell for a scam and takes suspicious numbers. If it is happening now, call 112. ${BANCO[1]}` }, fonte: 'https://www.counterscam112.go.kr/', conferido: HOJE }],
  my: [{ id: 'golpe', nome: 'NSRC, centro nacional contra golpes', numero: '997', prazo: DIA_E_NOITE[0], como: `Ligue nas primeiras 24 horas depois de descobrir o golpe, para tentar bloquear as contas. ${BANCO[0]}`, en: { nome: 'NSRC, the national scam response centre', prazo: DIA_E_NOITE[1], como: `Call within 24 hours of finding out, to try to block the accounts. ${BANCO[1]}` }, fonte: 'https://www.malaysia.gov.my/en/categories/safety-and-community/cybersecurity/nsrc-997-hotline', conferido: HOJE }],
  nl: [{ id: 'golpe', nome: 'Fraudehelpdesk', numero: '088-786 7372', prazo: 'Segunda, terça, quinta e sexta, das 9h às 12h e das 13h às 15h30. Quarta, das 13h às 15h30. Fecha nos feriados', como: `Orienta e recebe denúncias de golpe. ${BANCO[0]}`, en: { nome: 'Fraudehelpdesk', prazo: 'Monday, Tuesday, Thursday and Friday, 9 am to noon and 1 pm to 3:30 pm. Wednesday, 1 pm to 3:30 pm. Closed on public holidays', como: `Gives advice and takes reports of scams. ${BANCO[1]}` }, fonte: 'https://www.fraudehelpdesk.nl/contact/', conferido: HOJE }],
  nz: [{ id: 'golpe', nome: 'Netsafe', numero: '0508 638 723', prazo: 'De segunda a sexta, das 9h às 17h. Fecha em alguns feriados', como: `Orienta e recebe denúncias de golpe. ${BANCO[0]}`, en: { nome: 'Netsafe', prazo: 'Monday to Friday, 9 am to 5 pm. Closed on some public holidays', como: `Gives advice and takes reports of scams. ${BANCO[1]}` }, fonte: 'https://netsafe.org.nz/netsafe/contact-us', conferido: HOJE }],
  ph: [{ id: 'golpe', nome: 'Linha nacional contra golpes', numero: '1326', prazo: SEM_HORA[0], como: `Recebe denúncias de golpe. ${BANCO[0]}`, en: { nome: 'National Anti-Scam Hotline', prazo: SEM_HORA[1], como: `Takes reports of scams. ${BANCO[1]}` }, fonte: 'https://www.pna.gov.ph/article/cicc-scam-watch-ph-team-up-vs-12-holiday-online-scams', conferido: HOJE }],
  pk: [
    { id: 'escuta-celular', papel: 'escuta', nome: 'Rozan, linha de aconselhamento', numero: '0304 111 1741', prazo: 'De segunda a sexta, das 9h30 às 17h. No Ramadã, só até as 15h. A ligação é paga', como: ESCUTA[0], en: { nome: 'Rozan counselling helpline', prazo: 'Monday to Friday, 9:30 am to 5 pm. During Ramadan, only until 3 pm. The call is charged', como: ESCUTA[1] }, fonte: 'https://rozan.org/rozan-counseling-helpline/', conferido: HOJE },
    { id: 'golpe', ...NCCIA, como: `${NCCIA.como} ${BANCO[0]}`, en: { ...NCCIA.en, como: `${NCCIA.en.como} ${BANCO[1]}` } }, { id: 'denuncia', ...NCCIA }
  ],
  sg: [{ id: 'golpe', nome: 'ScamShield', numero: '1799', prazo: DIA_E_NOITE[0], como: `Diz se é golpe e, se você já caiu, leva você ao seu banco. Em perigo agora, ligue 999.`, en: { nome: 'ScamShield', prazo: DIA_E_NOITE[1], como: 'Tells you if it is a scam and, if you fell for it, directs you to your bank. In danger now, call 999.' }, fonte: 'https://www.scamshield.gov.sg/check-for-scams/scamshield-helpline/', conferido: HOJE }],
  // The official list has both. In 2020 the police announced another number in place of this one, and the list did not change
  td: [{ id: 'policia-2020', papel: 'policia', ...POLICIA, numero: '2020', alcance: 'Se o 117 não atender. Pode estar desativado', en: { ...POLICE, alcance: 'If 117 does not answer. It may no longer work' }, fonte: 'https://arcep.td/affectation_numerotation.html', conferido: HOJE }],
  // Two official sources, two ambulance numbers. The page of the region calls 8200 a public service
  tg: [{ id: 'ambulancia', ...AMBULANCIA, numero: '119', alcance: 'Segundo o governo da Região Marítima', en: { ...AMBULANCE, alcance: 'According to the government of the Maritime Region' }, fonte: 'https://gouvernorat-maritime.gouv.tg/', conferido: HOJE }, { id: 'ambulancia-8200', papel: 'ambulancia', ...AMBULANCIA, numero: '8200', alcance: 'Segundo o governo britânico', en: { ...AMBULANCE, alcance: 'According to the UK government' }, fonte: 'https://www.gov.uk/foreign-travel-advice/togo/health', conferido: HOJE }, { id: 'policia-celular', papel: 'policia', ...POLICIA, numero: '161', alcance: 'De celular, segundo os governos da França e do Canadá', en: { ...POLICE, alcance: 'From mobile phones, according to the governments of France and Canada' }, fonte: canada('togo'), conferido: HOJE }],
  th: [{ id: 'golpe', nome: 'AOC, centro oficial contra golpes na internet', numero: '1441', prazo: SEM_HORA[0], como: 'Tecle 1 para pedir o bloqueio da conta que recebeu o dinheiro.', en: { nome: 'AOC, the official centre against online scams', prazo: SEM_HORA[1], como: 'Press 1 to ask for the account that received the money to be blocked.' }, fonte: 'https://www.mdes.go.th/AOC1441/En', conferido: HOJE }],
  tj: [{ id: 'policia-fixo', papel: 'policia', ...POLICIA, numero: '02', alcance: 'De telefone fixo. Não atende em inglês', en: { ...POLICE, alcance: 'From a landline. No English spoken' }, fonte: 'https://mvd.tj/1237-phone-02-is-always-at-the-service-of-citizens.html', conferido: HOJE }],
  tn: [{ id: 'policia-campo', papel: 'policia', nome: 'Guarda Nacional', numero: '193', alcance: 'No campo e nas vilas pequenas, segundo o governo britânico', como: PADRAO.policia.como[0], en: { nome: 'National Guard', alcance: 'In rural areas and small villages, according to the UK government', como: PADRAO.policia.como[1] }, fonte: 'https://www.gov.uk/foreign-travel-advice/tunisia/getting-help', conferido: HOJE }],
  ua: [{ id: 'crianca-celular', papel: 'crianca', nome: 'Linha nacional para crianças e jovens (La Strada)', numero: '116 111', prazo: 'Em dias úteis, das 12h às 20h', alcance: 'Só de celular', como: CRIANCA[0], en: { nome: 'National hotline for children and youth (La Strada)', prazo: 'Weekdays, noon to 8 pm', alcance: 'From mobile phones only', como: CRIANCA[1] }, fonte: 'https://www.unicef.org/ukraine/stories/hot-lines', conferido: HOJE }],
  uy: [
    { id: 'escuta-fixo', papel: 'escuta', nome: 'Línea de Prevención del Suicidio (Línea Vida)', numero: '0800 0767', prazo: DIA_E_NOITE[0], alcance: 'De telefone fixo', como: ESCUTA[0], en: { nome: 'Suicide Prevention Line (Línea Vida)', prazo: DIA_E_NOITE[1], alcance: 'From a landline', como: ESCUTA[1] }, fonte: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/trabajando-juntos-para-prevenir-suicidio', conferido: HOJE },
    { id: 'crianca-celular', papel: 'crianca', nome: 'Línea Azul (INAU)', numero: '*5050', prazo: LINEA_AZUL[0], alcance: 'Só de celular', como: 'Para denunciar violência contra crianças. Em perigo agora, ligue 911.', en: { nome: 'Línea Azul (INAU)', prazo: LINEA_AZUL[1], alcance: 'From mobile phones only', como: 'To report violence against children. In danger now, call 911.' }, fonte: 'https://www.inau.gub.uy/linea-azul', conferido: HOJE }
  ],
  // The regulator says that 111 works on both operators. The police ask for 1111 on TVL. Since 2020 it has been called Vodafone, and that is the name shown on the phone
  vu: [
    { id: 'policia-vodafone', papel: 'policia', ...POLICIA, numero: '1111', alcance: 'Se o 111 não completar, pela operadora Vodafone, a antiga TVL', en: { ...POLICE, alcance: 'If 111 does not connect, on the Vodafone network, formerly TVL' }, fonte: 'https://police.gov.vu/contact-us/3-police-emergency', conferido: HOJE },
    { id: 'ambulancia', nome: 'ProMedical', numero: '115', como: PADRAO.ambulancia.como[0], en: { nome: 'ProMedical', como: PADRAO.ambulancia.como[1] }, fonte: 'https://police.gov.vu/contact-us/3-police-emergency', conferido: HOJE },
    { id: 'ambulancia-hospital', papel: 'ambulancia', ...AMBULANCIA, numero: '112', alcance: 'Ambulância do hospital', en: { ...AMBULANCE, alcance: 'Hospital ambulance' }, fonte: 'https://www.trbr.vu/public-register/publications/latest-news/400-trr-warns-againts-hoax-and-maliciouscalls-to-emergency-numbers', conferido: HOJE }
  ]
};
