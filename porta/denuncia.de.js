// The Report tab, in German. The Portuguese file is the reference. Everything is made up. Only the words live here; the rest is in denuncia.js.
// "Melden" is the word of someone who warns and protects. Never "denunzieren", "Denunziation" or "anschwärzen": those are the words of an informer. Never "verschwinden" about the person: it may sound like a threat.
// No line says that we received, filed or sent anything, accuses a person or promises anonymity. le is compared without umlaut dots (ß stays).
export default {
  sigla: 'de', aba: 'Straftat melden', sos: 'Ich habe eine Straftat gesehen und will sie melden',
  abre: { titulo: 'Was hast du gesehen?', frase: 'Niemand weiß, wer es erzählt hat. Was erzählt wurde, bleibt.', exemplos: 'Tippe auf ein Beispiel und sieh zu' },
  aviso: 'Das ist eine Simulation. Hier wird nichts gemeldet.', hoje: 'Ich will heute etwas melden', nota: 'Was du hier schreibst, verlässt dein Gerät nicht.',
  etapas: ['Der Bericht', 'Ohne Gesicht', 'Das Foto verliert seine Spuren', 'Tatsache und Meinung', 'Das Muster wird sichtbar', 'Das Siegel', 'Bei denen, die handeln können'],
  antes: { perigo: 'Wenn gerade jemand in Gefahr ist, ruf sofort an. Die Simulation kann warten.', agora: 'Es passiert jetzt wirklich', ver: 'Simulation ansehen' },
  ia: {
    intro: 'Ich zeige es dir mit einem erfundenen Bericht. Es ist eine Simulation, und nichts, was du schreibst, verlässt dein Gerät.',
    some: 'Schau jetzt in die Mitte. Dein Gesicht ist nicht mehr zu sehen, und du bist mitten unter allen anderen. Niemand weiß mehr, wer von ihnen du bist.',
    voz: n => `Ein Bericht ist eine Stimme. Diese ${n} sind ein Muster.`,
    meio: 'Das blieb nur auf deinem Gerät. Die Simulation geht weiter.',
    entregar: 'Der Bericht ist fertig, und nichts darin führt zu dir. Darf ich ihn in der Simulation übergeben?', pode: 'Ja, übergeben', ler: 'Erst lesen', nao: 'Jetzt nicht', semSim: 'Ohne dein Ja geht nichts raus.',
    todos: 'Niemand weiß, wer von ihnen du bist. Darum passt das Wachteam auf alle auf.'
  },
  tirou: { titulo: 'Der Bericht', texto: (l, fato) => `Entfernt wurden ${l}. Geblieben ist die Tatsache: ${fato}` },
  sai: { nome: 'der Name', trabalho: 'die Arbeit', lugar: 'der Ort', jeito: 'die Sprechweise' }, tiras: { nome: 'Name', trabalho: 'Arbeit', lugar: 'Ort', jeito: 'Sprechweise' },
  foto: { titulo: 'Kriminaltechnik', texto: 'Hat Ort, Uhrzeit und Gerät aus dem Foto entfernt. Das Bild sieht aus wie vorher.', etiquetas: ['Ort', 'Uhrzeit', 'Gerät'] },
  separa: { fato: 'Stimmt überein', nao: 'Nicht bestätigt', opiniao: 'Nur Meinung', regra: 'Eine Meldung ist kein Beweis. Niemand ist schuldig, nur weil jemand es sagt.' },
  relatos: n => n === 1 ? 'Bericht' : 'Berichte',
  lacre: { titulo: 'Versiegelter Bericht', texto: c => `Das ist dein Beispielcode: ${c}. Er öffnet die Antwort und verrät nicht, wer du bist.`, guarde: 'Nur der Code. Kein Name.' },
  volta: { titulo: 'Du kommst mit dem Code zurück', olho: 'Die Antwort' },
  fim: { titulo: 'So wird es funktionieren.', verdade: 'Das war eine Simulation. Es wurde nichts gemeldet, und nichts, was du geschrieben hast, hat dein Gerät verlassen.', outro: 'Anderes Beispiel ansehen', ajudar: 'Mitbauen' },
  canais: {
    titulo: 'Heute etwas melden', frase: 'Meldungen nehmen diese offiziellen Stellen an. Jede hat eigene Regeln. Lies vorher, ob sie deinen Namen verlangt.', ver: 'Simulation ansehen', agora: 'Es passiert gerade',
    lugar: 'Dein Bundesland oder deine Region', escolha: 'Auswählen, um die Stelle zu sehen', outros: 'Arbeit und Tiere', golpe: 'Betrug im Internet', violencia: 'Gewalt oder Diskriminierung'
  },
  mais: {
    trabalho: { quando: 'Die Firma hält Arbeitsregeln nicht ein', nome: 'Meldung an die Arbeitsaufsicht Brasiliens', como: 'Du brauchst ein gov.br-Konto mit deinem Namen. Die Seite sagt, dass deine Daten bei der Prüfung vertraulich bleiben. Es ist nicht anonym, und du kannst den Fall dort nicht verfolgen.' },
    'trabalho-escravo': { quando: 'Menschen, die bei der Arbeit festgehalten oder wie Sklaven behandelt werden', nome: 'System Ipê, von der Arbeitsaufsicht Brasiliens', como: 'Die Seite der Regierung sagt, dass du nicht sagen musst, wer du bist.' },
    animais: { quando: 'Ein misshandeltes Tier', nome: 'Polizeiwache', contato: 'Die Polizeiwache in deiner Nähe', como: 'Wenn es gerade passiert, ruf die 190 an. Frag, ob du es ohne deinen Namen erzählen kannst: Die Regel ist in jedem Bundesstaat anders.' }
  },
  chega: {
    policia: ['Polizei', n => `Die Polizei liest die Tatsache und das Muster der ${n} Berichte. Dein Name steht nicht dabei, denn niemand hat ihn.`],
    rio: ['Umweltbehörde', n => `Die Umweltbehörde liest die Tatsache und das Muster der ${n} Berichte. Dein Name steht nicht dabei, denn niemand hat ihn.`],
    trabalho: ['Arbeitsschutz', n => `Die Arbeitsschutzbehörde liest die Tatsache und das Muster der ${n} Berichte. Dein Name steht nicht dabei, denn niemand hat ihn.`],
    animal: ['Tierschutz', n => `Der Tierschutz liest die Tatsache und das Muster der ${n} Berichte. Dein Name steht nicht dabei, denn niemand hat ihn.`]
  },
  toques: { golpe: 'Ich weiß von einem Betrug', crime: 'Ich habe eine Straftat gesehen', ameaca: 'Jemand wird bedroht', trabalho: 'Bei meiner Arbeit stimmt was nicht', animal: 'Ein Tier wird gequält' },
  le: [['animal', /\btiere?n?\b|tierqual|\bhunde?n?\b|welpe|\bkatzen?\b|\bpferde?\b|\bvogel/], ['ameaca', /bedroh|erpress|einschuchter|drohung/], ['golpe', /betrug|betrog|abzock|gefalscht|\bfake|phishing|karte|schneeball/], ['trabalho', /arbeit|firma|\bchef|betrieb|fabrik|werkstatt|baustelle|\blohn(e|es)?\b|\bgehalt\b|\bjob\b|belastig/]],
  casos: {
    golpe: {
      relato: 'Hier ist {nome:Heike}, {trabalho:Kassiererin} im {lugar:Brombeerweg}. {jeito:Jetzt hören Sie mal zu!} ', fato: 'Jeden Freitag ruft jemand die alten Leute hier an und fragt nach der PIN ihrer Karte.',
      separa: ['Die Anrufer fragen nach der PIN.', 'Sie rufen immer um 10 Uhr an.', 'Das ist jemand von hier.'], detetive: 'Hat den Bericht mit öffentlichen Warnungen verglichen. Der Anruf stimmt überein. Die Uhrzeit nicht.',
      inteligencia: 'Dieselbe Bitte, mit denselben Worten, in 6 Städten.', resposta: 'Die Nummern wurden gesperrt. Die älteren Leute in der Gegend wussten es vor dem nächsten Freitag.' },
    crime: {
      relato: 'Mein Name ist {nome:Jonas}, ich bin {trabalho:Nachtwächter} am {lugar:Alten Mühlweg}. {jeito:Mit eigenen Augen hab ich’s gesehen!} ', fato: 'Vor dem Morgengrauen kippen Lastwagen Gift in den Fluss.',
      separa: ['Das Wasser verfärbt sich vor dem Morgengrauen.', 'Das passiert jede Nacht.', 'Alle wissen es und schweigen.'], detetive: 'Hat den Bericht mit öffentlichen Bildern des Flusses verglichen. Die Farbe des Wassers stimmt in 2 Nächten überein, nicht in allen.',
      inteligencia: 'Derselbe Fleck, flussabwärts, erzählt von Menschen, die dort angeln, anbauen und wohnen.', resposta: 'Es wird kein Gift mehr gekippt. Der Fluss wird gereinigt, und die Familien haben sauberes Wasser bekommen.' },
    ameaca: {
      relato: 'Ich bin {nome:Lena}, {trabalho:Schneiderin}, aus dem {lugar:blauen Haus}. {jeito:Ach du lieber Himmel!} ', fato: 'Jemand hängt meiner Nachbarin Zettel an die Tür: "Zahl, oder du wirst es bereuen."',
      separa: ['Es gibt 3 Zettel mit demselben Satz.', 'Jemand beobachtet das Fenster.', 'Ich weiß, wer es war.'], detetive: 'Hat die 3 Zettel gelesen. Der Satz stimmt überein. Der Rest noch nicht, und niemand wurde beschuldigt.',
      inteligencia: 'Derselbe Satz, mit demselben Schreibfehler, in 5 Stadtvierteln.', resposta: 'Deine Nachbarin ist nicht mehr allein. Geschulte Menschen kümmern sich um sie, und es kommen keine Zettel mehr.' },
    trabalho: {
      relato: 'Ich bin {nome:Timo}, {trabalho:aus der Verpackung}, im {lugar:Lindenweg}. {jeito:Ich sag’s euch, echt jetzt!} ', fato: 'Der Notausgang ist während der Schicht mit einer Kette verschlossen.',
      separa: ['Der Ausgang ist während der Schicht zu.', 'Das geht schon ein Jahr so.', 'Denen sind alle egal.'], detetive: 'Hat das Foto mit den Sicherheitsregeln verglichen. Die Kette stimmt überein. Die Dauer noch nicht.',
      inteligencia: 'Dieselbe Kette, zur selben Zeit, an 9 Arbeitsplätzen.', resposta: 'An allen 9 Türen sind die Ketten weg. Heute kommen alle, die hineingehen, auch wieder heraus.' },
    animal: {
      relato: 'Hier spricht {nome:Birgit}, {trabalho:die Briefträgerin} vom {lugar:Pavillonplatz}. {jeito:Das gibt’s doch nicht!} ', fato: 'In einem Hinterhof sind Hunde in der Sonne angebunden, ohne Wasser.',
      separa: ['Hunde sind in der Sonne, ohne Wasser.', 'Es sind mehr als dreißig.', 'Diese Leute haben kein Herz.'], detetive: 'Hat das Foto angesehen. Sonne und fehlendes Wasser stimmen überein. Es zeigt 11 Hunde, nicht dreißig.',
      inteligencia: 'Derselbe Hof ist in 4 Städten im Hintergrund von Welpenanzeigen zu sehen.', resposta: 'Die 11 Hunde sind da raus. Jetzt trinken sie Wasser, im Schatten.' }
  }
};
