// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Official contacts for Colombia, read at the source.
const LIDO = '2026-12-23';
export default {
  tipo: 'pais', id: 'co', nome: 'Colômbia', idiomas: ['es'], fusos: ['America/Bogota'],
  portas: [
    { id: 'policia', nome: 'Emergência', numero: '123', como: 'É a linha de emergência da página da Polícia Nacional.', en: { nome: 'Emergency', como: 'The emergency line on the National Police page.' }, fonte: 'https://www.policia.gov.co/', conferido: LIDO },
    // National law calls 123 the single number, but only the Bogotá page says it handles health emergencies.
    { id: 'ambulancia', nome: 'Emergência', numero: '123', alcance: 'Para ambulância, só conferimos em Bogotá', como: 'Diga onde a pessoa está e o que aconteceu.', en: { nome: 'Emergency', alcance: 'For an ambulance, we have only checked Bogotá', como: 'Say where the person is and what happened.' }, fonte: 'https://bogota.gov.co/servicios/linea-123', conferido: '2026-12-24' },
    { id: 'escuta', nome: 'Linha 106', numero: '106', prazo: 'Atende 24 horas, todos os dias, de graça', como: 'Fale com alguém quando ficar pesado demais. Em perigo agora, ligue 123.', en: { nome: 'Line 106', prazo: 'Open 24 hours, every day, free', como: 'Talk to someone when it gets too heavy. In danger now, call 123.' }, fonte: 'https://minsalud.gov.co/salud/publica/salud-mental/Paginas/linea-106.aspx', conferido: LIDO },
    { id: 'mulher', nome: 'Linha 155', numero: '155', como: 'É a linha para mulheres da página da Polícia Nacional. Em perigo agora, ligue 123.', en: { nome: 'Line 155', como: 'The line for women on the National Police page. In danger now, call 123.' }, fonte: 'https://www.policia.gov.co/', conferido: LIDO },
    { id: 'crianca', nome: 'Linha 141, do ICBF', numero: '141', prazo: 'Atende 24 horas, de graça', como: 'O ICBF é o órgão do governo que protege as crianças.', en: { nome: 'Line 141, from ICBF', prazo: 'Open 24 hours, free', como: 'ICBF is the government body that protects children.' }, fonte: 'https://www.icbf.gov.co/', conferido: LIDO },
    { id: 'golpe', nome: 'Superintendencia Financiera', numero: '018000 120 100', prazo: 'De graça, no país inteiro', como: 'Avise primeiro o seu banco. Este é o órgão do governo que fiscaliza os bancos.', en: { nome: 'Superintendencia Financiera', prazo: 'Free, in the whole country', como: 'Tell your bank first. This is the government body that oversees banks.' }, fonte: 'https://www.superfinanciera.gov.co/', conferido: LIDO }
  ]
};
