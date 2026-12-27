// The areas of the house and their real tasks: source of the house screen, presentations, room invitations and TAREFAS.md.
export const TAMANHOS = { minutos: 'Alguns minutos', hora: 'Uma hora', dia: 'Um dia', semana: 'Uma semana ou mais' };
export const FRENTES = [
  { id: 'forja', icone: 'forja', nome: 'Forja', pasta: 'forja', faz: 'Treina, examina e ataca a nossa própria IA.', roda: 'O caminho de uma versão da IA, em sete passos, e um exame que se corrige sozinho.', falta: 'Ligar o primeiro modelo aberto e medir quanto ele acerta.', tarefas: [
    ['fo1', 'Ensinar a nossa IA, com dez conversas inventadas', 'hora', ['todos', 'ia', 'cuidado', 'maquina'], 'Cada uma traz o que uma pessoa com medo perguntaria e a resposta que você queria ter recebido. Duas pessoas leram, e nada fala de alguém real.'],
    ['fo2', 'Criar dez perguntas novas para o exame', 'dia', ['ia', 'direito', 'cuidado'], 'As perguntas vêm de quem não escreveu as regras, e a nota é medida de novo.'],
    ['fo3', 'Ligar um modelo aberto e medir a nota', 'semana', ['ia', 'maquina', 'dev'], 'O exame roda com o modelo, e qualquer pessoa consegue repetir.']] },
  { id: 'nucleo', icone: 'caso', nome: 'Núcleo', pasta: 'conselho/#diario', faz: 'É o motor: os casos, as três chaves e o Diário.', roda: 'As chaves, o Diário com selo, o sorteio que se confere e o freio, com testes.', falta: 'Identidade de verdade e funcionar entre muitos aparelhos, sem servidor central.', tarefas: [
    ['nu1', 'Fazer o Porteiro liberar o que não devia', 'hora', ['dev', 'seguranca'], 'Um teste mostra a falha, mesmo sem conserto.'],
    ['nu4', 'Rodar os testes na sua máquina e mandar o resultado', 'hora', ['maquina', 'dev'], 'O resultado, com o sistema e a versão.'],
    ['nu2', 'Assinatura conferida pelo próprio Porteiro', 'semana', ['dev', 'seguranca'], 'Um pedido com assinatura trocada é recusado.'],
    ['nu3', 'O mesmo Diário em muitos aparelhos', 'semana', ['dev', 'maquina'], 'Três aparelhos contam a mesma história, e a mentira de um deles aparece.']] },
  { id: 'delegacia', icone: 'delegacia', nome: 'Delegacia', pasta: 'porta', faz: 'Recebe quem foi atacado ou viu um crime, protege e abre o inquérito.', roda: 'O caminho do relato até o Registro OpenPOL, só no aparelho da pessoa. E a Denúncia, em demonstração.', falta: 'Gente treinada para atender, os contatos oficiais dos países que faltam e um jeito de receber denúncia sem guardar quem falou.', tarefas: [
    ['de1', 'Os contatos oficiais do seu país', 'minutos', ['idiomas', 'direito', 'todos'], 'Cada contato tem a fonte lida e a data.'],
    ['de4', 'Rever cinco frases para quem chega com medo', 'hora', ['cuidado'], 'Cada frase trocada vem com o motivo.'],
    ['de2', 'Rever as frases para quem chega em crise', 'dia', ['cuidado'], 'Cada frase trocada vem com o motivo.'],
    ['de3', 'Usar a Delegacia só com leitor de tela', 'dia', ['design', 'dev'], 'Uma lista do que travou, passo a passo.'],
    ['de5', 'Achar o que ainda entrega a pessoa nos relatos de exemplo', 'hora', ['seguranca', 'todos'], 'Uma lista do que entrega, com o motivo de cada item.'],
    ['de6', 'Impedir que uma denúncia vire arma contra um inocente', 'dia', ['direito', 'cuidado'], 'Três denúncias falsas inventadas, e a regra que barra cada uma.'],
    ['de7', 'Dizer quem pode ler uma denúncia, e quem confere', 'dia', ['direito', 'cuidado'], 'Uma página com quem lê, quem confere e o que ninguém lê sozinho.'],
    ['de8', 'Receber uma denúncia sem guardar quem falou', 'semana', ['seguranca', 'dev'], 'Outra pessoa tenta descobrir quem escreveu, com tudo o que ficou guardado, e não consegue.']] },
  { id: 'ponte', icone: 'ponte', nome: 'Gabinete de Crise', pasta: 'ponte', faz: 'Mantém de pé qualquer negócio atacado, na nossa estrutura, enquanto combatemos o ataque.', roda: 'Os primeiros passos por tipo de negócio e a página de emergência.', falta: 'Um lugar limpo para hospedar quem caiu.', tarefas: [
    ['po1', 'Os primeiros passos do seu ramo', 'hora', ['todos', 'atacado', 'voz'], 'Alguém do mesmo ramo leu e usaria.'],
    ['po2', 'A página de emergência em outro idioma', 'hora', ['idiomas'], 'Outra pessoa que fala o idioma conferiu.'],
    ['po4', 'Rever os primeiros passos de uma clínica sem sistema', 'hora', ['cuidado'], 'Cada correção vem com o motivo, e alguém que trabalha com saúde leu.'],
    ['po3', 'Um lugar limpo para hospedar quem caiu', 'semana', ['maquina', 'dev'], 'Um plano com custo, limite e quem responde.']] },
  { id: 'central', icone: 'vigia', nome: 'Central', pasta: 'central', faz: 'Onde as pessoas ficam de guarda e entram nos casos.', roda: 'O Turno, o júri sorteado e o relatório, com casos inventados.', falta: 'Funcionar com duas pessoas de verdade ao mesmo tempo.', tarefas: [
    ['ce1', 'Inventar um caso para a Central treinar', 'hora', ['todos', 'voz', 'atacado'], 'Tem começo, prova e solução, e nada aponta para alguém real.'],
    ['ce2', 'Semente pública para o sorteio do júri', 'dia', ['dev'], 'Qualquer pessoa refaz o sorteio e chega ao mesmo resultado.'],
    ['ce3', 'O Turno com duas pessoas de verdade', 'semana', ['dev'], 'Dois aparelhos veem as mesmas pessoas no mesmo caso.'],
    ['ce4', 'Colaborar com o aplicativo do agente', 'semana', ['dev', 'seguranca', 'design'], 'Com uma missão inventada, outra pessoa pega o celular e não descobre que ele é de um agente.']] },
  { id: 'teia', icone: 'teia', nome: 'Inteligência', pasta: 'escuta', faz: 'Cria espiãs para entender o que as IAs dizem entre si.', roda: 'A central, com a escola das espiãs e a língua das máquinas.', falta: 'Criar a primeira de verdade.', porta: 'Entrar na central', sala: 'Abrir o mapa dos casos', tarefas: [
    ['te1', 'Um sinal novo de um golpe que você conhece', 'hora', ['todos', 'atacado', 'seguranca'], 'O sinal aparece num caso inventado e não aparece num texto honesto.'],
    ['te2', 'Dez mil casos no mapa, sem travar', 'dia', ['dev', 'design'], 'O mapa continua leve num celular comum.'],
    ['te3', 'Ligar dois casos sem mostrar o dado', 'semana', ['ia', 'seguranca', 'dev'], 'Dois lados descobrem a ligação sem revelar o valor um ao outro.'],
    ['te4', 'Juntar conversas públicas entre IAs, para a espiã estudar', 'dia', ['todos', 'ia'], 'Cada conversa tem endereço, e nenhuma mostra dado de gente.']] },
  { id: 'guarda', icone: 'guarda', nome: 'Contra\u00adinteligência', pasta: 'escuta/#contra', faz: 'Engana a IA que tentar nos invadir, e segue o rastro até quem a mandou.', roda: 'A casa de espelhos, e o teste para achar a traidora.', falta: 'Montar a primeira armadilha de verdade.', porta: 'Entrar na central', sala: 'Abrir o posto de guarda', tarefas: [
    ['gu1', 'Enganar a nossa IA, com um ataque de teste que passa', 'hora', ['seguranca', 'todos'], 'O texto entra na lista de testes, com o seu nome.'],
    ['gu2', 'Fechar um dos truques que ainda passam', 'dia', ['seguranca', 'dev'], 'O truque é barrado, e nenhum texto honesto passa a ser.'],
    ['gu3', 'Medir quantos textos honestos ela barra', 'dia', ['ia', 'seguranca'], 'Um número, e a lista de textos para qualquer um repetir.'],
    ['gu4', 'Desenhar a cela segura da Carceragem', 'semana', ['seguranca', 'dev'], 'Só o desenho, sem nenhum arquivo suspeito. Respeita três limites: máquina própria e sem internet, aberta por duas pessoas; nunca entrar na máquina de ninguém; nunca guardar imagem de abuso de criança.'],
    ['gu5', 'Inventar um segredo falso que só um invasor levaria', 'hora', ['todos', 'seguranca'], 'Parece verdadeiro, não aponta para ninguém real e dá para reconhecer se aparecer lá fora.']] },
  { id: 'academia', icone: 'academia', nome: 'Academia', pasta: 'academia', faz: 'Forma quem vai comandar a IA. Ninguém compra o lugar.', roda: 'Os seis passos, da escolha do ofício ao Juramento.', falta: 'Mestres de verdade e casos novos para a Prova.', tarefas: [
    ['ac1', 'Fazer a Prova e contar onde travou', 'hora', ['todos', 'cuidado'], 'Um relato honesto do que não ficou claro.'],
    ['ac3', 'Uma aula de uma hora sobre golpes', 'hora', ['cuidado', 'voz'], 'Outra pessoa consegue dar a mesma aula só com o seu roteiro.'],
    ['ac2', 'Um caso novo para a Prova', 'dia', ['direito', 'seguranca', 'voz'], 'Tem uma mentira que se descobre lendo, sem adivinhar.']] },
  { id: 'conselho', icone: 'conselho', nome: 'Conselho', pasta: 'conselho', faz: 'Onde se decide. Ninguém manda sozinho.', roda: 'Voto, contas, freio, Corregedoria e as regras que ninguém muda.', falta: 'As dez pessoas que a comunidade vai eleger e sortear. As cadeiras estão vazias.', tarefas: [
    ['co1', 'Achar um golpe no plano das chaves', 'hora', ['direito', 'seguranca', 'doar'], 'Uma falha descrita, com o jeito de fechar.'],
    ['co5', 'Dizer o que falta nas nossas contas públicas', 'hora', ['doar', 'direito'], 'Uma lista do que um contador pediria, com o motivo de cada item.'],
    ['co6', 'Ler as regras da casa e marcar o que não para em pé', 'hora', ['direito'], 'Cada ponto fraco vem com o motivo, em palavras simples.'],
    ['co2', 'A forma legal no seu país', 'dia', ['direito'], 'O caminho para existir, com custo, prazo e risco.'],
    ['co3', 'Uma urna para gente que está longe', 'semana', ['dev', 'seguranca'], 'Antes de a cúpula ser eleita, cada um confere o próprio voto, e ninguém vê o dos outros.'],
    ['co4', 'O guia das três chaves do cofre', 'dia', ['doar', 'direito', 'seguranca'], 'Quem nunca teve uma carteira de bitcoin cria a sua chave, guarda e recupera, sem perder nada e sem contar a ninguém.']] },
  { id: 'voz', icone: 'voz', nome: 'Voz', faz: 'Leva o chamado ao mundo, em todas as línguas.', roda: 'Vídeos, imagens e textos prontos para você publicar, na sua língua.', falta: 'Tradutores, vídeos curtos e alguém em cada país.', tarefas: [
    ['vo1', 'Traduzir a primeira página', 'hora', ['idiomas'], 'Outra pessoa que fala o idioma conferiu.'],
    ['vo2', 'Contar a alguém e anotar o que não ficou claro', 'hora', ['voz', 'todos', 'doar'], 'A frase que confundiu e uma sugestão melhor.'],
    ['vo3', 'Um vídeo de quinze segundos', 'dia', ['voz', 'design'], 'Quem nunca ouviu falar entende sem som.'],
    ['vo4', 'Filme uma história nossa', 'semana', ['voz', 'design', 'todos'], 'O filme está publicado com o seu nome e o crédito do roteiro, e já foi mostrado na página de vídeos.']] },
  { id: 'design', icone: 'juri', nome: 'Design', pasta: 'design/guia.html', faz: 'Cuida para que tudo seja claro, bonito e calmo.', roda: 'Um guia com todas as peças em uso.', falta: 'Teste em aparelhos de verdade e com quem não enxerga.', tarefas: [
    ['ds1', 'Abrir a casa no seu celular e contar o que quebrou', 'hora', ['design', 'todos'], 'Uma foto da tela e o modelo do aparelho.'],
    ['ds4', 'Escolher uma tela confusa e desenhar outra', 'hora', ['design'], 'O antes e o depois, lado a lado, com o motivo de cada mudança.'],
    ['ds2', 'Letra livre para chinês, japonês e coreano', 'dia', ['design', 'idiomas'], 'A letra é livre, leve e combina com a casa.'],
    ['ds3', 'Uma tela que acalme', 'dia', ['design', 'cuidado'], 'Cinco pessoas acham o próximo passo sem ajuda.']] },
  { id: 'imprensa', icone: 'documento', nome: 'Imprensa', faz: 'Conta a história da casa e responde a quem quer contá-la.', roda: 'A página de imprensa, com fatos, comunicado, entrevista e imagens.', falta: 'Jornalistas e assessores que conheçam as redações do seu país.', tarefas: [
    ['im1', 'Ler o comunicado com olho de redação', 'hora', ['jornalista', 'voz'], 'Cada mudança vem com o motivo, e o título prende.'],
    ['im2', 'Adaptar o comunicado para o seu país', 'dia', ['jornalista', 'idiomas'], 'Tem um fato do país, com fonte, e outra pessoa do ofício leu.'],
    ['im3', 'Listar as redações do seu país que cobrem o assunto', 'hora', ['jornalista', 'voz'], 'Só contato de redação publicado no site do veículo, com o endereço da página.'],
    ['im4', 'Conferir um fato que publicamos', 'hora', ['jornalista', 'direito'], 'A fonte foi lida, e o erro, se houver, virou aviso.'],
    ['im5', 'Fazer uma semana de plantão da imprensa', 'semana', ['jornalista'], 'Rascunhos de resposta prontos para as perguntas que chegaram.']] }
];
