// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
export default {
  tipo: 'crime', id: 'odio-coordenado', nome: 'Ataque de ódio combinado', quem: ['pessoa', 'grupo', 'organizacao'],
  resumo: 'Muita gente atacando ao mesmo tempo, pelo que você é. Isso costuma ter organização por trás. E ela deixa marcas.',
  sinais: [
    'Muitas mensagens parecidas chegam em poucas horas.',
    'Os perfis são novos ou nunca falaram com você.',
    'O ataque fala da cor, da fé, da origem ou de quem você ama.',
    'As mesmas frases aparecem em contas diferentes.',
    'Alguém marca hora ou lugar para atacar.'
  ],
  primeirosPassos: [
    { texto: 'Se há ameaça à sua vida ou à de alguém, procure primeiro a emergência do seu país.', porque: 'A sua segurança vem antes da prova.' },
    { texto: 'Feche o que mostra onde você mora, estuda e trabalha.', porque: 'Isso reduz o alcance de quem ameaça.' },
    { texto: 'Peça a alguém de confiança para guardar os endereços e as datas no seu lugar.', porque: 'Você não precisa ler tudo de novo.' },
    { texto: 'Não responda e não chame gente para atacar de volta.', porque: 'A resposta alimenta o ataque e pode atingir um inocente.' },
    { texto: 'Junte tudo em um aviso só à plataforma, mostrando que é combinado.', porque: 'Um aviso bem documentado pesa mais que mil soltos.' }
  ],
  ganchos: [
    { tipo: 'texto', oque: 'A mesma frase volta a circular.' },
    { tipo: 'conta', oque: 'Uma das contas que puxavam o ataque reaparece.' },
    { tipo: 'pagamento', oque: 'O pagamento que sustentava a campanha é usado de novo.' },
    { tipo: 'metodo', oque: 'O mesmo jeito de atacar surge contra outra comunidade.' }
  ],
  dados: [
    { texto: 'Ofender alguém por raça, cor, etnia ou origem nacional é crime, com pena de 2 a 5 anos e multa.', pais: 'br', fonte: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14532.htm', onde: 'Lei 14.532/2023, que mudou a Lei 7.716/1989', conferido: '2026-12-23' },
    { texto: 'Em 2025, a SaferNet recebeu 87.689 denúncias únicas de violações na internet no Brasil. Destas, 3.220 eram de racismo.', pais: 'br', fonte: 'https://arquivos.safernet.org.br/pdfs/INDICADORES-DenunciasSaferNet2025.pdf', onde: 'SaferNet, indicadores de 2025', conferido: '2026-12-22' }
  ]
};
