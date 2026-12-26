// How to recognize the real house. Addresses come from chamado/publicacao.js; never type one by hand here.
export default {
  titulo: 'Como saber que é a OpenPOL de verdade', descricao: 'O endereço oficial, o que nunca fazemos e o que fazer se alguém falar em nosso nome.', h: 'Como saber que é a OpenPOL de verdade', p: 'Alguém pode usar o nosso nome para enganar você. Confira aqui.',
  endereco: { h: 'O único endereço oficial', site: 'O site', codigo: 'O código', falta: 'Ainda não foi publicado. No dia, o endereço aparece aqui.', nota: 'Qualquer pessoa pode copiar esta página. Leia o endereço no alto do navegador, letra por letra.' },
  nunca: { h: 'O que nunca fazemos', lista: ['Nunca cobramos. Nem para ajudar, nem para recuperar dinheiro ou conta.', 'Nunca ligamos. E nunca procuramos ninguém para oferecer ajuda ou pedir dinheiro.', 'Nunca pedimos senha, código ou documento.', 'O NeoCOP, o personagem que conversa neste site, nunca liga para ninguém, nunca pede dinheiro e nunca pede senha. Se uma voz igual à dele fizer isso, é golpe.'] },
  casos: { h: 'Hoje não atendemos casos', p: 'Se alguém disser que cuida do seu caso em nome da OpenPOL, é golpe.' },
  aplicativo: { h: 'Aplicativo', p: 'Ainda não temos aplicativo. Enquanto ele não sair, todo aplicativo com o nosso nome é golpe. No dia, o endereço aparece aqui.' },
  doar: { h: 'Doação', p: 'Agora não aceitamos. Quem mostrar um endereço de doação em nosso nome está aplicando golpe.', aberto: 'Só doe a partir da página Doar. O endereço de lá é igual a este. Confira antes de enviar, porque um envio errado não volta.', liga: ['doar/', 'Abrir a página Doar'] },
  // Only a profile the community controls goes here: [['Network name', 'https://…']]. Empty means none is official.
  redes: { h: 'Redes sociais', p: 'Não temos conta em nenhuma rede social. Se aparecer uma com o nosso nome, não é nossa.', cheia: 'Só estas são oficiais. Qualquer outra não é nossa.', lista: [] },
  golpe: { h: 'Alguém falou em nosso nome?', lista: ['Não pague e não mande código, senha ou documento.', 'Se já pagou, ligue agora para o seu banco, no número do cartão ou do aplicativo.', 'Guarde as mensagens e o número. Eles servem de prova.'], liga: ['contatos/', 'Ver os contatos oficiais'] }
};
