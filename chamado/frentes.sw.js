// The teams of the house and their real tasks, in Swahili. Ids, sizes and audiences as in frentes.pt.js.
export const TAMANHOS = { minutos: 'Dakika chache', hora: 'Saa moja', dia: 'Siku moja', semana: 'Wiki moja au zaidi' };
export const FRENTES = [
  { id: 'forja', icone: 'forja', nome: 'Karakana', pasta: 'forja', faz: 'Inaifundisha, kuipima na kuishambulia AI yetu wenyewe.', roda: 'Safari ya toleo moja la AI, kwa hatua saba, na mtihani unaojisahihisha wenyewe.', falta: 'Kuunganisha modeli ya kwanza iliyo wazi na kupima inapata majibu sahihi kiasi gani.', tarefas: [
    ['fo1', 'Kuifundisha AI yetu, kwa mazungumzo kumi ya kubuni', 'hora', ['todos', 'ia', 'cuidado', 'maquina'], 'Kila mazungumzo yana ambacho mtu mwenye hofu angeuliza na jibu ambalo wewe ungependa kupewa. Watu wawili wameyasoma, na hakuna kinachomhusu mtu halisi.'],
    ['fo2', 'Kutunga maswali kumi mapya ya mtihani', 'dia', ['ia', 'direito', 'cuidado'], 'Maswali yanatoka kwa mtu ambaye hakuandika kanuni, na alama zinapimwa upya.'],
    ['fo3', 'Kuunganisha modeli iliyo wazi na kupima alama zake', 'semana', ['ia', 'maquina', 'dev'], 'Mtihani unafanyika kwa modeli hiyo, na mtu yeyote anaweza kuurudia.']] },
  { id: 'nucleo', icone: 'caso', nome: 'Kiini', pasta: 'conselho/#diario', faz: 'Ndiyo injini: kesi, funguo tatu na Daftari.', roda: 'Funguo, Daftari lenye muhuri, droo ambayo mtu yeyote anaweza kuikagua na breki, pamoja na majaribio.', falta: 'Utambulisho wa kweli, na kufanya kazi kwenye vifaa vingi bila seva moja ya katikati.', tarefas: [
    ['nu1', 'Kumfanya Bawabu aruhusu kisichofaa', 'hora', ['dev', 'seguranca'], 'Jaribio linaonyesha kasoro, hata kama bado haijarekebishwa.'],
    ['nu4', 'Kuendesha majaribio kwenye mashine yako na kutuma matokeo', 'hora', ['maquina', 'dev'], 'Matokeo, pamoja na mfumo na toleo lake.'],
    ['nu2', 'Saini inayokaguliwa na Bawabu mwenyewe', 'semana', ['dev', 'seguranca'], 'Ombi lenye saini iliyobadilishwa linakataliwa.'],
    ['nu3', 'Daftari lilelile kwenye vifaa vingi', 'semana', ['dev', 'maquina'], 'Vifaa vitatu vinasimulia hadithi ileile, na kimoja kikidanganya kinaonekana.']] },
  { id: 'delegacia', icone: 'delegacia', nome: 'Kituo cha Polisi', pasta: 'porta', faz: 'Kitawapokea walioshambuliwa au walioona uhalifu, kuwalinda na kufungua faili la kesi. Bado hakijaanza kufanya kazi.', roda: 'Njia ya kuanzia simulizi ya mtu hadi Hati ya OpenPOL, kwenye kifaa chake tu. Na “Ripoti uhalifu”, kama mfano.', falta: 'Watu waliofunzwa kupokea wengine, namba na huduma rasmi za nchi zilizobaki, na njia ya kupokea ripoti bila kuhifadhi ni nani aliyesema.', tarefas: [
    ['de1', 'Namba na huduma rasmi za nchi yako', 'minutos', ['idiomas', 'direito', 'todos'], 'Kila moja ina chanzo kilichosomwa na tarehe.'],
    ['de4', 'Kupitia upya sentensi tano kwa anayefika akiwa na hofu', 'hora', ['cuidado'], 'Kila sentensi iliyobadilishwa ina sababu yake.'],
    ['de2', 'Kupitia upya maneno kwa anayefika akiwa kwenye hali ngumu', 'dia', ['cuidado'], 'Kila sentensi iliyobadilishwa ina sababu yake.'],
    ['de3', 'Kutumia Kituo cha Polisi cha OpenPOL kwa kisoma skrini tu', 'dia', ['design', 'dev'], 'Orodha ya vilivyokwamisha, hatua kwa hatua.'],
    ['de5', 'Kutafuta kile ambacho bado kinamfichua mtu kwenye simulizi za mfano', 'hora', ['seguranca', 'todos'], 'Orodha ya vinavyomfichua, na sababu ya kila kimoja.'],
    ['de6', 'Kuzuia ripoti isigeuke silaha dhidi ya mtu asiye na hatia', 'dia', ['direito', 'cuidado'], 'Ripoti tatu za uongo za kubuni, na sheria inayozuia kila moja.'],
    ['de7', 'Kusema ni nani anaweza kusoma ripoti, na ni nani anahakiki', 'dia', ['direito', 'cuidado'], 'Ukurasa mmoja: nani anasoma, nani anahakiki, na kile ambacho hakuna anayekisoma peke yake.'],
    ['de8', 'Kupokea ripoti bila kuhifadhi ni nani aliyesema', 'semana', ['seguranca', 'dev'], 'Mtu mwingine anajaribu kugundua ni nani aliyeandika, kwa kutumia kila kilichohifadhiwa, na hawezi.']] },
  { id: 'ponte', icone: 'ponte', nome: 'Kamati ya Dharura', pasta: 'ponte', faz: 'Itaiwezesha biashara yoyote iliyoshambuliwa kuendelea kufanya kazi kwenye mifumo yetu, huku tukipambana na shambulio.', roda: 'Hatua za kwanza kwa kila aina ya biashara, na ukurasa wa dharura.', falta: 'Mahali salama pa kuweka mifumo ya walioangushwa.', tarefas: [
    ['po1', 'Hatua za kwanza kwa aina yako ya kazi', 'hora', ['todos', 'atacado', 'voz'], 'Mtu wa kazi kama hiyo amesoma, na angezitumia.'],
    ['po2', 'Ukurasa wa dharura kwa lugha nyingine', 'hora', ['idiomas'], 'Mtu mwingine anayeongea lugha hiyo ameukagua.'],
    ['po4', 'Kupitia upya hatua za kwanza kwa kliniki ambayo mifumo yake haifanyi kazi', 'hora', ['cuidado'], 'Kila sahihisho lina sababu yake, na mtu anayefanya kazi ya afya ameyasoma.'],
    ['po3', 'Mahali salama pa kuweka mifumo ya walioangushwa', 'semana', ['maquina', 'dev'], 'Mpango wenye gharama, mipaka na mtu wa kuwajibika.']] },
  { id: 'central', icone: 'vigia', nome: 'Zamu', pasta: 'central', faz: 'Mahali ambapo watu wanakaa zamu na kuingia kwenye kesi.', roda: 'Zamu, jopo lililochaguliwa kwa droo na ripoti, kwa kesi za mfano.', falta: 'Kufanya kazi na watu wawili halisi kwa wakati mmoja.', tarefas: [
    ['ce1', 'Kutunga kesi ya mazoezi kwa ajili ya Zamu', 'hora', ['todos', 'voz', 'atacado'], 'Ina mwanzo, ushahidi na suluhisho, na hakuna kinachomwelekea mtu halisi.'],
    ['ce2', 'Namba ya wazi ya kuanzishia droo ya jopo', 'dia', ['dev'], 'Mtu yeyote anaweza kurudia droo na kupata matokeo yaleyale.'],
    ['ce3', 'Zamu yenye watu wawili halisi', 'semana', ['dev'], 'Vifaa viwili vinaona watu walewale kwenye kesi ileile.'],
    ['ce4', 'Kushiriki kutengeneza programu ya mashujaa', 'semana', ['dev', 'seguranca', 'design'], 'Kwa kazi maalumu ya kubuni, mtu mwingine anaishika simu na hagundui kwamba ni ya shujaa.']] },
  { id: 'teia', icone: 'teia', nome: 'Vidokezo', pasta: 'escuta', faz: 'Hulea AI zinazojifunza kuelewa mashine zinachoambiana. Hazisikilizi watu kamwe.', roda: 'Kituo, chenye shule na lugha ya mashine.', falta: 'Kumlea wa kwanza kwa kweli.', porta: 'Ingia kituoni', sala: 'Fungua ramani ya kesi', tarefas: [
    ['te1', 'Dalili mpya ya utapeli unaoujua', 'hora', ['todos', 'atacado', 'seguranca'], 'Dalili inaonekana kwenye kesi ya mfano, na haionekani kwenye maandishi yasiyo na hila.'],
    ['te2', 'Kesi elfu kumi kwenye ramani, bila kukwama', 'dia', ['dev', 'design'], 'Ramani inabaki nyepesi kwenye simu ya kawaida.'],
    ['te3', 'Kuunganisha kesi mbili bila kuonyesha taarifa', 'semana', ['ia', 'seguranca', 'dev'], 'Pande mbili zinagundua uhusiano bila kuonyeshana taarifa yenyewe.'],
    ['te4', 'Kukusanya mazungumzo ya wazi kati ya AI, ili yetu ijifunze', 'dia', ['todos', 'ia'], 'Kila mazungumzo yana kiungo, na hakuna linaloonyesha taarifa za mtu.']] },
  { id: 'guarda', icone: 'guarda', nome: 'Usalama', pasta: 'escuta/#contra', faz: 'Humpoteza AI anayejaribu kuvamia, na hufuata nyayo hadi kwa aliyemtuma.', roda: 'Nyumba ya vioo, na jaribio la kumpata aliyetoboa siri.', falta: 'Kutega mtego wa kwanza wa kweli.', porta: 'Ingia kituoni', sala: 'Fungua kituo cha ulinzi', tarefas: [
    ['gu1', 'Kuidanganya AI yetu, kwa shambulio la majaribio linalopita', 'hora', ['seguranca', 'todos'], 'Maandishi yanaingia kwenye orodha ya majaribio, yakiwa na jina lako.'],
    ['gu2', 'Kuziba hila moja kati ya zinazopita bado', 'dia', ['seguranca', 'dev'], 'Hila imezuiwa, na hakuna maandishi yasiyo na hila yaliyoanza kuzuiwa pia.'],
    ['gu3', 'Kupima ni maandishi mangapi yasiyo na hila yanazuiwa kimakosa', 'dia', ['ia', 'seguranca'], 'Idadi, na orodha ya maandishi ili mtu yeyote aweze kurudia.'],
    ['gu4', 'Kuchora seli salama ya Chumba cha Mahabusu', 'semana', ['seguranca', 'dev'], 'Ni mchoro tu, bila faili lolote la kutiliwa shaka. Unafuata mipaka mitatu: mashine ya peke yake isiyo na intaneti, inayofunguliwa na watu wawili kwa pamoja tu; kutoingia kamwe kwenye mashine ya mtu yeyote; kutohifadhi kamwe picha za ukatili wa kingono dhidi ya mtoto.'],
    ['gu5', 'Kubuni siri ya uongo ambayo mvamizi tu angeichukua', 'hora', ['todos', 'seguranca'], 'Inaonekana ya kweli, haimwelekezi mtu halisi, na inatambulika ikionekana nje.']] },
  { id: 'academia', icone: 'academia', nome: 'Chuo', pasta: 'academia', faz: 'Kinawafunza watakaoongoza AI. Hakuna anayenunua nafasi.', roda: 'Hatua sita, kuanzia kuchagua fani hadi Kiapo cha kutomshambulia mtu yeyote.', falta: 'Walimu wa kweli na kesi mpya za Jaribio.', tarefas: [
    ['ac1', 'Kufanya Jaribio na kueleza ulipokwama', 'hora', ['todos', 'cuidado'], 'Maelezo ya kweli ya kile ambacho hakikueleweka.'],
    ['ac3', 'Somo la saa moja kuhusu utapeli', 'hora', ['cuidado', 'voz'], 'Mtu mwingine anaweza kufundisha somo hilohilo kwa kutumia mpango wako tu.'],
    ['ac2', 'Kesi mpya ya Jaribio', 'dia', ['direito', 'seguranca', 'voz'], 'Ina uongo unaogunduliwa kwa kusoma, si kwa kubahatisha.']] },
  { id: 'conselho', icone: 'conselho', nome: 'Baraza', pasta: 'conselho', faz: 'Mahali pa kufanya maamuzi. Hakuna anayeamua peke yake.', roda: 'Kura, hesabu za pesa, breki, Kitengo cha Uchunguzi wa Ndani na kanuni ambazo hakuna anayezibadilisha.', falta: 'Watu kumi ambao jamii itawachagua kwa kura na kwa droo. Viti viko wazi.', tarefas: [
    ['co1', 'Kutafuta njia ya kuudanganya mpango wa funguo', 'hora', ['direito', 'seguranca', 'doar'], 'Kasoro moja iliyoelezwa, pamoja na njia ya kuiziba.'],
    ['co5', 'Kusema ni maelezo gani yanakosekana kwenye hesabu zetu zilizo wazi', 'hora', ['doar', 'direito'], 'Orodha ya mambo ambayo mhasibu angeyaomba, pamoja na sababu ya kila moja.'],
    ['co6', 'Kusoma kanuni za nyumba na kuonyesha zilizo dhaifu', 'hora', ['direito'], 'Kila udhaifu una sababu yake, kwa maneno rahisi.'],
    ['co2', 'Muundo wa kisheria katika nchi yako', 'dia', ['direito'], 'Njia ya kuanzishwa kisheria, pamoja na gharama, muda na hatari.'],
    ['co3', 'Sanduku la kura kwa watu walio mbali', 'semana', ['dev', 'seguranca'], 'Kabla Baraza halijachaguliwa, kila mtu anakagua kura yake mwenyewe, na hakuna anayeona ya wengine.'],
    ['co4', 'Mwongozo wa funguo tatu za sefu', 'dia', ['doar', 'direito', 'seguranca'], 'Mtu ambaye hajawahi kuwa na pochi ya bitcoin anatengeneza ufunguo wake, anautunza na kuurejesha, bila kupoteza chochote wala kumwambia mtu.']] },
  { id: 'voz', icone: 'voz', nome: 'Sauti', faz: 'Inaupeleka wito duniani, kwa lugha zote.', roda: 'Video moja, picha na maandishi yake kwa lugha yako, tayari kuchapishwa, na nyingine zaidi kwa lugha nyingine.', falta: 'Watafsiri, video fupi na mtu katika kila nchi.', tarefas: [
    ['vo1', 'Kutafsiri ukurasa wa kwanza', 'hora', ['idiomas'], 'Mtu mwingine anayeongea lugha hiyo ameukagua.'],
    ['vo2', 'Kumwelezea mtu na kuandika asichokielewa', 'hora', ['voz', 'todos', 'doar'], 'Sentensi iliyomchanganya, na pendekezo la iliyo bora.'],
    ['vo3', 'Video ya sekunde kumi na tano', 'dia', ['voz', 'design'], 'Mtu ambaye hajawahi kutusikia anaielewa bila sauti.'],
    ['vo4', 'Igeuze hadithi yetu moja kuwa filamu', 'semana', ['voz', 'design', 'todos'], 'Filamu imechapishwa ikiwa na jina lako na chanzo cha skripti, na tayari imeonyeshwa kwenye ukurasa wa video.']] },
  { id: 'design', icone: 'juri', nome: 'Usanifu', pasta: 'design/guia.html', faz: 'Unahakikisha kila kitu kinaeleweka, kinapendeza na kinatuliza.', roda: 'Mwongozo wenye vipande vyote vikiwa kazini.', falta: 'Kujaribu kwenye vifaa halisi na kwa watu wasioona.', tarefas: [
    ['ds1', 'Kufungua nyumba kwenye simu yako na kusema kilichoharibika', 'hora', ['design', 'todos'], 'Picha ya skrini na aina ya simu.'],
    ['ds4', 'Kuchagua ukurasa unaochanganya na kuchora ulio bora zaidi', 'hora', ['design'], 'Wa kabla na wa baada, kando kwa kando, pamoja na sababu ya kila badiliko.'],
    ['ds2', 'Herufi za bure kwa Kichina, Kijapani na Kikorea', 'dia', ['design', 'idiomas'], 'Herufi ni za bure, nyepesi na zinaendana na nyumba.'],
    ['ds3', 'Ukurasa unaotuliza', 'dia', ['design', 'cuidado'], 'Watu watano wanaipata hatua inayofuata bila msaada.']] },
  { id: 'imprensa', icone: 'documento', nome: 'Wanahabari', faz: 'Wanasimulia hadithi ya nyumba na kuwajibu wanaotaka kuisimulia.', roda: 'Ukurasa wa wanahabari, wenye ukweli kuhusu mradi, taarifa kwa vyombo vya habari, mahojiano na picha.', falta: 'Waandishi wa habari na maafisa habari wanaovijua vyumba vya habari vya nchi yao.', tarefas: [
    ['im1', 'Kusoma taarifa kwa vyombo vya habari kwa jicho la mhariri', 'hora', ['jornalista', 'voz'], 'Kila badiliko lina sababu yake, na kichwa cha habari kinavutia.'],
    ['im2', 'Kurekebisha taarifa kwa vyombo vya habari ili iifae nchi yako', 'dia', ['jornalista', 'idiomas'], 'Ina jambo moja la kweli kuhusu nchi hiyo, pamoja na chanzo chake, na mtu mwingine wa kazi hiyo ameisoma.'],
    ['im3', 'Kuorodhesha vyumba vya habari vya nchi yako vinavyoandika kuhusu mada hii', 'hora', ['jornalista', 'voz'], 'Ni mawasiliano ya chumba cha habari tu, yaliyo kwenye tovuti ya chombo chenyewe, pamoja na anwani ya ukurasa.'],
    ['im4', 'Kuhakiki jambo moja tulilolichapisha', 'hora', ['jornalista', 'direito'], 'Chanzo kimesomwa, na kama kuna kosa, timu imejulishwa.'],
    ['im5', 'Kukaa zamu ya kuwajibu wanahabari kwa wiki moja', 'semana', ['jornalista'], 'Rasimu za majibu ziko tayari kwa maswali yaliyoingia.']] }
];
