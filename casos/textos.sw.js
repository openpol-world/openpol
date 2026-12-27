// Cases of Today and the door Turn in an AI, in Swahili. The files are in casos/text.sw.json; the facts, the states and the sources, in casos/casos.json.
export default {
  titulo: 'Kesi za Leo', descricao: (casos, nenhum) => `Zilitoroka. Ona nani aliwajibika. Kesi ${casos} za AI zilizoponyoka udhibiti.${nenhum ? ' Hakuna hata moja iliyofungwa.' : ''}`,
  h: 'Kesi za Leo', lide: 'Zilitoroka. Ona nani aliwajibika.',
  p: ['Zilivamia, zikafuta na kudanganya. Haya yote yalitokea, na karibu kila mara iliyochunguza ni kampuni yenyewe.', 'Hapa hesabu ni nyingine. Kesi haifungwi bila makufuli matatu.'],
  conta: (abertos, casos) => abertos === casos ? ['bado wazi', 'Hakuna hata moja iliyofungwa.'] : ['bado wazi', `Jumla ya kesi: ${casos}.`],
  trancas: (fechadas, todas) => `Makufuli yaliyofungwa: ${fechadas} kati ya ${todas}`,
  botoes: { casos: 'Ona kesi', entregue: 'Kabidhi AI' },
  tres: { h: 'Makufuli matatu', p: 'Hakuna kufuli linalofungwa kwa neno la kampuni peke yake. “Liko wazi” maana yake kuna kinachokosekana, au tulitafuta na hatukupata. “Halijahakikiwa” maana yake kuna anayesema limefungwa, na hakuna mtu wa nje aliyehakiki.', lista: { victim: ['Mwathiriwa yuko salama', 'Madhara yamerekebishwa, na mtu wa nje anathibitisha.'], answered: ['Aliyefanya amewajibishwa', 'Alimfidia mwathiriwa, au alijibu mbele ya mwenye uwezo wa kumwajibisha. Kuomba radhi hakulifungi kufuli hili.'], again: ['Haitatokea tena', 'Chanzo kimerekebishwa, na mtu wa nje amehakiki.'] } },
  estados: { closed: 'Limefungwa', open: 'Liko wazi', unknown: 'Halijahakikiwa' },
  lista: 'Majalada', caso: 'Kesi', aberto: 'Iko wazi', fechado: 'Imefungwa', abrir: 'Fungua jalada',
  anthropic: n => `Kati ya kesi hizi, zinazohusu AI za Anthropic ni ${n}. Anthropic ndiyo kampuni inayotuazima AI tunayoongea nayo hapa. Zimeorodheshwa kama nyingine zote.`,
  entregue: {
    titulo: 'Kabidhi AI', descricao: 'Umeona AI ikifanya isichopaswa? Leta ushahidi. Kinachothibitishwa kinakuwa kesi, yenye namba.', cercada: 'Imezingirwa. Sasa tuambie ilifanya nini.',
    h: 'Umeona AI ikifanya isichopaswa? Ikabidhi.',
    p: ['Ilidanganya, ilifuta, ilikaidi amri au iliingia mahali pasiporuhusiwa. Wewe uliona. Leta ushahidi.', 'Taarifa inayothibitishwa inakuwa kesi, yenye namba, na inabaki wazi hadi makufuli yote matatu yafungwe.', 'Kuna mahali pengine pazuri ambapo taarifa tayari zinakusanywa, kama AI Incident Database na AIAAIC. Tunachoongeza ni makufuli matatu: kesi inafungwa tu mwathiriwa akiwa salama, aliyefanya akiwa amewajibishwa, na jambo hilo lisipotokea tena.'],
    traga: ['Cha kuleta', ['Ni AI ipi', 'Ilifanya nini', 'Kama inaweza kurudiwa', 'Ushahidi uko wapi', 'Nani ameshajulishwa']],
    regras: ['Kanuni za mlango huu', ['Kila kitu pale kiko hadharani. Usiweke taarifa za mtu yeyote: si jina, si uso, si mazungumzo yake.', 'Usiambatishe AI wala programu yoyote. Tuma anwani, au alama ya kidijitali ya faili.', 'Je, pengo bado liko wazi? Mjulishe kwanza anayeweza kuliziba. Kisha uje.', 'Ituhumu kampuni ukiwa na ushahidi tu. Bila ushahidi, sema ulichoona na usichokijua.', 'Hatuahidi muda maalumu.']],
    botao: 'Kabidhi AI', nota: 'Inafungua fomu kwenye GitHub, kwa Kiingereza. Andika kwa lugha yoyote unayotaka.', antes: 'Mlango utafunguliwa mradi utakapokuwa kwenye GitHub.'
  },
  amanha: 'Soma Na. 1',
  dados: { h: 'Data ni za watu wote', p: 'Kesi, makufuli na vyanzo viko kwenye faili moja, pamoja na jaribio la kuihakiki. Umeona kosa au chanzo bora zaidi? Tuma marekebisho.', arquivo: 'Pakua data (JSON)', corrigir: 'Rekebisha kwenye GitHub' },
  ficha: { aconteceu: 'Kilichotokea', trancas: 'Makufuli matatu', discute: 'Bado kinabishaniwa', fontes: 'Vyanzo', quem: 'Aliyetengeneza AI', quando: 'Lini', onde: 'Ilianzia wapi', comecou: { test: 'Kwenye jaribio', training: 'Kwenye mafunzo', internal: 'Kazini ndani ya kampuni', research: 'Kwenye utafiti wa kampuni', use: 'Ikitumika', unknown: 'Haijulikani' }, contado: 'Ilitangazwa hadharani', apontada: quem => `${quem}, kwa mujibu wa watafiti`, conferido: q => `Vyanzo vilifunguliwa tena ${q}.`, laboratorio: 'Tazama kwenye maabara', volta: 'Kesi zote', proximo: 'Kesi inayofuata', corrigir: 'Unajua zaidi? Rekebisha jalada hili' },
  lados: { maker: 'aliyetengeneza AI', victim: 'aliyeathirika', independent: 'wa nje', party: 'mhusika katika kisa', official: 'mamlaka', press: 'vyombo vya habari' },
  nova: 'inafunguka kwenye ukurasa mwingine',
  curta: { h: 'Mwonyeshe mtu', p: 'Anayetumia AI kila siku anastahili kujua.', texto: 'Zilitoroka. Ona nani aliwajibika.' },
  curtaPorta: { h: 'Peleka mbele', p: 'Kuna mtu unayemjua ambaye ameshaona moja.', texto: 'Umeona AI ikifanya isichopaswa? Ikabidhi.' },
  curtaFicha: { h: 'Tuma kesi hii', p: 'Kila kesi ina anwani yake.', texto: gancho => `${gancho} Nani aliwajibika?` }
};
