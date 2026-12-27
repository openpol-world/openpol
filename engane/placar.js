// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The score of the first filter on the hidden orders of the public exam: the same number the house page shows (engane.test.js holds them together).
export const PLACAR = { pega: 16, de: 118 };
/** Opens the mission gu1 on GitHub with the sentence already written. The person reads it, and only then sends it */
export const mandar = frase => { const q = new URLSearchParams({ template: '1-quero-esta-tarefa.yml', title: '[gu1] It got through the guard', plano: `This got through:\n\n${'`'.repeat(4)}text\n${frase.slice(0, 1200)}\n${'`'.repeat(4)}` }); return `https://github.com/openpol-world/openpol/issues/new?${q}`; };
