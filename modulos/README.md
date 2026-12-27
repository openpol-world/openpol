# Modules

A module is a small file that teaches OpenPOL a new crime or a new country. The person who writes it does not need to know how to program: it is just filling in texts.

1. Copy `modelo/crime.js` or `modelo/pais.js`. Each line has an explanation.
2. Change the texts and add the file to `indice.js`.
3. Run `node --test`. The checker points out what is missing and where.

The crime module can also be built on screen, in `forja/`.

## Bring the contacts of your country
This is the one hour of work that helps the most. The list of what to look for is in `papeis.js`, and it is the same in every country: `policia`, `ambulancia`, `escuta` (someone in crisis), `mulher`, `crianca`, `golpe`, `boletim`, `dados`, `incidente` are the essential ones. The others are welcome.

- Fill in only what exists and what you **read on the official page**. For what is missing, the screen tells whoever opens it and shows what works in many countries, from `paises/mundo.js`.
- `fusos` are the time zones of the country, as the device clock calls them. They are how the screen gets the country right, without sending anything. A time zone that several countries share (`divididos.js`, from the official CLDR table) only counts together with the region of the browser language, such as it-IT. When in doubt, the screen asks. The tests check that none was left out.
- `en` is the English. It appears for people who do not read your language.
- If a number serves two subjects, repeat it in both. The screen joins them.
- `unico` is the number that answers for both police and ambulance. Use it only when the official source says so, and then you do not need `policia` or `ambulancia`. **Police does not count as ambulance:** without that number checked, the screen says we do not have it, and does not put another one in its place.
- `alcance` is where, or for whom, the number does not work: only from a mobile phone, only in one city, up to age 18. The screen shows this next to the number. Opening hours and price go in `prazo`.
- **A number the person may need to dial never stays only in the sentence.** If there is one for mobile phones and another for landlines, or one per operator or per city, each is a contact, with a new `id` and the subject in `papel`: `{ id: 'policia-celular', papel: 'policia', ... }`. The screen shows both buttons, one after the other. The one that serves more people comes first. The test `numeros.test.js` checks every country.
- The phone field takes digits, and also `*` and `#` when it is dialed that way.
- A contact that exists only in your country can have a new `id`. Say in `para` which crimes it serves, and in `quando` the subject.

## Bring a batch from the research
The countries in `paises/conferidos.js` come from the phone number research. Nobody changes that file by hand.

1. `node modulos/lotes/juntar.mjs <telefones-do-mundo.json>`
2. If there is a new sentence about reach or a new note, the program writes nothing and shows which ones they are. Read each one and put in `lotes/textos.mjs` what the screen should say, in Portuguese and in English.
3. A number read by hand goes in `A_MAO`, in the same file, with the official page and the day you opened it.
4. Run it again. Then run `node emergency-numbers/build.mjs`, which writes the package in English for programmers, and `node --test`. The number of countries changes by itself in the texts and documents.

Only numbers "checked by text" get in. What is "to be confirmed" stays out, and so does a country with no police number and no single number.

## How the screens use it
```js
import { crime, chegar, juntar, faltam } from '../modulos/indice.js';
import { onde, mudar, nomes } from '../modulos/onde.js';
import { situacao } from '../modulos/validar.js';

crime('conta-tomada').primeirosPassos       // [{ texto, porque }]
onde()                                      // 'br': the person's country, from the device or from their choice. When in doubt, 'mundo', and duvida() says we still need to ask
chegar('pt', 'ambulancia')                  // the country's contact. If missing, what works in many countries
juntar('pt', ['policia', 'ambulancia'])     // the cards, ready. 112 comes once, with both subjects
faltam('pt')                                // ['incidente']: what nobody has found in an official source yet
situacao(contato).texto                     // 'Conferido em 23/12/2026' or 'A conferir'
```
Always show `situacao(contato).texto` and the source next to the contact, and always a way to change country. No screen text carries a phone number: it comes from here.

## The source rule
- `conferido` is the day a person or an AI **read the source**. Without a reading, it is `null` and "A conferir" (to be checked) appears.
- Never from memory. A wrong number sends someone in danger to the wrong place.
- After six months, the checker asks for a new reading.
- Two reviewers who did not choose each other approve every module.

## What does not get in
Teaching attacks, finding or exposing a person, mass reporting, asking for a password, code or document.

<sub>Folder checked on 27 December 2026.</sub>
