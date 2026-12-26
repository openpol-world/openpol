// Later pages and pieces, in German: anonymity, contacts, sharing and the ways to give.
const FRASE = 'Die größte KI der Welt wird gerade erst geboren, sie gehört dir, und das Sagen haben wir alle!';
import { PAISES_NA_LISTA } from '../modulos/quantos.js';
export default {
  lang: 'de',
  menu: [['perguntas/', 'Fragen']],
  rodape: [['anonimos/', 'Warum wir anonym sind'], ['perguntas/', 'Fragen'], ['oficial/', 'So erkennst du das echte OpenPOL']],
  golpeAberto: 'Spende nur über diese Website. Eine Adresse, die du per Nachricht, in einem Video oder über ein Profil bekommst, ist Betrug.',
  moeda: ['Eigene Kryptowährung, eigener Token: niemals.', 'OpenPOL hat nichts davon und wird so etwas nie herausgeben. Wer dir das in unserem Namen anbietet, will dich betrügen.'],
  correio: 'Unsere einzige E-Mail-Adresse ist {email}. Wir fragen in Nachrichten nie nach Geld, einem Passwort oder einem Code.',
  anonimos: {
    titulo: 'Warum wir anonym sind', descricao: 'Wir sind fünf Menschen und lassen unsere Namen bewusst weg. Der Code, die Mittel und die Entscheidungen sind offen.',
    h: 'Wer seid ihr?', p: 'Die Frage ist berechtigt.',
    abre: 'Wir sind fünf Menschen von drei Kontinenten, und wir kennen uns. Wir haben schon viel gebaut, zusammen und getrennt. Unsere Namen lassen wir bewusst weg.',
    porques: [
      ['Weil das hier niemandem gehören darf.', 'Hat ein Projekt ein Gesicht, hängt es irgendwann an diesem Gesicht. OpenPOL muss größer sein als wir und uns überleben.'],
      ['Weil zur Zielscheibe wird, wer sich gegen Verbrechen, Hass und Macht stellt.', 'Und die eigene Familie auch.'],
      ['Weil du uns nicht glauben musst.', 'Du kannst nachprüfen.']
    ],
    segue: ['Das Einzige, was wir nicht zeigen, sind unsere Namen. Der Code, die Mittel und die Entscheidungen sind offen, und wir haben das Sagen nur auf Zeit: Sobald der Rat gewählt ist, übergeben wir die Schlüssel.', 'Dass wir anonym sind, schützt uns nicht vor dem Gesetz. Und auch nicht davor, für unser Handeln geradezustehen.', 'Lauf nicht fünf Unbekannten hinterher. Prüf die Arbeit nach, und nimm dann unseren Platz ein.'],
    fecha: ['Wer hat OpenPOL gemacht?', 'Wenn es gelingt, wird die Antwort lauten: die ganze Welt.'],
    botoes: [['casa/', 'Die Arbeit nachprüfen', 'cheio'], ['plano/#4', 'Übergabe der Schlüssel ansehen']]
  },
  contatos: { titulo: 'Offizielle Kontakte', descricao: `Wen du anrufen und was du öffnen kannst, wenn dich jemand im Internet angreift. ${PAISES_NA_LISTA} Länder, mit Quelle und Datum zu jedem Kontakt.`, h: 'Speicher dir das, bevor du es brauchst', p: 'Diese Angebote gehören nicht zu OpenPOL, und es gibt sie schon. Jeden Kontakt haben wir auf der offiziellen Seite nachgelesen.', site: 'Die Webadresse von OpenPOL' },
  levar: {
    h: 'Schick das jemandem weiter', p: 'Eine Nachricht an die richtige Person ist mehr wert als ein Post.', campo: 'Deine Nachricht. Ändere sie, wie du magst.', mandar: 'An jemanden schicken', copiar: 'Kopieren', copiado: 'Kopiert. Füg es jetzt im Chat mit dieser Person ein.', mais: 'Mehr', semEndereco: 'Der Link zum Projekt kommt hierher, sobald es veröffentlicht ist.', nova: 'öffnet in einem neuen Tab',
    contatos: ['Speicher dir das, bevor du es brauchst', 'Schick jemandem die offiziellen Kontakte. Nur die: Was du in diesem Raum geschrieben hast, bleibt bei dir.'],
    mensagens: {
      inicio: FRASE, anonimos: FRASE, sala: FRASE,
      para: `${FRASE} Ich musste an dich denken: Da fehlt noch jemand, der kann, was du kannst.`,
      plano: FRASE,
      casa: `${FRASE} Ich hab da eine Mission gefunden, die total zu dir passt. Dauert nicht lange.`,
      doar: `${FRASE} Hier siehst du alles, was an Geld reinkommt und rausgeht.`,
      contatos: `Speicher dir das, bevor du es brauchst: die richtigen Kontakte, falls dich jemand im Internet angreift. ${FRASE}`,
      perguntas: `${FRASE} Hier stehen die Antworten auf die unbequemen Fragen.`,
      oficial: `${FRASE} Bevor du irgendeiner Seite mit dem Namen OpenPOL glaubst, prüf sie hier.`,
      filme: `${FRASE} Schau dir den Film bis zum Ende an. Sind nur ein paar Minuten, und der letzte Teil liegt bei dir.`
    }
  },
  doacao: {
    h: 'Such dir deinen Weg aus',
    bitcoin: ['Ich habe schon Bitcoin', 'Schick den Betrag an diese Adresse. Prüfe vorher den Anfang und das Ende der Adresse: Was falsch gesendet wird, kommt nicht zurück.'],
    cartao: ['Ich habe nur eine Bankkarte', ['Erstelle deine eigene Bitcoin-Wallet. Die geheimen Wörter, mit denen man sie öffnet, gehören nur dir. Zeig sie niemandem, auch uns nicht.', 'Kaufe mit der Karte Bitcoin. Gib dabei deine eigene Wallet als Ziel an. Die Firma, die dir Bitcoin verkauft, nimmt eine Gebühr und will vielleicht einen Ausweis sehen.', 'Schick den Betrag dann aus deiner Wallet an die Adresse hier unten. Prüfe den Anfang und das Ende der Adresse: Was falsch gesendet wird, kommt nicht zurück.'], 'Gib beim Kaufen nie unsere Adresse als Ziel an. Manche Firmen verbieten das: Die Wallet muss der Person gehören, die kauft.'],
    fontes: [['Regeln von Ramp', 'https://rampnetwork.com/terms-of-service'], ['Regeln von Transak', 'https://transak.com/terms-of-service']],
    outras: ['Ich habe digitale Dollar oder eine andere Kryptowährung', 'Nutze unsere Seite bei NOWPayments. In den USA, in der Europäischen Union, im Vereinigten Königreich, in den Vereinigten Arabischen Emiraten und in Russland geht das nicht.', 'Seite öffnen'],
    dolar: (valor, quando) => `Etwa ${valor} US-Dollar, nach dem Kurs vom ${quando}.`, esperando: v => `Wird noch bestätigt: ${v}. Das zählt erst danach zur Summe.`, decisao: 'Entscheidung ansehen', conta: 'Selbst nachrechnen'
  }
};
