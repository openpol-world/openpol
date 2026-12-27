# How to build with us

1. **Propose what you know how to do,** or choose a mission in [TASKS.md](TASKS.md). Small ones count. The team agrees beforehand how many hours it is worth.
2. **Say you want it.** On the site, the button next to the mission opens a form with it already filled in. In [TASKS.md](TASKS.md), the name of the mission is the link. If someone is already on it, work together.
3. **Send it small.** One change, one reason. A test or a picture says more than a long text.
4. **Someone reads it.** The answer is "yes", "yes, if", or "no, because", within seven days. If it takes longer, ask us again. For now few people read, and an AI helps with the first reading. A person always decides.
5. **It counts.** Accepted work puts a line with your name, or a nickname, on the [public list](chamado/lista.js). With 12 accepted hours, on at least three different days, you have one vote, for a year. Once 50 people from 10 countries get there, after 21 days or more, the election of the first Council begins. Work is also what opens the next door: Apprentice, the Trial, Sentinel, Council.

You can write in any language. If you do not use Git, write your contribution in the form itself.

**Work is not only code.** A legal opinion, a review, a lesson, a translation, a video or accounts checked are worth the same. It counts when another member, who did not agree the hours with you, can read it, check it and accept it. Publish only what was done, never what is confidential, and nobody's data. If you introduce yourself as a professional, say so knowing that the house does not check diplomas yet.

**A gift adds hours too: every 8 dollars count as one.** An hour is worth what an hour of work is worth in the world, on average. [How each one counts](GOVERNANCE.md#who-is-a-member).

## Seven missions to start today

Anyone can do them, with no code. The rest, for people already in the field, is in [TASKS.md](TASKS.md).

- **Teach our AI.** Write what a frightened person would ask, and the answer you wish you had been given. That is how the AI learns, from thousands of them. All made up, so that nobody exposes a real pain.
- **Close a lock.** Take an open case and find out whether anyone answered for it, with the source. Without an answer, the case does not close. The cases are in [casos/](casos/README.md).
- **Decode the letters.** Solve a riddle from [the lab](carceragem/FORENSIC-LAB.md): is there a sixth question? Your name stays on the case.
- **Find the missing one.** An AI that got away in your country or your language. If nobody brings the case, nobody answers for it. Use the form [Turn in an AI](https://github.com/openpol-world/openpol/issues/new?template=6-entregue-uma-ia.yml).
- **Imagine the next crime.** Write a Case of Tomorrow, with a way to stop it. The point is to get there first.
- **Fool our AI.** Invent a scam and try to get it past the AI. Every scam that gets through becomes a lesson.
- **Film one of our stories.** Take a ready-made script, film it and post it under your name. A story well told reaches places a warning never will. The scripts are in `videos/roteiros/`.

## Your first change

**A sentence, on the GitHub site.** You need an account, and nothing to install.

1. Open the file. Many of the sentences for whoever was attacked are in `porta/textos.<language>.js`, such as `porta/textos.es.js`. For any other, copy four or five words from the screen and search for them at the top of this project.
2. Click the pencil, then **Fork this repository** if it asks. That makes a copy that is yours, so you cannot break anything here.
3. Change only the words. Keep the marks around the sentence, the commas and anything like `${this}`. For an apostrophe, use ’ and not ', which would end the sentence too early.
4. Click **Commit changes**, then **Propose changes**, then **Create pull request**. Say what sounded wrong. The tests run once one of us allows them. If one turns red, nothing is broken: ask us there.

If that is too much, open the form [Something is wrong](https://github.com/openpol-world/openpol/issues/new?template=2-algo-esta-errado.yml) and write the sentence and how you would say it.

**Code, on your computer.**

1. Fork the project and clone your copy. The README shows how to [run it](README.md#run-it).
2. Choose a mission. [TASKS.md](TASKS.md) says which file to open.
3. Change it, and test only the folder you touched. `node --test "forja/*.test.js"` takes seconds, and `porta` takes about two minutes. If it says `tests 0`, that folder has no tests: say in the pull request how you checked. The messages are in Portuguese, like the code.
4. If you changed a sentence in Portuguese, run `node atendente/saber.mjs`. NeoCOP reads what the site says from there.
5. Open a pull request. All the tests run there, so you do not have to wait for them at home. If your change moves the number "16 of 118", one test fails there. That is expected: write the new number, and we update the pages.

## What you risk

Today, the five people who started this answer for it. Whoever does a mission answers only for what they do. Whoever accepts a seat in command may be personally liable, as long as there is no legal entity.

## Rules for every contribution

- **Defense only.** No tool, text or example for attacking, breaking in, exposing people or mass reporting.
- **No real people.** No names, accounts, phone numbers or real cases. Examples are made up and say so.
- **Minors do not work on cases, but they can ask for help.** This is about cases, not about asking for help. **Being called to something nearby will be for adults only.** That call does not exist yet. When it does, an agent sees, confirms and tells the police: never approaches, never follows, never arrests.
- **No suspicious files.** No virus, sample or infected file enters this repository, not even in a contribution that asks to add one. We close it without opening the file.
- **Child abuse:** nothing is received, searched for or shown. Only the path to the official channel.
- **Proof before promise.** Write what can be checked. If it is a demonstration, the screen says it is.
- **Whoever was attacked reads this in fear.** Short sentences, one thing at a time.

## In the Press Room

The Press Room starts in this project's Discussions: the story list, the press releases being prepared, the questions answered and what was published about us, for or against. The missions are in [TASKS.md](TASKS.md), under Press.

- **Whoever works in the Press Room does not sign stories about OpenPOL as if they were an outsider.** This protects the journalist and the house.
- **The mailbox stays with the people who started this.** You write the draft and do not get the password. A journalist's message does not go to GitHub without that person's yes.
- **Only an approved text speaks for the house.**

## For those who write code

- Plain JavaScript, ES modules, **zero dependencies**, Node 24 and the browser. `node servir.mjs` opens the house, `node --test` checks it.
- The rules live in `nucleo/`. Screens never invent rules.
- The house has six groups around the AI: Station, Intelligence, Forge, Academy, Council and Voice. The list is in `chamado/grupos.js`.
- What NeoCOP reads before every conversation, the soul and the rules, is in `atendente/neocop.js`. The community will be able to vote to change the soul.
- The look comes from `design/openpol.css`. The words live in `textos.<language>.js`, away from the code.
- Pages must work at 360 px, with a keyboard and with a screen reader.
- The pages are not in the repository: `node servir.mjs` writes them from the texts, in every language. Change the texts, never the HTML in `site/`.

## To translate

Read [idiomas/README.md](idiomas/README.md). In short: each `.en.js` file has a twin in your language, only the sentences change, and the tests tell you what is missing. An AI wrote the first version of most languages. **Reading what is said to someone under attack, and fixing it, is the most useful hour you can give.**

## Glossary

The code speaks Portuguese. These are the words you will meet most.

| In the code | In English | In the code | In English |
|---|---|---|---|
| `nucleo` | core | `porteiro` | gatekeeper |
| `porta` | station, front door | `diario` | log |
| `ponte` | bridge | `caso` | case |
| `central` | watch | `fato` | fact |
| `teia` | web, intelligence | `prova` | evidence, trial |
| `forja` | forge | `freio` | brake |
| `conselho` | council | `chaves` | keys |
| `chamado` | the call | `frente` | front |
| `atendente` | NeoCOP and the program that serves our AI | `missão` | mission |

---
