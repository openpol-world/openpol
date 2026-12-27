// How much work or money gives one vote, in German. The numbers live in conselho/marco.js (VOTO).
export default {
  lang: 'de',
  frase: (horas, valor) => `${horas} Stunden von dem, was du gut kannst, geben dir eine Stimme, für ein Jahr. Wenn du nicht alle geben kannst, zählen je ${valor} Dollar als eine Stunde.`,
  razao: 'Eine Stunde ist so viel wert, wie eine Stunde Arbeit weltweit im Durchschnitt wert ist.',
  primeira: horas => `Den ersten Rat wählt nur, wer ${horas} Stunden anerkannte Arbeit hat. Wer nur mit einer Spende auf ${horas} Stunden kommt, stimmt erst bei späteren Abstimmungen mit.`,
  breve: 'Geld spenden kannst du bald. Die Arbeit, die du hier machst, zählt schon jetzt für die Stimme.',
  nunca: 'Wer angegriffen wurde, zahlt nie.',
  doar: {
    h: 'Als wie viele Stunden deine Spende zählt', rotulo: 'Stunden, die du in Geld geben willst',
    da: (horas, valor) => `${horas === 1 ? '1 Stunde' : `${horas} Stunden`}: ${valor} Dollar`,
    falta: horas => horas === 1 ? 'Mit 1 weiteren Stunde Arbeit hast du eine Stimme, für ein Jahr.' : `Mit ${horas} weiteren Stunden Arbeit hast du eine Stimme, für ein Jahr.`,
    chega: 'Das reicht für eine Stimme, für ein Jahr.', demais: 'Was darüber liegt, zählt schon dafür, dass du weiter abstimmen kannst.',
    colunas: ['Spende', 'Zählt als', 'Fehlt für eine Stimme'], dolares: v => `${v} Dollar`, horas: h => h === 1 ? '1 Stunde' : `${h} Stunden`, nada: 'Nichts',
    lista: [
      continuar => `Mehrere Spenden werden zusammengezählt, auch mit deiner Arbeit. Um weiter abzustimmen, brauchst du ${continuar} Stunden in jedem Jahr.`,
      () => 'Auch eine Spende unter einer Stunde ist willkommen. Für die Stimme zählt sie nicht.',
      () => 'Stimmen durch Spenden machen nie mehr als ein Drittel aus. Gibt es zu viele, entscheidet eine öffentliche Auslosung, welche zählen.',
      () => 'Spenden bringt kein Amt, keinen Vorrang und keine zweite Stimme.'] },
  conta: { abrir: 'Woher der Wert einer Stunde kommt', p: ['Das ist unsere eigene, grobe Rechnung. Im Jahr 2025 gingen rund 62 Billionen Dollar an die Menschen, die arbeiten: 52,6 % der Weltwirtschaft.', 'Das haben wir auf 3,56 Milliarden Menschen mit Arbeit verteilt, bei 41 Stunden pro Woche, das ganze Jahr lang. Heraus kommen etwas mehr als 8 Dollar.', 'Wir rechnen das einmal im Jahr neu, für alle sichtbar. Wer schon eine Stimme hat, ist von der Änderung nicht betroffen.'],
    fontes: [['Weltbank', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'], ['ILO, Anteil der Arbeit an der Wirtschaft', 'https://doi.org/10.54394/AHRT2681'], ['ILO, Stunden pro Woche', 'https://ilostat.ilo.org/topics/working-time/']] },
  preco: 'Es zählt der Bitcoin-Preis am Tag der Zahlung. Weil er schwankt, nehmen wir bis zu 10 % weniger an.',
  hoje: (valor, quando, dolares) => `Zum Kurs vom ${quando} sind ${dolares} Dollar mit deinen Endziffern ${valor} Bitcoin.`,
  semPreco: dolares => `Sieh in deiner Wallet nach, wie viel ${dolares} Dollar heute sind. Sende diesen Betrag oder etwas mehr, mit deinen Endziffern am Schluss.`,
  tarefa: {
    conta: horas => horas === .5 ? 'Zählt als eine halbe Stunde.' : horas === 1 ? 'Zählt als 1 Stunde.' : `Zählt als ${horas} Stunden.`, combinar: 'Die Stunden werden vorher mit dem Team abgesprochen.', rapida: 'Bringt deinen Namen auf die Liste. Bringt keine Stunden.',
    coluna: 'Stunden', combinarCurto: 'Nach Absprache', rapidaCurto: 'Nur der Name auf der Liste',
    p: (horas, teto) => `Das sind Vorschläge. Du kannst auch selbst vorschlagen, was du gut kannst: Das Team vereinbart vorher mit dir, wie viele Stunden es zählt, und ein anderes Mitglied prüft die fertige Arbeit und erkennt sie an. Mit ${horas} anerkannten Stunden hast du eine Stimme, für ein Jahr. Wiederholst du dieselbe Mission, zählen höchstens ${teto} Stunden.` }
};
