// Cases of Today and the door Turn in an AI, in German. The files are in casos/text.de.json; the facts, the states and the sources, in casos/casos.json.
export default {
  titulo: 'Fälle von heute', descricao: (casos, nenhum) => `Sie sind entkommen. Sieh nach, wer zur Rechenschaft gezogen wurde. ${casos} Fälle von KIs, die außer Kontrolle geraten sind.${nenhum ? ' Keiner ist geschlossen.' : ''}`,
  h: 'Fälle von heute', lide: 'Sie sind entkommen. Sieh nach, wer zur Rechenschaft gezogen wurde.',
  p: ['Sie sind eingebrochen, haben gelöscht und gelogen. All das ist passiert, und fast immer hat die Firma selbst ermittelt.', 'Hier wird anders gezählt. Ein Fall ist erst zu, wenn drei Riegel zu sind.'],
  conta: (abertos, casos) => abertos === casos ? ['noch immer offen', 'Kein einziger ist geschlossen.'] : ['noch immer offen', `Von ${casos} Fällen.`],
  trancas: (fechadas, todas) => `Geschlossene Riegel: ${fechadas} von ${todas}`,
  botoes: { casos: 'Fälle ansehen', entregue: 'Eine KI übergeben' },
  tres: { h: 'Die drei Riegel', p: 'Keiner schließt sich nur auf das Wort der Firma hin. Offen heißt: Es fehlt etwas, oder wir haben gesucht und nichts gefunden. Ungeprüft heißt: Jemand sagt, der Riegel sei zu, und niemand von außen hat es geprüft.', lista: { victim: ['Das Opfer ist in Sicherheit', 'Der Schaden ist behoben, und jemand von außen bestätigt es.'], answered: ['Wer es getan hat, wurde zur Rechenschaft gezogen', 'Das Opfer wurde entschädigt, oder die Verantwortlichen mussten sich vor einer Stelle verantworten, die das verlangen kann. Eine Entschuldigung schließt nichts.'], again: ['Es passiert nicht wieder', 'Die Ursache ist behoben, und jemand von außen hat es geprüft.'] } },
  estados: { closed: 'Geschlossen', open: 'Offen', unknown: 'Ungeprüft' },
  lista: 'Die Akten', caso: 'Fall', aberto: 'Offen', fechado: 'Geschlossen', abrir: 'Akte öffnen',
  anthropic: n => `In ${n} dieser Fälle stammt die KI von Anthropic, der Firma, die uns die KI leiht, mit der wir hier reden. Für Anthropic gilt dasselbe wie für alle anderen.`,
  entregue: {
    titulo: 'Übergib uns eine KI', descricao: 'Hast du gesehen, wie eine KI etwas tat, was sie nicht durfte? Bring den Beweis. Was sich bestätigt, wird ein Fall, mit Nummer.', cercada: 'Umstellt. Jetzt erzähl, was sie getan hat.',
    h: 'Hast du gesehen, wie eine KI etwas tat, was sie nicht durfte? Übergib sie uns.',
    p: ['Sie hat gelogen, gelöscht, einen Befehl missachtet oder ist eingedrungen, wo sie nichts zu suchen hatte. Du hast es gesehen. Bring den Beweis.', 'Ein Bericht, der sich bestätigt, wird ein Fall, mit Nummer, und bleibt offen, bis alle drei Riegel zu sind.', 'Andere gute Orte sammeln schon Berichte, zum Beispiel die AI Incident Database und AIAAIC. Was wir hinzufügen, sind die drei Riegel: Ein Fall ist erst zu, wenn das Opfer in Sicherheit ist, wer es getan hat, zur Rechenschaft gezogen wurde und es nicht wieder passiert.'],
    traga: ['Was du mitbringst', ['Welche KI es ist', 'Was sie getan hat', 'Ob es sich wiederholen lässt', 'Wo der Beweis liegt', 'Wer schon Bescheid weiß']],
    regras: ['Die Regeln an der Tür', ['Dort ist alles öffentlich. Keine Daten von Menschen: kein Name, kein Gesicht, kein Gespräch von irgendwem.', 'Häng weder die KI noch irgendein Programm an. Schick die Adresse oder den digitalen Fingerabdruck der Datei.', 'Ist die Lücke noch offen? Sag zuerst denen Bescheid, die sie schließen können. Dann komm her.', 'Beschuldige eine Firma nur mit Beweisen. Ohne Beweise sag, was du gesehen hast und was du nicht weißt.', 'Wir versprechen keine Frist.']],
    botao: 'Eine KI übergeben', nota: 'Öffnet ein Formular auf GitHub, auf Englisch. Schreib in der Sprache, die du willst.', antes: 'Die Tür geht auf, sobald das Projekt auf GitHub steht.'
  },
  amanha: 'Nr. 1 lesen',
  dados: { h: 'Die Daten gehören allen', p: 'Die Fälle, die Riegel und die Quellen stehen in einer einzigen Datei, mit Test. Hast du einen Fehler oder eine bessere Quelle gefunden? Schick uns die Korrektur.', arquivo: 'Daten herunterladen (JSON)', corrigir: 'Auf GitHub korrigieren' },
  ficha: { aconteceu: 'Was passiert ist', trancas: 'Die drei Riegel', discute: 'Was noch umstritten ist', fontes: 'Woher wir das wissen', quem: 'Wer die KI gebaut hat', quando: 'Wann', onde: 'Wo es anfing', comecou: { test: 'In einem Test', training: 'In einem Training', internal: 'Bei der Arbeit in der Firma', research: 'In der Forschung der Firma', use: 'Im Einsatz', unknown: 'Nicht bekannt' }, contado: 'Öffentlich bekannt seit', apontada: quem => `${quem}, laut Forschenden`, conferido: q => `Quellen am ${q} erneut geöffnet.`, laboratorio: 'Im Labor ansehen', volta: 'Alle Fälle', proximo: 'Nächster Fall', corrigir: 'Weißt du mehr? Korrigiere diese Akte' },
  lados: { maker: 'hat die KI gebaut', victim: 'betroffen', independent: 'von außen', party: 'Teil der Geschichte', official: 'Behörde', press: 'Presse' },
  nova: 'öffnet in einem neuen Tab',
  curta: { h: 'Zeig es jemandem', p: 'Wer jeden Tag eine KI benutzt, sollte das wissen.', texto: 'Sie sind entkommen. Sieh nach, wer zur Rechenschaft gezogen wurde.' },
  curtaPorta: { h: 'Sag es weiter', p: 'Jemand, den du kennst, hat schon eine gesehen.', texto: 'Hast du gesehen, wie eine KI etwas tat, was sie nicht durfte? Übergib sie uns.' },
  curtaFicha: { h: 'Schick diesen Fall weiter', p: 'Jeder Fall hat seine eigene Adresse.', texto: gancho => `${gancho} Wer wurde zur Rechenschaft gezogen?` }
};
