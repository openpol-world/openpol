// The seven missions up front: anyone can do them, and each one says why. The technical ones live in frentes.sw.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'Kazi maalumu saba za kuanza leo', p: 'Mtu yeyote anaweza kuzifanya. Huhitaji kujua kuandika programu za kompyuta.', pegar: 'Naitaka kazi hii',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'Ifundishe AI yetu', p: 'Andika ambacho mtu mwenye hofu angeuliza, na jibu ambalo wewe ungependa kupewa. Hivyo ndivyo AI inavyojifunza, kwa maelfu ya mifano hiyo. Yote ni ya kubuni, ili mtu yeyote asianike maumivu yake ya kweli.', vai: 'casa/#fo1', ver: 'Ona Karakana', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'Funga kufuli moja', p: 'Chukua kesi iliyo wazi na utafute kama kuna aliyewajibishwa, pamoja na chanzo cha habari. Asipowajibishwa mtu, kesi haifungwi.', vai: 'casos/', ver: 'Ona kesi', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'Fumbua barua', p: 'Tegua kitendawili cha maabara: je, kuna swali la sita? Jina lako linabaki kwenye kesi.', vai: 'carceragem/laboratorio/', ver: 'Ingia maabara' },
    { id: 'falta', icone: 'vigia', nome: 'Tafuta inayokosekana', p: 'AI iliyotoroka nchini kwako au katika lugha yako. Kesi isipoletwa na mtu, hakuna anayewajibishwa.', vai: 'entregue/', ver: 'Kabidhi AI' },
    { id: 'amanha', icone: 'prazo', nome: 'Wazia uhalifu unaofuata', p: 'Andika Kesi ya Kesho, pamoja na njia ya kuizuia. Lengo ni kufika kabla ya uhalifu.', vai: 'amanha/', ver: 'Ona mfano', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'Idanganye AI yetu', p: 'Buni mbinu ya utapeli na ujaribu kuipitisha bila AI kugundua. Kila mbinu inayopita inakuwa somo.', vai: 'casa/#gu1', ver: 'Ona timu ya Usalama', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'Igeuze hadithi yetu moja kuwa filamu', p: 'Chukua skripti iliyo tayari, igeuze kuwa filamu, na uichapishe kwa jina lako. Hadithi iliyosimuliwa vizuri hufika mahali ambapo onyo halifiki.', vai: 'videos/#filmar', ver: 'Ona skripti', forma: true }
  ]
};
