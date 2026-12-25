// What this house costs, where the AI starts from, what each person risks, who is here and the help button.
export default {
  lang: 'en',
  sos: 'SOS, ask for help. Demonstration',
  pedimos: { h: 'A platform like this costs human and material resources. Both weigh.', p: 'That is why we ask for both together, from day one.', botao: 'See what it costs' },
  maquina: 'Lending machines or computing credit opens once there is a first training run. Until then, tell us on GitHub what you have, in plain sight: it helps us plan, and it adds no hours yet.',
  primeiro: { p: 'First step: connect an open model and publish its score on our exam.', botao: 'See the mission' },
  base: { h: 'Where it starts from', p: ['We start with an open model of 2.8 trillion parameters, made by a company, Moonshot AI.', 'In parallel, we will train our own from scratch, starting small.', 'The community votes on every step.'], fonte: ['Official page of the model', 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro'] },
  quem: { h: 'Who is here', p: 'Real people, by the nickname each one chose.', recado: q => `Note from ${q}` },
  pais: { p: 'One contact already helps. It takes a few minutes: find the number on the official page, and keep the source and the date.', relogio: 'The country comes from the clock and the language of your device. Your choice stays on it.', botao: 'See the mission' },
  fila: { h: 'Who is helped first', p: ['The queue follows how serious the case is: life at risk and children first, then attacks happening right now, then everything else. In a tie, whoever came first.', 'Giving moves nobody ahead.', 'A company that needs a guarantee can run its own copy, on its own machines.', 'A company that gives adds capacity for everyone.'] },
  semSaida: 'Nothing has gone out of the vault yet.',
  outraMoeda: { botao: 'Give in another currency', aviso: 'This frame belongs to NOWPayments. When you open it, they know you were here. The gift first goes through OpenPOL’s account at NOWPayments. What you can check in the public record is its arrival at the vault.', minimo: 'The minimum is about 13 dollars, and it changes. They charge a fee: 1%, according to their pricing page.', onde: 'They do not serve people in the United States, the European Union, the United Kingdom, the United Arab Emirates or Russia.',
    ingles: 'The frame is theirs, and it is in English.', endereco: 'The address you see here belongs to NOWPayments, for this gift only. The money first goes through OpenPOL’s account there, and then on to our vault.', titulo: 'NOWPayments donation frame' },
  custo: {
    h: 'What our AI costs', p: 'Five rungs, from what can already be done to the hardest.', selo: 'Our estimate', colunas: ['Rung', 'Machines', 'Money'],
    degraus: [
      ['Dress', 'An open model works under our rules, rented from someone who already keeps it running.', 'None of ours', v => `US$ ${v} per case`],
      ['Specialize a small one', 'A small open model studies scams and how to support people.', '8 cards for 10 hours', v => `US$ ${v} per round`],
      ['Fine-tune the big one', 'The model with 2.8 trillion parameters learns our work.', '16 cards, at least', v => `US$ ${v} per day of training`],
      ['Keep the big one running', 'Day and night, on machines rented only for us.', '16 cards, at least', (a, b) => `US$ ${a} to ${b} per month`],
      ['Train our own from scratch', 'With 72 billion parameters, the size of one already trained by a group, over the internet. Our first will be small and cost less.', '135 cards for 54 days', (a, b) => `US$ ${a} to ${b}`]
    ],
    abrir: 'See the full math', conta: [
      ['Dress', 'The math per case is right below, in “What it costs to protect someone”.'],
      ['Specialize a small one', '8 cards × 10 hours × US$ 11 per hour. That is the price we read for tuning the big model. Using the same for a small one is our assumption.'],
      ['Fine-tune the big one', '16 cards × 24 hours × US$ 11 per hour. The number of cards is an assumption: just storing the model takes 1.4 terabytes, and we doubled that to work with it.'],
      ['Keep the big one running', '16 cards × 730 hours, between US$ 5.14 and US$ 8.81 per hour.'],
      ['Train our own from scratch', '110 thousand steps, 30 per round, 21 minutes per round, with 17 groups of 8 cards on average, between US$ 5.29 and US$ 8.81 per hour. The total is not in the study: the math is ours.']
    ],
    nota: 'This is machines only, without people’s work, data or the attempts that go wrong. We have tested none of it. Prices are from December 24, 2026 and change every week.',
    fontes: [['Card rental', 'https://singularityresearchfund.com/gpu-prices'], ['Tuning the big model', 'https://explainx.ai/blog/kimi-k3-1-pro-together-ai-api-2-10-pricing-lora-b200-job-cost-december-2026'], ['Training in a group over the internet', 'https://arxiv.org/html/2603.08163v2']]
  }
};
