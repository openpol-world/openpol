// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Sentence inviting people to find numbers for a country not yet listed. Single source for the Station, SOS and main page.
// The country comes from the device (modulos/onde.js) and nothing leaves it. When in doubt, no sentence: the screen asks.
import { PAISES, MUNDO } from '../modulos/indice.js';
import { onde, lugar } from '../modulos/onde.js';
import F from './falta.pt.js';

export const LINGUA_DA_FRASE = F.lang;
export const SIGLAS = 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TZ UA UG US UY UZ VC VE VN VU WS YE ZA ZM ZW'.split(' ');
const temos = new Set(PAISES.map(p => p.id.toUpperCase())), fusosDe = sigla => { const l = new Intl.Locale(`und-${sigla}`); return l.getTimeZones?.() ?? l.timeZones ?? []; };
const nossoFuso = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
export const siglaDoFuso = fuso => SIGLAS.find(s => !temos.has(s) && fusosDe(s).includes(fuso)) ?? null;
export function fraseQueFalta(fuso = nossoFuso(), aqui = onde(), linguas) {
  const l = lugar(fuso, linguas); if (aqui !== MUNDO.id || !l.certo || temos.has(l.sigla)) return null;
  const sigla = l.sigla ? SIGLAS.find(s => s === l.sigla) : siglaDoFuso(fuso); return sigla ? F.frase(sigla, new Intl.DisplayNames(F.lang, { type: 'region' }).of(sigla)) : F.geral;
}
export const fraseGeral = () => fraseQueFalta() ?? F.geral;
