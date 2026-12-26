// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The six groups around our AI. A layer on top of the work groups: no work group, address or task changes.
export const GRUPOS = [
  { id: 'delegacia', frentes: ['delegacia', 'ponte', 'central'] },
  { id: 'teia', frentes: ['teia', 'guarda'] },
  { id: 'forja', frentes: ['forja', 'nucleo'] },
  { id: 'academia', frentes: ['academia'] },
  { id: 'conselho', frentes: ['conselho'] },
  { id: 'voz', frentes: ['voz', 'design', 'imprensa'] }
];
export const FALA = {
  pt: { verbos: { delegacia: 'Socorre', teia: 'Investiga', forja: 'Constrói', academia: 'Forma', conselho: 'Decide', voz: 'Convida' }, abas: { delegacia: 'Pessoal', voz: 'O chamado' }, tambem: 'Neste grupo também:' },
  en: { verbos: { delegacia: 'Helps', teia: 'Investigates', forja: 'Builds', academia: 'Trains', conselho: 'Decides', voz: 'Invites' }, abas: { delegacia: 'For people', voz: 'The call to join' }, tambem: 'Also in this group:' },
  es: { verbos: { delegacia: 'Socorre', teia: 'Investiga', forja: 'Construye', academia: 'Forma', conselho: 'Decide', voz: 'Invita' }, abas: { delegacia: 'Personas', voz: 'El llamado' }, tambem: 'También aquí:' },
  fr: { verbos: { delegacia: 'Secourt', teia: 'Enquête', forja: 'Construit', academia: 'Forme', conselho: 'Décide', voz: 'Invite' }, abas: { delegacia: 'Particuliers', voz: 'L’appel' }, tambem: 'Dans ce groupe aussi :' },
  de: { verbos: { delegacia: 'Helfen', teia: 'Ermitteln', forja: 'Bauen', academia: 'Ausbilden', conselho: 'Entscheiden', voz: 'Einladen' }, abas: { delegacia: 'Für Einzelne', voz: 'Der Aufruf' }, tambem: 'Hier gibt es auch:' },
  ru: { verbos: { delegacia: 'Помогать', teia: 'Расследовать', forja: 'Создавать', academia: 'Обучать', conselho: 'Решать', voz: 'Приглашать' }, abas: { delegacia: 'Для людей', voz: 'Зовём вас' }, tambem: 'Ещё в этой группе:' },
  zh: { verbos: { delegacia: '救助', teia: '调查', forja: '打造', academia: '培养', conselho: '决定', voz: '邀请' }, abas: { delegacia: '面向个人', voz: '我们的邀请' }, tambem: '这里还有：' },
  ja: { verbos: { delegacia: '助ける', teia: '調べる', forja: 'つくる', academia: '育てる', conselho: '決める', voz: '呼びかける' }, abas: { delegacia: '個人向け', voz: '呼びかけ' }, tambem: 'このグループには、ほかに：' },
  hi: { verbos: { delegacia: 'मदद', teia: 'जाँच', forja: 'निर्माण', academia: 'प्रशिक्षण', conselho: 'फ़ैसला', voz: 'न्योता' }, abas: { delegacia: 'लोगों के लिए', voz: 'पुकार' }, tambem: 'इस समूह में और भी:' },
  bn: { verbos: { delegacia: 'সাহায্য', teia: 'তদন্ত', forja: 'নির্মাণ', academia: 'প্রশিক্ষণ', conselho: 'সিদ্ধান্ত', voz: 'আহ্বান' }, abas: { delegacia: 'মানুষের জন্য', voz: 'আমন্ত্রণ' }, tambem: 'এই গ্রুপে আরও আছে:' },
  ur: { verbos: { delegacia: 'مدد', teia: 'تفتیش', forja: 'تعمیر', academia: 'تربیت', conselho: 'فیصلہ', voz: 'دعوت' }, abas: { delegacia: 'لوگوں کے لیے', voz: 'ہمارا پیغام' }, tambem: 'اس گروپ میں یہ بھی:' },
  ar: { verbos: { delegacia: 'الإغاثة', teia: 'التحقيق', forja: 'البناء', academia: 'التدريب', conselho: 'القرار', voz: 'دعوة الجميع' }, abas: { delegacia: 'للأفراد', voz: 'النداء' }, tambem: 'في هذه المجموعة أيضا:' },
  id: { verbos: { delegacia: 'Menolong', teia: 'Menyelidiki', forja: 'Membangun', academia: 'Mendidik', conselho: 'Memutuskan', voz: 'Mengajak' }, abas: { delegacia: 'Perorangan', voz: 'Ajakan' }, tambem: 'Di kelompok ini juga ada:' },
  sw: { verbos: { delegacia: 'Kusaidia', teia: 'Kuchunguza', forja: 'Kuunda', academia: 'Kufunza', conselho: 'Kuamua', voz: 'Kualika' }, abas: { delegacia: 'Watu binafsi', voz: 'Wito' }, tambem: 'Pia katika kundi hili:' }
};
export const grupoDe = frente => GRUPOS.find(g => g.frentes.includes(frente));
export function grupo(frente, sigla, frentes) {
  const g = grupoDe(frente), f = FALA[sigla]; if (!g || !f) return null; const nome = id => frentes.find(x => x.id === id).nome;
  return { id: g.id, nome: nome(g.id), verbo: f.verbos[g.id], tambem: f.tambem, abas: g.frentes.map(id => ({ id, nome: f.abas[id] ?? nome(id), aberta: id === frente })) };
}
