// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The only file that changes on publication day. While it is empty, the screens say the project is not published yet.
// EMERGENCY: if something goes wrong with the vault, change true to false here. Within minutes all screens stop accepting money, including the other-coins box.
const COFRE_ABERTO = true;
// Three keys, and every expense needs two. The address is copied from the record of the decision, never typed; endereco.test.js checks it.
export const COFRE = { nome: 'Bitcoin', endereco: 'bc1qwcyqmkapd5glgekgrwf3q4ct2epdsxp2jeslwv3q6269hxk9uftqhtg5qe', outros: [] };
/** The only house e-mail. The pages read it from here, and no other place writes it */
export const CORREIO = 'OpenPOL-World@proton.me';
export const PUBLICACAO = {
  casa: 'https://github.com/openpol-world/openpol',
  site: 'https://openpol-world.github.io/openpol/',
  dia: '2026-12-25', // the day of the call. The age of voting accounts is counted from it
  cofre: COFRE_ABERTO ? COFRE : null,
  // The NOWPayments box for other coins; the key is the public one. With null, or with the vault closed, it must not show
  outraMoeda: 'https://nowpayments.io/embeds/donation-widget?api_key=577372b3-7e04-4689-acea-2015afdd969b',
};
const casa = () => PUBLICACAO.casa.replace(/\/+$/, '');
/** The address of the pages as it is read and dictated: without the https:// and without the final slash */
export const comoSeLe = site => site.replace(/^https?:\/\/|\/+$/g, '');
/** An address inside the project, or null while it is not published */
export const noProjeto = (caminho = '') => casa() ? casa() + caminho : null;
export const avisarDoacao = (final, horas) => noProjeto(`/issues/new?template=4-quero-ser-membro.yml&title=${encodeURIComponent(`[member] ${final}`)}&final=${final}&horas=${horas}`);
export const pegarTarefa = (id, titulo) => id === 'fo1' ? noProjeto('/issues/new?template=0-ensine-nossa-ia.yml') : noProjeto(`/issues/new?template=1-quero-esta-tarefa.yml&title=${encodeURIComponent(`[${id}] ${titulo}`)}`);
