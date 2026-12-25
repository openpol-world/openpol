// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What the AI can put on screen, all from reviewed project lists: no number, link or step is created here.
import { SITUACOES, RISCOS } from '../porta/situacoes.pt.js';
import { PAPEIS } from '../modulos/papeis.js';
import { PAISES, MUNDO, chegar } from '../modulos/indice.js';
import { IDIOMAS } from '../idiomas/lista.js';

// Each danger always carries the Station's contacts for that risk, even if the AI forgets them
const RISCO = { nenhum: null, vida: 'perigo', violencia: 'perigo', crise: 'crise', crianca: 'crianca', abuso: 'abuso' };
// When life is in danger, police and ambulance come first, as in the Station
const perigos = Object.fromEntries(Object.entries(RISCO).map(([p, id]) => [p, [...new Set([...(id === 'perigo' ? ['policia', 'ambulancia'] : []), ...(RISCOS.find(r => r.id === id)?.contatos ?? [])])]]));
const passos = Object.fromEntries(SITUACOES.map(s => [s.id, s.primeirosPassos.length])), contatos = Object.keys(PAPEIS);

export const DADOS = {
  linguas: Object.fromEntries(IDIOMAS.map(l => [l.sigla, l.nome])), perigos, passos, contatos,
  alcance: Object.fromEntries([...PAISES, MUNDO].map(p => [p.id, contatos.filter(c => chegar(p.id, c))])),
  ferramenta: {
    name: 'mostrar', strict: true,
    description: 'Põe na tela da pessoa uma orientação e contatos que a OpenPOL já escreveu e conferiu. É o único jeito de dar telefone, link ou passo a passo. Chame quando entender o que houve, e na mesma hora se houver perigo. Não envia nada a ninguém.',
    input_schema: {
      type: 'object', additionalProperties: false, required: ['perigo', 'quem', 'situacao', 'passo', 'contato'],
      properties: {
        perigo: { type: 'string', enum: Object.keys(RISCO), description: 'O perigo que existe agora. Na dúvida entre um perigo e nenhum, escolha o perigo.' },
        quem: { type: 'string', enum: ['propria', 'outra', 'nenhuma'], description: 'De quem é o problema: propria, de quem escreve; outra, de alguém por quem ela pede ajuda; nenhuma, não dá para saber. Em crianca: outra só quando quem escreve é adulto; se quem escreve pode ter menos de 18 anos, propria, e a conversa acaba.' },
        situacao: { type: 'string', enum: ['nenhuma', ...Object.keys(passos)], description: 'O que aconteceu.' },
        passo: { type: 'integer', enum: [-1, ...Array(Math.max(...Object.values(passos))).keys()], description: 'O passo desta situação que importa agora, pelo número da lista. -1 mostra todos.' },
        contato: { type: 'array', items: { type: 'string', enum: contatos }, description: 'Até três contatos, o mais importante primeiro. Lista vazia se nenhum serve.' }
      }
    }
  }
};
