<a href="https://openpol-world.github.io/openpol/"><picture><source media="(prefers-reduced-motion: reduce)" srcset=".github/capa/parada.en.webp"><img src=".github/capa/movimento.en.webp" alt="OpenPOL. The world’s greatest AI should belong to everyone. We are billions. The Earth is dark, one light comes on, then thousands." width="100%"></picture></a>

# OpenPOL

**The digital police that belongs to everyone.**

We are building the world’s greatest AI to fight crime and protect people, in the real world and online.

<a href="https://openpol-world.github.io/openpol/"><img src=".github/capa/entrar.en.svg" alt="Enter the site" height="56"></a>

[![Tests](https://github.com/openpol-world/openpol/actions/workflows/testes.yml/badge.svg)](https://github.com/openpol-world/openpol/actions/workflows/testes.yml) · Zero dependencies · AGPL-3.0

[English](https://openpol-world.github.io/openpol/) · [Português](https://openpol-world.github.io/openpol/pt/) · [Español](https://openpol-world.github.io/openpol/es/) · [Français](https://openpol-world.github.io/openpol/fr/) · [Deutsch](https://openpol-world.github.io/openpol/de/) · [Русский](https://openpol-world.github.io/openpol/ru/) · [中文](https://openpol-world.github.io/openpol/zh/) · [日本語](https://openpol-world.github.io/openpol/ja/) · [हिन्दी](https://openpol-world.github.io/openpol/hi/) · [বাংলা](https://openpol-world.github.io/openpol/bn/) · [اردو](https://openpol-world.github.io/openpol/ur/) · [العربية](https://openpol-world.github.io/openpol/ar/) · [Bahasa Indonesia](https://openpol-world.github.io/openpol/id/) · [Kiswahili](https://openpol-world.github.io/openpol/sw/)

---

A grandmother spent [more than five months in jail](https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/) because a program thought her face looked like someone else’s.

In July, hundreds of AIs worked it out among themselves and [broke into a company](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/). Nobody told them to. Their maker took more than a week to understand.

**Who goes after them?** Almost always, the company itself. No police force was made for this.

**We were.**

## Join the police

- **Investigate.** 13 real cases of AIs that got away are waiting for someone. Take one and help close it. [Open the cases](casos/README.md)
- **Teach.** You know something about fear, scams or crime that no machine does. Two boxes, no code, any language. [Teach our AI](https://github.com/openpol-world/openpol/issues/new?template=0-ensine-nossa-ia.yml)
- **Build.** Code, design, law, languages, care for people: there is work for each of them. [Take a mission](TASKS.md)

## Who we are calling

- **50 people, from 10 countries.** On that day, those who built it elect who is in command, and the five of us hand over the keys.
- **10 people for the Council.** It has eleven seats, and one is taken. [How they are filled](GOVERNANCE.md)
- **13 investigators.** One for each open case.

Twelve hours of accepted work give you one vote, for a year.

## How a case moves

```mermaid
flowchart LR
  P(["Someone was attacked,<br>or saw an AI escape"]) --> N["<b>NeoCOP</b><br>listens"] --> W["<b>The Web</b><br>joins the cases"] --> G["<b>The Gatekeeper</b><br>checks and signs<br>the evidence"] --> A["<b>Whoever can act</b><br>receives it"] --> F(["<b>The three locks</b><br>close"])
  classDef casa fill:#1d3a7a,stroke:#7fa4ff,color:#ffffff
  classDef ponta fill:#d4b35a,stroke:#8a6d1f,color:#0a1020
  class N,W,G,A casa
  class P,F ponta
```

1. **The victim is safe.**
2. **Whoever did it has answered for it.**
3. **It will not happen again.**

While one of these three locks is open, so is the case.

## How we will build the world’s greatest AI

1. **Measure.** Put open models through the exam, in public.
2. **Choose.** Whoever is here decides which one becomes ours.
3. **Teach.** Thousands of lessons, written by people everywhere, until it beats the original on the exam.
4. **Put it on duty.** It takes over the conversations and the cases.
5. **Hand over.** The people who built it are in command. [The whole plan](https://openpol-world.github.io/openpol/plano/) · [How the vote works](GOVERNANCE.md)

## Where we are today

- **Working:** the engine that runs a case, the sealed Log, the three keys, the jury draw and NeoCOP, who talks with you on the site, for now on [a borrowed model](https://openpol-world.github.io/openpol/privacidade/). More than 1,200 tests check the project.
- **In rehearsal:** the rooms you can visit, such as [Detainee 001](https://openpol-world.github.io/openpol/carceragem/), and the cases in the Station, which are made up. Nothing you write in “Report a crime” reaches anyone yet.
- **Being born:** our own AI.

**In danger right now?** [Call those who already answer in your country](https://openpol-world.github.io/openpol/contatos/).

## Why

The world’s greatest AI should belong to everyone. We are billions. Today, a handful of companies decide what AI does, who it serves and what it costs. Nobody elected them.

We want one that every person owns, for whatever the community needs: coding, studying, drawing, translating, creating. And it begins by facing crime, because whoever is attacked is usually left alone.

Countries have a pact: an attack on one is an attack on all. People never had one, so this is ours.

⭐ Here, a star is a signature on it. It says that if they attack one, you stand with that one.

Six rules can never change: attack no one; sell no one’s data; serve no party, government or company; the case belongs to whoever was attacked; no one commands alone; no coin or token of our own, ever.

Two good places to start: [the film](https://openpol-world.github.io/openpol/voz/abertura/), about three minutes, and [the plan](https://openpol-world.github.io/openpol/plano/), from an open model to our own.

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
