// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Where to report today, in each country, a crime that is not happening right now. The facts live here; the words, in denuncia.<code>.js.
// The bar is the one for contacts (validar.js): only what someone read on an official page gets in, with its address and the day it was read.
// `guarda` repeats what the page says in so many words: anonima, podeAnonima, semNome (no need to say who you are) or sigilosa. If the page says nothing, the field is left out.
// Crimes against children are not here: they have the child's path. Danger right now is not here either: that is the emergency number, in paises/.
const L = '2026-12-25', PF = 'https://www.gov.br/pf/pt-br/canais_atendimento/comunicacao-de-crimes', MPF = 'https://www.mpf.mp.br/servicos/denuncias/denuncias-e-pedidos-de-informacao', GC = 'https://web.guardiacivil.es/es/tramites/denuncias/denuncia-electronica/', SEGURO = 'https://www.masecurite.interieur.gouv.fr/fr/demarches-en-ligne', DCI = 'https://www.dci.go.ke/see-crime-report-crime', NPA = 'https://www.npa.go.jp/goiken_index.html';
const zap = n => `https://wa.me/${n}`;
/** The channel of one state of Brazil. All twenty-seven look the same, and only what each page says changes */
const uf = (sigla, lugar, numero, guarda, fonte, mais) => ({ id: `br-${sigla}`, nome: numero ? `Disque Denúncia ${numero.length < 4 ? numero : ''}`.trim() : 'Denúncia pela internet', lugar, numero, guarda, fonte, conferido: L, ...mais });
/**
 * By country: { id, nome, lugar, numero, whatsapp, link, guarda, gratis, horario, fonte, mais, conferido }. mais: the other official pages where we read what the first one does not say.
 * lugar: only valid in that state or region. horario: '24h', or [days, from, to], with days 'todos', 'uteis' or, when the page does not say the days, 'horas'. What the channel takes, and what it asks for, is in `diz`, by id.
 */
export const CANAIS = Object.freeze({
  br: [
    { id: 'br-pf', nome: 'Comunica PF, da Polícia Federal', link: PF, guarda: 'podeAnonima', fonte: PF, conferido: L },
    { id: 'br-mpf', nome: 'Ministério Público Federal', link: MPF, guarda: 'sigilosa', fonte: MPF, conferido: L },
    uf('ac', 'Acre', '181', 'anonima', 'https://agencia.ac.gov.br/seguranca-publica-intensifica-divulgacao-dos-numeros-emergenciais-no-interior-do-acre/', { horario: '24h' }),
    uf('al', 'Alagoas', '181', 'anonima', 'https://disquedenuncia.seguranca.al.gov.br/start', { link: 'https://disquedenuncia.seguranca.al.gov.br/start', gratis: true, horario: '24h', mais: ['https://alagoasdigital.al.gov.br/servico/748'] }),
    uf('ap', 'Amapá', undefined, 'semNome', 'https://denunciasdgpc.portal.ap.gov.br/', { link: 'https://denunciasdgpc.portal.ap.gov.br/' }),
    uf('am', 'Amazonas', '181', 'anonima', 'https://www.ssp.am.gov.br/seaint/', { gratis: true, horario: '24h' }),
    uf('ba', 'Bahia', '181', 'anonima', 'https://www.ba.gov.br/policiacivil/648/denuncia-anonima', { link: 'https://disquedenuncia.ssp.ba.gov.br/denuncie-aqui/', horario: '24h' }),
    uf('ce', 'Ceará', '181', 'semNome', 'https://disquedenuncia181.sspds.ce.gov.br/', { link: 'https://disquedenuncia181.sspds.ce.gov.br/tipos-denuncia/', whatsapp: zap('558531010181') }),
    uf('df', 'Distrito Federal', '197', 'anonima', 'https://www.agenciabrasilia.df.gov.br/w/pcdf-lanca-chatbot-para-ampliar-canal-de-denuncias-anonimas', { mais: ['https://www.agenciabrasilia.df.gov.br/w/canal-e-lancado-para-denuncias-de-furto-e-roubo-de-cabos-de-energia'], link: 'https://www.pcdf.df.gov.br/servicos/197', whatsapp: zap('5561986261197'), gratis: true, horario: '24h' }),
    uf('es', 'Espírito Santo', '181', 'anonima', 'https://disquedenuncia181.es.gov.br', { link: 'https://disquedenuncia181.es.gov.br', whatsapp: zap('5527992538181'), horario: '24h', mais: ['https://disquedenuncia181.es.gov.br/institucional'] }),
    uf('go', 'Goiás', '181', 'sigilosa', 'https://disquedenuncia181.ssp.go.gov.br/', { link: 'https://disquedenuncia181.ssp.go.gov.br/' }),
    uf('ma', 'Maranhão', '181', 'sigilosa', 'https://www.ssp.ma.gov.br/disque-denuncia/', { link: 'https://disquedenuncia.ssp.ma.gov.br/denuncia', whatsapp: zap('5598992248660') }),
    uf('mt', 'Mato Grosso', '197', 'anonima', 'https://www.sesp.mt.gov.br/-/18734882-ciosp-registra-mais-de-7-mil-denuncias-anonimas-em-2021', { link: 'https://portal2.sesp.mt.gov.br/e-denuncias/servlet/sesp.edenuncia.home', gratis: true, horario: '24h' }),
    uf('ms', 'Mato Grosso do Sul', '181', 'anonima', 'https://www.181.ms.gov.br/', { link: 'https://www.181.ms.gov.br/', gratis: true, horario: '24h' }),
    uf('mg', 'Minas Gerais', '181', 'anonima', 'https://www.mg.gov.br/servico/denunciar-um-crime-anonimamente-no-181', { link: 'https://www.denuncia181.mg.gov.br/inicio', gratis: true, horario: '24h' }),
    uf('pa', 'Pará', '181', 'anonima', 'https://pisp.segup.pa.gov.br/disquedenuncia/', { link: 'https://pisp.segup.pa.gov.br/disquedenuncia/', mais: ['https://segup.pa.gov.br/noticias/informa%C3%A7%C3%B5es-para-disque-den%C3%BAncia-contribuem-para-desarticular-crimes'] }),
    uf('pb', 'Paraíba', undefined, 'anonima', 'https://auniao.pb.gov.br/noticias/caderno_paraiba/plataforma-ganha-novos-recursos', { link: 'https://197.pc.pb.gov.br/' }),
    uf('pr', 'Paraná', '181', 'semNome', 'https://www.181.pr.gov.br/Pagina/Como-denunciar', { link: 'https://www.denuncia181.pr.gov.br/validar-momento-crime', gratis: true, horario: ['todos', '8:00', '23:00'], mais: ['https://www.pmpr.pr.gov.br/servicos/Seguranca/Denuncia/Acionar-o-Disque-Denuncia-181-9Ooq2WNG'] }),
    uf('pe', 'Pernambuco', '181', 'anonima', 'https://www.sds.pe.gov.br/mais/ouvidoria/sobre', { gratis: true, mais: ['https://www.sds.pe.gov.br/noticias/12098-denuncia-anonima-pelo-181-da-ouvidoria-da-sds-leva-a-prisao-de-feminicida'] }),
    uf('pi', 'Piauí', '0800 086 0190', 'anonima', 'https://www.pi.gov.br/governo-do-piaui-facilita-denuncias-e-registra-mais-de-50-mil-ocorrencias-pelo-bo-facil-saiba-como-usar/', { nome: 'BO Fácil', gratis: true, horario: '24h' }),
    uf('rj', 'Rio de Janeiro', '(21) 2253-1177', 'anonima', 'https://disquedenuncia.org.br/', { link: 'https://www.disquedenuncia.org.br/denuncie', whatsapp: zap('552122531177'), mais: ['https://sepm.rj.gov.br/perguntas-frequentes/'] }),
    uf('rn', 'Rio Grande do Norte', '181', 'anonima', 'https://www.policiacivil.rn.gov.br/materia/policia-civil-prende-dois-suspeitos-de-duplo-homicidio-e-ocultacao-de-cadaver-em-mossoro/'),
    uf('rs', 'Rio Grande do Sul', '181', 'anonima', 'https://ssp.rs.gov.br/disque-denuncia', { link: 'https://ssp.rs.gov.br/denuncia-digital', gratis: true, horario: '24h' }),
    uf('ro', 'Rondônia', '197', undefined, 'https://rondonia.ro.gov.br/pc/contato/'),
    uf('rr', 'Roraima', '197', 'semNome', 'https://diskdenuncia.policiacivil.rr.gov.br/', { link: 'https://diskdenuncia.policiacivil.rr.gov.br/denuncia', whatsapp: zap('5595984125657') }),
    uf('sc', 'Santa Catarina', '181', 'anonima', 'https://pc.sc.gov.br/?page_id=51', { link: 'https://denuncias.pc.sc.gov.br/', whatsapp: zap('5548988440083'), gratis: true, horario: '24h', mais: ['https://pc.sc.gov.br/?page_id=55'] }),
    uf('sp', 'São Paulo', '181', 'anonima', 'https://www.al.sp.gov.br/noticia/?id=488523', { link: 'https://www.webdenuncia.sp.gov.br/cidadao/denuncie', horario: '24h', mais: ['https://www.agenciasp.sp.gov.br/veja-como-fazer-uma-denuncia-anonima-para-a-policia-de-sao-paulo-utilizando-o-web-denuncia/'] }),
    uf('se', 'Sergipe', '181', 'anonima', 'https://policiacivil.se.gov.br/policia-civil-prende-investigado-por-homicidio-em-itabaianinha/')
  ],
  pt: [
    { id: 'pt-queixa', nome: 'Queixa Eletrónica', link: 'https://queixaselectronicas.mai.gov.pt/', fonte: 'https://queixaselectronicas.mai.gov.pt/', conferido: L },
    { id: 'pt-mp', nome: 'Ministério Público', link: 'https://www.ministeriopublico.pt/faq/onde-posso-apresentar-uma-queixa', guarda: 'podeAnonima', fonte: 'https://dciap.ministeriopublico.pt/faq/procedimento-criminal', conferido: L }
  ],
  us: [
    { id: 'us-local', nome: 'Local police', link: 'https://www.usa.gov/report-crime', fonte: 'https://www.usa.gov/report-crime', conferido: L },
    { id: 'us-fbi', nome: 'FBI', numero: '1-800-225-5324', link: 'https://tips.fbi.gov/', gratis: true, fonte: 'https://www.usa.gov/agencies/federal-bureau-of-investigation', mais: ['https://www.usa.gov/report-crime', 'https://www.ic3.gov/'], conferido: L },
    { id: 'us-ic3', nome: 'IC3, Internet Crime Complaint Center', link: 'https://www.ic3.gov/', fonte: 'https://www.ic3.gov/', conferido: L }
  ],
  gb: [
    { id: 'gb-101', nome: 'Police, 101', numero: '101', link: 'https://www.gov.uk/contact-police', gratis: true, fonte: 'https://www.gov.uk/contact-police', conferido: L },
    { id: 'gb-crimestoppers', nome: 'Crimestoppers', numero: '0800 555 111', link: 'https://crimestoppers-uk.org/give-information', guarda: 'anonima', gratis: true, horario: '24h', fonte: 'https://crimestoppers-uk.org/give-information', mais: ['https://crimestoppers-uk.org/give-information/anonymity-guaranteed', 'https://crimestoppers-uk.org/give-information/information-we-cannot-use', 'https://www.gov.uk/report-crime'], conferido: L },
    { id: 'gb-fraude', nome: 'Report Fraud', lugar: 'inglaterra-gales', numero: '0300 123 2040', link: 'https://www.reportfraud.police.uk/reporting-a-fraud', fonte: 'https://www.gov.uk/report-suspicious-emails-websites-phishing/report-fraud-and-cyber-crime', conferido: L },
    { id: 'gb-escocia', nome: 'Police Scotland', lugar: 'escocia', numero: '101', link: 'https://www.scotland.police.uk/contact-us/how-to-report-a-crime/', guarda: 'podeAnonima', fonte: 'https://www.scotland.police.uk/contact-us/how-to-report-a-crime/', conferido: L },
    { id: 'gb-irlanda', nome: 'PSNI', lugar: 'irlanda-do-norte', numero: '101', link: 'https://www.psni.police.uk/report', guarda: 'podeAnonima', fonte: 'https://www.nidirect.gov.uk/articles/reporting-crime', conferido: L }
  ],
  es: [
    { id: 'es-policia', nome: 'Policía Nacional, Oficina Virtual de Denuncias', link: 'https://denuncias.policia.es/OVD/', horario: '24h', fonte: 'https://www.policia.es/_es/denuncias/htdocs/politicaCookies.php', conferido: L },
    { id: 'es-anonimo', nome: 'Guardia Civil, formulario anónimo de colaboración', link: 'https://web.guardiacivil.es/es/colaboracion/form_contacto/index.html', guarda: 'anonima', fonte: 'https://web.guardiacivil.es/es/tramites/como_colaborar_denunciar/', conferido: L },
    { id: 'es-guardia', nome: 'Guardia Civil, denuncia electrónica', link: GC, horario: '24h', fonte: GC, conferido: L }
  ],
  mx: [
    { id: 'mx-089', nome: 'Denuncia Anónima 089', numero: '089', guarda: 'anonima', horario: '24h', fonte: 'https://www.gob.mx/sspc/articulos/sabes-cual-es-la-diferencia-entre-los-numeros-088-089-y-911', mais: ['https://www.gob.mx/sspc/prensa/creara-sspc-nueva-base-de-datos-para-combatir-efectivamente-la-extorsion'], conferido: L },
    { id: 'mx-088', nome: 'Guardia Nacional 088', numero: '088', gratis: true, horario: '24h', fonte: 'https://www.gob.mx/guardianacional/prensa/guardia-nacional-refuerza-operativos-carreteros-ante-el-cierre-de-ano', mais: ['https://www.gob.mx/sspc/articulos/sabes-cual-es-la-diferencia-entre-los-numeros-088-089-y-911', 'https://www.gob.mx/gncertmx/articulos/recomendaciones-en-caso-de-ser-victima-de-un-ciberdelito'], conferido: L }
  ],
  fr: [
    { id: 'fr-tchat', nome: 'Ma Sécurité, tchat police et gendarmerie', link: 'https://www.masecurite.interieur.gouv.fr/fr/tchat-police-gendarmerie', horario: '24h', fonte: 'https://www.masecurite.interieur.gouv.fr/fr/tchat-police-gendarmerie', mais: ['https://www.masecurite.interieur.gouv.fr/fr/demarches-en-ligne/signaler-trafic-stupefiants-stup'], conferido: L },
    { id: 'fr-plainte', nome: 'Plainte en ligne', link: 'https://plainte-en-ligne.masecurite.interieur.gouv.fr', gratis: true, fonte: `${SEGURO}/plainte-en-ligne`, mais: ['https://aab.plainte-en-ligne.masecurite.interieur.gouv.fr/faq'], conferido: L },
    { id: 'fr-thesee', nome: 'THESEE', link: `${SEGURO}/thesee-arnaques-internet-plainte-en-ligne`, gratis: true, fonte: `${SEGURO}/thesee-arnaques-internet-plainte-en-ligne`, conferido: L },
    { id: 'fr-pharos', nome: 'PHAROS', link: 'https://www.internet-signalement.gouv.fr', fonte: `${SEGURO}/portail-officiel-signalement-contenus-illicites-internet-pharos`, conferido: L }
  ],
  de: [
    { id: 'de-onlinewache', nome: 'Onlinewache der Polizei', link: 'https://portal.onlinewache.polizei.de/de/', gratis: true, fonte: 'https://portal.onlinewache.polizei.de/de/', mais: ['https://www.polizei-beratung.de/infos-fuer-betroffene/rechte/anzeige/'], conferido: L },
    { id: 'de-bw', nome: 'Anonymes Hinweisgebersystem, LKA Baden-Württemberg', link: 'https://www.polizei-bw.de/anonymes-hinweisgebersystem/', guarda: 'anonima', horario: '24h', fonte: 'https://www.polizei-bw.de/anonymes-hinweisgebersystem/', conferido: L }
  ],
  in: [
    { id: 'in-1930', nome: 'National Cyber Crime Reporting Portal', numero: '1930', link: 'https://cybercrime.gov.in', gratis: true, horario: '24h', fonte: 'https://ps.keralapolice.gov.in/ernakulamruralcyber-ps/notifications/National-Cyber-Crime-Reporting-Helpline-No-1930-3338', mais: ['https://csnrailway.mahapolice.gov.in/en/citizen/cyber-security'], conferido: L },
    { id: 'in-manas', nome: 'MANAS', numero: '1933', link: 'https://www.ncbmanas.gov.in', guarda: 'anonima', gratis: true, horario: '24h', fonte: 'https://dic.gov.in/manas', mais: ['https://newsonair.gov.in/home-minister-amit-shah-launches-national-narcotics-helpline-manas/'], conferido: L },
    { id: 'in-digital', nome: 'Digital Police', link: 'https://digitalpolice.gov.in/', fonte: 'https://digitalpolice.gov.in/', conferido: L }
  ],
  jp: [
    { id: 'jp-9110', nome: '警察相談専用電話', numero: '#9110', link: NPA, horario: ['uteis', '8:30', '17:15'], fonte: 'https://www.npa.go.jp/hanzaihigai/whitepaper/2026/zenbun/part3_siryo/siryo-10.html', mais: ['https://www.keishicho.metro.tokyo.lg.jp/sodan/madoguchi/sogo.html'], conferido: L },
    { id: 'jp-tokumei', nome: '匿名通報ダイヤル', numero: '0120-924-839', link: 'https://www.tokumei24.jp/', guarda: 'anonima', gratis: true, horario: ['uteis', '10:00', '17:00'], fonte: 'https://www.police.pref.hyogo.lg.jp/teikyo/tokumei/index.htm', mais: ['https://www.police.pref.osaka.lg.jp/jiken/3619.html'], conferido: L },
    { id: 'jp-ciber', nome: 'サイバー事案に関する相談・通報窓口', link: 'https://www.npa.go.jp/bureau/cyber/soudan.html', fonte: 'https://www.npa.go.jp/bureau/cyber/soudan.html', conferido: L }
  ],
  id: [
    { id: 'id-110', nome: 'Call Center Polri 110', numero: '110', gratis: true, horario: '24h', fonte: 'https://tribratanews.polri.go.id/blog/nasional-3/polri-ajak-masyarakat-tak-ragu-lapor-melalui-call-center-110-97799', conferido: L },
    { id: 'id-siber', nome: 'Patroli Siber', link: 'https://patrolisiber.id', fonte: 'https://tribratanews.polri.go.id/blog/none-22/hoaks-link-pengaduan-penipuan-online-via-whatsapp-86163', conferido: L },
    { id: 'id-bnn', nome: 'Call Center BNN 184', numero: '184', link: 'https://bnn.go.id/lapor/', guarda: 'sigilosa', horario: '24h', fonte: 'https://bnn.go.id/lapor/', mais: ['https://batukota.bnn.go.id/kepala-bnn-ri-suyudi-ario-seto-resmi-luncurkan-transformasi-digital-call-center-184/'], conferido: L }
  ],
  ke: [
    { id: 'ke-dci', nome: 'DCI Hotline, FICHUA', numero: '0800 722 203', link: DCI, guarda: 'anonima', gratis: true, horario: '24h', fonte: DCI, conferido: L },
    { id: 'ke-eacc', nome: 'EACC', numero: '1551', link: 'https://eacc.go.ke/en/default/report-corruption/', gratis: true, fonte: 'https://eacc.go.ke/en/default/report-corruption/by-phone/', mais: ['https://eacc.go.ke/en/default/report-corruption/'], conferido: L }
  ],
  ar: [
    { id: 'ar-134', nome: 'Línea 134, Ministerio de Seguridad', numero: '134', link: 'https://denunciasweb.minseg.gob.ar/', guarda: 'anonima', gratis: true, horario: '24h', fonte: 'https://www.argentina.gob.ar/seguridad/transparencia/participacion', mais: ['https://www.argentina.gob.ar/normativa/nacional/norma-377874/texto'], conferido: L },
    { id: 'ar-mpf', nome: 'Ministerio Público Fiscal', lugar: 'Ciudad de Buenos Aires', numero: '0800 33 347225', link: 'https://denuncias.fiscalias.gob.ar/', guarda: 'podeAnonima', gratis: true, horario: '24h', fonte: 'https://mpfciudad.gob.ar/denuncias', mais: ['https://mpfciudad.gob.ar/denuncias/guia-util-para-denunciar'], conferido: L }
  ],
  co: [
    { id: 'co-adenunciar', nome: 'ADenunciar', link: 'https://adenunciar.policia.gov.co/adenunciar/default.aspx', fonte: 'https://srvcnpc.policia.gov.co/PSC/', mais: ['https://www.policia.gov.co/noticia/sistema-denuncia-virtual-adenunciar-crece'], conferido: L },
    { id: 'co-165', nome: 'GAULA 165', numero: '165', guarda: 'sigilosa', gratis: true, fonte: 'https://www.policia.gov.co/noticia/gaula-policia-nacional-refuerza-prevencion-contra-extorsion-secuestro-en-monteria', mais: ['https://www.policia.gov.co/noticia/juntos-prevenimos-extorsion'], conferido: L },
    { id: 'co-157', nome: 'Línea Anticorrupción 157', numero: '157', link: 'https://www.policia.gov.co/linea-anticorrupcion-157', guarda: 'sigilosa', gratis: true, fonte: 'https://www.policia.gov.co/linea-anticorrupcion-157', conferido: L }
  ],
  cl: [
    { id: 'cl-4242', nome: 'Denuncia Seguro', numero: '*4242', link: 'https://www.denunciaseguro.cl', guarda: 'anonima', gratis: true, horario: '24h', fonte: 'https://dpploa.dpp.gob.cl/2022/12/14/4242-relanzan-nuevo-numero-de-denuncia-seguro-en-calama/', mais: ['https://dprcoquimbo.dpr.gob.cl/2024/04/08/denuncia-seguro-se-convierte-en-herramienta-clave-para-los-procedimientos-de-la-pdi/'], conferido: L },
    { id: 'cl-fiscalia', nome: 'Fiscalía de Chile', link: 'https://www.fiscaliadechile.cl/preguntas-frecuentes', fonte: 'https://www.fiscaliadechile.cl/victimas-y-testigos/adultos/como-puedo-denunciar', mais: ['https://www.fiscaliadechile.cl/preguntas-frecuentes'], conferido: L }
  ],
  pe: [
    { id: 'pe-1818', nome: 'Central Única de Denuncias 1818', numero: '1818', link: 'https://denuncias.mininter.gob.pe', guarda: 'podeAnonima', gratis: true, horario: '24h', fonte: 'https://elperuano.pe/noticia/310769-por-una-navidad-y-ano-nuevo-seguros-mininter-recuerda-que-puedes-denunciar-hechos-delictivos-en-la-linea-1818', conferido: L }
  ],
  uy: [
    { id: 'uy-0800', nome: 'Ministerio del Interior', numero: '0800 5000', horario: ['horas', '8:00', '20:00'], fonte: 'https://medios.presidencia.gub.uy/tav_portal/2025/noticias/AN_184/presentacion_cifras_enero_2025.pdf', conferido: L },
    { id: 'uy-droga', nome: 'Denuncia de venta de droga', numero: '0800 2121', guarda: 'anonima', gratis: true, horario: '24h', fonte: 'https://medios.presidencia.gub.uy/tav_portal/2025/noticias/AN_184/presentacion_cifras_enero_2025.pdf', conferido: L }
  ],
  it: [
    { id: 'it-youpol', nome: 'YouPol, Polizia di Stato', link: 'https://www.poliziadistato.it/articolo/165e7a3376a831d972566655', guarda: 'podeAnonima', gratis: true, fonte: 'https://poliziadistato.it/articolo/pdf/2475655dd3294471d532045208', conferido: L },
    { id: 'it-carabinieri', nome: 'DenunciaVi@Web, Carabinieri', link: 'https://denunciaviaweb.carabinieri.it/', fonte: 'https://denunciaviaweb.carabinieri.it/', conferido: L },
    { id: 'it-postale', nome: 'Commissariato di PS online', link: 'https://www.commissariatodips.it/segnalazioni/segnala-online/index.html', fonte: 'https://www.commissariatodips.it/segnalazioni/segnala-online/index.html', conferido: L }
  ],
  nl: [
    { id: 'nl-politie', nome: 'Politie', numero: '0900-8844', link: 'https://www.politie.nl/aangifte-of-melding-doen', fonte: 'https://www.politie.nl/en/contact', conferido: L },
    { id: 'nl-m', nome: 'Meld Misdaad Anoniem', numero: '0800-7000', link: 'https://www.meldmisdaadanoniem.nl/anoniem-melden', guarda: 'anonima', gratis: true, horario: ['uteis', '8:00', '22:00'], fonte: 'https://www.meldmisdaadanoniem.nl/faq', mais: ['https://www.meldmisdaadanoniem.nl/anoniem-melden', 'https://www.politie.nl/en/contact'], conferido: L }
  ],
  ie: [
    { id: 'ie-crimestoppers', nome: 'Crimestoppers', numero: '1800 25 00 25', guarda: 'semNome', gratis: true, horario: ['todos', '9:00', '21:00'], fonte: 'https://sdcc.ie/en/services/community/south-dublin-local-community-safety-partnership/report-a-crime/', conferido: L },
    { id: 'ie-garda', nome: 'Garda Confidential Line', numero: '1800 666 111', gratis: true, fonte: 'https://112.ie/?p=6029', mais: ['https://www.meath.ie/council/council-services/community/joint-policing-committee/report-a-crime'], conferido: L }
  ],
  ca: [
    { id: 'ca-crimestoppers', nome: 'Crime Stoppers', numero: '1-800-222-8477', link: 'https://www.canadiancrimestoppers.org/submit-a-tip/submit-a-tip', guarda: 'anonima', fonte: 'https://www.canadiancrimestoppers.org/submit-a-tip/submit-a-tip', mais: ['https://www.canadiancrimestoppers.org/submit-a-tip/frequently-asked-questions'], conferido: L },
    { id: 'ca-fraude', nome: 'Canadian Anti-Fraud Centre', numero: '1-888-495-8501', link: 'https://reportcyberandfraud.canada.ca/', guarda: 'podeAnonima', gratis: true, horario: ['uteis', '10:00', '16:45'], fonte: 'https://antifraudcentre-centreantifraude.ca/report-signalez-eng.htm', conferido: L }
  ],
  au: [
    { id: 'au-131', nome: 'Police Assistance Line', numero: '131 444', link: 'https://www.afp.gov.au/report-crime', horario: '24h', fonte: 'https://www.afp.gov.au/about-us/contact-us', mais: ['https://www.afp.gov.au/report-crime'], conferido: L },
    { id: 'au-crimestoppers', nome: 'Crime Stoppers', numero: '1800 333 000', link: 'https://crimestoppers.com.au/', guarda: 'podeAnonima', fonte: 'https://www.afp.gov.au/about-us/contact-us/crime-stoppers', conferido: L },
    { id: 'au-cyber', nome: 'ReportCyber', numero: '1300 292 371', fonte: 'https://www.afp.gov.au/about-us/contact-us', conferido: L }
  ],
  nz: [
    { id: 'nz-105', nome: 'Police 105', numero: '105', link: 'https://www.police.govt.nz/use-105', gratis: true, horario: '24h', fonte: 'https://www.police.govt.nz/105info', mais: ['https://www.police.govt.nz/faq-page'], conferido: L },
    { id: 'nz-crimestoppers', nome: 'Crime Stoppers', numero: '0800 555 111', link: 'https://crimestoppers-nz.org/report/', guarda: 'semNome', gratis: true, fonte: 'https://www.crimestoppers-nz.org/', mais: ['https://www.police.govt.nz/advice-services/how-report-crime-or-incident'], conferido: L }
  ],
  za: [
    { id: 'za-crimestop', nome: 'Crime Stop, SAPS', numero: '08600 10111', link: 'https://www.gov.za/services/report-crime/how-report-crime', guarda: 'podeAnonima', fonte: 'https://www.gov.za/services/report-crime/how-report-crime', mais: ['https://www.vukuzenzele.gov.za/report-crime-through-crime-stop-hotline-0', 'https://www.gov.za/news/media-statements/government-urges-all-citizens-play-their-part-keeping-communities-safe-02-sep'], conferido: L }
  ],
  ng: [
    { id: 'ng-icpc', nome: 'ICPC', numero: '0800-2255-4272', link: 'https://icpc.gov.ng/petition/', gratis: true, fonte: 'https://icpc.gov.ng/contact-us/', mais: ['https://icpc.gov.ng/petition-guidelines/', 'https://icpc.gov.ng/frequently-asked-questions-faq/'], conferido: L },
    { id: 'ng-ndlea', nome: 'NDLEA', numero: '080010203040', link: 'https://ndlea.gov.ng/', fonte: 'https://ndlea.gov.ng/', mais: ['https://ndlea.gov.ng/contact'], conferido: L },
    { id: 'ng-naptip', nome: 'NAPTIP', numero: '627', link: 'https://naptip.gov.ng/', gratis: true, fonte: 'https://naptip.gov.ng/', conferido: L }
  ],
  pk: [
    { id: 'pk-fia', nome: 'Federal Investigation Agency (FIA)', numero: '051-111-345-786', link: 'https://complaint.fia.gov.pk/', guarda: 'sigilosa', fonte: 'https://complaint.fia.gov.pk/', mais: ['https://www.fia.gov.pk/'], conferido: L }
  ],
  bd: [
    { id: 'bd-acc', nome: 'দুর্নীতি দমন কমিশন (দুদক)', numero: '106', gratis: true, horario: ['horas', '9:00', '17:00'], fonte: 'https://bangladesh.gov.bd/pages/static-pages/69a55ba386514399668e4e89', conferido: L }
  ],
  ph: [
    { id: 'ph-nbi', nome: 'National Bureau of Investigation (NBI)', numero: '(02) 8523-8231', link: 'https://nbi.gov.ph/about-nbi/#filing-a-complaint', gratis: true, fonte: 'https://nbi.gov.ph/about-nbi/', conferido: L },
    { id: 'ph-cicc', nome: 'CICC 1326', numero: '1326', fonte: 'https://www.bsp.gov.ph/Inclusive%20Finance/How-to-file-a-complaint-with-BSP-CAM-Sep2025.pdf', conferido: L }
  ]
});
/** The country's channels. An empty list means we have none yet: the screen says so (`semCanal`) and shows the police */
export const canaisDe = pais => CANAIS[pais] ?? [];
/** The states of Brazil that have no checked channel yet. The screen says `semLugar` to whoever picks one of them */
export const SEM_CANAL = Object.freeze({ br: ['Tocantins'] });
