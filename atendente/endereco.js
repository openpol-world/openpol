// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Address of the conversation server. Empty means closed: the page requests nothing and shows no talk button.
export const ENDERECO = 'https://chat.openpol.workers.dev';
export const ENDERECO_NEOCOP = 'https://chat.openpol.workers.dev';
// The new ear, for Neo and the Station: the person's voice goes, through our server, to ElevenLabs, which turns it into text. When off, the browser does the listening. When you change it, run node atendente/saber.mjs.
export const OUVIDO = true;
