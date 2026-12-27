// The seven missions up front, in Simplified Chinese: anyone can do them, and each one says why. The technical ones live in frentes.zh.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: '七项任务，今天就能开始', p: '谁都能做，不用会编程。', pegar: '我来做这项任务',
  lista: [
    { id: 'fo1', icone: 'forja', nome: '教我们的AI', p: '写下一个心里害怕的人会问什么，再写下你当时最希望得到的回答。AI就是这样，从成千上万段对话里学会的。内容全都是编的，不让任何人把真实的伤痛摆出来。', vai: 'casa/#fo1', ver: '看看铁匠铺', forma: true },
    { id: 'tranca', icone: 'busca', nome: '锁上一把锁', p: '挑一个未结案件，查清有没有人为此被追究责任，并附上来源。没有人被追究责任，案子就不能结。', vai: 'casos/', ver: '查看案件', forma: true },
    { id: 'cartas', icone: 'pericia', nome: '破译那些信', p: '解开实验室里的一个谜：到底有没有第六个问题？你的名字会留在这个案子里。', vai: 'carceragem/laboratorio/', ver: '走进实验室' },
    { id: 'falta', icone: 'vigia', nome: '找出漏掉的那一个', p: '在你的国家，或者在说你这种语言的地方，有没有逃走的AI？案子没人报上来，就没人追究。', vai: 'entregue/', ver: '送AI归案' },
    { id: 'amanha', icone: 'prazo', nome: '想象下一起犯罪', p: '写一个“明日案件”，再写出拦住它的办法。我们要赶在它前面。', vai: 'amanha/', ver: '看一个例子', forma: true },
    { id: 'gu1', icone: 'guarda', nome: '骗过我们的AI', p: '编一个骗局，试着从它眼皮底下混过去。每一个混过去的骗局，都会变成一课。', vai: 'casa/#gu1', ver: '看看安保小组', forma: true },
    { id: 'vo4', icone: 'historia', nome: '挑一个我们的故事，拍出来', p: '拿一份写好的脚本，拍出来，用自己的名字发布。一个好故事，能到达一句提醒到不了的地方。', vai: 'videos/#filmar', ver: '查看脚本', forma: true }
  ]
};
