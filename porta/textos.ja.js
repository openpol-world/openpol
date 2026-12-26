// Everything the Station says (its folder is still called porta). Short sentences, one idea at a time, no blame, no rush and no promises.
import { LINGUA, tr } from '../idiomas/tr.js';
export const data = d => new Date(d).toLocaleDateString(LINGUA);
export const dataHora = d => new Date(d).toLocaleString(LINGUA, { dateStyle: 'short', timeStyle: 'short' });
const corpo = (bo, falta) => [...bo.dados.map(([k, v, vago]) => `${k}：${v || (falta ? vago : T.boletim.semDado)}`), ...bo.secoes.flatMap(([t, l]) => ['', `【${t}】`, ...l])];

export const CARIMBO = Object.freeze({ pt: '見本。この記録は、誰にも届いていません。効力はありません。', en: 'DEMO. Nobody received this record. It has no value.' });
const carimbar = (linhas, c) => c ? [c.pt, c.en, '', ...linhas, '', c.pt, c.en] : linhas;

// Fixed texts that go into the case and the Log. Words written by the person do not go in here.
export const FATOS = {
  voce: 'あなた', relogio: '時計', quemFoiAtacado: 'Quem foi atacado',
  abriu: 'OpenPOL記録を作りました。そこから、この調査ノートが始まりました。',
  completouBO: 'OpenPOL記録を書き足しました。', fezOficial: '警察にも被害届を出した、と記録しました。',
  fezPasso: n => `最初の数分の手順${n}を終えました。`,
  guardouProva: nome => `証拠として、${nome}を書きとめました。`,
  marcouPrazo: (quem, dias) => `${quem}：返事の期限は${dias}日です。`,
  prazoPerdido: quem => `${quem}：返事の記録がないまま、期限が過ぎました。`,
  respondeu: quem => `${quem}：返事がありました。`, naoRespondeu: quem => `${quem}：返事がありませんでした。`,
  assinou: '依頼を読んで、署名しました。', voltou: 'また同じことが起きました。',
  abriuAnotacoes: '合言葉でノートを開きました。', levouFechado: '鍵つきのファイルを持ち出しました。', levouAberto: '読めるファイルを持ち出しました。',
  pessoaExemplo: { nome: '見本の人', contato: 'exemplo@example.invalid', palavras: '朝起きたら、撮った覚えのない動画のことで、いくつもメッセージが来ていました。' },
  boletimExemplo: dia => ({ dia, hora: '', onde: '3つの動画サイト', fatos: '私の顔が映った動画のことで、知り合いからメッセージが来ました。私は、その動画を撮ったことがありません。動画は3つのサイトに出ています。', prejuizo: '', autor: 'わかるのは、最初に公開したアカウントの名前だけです。誰なのかは知りません。' }),
  detalheExemplo: 'すでに、そちらのフォームから削除をお願いしましたが、返事がありません。',
  diarioExemplo: (c, resolvido) => resolvido
    ? [[1, 'あなた', 'OpenPOL記録を作りました。'], [1, '調べ役（AI）', '投稿のアドレスを読みました。'], [c.dia, 'あなた', '解決したことを確かめました。']]
    : [[1, 'あなた', 'OpenPOL記録を作りました。'], [1, '調べ役（AI）', '投稿のアドレスを読みました。'], [c.prazos[0].ate, '時計', '運営会社が期限を過ぎたことを記録しました。'], [c.dia - 1, '見守り人 S-0417', '訳すために、申し立ての文をひとつ読みました。あなたの名前は出ていません。'], [c.dia, '見張り役（AI）', 'ほかの国にある同じアカウントと結びつけました。']],
  pedido: ({ destino, detalhe, relato, aberto, provas, nome, contato }) => [
    `${destino.nome} 御中`, '', relato, `このことは、${data(aberto)}に書きとめました。`, ...(detalhe ? ['', detalhe] : []), '',
    `お願いがあります。${destino.pedido}。`, '返事は、受付番号をつけて、書面かメールでお願いします。', '',
    provas.length ? `保存している証拠：${provas.length}件。必要であれば、ひとつずつ提示できます。` : '証拠は、私の手もとに保存しています。', '',
    nome || '（あなたの名前）', contato || '（返事の受け取り方）'].join('\n'),
  // The OpenPOL record is ours, made on the spot, with a number. The police report term is only for the police one. Only what the person wrote goes in; nothing is made up.
  bo: ({ numero, quando, b, relato, nome, contato, provas, prazos }) => ({
    carimbo: String(numero).startsWith('DEMO-') ? CARIMBO : null,
    titulo: 'OpenPOL記録', numero: `記録番号 ${numero}`, registrado: `作成日時：${dataHora(quando)}`,
    dados: [['書いた人', nome, '（あなたの名前）'], ['連絡先', contato, '（電話番号かメールアドレス）'], ['起きた日時', `${b.dia ? data(`${b.dia}T12:00`) : '正確な日はわかりません'}${b.hora ? `、${b.hora}ごろ` : ''}`], ['場所', b.onde, '記入なし']],
    secoes: [['起きたこと', [relato, b.fatos]], ['被害、損失', [b.prejuizo]], ['相手について知っていること', [b.autor || '誰がしたのかは、わかりません。']],
      ['保存した証拠', provas.length ? provas.map((p, n) => `${n + 1}. ${p.nome}。書きとめた日時：${dataHora(p.quando)}。${p.nota ? ` ${p.nota}` : ''}`) : ['今のところ、書きとめたものはありません。']],
      ['すでに返事を求めた相手', prazos.map(p => `${p.quem}：${p.estado === 'respondido' ? '返事がありました' : p.estado === 'perdido' ? `期限（${p.ate}）までに返事がありませんでした` : `返事の期限は${p.ate}です`}。`)]].map(([t, l]) => [t, l.filter(Boolean)]).filter(([, l]) => l.length),
    pe: 'みんなの手で作るデジタル警察、OpenPOLの書類です。公的な書類ではなく、警察に出す被害届の代わりにはなりません。'
  }),
  boTexto: bo => carimbar([bo.titulo, bo.numero, bo.registrado, '', ...corpo(bo), '', bo.pe], bo.carimbo).join('\n'),
  boArquivo: ({ texto, selo, carimbo }) => [texto, '', 'この文章のしるし（SHA-256）。1文字でも変わると、しるしも変わります。', selo, ...(carimbo ? ['', carimbo.pt, carimbo.en] : [])].join('\n').replaceAll('\n', '\r\n'),
  paraPolicia: bo => ['被害の内容', '', ...corpo(bo, true), '', '以上の内容について、届け出の受理をお願いいたします。受理番号と控えもお願いいたします。証拠は提示できます。'].join('\n'),
  arquivo: ({ i, provas }) => {
    const c = i.caso, r = i.reservado, l = ['私の調査ノート', '攻撃された本人が書いたメモです。警察の捜査ではありません。', `ファイルを作った日時：${dataHora(new Date())}`, '',
      `始めた日：${data(i.abertoEm)}（${c.dia}日目）`, `起きたこと：${i.situacao.nome}`, `名前：${r.nome || '記入なし'}`, ...(r.contato ? [`連絡先：${r.contato}`] : []), '', '【自分の言葉で】', r.palavras || '何も書かれていません。', '', '【証拠】'];
    if (!r.notas.length) l.push('保存したものはありません。'); for (const n of r.notas) l.push(`- ${dataHora(n.quando)}：${provas[n.tipo]}。${n.nota}`);
    l.push('', '【期限】'); if (!c.prazos.length) l.push('書きとめたものはありません。'); for (const p of c.prazos) l.push(`- ${p.quem}：${p.ate}日目まで、${T.prazo.estado[p.estado] ?? p.estado}`);
    l.push('', '【これまでの流れ】'); for (const p of c.passos) l.push(`- ${p.dia}日目。${p.quem === FATOS.quemFoiAtacado ? FATOS.voce : tr(p.quem)}：${tr(p.texto)}`);
    l.push('', i.textoDoBO()); if (r.oficial?.feito) l.push('', `警察への被害届：提出ずみ${r.oficial.numero ? `、受理番号 ${r.oficial.numero}` : ''}。`);
    if (r.pedido) l.push('', r.pedido.selo ? `【依頼（署名した日時：${dataHora(r.pedido.quando)}）】` : '【依頼（まだ署名していません）】', i.textoDoPedido());
    return carimbar(l, i.numeroDoBO.startsWith('DEMO-') && CARIMBO).join('\n').replaceAll('\n', '\r\n');
  }
};

export const T = {
  aba: 'ノート', sair: 'すぐ閉じる', sairDica: 'このページをすぐに閉じます。Shiftキーを3回押しても閉じられます。',
  exemplo: '作り話の例です。このケースは、誰も調査していません。', voltar: '戻る', continuar: '次へ', fonte: '出典を見る', abrirSite: '公式のページを開く', tocar: '押すと電話できます',
  demo: { selo: '見本', frase: 'これは見本です。OpenPOLは、まだ相談を受け付けていません。ここに書いても、OpenPOLの誰かが返事をすることはありません。', quem: '本当に対応してくれるところに電話してください。どれも、OpenPOLとは別の、外部の窓口です。', faixa: '見本です。相談は受け付けていません。', ver: '連絡先',
    pais: '連絡先の国', relogio: '国は、この端末の時計と言語から選びました。何も送っていません。', emergencia: '今いる国の緊急番号', fora: 'あなたの国の連絡先が、まだありません。身の危険があるときは、今いる国の緊急番号に電話してください。下にあるものは、多くの国で使えます。', falta: l => `この国で、まだ足りないもの：${l}。`, nada: 'この連絡先は、公式のページではまだ見つかっていません。あなたの国の政府のページでさがしてください。', ajudar: 'そろえるのを手伝う' },
  explica: { titulo: 'OpenPOL記録とは', itens: [['何か', 'あなたが書いた記録は、あなたの端末の中だけに残ります。'], ['何ではないか', '役所の書類ではありません。警察に出す被害届の代わりにもなりません。'], ['今すること', 'お金が関わっているなら、銀行に電話してください。警察に届けるときの文章も、同時に作れます。']] },
  delegacia: '警察署', comunidade: '私たちは、みんなの手で作るデジタル警察です。OpenPOL記録は、警察に出す被害届の代わりにはなりません。必要なときに警察へ持っていける文章も、同時に作れます。',
  inicio: {
    titulo: '今すぐ、助けが必要ですか？', vigiado: '誰かがこの端末を見張っているかもしれないときは、別の端末を使ってください。', ligar: { policia: '今、身の危険がある', ambulancia: 'けがをした人や、具合の悪い人がいる', escuta: 'つらくて、もう限界', mulher: '女性への暴力', crianca: '子どもや未成年への性暴力、虐待', direitos: '高齢者への虐待、人種差別' },
    assuntosTitulo: '今すぐできること', assuntosFrase: 'OpenPOLの外にある、公式の窓口です。当てはまるものを開いてください。', assuntos: [['詐欺にお金を払った', ['golpe']], ['WhatsAppを乗っ取られた', ['whatsapp']], ['スマホを盗られた', ['celular', 'boletim']], ['性的な画像を公開された（写っている自分は大人）', ['plataforma-intimo', 'stopncii']], ['ネットで脅しや差別など、犯罪の被害にあった', ['denuncia', 'odio']], ['警察に被害届を出したい', ['boletim', 'boletim-estados']]],
    verTitulo: 'これからの姿を見る', verFrase: 'SOSを押して、私たちのAIがいつかすることを見るか、作り話のケースをのぞいてみてください。何も送られません。書いたことは、誰にも届きません。', verFraseIA: 'SOSを押して、私たちのAIと話すか、作り話のケースをのぞいてみてください。AIに話したことがこの端末の外に出るのは、あなたが同意したあとだけです。', exemplo: '例：進行中のケース', resolvido: '例：解決したケース', sos: 'SOS（見本）',
    crianca: '自分は子どもです（小学生、中学生、高校生など）',
    jaAbri: '自分のノート', aviso: '誰かにこの画面を見られそうなときは、「すぐ閉じる」を押してください。ブラウザーの履歴は消えません。'
  },
  risco: { naoEra: '見ました。先に進みます', naoEraCrianca: '虐待でも危険でもありません。自分は大人なので、先に進みます', parar: '最初に戻る', gente: 'ここにある連絡先で対応するのは、OpenPOLとは別の、外部の人たちです。私たちは、まだ相談を受け付けていません。', crianca: ['あなたは、何も悪くありません。', 'お金は払わなくていいです。もう何も送らなくていいです。', '信頼できる大人を一人えらんで、この画面を見せてください。傷つけてくるのが家の大人なら、ここにある連絡先のどれかに話してください。'] },
  minutos: { feito: 'できました', ponte: '危機対策室を開く' },
  abrir: {
    titulo: 'OpenPOL記録を作る', frase: '番号つきで、すぐにできます。同時に、あなたの調査ノートも始まります。起きたこと、証拠、期限を、ひとつの場所にまとめられます。終わったと言えるのは、あなただけです。',
    verdade: ['OpenPOLの誰かが読むことも、返事をすることもありません。', 'すべて、この端末の中だけに残り、あなたが作る合言葉で鍵がかかります。'],
    quem: '攻撃されたのは誰ですか？', voce: 'あなただけが見るところ', voceFrase: 'ここには、あなたが誰かわかることを書きます。ほかとは分けて保存し、ケースには決して入れません。全部、空白のままでもかまいません。', nome: '名前、または呼ばれたい名前', palavras: '起きたことを、自分の言葉で', recarregou: 'ページが読み込みなおされました。安全のため、あなたが誰かわかることは保存していませんでした。よければ、もう一度書いてください。',
    fraseTitulo: '合言葉を作る', fraseTexto: 'ノートに鍵をかける言葉です。4つ以上の言葉を、間に空白を入れて並べてください。', sugerir: '合言葉の案を出す', campo: '合言葉', repete: '合言葉をもう一度', mostrar: '書いた文字を表示する', esquecer: '合言葉を忘れると、誰にも開けられません。私たちにもできません。自分だけが見られる場所に、書いておいてください。', consinto: '攻撃されたのは自分です。または、攻撃された人の代わりに話しています。この記録を作ります。', botao: '作って、この端末に保存する', guardando: '保存しています…',
    erros: { 'frase-curta': 'ちがう言葉を4つ以上、間に空白を入れて並べてください。空白も入れて、全部で16文字以上必要です。', 'frase-em-uso': '別の合言葉にしてください。', diferente: '2つの合言葉が同じではありません。確かめてください。', consinto: '記録を作る、というところに印をつけてください。', guardar: 'このブラウザーでは保存できませんでした。プライベートモードをやめるか、端末の空きを増やして、もう一度試してください。' }
  },
  trancado: { titulo: 'あなたのノート', frase: '開くには、合言葉を書いてください。', campo: '合言葉', abrir: '開く', abrindo: '開いています…', erro: 'この合言葉では、この端末にあるものは何も開きませんでした。確かめて、落ち着いてもう一度試してください。何度でも試せます。', trazer: '持ち出したファイルがある', trazido: 'ファイルをここに保存しました。次に、合言葉を書いてください。', estranho: 'これは、OpenPOLの鍵つきファイルではありません。', jaEsta: 'このファイルは、もうこの端末にあります。合言葉を書くだけで開けます。', esqueci: '合言葉を忘れた', esqueciTexto: '合言葉がないと、誰にも開けられません。私たちにもできません。この端末に保存したものを消して、最初から始めることはできます。', apagar: 'この端末から全部消す', apagarCerteza: 'ここに保存したノートを、全部消します。この端末を使う、ほかの人のノートも消えます。元には戻せません。', semTempo: 'しばらく動きがなかったので、ノートを閉じました。何もなくなっていません。' },
  meu: {
    titulo: '私の調査ノート', dia: n => `${n}日目`, verBO: n => `記録番号 ${n} を見る`, aberto: d => `${d}に始めました。`, exemploFrase: '例：進行中のケースは、こんなふうになります。', exemploFeito: 'この例では、2つのサイトが動画を消し、残りは1つになります。', resolvidoFrase: n => `例：${n}日で解決したケースは、こんなふうになります。`, feito: (p, n) => `ここまでに終えた手順：${p}、書きとめた証拠：${n}件。`,
    semInvestigar: 'この端末の中だけに保存しています。まだ、誰も調べていません。',
    estados: { acao: 'できることが、ひとつあります。', espera: '返事の期限を数えています。', vigilia: '今、待っているものはありません。ノートは、ここに残っています。', solucionado: '解決したと、あなたが確かめました。', pausado: 'あなたが止めました。', encerrado: 'いつでも、また始められます。' },
    depende: 'あなたにしかできないのは、これだけです', dependeNada: 'あなたにしかできないこと', nada: '今日、あなたがすることはありません。休んでください。', nadaReal: 'ここに書いてある手順で、今日することはもうありません。', nadaRealPorque: 'OpenPOLでは、誰もこのケースを担当していません。助けが必要なときは、公式の連絡先に話してください。', nadaPausa: 'あなたの希望どおり、すべて止まっています。いつでも、また始められます。', nadaFim: 'もう、することはありません。', prazo: q => `期限が過ぎました：${q}。返事はありましたか？`, sim: 'はい、ありました', nao: 'まだです', prova: '証拠があれば、ひとつ書きとめてください。', provaPorque: 'いつの、どこにある証拠かを書いておくと、なくしにくくなります。', pedido: '依頼を読んで、署名してください。', pedidoPorque: 'あなたの署名がなければ、あなたの名前では何も出せません。', anotar: '証拠を書きとめる', ler: '依頼を読む', boletim: 'OpenPOL記録を書き足してください。', boletimPorque: '日にち、場所、失ったもの、相手について知っていること。わからないところは、空白のままでかまいません。', preparar: '記録を書き足す', semBoletim: 'このままにする',
    mudou: '変わったこと', novo: '新着', ninguem: '一緒にいる人', cuida: '今日の担当', real: '今は、あなただけです。この端末が、日数と期限を数えています。このケースには、まだ隠密衆（おんみつしゅう）もAIもつながっていません。OpenPOLの誰かが返事をすることもありません。調査ノートが終わるのは、あなたが終わりと言ったときだけです。', verExemplo: '進行中の見本を見る', verResolvido: '解決した見本を見る', gente: f => `この例では、${f}人がケースに加わります。`, vigia: 'この例では、本人が眠っている間に、AIがほかの国で同じアカウントをさがします。盾の光は、ひとつひとつがケースに加わった人を表します。盾が閉じるのは、解決したときだけです。', fechou: 'この例では、攻撃された本人が解決を確かめたときにだけ、盾が閉じます。また起きたら、これまでにわかったことを全部持って、調査ノートをもう一度開きます。', outroResolvido: '次は、解決したケースを見る',
    lugares: '調査ノートの中', mais: 'できること', menu: { prova: '証拠を書きとめる', prazo: '期限を書きとめる', boletim: '自分のOpenPOL記録を見る', pedido: '依頼を読んで署名する', acessos: '自分のデータを見た人', dados: '持ち出す、止める、終える、消す', falar: '誰かに話す' }, trancar: '鍵をかけて出る', sairExemplo: '見本を閉じる', falhou: '最後の変更を、この端末に保存できませんでした。出る前に、鍵つきのファイルを持ち出してください。', apagado: 'このノートは、別の画面で消されました。', mexido: '注意：あなたのデータを見た人の記録が、このページの外で書きかえられています。'
  },
  prova: { titulo: '証拠を書きとめる', frase: 'ここには、証拠がどこにあるかを書きます。写真も、動画も、ファイルも受け取りません。', tipo: '何を保存しましたか？', nota: 'どこにあって、何がわかるか', dica: '例：3日のやりとりの写真。「書類」フォルダーの中。パスワードは書かないでください。', botao: '書きとめたことを保存', lista: 'もう書きとめたもの', escolha: '証拠の種類を選んでください。' },
  prazo: { titulo: '期限を書きとめる', frase: '誰の返事を待っていますか？この端末が、日数を数えます。', quem: '返事をする相手', dias: '何日以内か', botao: '数えはじめる', erro: '日数を、1から365までの数で書いてください。', lista: '書きとめた期限', ate: n => `${n}日目まで`, estado: { correndo: '期限内', perdido: '期限切れ', respondido: '返事あり' } },
  pedido: { titulo: '読んで、署名する', frase: 'これは、あなたの名前で書いた依頼です。落ち着いて読んでください。あなたが署名しないかぎり、外には出ません。', destino: '誰への依頼ですか？', detalhe: '書き足したいことはありますか？', montar: '依頼を作る', mudar: '依頼を直す', texto: '依頼の文章', identifica: 'あなたの名前と連絡先は、最後に出ます。見るのは、依頼を受け取った相手だけです。', li: '依頼を全部読みました。この内容でかまいません。', assinar: '署名する', falta: '全部読んだ、というところに印をつけてください。', pronta: '依頼ができました。活動が始まったら、OpenPOLがあなたの代わりに届け、返事が来るまで求めつづけます。', hoje: '今日は、文章をコピーして、公式の窓口に送ってください。', assine: 'あとは、あなたの署名だけです。', copiar: '文章をコピー', copiado: 'コピーしました', assinado: d => `${d}に署名しました。` },
  boletim: {
    titulo: 'あなたのOpenPOL記録', frase: 'これは、あなたのものです。もうこの端末に保存してあります。いつでも書き足せます。', semDado: '記入なし', completar: '記録を書き足す', selo: 'しるし', seloTexto: '1文字でも変わると、しるしも変わります。',
    tituloCompletar: 'OpenPOL記録を書き足す', fraseCompletar: 'わかるところだけ答えてください。空白のところは「記入なし」になります。',
    dia: '起きた日', diaDica: '何日も続いたときは、最初の日を入れてください。覚えていなければ、空白のままでかまいません。', hora: 'だいたいの時刻', onde: '起きた場所', ondeDica: 'アプリ、サイト、電話、または実際の場所。', fatos: '起きたことを、順番に', fatosDica: '見たこと、読んだこと、受け取ったものを書いてください。はっきりしないことは、はっきりしないと書いてください。', prejuizo: '失ったものがあれば、それも', prejuizoDica: '例：払った金額と、その日。', autor: '相手について知っていること', autorDica: '画面に出た番号、アカウント、口座など。相手をさがす必要はありません。完成したあとのシステムでは、ここに書いたことは捜査機関だけに渡ります。',
    futuro: 'その日は、まだ来ていません。日付を確かめてください。', guardarBO: '記録に保存', imprimir: '印刷', baixar: 'ファイルを保存', comCarimbo: '紙にもファイルにも、見本だという注意書きがつきます。警察に出すときは、下にある文章を使ってください。', abertoAviso: '記録には、あなたの名前が出ます。ファイルも紙も、見つけた人は誰でも読めます。', mudar: '直す',
    oficial: '警察への被害届も必要ですか？', oficialFrase: '銀行、保険会社、裁判所が、被害届を求めることがあります。出すか出さないかは、あなたの自由です。同じ文章が使えるので、コピーするだけです。', copiar: '文章をコピー', copiado: 'コピーしました',
    passos: ['文章を、警察のネットの受付に貼りつけるか、印刷して、今いる国の警察署に持っていってください。', '証拠の入った端末を持っていってください。何も消さないでください。届けたあとも、消さないでください。', '受理番号と控えをもらってください。', '捜査を進めるために、あなたからの申し出がほかに必要か、いつまでかを聞いてください。', '子どものはだかなどの写真や動画が関わっているときは、コピーしたり、人に見せたりしないでください。どこにあるかを、警察に伝えてください。'],
    feito: '警察に被害届を出しました', numero: '警察の受理番号（わかれば）', guardar: '保存', guardado: n => n ? `警察に被害届を出しました。受理番号：${n}。` : '警察に被害届を出しました。'
  },
  acessos: { dito: { 'recusou notificacao': '依頼を外に出しませんでした。', 'liberou notificacao': '依頼を外に出すことを認めました。', 'confirmou a solução': '解決したことを確かめました。', 'pediu uma pausa': '一時停止を頼みました。', 'encerrou sem solução': '解決しないまま終わりにしました。', 'reabriu o inquérito': '調査ノートをもう一度開きました。', 'quem foi atacado': 'あなた' }, titulo: '自分のデータを見た人', frase: 'どの行にも、前の行のしるしがついています。誰かが1行でも変えると、わかります。', ninguem: 'OpenPOLの人は、誰もあなたのデータを見ていません。データは、この端末から出ていません。', dica: '開いた覚えのない記録があれば、誰かがあなたの合言葉を知っています。', inteiro: '記録はそのままです。誰も書きかえていません。', mexido: n => `${n}行目を、誰かが書きかえています。`, exemplo: 'この見本では、ケースの一部でも読んだ人が下に出ています。名前を見た人はいません。' },
  dados: {
    titulo: 'データは、あなたのもの', levar: '持ち出す', fechado: '鍵つきのファイル', fechadoTexto: 'あなたの合言葉でしか開きません。写しを残すときや、端末をかえるときに使えます。', aberto: '読めるファイル', abertoTexto: '見つけた人は、誰でも読めます。',
    solucao: '解決しましたか？', solucaoTexto: 'そう言えるのは、あなただけです。', solucaoBotao: 'はい、解決しました', solucaoCerteza: '起きたことは解決した、ということでいいですか？また起きたら、もう一度開けます。', voltou: 'また同じことが起きた',
    pausar: '一時停止', pausarTexto: '全部止まります。止まっている間は、あなたの名前では何も出せません。', retomar: 'また始める', encerrar: '解決しないまま終える', encerrarTexto: '決めるのは、あなたです。理由を言う必要はありません。ノートは残るので、また始めることもできます。', encerrarCerteza: 'あなたの決めたとおり、調査ノートはここで止まります。',
    apagar: '全部消す', apagarTexto: 'この調査ノートを、この端末から消します。持ち出したファイルは、あなたの手もとに残ります。', apagarCerteza: 'この端末から、あなたの調査ノートを消します。元に戻すことは、誰にもできません。私たちにもできません。', sim: 'はい、確定します', nao: 'いいえ、戻ります', apagou: '消しました', apagouFrase: 'あなたの調査ノートは、もうこの端末にありません。公式の連絡先は、「連絡先」のページでいつでも見られます。'
  },
  falar: { titulo: '誰かに話す', frase: 'これらは、実際に使える、OpenPOLとは別の外部の連絡先です。私たちは、まだ相談を受け付けていません。' }
};
