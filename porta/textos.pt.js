// Everything the Station says (the folder is still called porta). Short sentences, one idea at a time, no blame, no rush and no promises.
import { LINGUA } from '../idiomas/tr.js';
export const data = d => new Date(d).toLocaleDateString(LINGUA);
export const dataHora = d => new Date(d).toLocaleString(LINGUA, { dateStyle: 'short', timeStyle: 'short' });
const corpo = (bo, falta) => [...bo.dados.map(([k, v, vago]) => `${k}: ${v || (falta ? vago : T.boletim.semDado)}`), ...bo.secoes.flatMap(([t, l]) => ['', t.toUpperCase(), ...l])];

export const CARIMBO = Object.freeze({ pt: 'DEMONSTRAÇÃO. Ninguém recebeu este registro. Sem valor.', en: 'DEMO. Nobody received this record. It has no value.' });
const carimbar = (linhas, c) => c ? [c.pt, c.en, '', ...linhas, '', c.pt, c.en] : linhas;

// Fixed texts that go into the case and the Log. None receives a word written by the person.
export const FATOS = {
  voce: 'Você', relogio: 'Relógio', quemFoiAtacado: 'Quem foi atacado',
  abriu: 'Criou o Registro OpenPOL. Ele abriu este Inquérito Digital.',
  completouBO: 'Completou o Registro OpenPOL.', fezOficial: 'Contou que fez também o B.O. da polícia.',
  fezPasso: n => `Fez o passo ${n} dos primeiros minutos.`,
  guardouProva: nome => `Guardou ${nome}.`,
  marcouPrazo: (quem, dias) => `${quem}: ${dias === 1 ? '1 dia' : `${dias} dias`} para responder.`,
  prazoPerdido: quem => `${quem}: o prazo passou sem resposta anotada.`,
  respondeu: quem => `${quem}: respondeu.`, naoRespondeu: quem => `${quem}: não respondeu.`,
  assinou: 'Leu e assinou o pedido.', voltou: 'Voltou a acontecer.',
  abriuAnotacoes: 'Abriu as anotações com a frase.', levouFechado: 'Levou o arquivo fechado.', levouAberto: 'Levou o arquivo de leitura.',
  pessoaExemplo: { nome: 'Pessoa de Exemplo', contato: 'exemplo@example.invalid', palavras: 'Acordei com mensagens sobre um vídeo que eu nunca gravei.' },
  boletimExemplo: dia => ({ dia, hora: '', onde: 'Três plataformas de vídeo', fatos: 'Recebi mensagens de conhecidos sobre um vídeo com o meu rosto. Eu nunca gravei esse vídeo. Ele está em três plataformas.', prejuizo: '', autor: 'Só o nome do perfil que publicou primeiro. Não sei quem é a pessoa.' }),
  detalheExemplo: 'Já pedi a retirada pelo formulário de vocês e não recebi resposta.',
  diarioExemplo: (c, resolvido) => resolvido
    ? [[1, 'Você', 'Criou o Registro OpenPOL.'], [1, 'Detetive (IA)', 'Leu o endereço da publicação.'], [c.dia, 'Você', 'Confirmou a solução.']]
    : [[1, 'Você', 'Criou o Registro OpenPOL.'], [1, 'Detetive (IA)', 'Leu o endereço das publicações.'], [c.prazos[0].ate, 'Relógio', 'Registrou que a plataforma perdeu o prazo.'], [c.dia - 1, 'Sentinela S-0417', 'Leu uma frase do recurso, sem o seu nome, para traduzir.'], [c.dia, 'Vigia (IA)', 'Ligou uma conta igual em outro país.']],
  pedido: ({ destino, detalhe, relato, aberto, provas, nome, contato }) => [
    `Para: ${destino.nome}`, '', relato, `Anotei este fato em ${data(aberto)}.`, ...(detalhe ? ['', detalhe] : []), '',
    `Peço que ${destino.pedido}.`, 'Peço a resposta por escrito, com número de protocolo.', '',
    provas.length ? `Provas guardadas: ${provas.length}. Posso apresentar cada uma, se for preciso.` : 'As provas estão guardadas comigo.', '',
    nome || '(seu nome)', contato || '(como responder a você)'].join('\n'),
  // The OpenPOL Record is ours, made at once, with a number. Never abbreviate it: in some places that names the police record. Nothing is made up.
  bo: ({ numero, quando, b, relato, nome, contato, provas, prazos }) => ({
    carimbo: String(numero).startsWith('DEMO-') ? CARIMBO : null,
    titulo: 'Registro OpenPOL', numero: `Registro nº ${numero}`, registrado: `Registrado em ${dataHora(quando)}`,
    dados: [['Quem relata', nome, '(seu nome)'], ['Contato', contato, '(telefone ou e-mail)'], ['Quando foi', `${b.dia ? b.dia.split('-').reverse().join('/') : 'não sei o dia exato'}${b.hora ? `, por volta das ${b.hora}` : ''}`], ['Onde', b.onde, 'não informado']],
    secoes: [['O que aconteceu', [relato, b.fatos]], ['Prejuízo', [b.prejuizo]], ['O que sei de quem fez', [b.autor || 'Não sei quem fez.']],
      ['Provas que guardei', provas.length ? provas.map((p, n) => `${n + 1}. ${p.nome}, anotação de ${dataHora(p.quando)}.${p.nota ? ` ${p.nota}` : ''}`) : ['Nenhuma anotada até agora.']],
      ['A quem já pedi resposta', prazos.map(p => `${p.quem}: ${p.estado === 'respondido' ? 'já respondeu' : p.estado === 'perdido' ? `não respondeu até ${p.ate}` : `espero resposta até ${p.ate}`}.`)]].map(([t, l]) => [t, l.filter(Boolean)]).filter(([, l]) => l.length),
    pe: 'Documento da OpenPOL, a polícia digital da comunidade. Não é oficial e não substitui o B.O. da polícia.'
  }),
  boTexto: bo => carimbar([bo.titulo.toUpperCase(), bo.numero, bo.registrado, '', ...corpo(bo), '', bo.pe], bo.carimbo).join('\n'),
  boArquivo: ({ texto, selo, carimbo }) => [texto, '', 'Selo deste texto (SHA-256). Se uma letra mudar, o selo muda.', selo, ...(carimbo ? ['', carimbo.pt, carimbo.en] : [])].join('\n').replaceAll('\n', '\r\n'),
  paraPolicia: bo => ['RELATO DOS FATOS', '', ...corpo(bo, true), '', 'Peço o registro destes fatos, o número do boletim e uma cópia. Posso apresentar as provas.'].join('\n'),
  arquivo: ({ i, provas }) => {
    const c = i.caso, r = i.reservado, l = ['MEU INQUÉRITO DIGITAL', 'Anotações de quem foi atacado. Não é inquérito policial.', `Arquivo feito em ${dataHora(new Date())}.`, '',
      `Aberto em: ${data(i.abertoEm)} (dia ${c.dia})`, `O que aconteceu: ${i.situacao.nome}`, `Nome: ${r.nome || 'não informado'}`, ...(r.contato ? [`Contato: ${r.contato}`] : []), '', 'NAS MINHAS PALAVRAS', r.palavras || 'Nada escrito.', '', 'PROVAS'];
    if (!r.notas.length) l.push('Nenhuma guardada.'); for (const n of r.notas) l.push(`- ${dataHora(n.quando)}: ${provas[n.tipo]}. ${n.nota}`);
    l.push('', 'PRAZOS'); if (!c.prazos.length) l.push('Nenhum anotado.'); for (const p of c.prazos) l.push(`- ${p.quem}: até o dia ${p.ate}, ${p.estado}`);
    l.push('', 'A HISTÓRIA'); for (const p of c.passos) l.push(`- Dia ${p.dia}. ${p.quem}: ${p.texto}`);
    l.push('', i.textoDoBO()); if (r.oficial?.feito) l.push('', `B.O. da polícia: feito${r.oficial.numero ? `, número ${r.oficial.numero}` : ''}.`);
    if (r.pedido) l.push('', r.pedido.selo ? `PEDIDO (assinado em ${dataHora(r.pedido.quando)})` : 'PEDIDO (ainda sem assinatura)', i.textoDoPedido());
    return carimbar(l, i.numeroDoBO.startsWith('DEMO-') && CARIMBO).join('\n').replaceAll('\n', '\r\n');
  }
};

export const T = {
  aba: 'Anotações', sair: 'Sair rápido', sairDica: 'Fecha esta página na hora. Também funciona apertando Shift três vezes.',
  exemplo: 'Exemplo inventado. Ninguém está investigando este caso.', voltar: 'Voltar', continuar: 'Continuar', fonte: 'ver a fonte', abrirSite: 'Abrir a página oficial', tocar: 'Tocar para ligar',
  // Applies to the Station and the Bridge. While nobody is answering, this comes before everything.
  demo: { selo: 'Demonstração', frase: 'Isto é uma demonstração. A OpenPOL ainda não atende casos, e ninguém daqui vai responder.', quem: 'Ligue para quem atende de verdade. São serviços de fora da OpenPOL.', faixa: 'Demonstração. Sem atendimento.', ver: 'Contatos',
    pais: 'Contatos de', relogio: 'O país vem do relógio e da língua do aparelho. Nada foi enviado.', emergencia: 'para a emergência do seu país', fora: 'Ainda não temos os contatos do seu país. Em perigo, ligue para a emergência local. O que está abaixo vale em muitos países.', falta: l => `Ainda falta para este país: ${l}.`, nada: 'Ainda não achamos este contato em fonte oficial. Procure na página do governo do seu país.', ajudar: 'Ajudar a completar' },
  explica: { titulo: 'O que é o Registro OpenPOL', itens: [['O que é', 'O seu relato fica só no seu aparelho.'], ['O que não é', 'Não é documento do governo e não substitui o B.O. da polícia.'], ['O que fazer agora', 'Se envolve dinheiro, ligue para o banco. Para registrar na polícia, o texto já sai pronto.']] },
  delegacia: 'Delegacia', comunidade: 'Somos a polícia digital da comunidade. O Registro OpenPOL não substitui o B.O. da polícia. Se você precisar dele, o texto já sai pronto para levar.',
  inicio: {
    titulo: 'Precisa de ajuda agora?', vigiado: 'Se alguém pode estar vigiando este aparelho, use outro.', ligar: { policia: 'Perigo agora', ambulancia: 'Alguém ferido ou passando mal', escuta: 'Não estou aguentando', mulher: 'Violência contra a mulher', crianca: 'Abuso de criança ou adolescente', direitos: 'Abuso de pessoa idosa, racismo' },
    assuntosTitulo: 'O que já dá para resolver', assuntosFrase: 'Caminhos oficiais, fora daqui. Abra o seu.', assuntos: [['Paguei um golpe', ['golpe']], ['Tomaram meu WhatsApp', ['whatsapp']], ['Levaram meu celular', ['celular', 'boletim']], ['Publicaram minha imagem íntima, e sou adulto', ['plataforma-intimo', 'stopncii']], ['Sofri ameaça, ódio ou outro crime na internet', ['denuncia', 'odio']], ['Quero fazer o B.O. da polícia', ['boletim', 'boletim-estados']]],
    verTitulo: 'Veja como vai ser', verFrase: 'Toque no SOS e veja o que a nossa IA fará um dia, ou conheça casos inventados. Nada é enviado, e ninguém recebe o que você escrever.', verFraseIA: 'Toque no SOS e converse com a nossa IA, ou conheça casos inventados. O que você disser à IA só sai deste aparelho depois do seu sim.', exemplo: 'Exemplo de caso em andamento', resolvido: 'Exemplo de caso resolvido', sos: 'SOS, em demonstração',
    crianca: 'Sou criança ou adolescente',
    jaAbri: 'Minhas anotações', aviso: 'Saia por “Sair rápido” se alguém puder ver esta tela. Isso não apaga o histórico do navegador.'
  },
  risco: { naoEra: 'Já vi. Quero continuar', naoEraCrianca: 'Não é abuso nem perigo. Sou adulto e quero continuar', parar: 'Voltar ao começo', gente: 'Quem atende nestes contatos é gente de fora da OpenPOL. Nós ainda não atendemos.', crianca: ['Você não fez nada de errado.', 'Não precisa pagar nem mandar mais nada.', 'Escolha um adulto em quem você confia e mostre esta tela. Se quem machuca é um adulto de casa, fale com um destes contatos.'] },
  minutos: { feito: 'Já fiz', ponte: 'Abrir o Gabinete de Crise' },
  abrir: {
    titulo: 'Criar o Registro OpenPOL', frase: 'Ele sai na hora, com número, e abre o seu Inquérito Digital: o que aconteceu, as provas e os prazos num lugar só. Só você pode dizer que acabou.',
    verdade: ['Ninguém da OpenPOL vai ler nem responder.', 'Tudo fica só neste aparelho, trancado com uma frase que você cria.'],
    quem: 'Quem foi atacado?', voce: 'Só para você', voceFrase: 'Isto identifica você. Fica separado do resto e nunca entra no caso. Pode deixar tudo em branco.', nome: 'Seu nome, ou como quer ser chamado', palavras: 'O que aconteceu, com as suas palavras', recarregou: 'A página foi recarregada. Por cuidado, o que identifica você não tinha sido guardado. Escreva de novo, se quiser.',
    fraseTitulo: 'Crie a sua frase', fraseTexto: 'É ela que tranca as anotações. Use quatro palavras ou mais.', sugerir: 'Sugerir uma frase', campo: 'Sua frase', repete: 'Escreva a frase de novo', mostrar: 'Mostrar o que escrevo', esquecer: 'Se você esquecer a frase, ninguém consegue abrir. Nem nós. Anote num lugar que só você alcança.', consinto: 'Fui eu que sofri o ataque, ou falo por quem sofreu, e quero criar este registro.', botao: 'Criar e guardar neste aparelho', guardando: 'Guardando…',
    erros: { 'frase-curta': 'Use pelo menos quatro palavras diferentes, com 16 letras ou mais.', 'frase-em-uso': 'Escolha outra frase.', diferente: 'As duas frases não estão iguais. Confira.', consinto: 'Falta marcar que você quer criar o registro.', guardar: 'Este navegador não deixou guardar. Tente fora da janela anônima, ou libere espaço no aparelho.' }
  },
  trancado: { titulo: 'Suas anotações', frase: 'Escreva a sua frase para abrir.', campo: 'Sua frase', abrir: 'Abrir', abrindo: 'Abrindo…', erro: 'Esta frase não abriu nada neste aparelho. Confira e tente de novo, com calma. Não há limite de tentativas.', trazer: 'Trouxe um arquivo que levei', trazido: 'Arquivo guardado aqui. Agora escreva a sua frase.', estranho: 'Este não é um arquivo fechado da OpenPOL.', jaEsta: 'Este arquivo já está neste aparelho. É só escrever a frase.', esqueci: 'Esqueci a frase', esqueciTexto: 'Sem a frase, ninguém consegue abrir. Nem nós. Você pode apagar o que está guardado neste aparelho e começar de novo.', apagar: 'Apagar tudo deste aparelho', apagarCerteza: 'Isto apaga todas as anotações guardadas aqui, de qualquer pessoa que use este aparelho. Não dá para desfazer.', semTempo: 'Fechamos as anotações porque a página ficou parada. Nada se perdeu.' },
  meu: {
    titulo: 'Meu Inquérito Digital', dia: n => `Dia ${n}`, verBO: n => `Ver o Registro nº ${n}`, aberto: d => `Aberto em ${d}.`, exemploFrase: 'Assim seria um caso em andamento.', exemploFeito: 'Neste exemplo, duas plataformas tirariam o vídeo do ar. Faltaria uma.', resolvidoFrase: n => `Assim seria um caso resolvido em ${n} dias.`, feito: (p, n) => `Já feito: ${p === 1 ? '1 passo' : `${p} passos`} e ${n === 1 ? '1 prova anotada' : `${n} provas anotadas`}.`,
    semInvestigar: 'Guardado só neste aparelho. Ninguém está investigando ainda.',
    estados: { acao: 'Há um passo para dar.', espera: 'O prazo está correndo.', vigilia: 'Nada pendente agora. As anotações continuam aqui.', solucionado: 'Você confirmou a solução.', pausado: 'Foi você quem pediu.', encerrado: 'Dá para retomar quando quiser.' },
    depende: 'Só isto depende de você', dependeNada: 'O que depende de você', nada: 'Nada depende de você hoje. Pode descansar.', nadaReal: 'Não há outro passo anotado aqui para hoje.', nadaRealPorque: 'Ninguém da OpenPOL está cuidando do seu caso. Se precisar de ajuda, fale com um contato oficial.', nadaPausa: 'Está tudo parado, como você pediu. Retome quando quiser.', nadaFim: 'Não falta nada.', prazo: q => `O prazo passou: ${q}. Responderam?`, sim: 'Sim, responderam', nao: 'Ainda não', prova: 'Anote uma prova, se tiver.', provaPorque: 'O dia e o lugar da prova ajudam a não se perder.', pedido: 'Ler e assinar o pedido.', pedidoPorque: 'Sem a sua assinatura, nada pode sair em seu nome.', anotar: 'Anotar a prova', ler: 'Ler o pedido', boletim: 'Complete o seu Registro OpenPOL.', boletimPorque: 'O dia, o lugar, o que você perdeu e o que sabe de quem fez. O que não souber, deixe em branco.', preparar: 'Completar o registro', semBoletim: 'Deixar como está',
    mudou: 'O que mudou', novo: 'novo', ninguem: 'Quem está junto', cuida: 'Quem cuida hoje', real: 'Só você, com este aparelho contando os dias e os prazos. A comunidade e a IA ainda não estão ligadas a ele, e ninguém daqui vai responder. O inquérito só se encerra quando você disser.', verExemplo: 'Ver um exemplo em andamento', verResolvido: 'Ver um exemplo resolvido', gente: f => f === 1 ? '1 pessoa teria entrado no caso.' : `${f} pessoas teriam entrado no caso.`, vigia: 'Enquanto a pessoa dormisse, a IA procuraria a mesma conta em outros países. Cada luz do escudo seria alguém que entrou no caso. Ele só se fecharia com a solução.', fechou: 'O escudo só se fecharia quando quem foi atacado confirmasse. Se voltasse a acontecer, o inquérito reabriria com tudo o que já se sabe.', outroResolvido: 'Agora, ver um resolvido',
    lugares: 'Lugares do inquérito', mais: 'O que dá para fazer', menu: { prova: 'Anotar uma prova', prazo: 'Anotar um prazo', boletim: 'Ver o meu Registro OpenPOL', pedido: 'Ler e assinar um pedido', acessos: 'Quem viu meus dados', dados: 'Levar, pausar, encerrar ou apagar', falar: 'Falar com alguém' }, trancar: 'Trancar e sair daqui', sairExemplo: 'Sair do exemplo', falhou: 'Não conseguimos guardar a última mudança neste aparelho. Leve o arquivo fechado antes de sair.', apagado: 'Estas anotações foram apagadas em outra janela.', mexido: 'Atenção: o registro de quem viu os seus dados foi alterado fora daqui.'
  },
  prova: { titulo: 'Anotar uma prova', frase: 'Aqui você anota onde a prova está. Não recebemos foto, vídeo nem arquivo.', tipo: 'O que você guardou?', nota: 'Onde está, e o que mostra', dica: 'Exemplo: foto da conversa, na pasta Documentos, do dia 3. Não escreva senhas.', botao: 'Guardar a anotação', lista: 'O que você já anotou', escolha: 'Escolha o tipo de prova.' },
  prazo: { titulo: 'Anotar um prazo', frase: 'Quem ficou de responder a você? O aparelho conta os dias.', quem: 'Quem deve responder', dias: 'Em quantos dias', botao: 'Começar a contar', erro: 'Escreva um número de dias, de 1 a 365.', lista: 'Prazos anotados', ate: n => `até o dia ${n}`, estado: { correndo: 'correndo', perdido: 'passou', respondido: 'respondeu' } },
  pedido: { titulo: 'Ler e assinar', frase: 'Este é um pedido escrito em seu nome. Leia com calma. Só sai o que você assinar.', destino: 'Para quem é o pedido?', detalhe: 'Quer acrescentar algo?', montar: 'Montar o pedido', mudar: 'Mudar o pedido', texto: 'O pedido', identifica: 'O seu nome e o seu contato aparecem no fim. Quem receber o pedido vê, e pode repassar a outros. Veja com calma se quer pôr o seu nome.', li: 'Li o pedido inteiro e concordo com ele.', assinar: 'Assinar', falta: 'Marque que você leu o pedido inteiro.', pronta: 'A carta está pronta. Quando a casa abrir, a OpenPOL entrega por você e cobra a resposta.', hoje: 'Hoje, copie o texto e mande pelo canal oficial.', assine: 'Falta só a sua assinatura.', copiar: 'Copiar o texto', copiado: 'Copiado', assinado: d => `Assinado em ${d}.` },
  boletim: {
    titulo: 'O seu Registro OpenPOL', frase: 'Ele é seu. Já está guardado neste aparelho, e você completa quando quiser.', semDado: 'não informado', completar: 'Completar o registro', selo: 'Selo', seloTexto: 'Se uma letra mudar, o selo muda.',
    tituloCompletar: 'Completar o Registro OpenPOL', fraseCompletar: 'Responda o que souber. O que ficar em branco sai como não informado.',
    dia: 'Que dia aconteceu', diaDica: 'Se durou vários dias, ponha o primeiro. Não lembra? Deixe em branco.', hora: 'Que horas, mais ou menos', onde: 'Onde aconteceu', ondeDica: 'O aplicativo, o site, o telefone ou o lugar.', fatos: 'O que aconteceu, na ordem', fatosDica: 'Escreva o que você viu, leu ou recebeu. Se não tem certeza de algo, diga que não tem.', prejuizo: 'O que você perdeu, se perdeu', prejuizoDica: 'Exemplo: o valor que você pagou, e o dia.', autor: 'O que você sabe de quem fez', autorDica: 'O número, o perfil ou a conta que apareceu para você. Não precisa procurar ninguém. No sistema pronto, isto vai só para a autoridade.',
    futuro: 'Este dia ainda não chegou. Confira a data.', guardarBO: 'Guardar no registro', imprimir: 'Imprimir', baixar: 'Baixar o arquivo', comCarimbo: 'O papel e o arquivo saem com o aviso de demonstração. Para a polícia, use o relato logo abaixo.', abertoAviso: 'O seu nome aparece no registro. O arquivo e o papel podem ser lidos por quem os encontrar.', mudar: 'Corrigir',
    oficial: 'Precisa também do B.O. da polícia?', oficialFrase: 'Banco, seguro e Justiça podem pedir o oficial. Ir ou não é escolha sua. O mesmo relato serve: é só copiar.', copiar: 'Copiar o relato', copiado: 'Copiado',
    passos: ['Cole o relato no boletim pela internet, ou leve impresso a uma delegacia da polícia.', 'Leve o aparelho com as provas. Não apague nada, nem depois.', 'Peça o número do boletim e uma cópia.', 'Pergunte se falta algum pedido seu para a investigação seguir, e até que dia.', 'Se envolve imagem íntima de criança, foto ou vídeo, não copie nem mostre. Diga à polícia onde ela está.'],
    feito: 'Já fiz o da polícia', numero: 'Número do B.O. da polícia, se já tiver', guardar: 'Guardar', guardado: n => n ? `B.O. da polícia feito. Número: ${n}.` : 'B.O. da polícia feito.'
  },
  acessos: { dito: { 'recusou notificacao': 'Não deixou o pedido sair.', 'liberou notificacao': 'Deixou o pedido sair.', 'confirmou a solução': 'Confirmou a solução.', 'pediu uma pausa': 'Pediu uma pausa.', 'encerrou sem solução': 'Encerrou sem solução.', 'reabriu o inquérito': 'Reabriu o inquérito.', 'quem foi atacado': 'Você' }, titulo: 'Quem viu meus dados', frase: 'Cada linha leva o selo da anterior. Se alguém mudar uma, aparece.', ninguem: 'Nenhuma pessoa da OpenPOL viu os seus dados. Eles não saíram deste aparelho.', dica: 'Se há uma abertura que não foi você, alguém conhece a sua frase.', inteiro: 'Registro inteiro: ninguém mexeu.', mexido: n => `Alguém mexeu na linha ${n}.`, exemplo: 'Neste exemplo, quem leu algum pedaço do caso está abaixo. Ninguém viu o nome.' },
  dados: {
    titulo: 'Os dados são seus', levar: 'Levar embora', fechado: 'Arquivo fechado', fechadoTexto: 'Só abre com a sua frase. Serve para guardar uma cópia ou mudar de aparelho.', aberto: 'Arquivo de leitura', abertoTexto: 'Qualquer pessoa que o encontrar consegue ler.',
    solucao: 'Foi resolvido?', solucaoTexto: 'Só você pode dizer isso.', solucaoBotao: 'Sim, foi resolvido', solucaoCerteza: 'Você confirma que o que aconteceu foi resolvido? Se voltar, é só reabrir.', voltou: 'Voltou a acontecer',
    pausar: 'Pausar', pausarTexto: 'Tudo para. Nada pode sair em seu nome enquanto estiver em pausa.', retomar: 'Retomar', encerrar: 'Encerrar sem solução', encerrarTexto: 'A escolha é sua, e você não precisa explicar. As anotações ficam guardadas, e dá para retomar.', encerrarCerteza: 'O inquérito para aqui, por decisão sua.',
    apagar: 'Apagar tudo', apagarTexto: 'Apaga este inquérito deste aparelho. Os arquivos que você levou continuam com você.', apagarCerteza: 'Isto apaga o seu inquérito deste aparelho. Ninguém consegue trazer de volta, nem nós.', sim: 'Sim, quero', nao: 'Não, voltar', apagou: 'Apagado', apagouFrase: 'Seu inquérito não está mais neste aparelho. Os contatos oficiais continuam na página Contatos.'
  },
  falar: { titulo: 'Falar com alguém', frase: 'Estes contatos são reais e de fora da OpenPOL. Nós ainda não atendemos.' }
};
