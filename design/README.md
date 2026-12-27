# The shared design

`openpol.css` has the pieces. Every screen uses these classes and does not write its own colour or font. When the file changes, your screen changes with it. The names do not change.

**Status:** symbol, hexagon and the first four screens approved. All the pieces in use are in `guia.html`.

## Everyday pieces
`op-topo` · `op-marca` · `op-exemplo` ("example, nothing is real" strip) · `op-pagina` · `op-abre` (title and one sentence) · `op-botao` and `op-botao cheio` · `op-botoes` · `op-lista` · `op-passos` · `op-quadro` · `op-grade` · `op-duas` · `op-estado[data-estado]` · `op-dia` · `op-barra` · `op-campo` · `op-escolhas` · `op-aviso` · `op-nota` · `op-suave` · `dialog.op-janela` · `so-leitor`

The Station (on screen, never "Porta", the Door) uses `<body class="op-porta">`: the same identity, with the light on. Inside it, `op-noite` brings back a patch of night.

## New pieces
| Piece | What it is for |
|---|---|
| `op-botao texto` | discreet action, no frame |
| `op-termos` | name on the left, explanation on the right (`dl > div > dt + dd`) |
| `op-historia` | the story of the case, with `time` on each step |
| `op-certeza[data-certeza]` | conferido (checked), provável (likely) or a conferir (to be checked) |
| `op-abas` | tabs, with `role="tab"` and `aria-selected` |
| `op-tarefa` | the only thing that depends on the person right now |
| `op-abobada` | the top of the case, at the Door |
| `op-luz`, `op-parcela` | the light of those who can still join a case today |
| `op-rodape` | the foot of the page |

## Pieces with drawings, in `pecas/`
- `escudo(caso)`: one lit hexagon for each force received, up to 30. **The centre only closes when the case is solved.** Use it on every screen that shows a case. The size is the variable `--lado`.
- `mundo(elemento)`: the planet from the opening, behind the text. One per screen, only on arrival or farewell.
- `chaves`: the three drawings of the Gatekeeper's keys.

## What each colour says
**Gold is people:** force given, a task of yours, the way forward. **Blue is the world and the AI.** **Ivory is what you read.** Colour never speaks alone: the word comes with it.

## See the screens
`node servir.mjs` in the `openpol` folder, then `http://localhost:4180/design/guia.html`.

## The hexagon
The shape of the house, one at the core and all the others around it. Everything comes from `pecas/hex.js` (`hexagono`, `anel`). In CSS, use `clip-path: var(--hex)`.
- **It is a hexagon** when it stands for someone, a case or a part of the system: symbol, shield, jury of seven, points of the Web, steps of the inquiry.
- **It is not a hexagon:** the planet, the buttons, the texts and the forms. Never use it as background decoration.
- **The shield** has 30 places (12 + 18) and lights up from the inside out. The centre only closes when the case is solved. The call to `escudo()` has not changed.
- **The symbol** already appears next to the name in every `op-marca`. The SVGs are in `identidade/svg/` and come from `node identidade/gerar.mjs`.

## The fonts
- **Montserrat** (`--letra`): text, buttons and menus. It is wide: check long names at 360 px.
- **Georgia** (`--titulo`): titles and large numbers, always in regular weight. It is not free, so it does not ship with the project: Windows, Mac and iPhone already have it. On Android, the device's serif font takes its place.
- **Inter** (`--numero`): fields, tables and phone numbers.
- **Noto Sans**: Arabic, Devanagari and Bengali. **Sofia Sans** stays only for the film, the posters and the drawings on `canvas`.

The free ones are in `letras/`, with the OFL licence next to them. The browser only fetches what the page uses.

## Blocks (approved)
One subject, one block. A block and an inner block, never a third level. One filled action per screen. Anything longer than two lines goes into `op-detalhe`. Models: the Watch and the Station.

| Piece | What it is for |
|---|---|
| `op-blocos` | the 12-column grid. Width of each block in `style="--l:4"`; on a phone, `--lc:6` puts two side by side |
| `op-bloco` | the block. Inside another one, it becomes an inner block |
| `op-bloco chama` | live edge. Only one per screen: what depends on the person right now |
| `op-bloco incerto` | dashed edge: a possibility, still without proof |
| `op-bloco-topo` | icon, title and label on the same line |
| `op-atalhos` | equal places with an icon. `--n` is how many; `curto` keeps them all on the same line on a phone |
| `op-numero` | highlighted number: `b` and `span` |
| `op-etiqueta[data-tom]` | `real`, `exemplo`, `luz` or neutral |
| `op-detalhe` | `details` that opens the rest of the text |
| `op-marcar` | `label` with a checkbox or radio button |
| `op-ligar` | contact: the large number is the call link itself |
| `op-juri` | seven places, one in the centre. Always write the count next to it |
| `op-tabela` | up to three columns fit on a phone. With more, use `empilha`, `data-rotulo` on each `td` and the `role` attributes from the guide |
| `op-medida` + `op-trilho` | how much there is already (`--parte`) and the mark to pass (`--marca`, half if not given). `data-ok` once it has passed. Write the number next to it |
| `op-mesa` + `op-itens` | list with a detail card beside it. `mesa(lista, ficha, mostrar)` in `pecas/mesa.js` |
| `op-lados` | what we record and what the other side answers, the same size. `.fim` keeps the last line at the bottom |
| `op-tempo` | time slider: `label`, `input` and `output` |
| `op-rodape op-saidas` | the foot with the two ways out |
| `op-mapa-blocos` | map in one block and a detail card beside it. On a phone, the card only slides up when the person touches something, and it has "Fechar" (Close) |
| `op-tudo` | short list inside a block, below a number |
| `op-caso` | a case in an inner block, with the shield |
| `icone(nome)` | `pecas/icones.js`. One filled dot in the light colour on each |
| `lugares(nav)` | `pecas/lugares.js`. The shortcuts open one block at a time |

## Light and glass
It all comes with the pieces; the room does not need to do anything.
- **Calm background:** the Earth at night, very blurred, a soft glow and a light grain. It is an image made by calculation, with no real place, no author and no licence to pay. The sharp one (`terra-nitida.webp`) comes from `fundo/terra.py`; the blurred ones, for night and day, come from `fundo/calma.py` into `fundo/terra.css`. The sharp crowd only appears in the opening and in the first scene; elsewhere (`canvas.ch-gente`), it is a blurred murmur.
- **Blocks:** laminated glass (`--lamina` and `--desfoque`), with a gold thread at the top and a golden edge when the mouse passes over. The inner block is a light film (`--pelicula`). A background that must cover what is behind it uses `--dentro`.
- **No halo on text:** the calm background is enough. Only the first scene and the opening put a shadow on the text, and there is none in print. Do not write `text-shadow` anywhere else.
- **There is only one gold:** a diagonal gradient, `#e9cf72` at the top left, `#c59f49` in the middle, `#9f7d38` at the bottom right, with `#0b1222` text, 8 px corners, no border and `--brilho` underneath. `--metal` on buttons, bars and choices; `--metal-letra` on large numbers; `url(#op-ouro)` in drawings. Text, icons and thin lines use the light tone, `--luz`. At the Station, both are blue.
- **Entrance:** the blocks arrive in order, once, and the `op-numero` numbers count up to their value. It lives in `pecas/icones.js`.
- **The day:** `class="op-porta dia"` on the body of the page. Warm cream, a sea out of focus (our own image, from `fundo/calma.py`), light glass, gold with dark blue text. The background stands still.
- **The bar at the top is black and fixed, also by day:** `<div class="op-noite op-fixa"><header class="op-topo">`. The founder's choice.
- **The six around our AI:** `pecas/seis.js` and `pecas/seis.css`. The glass is a ready image, and the crowd and the light are live.
- **NeoCOP:** `pecas/neocop.js` and `pecas/neocop.css`. The small circle, which grows a little when someone calls, the four states on the wave of the face, the caption beside it and the buttons to write, mute, read everything and stop. Without `aoDizer`, it is only the circle. The person can move him out of the way: drag the circle or the small button, tap the button to send him to the next corner, or use the arrow keys (`chamado/mover.js`). The conversation and the screen of light open to the side that has room, and the place holds until the tab closes. The images carry the symbol on the chest and no hidden data.
- **Station:** no photo, still light and no number counting up. Whoever was attacked reads the right value at once.
- **Always:** with reduced motion, nothing moves; with less transparency or more contrast, the glass turns solid. Do not write `body::before` or `body::after`: they are the photo and the light. Inside a block, `position: fixed` sticks to the block, because of the glass.

<sub>Folder checked on 27 December 2026.</sub>
