// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// What each contact solves. The list is the same for all countries; a country fills in only what exists there.
/** When the ambulance is missing, the screen says this and does not put another number in its place. */
export const SEM_AMBULANCIA = Object.freeze(['Ambulância: ainda não temos este número conferido neste país. Peça a alguém perto de você que chame uma, ou vá ao hospital mais próximo.', 'Ambulance: we do not have a checked number for this country yet. Ask someone near you to call one, or go to the nearest hospital.']);
export const QUAL_PAIS = Object.freeze({ pergunta: ['Em que país você está?', 'Which country are you in?'], perigo: ['Em perigo agora, ligue para a emergência do lugar onde você está.', 'If you are in danger now, call the emergency number where you are.'] });
export const PAPEIS = Object.freeze({
  policia: { para: ['crise', 'violencia', 'odio-coordenado'], pt: 'Perigo agora', en: 'Danger now', falta: ['a emergência', 'the emergency number'] },
  ambulancia: { para: ['crise'], pt: 'Alguém ferido ou passando mal', en: 'Someone hurt or very ill', falta: ['a ambulância', 'the ambulance'] },
  // Goes in only when the official source says it is a single number. It answers for police and ambulance.
  unico: { para: ['crise', 'violencia', 'odio-coordenado'], pt: 'Perigo agora, ou alguém ferido', en: 'Danger now, or someone hurt' },
  escuta: { para: ['crise'], pt: 'Pensando em morrer ou sem aguentar', en: 'Thinking about suicide, or unable to go on', falta: ['a linha de apoio na crise', 'the crisis line'] },
  mulher: { para: ['violencia', 'odio-coordenado'], pt: 'Violência contra a mulher', en: 'Violence against women', falta: ['a linha para mulheres', 'the women’s line'] },
  crianca: { para: ['violencia', 'abuso-infantil'], pt: 'Abuso de criança ou adolescente', en: 'Abuse of a child or teenager', falta: ['a linha de proteção da criança', 'the child protection line'] },
  golpe: { para: ['conta-tomada'], pt: 'Pagamento feito em golpe', en: 'Money paid in a scam', falta: ['quem cuida de golpes', 'who handles scams'] },
  boletim: { para: ['boletim', 'celular-levado'], pt: 'Registro na polícia, sem urgência', en: 'Report to the police, not urgent', falta: ['o registro na polícia', 'the police report'] },
  dados: { para: ['sistema-parado'], pt: 'Dados de pessoas vazaram da empresa', en: 'People’s data leaked from a business', falta: ['quem cuida de vazamento de dados', 'who handles data leaks'] },
  incidente: { para: ['sistema-parado'], pt: 'Contar o ataque a quem cuida disso no país', en: 'Telling the country’s own cyber team about the attack', falta: ['quem recebe ataques a empresas', 'who takes attacks on businesses'] },
  denuncia: { para: ['conta-tomada', 'video-falso', 'odio-coordenado'], pt: 'Crime na internet', en: 'Crime online' },
  odio: { para: ['odio-coordenado', 'video-falso'], pt: 'Ameaça ou ódio na internet', en: 'Threats or hate online' },
  direitos: { para: ['odio-coordenado', 'violencia'], pt: 'Pessoa idosa, racismo e outras violações', en: 'Older people, racism and other abuse' },
  ajuda: { para: ['video-falso', 'odio-coordenado', 'violencia'], pt: 'Criança ou adolescente que quer conversar', en: 'A child or teenager who wants to talk' },
  apoio: { para: ['violencia', 'odio-coordenado'], pt: 'Apoio a quem sofreu um crime', en: 'Support for victims of crime' },
  abuso: { para: ['abuso-infantil'], pt: 'Imagem de abuso de criança na internet', en: 'Images of child abuse online' },
  celular: { para: ['celular-levado', 'conta-tomada'], pt: 'Celular levado', en: 'Phone stolen' },
  operadora: { para: ['conta-tomada'], pt: 'O número do celular parou de repente', en: 'Your phone number suddenly stopped' },
  whatsapp: { para: ['conta-tomada'], pt: 'WhatsApp tomado', en: 'WhatsApp taken over' },
  'plataforma-intimo': { para: ['video-falso'], pt: 'Conteúdo íntimo publicado sem você querer', en: 'Intimate content posted without your consent' },
  stopncii: { para: ['video-falso'], pt: 'Imagem íntima de adulto', en: 'Intimate image of an adult' },
  takeitdown: { para: ['imagem-de-menor'], pt: 'Imagem íntima de quem tinha menos de 18 anos', en: 'Intimate image of someone under 18' },
  resgate: { para: ['sistema-parado'], pt: 'Arquivos sequestrados', en: 'Files held for ransom' }
});
