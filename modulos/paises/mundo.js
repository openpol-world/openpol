// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Services that work in many countries, shown when a contact is missing in the person's country.
const LIDO = '2026-12-23';
export default {
  tipo: 'pais', id: 'mundo', nome: 'Outro país', nomeEn: 'Another country', idiomas: ['pt', 'en'], fusos: [],
  portas: [
    { id: 'policia', quando: 'Perigo agora, só na União Europeia', nome: 'Emergência na União Europeia', numero: '112', prazo: 'De graça', como: 'Polícia, bombeiros e ambulância, em toda a União Europeia. Fora dela, ligue para a emergência do seu país.',
      en: { quando: 'Danger now, only in the European Union', nome: 'Emergency in the European Union', prazo: 'Free', como: 'Police, fire and ambulance, everywhere in the European Union. Outside it, call your country’s emergency number.' }, fonte: 'https://digital-strategy.ec.europa.eu/en/policies/112', conferido: LIDO },
    { id: 'ambulancia', nome: 'Emergência na União Europeia', numero: '112', prazo: 'De graça', como: 'Polícia, bombeiros e ambulância, em toda a União Europeia. Fora dela, ligue para a emergência do seu país.',
      en: { nome: 'Emergency in the European Union', prazo: 'Free', como: 'Police, fire and ambulance, everywhere in the European Union. Outside it, call your country’s emergency number.' }, fonte: 'https://digital-strategy.ec.europa.eu/en/policies/112', conferido: LIDO },
    { id: 'escuta', nome: 'Find A Helpline', link: 'https://findahelpline.com/', prazo: 'De graça e sem dizer o nome', como: 'Escolha o seu país e veja quem pode ouvir você. São mais de 175 países.',
      en: { nome: 'Find A Helpline', prazo: 'Free and anonymous', como: 'Choose your country and see who can listen to you. More than 175 countries.' }, fonte: 'https://findahelpline.com/', conferido: LIDO },
    { id: 'mulher', nome: 'Find A Helpline', link: 'https://findahelpline.com/', prazo: 'De graça e sem dizer o nome', como: 'Escolha o seu país e veja as linhas para violência em casa e violência sexual.',
      en: { nome: 'Find A Helpline', prazo: 'Free and anonymous', como: 'Choose your country and see the lines for domestic and sexual violence.' }, fonte: 'https://findahelpline.com/', conferido: LIDO },
    { id: 'crianca', nome: 'Child Helpline International', link: 'https://childhelplineinternational.org/helplines/', como: 'A lista das linhas de ajuda para crianças, país por país. Nem todo país tem uma.',
      en: { nome: 'Child Helpline International', como: 'The list of child helplines, country by country. Not every country has one.' }, fonte: 'https://childhelplineinternational.org/helplines/', conferido: LIDO },
    { id: 'abuso', nome: 'INHOPE', link: 'https://www.inhope.org/EN', prazo: 'Sem dizer o nome', como: 'Escolha o seu país e avise o canal oficial dele. Não abra, não salve e não envie a imagem.',
      en: { nome: 'INHOPE', prazo: 'Anonymous', como: 'Choose your country and tell its official channel. Do not open, save or send the image.' }, fonte: 'https://www.inhope.org/EN', conferido: LIDO },
    { id: 'stopncii', nome: 'StopNCII', link: 'https://stopncii.org/', prazo: 'De graça', como: 'A imagem não sai do aparelho. Para quem já era adulto na imagem.',
      en: { nome: 'StopNCII', prazo: 'Free', como: 'The image never leaves your device. For people who were adults in the image.' }, fonte: 'https://stopncii.org/', conferido: LIDO },
    { id: 'takeitdown', nome: 'Take It Down', link: 'https://takeitdown.ncmec.org/', prazo: 'De graça e sem dizer o nome', como: 'Para quem tinha menos de 18 anos na imagem. Ela não sai do aparelho. Vale nas plataformas que participam.',
      en: { nome: 'Take It Down', prazo: 'Free and anonymous', como: 'For people who were under 18 in the image. It never leaves the device. It works on the platforms that take part.' }, fonte: 'https://takeitdown.ncmec.org/', conferido: LIDO },
    { id: 'whatsapp', nome: 'Recuperar uma conta do WhatsApp', link: 'https://faq.whatsapp.com/1131652977717250', como: 'Página oficial de ajuda. O código de 6 dígitos é só seu: não passe a ninguém.',
      en: { nome: 'Recover a WhatsApp account', como: 'Official help page. The 6-digit code is only yours: give it to no one.' }, fonte: 'https://faq.whatsapp.com/1131652977717250', conferido: LIDO },
    { id: 'resgate', nome: 'No More Ransom', link: 'https://www.nomoreransom.org/pt/index.html', como: 'Veja se já existe uma ferramenta que abre os seus arquivos. Nem todo ataque tem solução. O conselho deles é não pagar.',
      en: { nome: 'No More Ransom', link: 'https://www.nomoreransom.org/en/index.html', como: 'See whether a tool to open your files already exists. Not every attack has a solution. Their advice is not to pay.' }, fonte: 'https://www.nomoreransom.org/pt/index.html', conferido: LIDO }
  ]
};
