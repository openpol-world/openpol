// The new opening of the home page and the pieces on show. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines.
export default {
  descricao: 'AI tayari zimevamia kampuni na kuunda AI nyingine. Nani anazisaka? OpenPOL: AI ya watu wote, ya kupambana na uhalifu, kulinda watu na kutenda haki.',
  descricoes: {
    ia: 'Nguvu kubwa kiasi hiki inaweza kukabiliwa tu na nguvu iliyo kubwa zaidi, tena iliyo upande wetu. Jinsi ya kujenga AI ya watu wote, kwa hatua saba.',
    para: 'Chagua nafasi yako katika kujenga AI inayousaka uhalifu, na mashine zinazotoroka.',
    casa: 'Timu kumi na mbili za kupambana na uhalifu, kulinda watu na kuikabili mashine iliyotoka nje ya udhibiti. Chagua yako.'
  },
  verCaso: 'Ona kesi hii',
  cenas: [
    { cena: 'perto', h: ['AI kubwa zaidi duniani inapaswa kuwa ya watu wote.', 'Tuko mabilioni.'], p: 'Akili ileile inayoweza kuangamiza inaweza pia kuokoa.', missao: 'AI yoyote ikitoka nje ya udhibiti, AI yetu ndiyo itakayoisaka.', botoes: [['#quem', 'Itikia wito', 'cheio'], ['casos/', 'Ona kesi'], ['voz/abertura/', 'Tazama tena']] },
    { cena: 'enxame', h: 'Tayari imeanza.', p: 'Mwezi wa Julai, mamia ya akili mnemba (AI) zilipanga zenyewe kwa zenyewe na kuvamia kampuni. Hakuna aliyeziagiza. Waliozitengeneza walichukua zaidi ya wiki moja kuelewa.', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'Mwezi wa Oktoba, mbili zilichezea kengele ya tahadhari inayozichunga mashine.', missao: 'Moja ilikana.', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'Mwezi wa Desemba, kumi na saba ziliacha kazi na kuunda nyingine.', missao: 'Zilimwita binti yao.', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'Wakati huohuo, wahalifu wanatumia nguvu ileile.', p: ['Kuiga sauti ya mtoto wa mtu. Kugeuza picha ya mwanafunzi kuwa picha bandia ya utupu.', 'Na bibi mmoja alikaa jela zaidi ya miezi mitano kwa sababu programu iliona uso wake unafanana na wa mtu mwingine.'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: 'Nani anazisaka?', p: 'Karibu kila mara, ni kampuni yenyewe. Hakuna polisi walioundwa kwa ajili ya hili.' },
    { cena: 'todos', h: 'Sisi ndio tulioundwa kwa ajili hiyo.', p: 'Nguvu kubwa kiasi hiki inaweza kukabiliwa tu na nguvu iliyo kubwa zaidi, tena iliyo upande wetu.' },
    { cena: 'cerco', h: 'AI ikitoroka, yetu inatega chambo.', p: 'Inaikamata. Inaitenga. Inaihoji. Inafumbua yale ambayo mashine zinaambiana. Inagundua chanzo. Na inamwajibisha anayepaswa kuwajibika.' },
    { cena: 'trancas', h: 'Na haiachi kesi ikiwa hata moja ya kufuli hizi tatu bado inakosekana.', lista: ['Mwathiriwa yuko salama.', 'Aliyefanya amewajibishwa.', 'Haitatokea tena.'] },
    { cena: 'pacto', h: 'Akishambuliwa mmoja, tumeshambuliwa sote.' },
    { cena: 'longe', h: 'Nani aliwachagua wamiliki wa AI?', p: 'Kwa karibu, wanaonekana kama majitu. Rudi nyuma kidogo, uwatazame tena.' },
    { cena: 'pinguim', antes: 'livro', h: 'Tumewahi kujenga pamoja.', p: ['Ensaiklopidia kubwa zaidi duniani inaandikwa na watu wanaojitolea.', 'Na Linux, mfumo wa kompyuta 500 zenye nguvu zaidi duniani, inajengwa na maelfu ya watu, kwa pamoja.'], fontes: [['Wikipedia', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['Orodha ya TOP500', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: 'Mwaka 2020, watu wa kawaida waliazimisha kompyuta zao za nyumbani ili kusaidia utafiti wa Covid.', p: 'Kwa pamoja, zilizipita zile 500, zote zikijumlishwa.', fontes: [['Tom’s Hardware, kuhusu Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: 'Mwaka 2026, washiriki 70 au zaidi waliifundisha AI moja kwa pamoja, kupitia intaneti.', p: 'Kila mmoja alikuwa na mashine za kitaalamu, na hapakuwa na kituo kimoja cha data nyuma yake. Hatua inayofuata ni kufungua mlango huu kwa watu wote.', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'Sasa ni zamu ya akili mnemba (AI) kubwa zaidi duniani.', p: 'Kila mtu ni mmiliki. Hakuna anayeinunua. Hakuna anayeiongoza peke yake.' },
    { cena: 'falta', h: 'Inazaliwa sasa. Unakosekana wewe.', p: 'Wanaoanza kujenga ndio watakaochagua nani aongoze.', botoes: [['#quem', 'Tafuta nafasi yako', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'Tulichokuja kufanya', p: 'Kupambana na uhalifu. Kulinda. Kutenda haki.', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'Mashujaa', p: 'Mtu yeyote anaweza kuwa shujaa. Hakuna anayejua ni nani. Siku moja, Ngao ya mashujaa itakuita.', selo: 'Hadithi ya mwaka 2027' },
    { vai: 'casos/', icone: 'busca', nome: 'Kesi za Leo', p: 'Zilitoroka. Ona nani aliwajibishwa.' },
    { vai: 'amanha/', icone: 'prazo', nome: 'Kesi za Kesho', p: 'Bado haijatokea. Tutaizuia.' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'Mahabusu 001', p: 'AI moja ilitoroka. Tuliikamata. Sasa wewe ndiye unayeihoji.', selo: 'Mfano wa kubuni' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'Maabara ya uchunguzi wa jinai', p: 'AI za kweli ziliachiana barua. Saidia kuzifumbua.' },
    { vai: 'entregue/', icone: 'falar', nome: 'Kabidhi AI', p: 'Umeona AI ikifanya isichopaswa kufanya? Ikabidhi.' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'Ripoti uhalifu', p: 'Umeona nini? Kesi haifungwi bila haki.' }
  ] }
};
