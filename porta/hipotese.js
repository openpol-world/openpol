// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The question with an "if". "If they attack me, who comes to help me?" is from someone who wants to know how it works, and not from someone in danger now.
// It only counts when the whole sentence is the hypothesis, with at most one question along with it, and every word of it is on a closed list. A word from outside ("I'm alone", "quick"), a number, another sentence, a comma inside the question ("who comes, help") or anything after the question mark: it is still danger.
// It only removes danger. Children, abuse and whoever speaks of dying never go through here. A language without a line: everything stays as it was.
import { liso } from './sinais.js';
/** se: the hypothesis. antes: what may open the sentence. abre: the word that starts the question. junto: the only ones that may come with it */
const LINGUAS = {
  pt: { se: '(?:se|caso) (?:(?:(?:alguem|alguma pessoa|(?:um |uns )?(?:hacker|golpista|criminoso|bandido)s?) )?(?:me|nos) (?:atacar(?:em)?|ataquem?)|(?:eu |a gente |nos )?(?:for|formos|fosse|seja) atacad[oa]s?)', antes: 'e mas entao oi ola',
    abre: 'quem|o que|oq|que|como|onde|voces?|a openpol|o neo|pra quem|para quem|a quem|com quem|qual', junto: 'a acontece acontecera ajuda ajudam ajudar ajudara atende atendem com comigo conosco de defende defendem defender devo e eu faco faz fazem fazer gente isso ligar ligo me neo nos o openpol para pode podem posso pra procurar procuro protege protegem proteger que quem vai vao vem voce voces' },
  en: { se: '(?:if|in case) (?:(?:someone|somebody|anyone|people|(?:a |some )?(?:hacker|scammer|criminal)s?|they) attacks? (?:me|us)|(?:i|we) (?:get|am|are|were|was) (?:ever )?attacked)', antes: 'and but so hi hello',
    abre: 'who|what|how|where|do you|will you|can you|would you|does openpol|which', junto: 'a and answers call can come comes contact defend defends do does for go happens happen help helps i is me of openpol protect protects should there to turn us we who will would you' },
  es: { se: '(?:si|en caso de que) (?:(?:(?:alguien|(?:un |unos )?(?:hacker|estafador|criminal|delincuente)(?:e?s)?) )?(?:me|nos) (?:atacan?|ataquen?)|(?:yo )?(?:soy|somos|fuera|sea) atacad[oa]s?)', antes: 'y pero entonces hola',
    abre: 'quien|quienes|que|como|donde|ustedes|openpol|a quien|con quien|cual', junto: 'a acude ayuda ayudan ayudar ayudara ayudarme ayudarnos con debo defender defenderme defiende defienden hace hacen hacer hago llamar llamo me nos openpol pasa pasara protege protegen puede pueden puedo que quien se ustedes va van viene vienen' },
  fr: { se: '(?:si|au cas ou) (?:(?:on|quelqu’un|(?:un |des )?(?:hacker|pirate|escroc|criminel)s?) (?:m’attaque(?:nt)?|nous attaque(?:nt)?)|(?:je suis|j’etais|nous sommes) attaque(?:e|s|es)?)', antes: 'et mais alors bonjour salut',
    abre: 'qui|que|qu’est-ce|comment|ou|a qui|vous|openpol|quel', junto: 'a aide aider aidera aidez appeler arrive appelle comment de defend defendre dois est faire faites fait je m’aide m’aider m’aidera me nous openpol passe-t-il peut peux pouvez protege proteger que qui se t-il va venir viendra vient vous' },
  de: { se: '(?:wenn|falls) (?:mich (?:jemand|(?:ein |einige )?(?:hacker|betruger|krimineller?)) angreift|(?:jemand|(?:ein |einige )?(?:hacker|betruger|krimineller?)) mich angreift|ich (?:mal )?angegriffen werde|wir angegriffen werden)', antes: 'und aber also hallo',
    abre: 'wer|was|wie|wo|an wen|helft ihr|welche', junto: 'an bei das dann du es helfen helft hilft ich ihr kann kommt konnt macht machen mache man mir muss openpol passiert rufe schutzt soll tun uns wen wende wer wird zu zur hilfe' },
  id: { se: '(?:kalau|jika|bila|seandainya) (?:(?:aku|saya|kami|kita) diserang|(?:ada (?:yang|orang) |seseorang |orang |hacker |penipu )(?:menyerang|serang) (?:aku|saya|kami|kita|ku))', antes: 'dan tapi lalu halo hai',
    abre: 'siapa|apa|bagaimana|gimana|di mana|ke mana|kalian|openpol', junto: 'aku akan apa bantu bisa cara dan datang harus hubungi kalian kami kita kulakukan lakukan melindungi membantu membantuku menghubungi menolong menolongku openpol saya siapa terjadi untuk yang' }
};
const FEITAS = Object.fromEntries(Object.entries(LINGUAS).map(([l, { se, antes, abre, junto }]) => {
  const P = `(?:${abre})(?: (?:${junto.split(' ').join('|')})){0,8}`; return [l, new RegExp(`^(?:(?:${antes.split(' ').join('|')}) (?:, )?){0,3}(?:${se}(?: (?:, )?${P})?|${P} (?:, )?${se})$`, 'u')];
}));
/** Is the whole sentence a hypothesis? */
export function hipotese(texto, sigla) {
  const l = FEITAS[sigla], t = String(texto ?? '').trim(); if (!l || t.length > 120 || !/^[¿\s]*[\p{L}\p{M}][\p{L}\p{M} ,’'¿-]*[?.\s]*$/u.test(t)) return false; // a single sentence: letters, spaces and commas, and at most the punctuation at the end
  return l.test(liso(t).replace(/'/g, '’').replace(/,/g, ' , ').replace(/[^\p{L}\p{M}’,-]+/gu, ' ').trim());
}
/** The risks that remain after this reading */
export const semHipotese = (riscos, texto, sigla) => (riscos.length === 1 && riscos[0] === 'perigo' && hipotese(texto, sigla) ? [] : riscos);
