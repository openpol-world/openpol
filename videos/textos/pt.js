// Videos page sentences. For another language, copy this file as <sigla>.js and change only the sentences; if missing, English is used.
export default {
  lang: 'pt-BR',
  titulo: 'Vídeos', descricao: 'Assista, baixe e publique os vídeos da OpenPOL. Fez um? Mostre aqui.',
  h: 'Leve a ideia adiante', p: 'Escolha um vídeo, baixe e publique onde quiser. São livres: pode usar sem pedir.',
  irMostrar: 'Fez um vídeo? Mostre aqui',
  assistir: 'Assistir', fecharVideo: 'Fechar o vídeo', ver: 'Ver a imagem', baixar: 'Baixar', copiar: 'Copiar o texto', compartilhar: 'Compartilhar',
  lerTexto: 'Ler o texto', segundos: n => `${n} segundos`, megas: n => `${n} MB`, comIA: 'Cenas feitas com IA',
  copiado: 'Texto copiado. Cole na sua publicação.', naoCopiou: 'Não consegui copiar. O texto está aberto aí embaixo.', buscando: n => `Buscando ${n}%`, escolher: 'Escolher o aplicativo', falhou: 'Não consegui buscar o arquivo. Tente Baixar.', linkCopiado: 'Endereço do vídeo copiado.', naoTocou: 'O vídeo não abriu. Tente Baixar.',
  nossos: 'Vídeos', imagens: 'Imagens', imagensP: 'Uma frase em cada uma, no tamanho da tela do celular.', outras: 'Em outras línguas',
  dica: ['Como publicar', ['Toque em Copiar o texto.', 'Toque em Compartilhar e escolha o aplicativo. Ou baixe o arquivo inteiro, com mais qualidade.', 'Cole o texto. Se o aplicativo perguntar, marque que o vídeo foi feito com IA.'], 'No iPhone, para guardar em Fotos: Compartilhar, depois Salvar vídeo.'],
  licenca: 'Espalhe os nossos vídeos como são, dizendo que vieram da OpenPOL: licença CC BY-ND 4.0. Traduzir com fidelidade e pôr legenda também pode.',
  filmar: { h: 'Filme uma história nossa', p: ['Pegue um roteiro, faça do seu jeito, assine com o seu nome.'], ir: 'Filmar uma história nossa', ler: 'Ler o roteiro', baixar: 'Baixar o roteiro',
    campos: { selo: 'Aviso no alto da tela', pe: 'No pé da tela', ideia: 'A ideia', imagem: 'Imagem', som: 'Som', palavras: 'Palavras', cuidado: 'Cuide disto', fontes: 'Fontes' },
    regrasH: 'As regras', regras: ['Vale câmera, desenho ou IA. Quem usa IA diz.', 'História ilustrativa diz que é. Fato leva a fonte.', 'Nenhuma criança de verdade em cena de perigo.', 'Nada de farda ou marca de polícia que existe.', 'Não use o nosso nome para pedir dinheiro.'],
    licenca: 'Os três roteiros têm a licença CC BY 4.0: pode filmar, adaptar e traduzir, sem pedir. Diga de quem é o roteiro, ponha o link da licença e conte se mudou algo. O filme é seu.', verLicenca: 'Ler a licença', creditoH: 'O crédito, para copiar', credito: t => `Do roteiro “${t}”, da OpenPOL, licença CC BY 4.0. Filme de (o seu nome).`, pronto: 'Já filmei. Mostrar aqui' },
  comunidade: { h: 'Feitos pela comunidade', vazio: 'Ainda não há nenhum. O primeiro pode ser o seu.', de: n => `Feito por ${n}`, semNome: 'Quem fez preferiu não dizer o nome', assistir: onde => `Assistir em ${onde}`, sai: 'Abre fora da OpenPOL. O lugar onde o vídeo está fica sabendo da sua visita.',
    tirar: 'Você aparece num vídeo daqui e não quer? Avise em particular, e ele sai logo, sem esperar a conferência terminar.', tirarBotao: 'Avisar em particular' },
  mostre: { h: 'Fez um vídeo? Mostre aqui.', p: 'Mande o seu vídeo. Ele pode virar material para os membros compartilharem. Aparece nesta página depois que duas pessoas conferem, com o seu nome, se você quiser.',
    antes: 'Antes de mandar', regras: ['Não mostre alguém que foi atacado, nem com o rosto coberto.', 'Voz ou rosto de pessoa real, só com a autorização dela.', 'Diga de onde vêm os fatos. Se for inventado, diga na tela.', 'Não ensine a atacar, não acuse ninguém pelo nome, não peça dinheiro e não se passe pela OpenPOL.', 'Escreva a licença livre ao lado do vídeo, onde você publicou.'],
    com: ['Tenho conta no GitHub', 'São oito perguntas curtas. O que você escrever lá fica público.', 'Abrir o formulário'],
    sem: ['Não tenho conta no GitHub', ['Publique o vídeo na sua rede, visível para todos.', 'Ponha esta frase na legenda. Ela diz que é seu e que pode ser mostrado:'], '#OpenPOL. Fui eu que fiz. Pode copiar e mostrar, com o meu nome: licença CC BY 4.0.', 'Copiar a frase', 'Frase copiada. Cole na legenda do seu vídeo.', 'Alguém da comunidade procura essa marca e traz o endereço para cá. Pode demorar, e ninguém é avisado sozinho. Se conhece alguém com conta no GitHub, mande o endereço do vídeo e peça.'],
    fechado: 'O formulário abre no dia em que o projeto for publicado.' }
};
