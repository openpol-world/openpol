# Cases of Today

Cases of AIs that got out of control, with a file for each one. The list is not complete. A case closes with three locks only: the victim is safe, whoever did it has answered for it, it will not happen again.

| File | What it has |
|---|---|
| `casos.json` | The facts: who made the AI, when, the state of each lock and the sources |
| `text.<language>.json` | The words of each file |
| `trancas.js` | The rule: when a case closes, and the count at the top of the page |
| `textos.<language>.js` | The words of the page and of the door |
| `amanha.<language>.js` | Cases of Tomorrow: what can happen, told to the end |
| `luzes.js` | The engine of the points of light: each scene has its own time |
| `desenhos.js` | The drawings: the night of No. 1, one for each file, and the door. A new case needs one |
| `gesto.js` | One gesture, one scene: it tells a new movement from the momentum of the last one, on the wheel and the trackpad |
| `palco.js` | What moves on the pages. Without it, everything is still written in the same order |
| `pagina.js`, `casos.css` | The pages `/casos/`, `/casos/001/`, `/entregue/` and `/amanha/` |

## The state of a lock

| `state` | Meaning |
|---|---|
| `closed` | Someone who did not make the AI confirms it, with a source |
| `open` | We know it is missing, or we looked and did not find it |
| `unknown` | Someone says it closed, and nobody from outside has checked |

`answered` closes only if the victim was made whole, or if whoever did it was held to account to the end by someone with the power to do so. An apology does not close it.

## Correct a case, or bring one

1. Change `casos.json`. Each lock points to its sources by their position in the list, starting from zero. `side` says who is speaking: `maker`, `victim`, `independent`, `party` (part of the story, but neither made the AI nor is the victim), `official` or `press`.
2. Open every source you used again and put the day in `checked`.
3. Write the file in `text.pt.json` or `text.en.json`. Short sentences. If we say it happened, it happened.
4. New case: use the next number and raise `CASOS` in `chamado/abrem.js`.
5. Run `node --test casos/casos.test.js`.

**Not accepted:** a person's name or data, a recipe for an attack, a flaw that is still open, an accusation without a source. If the company has not confirmed that it made the AI, put `"attributed": true`, and the page says so next to the name.

<sub>Folder checked on 27 December 2026.</sub>
