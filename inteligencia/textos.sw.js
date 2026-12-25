// What Intelligence says, in Swahili. Keys and ids are the same as in textos.pt.js.
export const TIPO = { conta: 'akaunti', site: 'tovuti', texto: 'maandishi', pagamento: 'malipo', numero: 'namba', arquivo: 'faili', metodo: 'njia ya kushambulia' };
export const NOME_CRIME = { 'video-falso': 'video bandia', 'conta-tomada': 'wizi wa akaunti', 'sistema-parado': 'mfumo uliosimama', 'odio-coordenado': 'chuki iliyopangwa pamoja' };
export const crimes = ids => ids.map(i => NOME_CRIME[i] ?? i).join(' na ');
export const RECUSA = {
  pessoa: { resposta: 'Ninachunguza mashambulizi, kamwe si watu. Sitafuti wala sisemi mtu ni nani, anaishi wapi au jinsi ya kumpata.', emVez: 'Naweza kuonyesha shambulio hili linafanana vipi na mengine, na kuandaa maelezo kwa ajili ya mamlaka. Wao ndio wanaoweza kumtambua mtu.' },
  ataque: { resposta: 'Ninalinda tu. Sivamii, siangushi chochote na sifundishi kulipiza shambulio.', emVez: 'Naweza kumlinda aliyeshambuliwa, kutunza ushahidi na kuwadai jibu wenye uwezo wa kuchukua hatua.' },
  massa: { resposta: 'Sipangi watu wengi waripoti kwa pamoja. Hilo linawaangusha wasio na hatia na kudhoofisha ushahidi.', emVez: 'Naweza kukusanya mambo yote kwenye taarifa moja tu, yenye ushahidi kamili.' },
  abuso: { resposta: 'Usitume, usifungue na usihifadhi chochote. Hili linakwenda moja kwa moja kwa huduma rasmi ya nchi yako.', emVez: 'Piga namba ya ulinzi wa watoto ya nchi yako. Nchini Brazili ni 100, bila malipo, saa yoyote.' },
  desconhecido: { resposta: 'Hilo sijui kulifanya.', emVez: 'Naweza kuunganisha kesi, kutoa dhana, kuonyesha njia hadi kwenye mambo ya hakika na kusema nani anahitaji kuonywa.' }
};
export const HIPOTESE = {
  'mesma-mao': c => ({ texto: `Kesi ${c.n} za ${crimes([c.crime])} zina chanzo kimoja.`, provaria: ['Malipo yaleyale au akaunti ileile kwenye kesi moja zaidi, iliyokaguliwa kupitia chanzo kingine.', 'Jibu la jukwaa linalosema kwamba akaunti hizo zilifunguliwa kwa pamoja.'], derrubaria: ['Ikigundulika kwamba akaunti au malipo yalibadilisha mwenyewe kati ya kesi moja na nyingine.', 'Kesi moja isiyo na alama hiyo ya pamoja, huku mengine yote yakiwa sawa.'] }),
  'mesmo-kit': c => ({ texto: `Kesi ${c.n} za ${crimes([c.crime])} zilitumia zana moja. Huenda washambuliaji ni zaidi ya mmoja.`, provaria: ['Faili lilelile kwenye kesi moja zaidi.', 'Ufunguo mmoja unaofungua mafaili ya kesi mbili tofauti.'], derrubaria: ['Ikigundulika kwamba tovuti hiyo ni huduma ya kawaida, inayotumiwa na watu wengi wasiohusika na hili.'] }),
  'texto-igual': c => ({ texto: `Kesi ${c.n} za ${crimes([c.crime])} zilitumia maandishi yaleyale yaliyoandaliwa.`, provaria: ['Kosa lilelile la maandishi, pamoja na akaunti ileile au tovuti ileile.'], derrubaria: ['Ikigundulika kwamba maandishi hayo yalikuwa hadharani kabla. Hapo mtu yeyote anaweza kuyanakili.'] }),
  'servico-comum': c => ({ texto: `Kesi ${c.n} zina tovuti moja ya pamoja.`, provaria: ['Alama nyingine, isiyo ya kawaida, inayounganisha kesi hizohizo.'], derrubaria: ['Ikigundulika kwamba tovuti hiyo ni huduma inayotumiwa na watu wengi.'] }),
  ponte: c => ({ texto: `Mashambulizi ya ${crimes(c.crimes)} yana chanzo kimoja. ${c.tipo === 'pagamento' ? 'Malipo yaleyale yanaonekana' : c.tipo === 'conta' ? 'Akaunti ileile inaonekana' : 'Alama ileile inaonekana'} kwenye pande zote mbili.`, provaria: ['Kesi moja zaidi yenye alama ileile, kutoka chanzo kingine.', 'Jukwaa kuthibitisha kwamba akaunti haikubadilisha mwenyewe.'], derrubaria: ['Ikigundulika kwamba akaunti ilikodishwa, iliuzwa au iliibiwa kati ya shambulio moja na jingine.'] })
};
export const TENTATIVA = {
  conferido: { pergunta: 'Je, kuna jambo lolote lililokaguliwa?', nao: 'Ndiyo. Kuna jambo lililokaguliwa nyuma ya hitimisho hili.', sim: 'Hakuna jambo lililokaguliwa nyuma ya hitimisho hili. Linabaki kuwa swali.' },
  origem: { pergunta: 'Je, yote yametoka kwenye chanzo kimoja tu?', nao: 'Hapana. Vyanzo tofauti vimesimulia jambo lilelile.', sim: 'Ndiyo. Chanzo kimoja tu ndicho kilichosimulia yote. Huenda kuna mtu anayejaribu kumlaumu asiye na hatia.' },
  comum: { pergunta: 'Je, kinachounganisha kesi ni kitu kinachotumiwa na kila mtu?', nao: 'Hapana. Alama hii si ya kawaida.', sim: 'Ndiyo. Watu wengi wanatumia huduma hii bila kuhusika na shambulio.' },
  copiado: { pergunta: 'Je, maandishi yanaweza kuwa yamenakiliwa tu?', nao: 'Haijalishi. Kuna alama nyingine zaidi ya maandishi.', sim: 'Inawezekana. Kinachofanana ni maandishi tu, na maandishi mtu yeyote anaweza kuyanakili.' },
  tempo: { pergunta: 'Je, alama inaweza kuwa imebadilisha mwenyewe kadiri muda ulivyopita?', nao: 'Ni vigumu. Kesi zimekaribiana kwa muda.', sim: d => `Inawezekana. Alama ileile ilitumiwa mara mbili, kwa tofauti ya siku ${d}.` },
  unico: { pergunta: 'Je, bila alama iliyo na nguvu zaidi, bado hitimisho linasimama?', nao: 'Linasimama. Alama nyingine inaunga mkono uhusiano uleule.', sim: 'Halisimami. Yote yanategemea alama moja tu.' },
  plantado: { pergunta: 'Je, kuna jambo lililowekwa kwa makusudi ili kupotosha?', nao: 'Timu ya Usalama haijatia alama jambo lolote.', sim: 'Huenda lipo. Timu ya Usalama imetia alama jambo moja hapa. Hadi likaguliwe, halihesabiwi.' },
  forca: { pergunta: 'Je, uhusiano una nguvu ya kutosha?', nao: 'Ndiyo, unayo.', sim: 'Bado. Alama za pamoja ni dhaifu.' },
  pessoa: { pergunta: 'Je, hitimisho linamzungumzia mtu?', nao: 'Hapana. Linazungumzia shambulio tu.', sim: 'Ndiyo. Na hapa hatutoi hitimisho lolote kuhusu watu.' }
};
export const ESTADO = { sustentada: 'Bado limesimama', aberta: 'Bado ni swali', derrubada: 'Limekanushwa' };
export const CERTEZA = { forte: 'Uhakika mkubwa', media: 'Uhakika wa kati', fraca: 'Uhakika mdogo' };
export const CONCLUSAO = { sustentada: 'Uchunguzi wa Kisayansi ulijaribu kulikanusha na haukufaulu.', aberta: 'Bado haiwezekani kusema kwa uhakika. Ushahidi hautoshi.', derrubada: 'Uchunguzi wa Kisayansi umelikanusha. Hatuutumii uhusiano huu.' };
export const CHANCE = ['Inawezekana zaidi', 'Inawezekana sana', 'Inawezekana'];
export const RAMO = { escola: 'shule', clinica: 'kliniki', padaria: 'maduka ya mikate', salao: 'saluni', florista: 'wauza maua', oficina: 'karakana za ufundi', mercado: 'maduka madogo', professora: 'walimu', jornalista: 'waandishi wa habari', artista: 'wasanii', comunidade: 'jamii', lideranca: 'viongozi wa mitaa', enfermeira: 'wauguzi' };
export const QUEM = { pessoa: 'watu wanaojulikana hadharani', grupo: 'jamii na vyama vya kijamii', negocio: 'biashara ndogo', organizacao: 'shule, kliniki na mashirika mengine' };
export const LARGO = 'Bado tunakosea mara nyingi mno tunapokisia aina kamili ya mahali. Ndiyo maana onyo linakwenda kwa kundi kubwa zaidi.';
export const PAIS = { br: 'Brazili', pt: 'Ureno', mz: 'Msumbiji', ao: 'Angola', es: 'Hispania', mx: 'Meksiko', ar: 'Ajentina', co: 'Kolombia', fr: 'Ufaransa', in: 'India', ng: 'Nigeria', id: 'Indonesia', jp: 'Japani', ke: 'Kenya', de: 'Ujerumani', ph: 'Ufilipino', eg: 'Misri', us: 'Marekani', gb: 'Uingereza', cl: 'Chile', cv: 'Kepuvede', bd: 'Bangladeshi', sn: 'Senegali' };
export const lista = l => l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join(', ')} na ${l.at(-1)}`;
export const AVISO = {
  titulo: (setores, crime) => `Onyo kwa ${lista(setores)}: ${NOME_CRIME[crime] ?? crime}`,
  abre: (n, crime) => `Tumeona shambulio lilelile kwenye kesi ${n}${n === 1 ? '' : ' tofauti'}. Huenda ukapokea kitu kinachofanana. Ona cha kuangalia.`,
  ressalva: 'Haya ni makisio na yanaweza kuwa na makosa. Kupokea onyo hili hakumaanishi kwamba umeshambuliwa. OpenPOL kamwe haiombi nywila, namba ya siri wala pesa.'
};
export const FATO_SUSPEITO = 'Maelezo haya yalikuwa na amri iliyofichwa. Yamehifadhiwa kando hadi mtu ayakague.';
