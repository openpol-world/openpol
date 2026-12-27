// The agents, in Swahili. The story is the approved one: no word changes without going back to whoever approved it. There is one notice only, at the top.
export default {
  titulo: 'Mashujaa', descricao: 'Simu nne zinatetemeka kwenye uwanja wa ndege. “Shujaa, uko karibu. Je, unaikubali kazi hii?”',
  aviso: 'Hadithi ya mfano. Ujenzi unaendelea.', h: 'Mashujaa', ano: '2027', nome: 'Lango la 7',
  avancar: 'Endelea', pular: 'Ruka',
  cenas: [
    { cena: 'escola', hora: '8:12 mchana', p: 'Saa 8:12 mchana. Mvulana wa miaka sita anatoweka kwenye lango la shule. Mama yake anapiga simu polisi. Anaambiwa asubiri saa 24. Hakuna haja ya kusubiri, naye hasubiri: anaiita OpenPOL.' },
    { cena: 'camera', hora: '8:16 mchana', p: 'Saa 8:16 mchana. Mwenye duka la kwenye kona anafungua rekodi za kamera yake. AI yetu inagundua: mwanamume mwenye kofia, gari la kijivu, begi la mgongoni la njano.' },
    { cena: 'telefones', hora: '8:19 mchana', p: 'Saa 8:19 mchana. Kwenye uwanja wa ndege ulio karibu zaidi, simu nne zinatetemeka. Mwanamke wa usafi. Dereva wa teksi. Msichana wa mkahawa. Rubani. “Shujaa, uko karibu. Je, unaikubali kazi hii?”' },
    { cena: 'equipamento', hora: '8:20 mchana', p: 'Saa 8:20 mchana. “Ndiyo” nne. Vifaa vinafika: picha ya begi, ramani ya malango, mshirika mmoja, na simu ya moja kwa moja kwa polisi.' },
    { cena: 'portao', hora: '8:41 mchana', p: 'Saa 8:41 mchana. Lango la 7. Mwanamke wa usafi analiona begi la njano. Rubani anathibitisha. Polisi wanamkamata yule mwanamume kabla hajapanda ndege.' },
    { cena: 'colo', hora: '9:30 alasiri', p: 'Saa 9:30 alasiri. Mvulana amelala mapajani mwa mama yake. Mama anauliza ni nani aliyempata. Hakuna mwenye jibu.' },
    { cena: 'pano', p: 'Kwenye Lango la 7, mwanamke anakamua tambara lake na kurudi kusafisha sakafu.' },
    { cena: 'nove', p: 'Kwa miezi tisa sasa, yeye ni mmoja wa Mashujaa.' }
  ],
  chamado: { frase: 'Shujaa, uko karibu. Je, unaikubali kazi hii?', aceito: 'Naikubali', agora: 'Si sasa', aceita: 'Umeikubali kazi. Vifaa vyako vinafunguka.' },
  missoes: { h: 'Vifaa ni vyako. Kazi yako maalumu ni ipi?', p: 'Ziko saba, za kweli, na hakuna kilichotumwa. Kwa sasa, kazi hizi zinafanywa hadharani, kwenye GitHub. Ingia kwa jina la siri unalojichagulia.' },
  app: { h: 'Programu ya siri', p: ['Kwa nje, inaonekana kama daftari la kumbukumbu. Mwenyewe tu ndiye anayejua kuifungua.', 'Jina lako la siri linakaa kwenye simu yako tu. Hakuna jina halisi, hakuna orodha.'], notas: ['Kumbukumbu', 'Sukari, maziwa na majani ya chai', 'Kumpigia Pendo', 'Daktari siku ya Alhamisi'], dica: 'Moja ya kumbukumbu hizi inafungua programu. Ni ipi?', dentro: ['Uko karibu. Unaikubali?', 'Vifaa vya kazi maalumu', 'Mshirika wako', 'Simu ya moja kwa moja kwa polisi'], some: 'Ondoa kila kitu', falta: 'Programu hii bado inajengwa. Anayejua kuandika programu anaweza kujiunga na kazi hii maalumu.', golpe: 'Programu yetu bado haijatoka. Hadi itakapotoka, kila programu yenye jina letu ni utapeli.', botao: 'Kushiriki kutengeneza programu ya mashujaa' },
  como: { h: 'Jinsi wito unavyomfikia shujaa', p: ['Wito unatumwa kwa eneo zima. Simu yako ndiyo inayojua kwamba uko karibu, na haimwambii mtu yeyote.', 'Mashine inaonyesha, na haitambui sura za watu. Mashujaa wawili wanathibitisha. Wanaokamata ni polisi.', 'Kwa pamoja, sisi ni Ngao: mashujaa wote, duniani kote. Tayari tuko kila mahali maisha yanapoendelea: mwanamke wa usafi kwenye uwanja wa ndege, mhudumu kwenye sherehe, mwanafunzi wa mafunzo ya kazi mahakamani.'] },
  nunca: { h: 'Mambo ambayo shujaa hafanyi kamwe', lista: ['Hamkaribii mtu.', 'Hamfuati mtu.', 'Hamkamati mtu.'], p: 'Anaona, anathibitisha, na anatoa taarifa.' },
  sabe: 'Hata AI yetu haijui wewe ni nani. Inajua jambo moja tu: inaweza kukutegemea.',
  crianca: { h: 'Mtoto ametoweka?', p: 'Piga simu polisi sasa hivi. Usisubiri saa 24.', botao: 'Ona namba za simu' },
  curta: { h: 'Mwite shujaa mwingine', p: 'Kuna mtu unayemjua aliye karibu na mahali atakapohitajika.', texto: 'Simu nne zinatetemeka kwenye uwanja wa ndege. “Shujaa, uko karibu. Je, unaikubali kazi hii?”' }
};
