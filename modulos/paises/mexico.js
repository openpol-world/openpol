// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Official contacts for Mexico, read at the source. The women's line is missing: the number was only found in the press.
const LIDO = '2026-12-23';
export default {
  tipo: 'pais', id: 'mx', nome: 'México', idiomas: ['es'],
  fusos: ['America/Mexico_City', 'America/Cancun', 'America/Merida', 'America/Monterrey', 'America/Matamoros', 'America/Chihuahua', 'America/Ciudad_Juarez', 'America/Ojinaga', 'America/Mazatlan', 'America/Bahia_Banderas', 'America/Hermosillo', 'America/Tijuana'],
  portas: [
    { id: 'unico', nome: 'Emergência', numero: '911', prazo: 'De graça', como: 'Emergência médica, polícia e proteção civil, em todo o país.', en: { nome: 'Emergency', prazo: 'Free', como: 'Medical emergencies, police and civil protection, in the whole country.' }, fonte: 'https://www.gob.mx/911/articulos/que-es-el-911emergencias?idiom=es', conferido: '2026-12-24' },
    { id: 'escuta', nome: 'Línea de la Vida', numero: '800 911 2000', como: 'Saúde mental e dependência. Em perigo agora, ligue 911.', en: { nome: 'Línea de la Vida', como: 'Mental health and addiction. In danger now, call 911.' }, fonte: 'https://www.gob.mx/lineadelavida/videos/llama-a-la-linea-de-la-vida-800-911-2000?idiom=es', conferido: LIDO },
    { id: 'golpe', nome: 'CONDUSEF', numero: '55 53 400 999', como: 'Avise primeiro o seu banco. A CONDUSEF é o órgão do governo que orienta quem usa bancos.', en: { nome: 'CONDUSEF', como: 'Tell your bank first. CONDUSEF is the government body that advises bank customers.' }, fonte: 'https://www.condusef.gob.mx/', conferido: '2026-12-24' },
    { id: 'denuncia', nome: 'Guardia Nacional', numero: '088', como: 'É o número que a página da CONDUSEF sobre fraudes indica.', en: { nome: 'Guardia Nacional', como: 'The number given by the CONDUSEF page about fraud.' }, fonte: 'https://phpapps.condusef.gob.mx/fraudes_financieros/index.php', conferido: LIDO },
    { id: 'incidente', nome: 'CERT-MX, da Guardia Nacional', link: 'https://www.gob.mx/gncertmx?tab=Reporta%20un%20delito%20cibern%C3%A9tico', como: 'Tem um formulário para contar um crime digital.', en: { nome: 'CERT-MX, from the Guardia Nacional', como: 'It has a form to report a digital crime.' }, fonte: 'https://www.gob.mx/gncertmx?tab=Reporta%20un%20delito%20cibern%C3%A9tico', conferido: LIDO }
  ]
};
