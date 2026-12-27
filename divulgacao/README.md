# Promotion kit

Short videos and images for the community and for communicators, made with the Earth, the crowd and the gold from the film.

## What there is in each language
| Piece | Formats |
|---|---|
| `video-15`, `video-30` and `video-60` | `em-pe` (9:16), `retrato` (4:5) and `deitado` (16:9) |
| `quem-voce-chama`, `03h12` and `falta-voce`: a single idea, 16 to 28 seconds | `em-pe` |
| One video for each real case in `casos/`, close to 46 seconds | `em-pe` |
| Five images with one sentence each | `em-pe` (9:16) and `retrato` (4:5) |
| A text ready to copy, with the name of the piece and ending in `.txt` | the same for all formats |

Everything comes out in `divulgacao/pronto/<language>/`. That folder does not go into the history, because the videos are heavy.

## How to make them
```
node divulgacao/gerar.mjs
node divulgacao/gerar.mjs linguas=pt formatos=em-pe so=imagens
```
It uses the Edge or Chrome already on the computer. Nothing is downloaded or sent. It stops with less than 4 GB free on the disk.

**The address** comes from `chamado/publicacao.js`. While it is empty, the pieces come out without it: fill it in and run again before handing them out.

## The pictures with a sentence
`node divulgacao/gerar.mjs so=frases` makes, in the 14 languages, the sentence of the Agents and the letter of the lab, upright and portrait. The words come from the page itself (`frases.js`).

## The preview of each link
The image that appears when someone sends the link to a page, at 1200 x 630. `node divulgacao/gerar.mjs so=previas` remakes them all in `design/previas/`, and the film covers in `voz/abertura/`. The sentences are in `previas`, in each `textos.<sigla>.js`: the light part and the golden part. The pages that already have the picture in every language are in `previas.js`; to make one language, `linguas=es pecas=casos`. New page: the sentence in one of the two places and one line in `PREVIAS`, in `roteiro.js`. The Station has no preview, on purpose: whoever was attacked may have someone looking at their phone.

## The case of the week
A real case, with date and source on screen. Copy a file from `casos/` under another name and change only the text, date and sources: the order of the scenes and the images are always the same. It comes out with the name of the file, and the sources go into the text to copy. The rules are at the top of the file: two good sources, read in full, and never the name of whoever was attacked.

**As cinema:** the same case with scenes made by AI. The prompts, in English and ready to copy, are in `cenas/`; the editing, the captions, the source and the "Caso real · cenas feitas com IA" ("True story · scenes made with AI") badge are ours. It only comes out once the clips are in `cenas/clipes/`.

## The case of the week in another language
Fill in the language's empty quotes in `linguas/<caso>.js`: they are only the texts that appear in the video, with the letter limit and the time of each one. `node divulgacao/gerar.mjs so=provas formatos=em-pe linguas=ar` makes a sheet with all the scenes in `pronto/provas/`, with English in place of what is still missing. Look at the sheet before recording. Then: `node divulgacao/gerar.mjs so=videos linguas=ar leve=sim`. When it finishes each cinema video, the generator looks at the frames around every cut and does not keep the file if it finds a stray frame. To check the ones already made: `node divulgacao/gerar.mjs so=cortes`, with the languages in `linguas=`.

## The voice
Each language gets a sheet in `pronto/<language>/para-narrar/`, with the sentence and time of each scene. The narrator records one scene per file and saves it in `divulgacao/voz/<language>/<vídeo>/<cena>.wav` (or `.m4a`, `.mp3`). Run the command again: the voice goes into place, and the scene waits if the speech is longer. With no voice file, the video comes out silent.

## A new video
One line in `VIDEOS`, in `roteiro.js`, with the scenes in order. Then, in each `textos.<sigla>.js`, the new sentences and the text to copy. The time of each sentence is calculated. To record only this one: `node divulgacao/gerar.mjs so=videos pecas=nome-do-video`.

## Another language
Copy `textos.pt.js` as `textos.<sigla>.js` and change only the sentences. The same command makes the pieces. If the language is spoken more slowly, the scenes marked `opcional` in `roteiro.js` are dropped first; if it still runs over time, the test says which video to shorten. The film's font covers Latin, Greek and Cyrillic; for the others, the browser uses the system font. Arabic, Urdu, Hindi, Bengali, Chinese, Japanese and Russian were tested with sample sentences.

## Rules
- **The cinema version has its own background sound**, made by calculation in `som.js`, note by note: one chord per scene, an empty moment at the turning point, the opening when the Earth lights up. It follows the timing of the scenes in any language and gets quieter when there is a voice. It stays close to -20 LUFS, and the command reports the volume and peak of the finished file.
- **The other videos, without a recorded voice, have no sound.** Whoever posts chooses the music in the app itself. Nothing from the song, the music video or the artist goes in here.
- The story can be understood without sound. The sentences stay away from the social apps' buttons and on screen long enough to read without hurrying.
- An example says it is an example, in the scene itself.
- Every video ends with OpenPOL, the standard sentence ("A maior IA do mundo está nascendo, e quem controla é você.", in English "The world’s greatest AI is being born, and you are the one in control."), and the address. It goes on its own.
- The text to copy also says that the project does not take cases yet.

To watch without recording: with `node servir.mjs`, open `/divulgacao/palco.html?video=video-30&lingua=pt&formato=em-pe`.

<sub>Folder checked on 27 December 2026.</sub>
