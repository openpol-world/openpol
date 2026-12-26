// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The pages of the Lockup: the program lives in carceragem/. Only the menu and icons of the call's pages come in here, and only the program of the open room.
import { $ } from './comum.js';
if ($('.cr')) import('../carceragem/cena.js');
if ($('.lb-escuta')) import('../carceragem/laboratorio.js');
if ($('.vz-cena')) import('../carceragem/vazia.js');
