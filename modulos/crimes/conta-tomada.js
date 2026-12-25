// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
export default {
  tipo: 'crime', id: 'conta-tomada', nome: 'Tomaram minha conta ou meu número', quem: ['pessoa', 'grupo', 'negocio', 'organizacao'],
  resumo: 'Alguém entrou no seu lugar e fala com as pessoas que confiam em você. A primeira hora vale muito.',
  sinais: [
    'A sua senha parou de funcionar sem você mudar nada.',
    'O celular ficou sem sinal de repente, em um lugar onde sempre funciona.',
    'Clientes ou amigos dizem que você pediu dinheiro.',
    'Chegou um código de confirmação que você não pediu.',
    'Aparece um aparelho que você não conhece na lista de acessos.'
  ],
  primeirosPassos: [
    { texto: 'Use outro aparelho e recupere a conta só pelo aplicativo ou site oficial.', porque: 'Quem oferece recuperar por mensagem costuma ser o segundo golpe.' },
    { texto: 'Se o celular perdeu o sinal, ligue para a operadora de outro telefone e peça o bloqueio do chip.', porque: 'O número pode ter sido transferido, e com ele chegam os seus códigos.' },
    { texto: 'Avise clientes e amigos por outro caminho: ligação, cartaz, outra rede.', porque: 'Quem está avisado não paga.' },
    { texto: 'Se saiu dinheiro, fale com o seu banco agora e peça a contestação.', porque: 'O dinheiro some depressa. Cada hora conta.' },
    { texto: 'Troque a senha do e-mail primeiro e ligue a verificação em duas etapas.', porque: 'Com o e-mail, a pessoa entra em todo o resto.' }
  ],
  ganchos: [
    { tipo: 'numero', oque: 'O número usado para pedir dinheiro aparece em outro caso.' },
    { tipo: 'pagamento', oque: 'A mesma conta de destino recebe de outra pessoa atacada.' },
    { tipo: 'texto', oque: 'A mesma mensagem de pedido aparece em outro lugar.' },
    { tipo: 'prazo', oque: 'A operadora, a plataforma ou o banco passa do prazo.' }
  ],
  dados: [
    { texto: 'Em outubro de 2026, os bancos aceitaram 8,6% das contestações de Pix, e voltaram 11,4% do valor aceito.', pais: 'br', fonte: "https://olinda.bcb.gov.br/olinda/servico/Pix_DadosAbertos/versao/v1/odata/EstatisticasFraudesPix(Database=@Database)?@Database='202610'&$format=json", onde: 'Banco Central, dados abertos', conferido: '2026-12-22' }
  ]
};
