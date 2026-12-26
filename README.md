<a href="https://openpol-world.github.io/openpol/"><picture><source media="(prefers-reduced-motion: reduce)" srcset=".github/capa/parada.en.webp"><img src=".github/capa/movimento.en.webp" alt="OpenPOL. The world’s greatest AI should belong to everyone. We are billions. The Earth is dark, one light comes on, then thousands." width="100%"></picture></a>

# OpenPOL

OpenPOL is an open project to build an AI that belongs to everyone. Its first job will be to help people, businesses and groups attacked online. Today you can walk through the prototype and find the official contacts of 119 countries. The AI itself does not exist yet: that is what we came to build.

**[Enter the prototype](https://openpol-world.github.io/openpol/)**, one click and no sign-up · [Pick a mission](#three-missions-open-now) · [Under attack right now?](https://openpol-world.github.io/openpol/contatos/) · [Em português](README.pt.md)

## What is real, and what is not

- **Works:** the engine that runs a case, the sealed Log, the three keys and the jury draw. More than 1,200 tests check the project.
- **Useful today:** the [official contacts](https://openpol-world.github.io/openpol/contatos/) and the [first steps for a business under attack](https://openpol-world.github.io/openpol/ponte/). For programmers, the [phone numbers in JSON and CSV](emergency-numbers/README.md), each with its source and the day it was read. Also the [official numbers that are not in two public lists](emergency-numbers/phones.md) that phones and apps use.
- **Demonstration:** the rooms you can visit. The cases are made up, and nobody really reports anything in “Report a crime”.
- **Borrowed:** NeoCOP, who talks with you on the site when he is on duty, runs on a borrowed AI model, until ours is born. Which one, and what it receives: [Privacy](https://openpol-world.github.io/openpol/privacidade/). What you tell him leaves your device only when you write or speak to him.
- **Missing:** our own AI, trained people and ten of the eleven members of the Council. We do not take real cases yet.

If something sounds finished and is not, that is a bug. Please report it.

## Why

The world’s greatest AI should belong to everyone. We are billions. Today, a handful of companies decide what AI does, who it serves and what it costs.

We want one that every person owns, for whatever the community needs: coding, studying, drawing, translating, creating. We begin with protection because whoever is attacked is usually left alone. Across 42 countries and regions, 9 in every 100 adults lost money to scams in one year. ([Global Anti-Scam Alliance, 2026](https://gasa.org/knowledge-base/reports/global-state-of-scams-2026))

Countries have a pact: an attack on one is an attack on all. People never had one, so this is ours.

⭐ Here, a star is a signature on it. It says that if they attack one, you stand with that one.

Six rules can never change: attack no one; sell no one’s data; serve no party, government or company; the case belongs to whoever was attacked; no one commands alone; no coin or token of our own, ever.

Two good places to start: [the film](https://openpol-world.github.io/openpol/voz/abertura/), about three minutes, and [the plan](https://openpol-world.github.io/openpol/plano/), from an open model to our own.

## Three missions open now

- [Review five sentences for people who arrive afraid](TASKS.md#station). One hour, no code.
- [Write a test attack that gets past our filter](TASKS.md#counterintelligence). One hour.
- [Plug in an open model and publish its score on our exam](TASKS.md#forge). A week or more.

There are [more missions](TASKS.md), for people who design, translate, know the law, take care of others or have been through an attack. Twelve hours of accepted work give you one vote, for a year, and whoever starts building chooses who is in command. [How the vote works](GOVERNANCE.md).

## Run it

You need [Node](https://nodejs.org) 24. The project has zero dependencies.

```
git clone https://github.com/openpol-world/openpol
cd openpol
node servir.mjs
```

The site opens at `http://localhost:4180`. The first page takes about twenty seconds, because the program writes the whole site first. Leave it running and, in another terminal, in the same folder, run the tests:

```
node --test
```

All of them take a few minutes. [Your first change](CONTRIBUTING.md#your-first-change) shows how to run only the ones you need, and how to fix a sentence without installing anything. The code speaks Portuguese; there is a [glossary](CONTRIBUTING.md#glossary).

## How to verify

Nobody here shows their face. So check:

- **The tests.** Run them. Our first filter catches 16 of 118 hidden orders. If that number were wrong, they would fail.
- **The accounts.** Everything that enters and leaves the vault is in the [public accounts](https://openpol-world.github.io/openpol/doar/#caixa). It has three keys, and every expense takes two.
- **The official address.** [The official page](https://openpol-world.github.io/openpol/oficial/) lists what is ours and what we never do.
- **No coin, no token, ever.** OpenPOL has none and will never issue one. If someone offers you one in our name, it is a scam.

You can also [give money](https://openpol-world.github.io/openpol/doar/#dinheiro), in bitcoin. Use only the address on that page, and check it before you send: money sent by mistake does not come back. An address that reaches you by message, video or profile is a scam.

---

If you are under attack, please do not post your case here: everything on GitHub is public.

The code is open, under AGPL-3.0, with [four terms about credit and our name](LICENSES.md#four-terms-that-go-with-the-code).

[Contribute](CONTRIBUTING.md) · [Governance](GOVERNANCE.md) · [Conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Where to ask](SUPPORT.md) · [Using AI](AI_POLICY.md) · [Licenses](LICENSES.md)

<sub>We are the community’s digital police. We are not an authority and do not replace the police in your country. We have no connection to OpenPol.org. Our motto is the title of a song by Patti Smith and Fred “Sonic” Smith. Neither she nor those who hold its rights have any connection with OpenPOL, and they were not consulted.</sub>

**OpenPOL. People Have The Power.**
