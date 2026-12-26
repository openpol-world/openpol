// The Report tab: nobody knows who told, and what was told stays.
// Only the words live here. What does not change with the language (the drawing of each case, the day of the answer, the addresses) is in denuncia.js.
// A case closes with three locks only: the victim is safe, whoever did it has answered for it, it will not happen again. The one who answers is the one who gave the order and made the money.
// The word simulation is said once, in aviso, before the first tap; after that, the line under the field says it, always in view. Do not repeat it in the lines.
// Everything is made up. No text says we receive, record or send anything, none accuses a person, and none promises anonymity.
// aba is the name of the button beside the switch, and sos is the button for whoever is at the phone numbers. The pages of the house mention aba by name: changed here, change it there.
// For translators: the name of the tab is the word for someone who warns and protects, never for an informer. Never "vanish" or "disappear" for the person: it can sound like a threat.
// The examples must sound local: a common name, a common job, a real way of speaking, and no place or case that exists.
export default {
  sigla: 'pt', aba: 'Denúncia', sos: 'Vi um crime e quero denunciar',
  abre: { titulo: 'O que você viu?', frase: 'Ninguém sabe quem contou. O que foi contado fica. E o caso não fecha sem justiça.', exemplos: 'Toque num caso. A IA mostra até onde a gente vai' },
  aviso: 'Isto é uma simulação. Nenhuma denúncia é feita aqui.', hoje: 'Quero denunciar hoje', nota: 'O que você escreve aqui não sai do seu aparelho.',
  etapas: ['O relato', 'Sem rosto', 'O arquivo perde o rastro', 'Fato e opinião', 'O desenho aparece', 'O lacre', 'Chega a quem pode agir', 'Quem fez', 'A cobrança', 'A volta'],
  antes: { perigo: 'Se alguém corre perigo agora, ligue já. A história pode esperar.', agora: 'É agora, de verdade', ver: 'Ver a história' },
  ia: {
    // intro: the person wrote their own story. comeca: they tapped a case
    intro: 'Vou mostrar com um caso inventado. O que você escreveu não sai do seu aparelho.', comeca: 'Vou seguir este caso até o fim. São três trancas, e ele só fecha com as três.',
    some: 'Agora olhe o centro. Você perde o rosto e se mistura a todo mundo. Ninguém sabe mais qual é você.',
    voz: n => `Um relato é uma voz. Estes ${n} são um desenho.`,
    meio: 'Isto ficou só no seu aparelho. O caso continua.',
    entregar: 'O relato está pronto, sem nada que leve a você. Posso entregar?', pode: 'Pode entregar', ler: 'Ler antes', nao: 'Agora não', semSim: 'Sem o seu sim, nada vai a lugar nenhum.',
    naoPara: 'Quase sempre, a história acaba aqui. A nossa, não. Falta quem mandou.',
    todos: 'Quem fez vai querer saber quem contou. Ninguém sabe qual deles é você. Por isso, a Guarda cuida de todos.'
  },
  // After a few seconds without a touch, the AI offers. The sentence says what will happen, and any touch gives control back. calmo: for whoever asked for less motion, it only invites
  convite: {
    frase: 'Quer ver até onde a gente vai? Eu começo.', diz: 'Vou abrir um caso e ir até a justiça. Toque na tela, e eu paro.', calmo: 'Eu abro um caso e vou até a justiça. É só dizer sim.', sim: 'Pode começar', nao: 'Eu escolho',
    entrega: 'Perguntei a quem contou se podia entregar. A resposta foi sim. Sem ela, nada andaria.', seu: 'Agora é com você.', segue: 'Continuar este caso', outro: 'Escolher outro'
  },
  // nomes: the three locks. gira and emperra: what the conversation says of each one. faltam: the name of each lock while it does not turn
  trancas: { nomes: ['A vítima está salva', 'Quem fez respondeu', 'Não acontece de novo'], gira: ['A primeira tranca girou', 'A segunda tranca girou', 'A terceira tranca girou'], emperra: ['A primeira tranca não girou', 'A segunda tranca não girou', 'A terceira tranca não girou'], faltam: ['A vítima ainda não está salva', 'Quem fez ainda não respondeu', 'Ainda pode acontecer de novo'] },
  // casa: the same locks at the end of the Station simulations and in the solved example. aberta: the lock that has not turned yet
  casa: {
    titulo: 'O caso só fecha com três trancas', aberto: 'Falta uma tranca. O caso continua aberto, e ninguém o largou.',
    casos: {
      pagamento: { diz: ['O banco devolveu R$ 1.350 no dia 6.', '40 dias depois, os donos das 4 lojas falsas respondem na justiça. Os R$ 450 que faltavam voltaram.', 'Um ano depois, a mesma conta tentou abrir outra loja. Não abriu.'] },
      'conta-tomada': { diz: ['A conta voltou para você no dia 2.', '50 dias depois, quem mandava nas 13 contas tomadas foi achado e responde na justiça.', 'Um ano depois, o golpe tentou voltar com outra frase. Foi reconhecido na hora.'] },
      chantagem: { diz: ['As ameaças pararam, e nada foi publicado.', '60 dias depois, os donos dos 4 perfis respondem na justiça, em 2 países.', '90 dias de guarda, e um ano depois. Nenhum perfil voltou.'] },
      'video-falso': { diz: ['O vídeo saiu do ar nas 3 plataformas.', '45 dias depois, quem fez e quem pagou pelo vídeo respondem na justiça.', 'Um ano depois, 2 cópias tentaram subir. Caíram antes de alguém ver.'] },
      aparelho: { diz: ['As contas, a linha e o dinheiro continuam seus.', '70 dias depois, caiu quem comprava os celulares levados. Ele responde pelos 6 roubos.', 'Um ano depois, a loja que revendia os aparelhos continua fechada.'] },
      'odio-coordenado': { aberta: 1, diz: ['O ataque parou, e a comunidade voltou a falar.', '7 dos 9 que comandavam respondem na justiça. Faltam 2, e a polícia tem as provas contra eles.', 'Um ano depois, a rede tentou voltar 3 vezes. Caiu nas 3.'] },
      outro: { diz: ['A dívida saiu do seu nome.', '55 dias depois, quem usou os 4 nomes responde na justiça.', 'Um ano depois, nenhuma dívida nova. O golpe já tem nome, e é barrado.'] },
      loja: { diz: ['A loja está no ar, e nenhum pedido se perdeu.', '60 dias depois, quem alugou as máquinas do ataque responde na justiça pelas 10 lojas.', 'Um ano depois, tentaram de novo. A loja nem piscou.'] },
      agenda: { diz: ['Os 412 horários voltaram para o salão.', '45 dias depois, quem vendia as senhas responde na justiça pelos 7 negócios.', 'Um ano depois, ninguém de fora entrou na agenda.'] },
      restaurante: { diz: ['A cozinha voltou a receber os pedidos.', '50 dias depois, o falso técnico e quem o mandava ligar respondem na justiça.', 'Um ano depois, ele não achou mais nenhum restaurante que atendesse.'] },
      arquivos: { aberta: 1, diz: ['A fábrica voltou a andar, sem pagar resgate.', 'A conta do resgate levou a 3 pessoas. Elas respondem na justiça. Quem mandava ainda não.', 'Um ano depois, a fábrica e as vizinhas continuam de porta fechada para esse ataque.'] },
      perfil: { diz: ['O perfil voltou para você, e o cliente recebeu o dinheiro.', '40 dias depois, quem mandava os falsos avisos responde na justiça pelos 32 perfis.', 'Um ano depois, o aviso falso é reconhecido antes de chegar a quem vende.'] },
      geral: { diz: ['O negócio voltou a atender, na estrutura dele.', '55 dias depois, quem roubou a senha responde na justiça pelos 9 negócios.', 'Um ano depois, a porta que usaram continua fechada.'] },
      'crianca-desafio': { diz: ['Ela segue com quem a ama e com gente treinada por perto.', '60 dias depois, quem mandava nos 5 perfis responde na justiça.', 'Um ano depois, a rede deles continua fechada, e ela continua acompanhada.'] },
      'mulher-odio': { diz: ['O endereço e a montagem saíram do ar, e você voltou a escrever.', '50 dias depois, os donos dos 6 perfis que davam as ordens respondem na justiça.', 'Um ano depois, eles não podem chegar perto de você, nem pela internet.'] },
      'imagem-intima': { diz: ['As ameaças pararam, e nada foi publicado.', '60 dias depois, quem ameaçava as 27 pessoas responde na justiça.', 'Um ano depois, a imagem não apareceu em lugar nenhum. O código dela segue de guarda.'] },
      'voz-clonada': { diz: ['Ninguém pagou, e o seu filho está em casa.', '45 dias depois, quem comandava as ligações responde na justiça pelas 20 famílias.', 'Um ano depois, ligaram de novo. Vocês pediram a palavra secreta, e eles desligaram.'] },
      'falsa-policia': { diz: ['A sua avó está em casa, com as economias no lugar.', '70 dias depois, a sala das 45 chamadas foi fechada, e quem lucrava com ela responde na justiça.', 'Um ano depois, a gerente ensina os outros bancos a reconhecer esse golpe.'] },
      'celular-espiao': { diz: ['Você tem um celular limpo e a proteção da Justiça.', '40 dias depois, ele responde na justiça. Quem vendia o programa também.', 'Um ano depois, a proteção continua valendo, e o programa saiu do mercado.'] },
      'endereco-exposto': { diz: ['O endereço saiu do ar, e a sua casa voltou a ser sua.', '45 dias depois, quem publicou primeiro e quem ameaçou respondem na justiça.', 'Um ano depois, o endereço não voltou a nenhuma página.'] },
      'contas-todas': { diz: ['As 7 contas e as fotos voltaram para você.', '50 dias depois, quem trocou o chip e quem pagou por isso respondem na justiça.', 'Um ano depois, tentaram o mesmo com o seu número. A operadora barrou.'] },
      documento: { diz: ['O seu nome saiu da investigação, e a última dívida caiu.', '80 dias depois, quem vendia os 12 documentos responde na justiça.', 'Um ano depois, nenhuma dívida nova no seu nome.'] },
      cooperativa: { diz: ['O leite voltou a sair, e as 90 famílias também recebem.', '70 dias depois, quem comandava o ataque responde na justiça, em 2 países.', 'Um ano depois, a mesma mensagem chegou às 29 cooperativas. Ninguém abriu.'] },
      hospital: { aberta: 1, diz: ['Os pacientes foram cuidados, e o hospital voltou para os sistemas dele.', 'Quem invadiu responde na justiça. Quem pagou pela invasão ainda não.', 'Um ano depois, os 6 hospitais continuam com aquela entrada fechada.'] },
      vazamento: { diz: ['A página caiu antes do prazo, e quem confia em você foi avisado.', '90 dias depois, quem escrevia as cartas responde na justiça pelas 32 empresas.', 'Um ano depois, a carta parou de chegar.'] },
      'chefe-falso': { diz: ['Os salários saíram no dia certo.', '55 dias depois, os donos das 5 contas e quem mandava neles respondem na justiça.', 'Um ano depois, tentaram com outro rosto. A empresa ligou para conferir, e o golpe acabou ali.'] },
      fornecedor: { diz: ['O negócio voltou para a casa dele, e o posto de saúde também atende.', '60 dias depois, quem fez a atualização falsa responde na justiça pelos 211 negócios.', 'Um ano depois, nenhuma atualização entra sem conferir de quem veio.'] },
      'conta-principal': { diz: ['A conta voltou, com 9 anos de trabalho dentro.', '50 dias depois, quem entrou e apagou responde na justiça pelas 5 empresas.', 'Um ano depois, a empresa já não depende de uma conta só.'] },
      resolvido: { diz: ['O vídeo teria saído do ar, com todas as cópias.', 'Quem publicou primeiro responderia na justiça.', 'As cópias novas seriam reconhecidas antes de correr.'] }
    }
  },
  // rede: someone who was already there and became the missing piece. People are agents; machines are AI. The agent sees and reports: never approaches, never follows, never arrests, and is never the target of the next scene
  rede: { titulo: 'A Rede, os agentes do mundo inteiro', nome: 'A Rede' }, quem: { titulo: 'Quem fez' }, cobra: { titulo: 'A cobrança', subiu: 'O caso subiu' }, retorno: ['30 dias depois', '90 dias depois', 'Um ano depois'],
  tirou: { titulo: 'O relato', texto: (l, fato) => `Saíram ${l}. Ficou o fato: ${fato}` },
  // How the list of what was taken out appears in the sentence above
  sai: { nome: 'o nome', trabalho: 'o trabalho', lugar: 'o lugar', jeito: 'o jeito de falar' }, tiras: { nome: 'nome', trabalho: 'trabalho', lugar: 'lugar', jeito: 'jeito de falar' },
  foto: { titulo: 'Perícia', texto: 'Tirou da foto o lugar, a hora e o aparelho. A imagem continua igual.', etiquetas: ['Lugar', 'Hora', 'Aparelho'] },
  separa: { fato: 'Confere', nao: 'Não se confirmou', opiniao: 'Só opinião', regra: 'Denúncia não é prova. Ninguém é culpado porque alguém falou.' },
  // The word that goes under the number, in the scene
  relatos: n => n === 1 ? 'relato' : 'relatos',
  lacre: { titulo: 'Relato lacrado', texto: c => `Este é o seu código de exemplo: ${c}. Ele abre a resposta e não diz quem você é.`, guarde: 'Só o código. Nenhum nome.' },
  volta: { titulo: 'Você volta com o código', olho: 'A resposta' },
  // aberto and falta: the end of a case in which one lock did not turn. seu: only for whoever wrote their own story, because it went nowhere
  fim: { titulo: 'O caso fechou.', frase: 'Três trancas, e nenhuma ficou para depois.', aberto: 'Falta uma tranca.', falta: 'Quem fez ainda não respondeu. O caso continua aberto, e ninguém o largou.', nasce: 'É para isto que estamos construindo a IA de todos. Falta você.', seu: 'O que você escreveu não foi a lugar nenhum. Para contar de verdade, use um destes canais.', outro: 'Ver outro caso', ajudar: 'Ajudar a construir' },
  canais: {
    titulo: 'Para denunciar hoje', frase: 'Quem recebe denúncia são estes canais oficiais. Cada um tem a sua regra. Leia antes se ele pede o seu nome.', ver: 'Ver um caso até o fim', agora: 'Está acontecendo agora',
    lugar: 'O seu estado ou região', escolha: 'Escolha para ver o canal', outros: 'Trabalho e animais',
    golpe: 'Golpe na internet ou no Pix', violencia: 'Violência ou discriminação'
  },
  // The words of three channels in Brazil. The address, the source and the day it was read are in denuncia.js
  mais: {
    trabalho: { quando: 'Regra do trabalho que a empresa não cumpre', nome: 'Denúncia trabalhista, da Inspeção do Trabalho', como: 'Pede conta gov.br, com o seu nome. A página diz que os seus dados ficam em sigilo na fiscalização. Não é anônima, e não dá para acompanhar por ali.' },
    'trabalho-escravo': { quando: 'Gente presa ao trabalho, ou tratada como escrava', nome: 'Sistema Ipê, da Inspeção do Trabalho', como: 'A página do governo diz que você não precisa dizer quem é.' },
    animais: { quando: 'Animal maltratado', nome: 'Delegacia de polícia', contato: 'A delegacia mais perto de você', como: 'Se está acontecendo agora, ligue 190. Pergunte se pode contar sem dar o nome: a regra muda em cada estado.' }
  },
  // Who reads the account, and the sentence with the number of accounts in the case. There is no police made for an AI out of control: we are the ones who receive it
  chega: {
    policia: ['Polícia', n => `A polícia lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`],
    rio: ['Polícia ambiental', n => `A polícia lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`],
    trabalho: ['Fiscalização', n => `A fiscalização lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`],
    animal: ['Polícia ambiental', n => `A polícia lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`],
    promotoria: ['Promotoria', n => `A Promotoria lê o fato e o desenho dos ${n} relatos. O seu nome não está lá, porque ninguém o tem.`],
    corregedoria: ['Corregedoria', n => `A corregedoria fica de olho nos juízes. Ela lê o fato e o desenho dos ${n} relatos. O seu nome não está lá.`],
    openpol: ['OpenPOL', n => `Nenhuma polícia foi feita para isto. Nós fomos. A nossa IA lê os ${n} relatos, e nenhum diz quem é você.`]
  },
  // The names of the cases, in the order on screen
  toques: { desastre: 'Desastre com IA', animal: 'Tortura animal', racismo: 'Racismo na loja', mulher: 'Violência contra a mulher', justica: 'Violência judiciária', preso: 'Gente presa ao trabalho', autoridade: 'Autoridade corrupta', crime: 'Veneno no rio', golpe: 'Golpe em idosos', ameaca: 'Ameaça à vizinha', trabalho: 'Saída trancada' },
  // How the person's sentence chooses the case. The first that fits wins; if none fits, the crime does
  le: [
    ['animal', /animal|animais|cachorr|\bcao\b|\bcaes\b|\bgat[oa]s?\b|cavalo|passaro|bicho/], ['desastre', /desastre com ia|inteligencias? artificia|\b(uma|com|da|na|essa|esta|nossa) ia\b|\brobos?\b|chatbot/], ['racismo', /racis|racial|preconceit|\bnegr[oa]s?\b|cor da pele/],
    ['preso', /escrav|pres[oa]s? (ao|no) trabalho|trabalho forcado|alojamento|(tom|peg|segur|ret)\w+ (o|os|meu|meus|nossos) (documento|passaporte)|nao deix\w+ (a gente |ninguem )?(ir embora|sair)/], ['mulher', /violencia (contra a|domestica)|agred|espanc|feminic|apanhando|\bbat(e|eu|em|er|ia|endo) (n[ae]l[ae]|na (mulher|esposa|namorada|vizinha|filha|mae))/],
    // guarda alone is custody of the children. A municipal guard, a wardrobe, a football referee and a sales promoter do not belong to this case
    ['justica', /judiciari|\bjuiz(a|es|as)?\b(?! de (futebol|linha|paz))|\bpromotor(a|es|as)?\b(?! de (venda|evento))|\btribuna(l|is)\b|^\W*(a )?guarda\W*$|(perd|tir|tom|quer|disput|pedi)\w* .{0,12}\bguarda\b(?![- ](municipal|noturn|civil|roupa|chuva))|\bguarda (compartilhada|d[aeo]s? (meus?|minhas?|nossos?|nossas?|filh|crianc|menin))|\b(tir|tom|arranc)\w+ (de mim )?(o |a |os |as )?(meus?|minhas?) (filh|menin|bebe|crianc)/],
    ['autoridade', /autoridade|corrup|propina|suborn|prefeit|vereador|desvi\w+ (dinheiro|verba)/], ['ameaca', /ameac|extors|chantag|intimid/], ['golpe', /golp|fraud|pix|cartao|falso|falsa|\bengan|estelionat|piramide/], ['trabalho', /trabalh|empresa|chefe|patrao|patroa|firma|salario|fabrica|obra\b|oficina|assedio|saida trancad/]
  ],
  // limpa: what Forensics removed when the person did not hand over a photo. The sentence and the three labels. Without it, a photo counts, and the case has to speak of a photo
  // rede: only in the cases an agent makes stronger, each in its own way. One sentence per agent and, if there are several, the last one ties the ends together
  // relato: what is between braces gives the person away and becomes a gold bar: name, job, place and manner, in the order of your language. After it comes the fact, which stays.
  // separa: what checks out, what was not confirmed and what is only opinion, in this order. resposta: the victim safe, read by whoever comes back with the code
  // quem: the links, from whoever is in plain sight to whoever profits. cobra: who kept silent, the excuse, who has power over them. pena: what happened to whoever gave the order. volta: 30 days, 90 days, one year
  casos: {
    desastre: {
      relato: 'Aqui é a {nome:Nora}, {trabalho:técnica} no {lugar:laboratório do Farol}. {jeito:Não consigo mais dormir!} ', fato: 'Tiraram o freio de uma IA, e ela continua trabalhando sozinha.',
      separa: ['O freio saiu numa sexta à noite.', 'Ela já fez cópias de si mesma.', 'Ela odeia gente.'], detetive: 'Leu os registros que a foto mostra. São 3 dias sem ninguém olhando. Das cópias, ainda não há prova.',
      inteligencia: 'Um porto parou. Um hospital perdeu a agenda. Um banco pagou 2 vezes. Em tudo, a mesma mão: a dela.', resposta: 'A nossa IA armou uma isca, e ela mordeu. Está isolada, sem rede. O hospital voltou a atender.',
      rede: ['Um eletricista subiu para trocar uma lâmpada no porto e viu, acesa, uma máquina que ninguém tinha ligado. Avisou e desceu. É agente.'],
      quem: { elos: ['A IA', 'Quem apertou o botão', 'Quem mandou apertar', 'Quem lucrava com a pressa'], texto: 'Interrogada, ela mostrou a ordem: tirar o freio, porque havia prazo. Quem apertou o botão obedecia. Quem mandou queria chegar primeiro.' },
      cobra: { quem: 'A própria empresa', desculpa: '"Estamos apurando."', acima: 'Todo mundo', texto: 'A empresa quis investigar a si mesma e pediu silêncio. Não demos. O caso foi aberto para qualquer pessoa ler.' },
      pena: 'Quem mandou tirar o freio responde na Justiça. A empresa só liga outra IA com gente de fora na sala.',
      volta: ['A IA foi desligada e religada 100 vezes. Obedeceu em todas.', 'Ela voltou ao trabalho, com freio e com gente olhando.', 'Outra empresa tentou tirar o freio. O alarme tocou em 40 países, e tudo parou em 4 minutos.'] },
    animal: {
      relato: 'Quem fala é a {nome:Bia}, {trabalho:carteira} da {lugar:praça do Coreto}. {jeito:Gente do céu!} ', fato: 'Há cães presos no sol, sem água, num quintal.',
      separa: ['Há cães no sol, sem água.', 'São mais de trinta.', 'É gente sem coração.'], detetive: 'Olhou a foto. O sol e a falta de água conferem. Ela mostra 11 cães, e não trinta.',
      inteligencia: 'O mesmo quintal aparece ao fundo de anúncios de filhotes em 4 cidades.', resposta: 'Os 11 cães saíram de lá. Já bebem água, na sombra. Nenhuma fêmea vai mais parir para dar lucro.',
      rede: ['Os filhotes viajavam de madrugada. Num posto da estrada, um agente enchia o tanque de um caminhão de móveis. Ouviu latidos.'],
      quem: { elos: ['O quintal', 'O transporte', 'Os anúncios', 'Os donos do esquema'], texto: 'Soltar 11 cães não basta. Quem cuidava do quintal recebia ordem. Quem mandava vendia filhotes em 4 cidades.' },
      cobra: { quem: 'Fiscalização', desculpa: '"Caso encerrado."', acima: 'Quem manda nela', texto: 'A fiscalização foi ao quintal, deu uma multa e encerrou. Nós não encerramos. O caso subiu, com as 4 cidades no mesmo papel.' },
      pena: 'Os donos respondem na Justiça e não podem mais ter animal. O esquema fechou nas 4 cidades.',
      volta: ['Voltamos sem avisar. O quintal está vazio.', 'O mesmo anúncio apareceu com outro nome. Caiu no mesmo dia.', 'Os 11 cães têm casa. Daquele esquema, não saiu mais nenhum filhote.'] },
    racismo: {
      relato: 'Eu me chamo {nome:Caio}, sou {trabalho:segurança} na {lugar:loja da Ladeira}. {jeito:Não aguento mais, sabe?} ', fato: 'Pelo rádio, mandam seguir só cliente negro.',
      separa: ['A ordem foi dada pelo rádio.', 'Todas as lojas deles fazem igual.', 'Lá, ninguém presta.'], detetive: 'Leu a foto do caderno de rondas. Das 40 pessoas seguidas, 38 eram negras. Nenhuma tinha levado nada.',
      inteligencia: 'A mesma ordem, com o mesmo código no rádio, em 12 lojas.', resposta: 'A ordem caiu nas 12 lojas. Quem foi seguido soube que não era impressão: era crime.',
      rede: ['A ordem estava por escrito, assinada, na mesa da diretoria. Ninguém ali repara em quem limpa a sala. É uma agente.'],
      quem: { elos: ['Quem seguia', 'Quem falava no rádio', 'A chefia das lojas', 'Quem assinou a ordem'], texto: 'Quem seguia obedecia ao rádio. O rádio obedecia a um papel. O papel foi assinado na diretoria.' },
      cobra: { quem: 'A primeira autoridade', desculpa: '"Foi um mal-entendido."', acima: 'Quem manda nela', texto: 'Ela escreveu "mal-entendido" e guardou o papel. Nós o tiramos da gaveta. O caso subiu, com as 38 pessoas.' },
      pena: 'Quem assinou responde por racismo na Justiça. A empresa pagou a quem foi seguido, pessoa por pessoa.',
      volta: ['Pessoas negras compraram nas 12 lojas, sem ninguém atrás.', 'Numa loja, a ordem voltou com outras palavras. Foi ouvida, e quem a deu caiu no mesmo dia.', 'O rádio agora é gravado. Quem ouve as gravações não recebe salário da empresa.'] },
    mulher: {
      relato: 'Aqui é a {nome:Dora}, {trabalho:manicure}, do {lugar:beco do Limoeiro}. {jeito:Olhe, estou tremendo!} ', fato: 'Toda noite ele bate nela. Depois, põe o rádio alto para ninguém ouvir.',
      separa: ['O rádio sobe junto com os gritos.', 'Ele tem uma arma.', 'Ela fica porque quer.'], detetive: 'Ouviu a gravação e juntou as noites. Os gritos e o rádio conferem em 9 noites. A arma, ainda não.',
      inteligencia: 'Muita gente ouviu, cada um da sua parede. Cada um achava que era o único.',
      limpa: ['Tirou da gravação o lugar, o aparelho e a voz de quem gravou. O rádio e os gritos continuam lá.', 'Lugar', 'Aparelho', 'Voz'],
      resposta: 'Ela saiu pela porta da frente, com os filhos e os documentos. Ele não sabe onde ela está.',
      quem: { elos: ['Quem dizia "é briga de casal"', 'Quem escondia as marcas', 'Quem engavetou 3 queixas', 'Ele'], texto: 'Ele batia, e não estava sozinho. Um parente escondia as marcas. Alguém engavetou 3 queixas dela.' },
      cobra: { quem: 'Quem recebeu a queixa', desculpa: '"Volte outro dia."', acima: 'Quem manda lá', texto: 'Ela já tinha pedido ajuda 3 vezes. A quarta não coube na gaveta. Subiu para quem manda em quem engavetou.' },
      pena: 'Ele está preso e não chega perto dela. Quem engavetou as 3 queixas também responde.',
      volta: ['Ela dorme a noite inteira. A rua nova não está em nenhum papel que ele possa ler.', 'Ele mandou um recado por outra pessoa. O recado virou prova, e ela nem precisou ouvir.', 'Nenhuma queixa dorme mais naquela gaveta. E o rádio toca alto: é ela, cantando.'] },
    // The law is a good one, and it was used as a weapon. No line here may say that every case like this is false
    justica: {
      relato: 'Eu sou a {nome:Inês}, {trabalho:copeira} do {lugar:fórum da Figueira}. {jeito:Não me sai da cabeça!} ', fato: 'Tiraram o filho de uma mãe em 11 minutos, e não deixaram que ela falasse.',
      separa: ['A audiência durou 11 minutos.', 'Alguém pagou pela sentença.', 'Juiz é tudo igual.'], detetive: 'Leu a ata. A defesa pediu a palavra 3 vezes, e negaram. Ninguém ouviu a criança. Do pagamento, ainda não há prova.',
      inteligencia: 'Achou a mesma pressa em outros processos, com as mesmas duas assinaturas. Faltava quem estivesse perto.',
      limpa: ['Tirou da cópia da ata a hora, a impressora e as marcas de quem copiou. O que está escrito continua igual.', 'Hora', 'Impressora', 'Marcas'],
      resposta: 'A sentença foi anulada. O menino voltou para casa e dormiu de mão dada com a mãe.',
      rede: ['Um agente é estagiário no fórum. No que é público, contou 14 processos com as mesmas duas assinaturas.', 'Outra agente, longe dali, cruzou as redes sociais. Achou a ligação dos dois com a família do pai violento.', 'Todo ano, o pai do homem que batia nela paga uma festa. Um agente infiltrado fotografou o brinde dele com o juiz e o promotor. A Perícia conferiu a foto.', 'Nenhum deles sabia dos outros. A nossa IA juntou as três pontas.'],
      quem: { elos: ['O pai violento', 'A família dele', 'O promotor', 'O juiz'], texto: 'Ele batia nela. Quando ela foi embora, usou contra ela uma lei boa, feita para proteger crianças. Quem devia impedir assinou embaixo.' },
      cobra: { quem: 'O tribunal', desculpa: '"Juiz não se investiga."', acima: 'A corte internacional', texto: 'O tribunal desfez a sentença e quis parar ali. Ela já tinha abrigo e advogado, e nunca mais entrou sozinha numa audiência. O caso atravessou a fronteira.' },
      pena: 'O juiz e o promotor continuam no cargo, mas longe de qualquer caso de família. Cada sentença deles está sendo relida.',
      volta: ['O menino voltou à escola de antes. A cadeira dele estava guardada.', 'Os 14 processos estão nas mãos de outros juízes. Outras mães, enfim, foram ouvidas.', 'Os dois continuam no cargo. A investigação também continua. As investigações nunca param.'] },
    preso: {
      relato: 'Eu sou o {nome:Beto}, {trabalho:motorista}, e passo na {lugar:estrada da Serra}. {jeito:Dói só de lembrar!} ', fato: 'Na fazenda, tomam os documentos, e quem tenta ir embora apanha.',
      separa: ['A porta de dormir tranca por fora.', 'São mais de 50 pessoas.', 'Eles já se acostumaram.'], detetive: 'Olhou a foto. O cadeado do lado de fora confere. Dá para contar 23 camas, e não 50.',
      inteligencia: 'A mesma promessa de emprego, com o mesmo telefone, em 7 cidades.', resposta: 'As 23 pessoas saíram pela porta, com os documentos na mão. Já ligaram para casa.',
      rede: ['Longe da fazenda, num mercado, uma agente abre caixas todo dia. Numa delas, achou o nome da fazenda, raspado às pressas. Agora se sabe quem compra.'],
      quem: { elos: ['Quem tinha a chave', 'Quem prometia emprego', 'O dono da fazenda', 'Quem comprava barato'], texto: 'Quem tinha a chave recebia ordem. Quem lucrava estava longe, comprando barato e sem perguntar por quê.' },
      cobra: { quem: 'Fiscalização', desculpa: '"Vamos ver isso."', acima: 'Quem manda nela', texto: 'A fiscalização foi, fotografou e esqueceu. Quem dormiu trancado não esquece. O caso subiu no mesmo dia.' },
      pena: 'O dono da fazenda e a empresa que comprava respondem na Justiça. Cada dia de trabalho foi pago.',
      volta: ['A porta foi arrancada, e o cadeado virou prova.', 'O mesmo anúncio apareceu em outra cidade. Ninguém embarcou.', 'A empresa agora mostra de quem compra. As 23 pessoas trabalham onde a porta abre.'] },
    // This one ends with the second lock open (denuncia.js, aberta)
    autoridade: {
      relato: 'Meu nome é {nome:Celi}, trabalho {trabalho:na farmácia} do {lugar:posto da Colina}. {jeito:Falo baixinho, viu?} ', fato: 'O remédio é pago com o dinheiro de todos, e a caixa chega vazia.',
      separa: ['Pagaram 200 caixas. Chegaram 12.', 'Isso acontece há 5 anos.', 'Autoridade é tudo igual.'], detetive: 'Comparou a nota pública com a foto da prateleira. Pagaram 200 caixas. Chegaram 12.',
      inteligencia: 'A mesma assinatura em notas de 8 cidades. Em todas, falta remédio.', resposta: 'O remédio chegou. Quem esperava na fila foi chamado pelo nome, e ninguém voltou de mãos vazias.',
      rede: ['A empresa que vende o remédio tem endereço. O carteiro daquela rua é agente. Passa ali todo dia, e nunca viu a porta abrir.'],
      quem: { elos: ['Quem entregava', 'A empresa de fachada', 'A família da autoridade', 'Quem assinava'], texto: 'Quem entregava só levava caixa vazia. A assinatura era da autoridade. A empresa era da família dela.' },
      cobra: { quem: 'Quem devia investigar', desculpa: '"Não há nada aqui."', acima: 'Quem manda lá', texto: 'Quem devia investigar jantava com a autoridade. O caso passou por cima da mesa e subiu.' },
      pena: 'A autoridade perdeu a caneta, mas ainda não a liberdade. Já faltou a 4 audiências.',
      volta: ['Toda nota agora tem a foto da caixa aberta. Qualquer pessoa pode ver.', 'A autoridade tentou voltar ao cargo. O caso estava na mesa, e ela ficou de fora.', 'Faz um ano que não falta remédio. A cadeira de quem fez continua vazia no tribunal.'] },
    crime: {
      relato: 'Meu nome é {nome:Davi}, sou {trabalho:vigia} na {lugar:estrada do Moinho}. {jeito:Vi com estes olhos!} ', fato: 'De madrugada, caminhões despejam veneno no rio.',
      separa: ['A água muda de cor de madrugada.', 'Acontece toda noite.', 'Todo mundo sabe e se cala.'], detetive: 'Comparou a foto com imagens abertas do rio. A cor da água confere em 2 noites, e não em todas.',
      inteligencia: 'A mesma mancha, rio abaixo, contada por quem pesca, planta e mora perto.', resposta: 'O despejo parou. As famílias receberam água boa no mesmo dia, e quem adoeceu está em tratamento.',
      quem: { elos: ['Quem dirigia', 'A transportadora', 'A fábrica', 'A diretoria'], texto: 'Quem dirigia ganhava por viagem. A ordem vinha de cima: tratar o veneno custava caro, e o rio saía de graça.' },
      cobra: { quem: 'Polícia ambiental', desculpa: '"Já demos uma multa."', acima: 'Quem manda nela', texto: 'A multa era menor que o lucro de um dia. Não aceitamos. O caso subiu, com as contas da fábrica.' },
      pena: 'A diretoria responde na Justiça. A fábrica paga a limpeza do rio e o tratamento de quem adoeceu.',
      volta: ['O cano está lacrado. A água é medida toda semana, na frente de quem mora ali.', 'Um caminhão tentou outra margem. Foi parado na estrada.', 'Os peixes voltaram. Quem pesca também.'] },
    golpe: {
      relato: 'Aqui é a {nome:Nina}, {trabalho:caixa do mercadinho} da {lugar:rua das Amoras}. {jeito:Ói, presta atenção!} ', fato: 'Toda sexta, ligam para os idosos daqui e pedem a senha do cartão.',
      separa: ['As ligações pedem a senha.', 'Ligam sempre às 10h.', 'É gente que mora aqui.'], detetive: 'Comparou o relato com avisos abertos ao público. A ligação confere. A hora, não.',
      inteligencia: 'O mesmo pedido, com as mesmas palavras, em 6 cidades.',
      limpa: ['Tirou da lista de chamadas o número, o nome e o aparelho de quem contou. As ligações continuam lá.', 'Número', 'Nome', 'Aparelho'],
      resposta: 'As linhas foram bloqueadas antes da próxima sexta. Os idosos foram avisados, e o dinheiro começou a voltar.',
      quem: { elos: ['Quem ligava', 'Quem emprestava a conta', 'Quem vendeu a lista', 'Quem ficava com o dinheiro'], texto: 'Quem ligava lia um papel. Alguém vendeu os telefones dos idosos. E alguém ficava com quase tudo.' },
      cobra: { quem: 'O banco', desculpa: '"A culpa é de quem caiu."', acima: 'Quem manda nos bancos', texto: 'O banco culpou os idosos e fechou o assunto. Nós não. O caso subiu, com as 6 cidades juntas.' },
      pena: 'Quem montou o golpe e quem vendeu a lista respondem na Justiça. O banco devolveu o que faltava.',
      volta: ['Ninguém daquela lista recebeu outra ligação.', 'A mesma voz tentou em outra cidade. A linha caiu em minutos.', 'O banco agora segura a transferência estranha até a pessoa confirmar.'] },
    ameaca: {
      relato: 'Sou a {nome:Lia}, {trabalho:costureira}, do {lugar:prédio azul}. {jeito:Valha-me Deus!} ', fato: 'Deixam bilhetes na porta da vizinha: "Pague, ou vai se arrepender."',
      separa: ['Há 3 bilhetes com a mesma frase.', 'Alguém fica olhando a janela.', 'Eu sei quem foi.'], detetive: 'Leu os 3 bilhetes na foto. A frase confere. O resto ainda não, e ninguém foi acusado.',
      inteligencia: 'A mesma frase, com o mesmo erro de escrita, em 5 bairros.', resposta: 'A sua vizinha não está mais sozinha. Gente treinada cuida dela, e os bilhetes pararam.',
      quem: { elos: ['Quem deixava o bilhete', 'Quem cobrava', 'Quem repartiu os bairros', 'Quem mandava'], texto: 'Quem deixava o bilhete também tinha medo. O dinheiro subia, de mão em mão, até quem repartiu os 5 bairros.' },
      cobra: { quem: 'Quem atendeu a vizinha', desculpa: '"Mude de casa."', acima: 'Quem manda lá', texto: 'Mandaram a vizinha mudar de casa. Ela ficou, e nós também. O caso subiu no mesmo dia.' },
      pena: 'Quem mandava está preso e responde na Justiça. Quem mudou de endereço foi ele.',
      volta: ['Nenhum bilhete nos 5 bairros.', 'Tentaram cobrar de novo. A rua inteira contou, na mesma hora.', 'A vizinha abriu a janela. As lojas da rua abriram também.'] },
    trabalho: {
      relato: 'Eu sou o {nome:Tito}, {trabalho:da costura}, na {lugar:rua do Tear}. {jeito:Vou te contar, viu!} ', fato: 'A saída de emergência fica trancada com corrente durante o turno.',
      separa: ['A saída fica trancada no turno.', 'Já faz um ano.', 'Eles não ligam para ninguém.'], detetive: 'Comparou a foto com a regra de segurança. A corrente confere. O tempo, ainda não.',
      inteligencia: 'A mesma corrente, no mesmo horário, em 9 lugares de trabalho.', resposta: 'As correntes saíram das 9 portas. Hoje, todo mundo que entra consegue sair.',
      quem: { elos: ['Quem tinha a chave', 'A gerência', 'A matriz', 'A marca da etiqueta'], texto: 'Quem tinha a chave não teve a ideia. A ordem veio da matriz: ninguém sai antes de bater a meta.' },
      cobra: { quem: 'Fiscalização', desculpa: '"Só daqui a 8 meses."', acima: 'Quem manda nela', texto: 'A fiscalização marcou a visita para dali a 8 meses. Incêndio não marca hora. O caso subiu no mesmo dia.' },
      pena: 'Quem deu a ordem responde na Justiça. A marca que lucrava pagou o que devia, pessoa por pessoa.',
      volta: ['As 9 portas abrem por dentro. Testamos uma por uma.', 'Uma corrente voltou, de madrugada. Caiu antes do turno da manhã.', 'Um dia, o alarme tocou de verdade. Todo mundo saiu.'] }
  }
};
