# Videos

The page where anyone watches, downloads and posts OpenPOL videos, and shows their own.

## Where the files live

In a **separate project, only for videos**, used in two ways:

| | What for | Why |
|---|---|---|
| The pages of the video project | What plays on the page, the covers and what the Share button hands over: copies of up to 10 MB | They send the file as video and in pieces, which is what iPhone and Android need to play it in place |
| The release (*Release*) of the same project | The whole file for the Download button | It has no traffic limit, and the file already arrives as a "download" |

The release alone does not work for playing: it sends everything as a file to save (`Content-Disposition: attachment`, `application/octet-stream`) and does not let the page read the video to share it. The pages alone would have traffic as their limit.

The limits, in the GitHub documentation, read on 2026-12-24:

- [Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits): up to 1 GB per site and about 100 GB of traffic per month, a limit that is not strict. Above it, GitHub may stop serving the site or ask you to move elsewhere.
- [Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases): each file under 2 GB, up to 1000 per release, no limit on total size or traffic.
- [Files in the project](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github): above 100 MB, GitHub refuses. A project of up to 1 GB, preferably.
- [Usage rules](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies): use far above normal may be reduced or suspended, in releases too.

**The math:** at 9 MB per video, 100 GB gives close to 11 thousand video views per month. That is little if one of them spreads. The apps where people post handle the rest, because the file is uploaded there. If traffic gets close to the limit, `PAGINAS` in `onde.js` changes to another place, and nothing else.

The video project is in the same account as the site. That way the address starts the same, and the browser treats both as the same place. If one day it is not, the new place has to allow the page to read the files (`Access-Control-Allow-Origin`).

## How to put it online

1. `node divulgacao/gerar.mjs so=pagina`, one language at a time with `linguas=`. It makes `divulgacao/pronto/pagina/` (the light copies and the covers), `divulgacao/pronto/lancamento/` (the whole files, already with the right name) and `videos/lista.js`.
2. The contents of `pagina/` go to the video project, with pages turned on. The contents of `lancamento/` go to a release of that project, with the tag that is in `ARQUIVOS`.
3. Check the addresses in `onde.js`. To turn it off, change `LIGADA = true` to `false` there: the page is not created, and nothing else on the site changes.

To try it first: `OPENPOL_VIDEOS='<pages>|<files>' node chamado/gerar.mjs --completo <folder>`.

Only pieces that already end with the standard sentence go on the page. The choice is in `NA_PAGINA`, in `divulgacao/gerar.mjs`.

**The two pictures with a sentence**, `frase-agente` and `frase-vivas`, come out with `so=frases` and appear in the 14 languages, with the words of the pages themselves. To remake only one piece and leave the rest of the list as it is, add `pecas=frase-agente` to the page command. Upload the files before the site: the new list without them shows empty covers.

## Film a story of ours

The three scripts live in `roteiros/<code>.js`, one file per language; the times and the sources, the same in all of them, in `roteiros.js`. The page shows each one scene by scene, and the file to download is born from the same text. The sentences of the stories come from `agentes/`, `casos/` and `carceragem/`: if they change there, they change here.

Only these three scripts are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Our finished videos stay under CC BY-ND 4.0: see `LICENSES.md`.

## Community video

It arrives through the form `5-mostre-seu-video.yml`. Two people, neither of them the one who made it, watch it to the end and check:

- The video does not show someone who was attacked, not even with the face covered.
- It does not use the voice or face of a real person without their permission.
- The facts have sources, and the sources say that. What is made up says on screen that it is.
- It does not teach how to attack, does not accuse anyone by name, does not ask for money and does not pose as OpenPOL.
- The free license is written next to the video, in the place where it was posted.

Then a line goes into `comunidade.js`, with the nicknames of the two in `conferido`. The test refuses an entry with fewer than two. The file does not come here: the page links to the place where the person posted it, and only after a tap.

**If someone who appears in a video asks to be taken out**, the video comes down first and the conversation comes after.

**Child abuse:** never open, copy or keep it. Delete the conversation and use the official channel.

**People without GitHub** post on their own social network with the sentence the page offers to copy. The sentence carries the brand, the authorship and the license. Someone who helps the project searches for the brand and opens the form on the person's behalf. We do not create a message box: someone would have to read everything, and real cases that we cannot yet handle would arrive in it.

<sub>Folder checked on 27 December 2026.</sub>
