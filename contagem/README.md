# The visit counter

It counts pages opened and buttons tapped, without knowing who the person is. The address is in `endereco.js`. Empty, it switches everything off: no page changes, and nothing leaves the device.

- `servidor.js`: the whole file that you paste into Cloudflare (free plan, D1 database). It creates its own table.
- `../chamado/contar.js`: the sending, only on the pages of the call and in the film.
- `juntar.mjs`: makes the paste file, with the phone panel inside.

## What is counted
The page, the language, the type of device, the site the person came from (a name from a list, never the address), the country and the button tapped. Each one in a separate sum: you cannot join the country and the page of the same visit. Per hour, only the total. The rest is per day.

## What is not counted
- Nothing in the Station, SOS, the child path, the conversation, contacts and rooms. Not even the tap that leads to SOS. There the browser is still forbidden to send.
- Internet address, browser name, identifier and text: the server does not even read them. Cloudflare sees the internet address to deliver the page, like every provider.
- Anyone who turns on *Do Not Track* or *Global Privacy Control*.
- Country and source site with fewer than 5 visits in the day appear as `outros`.

## `/numeros`
`GET /numeros`, with `Authorization: Bearer <senha>`. A password with an accent, a cedilla or an emoji goes as `Authorization: Senha <the phrase in UTF-8, in base64>`. Spaces at the ends do not count. The password never goes in the address. Everything in UTC.
```
{ versao: 1, lido, desde: "2026-12-24", horas: [["2026-12-25T17", 42]], dias: [["2026-12-25", 640]], hoje: PARTE, semana: PARTE }
PARTE = { paises: [["br", 120], ["outros", 7]], linguas, paginas, origens, aparelhos,
          caminho: { abriu, tarefa, contribuir, cofre, video }, gestos: [["estrela", 4]], gestosPorPagina: [["estrela", "inicio", 3]] }
```
`horas`: the last 48. `dias`: up to 90. `semana`: the last seven days. `contribuir` is the button for choosing the hours. Errors: 401 password, 503 database.

The password has 20 characters or more. That is why there is no limit on attempts: with one, a stranger getting it wrong on purpose would lock the owner out.

`GET /painel` delivers the phone panel, if it was put in the paste file.

`GET /estado` only says whether it is on: `{ "contando": true, "banco": true, "senha": true }`.

## Limits
- These are visits, not people. Someone who opens three pages counts three times.
- The number is a good idea, not a proof: someone can send fake visits, and people who block counters do not show up.
- Cloudflare's free plan accepts 100 thousand requests per day **for the whole account**, adding the conversation with the AI, if it is on the same account. Past that, the counter stops until midnight UTC, and the site does not notice.
- The sums wait up to 10 seconds before going to the database. If Cloudflare shuts the program down during that time, those few are lost.

<sub>Folder checked on 27 December 2026.</sub>
