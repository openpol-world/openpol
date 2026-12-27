// The agents, in German. The story is the approved one: no word changes without going back to whoever approved it. There is one notice only, at the top.
export default {
  titulo: 'Die Agenten', descricao: 'Am Flughafen vibrieren vier Handys. „Agent, du bist ganz in der Nähe. Nimmst du die Mission an?“',
  aviso: 'Beispielgeschichte. Im Aufbau.', h: 'Die Agenten', ano: '2027', nome: 'Gate 7',
  avancar: 'Weiter', pular: 'Überspringen',
  cenas: [
    { cena: 'escola', hora: '14:12 Uhr', p: '14:12 Uhr. Ein sechsjähriger Junge verschwindet vor der Schule. Die Mutter ruft die Polizei. Dort heißt es: 24 Stunden warten. Man muss nicht warten, und sie wartet nicht: Sie ruft OpenPOL.' },
    { cena: 'camera', hora: '14:16 Uhr', p: '14:16 Uhr. Der Ladenbesitzer an der Ecke gibt seine Kamera frei. Unsere KI wird fündig: ein Mann mit Kappe, ein graues Auto, ein gelber Rucksack.' },
    { cena: 'telefones', hora: '14:19 Uhr', p: '14:19 Uhr. Am nächstgelegenen Flughafen vibrieren vier Handys. Die Putzfrau. Der Taxifahrer. Die junge Frau aus dem Café. Ein Pilot. „Agent, du bist ganz in der Nähe. Nimmst du die Mission an?“' },
    { cena: 'equipamento', hora: '14:20 Uhr', p: '14:20 Uhr. Viermal Ja. Die Ausrüstung kommt: das Bild vom Rucksack, der Plan der Gates, ein Partner und der direkte Draht zur Polizei.' },
    { cena: 'portao', hora: '14:41 Uhr', p: '14:41 Uhr. Gate 7. Die Putzfrau sieht den gelben Rucksack. Der Pilot bestätigt. Die Polizei nimmt den Mann beim Einsteigen fest.' },
    { cena: 'colo', hora: '15:30 Uhr', p: '15:30 Uhr. Der Junge schläft im Arm seiner Mutter. Sie fragt, wer ihn gefunden hat. Niemand kann es sagen.' },
    { cena: 'pano', p: 'An Gate 7 wringt eine Frau den Lappen aus und wischt weiter den Boden.' },
    { cena: 'nove', p: 'Seit neun Monaten ist sie Agentin.' }
  ],
  chamado: { frase: 'Agent, du bist ganz in der Nähe. Nimmst du die Mission an?', aceito: 'Annehmen', agora: 'Jetzt nicht', aceita: 'Mission angenommen. Deine Ausrüstung öffnet sich.' },
  missoes: { h: 'Die Ausrüstung gehört dir. Was ist deine Mission?', p: 'Es sind sieben, sie sind echt, und es wurde nichts gesendet. Heute laufen die Missionen ganz offen, auf GitHub. Komm mit einem Codenamen dazu.' },
  app: { h: 'Die geheime App', p: ['Von außen sieht sie aus wie ein Notizblock. Nur du weißt, wie sie aufgeht.', 'Dein Codename bleibt nur auf dem Gerät. Kein Name, keine Liste.'], notas: ['Notizen', 'Brot, Milch und Kaffee', 'Anna anrufen', 'Donnerstag Arzttermin'], dica: 'Eine dieser Notizen öffnet die App. Welche?', dentro: ['Du bist ganz in der Nähe. Nimmst du an?', 'Die Ausrüstung für die Mission', 'Dein Partner', 'Der direkte Draht zur Polizei'], some: 'Alles verschwinden lassen', falta: 'Die App wird gerade gebaut. Wenn du programmieren kannst, kannst du bei dieser Mission einsteigen.', golpe: 'Solange unsere App nicht erschienen ist, ist jede App mit unserem Namen Betrug.', botao: 'An der App der Agenten mitarbeiten' },
  como: { h: 'Wie ein Agent gerufen wird', p: ['Der Ruf geht an eine ganze Region. Dass du in der Nähe bist, weiß nur dein Handy, und es verrät es niemandem.', 'Die Maschine gibt den Hinweis, ohne Gesichtserkennung. Zwei Agenten bestätigen. Festnehmen ist Sache der Polizei.', 'Zusammen sind wir das Netzwerk, die Agenten der ganzen Welt. Inkognito, ja, mitten im Leben: die Putzfrau am Flughafen, der Kellner auf der Feier, der Praktikant am Gericht.'] },
  nunca: { h: 'Was ein Agent nie tut', lista: ['Nicht ansprechen.', 'Nicht verfolgen.', 'Nicht festnehmen.'], p: 'Er sieht, bestätigt und meldet.' },
  sabe: 'Nicht einmal unsere KI weiß, wer du bist. Sie weiß nur, dass sie auf dich zählen kann.',
  crianca: { h: 'Ein Kind ist verschwunden?', p: 'Ruf sofort die Polizei. Warte keine 24 Stunden.', botao: 'Telefonnummern ansehen' },
  curta: { h: 'Ruf noch einen Agenten', p: 'Du kennst jemanden, der ganz in der Nähe ist, wenn es darauf ankommt.', texto: 'Am Flughafen vibrieren vier Handys. „Agent, du bist ganz in der Nähe. Nimmst du die Mission an?“' }
};
