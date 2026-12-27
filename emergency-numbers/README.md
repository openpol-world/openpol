# Official emergency numbers, each with its source

Police, ambulance, crisis lines, child protection and scam lines. Every number has the page where we read it, and the day we read it.

- [`numbers.json`](numbers.json), for programs
- [`numbers.csv`](numbers.csv), for spreadsheets

<!-- counts -->
**119 countries, 360 numbers**, read between 2026-12-23 and 2026-12-26.

| Who to call about | Countries with a number here | Still missing, of the 119 |
|---|---|---|
| The police, or one number for everything | 119 | 0 |
| An ambulance | 98 | 21 |
| Abuse of a child | 52 | 67 |
| Someone thinking about suicide | 52 | 67 |
| Money paid in a scam | 19 | 100 |
| Violence against women | 12 | 107 |

For 10 numbers, the page we read belongs to another government, in its advice for travellers. The `source_note` field says so.
<!-- /counts -->

## Use it

You need [Node](https://nodejs.org) 24. From the top folder of this project:

```js
import { readFile } from 'node:fs/promises';
const { numbers } = JSON.parse(await readFile('emergency-numbers/numbers.json', 'utf8'));
for (const n of numbers.filter(n => n.country === 'ZA' && n.type === 'police')) {
  console.log(n.number, n.source, n.read_on);
}
```

Save it as `try.mjs` and run `node try.mjs`. It prints the police number of South Africa, its source and the day.

The site also serves the file at `https://openpol-world.github.io/openpol/emergency-numbers/numbers.json`. Keep a copy inside your app, so it works with no connection.

| Field | What it says |
|---|---|
| `country`, `country_name` | Two letters (ISO 3166-1), and the name in English |
| `type` | The kind of help. The list is in `types`, at the top of the JSON file |
| `order` | 1 is the first to call. Some countries have a second number for the same help |
| `number` | As the page writes it. It may have spaces, `*` or `#` |
| `name` | Who answers, in English or by its own name |
| `hours` | When it answers, and if the call is free. Empty when we have nothing to say |
| `scope` | The limits: one city, mobile phones only, up to age 18, or who really answers |
| `note` | What to say, or what else to know |
| `source` | The page where we read it |
| `source_note` | What to know about that page: another government wrote it, or two pages disagree |
| `read_on` | The day we read it |

**Please show `scope` next to the number.** A number that does not work where the person is can cost minutes.

**Show `source` and `read_on` too.** Numbers change, and we can be wrong.

In a spreadsheet, import the `number` column as text. If not, `02` becomes `2`.

## Fix your country in two minutes

1. Open the government page that shows the number.
2. Open [Something is wrong](https://github.com/openpol-world/openpol/issues/new?template=2-algo-esta-errado.yml). You need a GitHub account.
3. Write the country, the number, and the link to that page.

We open the page, read it, and change the list. Please do not write about a real case there: everything on GitHub is public.

To change it yourself, edit the house list in [`modulos/paises`](../modulos/paises). Then run `node emergency-numbers/build.mjs`. Never edit the JSON or the CSV by hand: a test fails if they differ from the list.

## What is missing

- The rest of the world. If a country is not here, we have not checked it yet. It does not mean it has no number.
- Fire services, almost all of them. When one number answers for everything, `note` usually says so.
- Services that only have a website or a form. They are on the [contacts page](https://openpol-world.github.io/openpol/contatos/), not here.
- Eyes from each country. An AI read these pages, and we do not know which numbers a person who lives there has confirmed. If you live there, your two minutes are worth a lot.

Some of these numbers are not on Wikidata, where many programs look for them. [Here is the list](wikidata.md), and how to add yours.

Some are not in two public lists that phones and apps use. [Here is the comparison](phones.md), and what it does not prove.

## License

The data is under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), and the program that writes the files is under AGPL-3.0. The two samples in [`samples/`](samples/) are not ours: they belong to The Android Open Source Project and The Libphonenumber Authors, under the [Apache License 2.0](samples/LICENSE-APACHE-2.0.txt). The details are in [LICENSES.md](../LICENSES.md).

If you are in danger now, call the number of your country. Do not write here.

<sub>Folder checked on 27 December 2026.</sub>
