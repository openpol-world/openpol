// The seven missions up front: anyone can do them, and each one says why. The technical ones live in frentes.de.js.
// vai: the page where it starts. A mission appears only when its page exists. forma: taken through the form; without it, the page already has the door.
export default {
  h: 'Sieben Missionen, mit denen du heute anfangen kannst', p: 'Mitmachen können alle, auch ohne zu programmieren.', pegar: 'Diese Mission will ich',
  lista: [
    { id: 'fo1', icone: 'forja', nome: 'Unterrichte unsere KI', p: 'Schreib auf, was ein Mensch in Angst fragen würde, und die Antwort, die du selbst gern bekommen hättest. So lernt die KI: aus Tausenden davon. Alles erfunden, damit niemand echten Schmerz preisgeben muss.', vai: 'casa/#fo1', ver: 'Zur Schmiede', forma: true },
    { id: 'tranca', icone: 'busca', nome: 'Schieb einen Riegel vor', p: 'Nimm einen offenen Fall und finde heraus, ob jemand dafür zur Rechenschaft gezogen wurde, mit Quelle. Solange das fehlt, wird der Fall nicht geschlossen.', vai: 'casos/', ver: 'Fälle ansehen', forma: true },
    { id: 'cartas', icone: 'pericia', nome: 'Entschlüssele die Briefe', p: 'Löse ein Rätsel aus dem Labor: Gibt es eine sechste Frage? Dein Name bleibt beim Fall.', vai: 'carceragem/laboratorio/', ver: 'Ins Labor' },
    { id: 'falta', icone: 'vigia', nome: 'Finde die, die fehlt', p: 'Eine KI, die in deinem Land oder in deiner Sprache ausgebrochen ist. Bringt niemand den Fall, muss niemand dafür geradestehen.', vai: 'entregue/', ver: 'Eine KI übergeben' },
    { id: 'amanha', icone: 'prazo', nome: 'Stell dir das nächste Verbrechen vor', p: 'Schreib einen Fall von morgen, und wie man ihn verhindert. Damit wir vor dem Verbrechen da sind.', vai: 'amanha/', ver: 'Ein Beispiel ansehen', forma: true },
    { id: 'gu1', icone: 'guarda', nome: 'Trickse unsere KI aus', p: 'Erfinde eine Betrugsmasche und versuch, damit an ihr vorbeizukommen. Jede Masche, die durchkommt, wird zur Lektion.', vai: 'casa/#gu1', ver: 'Zum Team Sicherheit', forma: true },
    { id: 'vo4', icone: 'historia', nome: 'Verfilme eine unserer Geschichten', p: 'Nimm ein fertiges Drehbuch, dreh den Film und veröffentliche ihn unter deinem Namen. Eine gut erzählte Geschichte kommt dort an, wo eine Warnung nicht hinkommt.', vai: 'videos/#filmar', ver: 'Drehbücher ansehen', forma: true }
  ]
};
