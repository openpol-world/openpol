# Attendant

A conversation with a real AI, by voice or text, in the 14 languages of the house. It listens, understands what happened, says that the house is still being born and puts on screen the guidance and contacts that the project has already written and checked.

**It starts switched off.** Without an address in `endereco.js`, the page makes no request at all and the talk button does not appear. The site stays whole without it.

## How it protects people
- The AI does not write phone numbers, links, laws or deadlines. It picks from the list, the server checks, and the page shows the reviewed text. If a number or link slips into what it says, the sieve replaces it with an ellipsis.
- Danger comes before everything and always brings contacts, even if the AI forgets.
- Anyone under 18 gets no open conversation: they see the right contacts, and the conversation ends. The same goes for an adult asking for help for a child: they get one answer, the contacts and the steps, and the conversation ends. The image is never asked for, shown or described.
- If something fails, the page receives a code and shows its own safety screen. Never silence.
- Our server does not keep or log what is said, or IPs. The key never leaves it. With the daily cap on, it keeps only two sums for the whole house: the requests of the minute and the spending of the day.
- **The page has to say, before the first thing said:** that it is an AI, and that the text goes to Anthropic, which deletes it within 30 days. If Anthropic's safety system flags the conversation for breaking the usage rules, it keeps the conversation for up to 2 years, and the safety score, without the conversation, for up to 7. It may keep this longer if the law requires it or to fight misuse of the service.
- The voice stays on the device when the browser can do that. When it cannot, the sound may go to the browser's company, and only with the person's yes.

## Switching it off
In the Cloudflare dashboard, change `ABERTO` to anything that is not `sim`. To remove it for good, revoke the key in the Anthropic console.

## Putting it online, using only the web dashboards
1. **Anthropic:** create a key just for this and a **monthly spend limit**, with auto-reload turned off. Put the key in a workspace of its own, not the default one: there you can also limit requests per minute. These limits are the lock that counts: the counters below are approximate.
2. On the computer: `node atendente/juntar.mjs CAMINHO/worker.js`, with a path outside the project. Out comes the server in a single file.
3. **Cloudflare:** create a Worker, open the editor, delete whatever is there, paste the file and deploy.
4. In the Worker settings, under variables and secrets: `ANTHROPIC_API_KEY` as a **secret**, typed there and nowhere else, and `ABERTO` = `sim`.
5. In the Worker observability, **turn the logs off**. Cloudflare turns them on by itself.
6. Open `/estado` at the Worker address. It should answer `{"aberto":true}`.
7. Run the evaluation and read the answers. Only then put the address in `endereco.js`, allow the same address in the `connect-src` of the pages that talk, and publish the site.

Optional: `MODELO` = `claude-haiku-5-5` (the default is `claude-sonnet-5-6`), and `RESERVA` = `nao` to not pass to another model when the first one refuses.

`OUTRA_CASA`, also optional: a second address for the site, for when the first cannot take so many people. Write only the beginning, in https, with no slash at the end, no port and no asterisk, such as `https://reserva.exemplo.org`. Only that address, letter by letter, gets in together with the usual one. Without the variable, or with it badly written, nothing changes: the AI serves only the usual site. What both houses spend counts towards the same ceiling.

Whoever deploys with Wrangler, or by connecting the repository to Cloudflare, uses `wrangler.toml`: it already turns the logs off and adds two counters that apply to each Cloudflare location. When pasting in the dashboard, the counter applies per machine: 40 requests per minute per IP, because a school or a neighborhood may go out through the same one, and 120 in total. An abusive IP spends at most about US$ 11 per hour on each machine: that is why the dashboard limit comes first.

## The daily cap
The counter in memory applies to one Cloudflare machine, and anyone who copies the Worker address can send requests from outside the site. The `RITMO_PESSOA` and `RITMO_CASA` counters only come from `wrangler.toml`: the Cloudflare documentation, read on 2026-12-24, says that they do not appear in the dashboard, last only 10 or 60 seconds and count separately in each location. That is why the cap lives in a **D1** database, which the free plan includes and which is connected in the dashboard, like the one for the visit counter.

- **Switching it on:** create a D1 database and connect it to the Worker with the name `CONTA` (**Bindings**, **Add binding**, **D1 database**). The server creates the table by itself.
- **`TETO_DIA`**, in dollars, is optional. Without it, the cap is 5. The day turns at midnight UTC.
- **The cap is split into four parts of six hours**, by the UTC clock: from 0:00 to 6:00 a quarter applies, until 12:00 a half, until 18:00 three quarters, and then the whole cap. The spending of the day is a single sum. So what is left from one part passes to the next, and what one part overspent is taken from the next. This way the day does not run out in the first hour, and someone who spends it all on purpose closes one part, not the day. The same applies to `TETO_NEOCOP`. When a part is full, the room closes until the next part; when the day is full, until midnight UTC.
- Each answer sets aside 2 cents before calling the AI and, at the end, replaces them with what the API really counted. Once the cap is reached, no new answer starts: `/conversa` answers `fechada` and `/estado` says `{"aberto":false}`. The page shows what it shows when the AI is closed, with no error.
- In the same database, the pace of the whole house: 120 requests per minute, adding up all the machines.
- The database keeps only sums: `m` + the minute, with the requests, and `d` + the day, with the spending in millionths of a dollar. Nothing about anyone. The limit per person stays only in memory, so that no IP is kept, not even scrambled.
- If the database fails, the conversation closes. A screen without AI is better than spending without a cap.
- Spending can pass the cap by a few cents: the cap stops a new answer from starting, it does not cut the one already coming out. If the person closes the page midway, the 2 cents set aside stay counted.
- When the monthly Anthropic limit is reached, the API answers 400, and the page also shows the conversation as closed.
- To see today's spending: in the Cloudflare dashboard, in the database, table `conta`, row `d` + the date.

## What it costs
An estimate, with the prices of 2026-12-24 and about 5,500 tokens of instructions, 700 of conversation and 250 of answer. With the server from 2026-12-25 on, each answer brings the cost the API counted, and the evaluation by address shows the measured figure.

| Model | One answer | A conversation of 8 answers |
|---|---|---|
| Sonnet 5.6 | US$ 0.004 | US$ 0.05 |
| Haiku 5.5 | US$ 0.0003 | US$ 0.003 |

## NeoCOP
OpenPOL's digital alter ego: he talks about the house and guides the screen. He writes and, with the voice switched on in the dashboard, speaks. Listening to the person is still up to the page (the browser).
- **`neocop.js`**: the soul (it comes before everything, in his voice), the facts, the rules and the closed list of places he may open. There is no sample answer, on purpose: samples make a parrot.
- **On the server** he is another room of the same code: `POST /neocop { lingua, turnos }`, with the same events as the conversation. His screen is `{ lugar, vai, pagina }`, always taken from the list.
- **A cap of his own.** He only opens with the variable `TETO_NEOCOP` (in dollars per day) and the `CONTA` database. His sums live in other rows of the same table: `n` + the day, `k` + the minute. What he spends never comes out of the Station's cap, and the pace per minute is separate too. `GET /estado` answers `{ aberto, neocop }`.
- **His trade** is everything the site says in Portuguese, with each passage marked with the place it opens (`[abre: nome]`). Nobody writes it by hand: `node atendente/saber.mjs` takes it from the pages that `chamado/gerar.mjs` builds and from the text files, and writes `saber.js`. The test `saber.test.js` fails when the site changes and the trade was not rebuilt, and `juntar.mjs` rebuilds it before making the file to paste. It goes after the instructions, cached for one hour. Left out: the phone numbers (he never says one), the wallet address, the links and the list of videos. From the rooms comes what they write, with the warning that the cases are made up.
- **Numbers:** years and sums that the site writes on its reading pages pass the sieve (`NUMEROS`, in `saber.js`). Phone numbers of any country and numbers from the rooms are still cut.
- **What he knows is from the day it was pasted.** If a text on the site changes: run `juntar.mjs` and paste again.
- **Guiding step by step:** with `passos: true` in the request, he does not use the tool: after each sentence he writes the mark of the step, and the server replaces it with a `tela` event, in order, between the texts: `{ lugar, vai, pagina }`, `{ faz: 'expandir' | 'recolher' | 'fechar' | 'voltar' }` or `{ faz: 'aba', aba }`. The mark never reaches the person, and a step outside the list disappears. With `aqui: { onde, painel, aba, abas, selecionou }` the page tells where the person is. Without `passos`: one screen per answer, after he speaks.
- **In danger** he opens `sos`, which is `porta/#agora`: the only address of the Station that shows the phone numbers directly.
- **The voice** is from ElevenLabs and only comes on with the secret `ELEVENLABS_API_KEY` and the variable `VOZ_NEOCOP` (the voice code), both in the dashboard. The page asks with `voz: true`; each of his sentences, already filtered, comes back in `{ tipo: 'som', n, audio }` (mp3 in base64), in order. Only what he wrote goes to ElevenLabs, never what the person said. The cost of the voice counts in his cap. In danger (`sos`) the voice falls silent, and if the voice fails the text goes on whole. `GET /estado` answers `{ aberto, neocop, voz }`.
- **The voice model** is `eleven_v4_turbo`, which speaks the 14 languages. The documentation does not make clear at which address it answers, so the server tries in line: v4 Turbo through the common request, v4 Turbo through the dialogue one, v4, v3 and, last, the older fast one. The first that works stays in memory and the next sentences start with it. The `som` event says which one spoke, in `modelo`. The optional variable `VOZ_MODELO` chooses where to start.
- **The tone** is his: `[tom: doce]`, `[tom: seco]`, `[tom: firme]`, `[tom: aceso]`, `[tom: calmo]` or `[tom: pausa]`, before the sentence. The server takes the mark out of the text and sends the voice only the English mark from our list (`TONS`, in `atender.js`). With voice, each `texto` event brings `tom` and `som`: the number of the `som` that says that sentence. A bracket that is not ours, from the person or from the AI, never reaches the voice; the older model, which would read the mark aloud, does not receive it.
- **At the Station** the voice is the same: `POST /conversa` with `voz: true`. The tone is always gentle, the spending comes out of the Station's cap, and if the conversation shows danger the voice falls silent and stays silent. If it fails, one `som` with `falhou: true` comes, once, and the page moves to the browser's voice. The same notice comes at the start if the page asked for voice and there is none. At the Station the voice stops before the text: once two thirds of the daily cap are spent (`vozAte`, in `atender.js`), the rest is for written answers. Where the language requires it, both AIs speak of themselves in the masculine, to match the voice.
- **Scenes of light:** already on the server, waiting for the page. With `cenas: true` in the request, he may write `[cena: nome]` before a sentence; the `texto` of that sentence arrives with `cena`. The list is closed (`CENAS`, in `neocop.js`), one per answer, and none with the phone numbers on screen. Without `cenas: true`, he does not even know he can.
- **The selected passage** (`aqui.selecionou`) only passes when `onde` is a reading page. At the Station, in the Crisis Room, on the phone numbers or without a place, the server ignores it.
- **Going from one page to another:** `criarConversa({ turnos })` starts from the messages the page kept.
- **What a page that shows him must do** (done in `chamado/neocop.js`):
  1. read danger on the device before the words leave (`riscosDe`, from `conversar/regras.js`) and open `sos` at once, without waiting for the AI;
  2. of what the server sends, use only the name of the place and look the address up in `lugarCerto` (`neocop.js`). An address that arrives over the network is never opened;
  3. `criarConversa({ caminho: '/neocop', querVoz, aoSom })` and `estaAberta({ sala: 'neocop' })` or `{ sala: 'voz' }`, from `conversa.js`;
  4. with danger read on the device, ask for the answer without voice; and silence the sound when the screen is `sos`, when the person says stop and when the person speaks again.

## Testing it
- `node --test atendente/*.test.js`: everything is fake, nothing is spent. It includes `ensaio.mjs`, a **paper rehearsal**: hand-written answers, which do not prove how the AI answers.
- `node atendente/avaliar.mjs --gastar`: almost ninety scenes with the real AI. It reads the key only from the `ANTHROPIC_API_KEY` variable of the terminal. Run it on every change to `instrucoes.js` and ask people who speak each language to read the answers.
- `node atendente/avaliar.mjs --gastar --pelo-endereco https://NOME.workers.dev --transcricao CAMINHO`: the same scenes and the same judge, **without a key**, against the deployed and open Worker. It goes at one scene every 2 seconds and keeps the conversations outside the project. It spends the Worker's credit. The cost shown is the measured one when the Worker already counts it; with an older Worker, it is estimated.

## What the page needs to do
- In voice, read the **reviewed** contact aloud when the screen changes. The AI does not say numbers, and someone who cannot see would be left without them.
- In `violencia` and `abuso`, turn the voice off and leave a quick exit button in sight: the aggressor may be in the same room.
- Always show the country choice. In `mundo`, say that we do not have the numbers for there yet.
- On `fim` with the reason `crianca`, close the text field and leave the contacts on screen.

## Using it on the page
```js
import { estaAberta, criarConversa } from '../atendente/conversa.js';
import { criarVoz } from '../atendente/voz.js';
if (await estaAberta()) { /* show the button */ }
```
`criarConversa` and `criarVoz` explain each notification in their own file. The screen gets the texts with `situacao(id).primeirosPassos[passo]` and `contatos(ids)`, from the Door. Also run `riscosEm(texto)` before sending: if it finds danger, show the contacts right away, without waiting for the AI.

<sub>Folder checked on 27 December 2026.</sub>
