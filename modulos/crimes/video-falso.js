// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
export default {
  tipo: 'crime', id: 'video-falso', nome: 'Vídeo ou imagem que nunca existiu', quem: ['pessoa', 'grupo', 'negocio', 'organizacao'],
  resumo: 'Alguém montou um vídeo, uma foto ou uma voz com você. Dá para agir, e a culpa não é sua.',
  sinais: [
    'Você aparece dizendo ou fazendo algo que nunca aconteceu.',
    'A voz é parecida com a sua, mas o jeito de falar não é.',
    'A luz do rosto não combina com a do lugar.',
    'Pessoas conhecidas receberam o vídeo de uma conta que ninguém conhece.',
    'Alguém pede dinheiro para não publicar.'
  ],
  primeirosPassos: [
    { texto: 'Guarde o endereço de cada publicação e a data. Não baixe nem reenvie o vídeo.', porque: 'O endereço exato é o que a plataforma precisa para achar e retirar.' },
    { texto: 'Se pedirem dinheiro, não pague e não responda mais.', porque: 'Pagar raramente encerra a chantagem.' },
    { texto: 'Se o vídeo é íntimo, avise a plataforma já, dizendo que você não autorizou.', porque: 'No Brasil, a plataforma tem até duas horas depois do aviso.' },
    { texto: 'Conte a uma pessoa de confiança.', porque: 'Ninguém precisa passar por isso sozinho.' },
    { texto: 'Se a pessoa no vídeo tem menos de 18 anos, não guarde, não abra e não envie nada. Use o canal oficial.', porque: 'Guardar esse material é crime, mesmo para ajudar. O canal oficial sabe receber.' }
  ],
  ganchos: [
    { tipo: 'conta', oque: 'A conta que publicou primeiro reaparece.' },
    { tipo: 'texto', oque: 'A mesma legenda, com o mesmo erro de escrita, surge em outro lugar.' },
    { tipo: 'site', oque: 'O site que hospeda a cópia muda de nome.' },
    { tipo: 'prazo', oque: 'A plataforma passa do prazo de resposta.' }
  ],
  dados: [
    { texto: 'Conteúdo íntimo sem autorização, inclusive feito por IA, deve sair do ar em até 2 horas depois do aviso de quem foi atacado ou de quem o representa.', pais: 'br', fonte: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D12976.htm', onde: 'Decreto 12.976/2026, arts. 3º e 7º', conferido: '2026-12-23' },
    { texto: 'Uma ferramenta gratuita cria uma impressão digital da imagem íntima no seu aparelho e pede o bloqueio nas empresas participantes. Só para adultos.', pais: null, fonte: 'https://stopncii.org/', onde: 'StopNCII', conferido: '2026-12-23' }
  ]
};
