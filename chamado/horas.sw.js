// How much work or money gives one vote, in Swahili. The numbers live in conselho/marco.js (VOTO).
export default {
  lang: 'sw',
  frase: (horas, valor) => `Saa ${horas} za kufanya kazi unayoijua zinakupa kura moja inayodumu kwa mwaka mmoja. Kama huwezi kuzitoa zote, kila dola ${valor} zinahesabiwa kama saa moja.`,
  razao: 'Thamani ya saa moja hapa ni sawa na wastani wa thamani ya saa moja ya kazi duniani.',
  primeira: horas => `Baraza la kwanza litachaguliwa na wale tu wenye saa ${horas} za kazi iliyokaguliwa na kukubaliwa. Wale ambao hawafikishi saa ${horas} bila kuongeza mchango wa pesa watapiga kura baada ya hapo, kwa mambo yatakayofuata.`,
  breve: 'Hivi karibuni utaweza kuchangia pesa. Kazi unayofanya hapa tayari inahesabiwa kwa ajili ya kura.',
  nunca: 'Aliyeshambuliwa halipi kamwe.',
  doar: {
    h: 'Idadi ya saa zinazotokana na mchango wako', rotulo: 'Idadi ya saa unazotaka kutoa kwa pesa',
    da: (horas, valor) => `${horas === 1 ? 'Saa 1 ya kazi' : `Saa ${horas} za kazi`}: dola ${valor}`,
    falta: horas => horas === 1 ? 'Ukiongeza saa 1 ya kazi, utakuwa na kura moja inayodumu kwa mwaka mmoja.' : `Ukiongeza saa ${horas} za kazi, utakuwa na kura moja inayodumu kwa mwaka mmoja.`,
    chega: 'Inatosha kwa kura moja inayodumu kwa mwaka mmoja.', demais: 'Kinachozidi hapo tayari kinahesabiwa ili uendelee kupiga kura.',
    colunas: ['Mchango', 'Unahesabiwa kama', 'Zinazobaki ili upate kura'], dolares: v => `Dola ${v}`, horas: h => h === 1 ? 'Saa 1 ya kazi' : `Saa ${h} za kazi`, nada: 'Hakuna',
    lista: [
      continuar => `Michango kadhaa inajumlishwa, pamoja na kazi yako. Ili uendelee kupiga kura, zinahitajika saa ${continuar} kila mwaka.`,
      () => 'Mchango ulio chini ya thamani ya saa moja pia unakaribishwa, lakini hauhesabiwi kwa ajili ya kura.',
      () => 'Kura zinazotokana na michango ya pesa hazizidi kamwe theluthi moja. Zikiwa nyingi mno, droo ya wazi inaamua zipi zihesabiwe.',
      () => 'Kuchangia pesa hakukupi jukumu, kipaumbele wala kura ya pili.'] },
  conta: { abrir: 'Thamani ya saa moja inatoka wapi', p: ['Hii ni hesabu yetu wenyewe, ya makadirio. Mwaka 2025, takriban dola trilioni 62 zilikwenda kwa watu wanaofanya kazi: 52.6% ya uchumi wa dunia.', 'Tulizigawa kwa watu bilioni 3.56 wanaofanya kazi, kwa saa 41 kwa wiki, mwaka mzima. Jibu ni zaidi kidogo ya dola 8.', 'Tunairudia hesabu hii mara moja kwa mwaka, mbele ya macho ya wote. Mabadiliko hayamhusu mtu ambaye tayari ana kura.'],
    fontes: [['Benki ya Dunia', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'], ['ILO, sehemu ya kazi katika uchumi', 'https://doi.org/10.54394/AHRT2681'], ['ILO, saa za kazi kwa wiki', 'https://ilostat.ilo.org/topics/working-time/']] },
  preco: 'Inayohesabiwa ni bei ya bitcoin ya siku ya kutuma. Kwa kuwa inapanda na kushuka, tunakubali kiasi kikipungua kwa hadi 10%.',
  hoje: (valor, quando, dolares) => `Kwa bei ya tarehe ${quando}, dola ${dolares} ni bitcoin ${valor}, kiasi kinachoishia na namba zako.`,
  semPreco: dolares => `Angalia kwenye pochi yako dola ${dolares} ni bitcoin ngapi leo. Tuma kiasi hicho, au zaidi kidogo, kikiishia na namba zako.`,
  tarefa: {
    conta: horas => horas === .5 ? 'Inahesabiwa kama nusu saa ya kazi.' : horas === 1 ? 'Inahesabiwa kama saa 1 ya kazi.' : `Inahesabiwa kama saa ${horas} za kazi.`, combinar: 'Idadi ya saa inakubaliwa mapema, pamoja na timu.', rapida: 'Inaingiza jina lako kwenye orodha. Haiongezi saa.',
    coluna: 'Idadi ya saa', combinarCurto: 'Ya kukubaliana', rapidaCurto: 'Jina tu kwenye orodha',
    p: (horas, teto) => `Haya ni mapendekezo. Unaweza pia kupendekeza unachojua kufanya: timu inakubaliana nawe mapema idadi ya saa zake, na mwanachama mwingine anaikagua kazi iliyofanyika na kuikubali. Ukiwa na saa ${horas} zilizokubaliwa, una kura moja inayodumu kwa mwaka mmoja. Ukirudia kazi maalumu ileile, hazihesabiwi zaidi ya saa ${teto}.` }
};
