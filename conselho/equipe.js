// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What belongs to a team, the team settles without a general vote; another person in it must check before it goes in.
export const papelDeConferir = (trabalho, como) => ['confere', trabalho, como];
export async function entrarNaCasa({ trabalho, fez, papel, equipe, registro }) {
  const p = await registro.conferir(papel), [onde, qual, como] = papel.assunto ?? [];
  if (onde !== 'confere' || qual !== trabalho) throw new Error('Este papel é de outro assunto.');
  if (p.id === fez) throw new Error('Quem fez não confere o próprio trabalho.');
  if (!equipe.includes(p.id)) throw new Error('Quem confere é da mesma equipe.');
  if (String(como ?? '').trim().length < 10) throw new Error('Diga como você conferiu.');
  return { trabalho, fez, conferiu: p.id, como: como.trim() };
}
