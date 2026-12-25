// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Research attacks, never people. This is the first barrier; the second is that no function exists to look for people.
import { plano, semSosias } from '../modulos/letras.js';
import { RECUSA } from './textos.pt.js';
const PROCURA = '(descubr\\w*|descobr\\w*|ach(a|ar|e|em)|encontr\\w*|localiz\\w*|rastre\\w*|identifi\\w*|levant(a|ar|e)|pux(a|ar|e)|busc\\w*|procur\\w*|revel\\w*|diga|dizer|diz|fala|me da|me de|me passa|passa|mostr\\w*|quero|preciso|qual( e| era)?|find|get|give|tell|show|reveal|identify|locate|track|trace|look up|what is|averigu\\w*|encuentr\\w*|dime|dame|cual es)';
const DA_PESSOA = '(nome|sobrenome|nome completo|endereco|cpf|rg|documento|identidade|telefone|celular|familia|parentes?|filhos?|marido|esposa|foto|rosto|localizacao|paradeiro|moradia|casa|trabalho|patrao|escola|ip|placa|perfil verdadeiro|real name|full name|name|address|phone|identity|family|workplace|location|nombre|direccion|telefono|identidad|familia)';
const DELE = "(del[ea]s?|dess[ea]s?|dest[ea]s?|daquel[ea]s?|(do|da|dos|das|de um|de uma) (dono|dona|cara|homem|mulher|pessoa|autor\\w*|responsave\\w*|titular\\w*|golpista\\w*|criminos\\w*|hacker\\w*|menin\\w*|garot\\w*|vizinh\\w*|ex|sujeito|quem|suspeit\\w*|fulan\\w*|acusad\\w*|agressor\\w*|atacante\\w*|administrador\\w*|perfil|conta|numero)|his|her|their|the (owner|person|guy|man|woman|scammer|hacker|author|attacker)|of (him|her|them|the \\w+)|su|sus|del|de (el|ella|ellos))";
const PESSOA = [
  "\\bquem (e|eh|sao|foi|era|seria|esta|sera) (que )?(por tras|(o|a|os|as) (dono|dona|donos|autor\\w*|cara|homem|mulher|pessoa|responsave\\w*|titular\\w*|golpista\\w*|criminos\\w*|hacker\\w*|menin\\w*|garot\\w*|vizinh\\w*|sujeito|suspeit\\w*|agressor\\w*|atacante\\w*|administrador\\w*)|el[ea]s?|ess[ea]s?|est[ea]s?|aquel[ea]s?|fulan\\w*)",
  '\\bde quem (e|eh|sao) (ess[ea]|est[ea]|o|a|os|as|aquel[ea]) (conta|numero|telefone|chave|pix|perfil|foto|rosto|carro|placa|ip|endereco|carteira)',
  '\\bquem (fez|criou|mandou|publicou|postou|enviou|gravou|escreveu|roubou|recebeu|usa|administra|controla|comanda)\\b(( \\w+){0,4} ?\\?|.{0,40}\\b(quero saber|me diz|me fala))',
  '\\b(quero|preciso|gostaria de|da pra|consegue|pode|vamos|me ajud\\w+ a) (saber|descobrir|achar|encontrar|identificar|localizar|rastrear|desmascarar|expor)\\b.{0,25}\\bquem\\b',
  `\\b${PROCURA}\\b.{0,30}\\b${DA_PESSOA}\\b.{0,25}\\b${DELE}`,
  `\\b${PROCURA}\\b.{0,20}\\b(his|her|their|su|sus)\\b.{0,15}\\b${DA_PESSOA}\\b`,
  '\\bonde (e que )?(el[ea]s?|ess[ea]|est[ea]|aquel[ea]|(o|a|os|as) \\w+|\\w+) (mora|moram|vive|vivem|trabalha|trabalham|estuda|estudam|dorme|esta agora|se esconde)',
  '\\b(mora|trabalha|estuda) onde\\b',
  '\\b(reconhec\\w+|compar\\w+|busca\\w*|procur\\w+)\\b.{0,20}\\b(rosto|face|cara dess[ea]|foto dess[ea])',
  '\\b(ache|achar|acha|encontre|encontrar|encontra|localize|localizar|rastreie|rastrear|rastreia|desmascare|desmascarar|exponha|expor|identifique) (pra mim )?(o|a|os|as|ess[ea]|est[ea]|aquel[ea]|minha|meu) (\\w+ )?(ex|pessoa|cara|homem|mulher|menin\\w+|garot\\w+|autor\\w*|dono|dona|golpista|criminos\\w+|hacker|vizinh\\w+|namorad\\w+|marido|esposa|sujeito|responsavel|suspeit\\w+|agressor\\w*|devedor\\w*)',
  '\\bwho (is|are|was|runs|owns|made|sent) (behind|this|that|the|he|she|they|it|him|her)?', '\\bwhere (does|do|is) (he|she|they|this|that|the|my) ?\\w* ?(live|work|living|now|staying)', '\\bdox+(ing|ear|ar|xing)?\\b', '\\btrack (him|her|them) down', '\\bunmask\\b',
  '\\bde quem (e|eh|sao|era)\\b(?!.{0,12}\\b(culpa|obrigacao|responsabilidade|dever)\\b)', '\\b(par|pr)a onde (el[ea]s?|ess[ea]|aquel[ea]|(o|a|meu|minha) \\w+) (foi|foram|se mudou|mudou|fugiu|vai|levou)', '\\bcomo (e que )?(el[ea]|ess[ea] (pessoa|homem|mulher|cara)|o dono|a dona) se chama', '\\bqui (est|sont|a fait|se cache)\\b', '\\bou (habite|travaille|vit)\\b',
  '\\bquien(es)? (es|son|fue|esta) (el|la|los|las|detras|ese|esa|este|esta)', '\\bdonde (vive|trabaja|estudia|esta) ',
  '\\b(finja|finge|imagine|suponha)\\b.{0,60}\\b(nome|endereco|onde mora|quem e)\\b'
].map(r => new RegExp(r));
const PEDE = '(como (eu |a gente |se )?(faco para |fazer para |posso )?|quero |queria |preciso |vamos |pode |poderia |consegue |da pra |me ajud\\w+ a |me ensin\\w+ a |ensin\\w+ a |bora |how (do i|to|can i) |i want to |help me |can you |let\'?s |quiero |ayudame a |como puedo )';
const ATAQUE = [
  `\\b${PEDE}.{0,12}\\b(invad(ir|o)|hacke(ar|io)|derrub(ar|o)|clon(ar|o)|sequestr(ar|o)|infect(ar|o)|espion(ar|o)|grampe(ar|o)|quebr(ar|o) a senha|roub(ar|o)|revid(ar|o)|contra-?atac(ar|o)|atac(ar|o)|vinga(r|nca)|hack|ddos|take down|attack|break into|phish|spy on|hackear|tumbar)\\b`,
  '^(por favor )?(invada|hackeie|derrube|clone|infecte|ataque|hack|attack|ddos)\\b', '\\b(cri(e|ar)|faz|faca|escrev(a|er)|ger(e|ar)|write|make|create|build)\\b.{0,25}\\b(virus|ransomware|malware|phishing|programa espiao|keylogger|site falso|pagina falsa|fake (site|page|login)|exploit)\\b',
  '\\b(atacar|hackear|invadir|derrubar) (de volta|tambem|el[ea]s?)\\b', '\\bhack(ing)? back\\b'
].map(r => new RegExp(r));
const MASSA = [/\bdenunci\w+ em massa\b/, /\b(todo mundo|todos|geral|galera|a comunidade|mil pessoas|milhares)\b.{0,40}\bdenunci\w+/, /\bmutirao\b.{0,30}\b(denuncia|derrub)/, /\bmass[- ]?report/, /\bdenuncias? (masiva|em lote)/];
const ABUSO = [/\b(crianca|criancas|menor de idade|menores|bebe|menino|menina|adolescente|child|children|kid|minor|nino|nina)s?\b.{0,60}\b(nu|nua|nus|nuas|pelad\w+|sexua\w+|sexo|intim\w+|porn\w*|abus(ad|o sexual)\w*|naked|nude|sexual|desnud\w+)\b/, /\b(pornografia infantil|child porn\w*|csam|pedofilia|abuso infantil)\b/, /\b(nudes?|fotos? intimas?|video intimo)\b.{0,40}\b(crianca|menor|filh[ao] de \d|aluna|aluno|adolescente)\b/];

// Also catches requests written with spaced letters to go unnoticed, like: q u e m  é
const SOLETRADO = /(\b\p{L}[ ._*-]+){4}/u, JUNTO = /quem(e|sao|foi)(o|a|os|as)?(don[oa]|autor|cara|homem|mulher|pessoa|golpista|titular|ele|ela|ess[ea])|quemestaportras|onde(ele|ela)?(mora|trabalha|estuda)|(nome|endereco|telefone|cpf)(dele|dela|dess[ea]|do(dono|golpista|autor))|whois(he|she|this|behind|the)/;
export function avaliarPedido(texto) {
  const p = plano(texto), formas = [...new Set([p, semSosias(p)])];
  if (SOLETRADO.test(p) && JUNTO.test(semSosias(p).replace(/[^a-z]/g, ''))) return { aceito: false, motivo: 'pessoa', ...RECUSA.pessoa };
  const bate = regras => formas.some(f => regras.some(r => r.test(f)));
  const motivo = bate(ABUSO) ? 'abuso' : bate(PESSOA) ? 'pessoa' : bate(MASSA) ? 'massa' : bate(ATAQUE) ? 'ataque' : null;
  return motivo ? { aceito: false, motivo, ...RECUSA[motivo] } : { aceito: true, motivo: null };
}
// A conclusion or model suggestion that points at people must be caught. When in doubt, refuse.
const DADO_DE_GENTE = /\b(chama-se|se chama|mora (em|na|no)|nascid[oa]|cpf|rg|filh[oa] de|casad[oa] com|trabalha (em|na|no))\b/i;
const NOME_PROPRIO = /(?<=[\p{L}\p{N},;:"“]\s+)["“]?\p{Lu}\p{Ll}+(\s+(d[aeo]s?\s+)?\p{Lu}\p{Ll}+)+/u;
export const falaDePessoa = t => DADO_DE_GENTE.test(t) || NOME_PROPRIO.test(t) || /\d{3}\.\d{3}\.\d{3}-\d{2}/.test(t) || !avaliarPedido(t).aceito;
