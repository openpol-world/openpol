// AI conversation sentences, in German. What is said leaves the device: never write "stays only on this device" in this file.
export default {
  convite: { botao: 'Jetzt reden', frase: 'Eine KI hört dir zu und zeigt dir, wer helfen kann. Sie ist kein Mensch, und das Gespräch verlässt dieses Gerät.' },
  faixa: 'Du sprichst mit einer KI. OpenPOL nimmt noch keine Fälle an.',
  falar: 'Sprechen', escrever: 'Schreiben', perigo: 'Ich bin jetzt in Gefahr', voltar: 'Zurück', delegacia: 'Zur Polizeiwache von OpenPOL',
  abrindo: 'Wir sehen nach, ob das Gespräch offen ist. Bei Gefahr ruf sofort an.',
  aceite: {
    titulo: 'Du sprichst gleich mit einer KI, nicht mit einem Menschen.',
    itens: [
      'OpenPOL entsteht gerade erst und nimmt noch keine Fälle an.',
      {
        frase: 'Was du sagst, geht an Anthropic. Diese Firma macht die KI Claude. Anthropic speichert es bis zu 30 Tage, in manchen Fällen jahrelang, und nutzt es nicht, um KI zu trainieren.',
        ver: 'Fristen ansehen',
        prazos: ['Wenn das Sicherheitssystem von Anthropic das Gespräch markiert, speichert die Firma das Gespräch bis zu 2 Jahre, und die Sicherheitsbewertung, ohne das Gespräch, bis zu 7.', 'Die Firma kann diese Daten länger speichern, wenn das Gesetz es verlangt oder um gegen eine missbräuchliche Nutzung des Dienstes vorzugehen.'],
        pagina: 'Auf der Seite von Anthropic lesen, auf Englisch'
      },
      'Wenn du die Stimme nutzt, kann sie über die Firma deines Browsers laufen.',
      'Nenne keine Namen, keine Ausweisnummern und keine Passwörter.'
    ],
    idade: 'Das hier ist ab 18 Jahren.', menor: 'Wenn du jünger bist, tippe hier',
    aceita: 'Wenn du auf Sprechen oder Schreiben tippst, stimmst du dem zu.', semVoz: 'Dieser Browser kann nicht zuhören. Du kannst schreiben.'
  },
  oi: 'Hallo. Ich bin eine KI. Erzähl, was passiert ist, so wie du magst.',
  estados: { ouvindo: 'Ich höre dir zu', pensando: 'Ich denke nach', falando: 'Ich spreche', respondendo: 'Ich antworte', escrita: 'Du kannst schreiben', mudo: 'Stumm. Ich höre dich nicht.', fim: 'Das Gespräch ist zu Ende' },
  voce: 'Du', ia: 'KI', antes: 'Was schon gesagt wurde',
  demora: 'Es dauert gerade. Bei Gefahr warte nicht auf mich.',
  controles: 'Steuerung des Gesprächs', calar: 'Sprechen beenden', parar: 'Antwort stoppen', mudo: 'Stumm', ouvir: 'Wieder zuhören', apagar: 'Verlassen und löschen',
  caixa: 'Erzähl, was passiert ist', enviar: 'Senden', vazio: 'Schreib zuerst einen Satz.',
  cartao: { passo: 'Mach das jetzt', passos: 'Was zu tun ist, in dieser Reihenfolge', contatos: 'Wer helfen kann', leia: 'Es steht auf deinem Bildschirm:', site: 'öffne die Seite über den Knopf' },
  urgente: 'Wenn du jetzt in Gefahr bist, ruf an',
  vozDesligada: 'Ich habe die Stimme ausgeschaltet, damit es nicht auffällt.', discreta: 'Wenn jemand kommt, tippe auf Schnell verlassen.',
  semFala: 'Dieses Gerät hat keine Stimme für deine Sprache. Die Antwort steht hier geschrieben.',
  voz: { 'sem-ouvido': 'Dieser Browser kann nicht zuhören. Du kannst schreiben.', 'sem-licenca': 'Die Stimme wurde nicht eingeschaltet. Du kannst schreiben.', microfone: 'Das Mikrofon ist für diese Seite gesperrt. Du kannst schreiben.', lingua: 'Dieses Gerät versteht deine Sprache nicht, wenn du sprichst. Du kannst schreiben.', rede: 'Ich konnte dich nicht hören, die Verbindung ist gescheitert. Du kannst schreiben.', silencio: 'Ich habe eine Weile nichts gehört. Tippe auf Wieder zuhören, oder schreib.' },
  falhas: { fechada: 'Das Gespräch mit der KI ist gerade geschlossen. Später geht es weiter.', demora: 'Die Antwort hat zu lange gedauert.', rede: 'Die Verbindung ist gescheitert.', cortada: 'Die Antwort ist mittendrin abgebrochen.', recusa: 'Die KI konnte darauf nicht antworten.', longa: 'Das war zu lang. Erzähl es mit weniger Worten.', ritmo: 'Gerade sprechen sehr viele. Warte eine Minute.', cheia: 'Gerade sprechen sehr viele. Warte eine Minute.', limite: 'Das Gespräch hat die größte mögliche Länge erreicht.', encerrada: 'Dieses Gespräch ist schon zu Ende.', outra: 'Die KI hat nicht geantwortet.' },
  rede: 'Diese Kontakte gelten weiterhin:', tentar: 'Noch einmal versuchen', recomecar: 'Neues Gespräch beginnen',
  crianca: 'Das Gespräch mit der KI endet hier. Alles Gute für dich. Ab jetzt helfen echte Menschen:',
  menor: 'Gut, dass du da bist', menorFrase: 'Die KI ist nur für Erwachsene, aber es gibt echte Menschen, die dir zuhören können. Du hast nichts falsch gemacht.',
  ligue: 'Ruf jetzt an', ligueFrase: 'Dort antworten Menschen, die nicht zu OpenPOL gehören.',
  saiu: { titulo: 'Von diesem Bildschirm gelöscht', frase: 'Das Gespräch ist nicht mehr auf diesem Bildschirm, und OpenPOL hat nichts gespeichert. Was schon gesendet wurde, kann bis zu 30 Tage bei Anthropic bleiben, in manchen Fällen jahrelang. Der Browser weiß noch, dass du diese Seite geöffnet hast.' }
};
