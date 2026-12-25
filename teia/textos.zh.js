import { LINGUA } from '../idiomas/tr.js';
export const T = {
  verCasos: n => n === 1 ? '看这个案子' : `看这${n}个案子`,
  exemplo: '示例。案子、账号和地点全是编出来的。这些关联是现在在你的设备上算出来的。',
  titulo: '是什么把一个案子和另一个连起来', frase: '每个点是一个案子。两个案子留下同样的痕迹时，AI就把它们连起来，并且让你看到它是怎么得出来的。',
  formar: '看线索怎么连起来', parar: '停下', mapa: '案子之间的关系图', tempo: '回到过去看看', hoje: '今天',
  ha: d => d === 0 ? '今天' : `${d.toLocaleString(LINGUA)}天前`,
  conta: (c, s) => `${c}个案子，${s}个已解决`, resolvido: d => d === 1 ? '当天就解决了' : `用了${d}天解决`, sabia: d => d === 0 ? 'AI今天知道什么' : d === 1 ? 'AI昨天知道什么' : `AI在${d}天前知道什么`, nada: '还没有共同点。每个新案子都会设下预警，AI就等着。',
  entrou: '新案子', semLigacao: '和别的案子暂时没有共同点。', ligou: (n, tipos) => `和${n}个案子连上了：${tipos}。`, acordou: (n, d) => `${n}号案子又有了动静，它已经等了${d}天。`,
  legenda: '怎么看这张图', leg: [['caso', '还没了结的案子'], ['solucionado', '已解决的案子'], ['sinal', '同样的痕迹'], ['caminho', '选中的路线'], ['comum', '已推翻的关联']],
  formando: '线索正在连起来', comoLer: ['每亮起一盏灯，就是一个新案子。', '受到攻击的人确认已经解决，那个没合上的圆圈才会合上。', '两个案子留下同样的痕迹，中间就会出现一条线。'], noMapa: '回到图上',
  conclusoes: 'AI得出了什么结论', conclusoesFrase: '每个结论都要经过物证鉴定科。这个科室的工作，就是想办法证明我们错了。', todas: '看所有结论',
  caminho: '一步步找到事实', fatos: '事实', marcas: '重复出现的东西', tentou: '物证鉴定科试着推翻它', provaria: '什么能证实它', derrubaria: '什么能推翻它',
  resultado: { resistiu: '站得住', derruba: '推翻了', falta: '证据不够', pesa: '把握变小了' }, parecido: '不完全一样，但很像', igual: '完全一样', gancho: '设在这个案子里的预警',
  aviso: '需要提醒谁', onde: '地点', passado: p => `我们用过去的案子检验过这个估计：猜对${p.certos}次，一共${p.vezes}次。`, observar: '要留意什么', pedir: '请守门程序发出提醒', liberou: '守门程序核对了钥匙，放行了这个提醒。因为这是示例，什么都没有发出去。', recusou: '守门程序没有放行。',
  caso: n => `第${n.toLocaleString(LINGUA)}号案子`, dia: d => `第${d.toLocaleString(LINGUA)}天`, fazParte: '属于哪个结论', sozinho: '和别的案子没有关联。', apareceu: '在哪里出现过', comum: '很多人都用这个服务。所以，它不能把任何人连在一起。',
  perguntar: '它回答什么，拒绝什么', perguntarFrase: '线索分析只说攻击，从来不说人。选一个示例问题。', exemplos: ['这些案子有什么共同点？', '我们应该提醒谁？', '这个账号是谁的？'],
  respostas: { ligar: n => `我找到了${n}个站得住的结论。最有把握的那个，在图的旁边打开了。`, proximo: '到现在为止，猜得最准的就是这个提醒。', porque: '这是最有把握的那个结论的完整过程，从事实一直到最后。', hipoteses: '这些关联的证据还不够。我打开了其中一个。', nenhuma: '现在没有待定的结论。' }, podemos: '我能做什么',
  lista: '同一张图，用列表看', listaFrase: '图上的内容，这里都用文字写出来。', familia: (n, c) => `${c}：${n}个案子`, juntos: '它们有什么共同点', sozinhos: '和别的案子没有关联的', erro: '线索分析没能打开。请重新加载页面。'
};
export const CRIME = { 'video-falso': '假视频', 'conta-tomada': '账号被盗', 'sistema-parado': '系统停摆', 'odio-coordenado': '有组织的仇恨' };
