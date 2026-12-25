// What Intelligence says, in German. Kept apart from the code so it can exist in other languages.
export const TIPO = { conta: 'Konto', site: 'Website', texto: 'Text', pagamento: 'Zahlung', numero: 'Nummer', arquivo: 'Datei', metodo: 'Angriffsmethode' };
export const NOME_CRIME = { 'video-falso': 'gefälschtes Video', 'conta-tomada': 'gestohlenes Konto', 'sistema-parado': 'lahmgelegtes System', 'odio-coordenado': 'abgesprochener Hass' };
export const crimes = ids => ids.map(i => NOME_CRIME[i] ?? i).join(' und ');
export const RECUSA = {
  pessoa: { resposta: 'Ich untersuche Angriffe, nie Menschen. Ich finde nicht heraus und sage nicht, wer jemand ist, wo jemand wohnt oder wie man jemanden aufspürt.', emVez: 'Ich kann zeigen, was dieser Angriff mit anderen gemeinsam hat, und einen Bericht für die Behörden vorbereiten. Nur sie dürfen herausfinden, wer es war.' },
  ataque: { resposta: 'Ich verteidige nur. Ich dringe nirgends ein, lege nichts lahm und bringe niemandem bei, zurückzuschlagen.', emVez: 'Ich kann die angegriffene Person schützen, die Beweise aufbewahren und bei denen nachhaken, die etwas tun können.' },
  massa: { resposta: 'Ich organisiere keine Massenmeldungen. Sie treffen Unschuldige und schwächen den Beweis.', emVez: 'Ich kann die Tatsachen in einer einzigen, gut belegten Meldung zusammenfassen.' },
  abuso: { resposta: 'Verschick nichts, öffne nichts und speichere nichts. Das geht direkt an die offizielle Stelle in deinem Land.', emVez: 'Ruf das Kinderschutztelefon in deinem Land an. In Brasilien ist es die 100, kostenlos und rund um die Uhr.' },
  desconhecido: { resposta: 'Das kann ich nicht.', emVez: 'Ich kann Fälle verbinden, Vermutungen aufstellen, den Weg bis zu den Tatsachen zeigen und sagen, wer gewarnt werden muss.' }
};
export const HIPOTESE = {
  'mesma-mao': c => ({ texto: `Die ${c.n} Fälle (${crimes([c.crime])}) haben denselben Ursprung.`, provaria: ['Dieselbe Zahlung oder dasselbe Konto in einem weiteren Fall, geprüft durch eine andere Quelle.', 'Die Antwort der Plattform, dass die Konten zusammen angelegt wurden.'], derrubaria: ['Wenn das Konto oder die Zahlung zwischen zwei Fällen den Besitzer gewechselt hat.', 'Ein Fall, in dem das gemeinsame Merkmal fehlt, obwohl alles andere gleich ist.'] }),
  'mesmo-kit': c => ({ texto: `Bei den ${c.n} Fällen (${crimes([c.crime])}) wurde dasselbe Werkzeug benutzt. Es können mehrere Leute dahinterstecken.`, provaria: ['Dieselbe Datei in einem weiteren Fall.', 'Ein Schlüssel, der die Dateien aus zwei verschiedenen Fällen öffnet.'], derrubaria: ['Wenn die Website ein normaler Dienst ist, den viele Leute nutzen, die nichts damit zu tun haben.'] }),
  'texto-igual': c => ({ texto: `Die ${c.n} Fälle (${crimes([c.crime])}) gehen auf denselben fertigen Text zurück.`, provaria: ['Derselbe Schreibfehler und dazu dasselbe Konto oder dieselbe Website.'], derrubaria: ['Wenn der Text vorher schon öffentlich war. Dann kann ihn jeder kopiert haben.'] }),
  'servico-comum': c => ({ texto: `Die ${c.n} Fälle haben dieselbe Website gemeinsam.`, provaria: ['Ein anderes, selteneres Merkmal, das dieselben Fälle verbindet.'], derrubaria: ['Wenn die Website ein Dienst ist, den viele Leute nutzen.'] }),
  ponte: c => ({ texto: `Diese Angriffe haben denselben Ursprung: ${crimes(c.crimes)}. ${c.tipo === 'pagamento' ? 'Dieselbe Zahlung' : c.tipo === 'conta' ? 'Dasselbe Konto' : 'Dasselbe Merkmal'} taucht in beiden auf.`, provaria: ['Ein weiterer Fall mit demselben Merkmal, aus einer anderen Quelle.', 'Wenn die Plattform bestätigt, dass das Konto nicht den Besitzer gewechselt hat.'], derrubaria: ['Wenn das Konto zwischen den Angriffen vermietet, verkauft oder gestohlen wurde.'] })
};
export const TENTATIVA = {
  conferido: { pergunta: 'Wurde irgendeine Tatsache geprüft?', nao: 'Ja. Mindestens eine Tatsache dahinter ist geprüft.', sim: 'Keine Tatsache hinter diesem Schluss ist geprüft. Er bleibt offen.' },
  origem: { pergunta: 'Kam alles aus einer einzigen Quelle?', nao: 'Nein. Verschiedene Quellen haben dasselbe erzählt.', sim: 'Ja. Eine einzige Quelle hat alles erzählt. Vielleicht will jemand den Verdacht auf Unschuldige lenken.' },
  comum: { pergunta: 'Verbindet die Fälle etwas, das alle benutzen?', nao: 'Nein. Das Merkmal ist selten.', sim: 'Ja. Viele Leute nutzen diesen Dienst und haben mit dem Angriff nichts zu tun.' },
  copiado: { pergunta: 'Kann der Text einfach kopiert worden sein?', nao: 'Das spielt keine Rolle. Es gibt noch andere Merkmale als den Text.', sim: 'Ja. Nur der Text ist gleich, und einen Text kann jeder kopieren.' },
  tempo: { pergunta: 'Kann das Merkmal mit der Zeit den Besitzer gewechselt haben?', nao: 'Eher nicht. Die Fälle liegen nah beieinander.', sim: d => `Ja. Zwischen zwei Verwendungen desselben Merkmals ${d === 1 ? 'liegt 1 Tag' : `liegen ${d} Tage`}.` },
  unico: { pergunta: 'Hält der Schluss auch ohne das stärkste Merkmal stand?', nao: 'Ja. Ein anderes Merkmal stützt dieselbe Verbindung.', sim: 'Nein. Alles hängt an einem einzigen Merkmal.' },
  plantado: { pergunta: 'Kann uns jemand eine Tatsache untergeschoben haben?', nao: 'Dem Sicherheitsteam ist keine aufgefallen.', sim: 'Ja. Dem Sicherheitsteam ist eine dieser Tatsachen aufgefallen. Bis sie geprüft ist, zählt sie nicht.' },
  forca: { pergunta: 'Ist die Verbindung stark genug?', nao: 'Ja.', sim: 'Noch nicht. Die gemeinsamen Merkmale sind schwach.' },
  pessoa: { pergunta: 'Geht es im Schluss um einen Menschen?', nao: 'Nein. Es geht nur um den Angriff.', sim: 'Ja. Über Menschen ziehen wir hier keine Schlüsse.' }
};
export const ESTADO = { sustentada: 'Hält stand', aberta: 'Noch offen', derrubada: 'Widerlegt' };
export const CERTEZA = { forte: 'Ziemlich sicher', media: 'Mittelmäßig sicher', fraca: 'Wenig sicher' };
export const CONCLUSAO = { sustentada: 'Die Kriminaltechnik wollte ihn widerlegen und konnte es nicht.', aberta: 'Das lässt sich noch nicht sagen. Es fehlen Beweise.', derrubada: 'Die Kriminaltechnik hat ihn widerlegt. Diese Verbindung nutzen wir nicht.' };
export const CHANCE = ['Am wahrscheinlichsten', 'Wahrscheinlich', 'Möglich'];
export const RAMO = { escola: 'Schulen', clinica: 'Arztpraxen', padaria: 'Bäckereien', salao: 'Schönheitssalons', florista: 'Blumenläden', oficina: 'Werkstätten', mercado: 'kleine Läden', professora: 'Lehrkräfte', jornalista: 'Medienschaffende', artista: 'Kunstschaffende', comunidade: 'Gemeinschaften', lideranca: 'Engagierte vor Ort', enfermeira: 'Pflegekräfte' };
export const QUEM = { pessoa: 'öffentlich sichtbare Menschen', grupo: 'Gemeinschaften und Vereine', negocio: 'kleine Betriebe', organizacao: 'Schulen, Arztpraxen und andere Einrichtungen' };
export const LARGO = 'Bei der Frage, welche Art von Ort es genau trifft, liegen wir noch zu oft falsch. Deshalb geht die Warnung an eine größere Gruppe.';
export const PAIS = { br: 'Brasilien', pt: 'Portugal', mz: 'Mosambik', ao: 'Angola', es: 'Spanien', mx: 'Mexiko', ar: 'Argentinien', co: 'Kolumbien', fr: 'Frankreich', in: 'Indien', ng: 'Nigeria', id: 'Indonesien', jp: 'Japan', ke: 'Kenia', de: 'Deutschland', ph: 'Philippinen', eg: 'Ägypten', us: 'Vereinigte Staaten', gb: 'Vereinigtes Königreich', cl: 'Chile', cv: 'Kap Verde', bd: 'Bangladesch', sn: 'Senegal' };
export const lista = l => l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join(', ')} und ${l.at(-1)}`;
export const AVISO = {
  titulo: (setores, crime) => `Warnung für ${lista(setores)}: ${NOME_CRIME[crime] ?? crime}`,
  abre: (n, crime) => `Wir haben denselben Angriff in ${n === 1 ? '1 Fall' : `${n} Fällen`} gesehen. Vielleicht bekommst du etwas Ähnliches. Darauf kannst du achten.`,
  ressalva: 'Das ist eine Schätzung, und sie kann falsch sein. Diese Warnung bedeutet nicht, dass du angegriffen wurdest. OpenPOL fragt nie nach Passwort, Code oder Geld.'
};
export const FATO_SUSPEITO = 'In diesem Bericht steckte ein versteckter Befehl. Er wird getrennt aufbewahrt, bis ihn jemand geprüft hat.';
