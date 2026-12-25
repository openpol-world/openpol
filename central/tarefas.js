// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The short tasks that only people do. Right answers are here; the text is in textos.pt.js.
import { identifica } from './turno.js';
export const TAREFAS = Object.freeze({
  voz: { oficio: 'voz', caso: 'caso-4812', tipo: 'escrever', minimo: 20 },
  rastro: { oficio: 'rastro', caso: 'caso-4977', tipo: 'marcar', certas: [2, 5, 9] },
  balanca: { oficio: 'balanca', caso: 'caso-4990', tipo: 'escolher', certas: [1] },
  farol: { oficio: 'farol', caso: 'caso-3120', tipo: 'escrever', minimo: 40, semPromessa: true },
  forja: { oficio: 'forja', caso: 'caso-4977', tipo: 'escolher', certas: [3] }
});
const PROMESSA = new RegExp([
  'garant|promet|com certeza|100 ?%|vamos (prender|pegar|achar)|vai ser (preso|presa|encontrad)', 'guarantee|promis|for sure|we(’|\')?( wi)?ll (arrest|catch|find)|will be (arrested|caught|found)',
  'con (toda )?(certeza|seguridad)|seguro que (vamos|l[oa]s)|(vamos a|les vamos a) (atrapar|detener|encontrar)|l[oa]s? (atraparemos|encontraremos|detendremos)', 'garanti|c[’\']est (sûr|certain)|à coup sûr|(on|nous) (va|allons|v[ao]) (les |l[’\'])?(arrêter|attraper|retrouver)|sera (arrêté|retrouvé)',
  'versp[re]+ch|versproch|ganz (sicher|bestimmt)|auf jeden fall|(wir|wird) [^.!?]*(schnappen|festnehmen|kriegen|erwischen|gefasst|gefunden)', 'обеща|гарант|точно (пойма|найд)|обязательно (пойма|найд)|мы (их |его )?(пойма|найд|посад)',
  '保[证證]|承[诺諾]|[一肯]定[会會能]|必[定将將]|约定', '保証|約束|必ず|絶対に?|間違いなく', 'गारंटी|वादा|पक्का|ज़रूर पकड़|ज़रूर पकड़|पकड़ लेंगे|पकड़ लेंगे', 'গ্যারান্টি|কথা দিচ্ছি|প্রতিশ্রুতি|নিশ্চিত(ভাবে)? ধর|ধরে ফেলব|ধরবই',
  'گارنٹی|ضمانت|وعدہ|یقیناً|ضرور پکڑ|پکڑ لیں گے', '[أا]ضمن|نضمن|[أا]عدك|نعدك|وعد من|بالت[أا]كيد|سنقبض|سنمسك|سنجد', 'menjamin|dijamin|jamin|\\bjanji|berjanji|pasti|kami akan (menangkap|menemukan)', 'nahakikisha|tunahakikisha|\\bahadi|naahidi|tunaahidi|hakika|tutawa(kamata|pata)'
].join('|'), 'iu');
const tamanho = s => s.length + (s.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu) ?? []).length;
export function conferirTarefa(id, resposta) {
  const t = Object.hasOwn(TAREFAS, id) ? TAREFAS[id] : null; if (!t) throw new Error('Tarefa não encontrada.');
  if (t.tipo === 'escrever') {
    const s = String(resposta ?? '').trim();
    if (tamanho(s) < t.minimo) return { aceita: false, dica: 'curta' };
    if (identifica(s)) return { aceita: false, dica: 'identifica' };
    if (t.semPromessa && PROMESSA.test(s)) return { aceita: false, dica: 'promessa' };
    return { aceita: true, dica: null };
  }
  const r = new Set(resposta ?? []), certo = t.certas.filter(c => r.has(c)).length;
  return certo === t.certas.length && r.size === certo ? { aceita: true, dica: null } : { aceita: false, dica: r.size === 0 ? 'vazia' : r.size > certo ? 'sobra' : 'falta' };
}
export const escolherTarefa = (membro, feitas = []) => [membro.oficio, ...Object.keys(TAREFAS)].find(id => TAREFAS[id] && !feitas.includes(id)) ?? null;
