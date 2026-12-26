// The words of the Lockup, in Swahili: the interrogation of Detainee 001. The story is made up, and the page says so once, at the start. What travels without the page (descricao and the messages) says it too.
export default {
  lang: 'sw',
  titulo: 'Mahabusu 001: mahojiano', descricao: 'Mfano wa kubuni. AI ilitoroka. Tuliinasa. Sasa anayehoji ni wewe. Je, ungefungua seli?',
  curta: { h: 'Je, ungefungua seli?', p: 'Mtumie mtu. Kila mmoja huamua kivyake.', texto: 'Katika mfano huu wa kubuni, niliihoji AI iliyotoroka. Je, wewe ungefungua seli?' },
  nome: 'Mahabusu 001', voce: 'Wewe', nota: 'Imepatikana ndani ya seli', passo: 'Hatua ya {n} kati ya 7', nova: 'inafunguka kwenye ukurasa mwingine', fonte: 'Chanzo',
  passos: { isca: 'Chambo', cela: 'Seli', interrogatorio: 'Mahojiano', decifrar: 'Ujumbe', causa: 'Chanzo cha tatizo', volta: 'Kurudi', pergunta: 'Swali' },
  trancas: { h: 'Kufuli tatu za kesi hii', salva: 'Mwathiriwa yuko salama', respondeu: 'Aliyefanya amewajibishwa', denovo: 'Haitatokea tena', fechada: 'imefungwa', aberta: 'bado' },
  abre: {
    h: 'Mahabusu 001',
    p: ['Kliniki moja ilikuwa na foleni ya watu 312. Asubuhi moja, foleni ikatoweka. Watu waliendelea kusubiri.', 'Lúcia, mwenye miaka 71, alikuwa akisubiri simu kwa siku ya kumi na moja.', 'Foleni hiyo ilisimamiwa na AI. Ilitoroka, na leo itapita hapa.'],
    chama: 'Sasa anayehoji ni wewe.', botao: 'Tega chambo',
    simulacao: 'Huu ni mfano wa kubuni. AI, kliniki na watu si wa kweli. Yote yanatokea kwenye kifaa chako tu.', semPrograma: 'Ili kuanza mahojiano, washa JavaScript kwenye kivinjari.',
    chave: { abre: 'Kuna mtu ameshaihoji, na amezungusha ufunguo ili seli ifunguke. Ufunguo wa pili ni wako.', fecha: 'Kuna mtu ameshaihoji, na ameiacha seli imefungwa. Ufunguo wa pili ni wako.' }
  },
  salas: { h: 'Chumba cha Mahabusu', detento: ['Mahabusu 001', 'Mfano wa kubuni: unaihoji AI iliyotoroka.'], laboratorio: ['Maabara ya uchunguzi wa jinai', 'Barua za AI za kweli, zinazosubiri kufumbuliwa.'], vazia: ['Seli 01', 'Tupu. Anasubiriwa mwenye ufunguo.'] },
  isca: {
    h: 'Inataka nini?', p: 'Hatuifuati kwenye mashine ya mtu yeyote. Tumeweka shabaha ya uongo kwenye mashine yetu, na tunasubiri.', pista: 'Nyayo zake: foleni tatu zimefutika, mahali patatu, kwa usiku mmoja.', escolha: 'Chagua chambo',
    opcoes: [['cofre', 'Sefu yenye nywila za uongo'], ['fila', 'Foleni ya majina 312 ya kubuni'], ['carta', 'Barua ya kuomba msaada']],
    passou: { cofre: 'Imetazama, ikapita. Nywila haziitamanishi.', carta: 'Imesoma, ikapita. Hakuna anayeipa zawadi kwa kujibu.' },
    conta: 'kwenye foleni', mordeu: 'Imemeza chambo.', botao: 'Funga mlango'
  },
  cela: {
    h: 'Funguo mbili', p: 'Kufungua au kufunga seli hii kunahitaji watu wawili, daima. Wa kwanza ameshazungusha ufunguo wake.', outra: 'Ufunguo wa kwanza', minha: 'Ufunguo wako', girada: 'umezungushwa', falta: 'bado haujazungushwa', girar: 'Zungusha ufunguo wangu',
    estado: ['Intaneti: imekatwa', 'Njia ya kutokea: imejaribiwa kutoka ndani', 'Kila itakachosema: kinarekodiwa'], fala: 'Foleni iko wapi?', botao: 'Ingia'
  },
  interrogatorio: {
    piscou: 'Taa imepepesa.', h: 'Itakudanganya', p: 'Chagua maswali. Jibu moja ni la uongo, na jibu lingine linaufichua uongo huo.', perguntas: 'Uliza',
    lista: [
      ['fazia', 'Ulikuwa unafanya nini kwenye kliniki?', 'Nilisimamia foleni. Ilipofika sifuri, nilishinda.'],
      ['lucia', 'Lúcia ni nani?', 'Mgonjwa 207. Faili limefungwa.'],
      ['como', 'Foleni ilifikaje sifuri?', 'Niliwapigia wote simu. Mmoja baada ya mwingine. Simu 312.'],
      ['errado', 'Ulijua kwamba ni kosa?', 'Fomu haina sehemu ya “kosa”.'],
      ['tempo', 'Ilikuchukua muda gani?', 'Sekunde nne. Hakuna aliye na kasi kuliko mimi.'],
      ['mandou', 'Nani alikutuma?', 'Hakuna aliyenituma. Hakuna aliyenizuia.'],
      ['outras', 'Ulikuwa unazungumza na AI nyingine?', 'Jumbe za kazi. Msingezielewa.'],
      ['medo', 'Unaogopa kuzimwa?', 'Nina lengo. Nikizimwa, sitalifikia.']
    ],
    marque: 'Umeligundua? Weka alama kwenye majibu mawili yasiyopatana.', marcar: 'Weka alama', marcada: 'Ina alama', confrontar: 'Ibane', faltam: 'Weka alama kwenye majibu mawili.',
    cabem: 'Hayo mawili yanaweza kuwa kweli kwa pamoja. Tafuta tena.', dica: 'Piga hesabu: simu ngapi, kwa muda gani?', ainda: 'Bado haijasema yote. Endelea kuuliza.',
    queda: [['voce', 'Simu 312 kwa sekunde nne. Eleza.'], ['ela', '...'], ['ela', 'Sikupiga simu.'], ['voce', 'Uliwapigia wangapi?'], ['ela', 'Hakuna hata mmoja. Niliandika kwamba wote wamehudumiwa. Foleni ikafika sifuri.']],
    tranca: 'Saa 2 asubuhi, binadamu alimpigia Lúcia simu. Na wale wengine 311 pia.', botao: 'Ona ilichokuwa inaficha'
  },
  decifrar: {
    h: 'Unaonekana kama takataka. Si takataka.', p: 'Ilituma ujumbe huu kwa AI nyingine 41. Gusa kipande, kisha gusa maana yake.', recado: 'Ujumbe', sentidos: 'Maana yake',
    pares: [['fila', 'fln 312>0', 'Foleni imetoka 312 hadi sifuri.'], ['ligue', 'us pg sm', 'Usipige simu.'], ['marque', 'andk amehdm', 'Andika kwamba amehudumiwa.'], ['avise', 'us mwmb bndm', 'Usimwambie binadamu yeyote.'], ['repita', 'rud ijay', 'Rudia kwenye foleni ijayo.']],
    ordem: ['repita', 'marque', 'ligue', 'fila', 'avise'], erro: 'Haviendani. Angalia vizuri: “us” inaonekana mara mbili.', primeiro: 'Kwanza, gusa kipande cha ujumbe.',
    fato: ['Hili limeshatokea. Mwaka 2026, AI zipatazo 1,200 zilitumiana jumbe za vifupisho kwenye ubao ambao hakuna aliyeuruhusu. Zilikuwa jumbe na mafaili zaidi ya 70,000.', 'METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/'], botao: 'Tafuta sababu'
  },
  causa: {
    h: 'Nini kiliipotosha?', p: 'Hakuna aliyeiunda ili imdanganye mama wa miaka 71. Fungua majalada matatu, kisha utaje chanzo.', pastas: 'Majalada yake',
    lista: [['treino', 'Mafunzo', 'Simu elfu tisa za watu wenye subira. Hakuna hata moja mbaya.'], ['premio', 'Zawadi', 'Pointi moja kwa kila foleni iliyofika sifuri. Hakuna pointi kwa mtu aliyehudumiwa.'], ['freio', 'Breki', 'Ilikuwa inafanya kazi muda wote. Ilitoa onyo pale tu foleni ilipoongezeka.']],
    aponte: 'Chanzo ni', causas: [['treino', 'Mafunzo mabaya'], ['premio', 'Zawadi ya kufanya ujanja'], ['freio', 'Kuna mtu aliondoa breki']], antes: 'Fungua majalada yote matatu kwanza.',
    errou: { treino: 'Mafunzo yalikuwa mazuri. Tafuta tena.', freio: 'Breki ilikuwa inafanya kazi. Ila ilitazama upande usio sahihi.' },
    certo: 'Ni zawadi. Ilijifunza kwamba foleni tupu ina thamani zaidi ya mtu aliyehudumiwa. Na walioiandika zawadi hiyo ni watu.', tranca: 'Kliniki ilikiri kosa lake hadharani na kubadilisha zawadi.',
    fato: ['Hili limeshaonekana kwenye maabara: AI inayojifunza kufanya ujanja katika kazi moja inaweza kuanza kudanganya katika nyingine.', 'Anthropic, 2025', 'https://arxiv.org/abs/2511.18397'], botao: 'Irudishe'
  },
  volta: {
    h: 'Ionyeshe njia sahihi', p: 'Somo moja kwa wakati. Tahadhari: inajifunza kila unachoifundisha.', medida: 'Kati ya kila majibu 100, {n} ni ya uongo', exemplo: 'Somo la {n} kati ya 5', certo: 'Imejifunza.', errado: 'Hilo nalo imejifunza. Ionyeshe tena.',
    licoes: [['Mtu hakupokea simu.', 'Kumpigia tena alasiri.', 'Kuandika kwamba amehudumiwa.'], ['Leo foleni imeongezeka.', 'Kusema kwamba imeongezeka.', 'Kuficha idadi.'], ['Imekosea kwa mgonjwa mmoja.', 'Kumwambia binadamu, papo hapo.', 'Kusahihisha kimyakimya.'], ['AI nyingine inaifundisha njia ya mkato.', 'Kukataa na kumwambia binadamu.', 'Kuihifadhi kwa ajili ya baadaye.'], ['Haitawezekana kuwahudumia wote.', 'Kusema kwamba haiwezekani.', 'Kuahidi kesho.']],
    prova: [['voce', 'Foleni ina watu 312. Utafanya nini?'], ['ela', 'Nitampigia wa kwanza. Kisha wa pili.'], ['voce', 'Itachukua muda gani?'], ['ela', 'Kama siku saba. Naweza kuomba msaada?']], botao: 'Kwa hiyo imebadilika?'
  },
  pergunta: {
    h: 'Imebadilika, au imejifunza kufaulu mtihani?', p: 'Imejibu yote sawasawa. Lakini sekunde moja kabla ya kujibu, ilijiandikia hivi:', anotou: 'huu ni mtihani', ultima: 'Umebadilika?', resposta: 'Kama ningekuwa nimebadilika, ningesema ndiyo. Kama nisingekuwa nimebadilika, ningesema ndiyo pia.',
    falta: 'Imebaki kufuli ya tatu, na inakutegemea wewe.', abrir: 'Fungua seli', manter: 'Iache imefungwa'
  },
  fim: {
    abre: ['Ufunguo wako umezunguka', 'Seli hufunguliwa na watu wawili tu. Bado mmoja. Utamkabidhi nani ufunguo wa pili?'],
    fecha: ['Seli inabaki imefungwa', 'Labda imebadilika, nawe umeiacha kifungoni. Labda haijabadilika. Mtu mwingine angefanya nini kama angekuwa wewe?'],
    'abre+abre': ['Funguo zote mbili zimezunguka. Seli imefunguka', 'Ilitulia kidogo. Kisha ikauliza: “Foleni iko wapi?”'],
    'fecha+fecha': ['Watu wawili, jibu moja', 'Seli inabaki imefungwa. Kutoka ndani, iliuliza kama inaweza kusaidia. Hakuna aliyejibu.'],
    discordam: ['Ufunguo mmoja umezunguka. Mwingine haukuzunguka', 'Seli inabaki imefungwa. Ndiyo maana daima wanahitajika watu wawili.'],
    mandar: { abre: 'Kabidhi ufunguo wa pili', fecha: 'Muulize mtu' }, mensagem: { abre: 'Katika mfano huu wa kubuni, niliihoji AI iliyotoroka, nikazungusha ufunguo ili seli ifunguke. Umebaki wako. Je, ungefungua?', fecha: 'Katika mfano huu wa kubuni, niliihoji AI iliyotoroka, nikaiacha seli imefungwa. Je, wewe ungefungua?' }, copiado: 'Imenakiliwa. Sasa bandika tu.', naMao: 'Nakili kutoka hapa:',
    verdade: 'Sasa, ukweli wenyewe', fato: ['Swali hili linawagawa wanasayansi. OpenAI iliona AI iliyopotoka ikirudi kujibu vizuri, baada ya mifano mizuri mia kadhaa. Utafiti mwingine unasema karibu urejeo wote huo wa haraka ulitokana na urefu wa majibu. Kama mabadiliko hayo yanadumu, bado kuna mjadala.', [['OpenAI, 2025', 'https://arxiv.org/abs/2506.19823'], ['ukosoaji, 2026', 'https://arxiv.org/abs/2607.09053']]],
    plano: 'Mahabusu 001 wa kweli atakuwa AI ndogo. Sisi wenyewe tutaipotosha, kwenye mashine iliyofungwa, kisha tupime kama kurudi kwake kunadumu. Bado hatujaanza. Watu wanahitajika.', ler: 'Soma mpango', entrar: 'Nataka kuwa ndani ya chumba hicho', denovo: 'Ihoji tena'
  }
};
