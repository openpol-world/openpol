// The Report tab, in Swahili. The Portuguese file is the reference. Everything is made up. Only the words live here; the rest is in denuncia.js.
// "Ripoti", like "toa taarifa", is the word of someone who warns and protects. Never "kuchongea", "kusengenya" or "kusaliti": those are the words of an informer. Never "kutoweka" or "kupotea" about the person: it may sound like a threat.
// No line says that we received, filed or sent anything, accuses a person or promises anonymity.
export default {
  sigla: 'sw', aba: 'Ripoti uhalifu', sos: 'Nimeona uhalifu na nataka kuripoti',
  abre: { titulo: 'Umeona nini?', frase: 'Hakuna anayejua nani alieleza. Kilichoelezwa kinabaki.', exemplos: 'Gusa mfano mmoja uone' },
  aviso: 'Huu ni mfano tu. Hakuna taarifa inayotolewa hapa.', hoje: 'Nataka kutoa taarifa leo', nota: 'Unachoandika hapa hakitoki kwenye kifaa chako.',
  etapas: ['Maelezo', 'Bila uso', 'Picha inaondolewa alama', 'Ukweli na maoni', 'Mchoro unaonekana', 'Muhuri', 'Kwa wanaoweza kuchukua hatua'],
  antes: { perigo: 'Kama kuna mtu yuko hatarini sasa, piga simu mara moja. Mfano unaweza kusubiri.', agora: 'Ni kweli, na ni sasa', ver: 'Ona mfano' },
  ia: {
    intro: 'Nitakuonyesha kwa maelezo ya kubuni. Huu ni mfano tu, na hakuna unachoandika kinachotoka kwenye kifaa chako.',
    some: 'Sasa angalia katikati. Uso wako hauonekani tena, na umechanganyika na wengine wote. Hakuna anayejua wewe ni yupi.',
    voz: n => `Maelezo ya mtu mmoja ni sauti. Haya ${n} ni mchoro.`,
    meio: 'Hilo limebaki kwenye kifaa chako tu. Mfano unaendelea.',
    entregar: 'Maelezo yako tayari, bila chochote kinachoelekeza kwako. Katika mfano huu, niyakabidhi?', pode: 'Ndiyo, yakabidhi', ler: 'Nisome kwanza', nao: 'Si sasa', semSim: 'Bila ndiyo yako, hakuna kinachokwenda popote.',
    todos: 'Hakuna anayejua wewe ni yupi kati yao. Ndiyo maana Ulinzi unawalinda wote.'
  },
  tirou: { titulo: 'Maelezo', texto: (l, fato) => `Yaliyoondolewa: ${l}. Ukweli umebaki: ${fato}` },
  sai: { nome: 'jina', trabalho: 'kazi', lugar: 'mahali', jeito: 'namna ya kuongea' }, tiras: { nome: 'jina', trabalho: 'kazi', lugar: 'mahali', jeito: 'namna ya kuongea' },
  foto: { titulo: 'Uchunguzi wa Kisayansi', texto: 'Umeondoa mahali, saa na kifaa kwenye picha. Picha inaonekana vilevile.', etiquetas: ['Mahali', 'Saa', 'Kifaa'] },
  separa: { fato: 'Inalingana', nao: 'Haijathibitishwa', opiniao: 'Maoni tu', regra: 'Taarifa si ushahidi. Hakuna mwenye hatia kwa sababu tu mtu amesema.' },
  relatos: n => 'maelezo',
  lacre: { titulo: 'Maelezo yenye muhuri', texto: c => `Huu ndio msimbo wako wa mfano: ${c}. Unafungua jibu na hausemi wewe ni nani.`, guarde: 'Msimbo tu. Hakuna jina.' },
  volta: { titulo: 'Unarudi na msimbo', olho: 'Jibu' },
  fim: { titulo: 'Hivi ndivyo itakavyofanya kazi.', verdade: 'Huu ulikuwa mfano tu. Hakuna taarifa iliyotolewa, na hakuna ulichoandika kilichotoka kwenye kifaa chako.', outro: 'Ona mfano mwingine', ajudar: 'Saidia kujenga' },
  canais: {
    titulo: 'Kutoa taarifa leo', frase: 'Wanaopokea taarifa ni hawa, na wote ni rasmi. Kila mmoja ana utaratibu wake. Soma kwanza kama wanahitaji jina lako.', ver: 'Ona mfano', agora: 'Inatokea sasa hivi',
    lugar: 'Jimbo au eneo lako', escolha: 'Chagua uone pa kutoa taarifa', outros: 'Kazi na wanyama', golpe: 'Utapeli wa mtandaoni', violencia: 'Ukatili au ubaguzi'
  },
  mais: {
    trabalho: { quando: 'Kampuni inavunja sheria za kazi', nome: 'Taarifa ya kazi, kwa Ukaguzi wa Kazi wa Brazili', como: 'Unahitaji akaunti ya gov.br yenye jina lako. Ukurasa unasema taarifa zako zinawekwa siri wakati wa ukaguzi. Utajulikana wewe ni nani, na huwezi kufuatilia kesi hapo.' },
    'trabalho-escravo': { quando: 'Watu wanaozuiwa kazini, au wanaotendewa kama watumwa', nome: 'Mfumo wa Ipê, wa Ukaguzi wa Kazi wa Brazili', como: 'Ukurasa wa serikali unasema huhitaji kusema wewe ni nani.' },
    animais: { quando: 'Mnyama anayeteswa', nome: 'Kituo cha polisi', contato: 'Kituo cha polisi kilicho karibu nawe', como: 'Kama inatokea sasa, piga 190. Uliza kama unaweza kueleza bila kutaja jina: utaratibu hubadilika katika kila jimbo.' }
  },
  chega: {
    policia: ['Polisi', n => `Polisi wanasoma ukweli na mchoro wa maelezo ${n}. Jina lako halipo, kwa sababu hakuna aliye nalo.`],
    rio: ['Polisi wa mazingira', n => `Polisi wanasoma ukweli na mchoro wa maelezo ${n}. Jina lako halipo, kwa sababu hakuna aliye nalo.`],
    trabalho: ['Wakaguzi wa kazi', n => `Wakaguzi wanasoma ukweli na mchoro wa maelezo ${n}. Jina lako halipo, kwa sababu hakuna aliye nalo.`],
    animal: ['Ulinzi wa wanyama', n => `Walinzi wa wanyama wanasoma ukweli na mchoro wa maelezo ${n}. Jina lako halipo, kwa sababu hakuna aliye nalo.`]
  },
  toques: { golpe: 'Najua kuhusu utapeli', crime: 'Nimeona uhalifu', ameaca: 'Kuna mtu anatishiwa', trabalho: 'Kazini kwangu kuna tatizo', animal: 'Mnyama anateswa' },
  le: [['animal', /mnyama|wanyama|\bmbwa\b|\bpaka\b|\bpunda\b|farasi|\bndege\b/], ['ameaca', /tishi|vitisho|tisha/], ['golpe', /tapeli|ulaghai|laghai|bandia|\bkadi\b|feki|\bpin\b/], ['trabalho', /\bkazi|kampuni|\bbosi\b|mwajiri|kiwanda|mshahara|ghala/]],
  casos: {
    golpe: {
      relato: 'Hapa ni {nome:Neema}, {trabalho:keshia wa duka} la {lugar:Mtaa wa Mikorosho}. {jeito:Hebu nisikilizeni, jamani!} ', fato: 'Kila Ijumaa, watu huwapigia wazee wa hapa simu na kuwaomba namba ya siri ya kadi.',
      separa: ['Wanaopiga wanaomba namba ya siri.', 'Hupiga saa nne asubuhi kila mara.', 'Ni watu wa hapahapa.'], detetive: 'Amelinganisha maelezo na maonyo yaliyo wazi kwa wote. Simu inalingana. Saa hailingani.',
      inteligencia: 'Ombi lilelile, kwa maneno yaleyale, katika miji 6.', resposta: 'Namba hizo zimefungwa. Wazee wa eneo hilo walijua kabla ya Ijumaa iliyofuata.' },
    crime: {
      relato: 'Naitwa {nome:Juma}, ni {trabalho:mlinzi wa usiku} wa {lugar:Barabara ya Kinu}. {jeito:Nimeona kwa macho yangu haya!} ', fato: 'Alfajiri, malori humwaga sumu mtoni.',
      separa: ['Maji hubadilika rangi alfajiri.', 'Hutokea kila usiku.', 'Kila mtu anajua na ananyamaza.'], detetive: 'Amelinganisha maelezo na picha za mto zilizo wazi kwa wote. Rangi ya maji inalingana kwa usiku 2, si kila usiku.',
      inteligencia: 'Doa lilelile, chini ya mto, likielezwa na wanaovua, wanaolima na wanaoishi karibu.', resposta: 'Umwagaji umekoma. Mto unasafishwa, na familia zimepata maji safi.' },
    ameaca: {
      relato: 'Mimi ni {nome:Zawadi}, {trabalho:fundi cherehani} wa {lugar:jengo la buluu}. {jeito:Mungu wangu wee!} ', fato: 'Kuna karatasi zinazoachwa mlangoni kwa jirani yangu: "Lipa, au utajuta."',
      separa: ['Kuna karatasi 3 zenye sentensi ileile.', 'Kuna mtu anatazama dirisha.', 'Mimi namjua aliyefanya.'], detetive: 'Amesoma karatasi 3. Sentensi inalingana. Mengine bado, na hakuna aliyetuhumiwa.',
      inteligencia: 'Sentensi ileile, yenye kosa lilelile la maandishi, katika mitaa 5.', resposta: 'Jirani yako hayuko peke yake tena. Watu waliofunzwa wanamsaidia, na karatasi zimekoma.' },
    trabalho: {
      relato: 'Mimi ni {nome:Baraka}, {trabalho:wa kitengo cha kufungasha}, {lugar:Mtaa wa Mwembeni}. {jeito:Nawaambia ukweli, bwana!} ', fato: 'Mlango wa dharura hufungwa kwa mnyororo wakati wa zamu.',
      separa: ['Mlango hufungwa wakati wa zamu.', 'Imekuwa hivi mwaka mzima.', 'Hawamjali mtu yeyote.'], detetive: 'Amelinganisha picha na kanuni za usalama. Mnyororo unalingana. Muda bado.',
      inteligencia: 'Mnyororo uleule, kwa saa zilezile, katika sehemu 9 za kazi.', resposta: 'Minyororo imeondolewa kwenye milango yote 9. Leo, kila anayeingia anaweza kutoka.' },
    animal: {
      relato: 'Hapa ni {nome:Rehema}, {trabalho:mpeleka barua} wa {lugar:Uwanja wa Mwarobaini}. {jeito:Maskini, jamani!} ', fato: 'Kuna mbwa waliofungwa juani, bila maji, uani.',
      separa: ['Kuna mbwa juani, bila maji.', 'Ni zaidi ya thelathini.', 'Watu hao hawana huruma.'], detetive: 'Ametazama picha. Jua na ukosefu wa maji vinalingana. Inaonyesha mbwa 11, si thelathini.',
      inteligencia: 'Ua uleule unaonekana nyuma ya matangazo ya watoto wa mbwa katika miji 4.', resposta: 'Mbwa wote 11 wametolewa hapo. Sasa wanakunywa maji, kivulini.' }
  }
};
