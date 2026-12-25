// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Videos made by the community. Each one comes in through a change request that two people read: README.md has the list of what to check.
export const COMUNIDADE = [];
export const LICENCAS = ['CC BY 4.0', 'CC BY-SA 4.0', 'CC0 1.0'];
export function erros(v, siglas) {
  const r = [], diz = (certo, o) => certo || r.push(o); let u; try { u = new URL(v.endereco); } catch { }
  diz(v.titulo?.trim() && v.titulo.length <= 80, 'título de até 80 letras'); diz(u?.protocol === 'https:' && !u.username && !u.port, 'endereço que começa com https'); diz(siglas.includes(v.lingua), 'língua da casa');
  diz(v.autoria === null || (v.autoria?.trim() && v.autoria.length <= 40 && !/@\S+\.\S/.test(v.autoria)), 'nome escolhido, sem e-mail, ou null'); diz(LICENCAS.includes(v.licenca), 'licença livre'); diz(/^\d{4}-\d\d-\d\d$/.test(v.quando ?? ''), 'dia');
  diz(new Set((v.conferido ?? []).map(x => x.trim().toLowerCase()).filter(Boolean)).size >= 2, 'duas pessoas diferentes que conferiram'); diz(!(v.conferido ?? []).some(x => v.autoria && x.trim().toLowerCase() === v.autoria.trim().toLowerCase()), 'quem fez não confere o próprio'); diz(Number.isInteger(v.pedido) && v.pedido > 0, 'número da conversa');
  return r;
}
