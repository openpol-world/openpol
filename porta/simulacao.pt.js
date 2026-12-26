// Everything you read in the Station, in Portuguese: the conversation, the cases of the simulation and the guide. All of it is made up.
// No case uses a real company or person. None makes a promise: part of the money comes back, the phone does not.
export default {
  selo: 'Simulação', real: 'É de verdade e é agora',
  abre: { titulo: 'O que aconteceu?', frase: 'Conte do seu jeito e veja a ajuda chegar.', exemplos: 'Ou toque num exemplo' },
  guia: { frase: 'Ainda não estamos prontos para atender. Enquanto isso, é isto que podemos fazer por você.', volta: 'Voltar à simulação', passos: 'O que aconteceu?', passosFrase: 'Toque e veja o que fazer agora, um passo por vez.', escrever: 'Escrever com as minhas palavras' },
  janela: {
    caixa: 'Conte o que aconteceu', convite: 'Escreva aqui', nota: 'Tudo fica neste aparelho. Não escreva senhas.', conversa: 'Conversa',
    mais: 'Juntar foto, áudio ou documento', gravar: 'Gravar um áudio', vivo: 'Falar ao vivo', enviar: 'Enviar', parar: 'Parar', cancelar: 'Jogar fora', mandar: 'Enviar o áudio', gravando: 'Gravando', tirar: n => `Tirar ${n}`, solte: 'Solte aqui',
    juntar: { foto: 'Foto ou vídeo', camera: 'Tirar uma foto', som: 'Áudio', documento: 'Documento' }, juntarNota: 'Fica só neste aparelho. Imagem íntima não entra.',
    ouvir: 'Ouvir o áudio', pausar: 'Pausar o áudio', voce: 'Você', ia: 'IA', grande: 'Este arquivo é grande demais. O limite é 50 MB.', muitos: 'Cabem 6 arquivos por vez.',
    semMicrofone: 'O microfone está fechado para esta página. Você pode escrever.',
    aoVivo: { parada: 'Em silêncio', ouvindo: 'Estou ouvindo', pensando: 'Entendendo', falando: 'Estou falando', calar: 'Silenciar', voltar: 'Voltar a ouvir', fim: 'Encerrar a voz', escrever: 'Prefiro escrever', aceito: 'Falar assim mesmo', nota: 'A sua voz passa pela empresa do navegador. O texto fica neste aparelho.', fora: 'Neste navegador, a sua voz passa pela empresa dele para virar texto. Tudo bem assim?', falha: 'Não consegui ouvir. Você pode escrever.', silencio: 'Não ouvi nada por um tempo. Toque em Voltar a ouvir, ou escreva.' }
  },
  ia: {
    oi: 'Oi. Eu sou a IA da OpenPOL. O que aconteceu?',
    audio: 'Não consegui ouvir o seu áudio. Escreva em uma frase, ou toque no que mais parece.',
    arquivo: n => `${n === 1 ? 'O arquivo está' : 'Os arquivos estão'} aqui, só neste aparelho. Me diga em uma frase o que aconteceu, ou toque no que mais parece.`,
    duvida: 'Quero entender melhor. Você está em perigo agora?', perigo: 'Estou em perigo', perigoAgora: 'Estou em perigo, é de verdade e é agora', semPerigo: 'Não. Quero contar',
    parece: 'Com o que mais se parece?', parecido: 'Vou mostrar com um caso inventado, parecido com o que aconteceu com você.', anotei: 'Anotei. Isso entra na sua ocorrência.', provas: n => n === 1 ? 'Guardei como prova.' : `Guardei ${n} provas.`,
    parou: 'Parei aqui. Quando quiser, a gente continua.', continuar: 'Continuar', voltou: 'Estou aqui. Quer continuar de onde paramos?',
    mandar: n => n === 1 ? 'O pedido sai em seu nome. Posso mandar?' : `Os ${n} pedidos saem em seu nome. Posso mandar?`, pode: 'Pode mandar', ler: 'Ler antes', naoMande: 'Agora não', semSim: 'Sem o seu sim, nada sai. As equipes continuam juntando provas.',
    acabou: 'Só você pode dizer que acabou. Acabou?', sim: 'Acabou', nao: 'Ainda não', fica: 'Então ninguém sai daqui. O caso segue aberto, e a guarda também.'
  },
  // When the real AI is on. Here the words leave the device: none of these sentences may say that they stay.
  viva: { selo: 'Conversa com IA', conversa: 'Voltar à conversa', pergunta: 'Quer conversar com a IA?', aceito: 'Concordo e quero conversar', naoAceito: 'Só ver a simulação', nota: 'Não escreva nem diga nome, documento ou senha.',
    ver: 'Ver como a OpenPOL vai agir', volta: 'O que você prefere?', telefones: 'Ver telefones e passos' },
  // The answer, written or spoken, to "Are you in danger now?". nao: only a whole, clear no. sim: any sign of yes or of fear.
  // "Agora não", "não..." and "não quero contar" may mean "I can't talk now": they are doubt.
  // What fits neither does not become a no: the AI asks again, once, and then shows the phone numbers. "I don't know" is not a no.
  // The live talk found a sign of danger: he stops speaking and asks in writing
  calei: { p: 'Parei de falar em voz alta, para ninguém por perto ouvir. Você está em perigo agora?', sim: 'Sim', nao: 'Não', volta: 'Tudo bem. Seguimos por escrito. Se eu notar perigo, abro os telefones.', agora: 'Você está em perigo agora?', leva: 'Vou levar você até a ajuda. Lá eu não apareço, mas você pode voltar e falar comigo quando quiser.', ir: 'Ir para a ajuda agora', segue: 'Continuar por escrito' },
  emPerigo: { denovo: 'Só para eu ter certeza: você está em perigo agora?',
    nao: /^(?:nao|n|nao,? nao|nao,? obrigad[oa]|(?:eu )?nao (?:estou|to|tou)(?: em perigo)?(?: agora)?|nao (?:tem|ha|corro) perigo|nao[.,] ?quero contar) ?[.!]? ?$/,
    sim: /\b(?:s+i+m+|socorro+|sos|help|perigo|medo|190|policia|(?:me )?tranc(?:ou|aram|ad[oa])|pres[oa]|escondid[oa])\b|\u{1F198}|\b(?:ele|ela|eles) (?:ja )?(?:chegou|chegaram|voltou|voltaram|esta (?:aqui|vindo))\b|\b(?:quebr|arromb)\w+ (?:a|minha) (?:porta|janela)\b|^(?:s{1,3}|isso|claro|aham|uhum|com certeza|positivo|infelizmente|(?:me )?ajud\w*)\b|^(?:eu )?(?:acho que )?(?:estou|to|tou|estamos)(?: (?:sim|muito|agora|correndo))*[.! ]*$/u },
  sins: /\b(sim|pode|podem|manda|mande|claro|ok|acabou|isso|quero|continuar)\b/, naos: /\b(nao|ainda|espera|depois)\b/,
  cena: { voce: 'Você', ataque: 'Quem atacou', dia: n => `Dia ${n}`, gente: n => `${n.toLocaleString('pt-BR')} ${n === 1 ? 'pessoa' : 'pessoas'} de guarda`, pausar: 'Pausar', continuar: 'Continuar', adiantar: 'Adiantar',
    etapas: ['O seu relato', 'Ocorrência aberta', 'As equipes entram', 'Os pedidos saem', 'As respostas chegam', 'A guarda acompanha', 'Resolvido'] },
  equipes: { plantao: 'Plantão', detetive: 'Detetive', pericia: 'Perícia', cartorio: 'Cartório', inteligencia: 'Inteligência', guarda: 'Guarda', relogio: 'Relógio', diligencia: 'Diligência', ronda: 'Ronda' },
  destinos: { banco: 'Banco', plataforma: 'Plataforma', operadora: 'Operadora', policia: 'Polícia', provedor: 'Provedor' },
  ocorrencia: { titulo: 'Ocorrência aberta', numero: 'Número', caso: 'Caso', hora: 'Hora' },
  pedido: { para: n => `Pedido para: ${n}`, saiu: 'Enviado', respondeu: 'Respondeu', resposta: n => `Resposta: ${n}` },
  selado: (nome, selo) => `${nome}: selo ${selo}, calculado neste aparelho. Se uma letra mudar, o selo muda.`,
  comum: { plantao: 'Uma pessoa leu o seu relato. Ela fica com você até o fim.', cartorio: 'Escreveu os pedidos e conta os prazos.', atraso: n => `${n} passou do prazo. O pedido saiu de novo, com a prova da demora.`, todos: 'Atacou um, atacou todos.' },
  fim: { titulo: 'Assim vai funcionar.', dias: n => n === 1 ? 'dia' : 'dias', equipes: 'equipes', pedidos: n => n === 1 ? 'pedido' : 'pedidos', gente: 'pessoas de guarda', outro: 'Ver outro caso', ajudar: 'Ajudar a construir' },
  toques: { pagamento: 'Paguei um golpe', 'conta-tomada': 'Tomaram minha conta', chantagem: 'Estão me ameaçando', 'video-falso': 'Usaram minha imagem', aparelho: 'Levaram meu celular', 'odio-coordenado': 'Atacam meu grupo', 'sistema-parado': 'Meu negócio parou', outro: 'Outra coisa' },
  casos: {
    pagamento: { exemplo: 'Fiz um Pix de R$ 1.800 para uma loja, e ela sumiu.', titulo: 'Loja falsa', entende: 'Entendi. Você pagou, e a loja sumiu. A culpa é de quem enganou você. Vou abrir a ocorrência e chamar as equipes.',
      detetive: 'Achou o caminho do dinheiro: a conta que recebeu e mais 2.', pericia: 'Conferiu o comprovante e o anúncio. A data e o valor batem.', inteligencia: 'Ligou a sua ocorrência a outras 37. É a mesma loja, com 4 nomes.',
      pedidos: [['banco', 'Segurar o dinheiro na conta que recebeu o Pix e abrir a contestação.', 'Segurou R$ 1.350 antes que saísse de novo.', 1, '16:10'], ['plataforma', 'Tirar do ar o anúncio e o perfil da loja falsa.', 'Tirou do ar os 4 perfis.', 2, '10:05'], ['policia', 'Receber o relato pronto, com as provas e o caminho do dinheiro.', 'Juntou as 38 ocorrências num caso só.', 3, '09:30']], atraso: 'plataforma',
      gente: 214, guarda: 'O aviso chegou a quem falava com a loja. 61 pessoas não pagaram.', dia: 6, diligencia: 'Abriu o site como qualquer visitante. O endereço da loja não existe. A prova ficou guardada.', ronda: 'Achou a mesma loja com um nome novo. O aviso saiu antes da próxima vítima.', fim: 'O banco devolveu R$ 1.350. A loja caiu. O resto do caso segue com a polícia.' },
    'conta-tomada': { exemplo: 'Tomaram minha conta de mensagens e pedem dinheiro aos meus contatos.', titulo: 'Conta tomada', entende: 'Entendi. Usam a sua conta para enganar quem confia em você. Vamos proteger essas pessoas primeiro.',
      detetive: 'Viu por onde entraram: um código pedido por mensagem, às 13:20.', pericia: 'Guardou as mensagens com hora e selo.', inteligencia: 'Achou o mesmo golpe em outras 12 contas, com a mesma frase.',
      pedidos: [['operadora', 'Conferir se o seu número foi parar em outro chip.', 'O número continua no seu chip.', 1, '14:31'], ['plataforma', 'Tirar quem entrou e devolver a conta a você.', 'Devolveu a conta e desligou os outros aparelhos.', 2, '11:50'], ['policia', 'Receber o relato pronto, com os números que pediram dinheiro.', 'Juntou as 13 ocorrências num caso só.', 2, '15:40']], atraso: 'plataforma',
      gente: 96, guarda: 'Os seus contatos receberam o aviso. Ninguém pagou.', dia: 3, ronda: 'Achou o mesmo pedido de código numa página aberta. O aviso chegou antes da próxima vítima.', fim: 'A conta voltou para você. As outras 12 pessoas também foram avisadas.' },
    chantagem: { exemplo: 'Querem dinheiro para não publicar minhas conversas.', titulo: 'Ameaça por dinheiro', entende: 'Entendi. Quem ameaça quer você com medo e sem ninguém. Não pague e não apague nada. Estou chamando as equipes.',
      detetive: 'Comparou a ameaça com outros casos. Mais 3 perfis mandam o mesmo texto.', pericia: 'Guardou a conversa inteira, com hora e selo.', inteligencia: 'Achou a mesma ameaça, palavra por palavra, em 9 países.',
      pedidos: [['plataforma', 'Fechar os 4 perfis e guardar os registros para a polícia.', 'Fechou os 4 perfis. Nada foi publicado.', 1, '19:20'], ['policia', 'Receber a conversa e os 4 perfis.', 'Recebeu tudo e abriu a investigação.', 2, '11:15']],
      gente: 180, guarda: 'Se algo aparecer em qualquer lugar, a guarda vê, e o pedido de retirada sai na hora.', dia: 8, ronda: 'Achou outro perfil com o mesmo texto. Quem o seguia recebeu o aviso a tempo.', fim: 'As ameaças pararam, e os perfis caíram. A guarda olha por mais 90 dias.' },
    'video-falso': { exemplo: 'Fizeram um vídeo falso com o meu rosto.', titulo: 'Vídeo falso', entende: 'Entendi. Usaram o seu rosto sem o seu sim. Não preciso ver o vídeo. O endereço da página basta.',
      detetive: 'Achou o vídeo em 3 plataformas e o perfil que publicou primeiro.', pericia: 'Provou que é montagem: a luz do rosto não combina com a da sala.', inteligencia: 'Aprendeu a reconhecer as cópias, mesmo cortadas ou com outro nome.',
      pedidos: [['plataforma', 'Tirar o vídeo do ar e impedir que ele volte, nas 3 plataformas.', 'As 3 tiraram o vídeo do ar.', 3, '10:40'], ['policia', 'Receber a prova da montagem e o primeiro perfil.', 'Abriu a investigação.', 4, '14:20']], atraso: 'plataforma',
      gente: 312, guarda: 'Acharam 5 cópias novas. As 5 caíram no mesmo dia.', dia: 9, diligencia: 'Pediu às 3 plataformas o registro de quando o vídeo foi publicado.', ronda: 'Achou outro rosto usado do mesmo jeito. Essa pessoa soube antes de o vídeo correr.', fim: 'O vídeo saiu do ar. Se voltar, a ocorrência reabre com tudo o que já se sabe.' },
    aparelho: { exemplo: 'Levaram meu celular com o aplicativo do banco aberto.', titulo: 'Celular levado', entende: 'Entendi. Agora é chegar antes: primeiro o banco, depois a linha, depois as contas.',
      detetive: 'Viu 2 tentativas de entrar no seu e-mail. Nenhuma passou.', pericia: 'Guardou o horário de cada tentativa.', inteligencia: 'Achou as mesmas tentativas em outros 5 roubos.',
      pedidos: [['banco', 'Fechar o acesso por esse celular.', 'Fechou o acesso e barrou uma transferência de R$ 900.', 1, '14:09'], ['operadora', 'Bloquear a linha e preparar outro chip.', 'Bloqueou a linha. O chip novo está pronto.', 1, '14:26'], ['policia', 'Registrar o roubo, com o número do aparelho.', 'Registrou e ligou aos outros 5 roubos.', 2, '09:10']],
      gente: 74, guarda: 'Os seus contatos já sabem: pedido de dinheiro em seu nome é golpe.', dia: 2, diligencia: 'Levou o pedido ao banco e ficou na linha até o acesso fechar.', ronda: 'Achou uma página falsa que pede a senha de celulares levados. O aviso saiu na hora.', fim: 'O celular não voltou. As contas, a linha e o dinheiro continuam seus.' },
    'odio-coordenado': { exemplo: 'Centenas de perfis atacam a minha comunidade pelo que somos.', titulo: 'Ataque de ódio', entende: 'Entendi. É um ataque contra todos vocês. Ninguém aí precisa ler as mensagens. As equipes leem.',
      detetive: 'Contou 1.000 perfis. Os ataques começam sempre em 9.', pericia: 'Guardou cada página, com endereço, hora e selo.', inteligencia: 'Achou os mesmos 9 em ataques a outras 2 comunidades.',
      pedidos: [['plataforma', 'Fechar a rede inteira de uma vez, e não perfil por perfil.', 'Fechou os 1.000 perfis.', 2, '12:00'], ['policia', 'Receber os 9 perfis que começam os ataques, com as provas.', 'Abriu a investigação sobre os 9.', 3, '10:30']], atraso: 'plataforma',
      gente: 640, guarda: 'Centenas de pessoas escreveram para a comunidade. A página está cheia de apoio.', dia: 7, diligencia: 'Pediu à plataforma os registros do ataque, para entregar à polícia.', ronda: 'Viu o mesmo ataque começar contra outra comunidade. Desta vez, a guarda chegou antes.', fim: 'O ataque parou. A comunidade voltou a falar.' },
    outro: { exemplo: 'Apareceu uma dívida no meu nome, e não fui eu.', titulo: 'Ataque sem nome', entende: 'Entendi. Ainda não sei o nome disso, e tudo bem. As equipes vão descobrir com você.',
      detetive: 'Comparou o seu relato com casos parecidos e achou 3.', pericia: 'Guardou o que você contou, com hora e selo.', inteligencia: 'Viu o que os 3 casos têm em comum: a mesma conta procurou todos.',
      pedidos: [['plataforma', 'Olhar a conta que procurou você e os outros 3.', 'Fechou a conta. Ela mentia sobre quem era.', 2, '11:20'], ['policia', 'Receber o relato pronto, com as provas.', 'Juntou os 4 relatos num caso só.', 3, '10:00']],
      gente: 52, guarda: 'O aviso já corre. Quem for procurado por outra conta igual vai reconhecer.', dia: 5, ronda: 'Achou o mesmo golpe em outro lugar. Quem seria o próximo recebeu o aviso.', fim: 'Agora este ataque tem nome. O próximo alvo recebe o aviso antes.' }
  }
};
