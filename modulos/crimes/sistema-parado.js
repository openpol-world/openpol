// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
export default {
  tipo: 'crime', id: 'sistema-parado', nome: 'Meu sistema parou', quem: ['negocio', 'organizacao'],
  resumo: 'Um ataque travou seus arquivos ou seu site. Dá para voltar a atender enquanto o caso é investigado.',
  sinais: [
    'Os arquivos mudaram de nome e não abrem.',
    'Apareceu um pedido de resgate na tela.',
    'Vários computadores pararam ao mesmo tempo.',
    'O site saiu do ar e a empresa de hospedagem não sabe por quê.',
    'A cópia de segurança também sumiu.'
  ],
  primeirosPassos: [
    { texto: 'Tire da rede os computadores atingidos. Desligue o cabo e o Wi-Fi, mas não apague nada.', porque: 'Isso segura o ataque e preserva a prova.' },
    { texto: 'Desligue a cópia de segurança da rede e confira se ela está intacta.', porque: 'É por ela que quase todo mundo volta.' },
    { texto: 'Não pague antes de procurar uma chave gratuita.', porque: 'Para alguns ataques, ela já existe. E pagar não garante a volta.' },
    { texto: 'Abra um caminho simples para atender: um telefone, uma página de aviso, papel.', porque: 'Quem depende de você precisa saber que você continua aqui.' },
    { texto: 'Anote a hora de tudo e veja o prazo para avisar a autoridade de dados.', porque: 'Se dados de pessoas foram atingidos, o prazo é curto.' }
  ],
  ganchos: [
    { tipo: 'site', oque: 'O endereço do pedido de resgate aparece em outro caso.' },
    { tipo: 'arquivo', oque: 'Outro lugar relata a mesma terminação nos arquivos.' },
    { tipo: 'pagamento', oque: 'A mesma carteira de resgate é usada de novo.' },
    { tipo: 'metodo', oque: 'Surge uma chave gratuita para este tipo de ataque.' }
  ],
  dados: [
    { texto: 'Se dados pessoais foram atingidos e há risco relevante, a empresa avisa a ANPD e as pessoas em 3 dias úteis.', pais: 'br', fonte: 'https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis', onde: 'Resolução CD/ANPD 15/2024, arts. 6º e 9º', conferido: '2026-12-24' },
    { texto: 'Empresa pequena teria o dobro do prazo para avisar a ANPD, com exceções.', pais: 'br', fonte: 'https://sintse.tse.jus.br/documentos/2024/Abr/26/diario-oficial-da-uniao-secao-1/autoridade-nacional-de-protecao-de-dados-resolucao-no-15-de-24-de-abril-de-2024-aprova-o-regulamento', onde: 'Resolução CD/ANPD 15/2024', conferido: null },
    { texto: 'Há um acervo público de ferramentas que abrem arquivos travados por alguns ataques. O próprio acervo recomenda não pagar.', pais: null, fonte: 'https://www.nomoreransom.org/pt/index.html', onde: 'No More Ransom', conferido: '2026-12-23' }
  ]
};
