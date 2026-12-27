# Translating OpenPOL

The house speaks fourteen languages. Every `alguma-coisa.pt.js` file has a twin with the language code: `chamado/textos.pt.js`, `chamado/textos.es.js`. Codes: `pt en es fr de ru zh ja hi bn ur ar id sw`.

**First, the call and the film.** With these six files the language shows up in the menu on its own:
`chamado/textos`, `chamado/publicos`, `chamado/frentes`, `forja/nascer`, `contrainteligencia/cerco`, `voz/abertura/textos`.

**Then, the rooms.** All the other `.pt.js` files of the house, and `idiomas/frases`, which holds the sentences that live in the code. A room only speaks the new language when all of its files exist. Until then it comes out in English.

`node idiomas/varrer.mjs es` shows what is still missing in a language, with the sentences from the code ready to copy. In them, `{}` marks a part that changes (`{1}` and `{2}`, if the order swaps). An example that is scam evidence, in `contrario.js` and `prova.js`, stays as it is. No translation carries a phone number: write "your local emergency number".

## What changes and what does not
- Change only the sentences. Keys, order, numbers, icons, addresses, codes and `${...}` stay the same.
- Do not translate: **OpenPOL**, **People Have The Power**, names of sources, agencies and products. Digits are always 0 to 9.
- Nothing may sound finished. OpenPOL is being born, and does not take cases yet: the text says so.
- Short sentences, the way you talk to a friend. No jargon, no drama and no em dashes.
- Whoever was attacked reads this while afraid. Say one thing at a time, without promising and without blaming.
- "Atacou um, atacou todos" (An attack on one is an attack on all) is the most important sentence. It needs to sound natural, like a proverb.
- Translate the meaning. If the literal sentence sounds strange in your language, write it the way someone from there would say it.

## Check
`node --test` tells you what is missing, what lost a number and what changed when it should not have. `node servir.mjs` shows it on screen.
Whoever checks what is said to whoever was attacked changes `conferida` in `lista.js`. That takes **two native speakers**. Until then, the screen warns that the AI did the translation.

<sub>Folder checked on 27 December 2026.</sub>
