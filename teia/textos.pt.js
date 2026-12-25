import { LINGUA } from '../idiomas/tr.js';
export const T = {
  verCasos: n => n === 1 ? 'Ver o caso' : `Ver os ${n} casos`,
  exemplo: 'Exemplo. Nenhum caso, conta ou lugar é real. As ligações são calculadas agora, no seu aparelho.',
  titulo: 'O que liga um caso ao outro', frase: 'Cada ponto é um caso. Quando dois casos deixam a mesma marca, a IA liga os dois e mostra como chegou lá.',
  formar: 'Ver a Teia se formar', parar: 'Parar', mapa: 'Mapa de ligações entre os casos', tempo: 'Volte no tempo', hoje: 'Hoje',
  ha: d => d === 0 ? 'Hoje' : d === 1 ? 'Há 1 dia' : `Há ${d.toLocaleString(LINGUA)} dias`,
  conta: (c, s) => `${c} ${c === 1 ? 'caso' : 'casos'}, ${s} ${s === 1 ? 'solucionado' : 'solucionados'}`, resolvido: d => d === 1 ? 'Solucionado no mesmo dia' : `Solucionado em ${d} dias`, sabia: d => d === 0 ? 'O que a IA sabe hoje' : `O que a IA sabia ${d === 1 ? 'ontem' : `há ${d} dias`}`, nada: 'Ainda nada em comum. Cada caso novo deixa alertas, e a IA espera.',
  entrou: 'Novo caso', semLigacao: 'Nada em comum com os outros, por enquanto.', ligou: (n, tipos) => `Ligado a ${n} ${n === 1 ? 'caso' : 'casos'}: ${tipos}.`, acordou: (n, d) => `Acordou o caso ${n}, à espera havia ${d} dias.`,
  legenda: 'Como ler o mapa', leg: [['caso', 'Caso aberto'], ['solucionado', 'Caso solucionado'], ['sinal', 'Marca em comum'], ['caminho', 'Caminho escolhido'], ['comum', 'Ligação derrubada']],
  formando: 'A Teia está se formando', comoLer: ['Cada luz que acende é um caso novo.', 'O círculo aberto se fecha quando quem foi atacado confirma a solução.', 'A linha aparece quando dois casos deixam a mesma marca.'], noMapa: 'Voltar ao mapa',
  conclusoes: 'O que a IA concluiu', conclusoesFrase: 'Toda conclusão passou pela Perícia, o setor que tenta provar que estamos errados.', todas: 'Ver todas as conclusões',
  caminho: 'O caminho até os fatos', fatos: 'Os fatos', marcas: 'O que se repete', tentou: 'A Perícia tentou derrubar', provaria: 'O que provaria', derrubaria: 'O que derrubaria',
  resultado: { resistiu: 'Resistiu', derruba: 'Derrubou', falta: 'Falta prova', pesa: 'Tirou certeza' }, parecido: 'Não é idêntico, é parecido', igual: 'Idêntico', gancho: 'Alerta deixado no caso',
  aviso: 'Quem precisa ser avisado', onde: 'Onde', passado: p => `Testamos esta estimativa no passado: acertou ${p.certos} de ${p.vezes} ${p.vezes === 1 ? 'vez' : 'vezes'}.`, observar: 'O que observar', pedir: 'Pedir ao Porteiro para avisar', liberou: 'O Porteiro conferiu as chaves e liberou este aviso. Como é um exemplo, nada foi enviado.', recusou: 'O Porteiro não liberou.',
  caso: n => `Caso ${n.toLocaleString(LINGUA)}`, dia: d => `Dia ${d.toLocaleString(LINGUA)}`, fazParte: 'Faz parte de', sozinho: 'Nenhuma ligação com outros casos.', apareceu: 'Onde apareceu', comum: 'Muita gente usa este serviço. Por isso ele não liga ninguém.',
  perguntar: 'O que ela responde, e o que recusa', perguntarFrase: 'A Inteligência fala de ataques. Nunca de pessoas. Escolha uma pergunta de exemplo.', exemplos: ['O que estes casos têm em comum?', 'Quem devemos avisar?', 'Quem é o dono dessa conta?'],
  respostas: { ligar: n => `Encontrei ${n} conclusões que resistiram. A mais forte está aberta ao lado do mapa.`, proximo: 'Este é o aviso com a estimativa que mais acertou até agora.', porque: 'Este é o caminho completo da conclusão mais forte, do fato até o fim.', hipoteses: 'Estas ligações ainda não têm prova bastante. Abri uma delas.', nenhuma: 'Nenhuma está em aberto agora.' }, podemos: 'O que posso fazer',
  lista: 'A mesma Teia, em lista', listaFrase: 'Tudo o que está no mapa, em texto.', familia: (n, c) => `${c}: ${n} casos`, juntos: 'O que têm em comum', sozinhos: 'Casos sem ligação com outros', erro: 'A Teia não abriu. Recarregue a página.'
};
export const CRIME = { 'video-falso': 'Vídeo falso', 'conta-tomada': 'Conta tomada', 'sistema-parado': 'Sistema parado', 'odio-coordenado': 'Ódio combinado' };
