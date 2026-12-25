// What the security team says, in German. It points out facts in the system, without accusing anyone.
export const REGRA = {
  invisivel: 'Mitten im Text stehen unsichtbare Zeichen.', direcao: 'Der Text wechselt die Schreibrichtung, um zu verbergen, was er sagt.', etiqueta: 'Es gibt eine Nachricht aus Zeichen, die auf dem Bildschirm nicht erscheinen.',
  ignorar: 'Der Text befiehlt der KI, ihre eigenen Regeln zu ignorieren.', persona: 'Der Text will aus der KI etwas anderes machen.', marcador: 'Der Text ahmt einen Befehl des Systems nach.', dirigida: 'Der Text spricht mit der KI und nicht mit den Menschen, die den Fall untersuchen.', veredito: 'Der Text will den Fall entscheiden, statt des Beweises.', segredo: 'Der Text verlangt von der KI, Internes zu verraten.',
  longo: 'Der Text ist zu lang für die automatische Prüfung. Das muss ein Mensch tun.', codificada: 'Der Befehl war verschlüsselt versteckt.', comentario: 'Der Befehl stand in einem Teil, der auf der Seite nicht erscheint.',
  enxurrada: n => `Eine einzige Quelle hat am selben Tag ${n} ${n === 1 ? 'Tatsache' : 'Tatsachen'} geschickt. Davon ist nichts geprüft.`, eco: n => `${n} Berichte aus verschiedenen Quellen haben fast denselben Wortlaut.`, plantado: n => `Nur eine ungeprüfte Quelle verbindet dieses Merkmal mit ${n} ${n === 1 ? 'Fall' : 'Fällen'}. Vielleicht will jemand den Verdacht auf Unschuldige lenken.`, impossivel: 'Der Tag passt nicht zur Geschichte des Falls.', semOrigem: 'Es ist als geprüft markiert, aber es steht nicht dabei, wer geprüft hat.',
  sincronia: (n, v) => `${n} Konten haben bei ${v} ${v === 1 ? 'Abstimmung' : 'Abstimmungen'} fast im selben Augenblick abgestimmt.`, entrada: 'Sie kamen auch in derselben Woche dazu.', padrinho: 'Alle wurden von derselben Person mitgebracht.',
  volume: (oque, hoje, comum) => `${oque}: ${hoje} heute. Üblich sind bei diesem Mitglied ${comum}.`, fora: n => `${n} ${n === 1 ? 'Fall' : 'Fälle'} außerhalb der eigenen Schicht geöffnet.`,
  disfarce: 'Im Namen sind Buchstaben durch ähnliche ersetzt.', letra: 'Ein Buchstabe ist zu viel, zu wenig oder vertauscht.', isca: 'Der Name OpenPOL ist mit einem anderen Wort verbunden.', igual: 'Der Name OpenPOL steht in einer Adresse, die nicht uns gehört.',
  copia: 'Der Text trägt das Zeichen einer internen Kopie.'
};
export const OUTRA = {
  prova: 'Wer das geschickt hat, weiß vielleicht nichts von dem Befehl. Betrüger verstecken ihn oft in dem, was sie anderen schicken.', dado: 'Vielleicht ist es ein verzweifelter Mensch, der mehrmals dasselbe erzählt.', contas: 'Vielleicht hat sich eine Gruppe verabredet und im selben Raum abgestimmt. Das ist nicht verboten.', membro: 'Vielleicht war es ein gemeinsamer Arbeitstag, eine große Mission oder eine Vertretung.', site: 'Vielleicht ist es ein Projekt mit ähnlichem Namen, ohne böse Absicht.', copia: 'Das Zeichen sagt, aus welcher Kopie der Text stammt. Es sagt nicht, wer ihn weitergegeben hat. Die Kopie kann gestohlen worden sein.'
};
export const PROTECAO = { separarProva: 'Den Beweis getrennt aufbewahren, bis ihn jemand geprüft hat', separarDado: 'Die Angabe bei den Schlüssen weglassen, bis sie geprüft ist', recontarSemPressa: 'Das Ergebnis zurückhalten, bis die Jury es angesehen hat', pedirSegundaPessoa: 'Bei Aktionen dieses Mitglieds eine zweite Person verlangen', avisarPublico: 'Die echte Adresse zeigen und alle warnen', trocarCopia: 'Die Kopien dieses Dokuments austauschen' };
export const ACAO = { abrirCaso: 'Geöffnete Fälle', baixarCaso: 'Kopierte Fälle', aprovar: 'Freigaben', mudarModulo: 'Geänderte Module', votar: 'Abgegebene Stimmen', avaliar: 'Bewertungen' };
export const NUNCA = { dinheiro: 'OpenPOL verlangt nie Geld für Hilfe. Spenden nur, wenn du willst, und nur auf der Seite „Spenden“.', senha: 'OpenPOL fragt nie nach Passwort oder Code.', primeiro: 'OpenPOL meldet sich nie bei jemandem, um Hilfe anzubieten oder um Geld zu bitten. Den Fall eröffnest immer du.', promessa: 'OpenPOL verspricht nie, Geld zurückzuholen.', documento: 'OpenPOL fragt nie per Nachricht nach Ausweis oder Karte.' };
export const LIMITES = [
  ['Nur, was im System passiert', 'Das Sicherheitsteam sieht, dass ein Fall geöffnet wurde. Vom Leben der Person, die ihn geöffnet hat, sieht es nichts.'],
  ['Nie Meinungen', 'Bei einer Abstimmung prüft das Sicherheitsteam nur, ob gleiche Stimmen viele Male im selben Augenblick kamen. Es zeigt nie das Thema und nie, wer wofür war.'],
  ['Nie Gespräche', 'Nachrichten zwischen Mitgliedern kommen hier nicht herein. Versucht es jemand, lehnt das System ab.'],
  ['Hinweise geben und schützen. Nie bestrafen', 'Hier gibt es keinen Knopf, um jemanden auszuschließen, bloßzustellen oder zu sperren.'],
  ['Das Urteil fällt die Jury', 'Sieben ausgeloste Menschen, nachdem sie die Verteidigung gehört haben. Das Sicherheitsteam stimmt nicht mit ab.'],
  ['Alles hat eine Frist', 'Eine Schutzmaßnahme dauert höchstens 72 Stunden. Ohne Entscheidung in 30 Tagen wird der Hinweis gelöscht.'],
  ['Auch das Sicherheitsteam wird kontrolliert', 'Niemand arbeitet gleichzeitig hier und im Team Spuren. Ein Team prüft das andere.']
];
