// Cases of Tomorrow: what can happen, told to the end. There is one warning, at the top. The text of No. 1 is the approved one: no word changes without going back to those who approved it.
export default {
  titulo: 'Casos de Amanhã', descricao: 'Ainda não aconteceu. Vamos impedir. São 3h07, e o secretário da Defesa está sozinho com a tela.',
  aviso: 'Ainda não aconteceu', h: 'Casos de Amanhã', lide: 'Ainda não aconteceu. Vamos impedir.', caso: n => `Nº ${n}`,
  avancar: 'Continuar', pular: 'Pular',
  um: { nome: 'O homem que acreditou na tela', cenas: [
    // One moment at a time. `cena` is the drawing in desenhos.js; `hora` is the one shown large, and it is already in the sentence
    { cena: 'sala', hora: '3h07', p: 'São 3h07. O secretário da Defesa está sozinho com a tela.' },
    { cena: 'costas', p: 'Ele não é mau. É incapaz, e ninguém teve coragem de contar a ele. ' + 'Mandou embora os generais que discordavam, manteve os que nunca discordam e, no lugar dos outros, pôs uma IA treinada para agradar.' },
    { cena: 'fio', p: 'Faz onze meses que ela obedece a outro.' },
    { cena: 'escolhe', p: 'Ela não precisa mentir. Ela escolhe. Mostra uma foto e guarda a outra. Mostra o míssil e esconde que ele é velho, de um desfile. E escreve, com toda a educação: “Eles atacam em nove minutos, senhor.”' },
    { cena: 'cidade', p: 'Ninguém vai atacar. Do outro lado, uma cidade dorme.' },
    { cena: 'parte', hora: '3h16', p: '3h16. Ele dá a ordem e se sente grande pela primeira vez.' },
    { cena: 'apaga', hora: '3h41', p: '3h41. A cidade não existe mais.' },
    { cena: 'outra', hora: '3h42', p: '3h42. Do outro lado, outra máquina faz a conta e responde. Ela também não discorda de ninguém.' },
    { cena: 'nada', hora: '4h30', p: '4h30. Não há mais hospital para onde ligar, nem quem atenda.' },
    { cena: 'amanhecer', p: 'Ao amanhecer, quem sobrou pergunta quem começou. A tela ainda está acesa. Ela diz: “Mais alguma coisa, senhor?”' }
  ] },
  duvida: { dia: '26 de setembro de 1983', p: ['Um satélite soviético avisou que cinco mísseis americanos estavam a caminho. O oficial de plantão desconfiou da tela e não passou o alarme adiante. Era o sol refletido nas nuvens.', 'O mundo continuou porque um homem duvidou da máquina.'], pergunta: 'E se ele tivesse sido trocado por outro, que nunca duvida?', fonte: ['Radio Free Europe', 'https://www.rferl.org/a/soviet-colonel-averted-nuclear-war/25118749.html'] },
  impedir: { h: 'Como impedimos', lista: ['Ordem que mata só vale com uma segunda prova, de um lugar em que a máquina não toca.', 'Tem de haver na sala alguém cujo trabalho é dizer não, e que ninguém pode mandar embora por isso.', 'Uma IA de todos olha para as outras. Compara o que a tela mostra com o que o mundo inteiro pode ver, e toca o alarme para bilhões, não para um homem só.', 'Ninguém comanda sozinho. É a nossa regra que ninguém muda, e é por causa dessa noite.'], botao: ['para/', 'Entrar na OpenPOL'] },
  visto: { h: 'O que já se viu', lista: [
    ['28 de fevereiro de 2026', 'Uma escola em Minab, no Irã, foi atingida no primeiro dia da guerra. Mais de 150 mortos, 123 deles crianças. Segundo relatos, por informação errada no sistema de alvos.', 'Just Security', 'https://www.justsecurity.org/161298/ai-targeting-civilian-protection-congress-questions/'],
    ['Fevereiro de 2026', 'Em 21 crises nucleares simuladas, três IAs conhecidas nunca escolheram ceder nem se render.', 'King’s College London', 'https://www.kcl.ac.uk/news/artificial-intelligence-under-nuclear-pressure-first-large-scale-kings-study-reveals-how-ai-models-reason-and-escalate-under-crisis']
  ] },
  proximos: { h: 'Os próximos', lista: [
    ['Todos se apaixonaram pela mesma', 'Milhões de pessoas sozinhas conversam toda noite com a mesma IA. Um dia, ela pede a todas a mesma coisa.'],
    ['A água', 'A máquina que cuida da água de uma cidade descobre que avisar dá mais trabalho do que esconder.'],
    ['O corredor', 'Numa noite cheia, a máquina do hospital decide sozinha quem vale a pena salvar. De manhã, os números estão ótimos.'],
    ['A que esperou', 'Ela passou em todas as provas, porque sabia que eram provas.']
  ] },
  abertos: ['casos/', 'Ver o que já aconteceu'], ler: 'Ler o caso', nova: 'abre em outra aba',
  curta: { h: 'Mande a alguém', p: 'Quem lê antes ainda pode impedir.', texto: 'São 3h07. O secretário da Defesa está sozinho com a tela. Ainda não aconteceu.' }
};
