// The press page. The words came from the people who started this: none changes here without their yes.
// Numbers the house can count (countries, languages) come from the code, so none goes stale. {email}, {site} and {codigo} come from chamado/publicacao.js.
import { PAISES_NA_LISTA } from '../modulos/quantos.js'; import { IDIOMAS } from '../idiomas/lista.js';
export default {
  titulo: 'Presse', descricao: 'Fakten, Pressemitteilung, Interview und Bilder von OpenPOL, um diese Geschichte zu erzählen, ob dafür oder dagegen.',
  h: 'Presse', lide: 'Alles, was du brauchst, um diese Geschichte zu erzählen, ob dafür oder dagegen.', p: 'Du kannst alles kopieren, zitieren und die Bilder verwenden, ohne zu fragen. Wenn du einen Fehler von uns findest, berichte auch darüber.',
  botoes: { escrever: 'Schreib uns', kit: 'Pressemappe herunterladen', real: 'Was echt ist und was nicht' }, assunto: 'Presse',
  contato: { h: 'Kontakt', p: ['Das ist unsere einzige E-Mail-Adresse. Nenn uns dein Medium und deine Frist.', 'Wir antworten schriftlich; Interviews mit Namen, Gesicht oder Stimme geben wir nicht.'] },
  indice: 'Auf dieser Seite', copiar: 'Kopieren', copiarEmail: 'E-Mail-Adresse kopieren', copiado: 'Kopiert.', naMao: 'Der Text ist markiert. Kopiere ihn mit der Tastatur oder über das Menü deines Handys.', aspas: ['„', '“'],
  palavras: { h: 'In wenigen Worten', lista: [
    ['Ein Satz', 'OpenPOL ist ein offenes Projekt, um eine künstliche Intelligenz zu bauen, die allen gehört, und beginnt mit dem Schutz von Menschen, die im Internet angegriffen werden.'],
    ['Ein Absatz', 'OpenPOL ist ein offenes, weltweites Projekt, um eine künstliche Intelligenz zu bauen, die allen gehört. Ihre erste Aufgabe wird es sein, Menschen, kleinen Betrieben und Gruppen zu helfen, die im Internet angegriffen werden. An die Öffentlichkeit ging es am 25. Dezember 2026, gestartet von fünf Menschen von drei Kontinenten, die ihre Namen bewusst nicht nennen. Der Code und die Regeln sind öffentlich. Das Projekt ist im Aufbau und nimmt noch keine Fälle an.']
  ] },
  real: { h: 'Was echt ist und was nicht', colunas: [
    ['Hilft schon heute', [`Offizielle Kontakte aus ${PAISES_NA_LISTA} Ländern, mit Quelle und Datum`, 'Erste Schritte für einen angegriffenen Betrieb', 'Das offene Paket mit Notrufnummern', 'NeoCOP, der über ein geliehenes Modell spricht, ab 18 Jahren', 'Der gesamte Code, zum Lesen und Testen']],
    ['Ist eine Vorführung', ['Die Polizeiwache, mit erfundenen Fällen', '„Straftat melden“: Nichts wird an irgendjemanden geschickt', 'Die anderen Räume der Website']],
    ['Gibt es noch nicht', ['Unsere eigene KI', 'Hilfe in Fällen', 'Ermittlungen in echten Fällen', 'Den Gewahrsam, der nur eine Idee ist', 'Den gewählten Rat']]
  ] },
  fatos: { h: 'Die Fakten', lista: [
    ['Öffentlich seit', '25. Dezember 2026.'],
    ['Wer angefangen hat', 'Fünf Menschen von drei Kontinenten, ohne Namen.'],
    ['Sprachen der Website', `${IDIOMAS.length}.`],
    ['Offizielle Kontakte', `${PAISES_NA_LISTA} Länder.`],
    ['Automatische Tests', 'Mehr als 1.200. Alle können sie laufen lassen.'],
    ['Übergabe der Leitung', 'Sobald 50 Menschen aus 10 Ländern je 12 Stunden anerkannte Arbeit haben und die Liste 21 Tage offen war, bestimmt die Gemeinschaft den ersten Rat. Dem Gründungsteam bleibt ein Sitz von elf.'],
    ['Geld', 'Spenden in Bitcoin, in einer öffentlichen Wallet. Jede Ausgabe braucht zwei von drei Schlüsseln. Heute liegen alle drei beim Gründungsteam. Eine Million Dollar ist genauso viel wert wie zwölf Stunden Arbeit: eine Stimme. Stimmen durch Spenden machen nie mehr als ein Drittel aus, und bei der Wahl des ersten Rats zählen sie nicht.'],
    ['Eigene Kryptowährung oder Token', 'Gibt es nicht und wird es nie geben.'],
    ['Geliehene Technik', 'NeoCOP nutzt ein Modell von Anthropic, und die Stimme ist von ElevenLabs.'],
    ['Mit KI gemacht', 'Menschen haben nachgedacht, entschieden und die Richtung vorgegeben; eine KI hat mit ihnen den Code und die Texte geschrieben.']
  ] },
  casa: { h: 'Das Haus von innen', lista: [
    ['Die Polizeiwache', 'Vorführung', 'Man erzählt, was passiert ist, und sieht, wie die Hilfe ablaufen würde: zuerst schützen, den Fall eröffnen, den Spuren folgen und die in die Pflicht nehmen, die etwas tun können. Die Fälle sind erfunden.'],
    ['Straftat melden', 'Vorführung', 'Zeigt, wie jemand von einer Straftat erzählen könnte, ohne das Gesicht zu zeigen. Der Bericht verliert den Namen, den Ort und die Sprechweise, das Foto verliert seine Spuren, Tatsache und Meinung werden getrennt. Nichts, was man dort schreibt, verlässt das Gerät. Und die Regel steht auf dem Bildschirm: Eine Meldung ist kein Beweis.'],
    ['Die Ermittlung', 'Gibt es noch nicht', 'Wenn das Haus öffnet, werden die KI und geschulte Menschen gemeinsam den Spuren folgen, und wer prüft, ist nie die Person, die ermittelt hat. Niemand dringt irgendwo ein, gibt sich als jemand anderes aus oder spricht mit Verdächtigen. Die Beweise gehen an die Behörden.'],
    ['Der Gewahrsam', 'Noch eine Idee', '„Wir sperren keine Menschen ein. Wir sperren Bedrohungen ein.“ Es wäre ein isolierter Rechner ohne Internet, auf dem Viren und Betrugsmaschen untersucht werden, damit daraus Schutz wird. Jede Zelle öffnen nur zwei Personen gemeinsam. Es fehlt noch, wer die sichere Zelle entwirft.'],
    ['NeoCOP', 'Funktioniert, geliehen', 'Die Stimme, die alle empfängt, die hierherkommen. Er unterhält sich per Text oder per Stimme, läuft auf dem Modell einer anderen Firma und hat ein Nutzungslimit pro Tag. Er ruft nie jemanden an, bittet nie um Geld und fragt nie nach einem Passwort.'],
    ['Der Rat', 'Noch nicht gewählt', 'Elf Sitze: fünf gewählt, fünf ausgelost und einer für das Gründungsteam. Geld kauft keinen Sitz und keine zweite Stimme.']
  ] },
  historias: { h: 'Geschichten zum Erzählen', cuidado: 'Vorsicht', lista: [
    { h: 'Die Nummern, die fehlen.', p: 'Wir haben die öffentlichen Notruflisten gelesen, die Programme und Handys nutzen. In 13 Ländern steht eine offizielle Nummer nicht in libphonenumber; in 8 steht eine nicht in der Liste von Android.', cuidado: 'Wir haben Listen gelesen, keine Handys getestet. Das beweist nicht, dass ein Anruf scheitert.', liga: 'Vergleich ansehen (auf Englisch)' },
    { h: 'Kann eine KI allen gehören?', p: 'Ein Projekt, das die großen Firmen kritisiert und zugibt, dass es heute die Technik von einer von ihnen nutzt.' },
    { h: 'Ein Gründungsteam, dessen Abgang als Regel feststeht.', p: 'Fünf Unbekannte haben die Regel geschrieben, die ihnen die Leitung aus der Hand nimmt.' },
    { h: 'Menschen vertrauen, die ihre Namen nicht nennen.', p: 'Sie bitten darum, dass niemand ihnen glaubt und dass alle nachprüfen. Reicht das?' },
    { h: 'Eine Polizei ohne Polizei.', p: 'Was eine Gemeinschaft gegen digitale Verbrechen tun kann und wo sie haltmachen muss.' }
  ] },
  frases: { h: 'Sätze zum Zitieren', atribui: 'eine Person aus dem Gründungsteam von OpenPOL, das seine Namen nicht nennt', p: 'Alle stammen aus dem freigegebenen Interview.', como: 'Quellenangabe', lista: [
    'Wir suchen keine Zustimmung. Wir suchen Menschen, die uns helfen wollen, das zu erkennen, was wir noch nicht sehen.',
    'Wir bitten nicht um bedingungsloses Vertrauen. Wir wollen die Voraussetzungen dafür schaffen, dass Vertrauen entstehen kann.',
    'Wir werden keine Hilfe, keine Sicherheit und keine Unterstützung versprechen, die wir noch nicht bieten können.',
    'Es ergäbe keinen Sinn, für die Welt Dezentralisierung zu fordern und im eigenen Projekt dauerhaft eine zentralisierte Struktur beizubehalten.'
  ], ler: 'Das ganze Interview lesen' },
  dificeis: { h: 'Schwierige Fragen', lista: [
    ['Seid ihr die Polizei?', 'Wir sind keine Behörde. „Digitale Polizei“ ist der Name einer Idee: ganz normale Menschen, die sich gemeinsam schützen. Wir nehmen niemanden fest, bestrafen niemanden, greifen niemanden an und ersetzen in keinem Land die Polizei.'],
    ['Warum Menschen vertrauen, die nicht sagen, wer sie sind?', 'Vertrau uns nicht: Prüf es nach. Der Code, die Regeln und die Abrechnung sind offen. Dass wir anonym sind, schützt uns nicht vor dem Gesetz.'],
    ['Wer kontrolliert das Geld?', 'Heute das Gründungsteam. Zwei von uns können gemeinsam über den Tresor verfügen. Wir sagen das, weil es eine echte Einschränkung ist, und sie endet erst, wenn der gewählte Rat die Schlüssel bekommt.'],
    ['Ihr kritisiert die großen Firmen und nutzt die Technik von einer von ihnen?', 'Ja. Damit können wir anfangen, und dabei wollen wir nicht bleiben.'],
    ['Seid ihr die Ersten auf der Welt?', 'Es gibt andere Projekte, die Opfern helfen, und manche machen das sehr gut. Was wir nirgendwo sonst gefunden haben, ist diese Kombination: offener Code und offene Regeln, eine KI, die der Gemeinschaft gehört, und eine Übergabe der Leitung, die als Regel feststeht. Wenn du ein anderes Projekt kennst, erzähl uns davon.'],
    ['Habt ihr etwas mit OpenPol.org zu tun?', 'Nein. Das ist ein anderes Projekt mit einem ähnlichen Namen.'],
    ['Und wenn es schiefgeht?', 'Der Code ist offen. Andere können ohne uns weitermachen.']
  ] },
  glossario: { h: 'Glossar', lista: [
    ['OpenPOL', 'das Projekt. POL schreibt man in Großbuchstaben.'], ['NeoCOP', 'die Figur, mit der man auf der Website sprechen kann. Heute spricht sie über ein geliehenes Modell.'],
    ['Polizeiwache', 'der Raum, der zeigt, wie Menschen nach einem Angriff einmal geholfen wird.'], ['Straftat melden', 'der Teil der Polizeiwache für alle, die eine Straftat gesehen haben.'],
    ['Digitaler Fall', 'die Akte eines Falls, vom Anfang bis zur Lösung.'], ['Gewahrsam', 'die Idee eines isolierten Rechners, auf dem Bedrohungen untersucht werden. Menschen werden dort nicht festgehalten.'],
    ['Hüterin oder Hüter', 'wer das Training und die Probe bestanden hat, um an Fällen mitzuarbeiten. Noch gibt es niemanden.'], ['Streifenpolizistin oder Streifenpolizist', 'wer einmal als Erstes zur Stelle sein und nach Betrug suchen wird, der für alle sichtbar ist.'],
    ['Rat', 'die Gruppe von elf Menschen, die OpenPOL leiten wird, bestimmt durch Wahl und Los.'], ['Gründungsteam', 'die fünf Menschen, die angefangen haben.'], ['Tresor', 'die öffentliche Wallet für die Spenden.'],
    ['Mission', 'eine Aufgabe, die allen offensteht. Zwölf anerkannte Stunden geben eine Stimme, für ein Jahr.'],
    ['KI-Modell', 'das trainierte Programm, das versteht und schreibt.'], ['Offenes Modell', 'eines, das alle herunterladen und nutzen können.'],
    ['Deepfake', 'ein falsches Bild, eine falsche Stimme oder ein falsches Video, mit KI gemacht, das jemanden nachahmt.']
  ] },
  comunicado: { h: 'Pressemitteilung', copiar: 'Pressemitteilung kopieren', titulo: 'OpenPOL geht an die Öffentlichkeit und lädt die Welt ein, eine KI zu bauen, die allen gehört',
    sub: 'Das Projekt von fünf Menschen, die ihre Namen nicht nennen, beginnt mit dem Schutz von Menschen, die im Internet angegriffen werden. Der Abgang der fünf aus der Leitung steht schon als Regel fest.', dia: '26. Dezember 2026.',
    texto: [
      'OpenPOL ist jetzt öffentlich: ein Gemeinschaftsprojekt, um eine künstliche Intelligenz zu bauen, die keiner Firma gehört. Die erste Aufgabe dieser KI wird es sein, Menschen, kleinen Betrieben und Gruppen zu helfen, die im Internet angegriffen werden.',
      `Das Projekt ist im Aufbau und sagt das offen: Es nimmt noch keine Fälle an und hat noch keine eigene KI. Auf der Website, die es in ${IDIOMAS.length} Sprachen gibt, stehen offizielle Kontakte aus ${PAISES_NA_LISTA} Ländern. Dazu kommt eine Vorführung mit erfundenen Fällen, die zeigt, wie eine digitale Polizeiwache und ein System zum Melden von Straftaten funktionieren würden.`,
      'Als Erstes ist eine offene Liste mit Notrufnummern einsatzbereit. Beim Vergleich mit zwei öffentlichen Listen, die Programme und Handys nutzen, hat das Projekt festgestellt: In 13 Ländern steht mindestens eine offizielle Nummer nicht in libphonenumber; in 8 steht mindestens eine nicht in der öffentlichen Liste von Android. Verglichen wurden die Listen, keine Geräte. Dass ein Anruf scheitert, zeigt der Vergleich nicht.',
      'Die fünf Menschen im Gründungsteam kommen von drei Kontinenten und haben sich entschieden, nicht zu sagen, wer sie sind. Sobald 50 Mitwirkende aus 10 Ländern je 12 Stunden anerkannte Arbeit haben, bestimmt die Gemeinschaft einen Rat aus elf Personen. Dem Gründungsteam bleibt ein Sitz.',
      '„Wir bitten nicht um bedingungsloses Vertrauen. Wir wollen die Voraussetzungen dafür schaffen, dass Vertrauen entstehen kann“, sagt eine Person aus dem Team.',
      'Der Code ist offen. Das Projekt nimmt Bitcoin-Spenden in einer öffentlichen Wallet an und erklärt, dass es nie eine eigene Kryptowährung oder einen Token herausgeben wird.'
    ],
    sobre: ['Über OpenPOL', 'ein offenes, weltweites Projekt, um eine KI zu bauen, die allen gehört. Es beginnt mit dem Schutz von Menschen, die im Internet angegriffen werden. Es ist keine Behörde und ersetzt in keinem Land die Polizei.'],
    onde: { site: 'Website', codigo: 'Code', email: 'Presse' } },
  kit: { h: 'Pressemappe', p: 'Die Presse darf den Namen, das Symbol, das Gesicht von NeoCOP und die Bildschirmfotos verwenden, um über OpenPOL zu berichten, ob dafür oder dagegen, ohne zu fragen. Die Bildschirmfotos und Texte in der Mappe sind auf Englisch.', tudo: 'Alles in einer Datei herunterladen', videos: ['videos/', 'Die Videos'], permissao: 'Die Erlaubnis, schriftlich (auf Englisch)', trabalhar: ['casa/#imprensa', 'Ich will mit euch arbeiten'],
    imagens: { simbolo: 'Das Symbol, für hellen Hintergrund', 'simbolo-escuro': 'Das Symbol, für dunklen Hintergrund', neocop: 'NeoCOP', capa: 'Das Titelbild', 'tela-inicio': 'Die Startseite', 'tela-delegacia': 'Die Polizeiwache, mit erfundenem Fall', 'tela-denuncia': '„Straftat melden“, mit erfundenem Fall', 'tela-neocop': 'Das Gespräch mit NeoCOP', 'tela-contatos': 'Die offiziellen Kontakte', 'tela-plano': 'Der Plan' },
    textos: { comunicado: 'Die Pressemitteilung, als Text (auf Englisch)', entrevista: 'Das Interview, als Text (auf Englisch)' } }
};
