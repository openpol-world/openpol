# The contracts

What all the platforms say to each other. The code is in `nucleo/`; examples in `nucleo/exemplos.js`.

## The case
```
{ id, numero, dia, estado, quem, crime, pais, idioma, titulo, relato,
  fatos: [{ id, dia, texto, origem, confianca }],       confianca: 'conferido' | 'provável' | 'a conferir'
  hipoteses: [{ id, texto, estado, prova: [idDeFato] }], estado: 'aberta' | 'sustentada' | 'derrubada'
  ganchos: [{ id, tipo, valor, desde }],                 what wakes the case
  prazos: [{ quem, ate, estado }],
  falta: [{ id, oficio, texto, minutos }],               the task that only people do
  passos: [{ dia, hora, quem, texto }],                  the history of the case
  forca }                                                how many people joined the case
```
- `estado`: `acao` · `espera` (the clock is running against someone) · `vigilia` (waiting for a new fact) · `solucionado`. **Only the person attacked confirms the solution.**
- `quem`: `pessoa` · `grupo` · `negocio` · `organizacao`.
- `oficio`: `farol` · `rastro` · `forja` · `voz` · `balanca`.
- Optional fields: `ramo` (bakery, school, artist) and `abertoHa` (how many days ago it was opened).
- A fact comes in through `nucleo.somarFato` as "a conferir" and only becomes "conferido" through `nucleo.conferirFato`, done by another person.
- `relato` and `titulo` never identify anyone. What identifies stays in the Vault, with the person attacked.
- `setor`: `plantao` · `investigacao` · `pericia` · `inteligencia` · `especializada` · `relatorio`. Where the investigation is now.
- Two more states: `pausado` and `encerrado` (on request, without a solution). Only the person attacked confirms, pauses, closes or reopens: `nucleo.solucionar`, `pausar`, `encerrar`, `reabrir`, always with `'quem foi atacado'`.

## The Registry
Where the investigation lives: `new Cartorio(nucleo)`, in `nucleo/cartorio.js`.
- `ver(id, janela, { quem, motivo })`: windows `quem foi atacado` (everything), `sentinela` (without names and without the value of the hooks), `ia` (without names) and `publico` (number, day, state, type). A visit by `sentinela` or `ia` goes to the Log, and `quemViu(id)` shows it to the person attacked.
- `remeter(id, setor, { quem, motivo })`: passes the investigation from one department to another.
- `guardar(id)` and `Cartorio.restaurar(guardado, nucleo)`: saves and reopens the case with the Log, without redoing seals. `situacao` says whether someone tampered with it and on which line.
- `limpar(texto)`: removes email, address, account and number. It is the second lock; the first is never writing what identifies. It does not recognize a person's name.

## The action and the three keys
Nothing goes out to the world without passing through `Porteiro.pedir(acao)`.

| Risk | Example | Keys |
|---|---|---|
| `baixo` | give guidance, count a deadline | case |
| `medio` | notice, appeal, report | case + proof + signature of the person attacked |
| `publico` | public clock | case + proof |
| `alto` | collective dossier, accusation, crisis | case + proof + jury of 7 (5 votes) |

Proof = at least one checked fact, with a source, **and** Forensics tried to knock it down and could not. The Gatekeeper redoes the minimum exam on the spot: the word from outside only serves to block. `acusacao` also asks for a hypothesis supported by the same proof. An action outside the list does not exist: the Gatekeeper refuses what it does not know.

## The Log
Each line carries the seal of the previous one. If someone changes one, `diario.conferir()` points out which.

## The Shift
`nucleo.turno(membro)` brings three cases. `nucleo.darForca(membro, caso)` is joining the case: one per day, equal for everyone. The same entry also counts, on its own, for the case that fewer people joined. On screen it is always said like this: "17 people joined the case".

## The module
A file that exports an object. Crime: `{ tipo:'crime', id, nome, sinais, primeirosPassos, ganchos }`. Country: `{ tipo:'pais', id, nome, portas:[{ para, nome, contato, prazo, fonte, conferido }] }`. Every piece of law or contact data carries `fonte` and the date it was checked.

## Intelligence and Counterintelligence
- **Intelligence** looks outward: it receives facts, links cases, raises hypotheses, anticipates the next target and warns.
- **Counterintelligence** looks inward: it protects OpenPOL from infiltrators, poisoned data, orders hidden in evidence, impostors and leaks.
- They are separate: no person works in both, and one checks the other.
- Counterintelligence watches **actions inside the system**, never the life, the opinion or the private conversation of a member. It points out and protects; whoever judges a person is a jury chosen by draw, with the right of defense.

<sub>Folder checked on 27 December 2026.</sub>
