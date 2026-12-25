// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Official contacts for India, read at the source.
const LIDO = '2026-12-23', APOIO = 'https://ntf.education.gov.in/student-support-resources/', LINHAS = 'https://depwd.gov.in/en/others-helplines/';
export default {
  tipo: 'pais', id: 'in', nome: 'Índia', idiomas: ['hi', 'en'], fusos: ['Asia/Calcutta', 'Asia/Kolkata'],
  portas: [
    { id: 'unico', nome: 'Emergência', numero: '112', prazo: 'Atende 24 horas, todos os dias', como: 'Polícia, bombeiros e ambulância, no país inteiro.', en: { nome: 'Emergency', prazo: 'Open 24 hours, every day', como: 'Police, fire and ambulance, across the whole country.' }, fonte: APOIO, conferido: LIDO },
    { id: 'escuta', nome: 'Tele-MANAS', numero: '14416', prazo: 'Atende 24 horas, todos os dias', como: 'Apoio em saúde mental. Também em 1800-891-4416.', en: { nome: 'Tele-MANAS', prazo: 'Open 24 hours, every day', como: 'Mental health support. Also on 1800-891-4416.' }, fonte: APOIO, conferido: LIDO },
    { id: 'mulher', nome: 'Linha das mulheres', numero: '181', prazo: 'Atende 24 horas, todos os dias', como: 'Em perigo agora, ligue 112.', en: { nome: 'Women’s Helpline', prazo: 'Open 24 hours, every day', como: 'In danger now, call 112.' }, fonte: LINHAS, conferido: LIDO },
    { id: 'crianca', nome: 'Child Line', numero: '1098', prazo: 'Atende 24 horas, todos os dias', como: 'Para crianças em dificuldade ou em risco.', en: { nome: 'Child Line', prazo: 'Open 24 hours, every day', como: 'For children in distress or at risk.' }, fonte: LINHAS, conferido: LIDO },
    { id: 'golpe', nome: 'Linha do crime digital', numero: '1930', prazo: 'Atende 24 horas, todos os dias', como: 'Para golpe, abuso e assédio na internet. Avise também o seu banco.', en: { nome: 'Cyber crime line', prazo: 'Open 24 hours, every day', como: 'For online fraud, abuse and harassment. Tell your bank too.' }, fonte: APOIO, conferido: LIDO },
    { id: 'odio', nome: 'Linha do crime digital', numero: '1930', prazo: 'Atende 24 horas, todos os dias', como: 'Para golpe, abuso e assédio na internet.', en: { nome: 'Cyber crime line', prazo: 'Open 24 hours, every day', como: 'For online fraud, abuse and harassment.' }, fonte: APOIO, conferido: LIDO },
    { id: 'direitos', quando: 'Pessoa idosa em dificuldade', nome: 'Linha da pessoa idosa', numero: '14567', como: 'Saúde, apoio na Justiça e proteção contra abuso.', en: { nome: 'Elderly Helpline', como: 'Health, legal aid and protection from abuse.' }, fonte: LINHAS, conferido: LIDO }
  ]
};
