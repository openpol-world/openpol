// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Our AI: the text is already on the page. The drawing of the seven steps takes the place of the list.
import { $, juntarGente } from './comum.js';
const nasce = $('#nasce'); import('../forja/nascer.js').then(m => m.nascimento()).then(d => nasce.replaceChildren(d), () => {});
juntarGente('calma');
