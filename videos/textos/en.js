// The words of the videos page. For another language, copy this file as <code>.js and change only the sentences.
export default {
  lang: 'en',
  titulo: 'Videos', descricao: 'Watch, download and post the OpenPOL videos. Made one? Show it here.',
  h: 'Pass the idea on', p: 'Choose a video, download it and post it anywhere. They are free: no need to ask.',
  irMostrar: 'Made a video? Show it here',
  assistir: 'Watch', fecharVideo: 'Close the video', ver: 'See the image', baixar: 'Download', copiar: 'Copy the text', compartilhar: 'Share',
  lerTexto: 'Read the text', segundos: n => `${n} seconds`, megas: n => `${n} MB`, comIA: 'Scenes made with AI',
  copiado: 'Text copied. Paste it in your post.', naoCopiou: 'I could not copy it. The text is open below.', buscando: n => `Getting it ${n}%`, escolher: 'Choose the app', falhou: 'I could not get the file. Try Download.', linkCopiado: 'Video address copied.', naoTocou: 'The video did not open. Try Download.',
  nossos: 'Videos', imagens: 'Images', imagensP: 'One sentence in each, the size of a phone screen.', outras: 'In other languages',
  dica: ['How to post', ['Tap Copy the text.', 'Tap Share and choose the app. Or download the full file, in higher quality.', 'Paste the text. If the app asks, mark the video as made with AI.'], 'On iPhone, to keep it in Photos: Share, then Save Video.'],
  licenca: 'Share our videos as they are, and say they came from OpenPOL: CC BY-ND 4.0 license. Faithful translations and subtitles are welcome too.',
  filmar: { h: 'Film one of our stories', p: ['Take a script, do it your way, sign it with your name.'], ir: 'Film one of our stories', ler: 'Read the script', baixar: 'Download the script',
    campos: { selo: 'Notice at the top of the screen', pe: 'At the bottom of the screen', ideia: 'The idea', imagem: 'Picture', som: 'Sound', palavras: 'Words', cuidado: 'Take care of this', fontes: 'Sources' },
    regrasH: 'The rules', regras: ['Camera, drawing or AI: they all count. If you use AI, say so.', 'An illustrative story says so. A fact comes with its source.', 'No real child in a scene of danger.', 'No uniform or badge of a police force that exists.', 'Do not use our name to ask for money.'],
    licenca: 'The three scripts have the CC BY 4.0 license: you can film, adapt and translate them, without asking. Say whose script it is, add the link to the license and tell people if you changed anything. The film is yours.', verLicenca: 'Read the license', creditoH: 'The credit, to copy', credito: t => `From the script “${t}”, by OpenPOL, CC BY 4.0 license. Film by (your name).`, pronto: 'I filmed it. Show it here' },
  comunidade: { h: 'Made by the community', vazio: 'There are none yet. Yours can be the first.', de: n => `Made by ${n}`, semNome: 'The author preferred not to give a name', assistir: onde => `Watch on ${onde}`, sai: 'Opens outside OpenPOL. The place that hosts the video will know you visited.',
    tirar: 'Are you in a video here and do not want to be? Tell us in private, and it comes down right away, without waiting for the check to finish.', tirarBotao: 'Tell us in private' },
  mostre: { h: 'Made a video? Show it here.', p: 'Send your video. It can become material for members to share. It appears on this page after two people check it, with your name, if you want.',
    antes: 'Before you send it', regras: ['Do not show someone who was attacked, not even with the face covered.', 'A real person’s voice or face, only with their permission.', 'Say where the facts come from. If it is invented, say so on screen.', 'Do not teach how to attack, do not accuse anyone by name, do not ask for money and do not pass yourself off as OpenPOL.', 'Write the open license next to the video, where you posted it.'],
    com: ['I have a GitHub account', 'Eight short questions. What you write there is public.', 'Open the form'],
    sem: ['I do not have a GitHub account', ['Post the video on your own network, visible to everyone.', 'Put this sentence in the caption. It says the video is yours and can be shown:'], '#OpenPOL. I made this. You may copy and show it, with my name: CC BY 4.0 license.', 'Copy the sentence', 'Sentence copied. Paste it in your video’s caption.', 'Someone from the community looks for that tag and brings the address here. It can take a while, and nobody is notified automatically. If you know someone with a GitHub account, send them the video’s address and ask.'],
    fechado: 'The form opens on the day the project is published.' }
};
