// The press page. The words came from the people who started this: none changes here without their yes.
// Numbers the house can count (countries, languages) come from the code, so none goes stale. {email}, {site} and {codigo} come from chamado/publicacao.js.
import { PAISES_NA_LISTA } from '../modulos/quantos.js'; import { IDIOMAS } from '../idiomas/lista.js';
export default {
  titulo: 'Vyombo vya habari', descricao: 'Ukweli kuhusu mradi, taarifa kwa vyombo vya habari, mahojiano na picha za OpenPOL, za kusimulia hadithi hii, iwe ni kwa kutuunga mkono au kutupinga.',
  h: 'Vyombo vya habari', lide: 'Kila unachohitaji ili kusimulia hadithi hii, iwe ni kwa kutuunga mkono au kutupinga.', p: 'Unaweza kunakili, kunukuu na kutumia picha bila kuomba ruhusa. Ukikuta kosa letu, lisimulie pia.',
  botoes: { escrever: 'Tuandikie', kit: 'Pakua kifurushi', real: 'Kilicho halisi na kisicho halisi' }, assunto: 'Vyombo vya habari',
  contato: { h: 'Mawasiliano', p: ['Hii ndiyo barua pepe yetu pekee. Taja chombo chako cha habari na muda wako wa mwisho.', 'Tunajibu kwa maandishi; hatutoi mahojiano yenye jina, sura au sauti.'] },
  indice: 'Kwenye ukurasa huu', copiar: 'Nakili', copiarEmail: 'Nakili barua pepe', copiado: 'Imenakiliwa.', naMao: 'Maandishi yamechaguliwa. Yanakili kwa kibodi au kwa menyu ya simu.', aspas: ['“', '”'],
  palavras: { h: 'Kwa maneno machache', lista: [
    ['Sentensi moja', 'OpenPOL ni mradi ulio wazi wa kujenga akili mnemba (AI) iliyo ya watu wote, unaoanza na kuwalinda wanaoshambuliwa mtandaoni.'],
    ['Aya moja', 'OpenPOL ni mradi ulio wazi, wa dunia nzima, wa kujenga akili mnemba (AI) iliyo ya watu wote. Kazi ya kwanza ya AI hiyo itakuwa kusaidia watu, biashara ndogo na makundi yanayoshambuliwa mtandaoni. Mradi ulifunguliwa kwa umma tarehe 25 Desemba 2026 na watu watano kutoka mabara matatu, walioamua kutotaja majina yao. Msimbo na kanuni viko wazi kwa umma. Mradi bado unajengwa, na bado haupokei kesi.']
  ] },
  real: { h: 'Kilicho halisi na kisicho halisi', colunas: [
    ['Kinasaidia tangu leo', [`Namba na huduma rasmi za nchi ${PAISES_NA_LISTA}, pamoja na chanzo na tarehe`, 'Hatua za kwanza kwa biashara iliyoshambuliwa', 'Orodha iliyo wazi ya namba za simu za dharura', 'NeoCOP, anayezungumza kupitia modeli ya kuazima, kwa wenye umri wa miaka 18 au zaidi', 'Msimbo wote, wa kusoma na kujaribu']],
    ['Ni mfano tu', ['Kituo cha Polisi, chenye kesi za kubuni', '“Ripoti uhalifu”: hakuna kinachotumwa kwa mtu yeyote', 'Vyumba vingine vya tovuti']],
    ['Bado hakipo', ['AI yetu wenyewe', 'Kupokea kesi', 'Kuchunguza kesi za kweli', 'Chumba cha Mahabusu, ambacho ni wazo tu', 'Baraza lililochaguliwa']]
  ] },
  fatos: { h: 'Ukweli kuhusu mradi', lista: [
    ['Kufunguliwa kwa umma', 'Tarehe 25 Desemba 2026.'],
    ['Walioanza', 'Watu watano, kutoka mabara matatu, bila kutaja majina.'],
    ['Lugha za tovuti', `${IDIOMAS.length}.`],
    ['Namba na huduma rasmi', `Nchi ${PAISES_NA_LISTA}.`],
    ['Majaribio ya kiotomatiki', 'Zaidi ya 1,200. Mtu yeyote anaweza kuyaendesha.'],
    ['Makabidhiano ya uongozi', 'Watakapokuwepo watu 50, kutoka nchi 10, kila mmoja akiwa na saa 12 za kazi iliyokubaliwa, na orodha ikiwa imekaa wazi kwa siku 21, jamii itachagua Baraza la kwanza. Walioanza watabaki na kiti kimoja kati ya viti kumi na kimoja.'],
    ['Pesa', 'Michango ya bitcoin, kwenye pochi iliyo wazi kwa umma. Kila matumizi yanahitaji funguo mbili kati ya tatu. Leo, zote tatu ziko kwa waanzilishi. Dola milioni moja zina thamani sawa na saa kumi na mbili za kazi: kura moja. Kura zinazotokana na michango ya pesa hazizidi kamwe theluthi moja, na hazihesabiwi katika kuchagua Baraza la kwanza.'],
    ['Sarafu au tokeni', 'Haipo na haitakuwepo kamwe.'],
    ['Teknolojia ya kuazima', 'NeoCOP anatumia modeli ya Anthropic, na sauti ni ya ElevenLabs.'],
    ['Imetengenezwa kwa AI', 'Watu walifikiri, wakachagua na kuongoza; AI iliandika msimbo na maandishi pamoja nao.']
  ] },
  casa: { h: 'Ndani ya nyumba', lista: [
    ['Kituo cha Polisi', 'Mfano tu', 'Mtu anasimulia kilichotokea na kuona jinsi atakavyokuwa akihudumiwa: kwanza kulindwa, kisha kufungua kesi, kufuata dalili na kuwabana wanaoweza kutatua tatizo. Kesi hizo ni za kubuni.'],
    ['Ripoti uhalifu', 'Mfano tu', 'Inaonyesha jinsi mtu anavyoweza kutoa taarifa ya uhalifu bila kuonyesha uso wake. Maelezo yanaondolewa jina, mahali na namna ya kuongea; picha inaondolewa alama; ukweli na maoni vinatenganishwa. Hakuna kinachoandikwa hapo kinachotoka kwenye kifaa. Na kanuni iko kwenye skrini: taarifa si ushahidi.'],
    ['Uchunguzi', 'Bado haupo', 'Nyumba itakapofunguliwa, AI na watu waliofunzwa watafuata dalili pamoja, na anayehakiki kamwe si yule aliyechunguza. Hakuna anayevamia mifumo, anayejifanya mtu mwingine wala anayeongea na mtu anayeshukiwa. Ushahidi unapelekwa kwa mamlaka.'],
    ['Chumba cha Mahabusu', 'Bado ni wazo', '“Hatufungii watu. Tunafungia vitisho.” Ingekuwa mashine iliyotengwa, isiyo na intaneti, ambamo virusi vya kompyuta na mbinu za utapeli zinachunguzwa ili ziwe kinga. Kila seli inafunguliwa na watu wawili kwa pamoja tu. Bado anahitajika mtu wa kuchora seli salama.'],
    ['NeoCOP', 'Anafanya kazi, kwa modeli ya kuazima', 'Ndiye sauti inayompokea kila anayefika. Anazungumza kwa maandishi au kwa sauti, anatumia modeli ya kampuni nyingine, na ana kikomo cha matumizi kwa siku. Kamwe hampigii mtu yeyote simu, haombi pesa wala haombi nywila.'],
    ['Baraza', 'Bado halijachaguliwa', 'Viti kumi na kimoja: vitano vya kura, vitano vya droo na kimoja cha walioanza. Pesa hazinunui kiti wala kura ya pili.']
  ] },
  historias: { h: 'Hadithi za kusimulia', cuidado: 'Tahadhari', lista: [
    { h: 'Namba za simu zinazokosekana.', p: 'Tulisoma orodha za umma za namba za dharura zinazotumiwa na programu na simu. Katika nchi 13, kuna namba rasmi isiyomo kwenye libphonenumber; katika nchi 8, kuna namba rasmi isiyomo kwenye orodha ya Android.', cuidado: 'tulisoma orodha, hatukujaribu simu zenyewe. Hili halithibitishi kwamba kuna simu itakayoshindwa kupigwa.', liga: 'Ona ulinganisho (kwa Kiingereza)' },
    { h: 'Je, AI inaweza kuwa ya watu wote?', p: 'Mradi unaozikosoa kampuni kubwa, na unaokiri kwamba leo unatumia teknolojia ya mojawapo.' },
    { h: 'Waanzilishi ambao kuondoka kwao kumeandikwa kwenye kanuni.', p: 'Watu watano ambao hakuna anayewafahamu wameandika kanuni inayoondoa uongozi mikononi mwao.' },
    { h: 'Kumwamini asiyetaja jina lake.', p: 'Wanaomba mtu yeyote asiwaamini, na kila mtu akague. Je, hilo linatosha?' },
    { h: 'Polisi bila polisi.', p: 'Kile ambacho jamii inaweza kufanya dhidi ya uhalifu wa kidijitali, na mahali inapopaswa kuishia.' }
  ] },
  frases: { h: 'Sentensi za kunukuu', atribui: 'mmoja wa waanzilishi wa OpenPOL, ambao hawataji majina yao', p: 'Zote zimetoka kwenye mahojiano yaliyoidhinishwa.', como: 'Jinsi ya kumtaja msemaji', lista: [
    'Hatutafuti kukubalika. Tunatafuta watu walio tayari kutusaidia kutambua kile ambacho bado hatuwezi kukiona.',
    'Hatuombi kuaminiwa bila masharti. Tunataka kuweka mazingira ambamo imani inaweza kujengwa.',
    'Hatutaahidi huduma, usalama wala msaada ambao bado hatuna uwezo wa kuutoa.',
    'Haingekuwa na mantiki kutetea ugatuzi wa madaraka kwa dunia nzima, huku ndani ya mradi wenyewe tukidumisha muundo ambao madaraka yake yako mahali pamoja daima.'
  ], ler: 'Soma mahojiano yote' },
  dificeis: { h: 'Maswali magumu', lista: [
    ['Je, ninyi ni polisi?', 'Sisi si mamlaka. “Polisi wa kidijitali” ni jina la wazo: watu wa kawaida wanaolindana. Hatukamati, hatuadhibu, hatushambulii, na hatuchukui nafasi ya polisi wa nchi yoyote.'],
    ['Kwa nini kumwamini asiyejitambulisha?', 'Usituamini: kagua. Msimbo, kanuni na hesabu za pesa viko wazi. Kutotaja majina hakutukingi na sheria.'],
    ['Nani anadhibiti pesa?', 'Leo, waanzilishi. Wawili kati yao, kwa pamoja, wanaweza kuhamisha pesa za sefu. Tunasema hivi kwa sababu ni upungufu wa kweli, na utakwisha tu Baraza lililochaguliwa litakapopokea funguo.'],
    ['Mnazikosoa kampuni kubwa na mnatumia teknolojia ya mojawapo?', 'Ndiyo. Hapo ndipo tunapoweza kuanzia, lakini si mahali tunapotaka kubaki.'],
    ['Je, huu ni wa kwanza duniani?', 'Ipo miradi mingine inayowasaidia waathiriwa, na baadhi inafanya hivyo vizuri sana. Ambacho hatukukipata kwingine ni mkusanyiko huu: msimbo na kanuni zilizo wazi, AI iliyo ya jamii, na makabidhiano ya uongozi yaliyowekwa kwenye kanuni. Kama unaujua mwingine, tuambie.'],
    ['Je, mna uhusiano na OpenPol.org?', 'Hapana. Ni mradi mwingine, wenye jina linalofanana na letu.'],
    ['Na mambo yakienda vibaya?', 'Msimbo uko wazi. Watu wengine wanaweza kuendelea bila sisi.']
  ] },
  glossario: { h: 'Faharasa', lista: [
    ['OpenPOL', 'mradi wenyewe. POL huandikwa kwa herufi kubwa.'], ['NeoCOP', 'mhusika anayezungumza kwenye tovuti. Leo anaongea kupitia modeli ya kuazima.'],
    ['Kituo cha Polisi', 'chumba kinachoonyesha jinsi aliyeshambuliwa atakavyohudumiwa.'], ['Ripoti uhalifu', 'sehemu ya Kituo cha Polisi kwa aliyeona uhalifu.'],
    ['Faili la Kesi', 'kumbukumbu za kesi moja, tangu mwanzo hadi suluhisho.'], ['Chumba cha Mahabusu', 'wazo la mashine iliyotengwa ya kuchunguza vitisho. Hakifungii watu.'],
    ['Mlinzi', 'aliyepita mafunzo na Jaribio ili kuingia kwenye kesi. Bado hakuna hata mmoja.'], ['Askari wa Doria', 'atakayekuwa wa kwanza kuwapokea watu, na atakayetafuta utapeli ulio mbele ya macho ya wote.'],
    ['Baraza', 'kundi la watu kumi na mmoja litakaloongoza, kwa kura na kwa droo.'], ['Waanzilishi', 'watu watano walioanza.'], ['Sefu', 'pochi ya michango, iliyo wazi kwa umma.'],
    ['Kazi maalumu', 'kazi iliyo wazi kwa mtu yeyote. Saa kumi na mbili zilizokubaliwa zinatoa kura moja, kwa mwaka mmoja.'],
    ['Modeli ya AI', 'programu iliyofunzwa, inayoelewa na kuandika.'], ['Modeli iliyo wazi', 'ile ambayo mtu yeyote anaweza kuipakua na kuitumia.'],
    ['Deepfake', 'picha, sauti au video bandia, iliyotengenezwa na AI, inayomwiga mtu.']
  ] },
  comunicado: { h: 'Taarifa kwa vyombo vya habari', copiar: 'Nakili taarifa', titulo: 'OpenPOL yafunguliwa kwa umma na kuialika dunia kujenga AI iliyo ya watu wote',
    sub: 'Mradi ulioanzishwa na watu watano wasiotaja majina yao unaanza na kuwalinda wanaoshambuliwa mtandaoni, na tayari umeandika kwenye kanuni kuondoka kwao kwenye uongozi.', dia: 'Tarehe 26 Desemba 2026.',
    texto: [
      'OpenPOL, mradi wa jamii wa kujenga akili mnemba (AI) isiyomilikiwa na kampuni yoyote, sasa uko wazi kwa umma. Kazi ya kwanza ya AI hiyo itakuwa kusaidia watu, biashara ndogo na makundi yanayoshambuliwa mtandaoni.',
      `Mradi bado unajengwa, na unasema hivyo waziwazi: bado haupokei kesi na bado hauna AI yake wenyewe. Anayetembelea tovuti, inayopatikana kwa lugha ${IDIOMAS.length}, anakuta namba na huduma rasmi za nchi ${PAISES_NA_LISTA}, pamoja na mfano, wenye kesi za kubuni, wa jinsi kituo cha polisi cha kidijitali na mfumo wa kuripoti uhalifu vingefanya kazi.`,
      'Kitu cha kwanza kilicho tayari kutumiwa ni orodha iliyo wazi ya namba za simu za dharura. Mradi ulipoilinganisha na orodha mbili za umma zinazotumiwa na programu na simu, uliona kwamba, katika nchi 13, angalau namba moja rasmi haimo kwenye libphonenumber; katika nchi 8, angalau namba moja rasmi haimo kwenye orodha ya umma ya Android. Ulinganisho ulifanywa kwa orodha, si kwa vifaa, na hauonyeshi kwamba kuna simu itakayoshindwa kupigwa.',
      'Waanzilishi watano, kutoka mabara matatu, wameamua kutojitambulisha. Watakapokuwepo washiriki 50 kutoka nchi 10, kila mmoja akiwa na saa 12 za kazi iliyokubaliwa, jamii itachagua Baraza la watu kumi na mmoja. Waanzilishi watabaki na kiti kimoja.',
      '“Hatuombi kuaminiwa bila masharti. Tunataka kuweka mazingira ambamo imani inaweza kujengwa”, anasema mmoja wao.',
      'Msimbo uko wazi. Mradi unapokea michango ya bitcoin kwenye pochi iliyo wazi kwa umma, na unasema kwamba hautaanzisha kamwe sarafu wala tokeni.'
    ],
    sobre: ['Kuhusu OpenPOL', 'mradi ulio wazi, wa dunia nzima, wa kujenga AI iliyo ya watu wote, unaoanza na kuwalinda wanaoshambuliwa mtandaoni. Si mamlaka, na hauchukui nafasi ya polisi wa nchi yoyote.'],
    onde: { site: 'Tovuti', codigo: 'Msimbo', email: 'Vyombo vya habari' } },
  kit: { h: 'Kifurushi cha wanahabari', p: 'Vyombo vya habari vinaweza kutumia jina, nembo, uso wa NeoCOP na picha za skrini kuripoti kuhusu OpenPOL, iwe ni kwa kutuunga mkono au kutupinga, bila kuomba ruhusa. Picha za skrini na maandishi ya kifurushi viko kwa Kiingereza.', tudo: 'Pakua vyote kwenye faili moja', videos: ['videos/', 'Video'], permissao: 'Ruhusa, kwa maandishi (kwa Kiingereza)', trabalhar: ['casa/#imprensa', 'Nataka kufanya kazi nanyi'],
    imagens: { simbolo: 'Nembo, kwa mandhari ya rangi nyepesi', 'simbolo-escuro': 'Nembo, kwa mandhari ya rangi nzito', neocop: 'NeoCOP', capa: 'Picha ya jalada', 'tela-inicio': 'Ukurasa wa mwanzo', 'tela-delegacia': 'Kituo cha Polisi, chenye kesi ya kubuni', 'tela-denuncia': 'Ripoti uhalifu, yenye kesi ya kubuni', 'tela-neocop': 'Mazungumzo na NeoCOP', 'tela-contatos': 'Namba na huduma rasmi', 'tela-plano': 'Mpango' },
    textos: { comunicado: 'Taarifa kwa vyombo vya habari, kama maandishi (kwa Kiingereza)', entrevista: 'Mahojiano, kama maandishi (kwa Kiingereza)' } }
};
