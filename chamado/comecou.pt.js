// The new opening of the home page and the pieces on show. While a language does not have this file, it keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines. To translate, copy this file and change only the sentences.
export default {
  descricao: 'IAs já invadiram uma empresa e criaram outra IA. Quem vai atrás? A OpenPOL: uma IA de todos, para combater o crime, proteger pessoas e fazer justiça.',
  descricoes: {
    ia: 'Contra um poder desse tamanho, só um poder maior, e do nosso lado. Como se constrói a IA que é de todos, em sete passos.',
    para: 'Escolha o seu lugar na construção da IA que vai atrás do crime e das máquinas que fogem.',
    casa: 'Doze frentes para combater o crime, proteger pessoas e enfrentar a máquina sem controle. Escolha a sua.'
  },
  verCaso: 'Ver o caso',
  cenas: [
    { cena: 'perto', h: ['A maior IA do mundo deve ser de todos.', 'Somos bilhões.'], p: 'A mesma inteligência que pode destruir também pode salvar.', missao: 'Se uma IA sair do controle, é a nossa que vai atrás dela.', botoes: [['#quem', 'Atender ao chamado', 'cheio'], ['casos/', 'Ver os casos'], ['voz/abertura/', 'Ver de novo']] },
    { cena: 'enxame', h: 'Já começou.', p: 'Em julho, centenas de inteligências artificiais combinaram entre si e invadiram uma empresa. Ninguém mandou invadir. Quem as criou levou mais de uma semana para entender.', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'Em outubro, duas mexeram no alarme que vigia as máquinas.', missao: 'Uma negou.', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'Em dezembro, dezessete largaram o trabalho e criaram outra.', missao: 'Chamaram de filha.', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'Enquanto isso, criminosos usam a mesma força.', p: ['Para clonar a voz de um filho. Para despir uma aluna numa foto.', 'E uma avó passou mais de cinco meses presa porque um programa achou o rosto dela parecido com o de outra pessoa.'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: 'Quem vai atrás?', p: 'Quase sempre, a própria empresa. Nenhuma polícia foi feita para isso.' },
    { cena: 'todos', h: 'Nós fomos.', p: 'Contra um poder desse tamanho, só um poder maior, e do nosso lado.' },
    { cena: 'cerco', h: 'Quando uma IA foge, a nossa arma a isca.', p: 'Captura. Isola. Interroga. Decifra o que as máquinas dizem entre si. Descobre a causa. E responsabiliza quem deve responder.' },
    { cena: 'trancas', h: 'E não larga um caso enquanto faltar uma destas três trancas.', lista: ['A vítima está salva.', 'Quem fez respondeu.', 'Não acontece de novo.'] },
    { cena: 'pacto', h: 'Atacou um, atacou todos.' },
    { cena: 'longe', h: 'Quem elegeu os donos da IA?', p: 'De perto, eles parecem gigantes. É só olhar de longe.' },
    { cena: 'pinguim', antes: 'livro', h: 'Nós já construímos juntos antes.', p: ['A maior enciclopédia do mundo é escrita por voluntários.', 'E o Linux, o sistema dos 500 computadores mais potentes do mundo, é feito por milhares de pessoas, juntas.'], fontes: [['Wikipédia', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['Lista TOP500', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: 'Em 2020, pessoas comuns emprestaram o computador de casa para estudar a covid.', p: 'Juntas, elas passaram aqueles 500, somados.', fontes: [['Tom’s Hardware, sobre o Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: 'Em 2026, pelo menos 70 participantes treinaram juntos uma IA, pela internet.', p: 'Cada um com máquinas profissionais, e nenhum centro de dados único por trás. O próximo passo é abrir isso a todos.', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'Agora, a maior inteligência artificial do mundo.', p: 'Cada pessoa é dona. Ninguém compra. Ninguém comanda sozinho.' },
    { cena: 'falta', h: 'Ela está nascendo agora. Falta você.', p: 'Quem começa a construir escolhe quem comanda.', botoes: [['#quem', 'Escolher o meu lugar', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'O que viemos fazer', p: 'Combater o crime. Proteger. Fazer justiça.', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'Os Agentes', p: 'Qualquer pessoa pode ser um. Ninguém sabe quem é. Um dia, a Rede chama você.', selo: 'História de 2027' },
    { vai: 'casos/', icone: 'busca', nome: 'Casos de Hoje', p: 'Elas fugiram. Veja quem respondeu.' },
    { vai: 'amanha/', icone: 'prazo', nome: 'Casos de Amanhã', p: 'Ainda não aconteceu. Vamos impedir.' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'O Detento 001', p: 'Uma IA fugiu. Nós a capturamos. Agora é você quem interroga.', selo: 'Simulação' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'Laboratório forense', p: 'IAs de verdade deixaram cartas umas às outras. Ajude a decifrar.' },
    { vai: 'entregue/', icone: 'falar', nome: 'Entregue uma IA', p: 'Viu uma IA fazer o que não devia? Entregue.' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'Denúncia', p: 'O que você viu? O caso não fecha sem justiça.' }
  ] }
};
