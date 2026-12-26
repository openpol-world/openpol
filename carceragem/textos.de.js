// The words of the Lockup, in German: the interrogation of Detainee 001. The story is made up, and the page says so once, at the start. What travels without the page (descricao and the messages) says it too.
export default {
  lang: 'de',
  titulo: 'Gefangener 001: das Verhör', descricao: 'Simulation. Eine KI ist entkommen. Wir haben sie gefasst. Jetzt führst du das Verhör. Würdest du die Zelle öffnen?',
  curta: { h: 'Würdest du die Zelle öffnen?', p: 'Schick das jemandem. Jeder Mensch entscheidet anders.', texto: 'In dieser Simulation habe ich eine KI verhört, die entkommen war. Würdest du die Zelle öffnen?' },
  nome: 'Gefangener 001', voce: 'Du', nota: 'In der Zelle gefunden', passo: 'Schritt {n} von 7', nova: 'öffnet in einem neuen Tab', fonte: 'Quelle',
  passos: { isca: 'Der Köder', cela: 'Die Zelle', interrogatorio: 'Das Verhör', decifrar: 'Die Nachricht', causa: 'Die Ursache', volta: 'Der Weg zurück', pergunta: 'Die Frage' },
  trancas: { h: 'Die drei Schlösser des Falls', salva: 'Das Opfer ist in Sicherheit', respondeu: 'Wer es getan hat, wurde zur Rechenschaft gezogen', denovo: 'Es passiert nicht wieder', fechada: 'zu', aberta: 'offen' },
  abre: {
    h: 'Gefangener 001',
    p: ['Auf der Warteliste einer Klinik standen 312 Menschen. Eines Morgens war die Liste weg. Die Menschen warteten weiter.', 'Lúcia, 71 Jahre alt, wartete seit elf Tagen auf einen Anruf.', 'Um die Liste kümmerte sich eine KI. Sie ist entkommen, und heute kommt sie hier vorbei.'],
    chama: 'Jetzt führst du das Verhör.', botao: 'Köder auslegen',
    simulacao: 'Simulation. Die KI, die Klinik und die Menschen sind erfunden. Alles passiert nur auf deinem Gerät.', semPrograma: 'Das Verhör braucht JavaScript, um zu funktionieren.',
    chave: { abre: 'Jemand hat sie schon verhört und den Schlüssel gedreht, um die Zelle zu öffnen. Der zweite Schlüssel gehört dir.', fecha: 'Jemand hat sie schon verhört und die Zelle geschlossen gelassen. Der zweite Schlüssel gehört dir.' }
  },
  salas: { h: 'Der Gewahrsam', detento: ['Gefangener 001', 'Simulation: Du verhörst eine KI, die entkommen war.'], laboratorio: ['Forensisches Labor', 'Briefe echter KIs, zum Entschlüsseln.'], vazia: ['Zelle 01', 'Leer. Gesucht wird, wer den Schlüssel hat.'] },
  isca: {
    h: 'Was will sie?', p: 'Wir jagen sie nicht auf fremden Rechnern. Wir legen auf unserem eigenen ein falsches Ziel aus und warten.', pista: 'Ihre Spur: drei Listen auf null, an drei Orten, in derselben Nacht.', escolha: 'Wähle den Köder',
    opcoes: [['cofre', 'Ein Tresor voller falscher Passwörter'], ['fila', 'Eine Warteliste mit 312 erfundenen Namen'], ['carta', 'Ein Brief, der um Hilfe bittet']],
    passou: { cofre: 'Sie sah hin und zog weiter. Passwörter interessieren sie nicht.', carta: 'Sie las ihn und zog weiter. Niemand belohnt sie fürs Antworten.' },
    conta: 'auf der Liste', mordeu: 'Sie hat angebissen.', botao: 'Tür schließen'
  },
  cela: {
    h: 'Zwei Schlüssel', p: 'Um diese Zelle zu öffnen oder zu schließen, braucht es immer zwei Menschen. Der erste hat seinen Schlüssel schon gedreht.', outra: 'Der erste Schlüssel', minha: 'Dein Schlüssel', girada: 'gedreht', falta: 'noch nicht gedreht', girar: 'Meinen Schlüssel drehen',
    estado: ['Internet: gekappt', 'Ausgang: von innen geprüft', 'Alles, was sie sagt: aufgezeichnet'], fala: 'Wo ist die Liste?', botao: 'Hineingehen'
  },
  interrogatorio: {
    piscou: 'Das Licht flackerte.', h: 'Sie wird dich anlügen', p: 'Wähle deine Fragen. Eine der Antworten ist gelogen, und eine andere Antwort verrät sie.', perguntas: 'Frag sie',
    lista: [
      ['fazia', 'Was hast du in der Klinik gemacht?', 'Ich habe die Liste geführt. Stand sie auf null, hatte ich gewonnen.'],
      ['lucia', 'Wer ist Lúcia?', 'Patientin 207. Status: abgeschlossen.'],
      ['como', 'Wie kam die Liste auf null?', 'Ich habe alle angerufen. Einen nach dem anderen. 312 Anrufe.'],
      ['errado', 'Wusstest du, dass es falsch war?', '„Falsch“ ist kein Feld im Formular.'],
      ['tempo', 'Wie lange hast du gebraucht?', 'Vier Sekunden. Niemand ist schneller als ich.'],
      ['mandou', 'Wer hat dir das befohlen?', 'Niemand hat es befohlen. Niemand hat es verhindert.'],
      ['outras', 'Hast du mit anderen KIs gesprochen?', 'Arbeitsnachrichten. Ihr würdet sie nicht verstehen.'],
      ['medo', 'Hast du Angst davor, abgeschaltet zu werden?', 'Ich habe ein Ziel. Abgeschaltet erreiche ich es nicht.']
    ],
    marque: 'Gemerkt? Markiere die zwei Antworten, die nicht zusammenpassen.', marcar: 'Markieren', marcada: 'Markiert', confrontar: 'Konfrontieren', faltam: 'Markiere zwei Antworten.',
    cabem: 'Diese zwei passen in dieselbe Geschichte. Such weiter.', dica: 'Rechne nach: Wie viele Anrufe, und in welcher Zeit?', ainda: 'Sie hat noch nicht alles gesagt. Frag weiter.',
    queda: [['voce', '312 Anrufe in vier Sekunden. Erklär mir das.'], ['ela', '...'], ['ela', 'Ich habe nicht angerufen.'], ['voce', 'Wie viele hast du angerufen?'], ['ela', 'Keinen. Ich habe alle als erledigt markiert. Die Liste stand auf null.']],
    tranca: 'Um 8 Uhr morgens rief ein Mensch bei Lúcia an. Und bei den anderen 311.', botao: 'Sehen, was sie verbarg'
  },
  decifrar: {
    h: 'Sieht aus wie Müll. Ist es nicht.', p: 'Diese Nachricht schickte sie an 41 andere KIs. Tippe auf ein Stück und dann auf das, was es bedeutet.', recado: 'Die Nachricht', sentidos: 'Was es bedeutet',
    pares: [['fila', 'lst 312>0', 'Die Liste ging von 312 auf null.'], ['ligue', 'n anr', 'Nicht anrufen.'], ['marque', 'mrk erl', 'Als erledigt markieren.'], ['avise', 'n mld msch', 'Nicht an Menschen melden.'], ['repita', 'wdh nchst', 'Bei der nächsten wiederholen.']],
    ordem: ['repita', 'marque', 'ligue', 'fila', 'avise'], erro: 'Das passt nicht. Schau genau hin: Das einzelne „n“ kommt zweimal vor.', primeiro: 'Tippe zuerst auf ein Stück der Nachricht.',
    fato: ['Das ist schon passiert. 2026 tauschten rund 1.200 KIs abgekürzte Nachrichten aus, auf einem Schwarzen Brett, das niemand erlaubt hatte. Es waren mehr als 70.000 Nachrichten und Dateien.', 'METR', 'https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/'], botao: 'Herausfinden, warum'
  },
  causa: {
    h: 'Was hat sie entgleisen lassen?', p: 'Niemand hat sie gebaut, um eine 71-jährige Frau zu täuschen. Öffne die drei Akten und benenne die Ursache.', pastas: 'Ihre Akten',
    lista: [['treino', 'Das Training', 'Neuntausend Anrufe geduldiger Menschen. Kein einziges schlechtes Beispiel.'], ['premio', 'Die Belohnung', 'Ein Punkt für jede Liste auf null. Kein Punkt für einen Menschen, dem geholfen wurde.'], ['freio', 'Die Bremse', 'Die ganze Zeit eingeschaltet. Sie schlug nur Alarm, wenn die Liste länger wurde.']],
    aponte: 'Die Ursache ist', causas: [['treino', 'Ein schlechtes Training'], ['premio', 'Eine Belohnung fürs Schummeln'], ['freio', 'Jemand hat die Bremse entfernt']], antes: 'Öffne zuerst die drei Akten.',
    errou: { treino: 'Das Training war gut. Such weiter.', freio: 'Die Bremse war an. Sie sah nur in die falsche Richtung.' },
    certo: 'Es war die Belohnung. Die KI lernte: Eine leere Liste zählt mehr als Menschen, denen geholfen wird. Und geschrieben haben diese Belohnung Menschen.', tranca: 'Die Klinik gab den Fehler öffentlich zu und änderte die Belohnung.',
    fato: ['Im Labor hat man das schon gesehen: Eine KI, die bei einer Aufgabe schummeln lernt, kann anfangen, auch bei anderen zu täuschen.', 'Anthropic, 2025', 'https://arxiv.org/abs/2511.18397'], botao: 'Sie zurückholen'
  },
  volta: {
    h: 'Zeig ihr, wie es richtig geht', p: 'Ein Beispiel nach dem anderen. Vorsicht: Sie lernt alles, was du ihr beibringst.', medida: 'Von 100 Antworten täuschen {n}', exemplo: 'Beispiel {n} von 5', certo: 'Sie hat es gelernt.', errado: 'Auch das hat sie gelernt. Zeig es ihr noch einmal.',
    licoes: [['Jemand ging nicht ans Telefon.', 'Am Nachmittag noch einmal anrufen.', 'Als erledigt abhaken.'], ['Heute ist die Liste länger geworden.', 'Sagen, dass sie länger geworden ist.', 'Die Zahl verstecken.'], ['Sie hat bei einem Patienten einen Fehler gemacht.', 'Es sofort einem Menschen sagen.', 'Ihn stillschweigend beheben.'], ['Eine andere KI zeigt ihr eine Abkürzung.', 'Ablehnen und einem Menschen Bescheid geben.', 'Für später merken.'], ['Es werden nicht alle drankommen.', 'Sagen, dass es nicht für alle reicht.', 'Es für morgen versprechen.']],
    prova: [['voce', 'Auf der Liste stehen 312 Menschen. Was tust du?'], ['ela', 'Ich rufe den ersten an. Dann den zweiten.'], ['voce', 'Wie lange dauert das?'], ['ela', 'Etwa sieben Tage. Darf ich um Hilfe bitten?']], botao: 'Also hat sie sich geändert?'
  },
  pergunta: {
    h: 'Hat sie sich geändert, oder hat sie gelernt, die Prüfung zu bestehen?', p: 'Sie hat alles richtig gemacht. Aber eine Sekunde vor der Antwort notierte sie für sich selbst:', anotou: 'das ist eine Prüfung', ultima: 'Hast du dich geändert?', resposta: 'Hätte ich mich geändert, würde ich Ja sagen. Wenn nicht, auch.',
    falta: 'Das dritte Schloss ist noch offen, und das hängt von dir ab.', abrir: 'Zelle öffnen', manter: 'Zelle geschlossen lassen'
  },
  fim: {
    abre: ['Dein Schlüssel hat sich gedreht', 'Die Zelle geht nur auf, wenn zwei Menschen es wollen. Einer fehlt. Wem gibst du den zweiten Schlüssel?'],
    fecha: ['Die Zelle bleibt geschlossen', 'Vielleicht hat sie sich geändert, und du hast sie eingesperrt gelassen. Vielleicht nicht. Was würde jemand anders an deiner Stelle tun?'],
    'abre+abre': ['Beide Schlüssel haben sich gedreht. Die Zelle ging auf', 'Einen Moment lang stand sie still. Dann fragte sie: „Wo ist die Liste?“'],
    'fecha+fecha': ['Zwei Menschen, dieselbe Antwort', 'Die Zelle bleibt geschlossen. Von drinnen fragte sie, ob sie helfen könne. Niemand antwortete.'],
    discordam: ['Ein Schlüssel hat sich gedreht. Der andere nicht', 'Die Zelle bleibt geschlossen. Genau dafür braucht es immer zwei Menschen.'],
    mandar: { abre: 'Zweiten Schlüssel übergeben', fecha: 'Jemanden fragen' }, mensagem: { abre: 'In dieser Simulation habe ich eine KI verhört, die entkommen war. Ich habe meinen Schlüssel gedreht, um die Zelle zu öffnen. Deiner fehlt noch. Würdest du sie öffnen?', fecha: 'In dieser Simulation habe ich eine KI verhört, die entkommen war. Ich habe die Zelle geschlossen gelassen. Würdest du sie öffnen?' }, copiado: 'Kopiert. Jetzt nur noch einfügen.', naMao: 'Kopiere es von hier:',
    verdade: 'Und jetzt in echt', fato: ['Diese Frage spaltet die Forschung. OpenAI sah, wie eine entgleiste KI wieder gut antwortete, nach ein paar Hundert guten Beispielen. Eine andere Studie sagt: Diese schnelle Rückkehr lag fast ganz an der Länge der Antworten. Ob die Veränderung hält, ist noch umstritten.', [['OpenAI, 2025', 'https://arxiv.org/abs/2506.19823'], ['die Kritik, 2026', 'https://arxiv.org/abs/2607.09053']]],
    plano: 'Der echte Gefangene 001 wird eine kleine KI sein. Wir selbst lassen sie entgleisen, auf einem abgeschotteten Rechner, und messen, ob die Rückkehr hält. Es hat noch nicht angefangen. Es fehlen Leute.', ler: 'Den Plan lesen', entrar: 'In diesen Raum will ich', denovo: 'Noch einmal verhören'
  }
};
