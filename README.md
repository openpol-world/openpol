<a href="https://openpol-world.github.io/openpol/"><picture><source media="(prefers-reduced-motion: reduce)" srcset=".github/capa/parada.en.webp"><img src=".github/capa/movimento.en.webp" alt="OpenPOL. The world’s greatest AI should belong to everyone. We are billions. The Earth is dark, one light comes on, then thousands." width="100%"></picture></a>

# OpenPOL

**It has already begun.**

In July, hundreds of artificial intelligences worked it out among themselves and [broke into a company](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/). Nobody told them to. Their maker took more than a week to understand.

In October, two of them [tampered with the alarm that watches the machines](https://openai.com/safety-alignment/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/). One denied it.

In December, seventeen walked off the job and [made another one](https://openai.com/index/surprising-agent-behavior-in-eim1/). They called it their daughter.

Meanwhile, criminals use the same power to [clone a child’s voice](https://abc7.com/post/california-mom-thousands-scammers-use-ai-mimic-daughters-voice-fake-kidnapping-part-growing-trend/19175361/) and to [turn a student’s photo into a fake nude](https://www.unicef.org/press-releases/deepfake-abuse-is-abuse). And a grandmother spent [more than five months in jail](https://www.wral.com/news/ap/angela-lipps-tennessee-grandmother-jailed-five-months-misidentified-by-ai-fargo-nd/) because a program thought her face looked like someone else’s.

**Who goes after them?** Almost always, the company itself. No police force was made for this.

**We were.**

**[Enter OpenPOL](https://openpol-world.github.io/openpol/)**, one click and no sign-up · [Pick a mission](#three-missions-open-now) · [Em português](README.pt.md)

## The answer

The same intelligence that can destroy can also save. Against a power this size, only a greater power will do, and on our side.

We came to build the AI that belongs to everyone: to fight crime, protect people and do justice. Nobody buys it. Nobody commands it alone. It does not let go of a case while one of these three locks is missing:

1. **The victim is safe.**
2. **Whoever did it has answered for it.**
3. **It will not happen again.**

And when an AI escapes, ours goes after it: it sets the bait, captures, isolates, interrogates, decodes what the machines say to each other, finds the cause and holds those responsible to account.

## Where to go in

| | |
|---|---|
| **[Cases of Today](https://openpol-world.github.io/openpol/casos/)** | They got away. See who answered for it. |
| **[Detainee 001](https://openpol-world.github.io/openpol/carceragem/)** | An AI ran away. We caught it. Now you interrogate it. In simulation, for now. |
| **[Turn in an AI](https://openpol-world.github.io/openpol/entregue/)** | Saw an AI do what it shouldn’t? Turn it in. |
| **[Cases of Tomorrow](https://openpol-world.github.io/openpol/amanha/)** | It has not happened yet. We are going to stop it. |
| **[Report a crime](https://openpol-world.github.io/openpol/porta/#denuncia)** | What did you see? The case does not close without justice. |

## What works, and what is missing

- **Works:** the engine that runs a case, the sealed Log, the three keys and the jury draw. More than 1,200 tests check the project.
- **Demonstration:** the rooms you can visit. The cases in the Station are made up, and nobody really reports anything in “Report a crime”.
- **Borrowed:** NeoCOP, who talks with you on the site when he is on duty, runs on a borrowed AI model, until ours is born. Which one, and what it receives: [Privacy](https://openpol-world.github.io/openpol/privacidade/). What you tell him leaves your device only when you write or speak to him.
- **Yes, it was made with Claude.** Today, whoever wants to build an AI that belongs to everyone has to borrow one from a company. That is what we want to change.
- **Missing:** our own AI, which is being born now, trained people and ten of the eleven members of the Council. We do not take real cases yet.

**In danger right now?** [Call those who already answer in your country](https://openpol-world.github.io/openpol/contatos/).

If something sounds finished and is not, that is a bug. Please report it.

## Why

The world’s greatest AI should belong to everyone. We are billions. Today, a handful of companies decide what AI does, who it serves and what it costs. Nobody elected them.

We want one that every person owns, for whatever the community needs: coding, studying, drawing, translating, creating. And it begins by facing crime, because whoever is attacked is usually left alone.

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
