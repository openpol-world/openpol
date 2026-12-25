// What this house costs, where AI starts from, what each person risks, who is here and the help button.
export default {
  lang: 'pt-BR',
  sos: 'SOS, pedir socorro. Demonstração',
  pedimos: { h: 'Uma plataforma assim custa recursos humanos e materiais. Ambos pesam.', p: 'Por isso pedimos os dois juntos, desde o primeiro dia.', botao: 'Ver quanto custa' },
  maquina: 'Emprestar máquina ou crédito de computação abre quando houver o primeiro treino. Até lá, conte no GitHub o que você tem, à vista de todos: ajuda a planejar, e ainda não soma horas.',
  primeiro: { p: 'Primeiro passo: ligar um modelo aberto e publicar a nota dele no nosso exame.', botao: 'Ver a missão' },
  base: { h: 'De onde ela parte', p: ['Começamos com um modelo aberto de 2,8 trilhões de parâmetros, feito por uma empresa, a Moonshot AI.', 'Em paralelo, vamos treinar a nossa do zero, começando pequena.', 'A comunidade vota cada passo.'], fonte: ['Ficha oficial do modelo', 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro'] },
  quem: { h: 'Quem está aqui', p: 'Pessoas de verdade, pelo apelido que cada uma escolheu.', recado: q => `Recado de ${q}` },
  pais: { p: 'Um contato já ajuda. É uma missão de minutos: achar o número na página oficial e guardar a fonte e a data.', relogio: 'O país vem do relógio e da língua do aparelho. A sua escolha fica nele.', botao: 'Ver a missão' },
  fila: { h: 'Quem é atendido primeiro', p: ['A fila segue a gravidade: risco de vida e crianças primeiro, depois ataque acontecendo agora, depois o resto. No empate, quem chegou primeiro.', 'Doar não passa ninguém na frente.', 'Empresa que precisa de garantia pode rodar a própria cópia, com as próprias máquinas.', 'Empresa que doa aumenta a capacidade para todos.'] },
  semSaida: 'O cofre ainda não teve nenhuma saída.',
  outraMoeda: { botao: 'Doar com outra moeda', aviso: 'Este quadro é da NOWPayments. Ao abrir, ela sabe que você esteve aqui. A doação passa antes pela conta da OpenPOL na NOWPayments. O que você confere no registro público é a chegada ao cofre.', minimo: 'O mínimo é uns 13 dólares, e muda. Eles cobram uma taxa: 1%, segundo a página de preços deles.', onde: 'Ela não atende quem está nos Estados Unidos, na União Europeia, no Reino Unido, nos Emirados Árabes Unidos e na Rússia.',
    ingles: 'O quadro é deles, em inglês.', endereco: 'O endereço que aparece aqui é da NOWPayments, só para esta doação. O dinheiro passa antes pela conta da OpenPOL lá, e depois segue para o nosso cofre.', titulo: 'Quadro de doação da NOWPayments' },
  custo: {
    h: 'Quanto custa a nossa IA', p: 'Cinco degraus, do que já dá para fazer ao mais difícil.', selo: 'Estimativa nossa', colunas: ['Degrau', 'Máquina', 'Dinheiro'],
    degraus: [
      ['Vestir', 'Um modelo aberto trabalha com as nossas regras, alugado de quem já o mantém ligado.', 'Nenhuma nossa', v => `US$ ${v} por caso`],
      ['Especializar uma pequena', 'Um modelo aberto pequeno estuda golpes e acolhimento.', '8 placas por 10 horas', v => `US$ ${v} por rodada`],
      ['Ajustar a grande', 'O modelo de 2,8 trilhões de parâmetros aprende o nosso trabalho.', '16 placas, no mínimo', v => `US$ ${v} por dia de treino`],
      ['Manter a grande ligada', 'Dia e noite, em máquinas alugadas só para nós.', '16 placas, no mínimo', (a, b) => `US$ ${a} a ${b} por mês`],
      ['Treinar uma nossa do zero', 'Com 72 bilhões de parâmetros, o tamanho de uma que já foi treinada em grupo, pela internet. A primeira vai ser pequena e custa menos.', '135 placas por 54 dias', (a, b) => `US$ ${a} a ${b}`]
    ],
    abrir: 'Ver a conta inteira', conta: [
      ['Vestir', 'A conta por caso está logo abaixo, em “Quanto custa proteger alguém”.'],
      ['Especializar uma pequena', '8 placas × 10 horas × US$ 11 por hora. Esse é o preço lido para ajustar o modelo grande. Usar o mesmo para um pequeno é suposição nossa.'],
      ['Ajustar a grande', '16 placas × 24 horas × US$ 11 por hora. O número de placas é suposição: só para guardar o modelo são 1,4 terabyte, e dobramos para trabalhar.'],
      ['Manter a grande ligada', '16 placas × 730 horas, entre US$ 5,14 e US$ 8,81 por hora.'],
      ['Treinar uma nossa do zero', '110 mil passos, 30 por rodada, 21 minutos por rodada, com 17 grupos de 8 placas em média, entre US$ 5,29 e US$ 8,81 por hora. O total não está no estudo: a conta é nossa.']
    ],
    nota: 'É só máquina, sem o trabalho das pessoas, os dados e as tentativas que dão errado. Nada disso foi testado por nós. Os preços são de 24 de dezembro de 2026 e mudam toda semana.',
    fontes: [['Aluguel de placas', 'https://singularityresearchfund.com/gpu-prices'], ['Ajuste do modelo grande', 'https://explainx.ai/blog/kimi-k3-1-pro-together-ai-api-2-10-pricing-lora-b200-job-cost-december-2026'], ['Treino em grupo pela internet', 'https://arxiv.org/html/2603.08163v2']]
  }
};
