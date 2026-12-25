// Steps for those whose work has stopped, by kind of place. The base is for everyone; each kind puts its own steps first.
const REDE = { acao: 'Take the affected devices off the network. Do not delete anything.', porque: 'This helps hold back the attack, and it keeps the evidence for whoever investigates.' };
const BANCO = { acao: 'Call the bank, on the number on your card, and say what happened.', porque: 'Ask them to watch for new payments and to block any access you do not recognize.' };
const CONTAS = { acao: 'Freeze any change to the accounts you pay into.', porque: 'In the confusion, a fake “we changed banks” message can slip through. Confirm by voice, on a number you already had.' };
const RESGATE = { acao: 'Do not pay a ransom. Check No More Ransom first.', porque: 'Paying does not guarantee you get anything back. The site has keys for some attacks.', contato: 'resgate' };
const AVISO = { acao: 'Tell your team and your customers through a channel that was not affected.', porque: 'People who know what happened do not pay fake invoices, and they wait for you.', vai: 'avisos' };
const HOJE = [
  { acao: 'Publish the emergency page.', porque: 'A simple page tells people you are still there and how to reach you.', vai: 'pagina' },
  { acao: 'Set up a temporary channel, on a clean device and with new passwords.', porque: 'The attacker may have the old channel.' },
  { acao: 'If you have insurance, tell the insurer before you touch the machines.', porque: 'The contract may require it.' },
  { acao: 'Make a police report too, and keep the number.', porque: 'Banks, insurers and platforms often ask for it.' },
  { acao: 'If people’s data may have leaked, check today how long you have to tell them.', porque: 'The law often gives only a few days. Talk to whoever handles this in your organization.', contato: 'dados' }];
const TRES = [
  { acao: 'Start taking orders again in a new spreadsheet, on a clean device.', porque: 'Type in only what you need. Do not copy files from the affected machine.' },
  { acao: 'Call a technician you trust to find how the attackers got in.', porque: 'Turning things back on before that can bring the attack back.' },
  { acao: 'Test the backup on a separate device.', porque: 'A backup that has never been tested may not open.' },
  { acao: 'Report the attack to whoever handles this in your country.', porque: 'They bring the cases together and may guide you. Set the records aside, with date and time.', contato: 'incidente' }];
const t = (nome, hora, hoje = [], tres = []) => ({ nome, hora: [...hora, REDE, AVISO, BANCO, CONTAS, RESGATE], hoje: [...hoje, ...HOJE], tres: [...tres, ...TRES] });
export const TIPOS = {
  saude: t('Hospital, clinic or doctor’s office', [
    { acao: 'Patients first. Start your contingency plan and switch to paper.', porque: 'Care cannot wait for the system. Keep names, allergies, medicines and times at hand, checked by two people.' },
    { acao: 'Tell the emergency services that send you patients, and the units nearby.', porque: 'They need to know what you can and cannot take in right now.' }],
    [{ acao: 'Call everyone who has a procedure today or tomorrow.', porque: 'Use the paper schedule and what your team remembers to rebuild the list.' }]),
  escola: t('School, nursery or training center', [
    { acao: 'Keep track of arrivals and departures on paper: who can pick up each student.', porque: 'The children’s safety comes before grades and before the system.' }],
    [{ acao: 'Tell the families with a paper note and through the channel they already know.', porque: 'A new number, on its own, looks like a scam.' }], [{ acao: 'Rebuild the attendance and contact lists on paper, class by class.', porque: 'Everything can start again from there, without the affected machine.' }]),
  comercio: t('Shop, restaurant or delivery', [
    { acao: 'Keep selling on paper: order, amount, name and phone number.', porque: 'One sheet per order keeps the door open today.' },
    { acao: 'Take payments only through your card machine or your bank’s official app.', porque: 'And on a device that was not affected.' }], [], [{ acao: 'Count the stock of what sells most.', porque: 'Ten items counted well are enough to sell with confidence.' }]),
  servico: t('Office, workshop, salon or service', [
    { acao: 'Rebuild the schedule for today and tomorrow on paper.', porque: 'Phones, receipts and what your team remembers all help.' }], [{ acao: 'Go over this week’s payments with your accountant.', porque: 'Wages and taxes have due dates. Your accountant has a copy of part of the data.' }]),
  publico: t('Association, NGO or public service', [
    { acao: 'Keep serving people in person, with a paper form.', porque: 'People who depend on you still need a way in.' },
    { acao: 'List who is at risk without your service, and call them first.', porque: 'Not everyone can wait for the system to come back.' }])
};
export const ETAPAS = { hora: 'First hour', hoje: 'Still today', tres: 'By the third day' };
export const MOCHILA = [
  ['papel', 'A contact list on paper', 'Bank, accountant, insurer, technician, suppliers and ten customers. There is a sheet ready to print below.'],
  ['copia', 'A copy of the data off the network', 'A drive that stays unplugged. Every three months, test that it opens.'],
  ['etapas', 'Two-step verification on the main accounts', 'E-mail, bank, messages and social networks. Keep the recovery codes on paper.'],
  ['dominio', 'The website address in the organization’s name', 'You need access to it too, not only whoever built the site.'],
  ['pagina', 'The emergency page, ready', 'Make it now, without a rush, and keep the file off the network.'],
  ['avisos', 'The notices, already written', 'For customers, suppliers and the team.'],
  ['pessoas', 'Who decides and who steps in', 'Two names to talk to the bank and two to talk to the public.'],
  ['ensaio', 'A 30-minute drill', '“Tomorrow nothing turns on.” Each person says what they would do. Write down what was missing.']
];
