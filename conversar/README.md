# Talk

The screen of the conversation with the AI, by voice and text. The server and the voice live in `atendente/`; here is only what the person sees.

**It starts closed.** With `ENDERECO` empty in `atendente/endereco.js`, this page does not exist on the site, the invitation does not appear in the Station or in SOS, and no other page changes.

## How it looks when it opens
- `chamado/gerar.mjs` reads the address, creates the page, allows `connect-src` **only on it and only for that address**, and writes the invitation into the `<html>` of the Station. The Station and SOS stay with `connect-src 'none'`: they ask nothing of anyone.
- So the invitation appears when there is an address, and the one that asks whether the conversation is open is this page. If it is closed at that moment, the person sees the sentence and the contacts.

**At the Station** (`porta/ia.js`): whoever writes or speaks in the window talks to the same AI, right there. The consent appears before the first message, and nothing leaves the device before the yes. Danger is read on the device before the words leave. Closed, full or at the limit, the screen says so and offers the simulation and the phone numbers. Files and recorded audio do not go to the AI. A language that does not have the `viva` block in `porta/simulacao.<language>.js` yet keeps only the simulation. To open it, the page `porta/` also needs `connect-src` with the address of the conversation, in `chamado/gerar.mjs`.

## How it protects
- Before the first thing said, the consent: it is an AI, where what you say goes and for how long, the voice, the age.
- Everything said goes through the Station's list of signs, here on the device, before leaving. Danger puts the contacts at the top right away, and they do not disappear again.
- The numbers and steps come from the checked list. In voice, the page reads the contact, digit by digit.
- A sentence with two meanings ("hoje eu vou morrer"): the screen asks with two buttons (`porta/duplo.js`), and the voice asks the same question. While the person does not answer, the AI does not choose for them. Violence, abuse and child come first.
- In violence and abuse, the voice goes silent and the screen becomes discreet: no light, no photo, smaller letters. A written line, without sound, is a reminder of Leave quickly. When the sentence speaks of danger, the voice waits for the AI to say whether it is violence at home.
- Failure, a delay of 8 seconds, a limit or a closed conversation: one sentence and the phone numbers.
- **A child's case never goes to the AI.** A sentence the page marks does not leave the device, whether it comes from the child or from an adult asking for help for them. The conversation ends there, with the contacts and the path of fixed sentences. If only the AI notices, the conversation also ends, and the screen does not offer another. Proof: `crianca.test.js`.
- Nothing is kept. Leaving, going back or closing erases it from here. What was already sent follows Anthropic's retention period, and the screen says so.

Retention periods read on 2026-12-24, on Anthropic's pages: [30 days; if the safety system flags it, 2 years for the conversation and 7 for the safety score](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data); [no training by default](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training). The first one also warns that it may keep data longer if the law requires it or to fight misuse of the service. In the consent, the short sentence already says "for years in some cases"; "See how long" opens the rest. Read both again on the day of opening.

## Testing without a key
- `node --test conversar/*.test.js`
- `node conversar/ensaio.mjs` and open `http://localhost:4182/pt/conversar/`. A fake server answers according to the sentence: "paguei um pix", "tomaram a minha conta", "ele está com uma faca", "cai toda hora" (fails midway), "demora", "recusa", "meu marido", "tenho 14 anos", "ameaçam meu filho". `http://127.0.0.1:4182/mentira/fechar` closes the conversation, and `/mentira/abrir` opens it.

## Before opening for real
- Test with real voice and microphone, on an Android phone and an iPhone. So far the voice has been simulated.
- In `porta/perguntas`, replace the answer that says what leaves the device: the conversation goes on the list.
- A crisis professional should read the sentences in this folder.
- The other twelve languages: while `textos.<language>.js` is missing, this page shows in English.

<sub>Folder checked on 27 December 2026.</sub>
