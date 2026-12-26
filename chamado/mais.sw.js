// Later pages and pieces, in Swahili: anonymity, contacts, sharing and the ways to give.
const FRASE = 'AI kubwa zaidi duniani ndiyo kwanza inazaliwa, ni yako, na sisi sote ndio tunaoidhibiti!';
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export default {
  lang: 'sw',
  menu: [['perguntas/', 'Maswali']],
  rodape: [['anonimos/', 'Kwa nini hatutaji majina yetu'], ['perguntas/', 'Maswali'], ['oficial/', 'Jinsi ya kujua kama ni OpenPOL ya kweli']],
  golpeAberto: 'Changia kupitia tovuti hii pekee. Namba, akaunti au anwani inayokufikia kwa ujumbe, video au wasifu wa mtandaoni ni utapeli.',
  moeda: ['Sarafu au tokeni yetu wenyewe, kamwe.', 'OpenPOL haina na haitaanzisha kamwe. Mtu akikuletea sarafu au tokeni kwa jina letu, huo ni utapeli.'],
  correio: 'Barua pepe yetu pekee ni {email}. Kamwe hatuombi pesa, nywila wala namba za uthibitisho kwa ujumbe.',
  anonimos: {
    titulo: 'Kwa nini hatutaji majina yetu', descricao: 'Sisi ni watu watano, na tumeamua kutotaja majina yetu. Msimbo, rasilimali na maamuzi viko wazi.',
    h: 'Ninyi ni nani?', p: 'Ni swali la haki.',
    abre: 'Sisi ni watu watano, kutoka mabara matatu, na tunafahamiana. Tumejenga mengi, wakati mwingine pamoja, wakati mwingine kila mtu kivyake. Tumeamua kutotaja majina yetu.',
    porques: [
      ['Kwa sababu mradi huu hauwezi kuwa na mwenyewe.', 'Mradi ukiwa na sura ya mtu, unaanza kumtegemea mtu huyo. OpenPOL inapaswa kuwa kubwa kuliko sisi, na kuendelea kuwepo baada yetu.'],
      ['Kwa sababu anayepambana na uhalifu, chuki na wenye nguvu hulengwa.', 'Na familia yake pia.'],
      ['Kwa sababu huhitaji kutuamini.', 'Unaweza kukagua.']
    ],
    segue: ['Tusichokionyesha ni majina tu. Msimbo, rasilimali na maamuzi viko wazi, na uongozi wetu una mwisho uliopangwa: Baraza likichaguliwa, tunakabidhi funguo.', 'Kutotaja majina hakutukingi na sheria, wala hakutuondolei wajibu wa kujibu kwa tutakayoyafanya.', 'Usiwafuate watu watano usiowajua. Kagua kazi yao, kisha uchukue nafasi yetu.'],
    fecha: ['Ni nani aliyeijenga OpenPOL?', 'Ikifanikiwa, jibu litakuwa: dunia nzima.'],
    botoes: [['casa/', 'Kagua kazi', 'cheio'], ['plano/#4', 'Ona makabidhiano ya funguo']]
  },
  contatos: { titulo: 'Namba na huduma rasmi', descricao: `Namba za kupiga na kurasa za kufungua mtu akikushambulia mtandaoni. Nchi ${PAISES_NA_LISTA}, pamoja na chanzo na tarehe ya kila moja.`, h: 'Hifadhi hii kabla hujaihitaji', p: 'Hizi ni huduma za nje ya OpenPOL, na tayari zinafanya kazi. Kila moja ilisomwa kwenye ukurasa wake rasmi.', site: 'Anwani ya tovuti ya OpenPOL' },
  levar: {
    h: 'Mpelekee mtu mmoja', p: 'Ujumbe mmoja kwa mtu sahihi una thamani kuliko chapisho kwa watu wengi.', campo: 'Ujumbe wako. Ubadilishe upendavyo.', mandar: 'Mtumie mtu', copiar: 'Nakili', copiado: 'Imenakiliwa. Sasa ibandike kwenye mazungumzo yako na mtu huyo.', mais: 'Zaidi', semEndereco: 'Kiungo cha mradi kitawekwa hapa siku utakapochapishwa.', nova: 'inafunguka kwenye ukurasa mwingine',
    contatos: ['Hifadhi hii kabla hujaihitaji', 'Mtumie mtu namba na huduma rasmi. Hizo tu: ulichoandika kwenye chumba hiki kinabaki kwako.'],
    mensagens: {
      inicio: FRASE, anonimos: FRASE, sala: FRASE,
      para: `${FRASE} Ni mradi wa kujitolea, na nimekukumbuka wewe: unajua mambo wanayoyahitaji.`,
      plano: FRASE,
      casa: `${FRASE} Nimeona jambo dogo la kujitolea linalokufaa kabisa. Halichukui muda mrefu.`,
      doar: `${FRASE} Hapa unaweza kuona michango yote iliyoingia na jinsi ilivyotumika.`,
      contatos: `Hifadhi hii kabla hujaihitaji: namba na huduma sahihi mtu akikushambulia mtandaoni. ${FRASE}`,
      perguntas: `${FRASE} Maswali magumu yamejibiwa hapa.`,
      oficial: `${FRASE} Kabla ya kuamini ukurasa wowote wenye jina la OpenPOL, kagua hapa kwanza.`,
      filme: `${FRASE} Itazame filamu hii hadi mwisho. Ni dakika chache tu, na sehemu ya mwisho ni yako.`
    }
  },
  doacao: {
    h: 'Chagua njia yako',
    bitcoin: ['Tayari nina bitcoin', 'Tuma kwenye anwani hii. Kabla ya kutuma, kagua herufi zake za mwanzo na za mwisho: ukikosea, pesa hazirudi.'],
    cartao: ['Nina kadi tu', ['Tengeneza pochi yako mwenyewe ya bitcoin. Maneno yake ya siri ni yako peke yako. Usimwonyeshe mtu yeyote, wala sisi.', 'Nunua bitcoin kwa kadi, iingie kwenye pochi yako. Kampuni inayouza inatoza ada, na inaweza kukuomba kitambulisho.', 'Kutoka kwenye pochi yako, tuma kwenye anwani iliyo hapa chini. Kagua herufi zake za mwanzo na za mwisho: ukikosea, pesa hazirudi.'], 'Usinunue bitcoin ikaingia moja kwa moja kwenye anwani yetu. Kuna kampuni zinazokataza hilo: pochi inapaswa kuwa ya mnunuzi mwenyewe.'],
    fontes: [['Masharti ya Ramp', 'https://rampnetwork.com/terms-of-service'], ['Masharti ya Transak', 'https://transak.com/terms-of-service']],
    outras: ['Nina dola za kidijitali au sarafu nyingine ya kidijitali', 'Tumia ukurasa wetu wa NOWPayments. Hauwahudumii walio Marekani, Umoja wa Ulaya, Uingereza, Falme za Kiarabu na Urusi.', 'Fungua ukurasa'],
    dolar: (valor, quando) => `Karibu US$ ${valor}, kwa bei ya ${quando}.`, esperando: v => `Bado inathibitishwa: ${v}. Itaingia kwenye jumla baadaye.`, decisao: 'Ona uamuzi', conta: 'Rudia hesabu'
  }
};
