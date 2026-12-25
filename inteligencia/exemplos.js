// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// A made-up world for the Web: no case, account, site or payment is real. Links are not written here; the engine finds them.
import { CASOS, SOLUCIONADOS } from '../nucleo/exemplos.js';
import { Nucleo } from '../nucleo/nucleo.js';
import { MODULOS } from '../modulos/indice.js';
import { Inteligencia } from './motor.js';
import { idade } from './sinais.js';

export const COMUNS = ['link-curto-de-exemplo.invalid'];
const P = 'provável', C = 'conferido', A = 'a conferir';
const s = (tipo, valor) => ({ tipo, valor });
const conta = s('conta', 'exemplo-7731'), legenda = s('texto', 'Veja antes que apagem, é ela mesmo'), resgate = s('site', 'exemplo-de-resgate.invalid'), carteira = s('pagamento', 'exemplo-8810'), fim9 = s('arquivo', '.exemplo9'), numero = s('numero', '+00 00 00000-0000'), destino = s('pagamento', 'exemplo-3305'), troquei = s('texto', 'Oi, troquei de número, salva esse aqui e me chama'), antigo = s('pagamento', 'exemplo-0042'), curto = s('site', 'link-curto-de-exemplo.invalid');
const c = (numero, ha, estado, quem, ramo, crime, pais, idioma, titulo, fatos, extra = {}) => ({ id: `caso-${numero}`, numero, abertoHa: ha, dia: typeof estado === 'number' ? estado : ha, estado: typeof estado === 'number' ? 'solucionado' : estado, quem, ramo, crime, pais, idioma, titulo, relato: titulo, autorizado: true, forca: numero % 5, hipoteses: [], ganchos: [], prazos: [], falta: [], passos: [], fatos: fatos.map(([d, texto, origem, confianca, ...sinais], i) => ({ id: `f${i + 1}`, dia: d, texto, origem, confianca, sinais })), ...extra });

const NOVOS = [
  c(3405, 50, 7, 'pessoa', 'professora', 'video-falso', 'pt', 'pt', 'Um áudio que uma professora nunca gravou', [[1, 'A gravação foi montada com pedaços de aulas.', 'Investigação', C, legenda], [3, 'A conta que publicou foi identificada pelo endereço.', 'Plataforma de exemplo', C, conta]]),
  c(3730, 41, 5, 'pessoa', 'jornalista', 'video-falso', 'mz', 'pt', 'Uma jornalista numa entrevista que não deu', [[2, 'A legenda repete o mesmo erro de escrita.', 'Vigia', P, s('texto', 'veja antes que apagem é ela mesmo!!')], [4, 'O vídeo saiu da mesma conta.', 'Plataforma de exemplo', C, conta]]),
  c(4110, 31, 9, 'pessoa', 'artista', 'video-falso', 'es', 'es', 'Uma cantora com a voz copiada', [[1, 'A voz tem cortes a cada quatro segundos.', 'Investigação', C], [6, 'A conta que publicou primeiro já era conhecida.', 'Vigia', C, conta]]),
  c(4480, 21, 4, 'pessoa', 'professora', 'video-falso', 'es', 'es', 'Uma professora dentro de um vídeo falso', [[1, 'O vídeo circula em grupos de pais.', 'Escola', C, legenda], [4, 'O endereço de envio é o mesmo de outros casos.', 'Plataforma de exemplo', P, conta]]),
  c(4893, 9, 'acao', 'pessoa', 'jornalista', 'video-falso', 'ao', 'pt', 'Um repórter dizendo o que nunca disse', [[1, 'A luz do rosto muda, a da sala não.', 'Investigação', C, legenda], [2, 'O link do vídeo usa um encurtador.', 'Vigia', C, curto]]),
  c(4000, 34, 6, 'organizacao', 'clinica', 'sistema-parado', 'co', 'es', 'Uma clínica sem a agenda dos pacientes', [[1, 'Os arquivos terminam em .exemplo9.', 'Clínica', C, fim9], [2, 'O pedido de resgate aponta para um endereço.', 'Investigação', C, resgate, carteira]]),
  c(4300, 26, 8, 'organizacao', 'escola', 'sistema-parado', 'mx', 'es', 'Uma escola sem as notas do ano', [[1, 'O pedido de resgate usa o mesmo endereço.', 'Escola', C, resgate, fim9]]),
  c(4555, 19, 5, 'organizacao', 'clinica', 'sistema-parado', 'co', 'es', 'Uma clínica de bairro com tudo travado', [[1, 'A carteira do resgate já tinha aparecido.', 'Investigação', C, carteira], [2, 'Os arquivos têm a mesma terminação.', 'Clínica', P, fim9]]),
  c(4985, 3, 'acao', 'organizacao', 'escola', 'sistema-parado', 'mx', 'es', 'Uma escola parada na semana de provas', [[1, 'O endereço do resgate troca uma letra por um número.', 'Vigia', C, s('site', 'hxxp://exemp1o-de-resgate[.]invalid/pague')]]),
  c(4220, 28, 2, 'negocio', 'salao', 'conta-tomada', 'ar', 'es', 'Um salão que perdeu o número de clientes', [[1, 'As clientes receberam um pedido de dinheiro.', 'Dona do salão', C, troquei, numero]]),
  c(4590, 18, 3, 'negocio', 'florista', 'conta-tomada', 'pt', 'pt', 'Uma florista com o perfil tomado', [[1, 'O pedido de dinheiro aponta para a mesma conta de destino.', 'Banco de exemplo', C, destino], [1, 'A mensagem quase não muda.', 'Vigia', P, s('texto', 'oi troquei de número, salva esse aqui e me chama lá')]]),
  c(4790, 13, 3, 'negocio', 'oficina', 'conta-tomada', 'gb', 'en', 'Uma oficina cobrando clientes sem saber', [[1, 'Dois clientes pagaram para esta conta.', 'Banco de exemplo', C, destino, numero]]),
  c(4988, 2, 'acao', 'negocio', 'mercado', 'conta-tomada', 'br', 'pt', 'Um mercadinho com o número roubado', [[1, 'A operadora confirmou a troca do chip.', 'Operadora de exemplo', C, numero], [1, 'O pedido chega por um encurtador.', 'Vigia', P, curto]]),
  c(3290, 53, 12, 'grupo', 'comunidade', 'odio-coordenado', 'fr', 'fr', 'Uma associação atacada por centenas de perfis', [[2, 'As mensagens repetem a mesma frase.', 'Sentinela', C, s('texto', 'eles não vão ficar aqui, chegou a hora')], [8, 'A campanha foi paga pela mesma carteira.', 'Plataforma de exemplo', P, antigo]]),
  c(4982, 5, 'acao', 'grupo', 'lideranca', 'odio-coordenado', 'cl', 'es', 'Uma líder comunitária sob ataque combinado', [[1, 'O pagamento antigo voltou a ser usado.', 'Vigia', C, antigo], [2, 'O ataque começou na conta que espalhava vídeos falsos.', 'Plataforma de exemplo', C, conta], [2, 'A frase é a mesma de um caso antigo.', 'Sentinela', P, s('texto', 'Eles não vão ficar aqui. Chegou a hora!')]]),
  c(3900, 37, 4, 'negocio', 'mercado', 'sistema-parado', 'co', 'es', 'Um mercadinho sem o caixa', [[1, 'O arquivo chegou por um encurtador.', 'Dono do mercado', C, curto]]),
  c(4040, 33, 10, 'grupo', 'comunidade', 'odio-coordenado', 'in', 'en', 'Um grupo de mulheres atacado em massa', [[1, 'Os perfis divulgam um link curto.', 'Sentinela', C, curto]]),
  c(4400, 24, 1, 'pessoa', 'enfermeira', 'conta-tomada', 'fr', 'fr', 'Uma enfermeira sem acesso ao próprio perfil', [[1, 'A mensagem fala de uma encomenda retida.', 'Quem foi atacado', C, s('texto', 'Sua encomenda está retida, pague a taxa hoje')]]),
  c(4640, 17, 2, 'pessoa', 'enfermeira', 'conta-tomada', 'id', 'id', 'Uma família sem a conta de fotos', [[1, 'A mensagem fala de uma encomenda retida.', 'Quem foi atacado', C, s('texto', 'sua encomenda esta retida pague a taxa hoje')]]),
  c(4900, 9, 'espera', 'negocio', 'salao', 'sistema-parado', 'ar', 'es', 'Uma loja com o site fora do ar', [[1, 'Um relato aponta o site de uma farmácia.', 'Relato anônimo 88', A, s('site', 'farmacia-de-exemplo.invalid')]]),
  c(4970, 6, 'espera', 'negocio', 'florista', 'sistema-parado', 'cl', 'es', 'Uma gráfica sem os pedidos', [[1, 'Outro relato aponta a mesma farmácia.', 'Relato anônimo 88', A, s('site', 'farmacia-de-exemplo.invalid')]]),
  ...[[3200, 56, 9, 'organizacao', 'clinica', 'sistema-parado', 'in', 'Um posto de saúde sem prontuário'], [3560, 45, 6, 'pessoa', 'artista', 'video-falso', 'ng', 'Um ator numa propaganda que não fez'], [3820, 39, 3, 'negocio', 'oficina', 'conta-tomada', 'ke', 'Uma cooperativa sem o próprio número'], [4150, 30, 11, 'grupo', 'comunidade', 'odio-coordenado', 'de', 'Um centro cultural sob ameaça'], [4350, 25, 5, 'organizacao', 'escola', 'sistema-parado', 'jp', 'Uma biblioteca com o acervo travado'], [4520, 20, 4, 'pessoa', 'professora', 'video-falso', 'ph', 'Uma diretora numa foto que não existe'], [4700, 15, 2, 'negocio', 'padaria', 'conta-tomada', 'eg', 'Um café sem a conta de pedidos'], [4860, 10, 'espera', 'organizacao', 'clinica', 'sistema-parado', 'bd', 'Uma clínica sem os exames']]
    .map(([n, d, e, q, st, cr, p, t]) => c(n, d, e, q, st, cr, p, 'en', t, [[1, 'O começo do ataque foi registrado.', 'Quem foi atacado', C]]))
];
const SOMA = { 4812: { ramo: 'artista', f: { f3: [conta] } }, 4977: { ramo: 'escola', f: { f1: [fim9] }, mais: { dia: 2, texto: 'O endereço do resgate é conhecido.', origem: 'Investigação', confianca: C, sinais: [resgate] } }, 4990: { ramo: 'padaria', f: { f1: [numero] } }, 3120: { ramo: 'comunidade', f: {}, mais: { dia: 9, texto: 'Um pagamento sustentou a campanha.', origem: 'Investigação', confianca: C, sinais: [antigo] } } };
const COMUM = structuredClone(CASOS).map(k => { const m = SOMA[k.numero]; if (!m) return k; k.ramo = m.ramo; for (const f of k.fatos) f.sinais = m.f[f.id] ?? []; if (m.mais) k.fatos.push({ id: `f${k.fatos.length + 1}`, ...m.mais }); if (k.numero === 4812) k.ganchos.find(g => g.tipo === 'texto').valor = legenda.valor; return k; });
const JA = structuredClone(SOLUCIONADOS).map(k => ({ ...k, abertoHa: k.numero === 4801 ? 12 : 14, ramo: k.quem === 'negocio' ? 'oficina' : 'artista' }));
export const CASOS_DA_TEIA = [...COMUM, ...JA, ...NOVOS].sort((a, b) => idade(b) - idade(a) || a.numero - b.numero);

export function montar({ casos = CASOS_DA_TEIA, ...resto } = {}) {
  const nucleo = new Nucleo(); MODULOS.forEach(m => nucleo.usar(m)); structuredClone(casos).forEach(k => nucleo.abrir(k));
  return { nucleo, inteligencia: new Inteligencia({ nucleo, comuns: COMUNS, ...resto }) };
}
