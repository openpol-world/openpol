// Steps for those whose work has stopped, by kind of place (German).
const REDE = { acao: 'Nimm die betroffenen Geräte vom Netz. Lösch nichts.', porque: 'Das bremst den Angriff und bewahrt die Beweise für alle, die ihn später untersuchen.' };
const BANCO = { acao: 'Ruf die Bank an, unter der Nummer auf der Karte, und sag, was passiert ist.', porque: 'Bitte sie, auf neue Zahlungen zu achten und Zugänge zu sperren, die du nicht kennst.' };
const CONTAS = { acao: 'Ändere vorerst keine Konten, auf die ihr zahlt.', porque: 'Im Durcheinander rutscht eine falsche Nachricht wie „Wir haben die Bank gewechselt“ leicht durch. Frag telefonisch nach, unter einer Nummer, die du schon vorher hattest.' };
const RESGATE = { acao: 'Zahl kein Lösegeld. Schau zuerst bei No More Ransom nach.', porque: 'Wer zahlt, bekommt nicht sicher etwas zurück. Die Website sammelt Schlüssel für einige Angriffe.', contato: 'resgate' };
const AVISO = { acao: 'Sag dem Team und der Kundschaft Bescheid, auf einem Weg, der nicht betroffen ist.', porque: 'Wer weiß, was passiert ist, zahlt keine falschen Rechnungen und wartet auf euch.', vai: 'avisos' };
const HOJE = [
  { acao: 'Veröffentliche die Notfallseite.', porque: 'Eine einfache Seite zeigt, dass es euch noch gibt und wie man euch erreicht.', vai: 'pagina' },
  { acao: 'Richte einen vorläufigen Kontaktweg ein, auf einem sauberen Gerät und mit neuen Passwörtern.', porque: 'Den alten Weg hat vielleicht in der Hand, wer euch angegriffen hat.' },
  { acao: 'Wenn ihr versichert seid, sag der Versicherung Bescheid, bevor jemand an die Rechner geht.', porque: 'Der Vertrag kann das verlangen.' },
  { acao: 'Mach auch eine Anzeige bei der Polizei und heb die Nummer auf.', porque: 'Bank, Versicherung und Plattformen fragen oft danach.' },
  { acao: 'Wenn Daten von Menschen nach außen gelangt sein könnten, prüf heute, bis wann ihr das melden müsst.', porque: 'Das Gesetz lässt oft nur wenige Tage Zeit. Sprich mit der Person, die sich bei euch darum kümmert.', contato: 'dados' }];
const TRES = [
  { acao: 'Nimm wieder Bestellungen an, in einer neuen Tabelle und auf einem sauberen Gerät.', porque: 'Tipp nur das Nötige neu ein. Kopier keine Dateien vom betroffenen Rechner.' },
  { acao: 'Hol eine IT-Hilfe, der ihr vertraut, um zu finden, wo der Angriff hereinkam.', porque: 'Wer vorher alles wieder einschaltet, kann den Angriff zurückholen.' },
  { acao: 'Teste die Sicherungskopie auf einem eigenen Gerät.', porque: 'Eine Kopie, die nie getestet wurde, geht vielleicht nicht auf.' },
  { acao: 'Melde den Angriff der Stelle, die in deinem Land dafür zuständig ist.', porque: 'Dort laufen die Fälle zusammen, und man kann euch vielleicht beraten. Leg die Aufzeichnungen bereit, mit Datum und Uhrzeit.', contato: 'incidente' }];
const t = (nome, hora, hoje = [], tres = []) => ({ nome, hora: [...hora, REDE, AVISO, BANCO, CONTAS, RESGATE], hoje: [...hoje, ...HOJE], tres: [...tres, ...TRES] });
export const TIPOS = {
  saude: t('Krankenhaus, Klinik oder Praxis', [
    { acao: 'Zuerst die Patientinnen und Patienten. Starte den Notfallplan und arbeitet auf Papier weiter.', porque: 'Die Versorgung wartet nicht auf das System: Namen, Allergien, Medikamente und Uhrzeiten griffbereit, von zwei Personen geprüft.' },
    { acao: 'Sag der Rettungsleitstelle und den Häusern in der Nähe Bescheid.', porque: 'Sie müssen wissen, wen ihr jetzt aufnehmen könnt und wen nicht.' }],
    [{ acao: 'Ruf alle an, die heute oder morgen einen Eingriff oder eine Untersuchung haben.', porque: 'Der Terminkalender auf Papier und das Gedächtnis des Teams helfen, die Liste neu aufzustellen.' }]),
  escola: t('Schule, Kita oder Kurse', [
    { acao: 'Halte auf Papier fest, wer kommt und geht und wer welches Kind abholen darf.', porque: 'Die Sicherheit der Kinder geht vor Noten und vor dem System.' }],
    [{ acao: 'Informiere die Familien mit einem Zettel und auf dem Weg, den sie schon kennen.', porque: 'Eine neue Nummer allein sieht nach Betrug aus.' }], [{ acao: 'Stell Anwesenheitslisten und Kontakte auf Papier neu zusammen, Klasse für Klasse.', porque: 'Darauf kann alles wieder aufbauen, ohne den betroffenen Rechner.' }]),
  comercio: t('Laden, Restaurant oder Lieferdienst', [
    { acao: 'Verkauf auf Papier weiter: Bestellung, Betrag, Name und Telefon.', porque: 'Ein Blatt pro Bestellung hält heute die Tür offen.' },
    { acao: 'Nimm Zahlungen nur über das Kartengerät oder die offizielle App der Bank an.', porque: 'Und nur auf einem Gerät, das nicht betroffen ist.' }], [], [{ acao: 'Zähl den Bestand von dem, was am meisten verkauft wird.', porque: 'Zehn gut gezählte Artikel reichen, um sicher zu verkaufen.' }]),
  servico: t('Büro, Werkstatt, Salon oder Dienstleistung', [
    { acao: 'Stell die Termine für heute und morgen auf Papier neu zusammen.', porque: 'Handy, Quittungen und das Gedächtnis des Teams helfen dabei.' }], [{ acao: 'Geh mit dem Steuerbüro die Zahlungen dieser Woche durch.', porque: 'Löhne und Steuern haben feste Termine. Dort liegt eine Kopie von einem Teil der Daten.' }]),
  publico: t('Verein, Hilfsorganisation oder öffentliche Stelle', [
    { acao: 'Bleib vor Ort für die Menschen da, mit einem Formular auf Papier.', porque: 'Wer auf euch angewiesen ist, darf nicht vor verschlossener Tür stehen.' },
    { acao: 'Schreib auf, wer ohne eure Hilfe in Gefahr gerät, und ruf diese Menschen zuerst an.', porque: 'Nicht alle können warten, bis das System wieder läuft.' }])
};
export const ETAPAS = { hora: 'Erste Stunde', hoje: 'Noch heute', tres: 'Bis zum dritten Tag' };
export const MOCHILA = [
  ['papel', 'Eine Kontaktliste auf Papier', 'Bank, Steuerbüro, Versicherung, IT-Hilfe, Lieferfirmen und zehn Kundenkontakte. Weiter unten gibt es ein Blatt zum Ausdrucken.'],
  ['copia', 'Eine Kopie der Daten außerhalb des Netzes', 'Eine Festplatte, die nicht angeschlossen bleibt. Testet alle drei Monate, ob sie sich öffnen lässt.'],
  ['etapas', 'Bestätigung in zwei Schritten für die wichtigsten Konten', 'E-Mail, Bank, Nachrichten und soziale Netzwerke. Bewahrt die Codes zum Wiederherstellen auf Papier auf.'],
  ['dominio', 'Die Adresse der Website auf den Namen des Betriebs', 'Mit eigenem Zugang für euch, nicht nur für die Person, die die Website gemacht hat.'],
  ['pagina', 'Die fertige Notfallseite', 'Macht sie jetzt, in Ruhe, und bewahrt die Datei außerhalb des Netzes auf.'],
  ['avisos', 'Die fertig geschriebenen Mitteilungen', 'Für Kundschaft, Lieferfirmen und Team.'],
  ['pessoas', 'Wer entscheidet und wer einspringt', 'Zwei Namen für Gespräche mit der Bank und zwei für die Öffentlichkeit.'],
  ['ensaio', 'Eine Übung von 30 Minuten', '„Morgen geht nichts mehr an.“ Alle sagen, was sie tun würden. Schreibt auf, was gefehlt hat.']
];
