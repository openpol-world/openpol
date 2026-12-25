// Steps for those whose work was stopped by an attack, by kind of place (Swahili).
const REDE = { acao: 'Ondoa vifaa vilivyoshambuliwa kwenye mtandao. Usifute chochote.', porque: 'Hii inazuia shambulio lisienee na inatunza ushahidi kwa atakayechunguza.' };
const BANCO = { acao: 'Piga simu benki, kwa namba iliyo kwenye kadi, na ueleze kilichotokea.', porque: 'Omba wafuatilie malipo mapya, na uzuie kuingia kokote usikokutambua.' };
const CONTAS = { acao: 'Simamisha mabadiliko yote ya akaunti za kulipia.', porque: 'Katika vurugu, ujumbe wa uongo wa "tumebadilisha benki" hupita kirahisi. Thibitisha kwa sauti, kwa namba ya zamani.' };
const RESGATE = { acao: 'Usilipe pesa ya kufungulia mafaili. Angalia kwanza No More Ransom.', porque: 'Kulipa hakuhakikishi kwamba utarudishiwa. Tovuti hiyo ina funguo za baadhi ya mashambulio.', contato: 'resgate' };
const AVISO = { acao: 'Wajulishe wafanyakazi na wateja kwa njia ambayo haikushambuliwa.', porque: 'Anayejua kilichotokea halipi madai ya uongo, na anakusubiri.', vai: 'avisos' };
const HOJE = [
  { acao: 'Chapisha ukurasa wa dharura.', porque: 'Ukurasa mmoja rahisi unasema bado mpo na jinsi ya kuwasiliana nanyi.', vai: 'pagina' },
  { acao: 'Fungua njia ya muda ya mawasiliano, kwenye kifaa safi na kwa nywila mpya.', porque: 'Njia ya zamani huenda iko mikononi mwa aliyeshambulia.' },
  { acao: 'Kama mna bima, wajulisheni kabla ya kugusa kompyuta.', porque: 'Mkataba unaweza kudai hivyo.' },
  { acao: 'Toeni pia ripoti ya polisi na mtunze namba yake.', porque: 'Benki, bima na majukwaa huiomba mara nyingi.' },
  { acao: 'Kama taarifa za watu huenda zimevuja, angalieni leo mna muda gani wa kuwajulisha.', porque: 'Sheria mara nyingi inatoa siku chache tu. Zungumzeni na anayeshughulikia jambo hili kwenu.', contato: 'dados' }];
const TRES = [
  { acao: 'Anza tena kupokea oda kwenye jedwali jipya, kwenye kifaa safi.', porque: 'Andika upya yale ya lazima tu. Usinakili faili kutoka kwenye kompyuta iliyoshambuliwa.' },
  { acao: 'Mwite fundi unayemwamini atafute walikoingilia.', porque: 'Kuwasha tena kabla ya hapo kunaweza kurudisha shambulio.' },
  { acao: 'Jaribu nakala ya akiba kwenye kifaa kingine.', porque: 'Nakala ambayo haijawahi kujaribiwa huenda isifunguke.' },
  { acao: 'Toa taarifa ya shambulio kwa wanaolishughulikia nchini mwako.', porque: 'Wanakusanya kesi na wanaweza kukupa mwongozo. Andaa rekodi za mfumo, zikiwa na tarehe na saa.', contato: 'incidente' }];
const t = (nome, hora, hoje = [], tres = []) => ({ nome, hora: [...hora, REDE, AVISO, BANCO, CONTAS, RESGATE], hoje: [...hoje, ...HOJE], tres: [...tres, ...TRES] });
export const TIPOS = {
  saude: t('Hospitali, zahanati au kliniki', [
    { acao: 'Kwanza, wagonjwa. Anzisha mpango wa dharura na mhamie kwenye karatasi.', porque: 'Matibabu hayasubiri mfumo: jina, mzio, dawa na saa ziwe karibu, zikiwa zimekaguliwa na watu wawili.' },
    { acao: 'Wajulishe wanaoratibu rufaa za wagonjwa na vituo vya afya vya jirani.', porque: 'Wanahitaji kujua mnachoweza na msichoweza kupokea sasa.' }],
    [{ acao: 'Wapigieni simu wenye miadi ya matibabu leo na kesho.', porque: 'Tumieni ratiba ya karatasi na kumbukumbu za wafanyakazi kuunda orodha upya.' }]),
  escola: t('Shule, malezi ya watoto au mafunzo', [
    { acao: 'Hakikisha kuingia na kutoka kunaandikwa kwenye karatasi: nani anaruhusiwa kumchukua kila mtoto.', porque: 'Usalama wa watoto unatangulia alama na mfumo.' }],
    [{ acao: 'Zijulishe familia kwa barua na kwa njia wanayoijua tayari.', porque: 'Namba mpya peke yake huonekana kama utapeli.' }], [{ acao: 'Tengeneza upya mahudhurio na mawasiliano kwenye karatasi, darasa kwa darasa.', porque: 'Huo ndio msingi wa kila kitu kurudi, bila kutegemea kompyuta iliyoshambuliwa.' }]),
  comercio: t('Duka, mgahawa au usafirishaji wa oda', [
    { acao: 'Endelea kuuza kwa karatasi: oda, bei, jina na simu.', porque: 'Karatasi moja kwa kila oda inaacha mlango wazi leo.' },
    { acao: 'Pokea malipo kwa mashine ya kadi au kwa programu rasmi ya benki au ya pesa za simu tu.', porque: 'Na kwenye kifaa ambacho hakikushambuliwa.' }], [], [{ acao: 'Hesabu bidhaa zinazouzwa zaidi.', porque: 'Bidhaa kumi zilizohesabiwa vizuri zinatosha kuuza kwa usalama.' }]),
  servico: t('Ofisi, karakana, saluni au huduma', [
    { acao: 'Tengeneza upya kwenye karatasi ratiba ya leo na ya kesho.', porque: 'Simu, risiti na kumbukumbu za wafanyakazi zitasaidia.' }], [{ acao: 'Angalia na mhasibu malipo ya wiki hii.', porque: 'Mishahara na kodi vina tarehe. Mhasibu ana nakala ya sehemu ya taarifa.' }]),
  publico: t('Chama, shirika lisilo la kiserikali au huduma ya umma', [
    { acao: 'Endeleeni kuhudumia ana kwa ana kwa fomu za karatasi.', porque: 'Anayewategemea hapaswi kukosa mlango.' },
    { acao: 'Orodhesha walio hatarini wakikosa huduma, na uwapigie simu kwanza.', porque: 'Si kila mtu anaweza kusubiri mfumo urudi.' }])
};
export const ETAPAS = { hora: 'Saa ya kwanza', hoje: 'Leo hii', tres: 'Hadi siku ya tatu' };
export const MOCHILA = [
  ['papel', 'Orodha ya mawasiliano kwenye karatasi', 'Benki, mhasibu, bima, fundi, wasambazaji na wateja kumi. Hapa chini kuna karatasi iliyo tayari kuchapishwa.'],
  ['copia', 'Nakala ya taarifa nje ya mtandao', 'Diski inayokaa imezimwa. Mara moja kila miezi mitatu, jaribuni kama inafunguka.'],
  ['etapas', 'Uthibitisho wa hatua mbili kwenye akaunti kuu', 'Barua pepe, benki, ujumbe na mitandao ya kijamii. Tunzeni misimbo ya kurejesha kwenye karatasi.'],
  ['dominio', 'Anwani ya tovuti kwa jina la biashara', 'Nanyi mkiwa na uwezo wa kuingia, si aliyetengeneza tovuti peke yake.'],
  ['pagina', 'Ukurasa wa dharura ulio tayari', 'Utengenezeni sasa, kwa utulivu, na mtunze faili nje ya mtandao.'],
  ['avisos', 'Matangazo yaliyokwisha andikwa', 'Kwa wateja, wasambazaji na wafanyakazi.'],
  ['pessoas', 'Anayeamua na anayeshika nafasi yake', 'Majina mawili ya kuzungumza na benki, na mawili ya kuzungumza na umma.'],
  ['ensaio', 'Zoezi la dakika 30', '"Kesho hakuna kinachowaka." Kila mtu aseme atakachofanya. Andikeni kilichokosekana.']
];
