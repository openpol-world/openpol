// The "country still missing" sentence in Portuguese; only the country articles are listed here.
const ARTIGOS = {
  o: 'AF AZ BH BJ BT BN BF BI KH QA KZ TD CL KW EC EG GA HT YE IR IQ JP DJ LA LS LB MW ML NP NE PA PK PY PE KE KG SN LK SD SS SR TJ TG TM UY UZ VN ZW CA',
  a: 'ZA AL DZ SA AM AU AT BE BY BO BA BG KP KR CI CR HR DK SK SI ER EE ET FI GM GE GR GT GY GN GQ GW HU ID IE IS IT JM JO LV LR LT LY MK MY MR FM MD MN NA NI NG NO NZ PG PL CF CG CD DO CZ RO RU RS SY SO SE CH TH TZ TN TR UA VE ZM CN',
  os: 'NL AE', as: 'PH BS MV SC KM SB MH'
}, NOMES = { MM: 'Mianmar', CD: 'República Democrática do Congo' };
export default {
  lang: 'pt-BR',
  geral: 'Falta o seu país. Ajude a achar os números certos.',
  frase(sigla, nome) { const artigo = Object.keys(ARTIGOS).find(a => ARTIGOS[a].split(' ').includes(sigla)); return `${artigo?.endsWith('s') ? 'Faltam' : 'Falta'} ${artigo ? `${artigo} ` : ''}${NOMES[sigla] ?? nome}. Ajude a achar os números certos.`; }
};
