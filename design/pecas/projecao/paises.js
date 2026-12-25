// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The country the person said, for the scene "Your place". The name comes from the browser itself, in the language of the page and in English. Nothing is stored or sent.
/** [longitude, latitude] of a point inside each country, rounded */
export const ONDE = Object.fromEntries(`AF 66 34,AL 20 41,DZ 3 28,AD 2 43,AO 18 -12,AG -62 17,AR -64 -34,AM 45 40,AU 134 -25,AT 14 47,AZ 48 40,BS -77 24,BH 51 26,BD 90 24,BB -60 13,BY 28 53,BE 4 51,BZ -88 17,BJ 2 9,BT 90 27,BO -65 -17,BA 18 44,BW 24 -22,BR -53 -11,BN 115 4,BG 25 43,BF -2 12,BI 30 -3,CV -24 16,KH 105 13,CM 12 6,CA -106 56,CF 21 7,TD 19 15,CL -71 -33,CN 104 35,CO -74 4,KM 43 -12,CG 15 -1,CD 24 -3,CR -84 10,CI -6 7,HR 16 45,CU -78 22,CY 33 35,CZ 15 50,DK 9 56,DJ 43 12,DM -61 15,DO -70 19,EC -78 -1,EG 30 27,SV -89 14,GQ 10 2,ER 39 15,EE 26 59,SZ 31 -26,ET 40 9,FJ 178 -18,FI 26 63,FR 2 47,GA 12 -1,GM -15 13,GE 43 42,DE 10 51,GH -1 8,GR 22 39,GD -62 12,GT -90 16,GN -10 10,GW -15 12,GY -59 5,HT -72 19,HN -87 15,HU 19 47,IS -19 65,IN 79 22,ID 114 -2,IR 54 32,IQ 44 33,IE -8 53,IL 35 31,IT 12 43,JM -77 18,JP 138 37,JO 37 31,KZ 67 48,KE 38 0,KI 173 1,KP 127 40,KR 128 36,KW 48 29,KG 75 41,LA 103 19,LV 25 57,LB 36 34,LS 28 -30,LR -9 6,LY 17 27,LI 10 47,LT 24 55,LU 6 50,MG 47 -19,MW 34 -13,MY 102 4,MV 73 3,ML -4 17,MT 14 36,MH 171 7,MR -10 20,MU 58 -20,MX -102 23,FM 158 7,MD 29 47,MC 7 44,MN 104 47,ME 19 43,MA -7 32,MZ 35 -18,MM 96 21,NA 17 -22,NR 167 -1,NP 84 28,NL 5 52,NZ 172 -41,NI -85 13,NE 8 17,NG 8 10,MK 22 42,NO 9 61,OM 56 21,PK 70 30,PW 134 7,PS 35 32,PA -80 9,PG 144 -6,PY -58 -23,PE -75 -10,PH 122 13,PL 19 52,PT -8 40,QA 51 25,RO 25 46,RU 90 61,RW 30 -2,KN -63 17,LC -61 14,VC -61 13,WS -172 -14,SM 12 44,ST 7 0,SA 45 24,SN -14 14,RS 21 44,SC 55 -5,SL -12 8,SG 104 1,SK 19 49,SI 15 46,SB 160 -9,SO 46 5,ZA 24 -29,SS 31 7,ES -4 40,LK 81 7,SD 30 15,SR -56 4,SE 15 62,CH 8 47,SY 38 35,TW 121 24,TJ 71 39,TZ 35 -6,TH 101 15,TL 126 -9,TG 1 8,TO -175 -21,TT -61 10,TN 9 34,TR 35 39,TM 59 39,TV 179 -8,UG 32 1,UA 31 49,AE 54 24,GB -2 54,US -98 39,UY -56 -33,UZ 63 41,VU 167 -16,VA 12 42,VE -66 7,VN 106 16,YE 48 15,ZM 28 -14,ZW 30 -19,XK 21 43,HK 114 22`.split(',').map(x => { const [c, lon, lat] = x.split(' '); return [c, [+lon, +lat]]; }));
const nua = t => t.toLowerCase().normalize('NFD').replace(/(?<=\p{Script=Latin})\p{M}+/gu, '').normalize('NFC').replace(/[’ʼ]/g, "'");
/** What many people call their own country, and the browser does not say */
const OUTROS = { US: ['eua', 'usa', 'u.s.', 'ee. uu.', 'eeuu'], GB: ['uk', 'england', 'inglaterra', 'angleterre', 'scotland', 'escocia'] };
/** Where the person said they are: [longitude, latitude], or null if no line brings a country. The newest line counts and, within it, the last name */
export function paisEm(falas, lingua) {
  let nomes; try { nomes = [...new Set([lingua, 'en'])].map(l => new Intl.DisplayNames(l, { type: 'region', fallback: 'none' })); } catch { return null; }
  const lista = Object.keys(ONDE).flatMap(c => [...nomes.map(n => nua(n.of(c) ?? '')), ...(OUTROS[c] ?? [])].filter(Boolean).map(n => (/\p{Script=Cyrillic}/u.test(n) ? [c, n.replace(/[аяйьеи]$/u, ''), 3] : [c, n, 0])));
  for (const fala of [...falas].reverse()) {
    const t = nua(String(fala ?? '')); let melhor = null;
    for (const [c, n, cresce] of lista) for (let i = t.indexOf(n); i >= 0; i = t.indexOf(n, i + 1)) {
      // Chinese, Japanese and languages that attach the particle to the name have no space: there it is enough to contain it. In the others the name is a whole word, and in Russian its ending changes
      if (/\p{Script=Latin}|\p{Script=Cyrillic}/u.test(n) && (/\p{L}/u.test(t[i - 1] ?? '') || /^\p{L}*/u.exec(t.slice(i + n.length))[0].length > cresce)) continue;
      const fim = i + n.length; if (!melhor || fim > melhor.fim || (fim === melhor.fim && n.length > melhor.n)) melhor = { c, fim, n: n.length };
    }
    if (melhor) return ONDE[melhor.c];
  }
  return null;
}
