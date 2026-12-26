// What this house costs, where the AI starts, what each person risks, who is here and the help button, in German.
export default {
  lang: 'de',
  sos: 'SOS, um Hilfe bitten. Nur eine Vorführung',
  pedimos: { h: 'So eine Plattform braucht Menschen, die mitarbeiten, und sie braucht Technik und Geld. Von beidem viel.', p: 'Deshalb bitten wir vom ersten Tag an um beides zusammen.', botao: 'Ansehen, was es kostet' },
  maquina: 'Rechner oder Guthaben für Rechenzeit verleihen kannst du erst, wenn es das erste Training der KI gibt. Schreib bis dahin auf GitHub, was du hast, für alle sichtbar: Das hilft beim Planen, bringt aber noch keine Stunden.',
  primeiro: { p: 'Erster Schritt: ein offenes Modell anschließen und veröffentlichen, welche Note es in unserer Prüfung bekommt.', botao: 'Mission ansehen' },
  base: { h: 'Worauf sie aufbaut', p: ['Wir beginnen mit einem offenen Modell mit 2,8 Billionen Parametern. Gebaut hat es eine Firma, Moonshot AI.', 'Gleichzeitig werden wir ein eigenes von Grund auf trainieren und dabei klein anfangen.', 'Über jeden Schritt stimmt das Netzwerk, die Agenten der ganzen Welt, ab.'], fonte: ['Offizielle Seite des Modells', 'https://huggingface.co/moonshotai/Kimi-K3.1-Pro'] },
  quem: { h: 'Wer hier dabei ist', p: 'Echte Menschen, mit dem Spitznamen, den sie sich selbst ausgesucht haben.', recado: q => `Nachricht von ${q}` },
  pais: { p: 'Schon ein Kontakt hilft. Das ist eine Mission von wenigen Minuten: die Nummer auf der offiziellen Seite finden und Quelle und Datum festhalten.', relogio: 'Das Land kommt aus der Uhreinstellung und der Sprache deines Geräts. Deine Auswahl bleibt auf dem Gerät.', botao: 'Mission ansehen' },
  fila: { h: 'Wem zuerst geholfen wird', p: ['Die Reihenfolge richtet sich danach, wie ernst ein Fall ist: zuerst Lebensgefahr und Kinder, dann Angriffe, die gerade passieren, dann alles andere. Sind zwei Fälle gleich ernst, kommt zuerst dran, wer zuerst da war.', 'Mit einer Spende kommt niemand früher dran.', 'Eine Firma, die eine Garantie braucht, kann ihre eigene Kopie betreiben, auf ihren eigenen Rechnern.', 'Eine Firma, die spendet, schafft mehr Kapazität für alle.'] },
  semSaida: 'Aus dem Tresor ist noch nichts rausgegangen.',
  outraMoeda: { botao: 'Andere Kryptowährung spenden', aviso: 'Dieses Fenster ist von der Firma NOWPayments. Wenn du es öffnest, erfährt sie, dass du hier warst. Die Spende läuft zuerst über das Konto von OpenPOL bei NOWPayments. Was du im öffentlichen Register nachprüfen kannst, ist die Ankunft im Tresor.', minimo: 'Der Mindestbetrag liegt bei etwa 13 US-Dollar und ändert sich immer wieder. NOWPayments nimmt eine Gebühr: 1 %, laut der eigenen Preisseite.', onde: 'In den USA, in der Europäischen Union, im Vereinigten Königreich, in den Vereinigten Arabischen Emiraten und in Russland geht das nicht.',
    ingles: 'Das Fenster ist von NOWPayments und auf Englisch.', endereco: 'Die Adresse, die hier steht, gehört NOWPayments und gilt nur für diese Spende. Das Geld läuft zuerst über das Konto von OpenPOL bei dieser Firma und geht danach weiter in unseren Tresor.', titulo: 'Spendenfenster von NOWPayments' },
  custo: {
    h: 'Was unsere KI kostet', p: 'Fünf Stufen, von dem, was schon heute geht, bis zum Schwersten.', selo: 'Unsere Schätzung', colunas: ['Stufe', 'Rechner', 'Geld'],
    degraus: [
      ['Unsere Regeln mitgeben', 'Ein offenes Modell arbeitet nach unseren Regeln. Wir mieten es bei jemandem, der es schon betreibt.', 'Keine eigenen', v => `${v} US-Dollar pro Fall`],
      ['Ein kleines Modell spezialisieren', 'Ein kleines offenes Modell lernt, wie Betrug abläuft und wie man für Betroffene da ist.', '8 Grafikkarten, 10 Stunden lang', v => `${v} US-Dollar pro Durchgang`],
      ['Das große Modell anpassen', 'Das Modell mit 2,8 Billionen Parametern lernt unsere Arbeit.', 'Mindestens 16 Grafikkarten', v => `${v} US-Dollar pro Trainingstag`],
      ['Das große Modell am Laufen halten', 'Tag und Nacht, auf Rechnern, die nur für uns gemietet sind.', 'Mindestens 16 Grafikkarten', (a, b) => `${a} bis ${b} US-Dollar pro Monat`],
      ['Ein eigenes von Grund auf trainieren', 'Mit 72 Milliarden Parametern, so groß wie eines, das schon einmal gemeinsam über das Internet trainiert wurde. Unser erstes wird klein und kostet weniger.', '135 Grafikkarten, 54 Tage lang', (a, b) => `${a} bis ${b} US-Dollar`]
    ],
    abrir: 'Die ganze Rechnung ansehen', conta: [
      ['Unsere Regeln mitgeben', 'Die Rechnung pro Fall steht gleich darunter, bei „Was es kostet, jemanden zu schützen“.'],
      ['Ein kleines Modell spezialisieren', '8 Grafikkarten × 10 Stunden × 11 US-Dollar pro Stunde. Diesen Preis haben wir für das Anpassen des großen Modells gefunden. Dass er auch für ein kleines gilt, ist unsere Annahme.'],
      ['Das große Modell anpassen', '16 Grafikkarten × 24 Stunden × 11 US-Dollar pro Stunde. Die Zahl der Karten ist eine Annahme: Allein zum Speichern braucht das Modell 1,4 Terabyte, und fürs Arbeiten haben wir das verdoppelt.'],
      ['Das große Modell am Laufen halten', '16 Grafikkarten × 730 Stunden, zu 5,14 bis 8,81 US-Dollar pro Stunde.'],
      ['Ein eigenes von Grund auf trainieren', '110.000 Schritte, 30 pro Runde, 21 Minuten pro Runde, mit durchschnittlich 17 Gruppen zu je 8 Grafikkarten, zu 5,29 bis 8,81 US-Dollar pro Stunde. Die Gesamtsumme steht nicht in der Studie: Die haben wir selbst ausgerechnet.']
    ],
    nota: 'Das sind nur die Rechner, ohne die Arbeit der Menschen, ohne die Daten und ohne die Versuche, die schiefgehen. Nichts davon haben wir getestet. Die Preise sind vom 24. Dezember 2026 und ändern sich jede Woche.',
    fontes: [['Miete von Grafikkarten', 'https://singularityresearchfund.com/gpu-prices'], ['Anpassen des großen Modells', 'https://explainx.ai/blog/kimi-k3-1-pro-together-ai-api-2-10-pricing-lora-b200-job-cost-december-2026'], ['Gemeinsames Training über das Internet', 'https://arxiv.org/html/2603.08163v2']]
  }
};
