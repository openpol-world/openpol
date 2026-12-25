// Steps for those whose work has stopped, by kind of place. The base is for everyone; each kind puts its own steps first.
const REDE = { acao: 'Tire da rede os aparelhos atingidos. Não apague nada.', porque: 'Isso segura o ataque e guarda as provas para quem for investigar.' };
const BANCO = { acao: 'Ligue para o banco, no número do cartão, e conte o que houve.', porque: 'Peça atenção a pagamentos novos e bloqueie acessos que não reconhece.' };
const CONTAS = { acao: 'Congele qualquer troca de conta para pagamento.', porque: 'Na confusão, um pedido falso de "mudamos de banco" passa fácil. Confirme por voz, em número antigo.' };
const RESGATE = { acao: 'Não pague resgate. Consulte antes o No More Ransom.', porque: 'Pagar não garante a volta. O site reúne chaves para alguns ataques.', contato: 'resgate' };
const AVISO = { acao: 'Avise a equipe e os clientes por um canal que não foi atingido.', porque: 'Quem sabe o que houve não paga cobrança falsa e espera por você.', vai: 'avisos' };
const HOJE = [
  { acao: 'Publique a página de emergência.', porque: 'Uma página simples diz que vocês existem e como falar.', vai: 'pagina' },
  { acao: 'Crie um canal provisório, em aparelho limpo e com senhas novas.', porque: 'O canal antigo pode estar com quem atacou.' },
  { acao: 'Se têm seguro, avisem antes de mexer nas máquinas.', porque: 'O contrato pode exigir isso.' },
  { acao: 'Façam também o B.O. da polícia e guardem o número.', porque: 'Banco, seguro e plataforma costumam pedir.' },
  { acao: 'Se dados de pessoas podem ter vazado, vejam hoje o prazo para avisar.', porque: 'A lei costuma dar poucos dias. Falem com quem cuida disso na empresa.', contato: 'dados' }];
const TRES = [
  { acao: 'Volte a receber pedidos numa planilha nova, em aparelho limpo.', porque: 'Redigite só o necessário. Não copie arquivo da máquina atingida.' },
  { acao: 'Chame um técnico de confiança para achar por onde entraram.', porque: 'Religar antes disso pode trazer o ataque de volta.' },
  { acao: 'Teste a cópia de segurança num aparelho separado.', porque: 'Uma cópia que nunca foi testada pode não abrir.' },
  { acao: 'Conte o ataque a quem cuida disso no país.', porque: 'Eles juntam os casos e podem orientar. Separe os registros, com data e hora.', contato: 'incidente' }];
const t = (nome, hora, hoje = [], tres = []) => ({ nome, hora: [...hora, REDE, AVISO, BANCO, CONTAS, RESGATE], hoje: [...hoje, ...HOJE], tres: [...tres, ...TRES] });
export const TIPOS = {
  saude: t('Hospital, clínica ou consultório', [
    { acao: 'Primeiro, os pacientes. Ative o plano de contingência e passe para o papel.', porque: 'O cuidado não espera o sistema: nome, alergias, remédios e horários à mão, conferidos por duas pessoas.' },
    { acao: 'Avise a central de regulação e as unidades vizinhas.', porque: 'Elas precisam saber o que vocês podem e o que não podem receber agora.' }],
    [{ acao: 'Liguem para quem tem procedimento hoje e amanhã.', porque: 'Usem a agenda em papel e a memória da equipe para remontar a lista.' }]),
  escola: t('Escola, creche ou curso', [
    { acao: 'Garanta a entrada e a saída no papel: quem pode buscar cada aluno.', porque: 'A segurança das crianças vem antes das notas e do sistema.' }],
    [{ acao: 'Avise as famílias por bilhete e pelo canal que elas já conhecem.', porque: 'Um número novo, sozinho, parece golpe.' }], [{ acao: 'Refaça chamada e contatos no papel, turma por turma.', porque: 'É a base para tudo voltar, sem depender da máquina atingida.' }]),
  comercio: t('Loja, restaurante ou entrega', [
    { acao: 'Continue vendendo no papel: pedido, valor, nome e telefone.', porque: 'Uma folha por pedido mantém a porta aberta hoje.' },
    { acao: 'Receba só pela maquininha ou pelo aplicativo oficial do banco.', porque: 'E em aparelho que não foi atingido.' }], [], [{ acao: 'Conte o estoque do que mais sai.', porque: 'Dez itens bem contados bastam para vender com segurança.' }]),
  servico: t('Escritório, oficina, salão ou serviço', [
    { acao: 'Remonte no papel a agenda de hoje e de amanhã.', porque: 'Celular, recibos e a memória da equipe ajudam.' }], [{ acao: 'Veja com o contador os pagamentos desta semana.', porque: 'Salário e imposto têm data. Ele tem cópia de parte dos dados.' }]),
  publico: t('Associação, ONG ou serviço público', [
    { acao: 'Mantenha o atendimento presencial com formulário em papel.', porque: 'Quem depende de vocês não pode ficar sem porta.' },
    { acao: 'Liste quem corre risco se ficar sem atendimento e ligue primeiro.', porque: 'Nem todo mundo pode esperar o sistema voltar.' }])
};
export const ETAPAS = { hora: 'Primeira hora', hoje: 'Ainda hoje', tres: 'Até o terceiro dia' };
export const MOCHILA = [
  ['papel', 'Lista de contatos em papel', 'Banco, contador, seguro, técnico, fornecedores e dez clientes. Há uma folha pronta para imprimir abaixo.'],
  ['copia', 'Uma cópia dos dados fora da rede', 'Um disco que fica desligado. Uma vez por trimestre, testem se ela abre.'],
  ['etapas', 'Verificação em duas etapas nas contas principais', 'E-mail, banco, mensagens e redes. Guardem os códigos de recuperação em papel.'],
  ['dominio', 'O endereço do site em nome da empresa', 'Com acesso de vocês, não só de quem fez o site.'],
  ['pagina', 'A página de emergência pronta', 'Façam agora, com calma, e guardem o arquivo fora da rede.'],
  ['avisos', 'Os avisos já escritos', 'Para clientes, fornecedores e equipe.'],
  ['pessoas', 'Quem decide e quem substitui', 'Dois nomes para falar com o banco e dois para falar com o público.'],
  ['ensaio', 'Um ensaio de 30 minutos', '"Amanhã nada liga." Cada um diz o que faz. Anotem o que faltou.']
];
