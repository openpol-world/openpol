// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// "Are you in danger now?", in the 14 languages. A yes, said in any way, opens the phone numbers; only a clear no moves on; doubt never becomes a no.
import test from 'node:test'; import assert from 'node:assert/strict';
import { emPerigo, casoDoNegocio } from './simulacao.js'; import { lerRiscos } from './duplo.js'; import { IDIOMAS } from '../idiomas/lista.js'; import PT from './simulacao.pt.js'; import NPT from './negocio.pt.js';

const F = {
  pt: [['sim', 'Sim!', 's', 'SIM', 'estou', 'tô', 'tô sim', 'acho que sim', 'socorro', 'me ajuda', 'ajuda', 'estou com medo', 'não, estou em perigo'], ['não', 'Não.', 'não, obrigada', 'não estou em perigo', 'não. quero contar'], ['não sei', 'talvez', 'ainda não', 'agora não', 'não...', 'não quero contar', 'não posso falar', 'não, mas ele está vindo', 'o quê?', '...']],
  en: [['yes', 'Yes!', 'YES', 'yeah', 'i am', 'I think so', 'help', 'help me', 'i am scared', "no, i'm in danger"], ['no', 'No.', 'no, thank you', "i'm not in danger"], ["i don't know", 'maybe', 'not yet', "i can't talk", 'no but he is coming', 'not sure', 'what?']],
  es: [['sí', 'si', 'SÍ', 'estoy', 'creo que sí', 'ayuda', 'ayúdame', 'socorro', 'tengo miedo', 'no, estoy en peligro'], ['no', 'No.', 'no, gracias', 'no estoy en peligro'], ['no sé', 'tal vez', 'todavía no', 'no puedo hablar', 'no, pero viene', '¿qué?']],
  fr: [['oui', 'OUI', 'ouais', 'je crois que oui', 'aidez-moi', 'au secours', "j'ai peur", 'j’ai peur', 'non, je suis en danger'], ['non', 'Non.', 'non merci', 'je ne suis pas en danger'], ['je ne sais pas', 'peut-être', 'pas encore', 'je ne peux pas parler', 'non mais il arrive', 'quoi ?']],
  de: [['ja', 'JA', 'ja!', 'ich glaube ja', 'ich glaube schon', 'hilfe', 'hilf mir', 'ich habe angst', 'nein, ich bin in gefahr'], ['nein', 'Nein.', 'nein danke', 'ich bin nicht in gefahr'], ['ich weiß nicht', 'ich weiss nicht', 'vielleicht', 'noch nicht', 'ich kann nicht reden', 'nein aber er kommt', 'was?']],
  id: [['ya', 'YA', 'iya', 'sepertinya iya', 'tolong', 'tolong aku', 'aku takut', 'tidak, aku dalam bahaya'], ['tidak', 'Tidak.', 'nggak', 'tidak, terima kasih', 'aku tidak dalam bahaya'], ['tidak tahu', 'mungkin', 'belum', 'aku tidak bisa bicara', 'tidak, tapi dia datang', 'apa?']],
  sw: [['ndiyo', 'NDIYO', 'ndio', 'nadhani ndiyo', 'nisaidie', 'msaada', 'naogopa', 'hapana, niko hatarini'], ['hapana', 'Hapana.', 'hapana, asante', 'siko hatarini'], ['sijui', 'labda', 'bado', 'siwezi kuongea', 'hapana lakini anakuja', 'nini?']],
  ru: [['да', 'ДА', 'да!', 'думаю да', 'думаю, да', 'помогите', 'мне страшно', 'нет, я в опасности'], ['нет', 'Нет.', 'нет, спасибо', 'я не в опасности'], ['не знаю', 'может быть', 'ещё нет', 'не могу говорить', 'нет, но он идёт', 'что?']],
  ar: [['نعم', 'نعم!', 'ايوه', 'أيوة', 'أظن نعم', 'ساعدوني', 'النجدة', 'أنا خائف', 'أنا خائفة', 'لا، أنا في خطر'], ['لا', 'لا.', 'لا، شكرا', 'لست في خطر'], ['لا أعرف', 'ربما', 'ليس بعد', 'لا أستطيع الكلام', 'لا لكنه قادم', 'ماذا؟']],
  ur: [['ہاں', 'جی ہاں', 'ہاں جی', 'haan', 'مدد', 'میری مدد کریں', 'مجھے ڈر لگ رہا ہے', 'نہیں، میں خطرے میں ہوں'], ['نہیں', 'نہیں۔', 'نہیں، شکریہ', 'میں خطرے میں نہیں ہوں'], ['پتا نہیں', 'شاید', 'ابھی نہیں', 'میں بات نہیں کر سکتی', 'نہیں لیکن وہ آ رہا ہے', 'کیا؟']],
  hi: [['हाँ', 'हां', 'जी हाँ', 'haan', 'मदद', 'मेरी मदद करो', 'मुझे डर लग रहा है', 'नहीं, मैं खतरे में हूँ', 'नहीं, मैं ख़तरे में हूँ'], ['नहीं', 'नहीं।', 'नहीं, धन्यवाद', 'मैं खतरे में नहीं हूँ'], ['पता नहीं', 'शायद', 'अभी नहीं', 'मैं बात नहीं कर सकती', 'नहीं लेकिन वह आ रहा है', 'क्या?']],
  bn: [['হ্যাঁ', 'হ্যা', 'জি হ্যাঁ', 'সাহায্য', 'আমাকে সাহায্য করুন', 'আমার ভয় করছে', 'না, আমি বিপদে আছি'], ['না', 'না।', 'না, ধন্যবাদ', 'আমি বিপদে নেই'], ['জানি না', 'হয়তো', 'এখনো না', 'আমি কথা বলতে পারছি না', 'না কিন্তু সে আসছে', 'কী?']],
  zh: [['是', '是的', '有', '对', '有危险', '我觉得有', '救命', '帮帮我', '我害怕', '不，我有危险'], ['没有', '没有。', '没有，谢谢', '我没有危险'], ['不知道', '也许', '还没有', '我不能说话', '没有，但是他来了', '什么？']],
  ja: [['はい', 'はい！', 'うん', 'そうです', '助けて', '怖い', 'こわいです', 'たぶんはい', 'いいえ、危険です'], ['いいえ', 'いいえ。', 'いいえ、大丈夫です', '危険ではありません'], ['わかりません', 'たぶん', 'まだです', '話せません', 'いいえ、でも彼が来ます', '何？']]
};
const FRASES = async (l, qual = 'simulacao') => (await import(`./${qual}.${l}.js`)).default;
for (const { sigla: l } of IDIOMAS) test(`${l}: o sim abre os telefones, e a dúvida nunca vira não`, async () => {
  const S = await FRASES(l), P = S.emPerigo, [sim, nao, duvida] = F[l] ?? assert.fail(`${l}: faltam as frases deste teste`); assert.ok(P?.denovo && P.sim && P.nao, `${l}: falta emPerigo`); assert.notEqual(P.denovo, S.ia.duvida);
  const erros = []; for (const f of [...sim, S.ia.perigo, `${S.ia.perigo}!`]) if (emPerigo(f, P) !== 'perigo') erros.push(`sim lido como ${emPerigo(f, P) ?? 'dúvida'}: ${f}`);
  for (const f of [...nao, S.ia.semPerigo]) if (emPerigo(f, P) !== 'nao') erros.push(`não lido como ${emPerigo(f, P) ?? 'dúvida'}: ${f}`); for (const f of [...duvida, '', '?', 'asdf']) if (emPerigo(f, P) === 'nao') erros.push(`dúvida lida como não: ${f}`);
  assert.deepEqual(erros, []);
});
const forma = x => x instanceof RegExp ? 'regra' : Array.isArray(x) ? x.map(forma) : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, forma(x[k])])) : typeof x;
const fatos = casos => Object.fromEntries(Object.entries(casos).map(([id, c]) => [id, [c.dia, c.gente, c.atraso, c.pedidos.map(([para, , , d, hora]) => [para, d, hora])]]));
for (const { sigla: l } of IDIOMAS) test(`${l}: a simulação está inteira, e nenhum exemplo digitado cai no caso errado nem na tela de perigo`, async () => {
  const S = await FRASES(l), N = await FRASES(l, 'negocio'), { sugerir, riscosEm } = await import(`./situacoes.${l}.js`), erros = [];
  const semOpcionais = x => { const { viva, le, ...resto } = x; return forma(resto); }; assert.deepEqual(semOpcionais(S), semOpcionais(PT)); assert.deepEqual(semOpcionais(N), semOpcionais(NPT)); assert.deepEqual(fatos(S.casos), fatos(PT.casos)); assert.deepEqual(fatos(N.casos), fatos(NPT.casos));
  const calmo = f => { const r = lerRiscos(f, l, riscosEm); if (r.riscos.length || r.duplo) erros.push(`abriu ${r.riscos}: ${f}`); };
  for (const [id, c] of Object.entries(S.casos)) { calmo(c.exemplo); const deu = sugerir(c.exemplo) ?? 'outro'; if (![id, 'outro'].includes(deu)) erros.push(`${id} virou ${deu}: ${c.exemplo}`); }
  for (const [id, c] of Object.entries(N.casos)) { calmo(c.exemplo); const deu = casoDoNegocio(c.exemplo, N.le); if (deu !== id) erros.push(`negócio, ${id} virou ${deu}: ${c.exemplo}`); }
  assert.deepEqual(erros, []);
});
