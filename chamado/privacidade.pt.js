// The Privacy page. Each sentence was checked against what the code does. Changed the code? Change it here.
// `contar` and `contagem` must appear only with the visit counter on (contagem/endereco.js); `outra`, only with donation in another currency.
export default {
  lang: 'pt-BR', titulo: 'Privacidade', descricao: 'O que fica com você, o que passa por outras empresas e o que é público.',
  h: 'Privacidade', p: 'Não precisamos saber quem você é.',
  escreve: { h: 'O que você escreve', p: 'Fica no seu aparelho. Só sai se você copiar, baixar ou mandar. Se você limpar os dados do navegador, some.' },
  contar: { h: 'O que contamos', p: 'A página, o país, a língua, o tipo de aparelho, o site de onde você veio e os botões tocados. Só guardamos as somas. Sem cookie e sem guardar o seu endereço de internet.', nao: 'As páginas do SOS, da Delegacia e do caminho da criança não enviam nada. Se o seu navegador pede para ninguém seguir você, a sua visita não é contada.' },
  outras: {
    h: 'O que passa por outras empresas',
    site: 'O site fica no GitHub, que registra e guarda o endereço de internet de quem visita, por segurança.',
    contagem: 'A contagem passa pela Cloudflare. Ela vê o seu endereço de internet para receber o recado, e nós não o guardamos.',
    voz: 'Se você falar em vez de escrever, a sua voz pode passar pela empresa do navegador.',
    clipe: 'O clipe do filme vem do YouTube, e só depois que você toca em “Iniciar” ou no botão do clipe.',
    outra: 'Outra moeda abre um quadro da NOWPayments, em inglês. Ela fica sabendo que você esteve aqui. A doação passa antes pela conta da OpenPOL na NOWPayments. O que você confere no registro público é a chegada ao cofre.'
  },
  publico: { h: 'O que é público', lista: ['A doação ao cofre fica no registro público do bitcoin para sempre. O seu nome não aparece, mas a carteira de onde ela saiu, sim.', 'O que você escreve no GitHub, como uma missão ou uma ideia, qualquer pessoa pode ver.'] },
  comIA: {
    escreve: 'Fica no seu aparelho. Só sai se você copiar, baixar, mandar ou conversar com a nossa IA. Se você limpar os dados do navegador, some.',
    pais: 'Se o relógio e a língua do aparelho não bastam para saber o seu país, o nosso servidor vê de que país veio o pedido, para mostrar os telefones certos. Não guardamos.',
    ia: { h: 'A nossa IA', lista: ['Os números de emergência e o caminho da criança não enviam nada do que você escreve ou toca.', 'A Delegacia só envia à IA o que você disser, com o país e a língua, quando você envia ou fala. Nada do que você escreve em Denúncia sai do seu aparelho. É para maiores de 18 anos. Quem tem menos encontra o caminho da criança no SOS.'], neocop: 'O Neo (NeoCOP) é para maiores de 18 anos. A OpenPOL está nascendo e ainda não atende casos.\nO NeoCOP só ouve com o microfone ligado. Se você falar, a sua voz pode passar pela empresa do navegador, que a transforma em texto. Não diga nome, documento nem senha.\nO que você diz ao NeoCOP só sai do seu aparelho quando você escreve ou fala com ele. Isso vai para a Anthropic. Vão junto a língua, a página e as abas do site que estão abertas, e o texto do site que você selecionar. O que você escreve na Delegacia, no Gabinete de Crise ou na página Conversa não vai junto.\nCom o NeoCOP, e no ao vivo da Delegacia, a resposta vira voz na ElevenLabs. Ela recebe só o texto da resposta, e guarda. Esse texto pode repetir algo que você disse.\nNo seu aparelho, a conversa com o NeoCOP fica só nesta aba do navegador. Ela se apaga depois de 30 minutos sem uso, ou quando você entra na Delegacia, ou quando toca em “Parar a conversa”.\nSe você perguntar para que serve tudo isso, o NeoCOP pode abrir um clipe do YouTube, já tocando. Nessa hora, o YouTube fica sabendo que você está aqui.' },
    outras: 'O que você diz à nossa IA passa pela Cloudflare e vai para a Anthropic, que pode guardar por até 30 dias, e por anos em alguns casos. Não usa para treinar.',
    nao: 'A Delegacia, a página Contatos e o caminho da criança não entram na contagem. Se o seu navegador pede para ninguém seguir você, a sua visita não é contada.'
  },
  muda: { h: 'Se algo mudar', p: 'A mudança aparece aqui e fica registrada no código, à vista de todos.' }
};
