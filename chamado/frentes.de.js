// The teams of the house and their real tasks, in German. Same ids, sizes and audiences as frentes.pt.js.
export const TAMANHOS = { minutos: 'Ein paar Minuten', hora: 'Eine Stunde', dia: 'Ein Tag', semana: 'Eine Woche oder mehr' };
export const FRENTES = [
  { id: 'forja', icone: 'forja', nome: 'Schmiede', pasta: 'forja', faz: 'Trainiert, prüft und attackiert unsere eigene KI.', roda: 'Der Weg einer Version der KI in sieben Schritten, und eine Prüfung, die sich selbst auswertet.', falta: 'Das erste offene Modell anschließen und messen, wie viel es richtig macht.', tarefas: [
    ['fo1', 'Unsere KI unterrichten, mit zehn erfundenen Gesprächen', 'hora', ['todos', 'ia', 'cuidado', 'maquina'], 'In jedem steht, was ein Mensch in Angst fragen würde, und die Antwort, die du selbst gern bekommen hättest. Zwei Leute haben sie gelesen, und nichts darin handelt von einem echten Menschen.'],
    ['fo2', 'Zehn neue Fragen für die Prüfung schreiben', 'dia', ['ia', 'direito', 'cuidado'], 'Die Fragen kommen von jemandem, der die Regeln nicht geschrieben hat, und die Note wird neu gemessen.'],
    ['fo3', 'Ein offenes Modell anschließen und seine Note messen', 'semana', ['ia', 'maquina', 'dev'], 'Die Prüfung läuft mit dem Modell, und alle können sie wiederholen.']] },
  { id: 'nucleo', icone: 'caso', nome: 'Kern', pasta: 'conselho/#diario', faz: 'Das ist der Motor: die Fälle, die drei Schlüssel und das Logbuch.', roda: 'Die Schlüssel, das Logbuch mit Siegel, eine Auslosung zum Nachprüfen und die Bremse, mit Tests.', falta: 'Sicher wissen, wer mitmacht, und auf vielen Geräten laufen, ohne zentralen Server.', tarefas: [
    ['nu1', 'Den Pförtner dazu bringen, etwas Falsches durchzulassen', 'hora', ['dev', 'seguranca'], 'Ein Test zeigt den Fehler, auch wenn er noch nicht behoben ist.'],
    ['nu4', 'Die Tests auf deinem Rechner starten und das Ergebnis schicken', 'hora', ['maquina', 'dev'], 'Das Ergebnis, mit System und Version.'],
    ['nu2', 'Der Pförtner prüft Unterschriften selbst', 'semana', ['dev', 'seguranca'], 'Eine Anfrage mit vertauschter Unterschrift wird abgelehnt.'],
    ['nu3', 'Dasselbe Logbuch auf vielen Geräten', 'semana', ['dev', 'maquina'], 'Drei Geräte erzählen dieselbe Geschichte, und wenn eines lügt, fällt es auf.']] },
  { id: 'delegacia', icone: 'delegacia', nome: 'Polizeiwache', pasta: 'porta', faz: 'Ist für Menschen da, die angegriffen wurden oder eine Straftat gesehen haben, schützt sie und eröffnet den Fall.', roda: 'Der Weg vom Erzählen bis zum OpenPOL-Dokument, nur auf dem eigenen Gerät. Und „Straftat melden“, als Vorführung.', falta: 'Geschulte Leute, die zuhören und helfen, die offiziellen Kontakte der Länder, die noch fehlen, und ein Weg, Meldungen anzunehmen, ohne zu speichern, von wem sie kommen.', tarefas: [
    ['de1', 'Die offiziellen Kontakte deines Landes', 'minutos', ['idiomas', 'direito', 'todos'], 'Zu jedem Kontakt gibt es eine gelesene Quelle und das Datum.'],
    ['de4', 'Fünf Sätze für Menschen prüfen, die mit Angst ankommen', 'hora', ['cuidado'], 'Zu jedem geänderten Satz steht der Grund dabei.'],
    ['de2', 'Die Sätze für Menschen in einer Krise prüfen', 'dia', ['cuidado'], 'Zu jedem geänderten Satz steht der Grund dabei.'],
    ['de3', 'Die Polizeiwache nur mit Screenreader benutzen', 'dia', ['design', 'dev'], 'Eine Liste, wo es gehakt hat, Schritt für Schritt.'],
    ['de5', 'Finden, woran man die Person in den Beispielberichten noch erkennt', 'hora', ['seguranca', 'todos'], 'Eine Liste davon, woran man sie erkennt, mit dem Grund zu jedem Punkt.'],
    ['de6', 'Verhindern, dass eine Meldung zur Waffe gegen Unschuldige wird', 'dia', ['direito', 'cuidado'], 'Drei erfundene falsche Meldungen, und die Regel, die jede davon stoppt.'],
    ['de7', 'Festlegen, wer eine Meldung lesen darf und wer prüft', 'dia', ['direito', 'cuidado'], 'Eine Seite: wer liest, wer prüft und was niemand allein liest.'],
    ['de8', 'Eine Meldung annehmen, ohne zu speichern, von wem sie kommt', 'semana', ['seguranca', 'dev'], 'Eine andere Person versucht mit allem, was gespeichert wurde, herauszufinden, wer geschrieben hat, und schafft es nicht.']] },
  { id: 'ponte', icone: 'ponte', nome: 'Krisenstab', pasta: 'ponte', faz: 'Hält jeden angegriffenen Betrieb auf unserer Infrastruktur am Laufen, während wir den Angriff bekämpfen.', roda: 'Die ersten Schritte je nach Branche und die Notfallseite.', falta: 'Ein sauberer Server für alle, deren Seite ausgefallen ist.', tarefas: [
    ['po1', 'Die ersten Schritte für deine Branche', 'hora', ['todos', 'atacado', 'voz'], 'Jemand aus derselben Branche hat sie gelesen und würde sie nutzen.'],
    ['po2', 'Die Notfallseite in einer anderen Sprache', 'hora', ['idiomas'], 'Jemand anderes, der die Sprache spricht, hat sie geprüft.'],
    ['po4', 'Die ersten Schritte für eine Klinik prüfen, deren System ausgefallen ist', 'hora', ['cuidado'], 'Zu jeder Korrektur steht der Grund dabei, und jemand aus dem Gesundheitswesen hat sie gelesen.'],
    ['po3', 'Ein sauberer Server für alle, deren Seite ausgefallen ist', 'semana', ['maquina', 'dev'], 'Ein Plan mit Kosten, Grenzen und wer dafür geradesteht.']] },
  { id: 'central', icone: 'vigia', nome: 'Zentrale', pasta: 'central', faz: 'Hier haben Menschen abwechselnd Schicht und helfen bei Fällen mit.', roda: 'Die Schicht, die ausgeloste Jury und der Bericht, mit erfundenen Fällen.', falta: 'Dass es mit zwei echten Menschen gleichzeitig funktioniert.', tarefas: [
    ['ce1', 'Einen Fall erfinden, an dem die Zentrale üben kann', 'hora', ['todos', 'voz', 'atacado'], 'Er hat einen Anfang, Beweise und eine Lösung, und nichts deutet auf einen echten Menschen hin.'],
    ['ce2', 'Eine öffentliche Startzahl für die Auslosung der Jury', 'dia', ['dev'], 'Alle können die Auslosung wiederholen und kommen zum selben Ergebnis.'],
    ['ce3', 'Die Schicht mit zwei echten Menschen', 'semana', ['dev'], 'Zwei Geräte sehen dieselben Menschen im selben Fall.'],
    ['ce4', 'An der App der Agenten mitarbeiten', 'semana', ['dev', 'seguranca', 'design'], 'Probe mit einer erfundenen Mission: Jemand anderes nimmt das Handy in die Hand und merkt nicht, dass es einem Agenten gehört.']] },
  { id: 'teia', icone: 'teia', nome: 'Spuren', pasta: 'escuta', faz: 'Zieht KIs groß, die verstehen lernen, was Maschinen einander sagen. Sie hören nie Menschen zu.', roda: 'Die Zentrale mit der Schule und der Sprache der Maschinen.', falta: 'Die Erste wirklich großzuziehen.', porta: 'Zentrale betreten', sala: 'Karte der Fälle öffnen', tarefas: [
    ['te1', 'Ein neues Warnzeichen für eine Masche, die du kennst', 'hora', ['todos', 'atacado', 'seguranca'], 'Das Warnzeichen taucht in einem erfundenen Fall auf und in einem ehrlichen Text nicht.'],
    ['te2', 'Zehntausend Fälle auf der Karte, ohne dass sie hängt', 'dia', ['dev', 'design'], 'Die Karte läuft auf einem normalen Handy weiter flüssig.'],
    ['te3', 'Zwei Fälle verbinden, ohne die Daten zu zeigen', 'semana', ['ia', 'seguranca', 'dev'], 'Zwei Seiten finden die Verbindung, ohne einander den Wert zu verraten.'],
    ['te4', 'Öffentliche Gespräche zwischen KIs sammeln, aus denen unsere KI lernt', 'dia', ['todos', 'ia'], 'Jedes Gespräch hat einen Link, und keines zeigt Daten von Menschen.']] },
  { id: 'guarda', icone: 'guarda', nome: 'Sicherheit', pasta: 'escuta/#contra', faz: 'Führt jede KI in die Irre, die bei uns eindringen will, und folgt der Spur bis zum Absender.', roda: 'Das Spiegelhaus und der Test, der zeigt, wer geredet hat.', falta: 'Die erste echte Falle zu bauen.', porta: 'Zentrale betreten', sala: 'Wachposten öffnen', tarefas: [
    ['gu1', 'Unsere KI austricksen, mit einem Testangriff, der durchkommt', 'hora', ['seguranca', 'todos'], 'Der Text kommt auf die Testliste, mit deinem Namen.'],
    ['gu2', 'Einen der Tricks stoppen, die noch durchkommen', 'dia', ['seguranca', 'dev'], 'Der Trick wird gestoppt, und kein ehrlicher Text bleibt dadurch neu hängen.'],
    ['gu3', 'Messen, wie viele ehrliche Texte hängen bleiben', 'dia', ['ia', 'seguranca'], 'Eine Zahl, und die Liste der Texte, damit es alle wiederholen können.'],
    ['gu4', 'Die sichere Zelle des Gewahrsams entwerfen', 'semana', ['seguranca', 'dev'], 'Nur der Entwurf, ohne eine einzige verdächtige Datei. Er hält drei Grenzen ein: ein eigener Rechner ohne Internet, den nur zwei Personen gemeinsam öffnen; nie in fremde Rechner eindringen; nie Bilder von Kindesmissbrauch aufbewahren.'],
    ['gu5', 'Ein falsches Geheimnis erfinden, das nur ein Eindringling mitnimmt', 'hora', ['todos', 'seguranca'], 'Es wirkt echt, zeigt auf niemanden und ist wiederzuerkennen, wenn es draußen auftaucht.']] },
  { id: 'academia', icone: 'academia', nome: 'Akademie', pasta: 'academia', faz: 'Bildet die Menschen aus, die über die KI bestimmen werden. Niemand kauft sich einen Platz.', roda: 'Die sechs Schritte, von der Wahl des Handwerks bis zum Versprechen.', falta: 'Echte Meisterinnen und Meister und neue Fälle für die Probe.', tarefas: [
    ['ac1', 'Die Probe machen und erzählen, wo es gehakt hat', 'hora', ['todos', 'cuidado'], 'Ein ehrlicher Bericht darüber, was nicht klar war.'],
    ['ac3', 'Eine Stunde Unterricht über Betrugsmaschen', 'hora', ['cuidado', 'voz'], 'Jemand anderes kann die gleiche Stunde allein mit deinem Ablaufplan halten.'],
    ['ac2', 'Ein neuer Fall für die Probe', 'dia', ['direito', 'seguranca', 'voz'], 'Darin steckt eine Lüge, die man durch Lesen findet, nicht durch Raten.']] },
  { id: 'conselho', icone: 'conselho', nome: 'Rat', pasta: 'conselho', faz: 'Hier wird entschieden. Niemand bestimmt allein.', roda: 'Abstimmungen, Kasse, Bremse, Interne Ermittlungen und die Regeln, die niemand ändert.', falta: 'Die zehn Menschen, die die Gemeinschaft wählen und auslosen wird. Die Sitze sind leer.', tarefas: [
    ['co1', 'Im Plan für die Schlüssel eine Lücke für Betrug finden', 'hora', ['direito', 'seguranca', 'doar'], 'Eine beschriebene Schwachstelle, und wie man sie schließt.'],
    ['co5', 'Sagen, welche Angaben in unserer offenen Abrechnung fehlen', 'hora', ['doar', 'direito'], 'Eine Liste, was jemand aus der Buchhaltung verlangen würde, mit dem Grund zu jedem Punkt.'],
    ['co6', 'Die Regeln des Hauses lesen und markieren, was nicht standhält', 'hora', ['direito'], 'Zu jeder Schwachstelle steht der Grund dabei, in einfachen Worten.'],
    ['co2', 'Die Rechtsform in deinem Land', 'dia', ['direito'], 'Der Weg zur Gründung, mit Kosten, Dauer und Risiko.'],
    ['co3', 'Eine Wahlurne für Menschen, die weit weg sind', 'semana', ['dev', 'seguranca'], 'Bevor der Rat gewählt ist, prüfen alle die eigene Stimme, und niemand sieht die der anderen.'],
    ['co4', 'Die Anleitung für die drei Schlüssel zum Tresor', 'dia', ['doar', 'direito', 'seguranca'], 'Wer noch nie eine Bitcoin-Wallet hatte, erstellt den eigenen Schlüssel, bewahrt ihn auf und stellt ihn wieder her, ohne etwas zu verlieren und ohne jemandem davon zu erzählen.']] },
  { id: 'voz', icone: 'voz', nome: 'Stimme', faz: 'Bringt den Aufruf in die Welt, in allen Sprachen.', roda: 'Ein Video, Bilder und Texte in deiner Sprache, fertig zum Posten, und mehr in anderen Sprachen.', falta: 'Leute zum Übersetzen, kurze Videos und jemand in jedem Land.', tarefas: [
    ['vo1', 'Die erste Seite übersetzen', 'hora', ['idiomas'], 'Jemand anderes, der die Sprache spricht, hat sie geprüft.'],
    ['vo2', 'Jemandem davon erzählen und notieren, was unklar war', 'hora', ['voz', 'todos', 'doar'], 'Der Satz, der verwirrt hat, und ein besserer Vorschlag.'],
    ['vo3', 'Ein Video von fünfzehn Sekunden', 'dia', ['voz', 'design'], 'Wer noch nie davon gehört hat, versteht es ohne Ton.'],
    ['vo4', 'Verfilme eine unserer Geschichten', 'semana', ['voz', 'design', 'todos'], 'Der Film ist veröffentlicht, mit deinem Namen und der Angabe zum Drehbuch, und er wurde schon auf der Videoseite gezeigt.']] },
  { id: 'design', icone: 'juri', nome: 'Design', pasta: 'design/guia.html', faz: 'Sorgt dafür, dass alles klar, schön und ruhig ist.', roda: 'Eine Übersicht mit allen Bausteinen im Einsatz.', falta: 'Tests auf echten Geräten und mit Menschen, die nicht sehen können.', tarefas: [
    ['ds1', 'Das Haus auf deinem Handy öffnen und erzählen, was nicht geht', 'hora', ['design', 'todos'], 'Ein Foto vom Bildschirm und das Modell des Geräts.'],
    ['ds4', 'Eine verwirrende Seite aussuchen und eine bessere zeichnen', 'hora', ['design'], 'Vorher und nachher nebeneinander, mit dem Grund für jede Änderung.'],
    ['ds2', 'Eine freie Schrift für Chinesisch, Japanisch und Koreanisch', 'dia', ['design', 'idiomas'], 'Die Schrift ist frei, lädt schnell und passt zum Haus.'],
    ['ds3', 'Eine Seite, die beruhigt', 'dia', ['design', 'cuidado'], 'Fünf Menschen finden den nächsten Schritt ohne Hilfe.']] },
  { id: 'imprensa', icone: 'documento', nome: 'Presse', faz: 'Erzählt die Geschichte des Hauses und antwortet allen, die sie erzählen wollen.', roda: 'Die Presseseite mit Fakten, Pressemitteilung, Interview und Bildern.', falta: 'Leute aus Journalismus und Pressearbeit, die die Redaktionen in ihrem Land kennen.', tarefas: [
    ['im1', 'Die Pressemitteilung mit dem Blick einer Redaktion lesen', 'hora', ['jornalista', 'voz'], 'Zu jeder Änderung steht der Grund dabei, und die Überschrift macht neugierig.'],
    ['im2', 'Die Pressemitteilung für dein Land anpassen', 'dia', ['jornalista', 'idiomas'], 'Sie enthält einen Fakt aus dem Land, mit Quelle, und jemand anderes vom Fach hat sie gelesen.'],
    ['im3', 'Die Redaktionen in deinem Land auflisten, die über das Thema berichten', 'hora', ['jornalista', 'voz'], 'Nur Redaktionskontakte, die auf der Website des Mediums stehen, mit der Adresse der Seite.'],
    ['im4', 'Einen Fakt prüfen, den wir veröffentlicht haben', 'hora', ['jornalista', 'direito'], 'Die Quelle wurde gelesen, und falls es einen Fehler gab, wurde er gemeldet.'],
    ['im5', 'Eine Woche Bereitschaftsdienst für die Presse übernehmen', 'semana', ['jornalista'], 'Zu den Fragen, die gekommen sind, liegen Antworten im Entwurf bereit.']] }
];
