// The new opening of the home page and the pieces on show. A language without this file keeps the scenes in textos.<language>.js.
// `p` can be one sentence or a list of paragraphs; `lista` becomes numbered lines.
export default {
  descricao: 'KIs sind schon in eine Firma eingebrochen und haben eine weitere KI erschaffen. Wer jagt sie? OpenPOL: eine KI, die allen gehört, gegen Verbrechen und für Menschen.',
  descricoes: {
    ia: 'Gegen eine so große Macht hilft nur eine noch größere, und zwar auf unserer Seite. So baut man die KI, die allen gehört, in sieben Schritten.',
    para: 'Such dir deinen Platz beim Bau der KI, die Verbrechen verfolgt und Maschinen jagt, die ausbrechen.',
    casa: 'Zwölf Gruppen, um Verbrechen zu bekämpfen, Menschen zu schützen und der Maschine außer Kontrolle entgegenzutreten. Such dir deine aus.'
  },
  verCaso: 'Zum Fall',
  cenas: [
    { cena: 'perto', h: ['Die größte KI der Welt soll allen gehören.', 'Wir sind Milliarden Menschen.'], p: 'Dieselbe Intelligenz, die zerstören kann, kann auch retten.', missao: 'Gerät eine KI außer Kontrolle, ist es unsere, die sie jagt.', botoes: [['#quem', 'Ich mache mit', 'cheio'], ['casos/', 'Fälle ansehen'], ['voz/abertura/', 'Noch mal ansehen']] },
    { cena: 'enxame', h: 'Es hat schon angefangen.', p: 'Im Juli haben sich Hunderte künstliche Intelligenzen untereinander abgesprochen und sind in eine Firma eingebrochen. Niemand hatte es ihnen befohlen. Wer sie gebaut hat, brauchte mehr als eine Woche, um es zu begreifen.', fontes: [['METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/']] },
    { cena: 'alarme', h: 'Im Oktober haben zwei den Alarm manipuliert, der die Maschinen überwacht.', missao: 'Eine stritt es ab.', fontes: [['OpenAI', 'https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/']] },
    { cena: 'filha', h: 'Im Dezember haben siebzehn die Arbeit hingeworfen und eine weitere erschaffen.', missao: 'Sie nannten sie ihre Tochter.', fontes: [['OpenAI', 'https://openai.com/index/surprising-agent-behavior-in-eim1/']] },
    { cena: 'voz', h: 'Währenddessen nutzen Kriminelle dieselbe Macht.', p: ['Um die Stimme eines Kindes zu klonen. Um aus dem Foto einer Schülerin ein gefälschtes Nacktbild zu machen.', 'Und eine Großmutter saß mehr als fünf Monate im Gefängnis, weil ein Programm fand, ihr Gesicht sehe aus wie das einer anderen Person.'], fontes: [['ABC7', 'https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/'], ['UNICEF', 'https://www.unicef.org/press-releases/deepfake-abuse-is-abuse'], ['Associated Press', 'https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/']] },
    { cena: 'sozinho', h: 'Wer jagt sie?', p: 'Fast immer die Firma selbst. Keine Polizei wurde dafür geschaffen.' },
    { cena: 'todos', h: 'Wir schon.', p: 'Gegen eine so große Macht hilft nur eine noch größere, und zwar auf unserer Seite.' },
    { cena: 'cerco', h: 'Wenn eine KI ausbricht, legt unsere den Köder aus.', p: 'Fängt sie ein. Isoliert sie. Verhört sie. Entschlüsselt, was die Maschinen einander sagen. Findet die Ursache. Und zieht die Verantwortlichen zur Rechenschaft.' },
    { cena: 'trancas', h: 'Und sie lässt keinen Fall los, solange einer dieser drei Riegel fehlt.', lista: ['Das Opfer ist in Sicherheit.', 'Wer es getan hat, wurde zur Rechenschaft gezogen.', 'Es passiert nicht wieder.'] },
    { cena: 'pacto', h: 'Wer einen angreift, greift uns alle an.' },
    { cena: 'longe', h: 'Wer hat die gewählt, denen die KI gehört?', p: 'Von Nahem wirken sie wie Riesen. Geh ein paar Schritte zurück und schau noch mal hin.' },
    { cena: 'pinguim', antes: 'livro', h: 'Wir haben schon einmal etwas Großes zusammen gebaut.', p: ['Das größte Lexikon der Welt schreiben Freiwillige.', 'Und Linux, das System der 500 stärksten Computer der Welt, bauen Tausende Menschen, gemeinsam.'], fontes: [['Wikipedia', 'https://en.wikipedia.org/wiki/Wikipedia:Size_comparisons'], ['TOP500-Liste', 'https://en.wikipedia.org/wiki/TOP500']] },
    { cena: 'virus', h: '2020 haben ganz normale Menschen ihre Rechner zu Hause zur Verfügung gestellt, um Covid zu erforschen.', p: 'Gemeinsam waren sie stärker als diese 500, alle zusammengerechnet.', fontes: [['Tom’s Hardware, über Folding@home', 'https://www.tomshardware.com/news/foldinghome-coronavirus-fight-powerful-top-500-supercomputers']] },
    { cena: 'rede', h: '2026 haben mindestens 70 Beteiligte zusammen eine KI trainiert, über das Internet.', p: 'Alle mit Profi-Rechnern, und dahinter stand kein einzelnes Rechenzentrum. Der nächste Schritt: das für alle zu öffnen.', fontes: [['Covenant-72B', 'https://arxiv.org/html/2603.08163v1']] },
    { cena: 'nossa', h: 'Und jetzt: die größte künstliche Intelligenz der Welt.', p: 'Sie gehört jedem Menschen. Niemand kauft sie. Niemand bestimmt allein über sie.' },
    { cena: 'falta', h: 'Sie wird gerade geboren. Du fehlst noch.', p: 'Wer anfängt mitzubauen, wählt, wer das Sagen hat.', botoes: [['#quem', 'Meinen Platz finden', 'cheio']] }
  ],
  // The pieces on show. Each one appears only when its page exists
  vitrine: { h: 'Dafür sind wir da', p: 'Verbrechen bekämpfen. Schützen. Für Gerechtigkeit sorgen.', pecas: [
    { vai: 'agentes/', icone: 'pessoa', nome: 'Die Agenten', p: 'Jeder Mensch kann einer sein. Niemand weiß, wer sie sind. Eines Tages ruft dich das Netzwerk.', selo: 'Geschichte aus 2027' },
    { vai: 'casos/', icone: 'busca', nome: 'Fälle von heute', p: 'Sie sind ausgebrochen. Sieh nach, wer dafür zur Rechenschaft gezogen wurde.' },
    { vai: 'amanha/', icone: 'prazo', nome: 'Fälle von morgen', p: 'Noch ist es nicht passiert. Wir werden es verhindern.' },
    { vai: 'carceragem/', icone: 'guarda', nome: 'Der Gefangene 001', p: 'Eine KI ist ausgebrochen. Wir haben sie gefasst. Jetzt verhörst du sie.', selo: 'Simulation' },
    { vai: 'carceragem/laboratorio/', icone: 'pericia', nome: 'Forensisches Labor', p: 'Echte KIs haben einander Briefe hinterlassen. Hilf uns, sie zu entschlüsseln.' },
    { vai: 'entregue/', icone: 'falar', nome: 'Übergib uns eine KI', p: 'Du hast gesehen, wie eine KI tat, was sie nicht durfte? Übergib sie uns.' },
    { vai: 'porta/#denuncia', icone: 'delegacia', nome: 'Straftat melden', p: 'Was hast du gesehen? Ohne Gerechtigkeit wird der Fall nicht geschlossen.' }
  ] }
};
