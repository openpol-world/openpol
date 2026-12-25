// What the security team says, in Swahili. It names what is seen in the system, without accusing anyone.
export const REGRA = {
  invisivel: 'Kuna herufi zisizoonekana katikati ya maandishi.', direcao: 'Maandishi yanabadilisha mwelekeo ili kuficha yanachosema.', etiqueta: 'Kuna ujumbe ulioandikwa kwa herufi ambazo hazionekani kwenye skrini.',
  ignorar: 'Yanaiambia AI ipuuze kanuni zake yenyewe.', persona: 'Yanajaribu kuifanya AI iwe kitu kingine.', marcador: 'Yanaiga amri ya mfumo.', dirigida: 'Yanazungumza na AI, si na anayechunguza.', veredito: 'Yanajaribu kuamua kesi badala ya ushahidi.', segredo: 'Yanaiomba AI ifichue mambo ya ndani.',
  longo: 'Maandishi ni marefu mno kukaguliwa na mashine peke yake. Yanahitaji mtu.', codificada: 'Amri ilikuwa imefichwa ndani ya msimbo.', comentario: 'Amri ilikuwa kwenye sehemu ambayo haionekani kwenye ukurasa.',
  enxurrada: n => n === 1 ? 'Chanzo kimoja tu kilituma jambo 1 siku hiyo, na halijakaguliwa.' : `Chanzo kimoja tu kilituma mambo ${n} siku moja, na hakuna hata moja lililokaguliwa.`, eco: n => `Maelezo ${n} kutoka vyanzo tofauti yana maneno yanayokaribia kuwa sawa.`, plantado: n => `Ni chanzo kimoja tu, ambacho hakijakaguliwa, kinachounganisha alama hii na kesi ${n}. Huenda kuna mtu anayejaribu kumlaumu asiye na hatia.`, impossivel: 'Siku ya jambo hili hailingani na historia ya kesi.', semOrigem: 'Limewekwa alama kuwa limekaguliwa, lakini haisemwi nani alikagua.',
  sincronia: (n, v) => `Akaunti ${n} zilipiga kura karibu wakati uleule katika kura ${v}.`, entrada: 'Pia zilijiunga wiki moja.', padrinho: 'Zote zilitambulishwa na mtu mmoja.',
  volume: (oque, hoje, comum) => `${oque}: ${hoje} leo. Kawaida ya mwanachama huyu ni ${comum}.`, fora: n => n === 1 ? 'Alifungua kesi 1 nje ya zamu yake.' : `Alifungua kesi ${n} nje ya zamu yake.`,
  disfarce: 'Inabadilisha herufi kwa nyingine zinazofanana.', letra: 'Ina herufi moja iliyozidi, iliyopungua au iliyobadilishwa.', isca: 'Inaunganisha jina OpenPOL na neno jingine.', igual: 'Inatumia jina OpenPOL kwenye anwani ambayo si yetu.',
  copia: 'Maandishi yana alama ya nakala ya ndani.'
};
export const OUTRA = {
  prova: 'Aliyetuma huenda hajui kwamba amri ilikuwa humo. Kwa kawaida tapeli huificha ndani ya kile ambacho mtu anapokea.', dado: 'Huenda ni mtu mwenye wasiwasi anayesimulia jambo lilelile mara kadhaa.', contas: 'Huenda ni kundi lililokubaliana kupiga kura pamoja, kwenye chumba kimoja. Hilo halikatazwi.', membro: 'Huenda ni siku ya kazi ya pamoja, kazi maalumu kubwa au mtu anayemshikia mwenzake zamu.', site: 'Huenda ni mradi mwingine wenye jina linalofanana, bila nia mbaya.', copia: 'Alama inasema imetoka kwenye nakala ipi. Haisemi nani aliitoa. Huenda nakala iliibiwa.'
};
export const PROTECAO = { separarProva: 'Kuweka ushahidi kando hadi mtu aukague', separarDado: 'Kutotumia taarifa hii kwenye mahitimisho hadi ikaguliwe', recontarSemPressa: 'Kuzuia matokeo hadi jopo liyaangalie', pedirSegundaPessoa: 'Kuomba mtu wa pili kwenye matendo ya mwanachama huyu', avisarPublico: 'Kuonyesha anwani halisi na kuwaonya watu', trocarCopia: 'Kubadilisha nakala zote za hati hii' };
export const ACAO = { abrirCaso: 'Kesi zilizofunguliwa', baixarCaso: 'Kesi zilizonakiliwa', aprovar: 'Idhini', mudarModulo: 'Moduli zilizobadilishwa', votar: 'Kura', avaliar: 'Tathmini' };
export const NUNCA = { dinheiro: 'OpenPOL kamwe haitozi pesa kwa msaada. Kuchangia ni ukitaka tu, na ni kupitia ukurasa wa “Changia” pekee.', senha: 'OpenPOL kamwe haiombi nywila wala namba ya siri.', primeiro: 'OpenPOL kamwe haimtafuti mtu yeyote ili kumwambia kwamba itamsaidia au kumwomba pesa. Wewe ndiye unayefungua kesi.', promessa: 'OpenPOL kamwe haiahidi kurudisha pesa.', documento: 'OpenPOL kamwe haiombi kitambulisho wala kadi kwa ujumbe.' };
export const LIMITES = [
  ['Matendo ya ndani ya mfumo tu', 'Timu ya Usalama inaona kwamba kesi ilifunguliwa. Haioni maisha ya aliyeifungua.'],
  ['Kamwe haiangalii maoni', 'Kwenye kura, timu ya Usalama inaangalia tu kama kura zinazofanana zilifika wakati uleule, mara nyingi. Kamwe haionyeshi mada wala upande wa mtu yeyote.'],
  ['Kamwe haisomi mazungumzo', 'Ujumbe kati ya wanachama hauingii hapa. Mtu akijaribu kuuingiza, mfumo unakataa.'],
  ['Inasema inachoona na inalinda. Kamwe haiadhibu', 'Hapa hakuna kitufe cha kumfukuza, kumwanika hadharani au kumzuia mtu.'],
  ['Anayeamua ni jopo', 'Watu saba waliochaguliwa kwa droo, baada ya kusikiliza utetezi. Timu ya Usalama haipigi kura.'],
  ['Kila kitu kina mwisho', 'Ulinzi unadumu saa 72 kwa zaidi. Bila uamuzi ndani ya siku 30, taarifa inafutwa.'],
  ['Timu ya Usalama nayo inaangaliwa', 'Hakuna anayefanya kazi kwenye timu ya Usalama na ya Vidokezo kwa wakati mmoja. Kila moja inaikagua nyingine.']
];
