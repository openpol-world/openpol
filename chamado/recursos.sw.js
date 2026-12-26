// What this house costs, where the AI starts, what each person risks, who is here and the help button, in Swahili.
export default {
  lang: 'sw',
  sos: 'SOS, omba msaada. Mfano tu',
  pedimos: { h: 'Jukwaa kama hili linahitaji watu na vifaa. Vyote viwili vina uzito.', p: 'Ndiyo maana tunaomba vyote viwili kwa pamoja, tangu siku ya kwanza.', botao: 'Ona gharama' },
  maquina: 'Kuazimisha mashine au muda wa kutumia kompyuta za mbali kutafunguliwa mafunzo ya kwanza ya AI yatakapokuwepo. Hadi hapo, sema kwenye GitHub ulicho nacho, mbele ya macho ya wote: inasaidia kupanga, na bado haiongezi saa.',
  primeiro: { p: 'Hatua ya kwanza: kuunganisha modeli iliyo wazi na kuchapisha alama zake kwenye mtihani wetu.', botao: 'Ona kazi hii maalumu' },
  base: { h: 'AI yetu inaanzia wapi', p: ['Tunaanza na modeli iliyo wazi yenye vigezo trilioni 2.8, iliyotengenezwa na kampuni inayoitwa Moonshot AI.', 'Sambamba na hilo, tutaifundisha ya kwetu kuanzia sifuri, tukianza na ndogo.', 'Ngao, mashujaa wote duniani kote, inapiga kura kwa kila hatua.'], fonte: ['Ukurasa rasmi wa modeli', 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro'] },
  quem: { h: 'Nani yuko hapa', p: 'Watu wa kweli, kwa jina la utani ambalo kila mmoja alichagua.', recado: q => `Ujumbe kutoka kwa ${q}` },
  pais: { p: 'Namba moja tu ya msaada tayari inasaidia. Ni kazi maalumu ya dakika chache: kutafuta namba kwenye ukurasa rasmi, na kuhifadhi chanzo na tarehe.', relogio: 'Nchi imetambuliwa kwa saa na lugha ya kifaa chako. Chaguo lako linabaki kwenye kifaa hicho.', botao: 'Ona kazi hii maalumu' },
  fila: { h: 'Nani atahudumiwa kwanza', p: ['Foleni itafuata uzito wa kesi: kwanza maisha yaliyo hatarini na watoto, kisha mashambulizi yanayotokea wakati huo, kisha mengine yote. Zikilingana, aliyefika kwanza.', 'Kuchangia hakumpeleki mtu yeyote mbele.', 'Kampuni inayohitaji uhakika inaweza kuendesha nakala yake yenyewe, kwa mashine zake yenyewe.', 'Kampuni inayochangia inaongeza uwezo kwa ajili ya wote.'] },
  semSaida: 'Bado hakuna pesa zozote zilizotoka kwenye sefu.',
  outraMoeda: { botao: 'Changia kwa sarafu nyingine', aviso: 'Fremu hii ni ya NOWPayments. Ukiifungua, wanajua kwamba ulikuwa hapa. Mchango unapitia kwanza kwenye akaunti ya OpenPOL iliyo NOWPayments. Unachoweza kukagua kwenye rekodi ya wazi ni kufika kwake kwenye sefu.', minimo: 'Kiasi cha chini ni kama dola 13, na hubadilika. Wanatoza ada: 1%, kwa mujibu wa ukurasa wao wa bei.', onde: 'Hawawahudumii walio Marekani, Umoja wa Ulaya, Uingereza, Falme za Kiarabu na Urusi.',
    ingles: 'Fremu ni yao, na iko kwa Kiingereza.', endereco: 'Anwani inayoonekana hapa ni ya NOWPayments, kwa mchango huu tu. Pesa zinapitia kwanza kwenye akaunti ya OpenPOL iliyo huko, kisha zinaenda kwenye sefu letu.', titulo: 'Fremu ya kuchangia ya NOWPayments' },
  custo: {
    h: 'AI yetu inagharimu kiasi gani', p: 'Ngazi tano, kuanzia inayowezekana tayari hadi iliyo ngumu zaidi.', selo: 'Makadirio yetu', colunas: ['Ngazi', 'Mashine', 'Pesa'],
    degraus: [
      ['Kuipa modeli iliyopo kanuni zetu', 'Modeli iliyo wazi inafanya kazi kwa kanuni zetu, ikikodiwa kwa anayeiendesha tayari.', 'Hakuna mashine yetu', v => `US$ ${v} kwa kesi`],
      ['Kuipa modeli ndogo utaalamu', 'Modeli ndogo iliyo wazi inajifunza kuhusu utapeli na jinsi ya kumsaidia mtu.', 'GPU 8 kwa saa 10', v => `US$ ${v} kwa kila mzunguko`],
      ['Kuirekebisha modeli kubwa', 'Modeli yenye vigezo trilioni 2.8 inajifunza kazi yetu.', 'GPU 16, angalau', v => `US$ ${v} kwa siku ya mafunzo`],
      ['Kuiendesha modeli kubwa bila kuizima', 'Mchana na usiku, kwenye mashine zilizokodiwa kwa ajili yetu tu.', 'GPU 16, angalau', (a, b) => `US$ ${a} hadi ${b} kwa mwezi`],
      ['Kuifundisha ya kwetu kuanzia sifuri', 'Yenye vigezo bilioni 72, ukubwa wa moja ambayo tayari ilifundishwa na kundi la watu, kupitia intaneti. Ya kwanza itakuwa ndogo, na gharama yake itakuwa ndogo zaidi.', 'GPU 135 kwa siku 54', (a, b) => `US$ ${a} hadi ${b}`]
    ],
    abrir: 'Ona hesabu yote', conta: [
      ['Kuipa modeli iliyopo kanuni zetu', 'Hesabu ya kila kesi iko hapa chini, kwenye “Gharama ya kumlinda mtu mmoja”.'],
      ['Kuipa modeli ndogo utaalamu', 'GPU 8 × saa 10 × US$ 11 kwa saa. Hiyo ndiyo bei tuliyoisoma ya kurekebisha modeli kubwa. Kuitumia hiyohiyo kwa ndogo ni makisio yetu.'],
      ['Kuirekebisha modeli kubwa', 'GPU 16 × saa 24 × US$ 11 kwa saa. Idadi ya GPU ni makisio: kuihifadhi modeli tu kunahitaji terabaiti 1.4, nasi tulizidisha mara mbili ili iweze kufanya kazi.'],
      ['Kuiendesha modeli kubwa bila kuizima', 'GPU 16 × saa 730, kati ya US$ 5.14 na US$ 8.81 kwa saa.'],
      ['Kuifundisha ya kwetu kuanzia sifuri', 'Hatua 110,000, 30 kwa kila mzunguko, dakika 21 kwa kila mzunguko, kwa wastani wa makundi 17 ya GPU 8, kati ya US$ 5.29 na US$ 8.81 kwa saa. Jumla haimo kwenye utafiti: hesabu ni yetu.']
    ],
    nota: 'Hii ni mashine tu, bila kazi ya watu, data wala majaribio yanayoshindwa. Hakuna tulichokijaribu sisi wenyewe. Bei ni za tarehe 24 Desemba 2026, na hubadilika kila wiki.',
    fontes: [['Kukodi GPU', 'https://singularityresearchfund.com/gpu-prices'], ['Kurekebisha modeli kubwa', 'https://explainx.ai/blog/kimi-k3-1-pro-together-ai-api-2-10-pricing-lora-b200-job-cost-december-2026'], ['Mafunzo ya kundi kupitia intaneti', 'https://arxiv.org/html/2603.08163v2']]
  }
};
