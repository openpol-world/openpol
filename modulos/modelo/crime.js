// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Crime template: copy this file to modulos/crimes/, name it after your id and change the texts.
export default {
  tipo: 'crime',
  id: 'loja-clonada',
  nome: 'Copiaram a minha loja',
  quem: ['negocio'],
  resumo: 'Alguém fez uma cópia da sua loja para enganar os seus clientes.',

  sinais: [
    'Clientes cobram pedidos que você nunca recebeu.',
    'Existe um site igual ao seu, com o endereço um pouco diferente.',
    'Um anúncio usa as suas fotos com preço muito baixo.'
  ],

  // What to do now, in order, always with the reason. Never ask for a password, code or document.
  // Never teach how to attack back or how to find out who the person is.
  primeirosPassos: [
    { texto: 'Copie o endereço exato do site falso e anote a data.', porque: 'É o que a hospedagem precisa para agir.' },
    { texto: 'Ponha um aviso no seu site e nas suas redes.', porque: 'Cliente avisado não paga ao falso.' },
    { texto: 'Avise a empresa que hospeda a cópia.', porque: 'Ela pode tirar do ar.' }
  ],

  // What wakes the case if it happens again. Types are in validar.js. A person's name type does not exist, on purpose.
  ganchos: [
    { tipo: 'site', oque: 'Surge outro endereço parecido com o da loja.' },
    { tipo: 'pagamento', oque: 'A mesma conta de destino aparece em outra cópia.' }
  ],

  // Numbers and laws. Each with the address of the source and the day YOU read it.
  dados: [
    { texto: 'Escreva aqui um dado oficial do seu país.', pais: null, fonte: 'https://exemplo.invalid/fonte', onde: 'Lei ou órgão', conferido: null }
  ]
};
