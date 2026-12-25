// The SOS sentences. The list keys are the situations of situacoes.pt.js and its destinations: do not change them.
export default {
  aviso: 'Demonstração. Ainda não atendemos.', real: 'É de verdade e é agora', selo: 'Simulação',
  titulo: 'O que está acontecendo?', dica: 'Uma frase basta. Fica só neste aparelho. Não escreva senhas.', agir: 'Ver o que fazer', vazio: 'Escreva uma frase, ou toque num botão abaixo.',
  falar: 'Falar', ouvindo: 'Estou ouvindo. Toque para parar', ou: 'Ou toque no que mais se parece',
  // Those with risk to life, a child or violence come first and lead to the official contact, with no simulation before
  riscos: { perigo: 'Corro perigo agora', crianca: 'Envolve criança ou adolescente', abuso: 'Sofri violência ou abuso', crise: 'Não estou aguentando' },
  toques: { pagamento: 'Paguei um golpe', 'conta-tomada': 'Tomaram minha conta', chantagem: 'Estão me ameaçando', 'video-falso': 'Usaram minha imagem', aparelho: 'Levaram meu celular', 'odio-coordenado': 'Atacam meu grupo', perseguicao: 'Alguém me persegue', 'sistema-parado': 'Meu negócio parou', outro: 'Outra coisa' },
  perigo: 'Você está em perigo agora?', seguir: 'Não. Seguir com o SOS',
  vozFora: 'Se você tocar em Falar, a sua voz pode passar pela empresa do navegador. Escrevendo, nada sai deste aparelho.', vozFalhou: 'Não consegui ouvir. Você pode escrever na caixa.',
  entendi: nome => `“${nome}”.`, trocar: 'Não é isto',
  textos: { titulo: 'Textos prontos para você enviar', frase: 'Este texto é seu. Copie e envie você.', nomes: { banco: 'Para o banco', plataforma: 'Para a plataforma', operadora: 'Para a operadora', autoridade: 'Para a polícia' } },
  // Nothing here may sound as done. Always in the future tense: the person reading may have just lost money
  faremos: { titulo: 'O que a OpenPOL fará por você, quando abrir', aviso: 'Simulação. Nada foi enviado, e ninguém recebeu o que você escreveu.',
    caso: 'Abrir o caso', provas: 'Organizar as provas', equipe: 'Chamar a equipe',
    pedidos: { banco: 'Pedir a contestação ao banco. Hoje, quem liga é você.', plataforma: 'Fazer o pedido à plataforma', operadora: 'Fazer o pedido à operadora', autoridade: 'Preparar o relato para a polícia' },
    rastro: { pagamento: 'Seguir o rastro do dinheiro', 'conta-tomada': 'Seguir o rastro da invasão', chantagem: 'Seguir o rastro das ameaças', 'video-falso': 'Seguir o rastro da imagem', aparelho: 'Seguir o rastro do aparelho', 'odio-coordenado': 'Seguir o rastro do ataque', perseguicao: 'Seguir o rastro, dia a dia', 'sistema-parado': 'Seguir o rastro do ataque', outro: 'Procurar casos parecidos' } },
  dizer: { pagamento: { 0: 'Foi golpe. Quero contestar este pagamento agora. Por favor, me diga o número do protocolo.' }, 'conta-tomada': { 1: 'Tomaram a minha conta. Não paguem nada e não abram nada que chegar em meu nome.' }, aparelho: { 0: 'Levaram o meu celular. Quero bloquear o acesso à minha conta agora.', 1: 'Levaram o meu celular. Quero bloquear a linha agora.' } },
  voce: { titulo: 'Só você pode fazer', conta: (n, t) => `${n} de ${t}`, diga: 'Diga ou mande assim', ponte: 'Abrir o Gabinete de Crise', feito: 'Já fiz', depois: 'Agora não', fim: 'Estes eram os passos.', fimFrase: 'Ninguém da OpenPOL está cuidando do seu caso. Guarde os números de protocolo e siga com quem atende de verdade.', rever: 'Rever os passos' },
  andaria: { titulo: 'Assim andaria o seu caso', frase: 'Com a casa aberta, a IA seguiria as pistas, e uma pessoa da equipe conferiria tudo.', abrir: 'Ver um exemplo de caso', dia: n => `Dia ${n}`, ver: n => `Ver o dia ${n}`, nota: 'Os dias são de exemplo. Não prometemos prazo nem dinheiro de volta.',
    dias: [[1, [['Detetive (IA)', 'Seguiria o rastro e anotaria cada pista.'], ['Sentinela, uma pessoa', 'Leria o caso e acompanharia até o fim.']]], [2, [['Vigia (IA)', 'Procuraria outros casos com o mesmo jeito de atacar.']]], [5, [['Relógio', 'Se o prazo da resposta vencesse, o pedido sairia outra vez, com a prova da demora.']]], [8, [['Sentinela, uma pessoa', 'Conferiria as provas e entregaria tudo à autoridade.']]], [12, [['Você', 'Diria se acabou. Só você poderia dizer isso.']]]] },
  registro: { titulo: 'O seu Registro OpenPOL', frase: 'Um resumo do que você escreveu, montado neste aparelho. Ninguém recebeu.', ler: 'Ler o registro', guardar: 'Guardar neste aparelho', copiar: 'Copiar', copiado: 'Copiado' }
};
