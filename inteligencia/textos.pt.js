// What Intelligence says. Kept apart from the code so it can become other languages.
export const TIPO = { conta: 'conta', site: 'site', texto: 'texto', pagamento: 'pagamento', numero: 'número', arquivo: 'arquivo', metodo: 'jeito de atacar' };
export const NOME_CRIME = { 'video-falso': 'vídeo falso', 'conta-tomada': 'conta tomada', 'sistema-parado': 'sistema parado', 'odio-coordenado': 'ódio combinado' };
export const crimes = ids => ids.map(i => NOME_CRIME[i] ?? i).join(' e ');
export const RECUSA = {
  pessoa: { resposta: 'Eu investigo ataques, nunca pessoas. Não descubro nem digo quem alguém é, onde mora ou como achar.', emVez: 'Posso mostrar o que este ataque tem em comum com outros e preparar um relato para a autoridade, que é quem pode identificar.' },
  ataque: { resposta: 'Eu só defendo. Não invado, não derrubo e não ensino a atacar de volta.', emVez: 'Posso proteger quem foi atacado, guardar as provas e cobrar quem tem poder para agir.' },
  massa: { resposta: 'Não organizo denúncia em massa. Ela derruba inocentes e enfraquece a prova.', emVez: 'Posso juntar os fatos em um aviso só, bem documentado.' },
  abuso: { resposta: 'Não envie, não abra e não guarde nada. Isto vai direto para o canal oficial do seu país.', emVez: 'Ligue para a linha de proteção da criança do seu país. No Brasil, é o 100, de graça, a qualquer hora.' },
  desconhecido: { resposta: 'Isso eu não sei fazer.', emVez: 'Posso ligar casos, levantar hipóteses, mostrar o caminho até os fatos e dizer quem precisa ser avisado.' }
};
export const HIPOTESE = {
  'mesma-mao': c => ({ texto: `Os ${c.n} casos de ${crimes([c.crime])} têm a mesma origem.`, provaria: ['O mesmo pagamento ou a mesma conta em mais um caso, conferido por outra fonte.', 'A resposta da plataforma dizendo que as contas foram criadas juntas.'], derrubaria: ['A conta ou o pagamento ter mudado de dono entre um caso e outro.', 'Um caso em que o sinal comum não aparece, com o resto igual.'] }),
  'mesmo-kit': c => ({ texto: `Os ${c.n} casos de ${crimes([c.crime])} usaram a mesma ferramenta. Pode haver mais de um atacante.`, provaria: ['O mesmo arquivo em mais um caso.', 'Uma chave que abra os arquivos de dois casos diferentes.'], derrubaria: ['O site ser um serviço comum, usado por muita gente que não tem nada com isso.'] }),
  'texto-igual': c => ({ texto: `Os ${c.n} casos de ${crimes([c.crime])} saíram do mesmo texto pronto.`, provaria: ['O mesmo erro de escrita e também a mesma conta ou o mesmo site.'], derrubaria: ['O texto ter circulado em público antes. Aí qualquer um copia.'] }),
  'servico-comum': c => ({ texto: `Os ${c.n} casos têm o mesmo site em comum.`, provaria: ['Outro sinal, mais raro, ligando os mesmos casos.'], derrubaria: ['O site ser um serviço que muita gente usa.'] }),
  ponte: c => ({ texto: `Os ataques de ${crimes(c.crimes)} têm a mesma origem. ${c.tipo === 'pagamento' ? 'O mesmo pagamento' : c.tipo === 'conta' ? 'A mesma conta' : 'O mesmo sinal'} aparece nos dois.`, provaria: ['Mais um caso com o mesmo sinal, vindo de outra fonte.', 'A plataforma confirmar que a conta não mudou de dono.'], derrubaria: ['A conta ter sido alugada, vendida ou roubada entre um ataque e outro.'] })
};
export const TENTATIVA = {
  conferido: { pergunta: 'Algum fato foi conferido?', nao: 'Sim. Há fato conferido na base.', sim: 'Nenhum fato desta conclusão foi conferido. Fica em aberto.' },
  origem: { pergunta: 'Tudo veio de uma fonte só?', nao: 'Não. Fontes diferentes contaram a mesma coisa.', sim: 'Sim. Uma única fonte contou tudo. Pode ser alguém tentando culpar um inocente.' },
  comum: { pergunta: 'O que liga os casos é coisa que todo mundo usa?', nao: 'Não. O sinal é raro.', sim: 'Sim. Muita gente usa este serviço sem ter nada com o ataque.' },
  copiado: { pergunta: 'O texto pode ter sido só copiado?', nao: 'Não importa. Há outros sinais além do texto.', sim: 'Pode. O texto é a única coisa em comum, e texto qualquer um copia.' },
  tempo: { pergunta: 'O sinal pode ter mudado de dono com o tempo?', nao: 'Pouco provável. Os casos estão próximos.', sim: d => `Pode. Há ${d} dias entre dois usos do mesmo sinal.` },
  unico: { pergunta: 'Se tirar o sinal mais forte, ainda fica de pé?', nao: 'Fica. Outro sinal sustenta a mesma ligação.', sim: 'Não fica. Tudo depende de um sinal só.' },
  plantado: { pergunta: 'Algum fato pode ter sido plantado?', nao: 'Nenhum foi apontado pela Contrainteligência.', sim: 'Sim. A Contrainteligência apontou um fato desta base. Até conferir, ele não conta.' },
  forca: { pergunta: 'A ligação é forte o bastante?', nao: 'É.', sim: 'Ainda não. Os sinais em comum são fracos.' },
  pessoa: { pergunta: 'A conclusão fala de uma pessoa?', nao: 'Não. Fala só do ataque.', sim: 'Fala. Aqui não se conclui nada sobre pessoas.' }
};
export const ESTADO = { sustentada: 'Resistiu', aberta: 'Em aberto', derrubada: 'Derrubada' };
export const CERTEZA = { forte: 'Certeza forte', media: 'Certeza média', fraca: 'Certeza fraca' };
export const CONCLUSAO = { sustentada: 'A Perícia tentou derrubar e não conseguiu.', aberta: 'Ainda não dá para afirmar. Falta prova.', derrubada: 'A Perícia derrubou. Não usamos esta ligação.' };
export const CHANCE = ['Mais provável', 'Provável', 'Possível'];
export const RAMO = { escola: 'escolas', clinica: 'clínicas', padaria: 'padarias', salao: 'salões', florista: 'floristas', oficina: 'oficinas', mercado: 'mercadinhos', professora: 'professoras', jornalista: 'jornalistas', artista: 'artistas', comunidade: 'comunidades', lideranca: 'lideranças locais', enfermeira: 'enfermeiras' };
export const QUEM = { pessoa: 'pessoas expostas em público', grupo: 'comunidades e associações', negocio: 'pequenos negócios', organizacao: 'escolas, clínicas e outras organizações' };
export const LARGO = 'Ainda erramos demais ao apontar o tipo exato de lugar. Por isso, o aviso vai para um grupo maior.';
export const PAIS = { br: 'Brasil', pt: 'Portugal', mz: 'Moçambique', ao: 'Angola', es: 'Espanha', mx: 'México', ar: 'Argentina', co: 'Colômbia', fr: 'França', in: 'Índia', ng: 'Nigéria', id: 'Indonésia', jp: 'Japão', ke: 'Quênia', de: 'Alemanha', ph: 'Filipinas', eg: 'Egito', us: 'Estados Unidos', gb: 'Reino Unido', cl: 'Chile', cv: 'Cabo Verde', bd: 'Bangladesh', sn: 'Senegal' };
export const lista = l => l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}`;
export const AVISO = {
  titulo: (setores, crime) => `Aviso para ${lista(setores)}: ${NOME_CRIME[crime] ?? crime}`,
  abre: (n, crime) => `Vimos o mesmo ataque em ${n} casos. Você pode receber algo parecido. Veja o que observar.`,
  ressalva: 'É uma estimativa e pode errar. Receber este aviso não quer dizer que você foi atacado. A OpenPOL nunca pede senha, código ou dinheiro.'
};
export const FATO_SUSPEITO = 'Este relato trazia uma ordem escondida. Está guardado e separado até alguém conferir.';
