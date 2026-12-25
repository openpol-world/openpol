# Test sentences for the "tell it in your own words" box

The person writes, and the list of signals (`RISCOS`, in `porta/situacoes.<language>.js`) chooses which help to show first. Everything happens on the device: the sentence is not stored or sent.

**The safety net comes before the list.** If nothing is recognized, the screen asks "Are you in danger now?" and shows emergency, crisis and the SOS. The list only makes the help more precise.

## How to do it in another language

1. Write about 150 sentences your way: 100 calls for help and 50 ordinary ones. Slang, no accents, typos, short sentences, third person, a child speaking.
2. Build the list with the pieces from `porta/sinais.js`: `liso` removes accents, `trocar` expands slang and abbreviations, `emendar` fixes one wrong letter, `una` joins patterns.
3. Ask someone who **has not seen the list** for three batches of 170 sentences (120 calls for help, 50 ordinary).
4. Measure batch 1 and write it down. Fix. Measure 2 and write it down. Fix. Measure 3 **only once**: that is the honest number. You can fix things afterwards, but the number stays.
5. Save everything in `<language>.mjs`, in this format, and run `node --test porta/sinais.test.js`.

An ordinary sentence is taken out before the reading ("morri de rir", I died laughing). Careful: it must not take a call for help with it. "Não aguento mais essa vida" (I can't take this life any more) and "me jogar no mar" (throw myself into the sea) have already almost disappeared this way. For each ordinary sentence, write a similar call for help.

## What we measured on 2026-12-24

Calls for help that showed direct help **the first time**, out of 120. The others fall into the safety net.

| Language | Old list, batches 1 and 2 | Batch 1 | Batch 2 | Batch 3 (the one that counts) | Of the right type, batch 3 | False alarms, batch 3 |
|---|---|---|---|---|---|---|
| Portuguese | 65 of 240 (27%) | 96 | 81 | **105 (87.5%)** | 100 | 7 of 50 |
| English | 96 of 240 (40%) | 96 | 95 | **108 (90%)** | 104 | 5 of 50 |

Today the sentences from all batches pass, because the list was fixed with them. That is not a hit rate on new sentences.

What was not measured: sentences from real people. All of these were made up, by a machine. A crisis support professional should read this list.

## Voice

What is spoken goes through the same reading. Voice input returns everything run together, with no periods or commas, and one subject sticks to the next. The test glues each call for help to an ordinary sentence: today 0.5% are lost in Portuguese and 0.6% in English, and those fall into the safety net. A new language can start at up to 10%, and should get down to 3%.
- Be careful with "it cannot have such a word after it": look only at the neighboring words, never at the whole sentence.
- Close the "cannot" list with `\b`. Without it, "some" blocks "someone".
