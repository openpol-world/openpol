// The Privacy page. Every sentence was checked against what the code does. Changed the code? Change it here.
// `contar` and `contagem` must show only with the visit counter on (contagem/endereco.js); `outra`, only with gifts in another currency.
export default {
  lang: 'en', titulo: 'Privacy', descricao: 'What stays with you, what goes through other companies and what is public.',
  h: 'Privacy', p: 'We do not need to know who you are.',
  escreve: { h: 'What you write', p: 'It stays on your device. It only leaves if you copy it, download it or send it. If you clear your browser data, it is gone.' },
  contar: { h: 'What we count', p: 'The page, the country, the language, the kind of device, the site you came from and the buttons you tap. We keep only the totals. No cookies, and we do not keep your internet address.', nao: 'The SOS, Station and child safety pages send nothing. If your browser asks not to be tracked, your visit is not counted.' },
  outras: {
    h: 'What goes through other companies',
    site: 'The site is hosted on GitHub, which logs and stores the internet address of every visitor, for security.',
    contagem: 'The count goes through Cloudflare. It sees your internet address in order to receive the message, and we do not keep it.',
    voz: 'If you speak instead of writing, your voice may go through the company that makes your browser.',
    clipe: 'The music video in the film comes from YouTube, and only after you tap “Start” or the video’s own button.',
    outra: 'Choosing another currency opens a frame from NOWPayments, in English. They will know you were here. The gift first goes through OpenPOL’s account at NOWPayments. What you can check in the public record is its arrival at the vault.'
  },
  publico: { h: 'What is public', lista: ['A gift to the vault stays in the public bitcoin record forever. Your name does not appear, but the wallet it came from does.', 'What you write on GitHub, such as a mission or an idea, can be seen by anyone.'] },
  comIA: {
    escreve: 'It stays on your device. It only leaves if you copy it, download it, send it or talk to our AI. If you clear your browser data, it is gone.',
    pais: 'If your device’s clock and language are not enough to tell your country, our server sees which country the request came from, to show the right phone numbers. We do not keep this information.',
    ia: { h: 'Our AI', lista: ['The emergency numbers and the child safety page send nothing you write or tap.', 'The Station sends the AI only what you tell it, along with your country and language, when you send a message or speak. This is for people aged 18 or over. If you are younger, the child safety page is in the SOS. Nothing you write in “Report a crime” leaves your device.'], neocop: 'Neo (NeoCOP) is for people aged 18 or over. OpenPOL is just being born and does not take cases yet.\nNeoCOP listens only while the microphone is on. If you speak, your voice may go through the company that makes your browser, which turns it into text. Do not say names, ID numbers or passwords.\nWhat you tell NeoCOP leaves your device only when you write or speak to him. It goes to Anthropic, along with your language, the page and the tabs of this site that are open, and any of the site’s own text that you select. What you write in the Station, in the Crisis Room or on the Conversation page, our written chat with the AI, does not go with it.\nWhen you talk to NeoCOP, and in a live talk at the Station, ElevenLabs turns the answer into voice. It receives only the text of the answer, and keeps it. That text may repeat something you said.\nOn your device, the conversation with NeoCOP stays only in this browser tab. It is erased after 30 minutes without use, or when you enter the Station, or when you tap “End the conversation”.\nIf you ask what all this is for, NeoCOP may open a music video from YouTube, already playing. At that moment, YouTube learns that you are here.' },
    outras: 'What you tell our AI goes through Cloudflare and on to Anthropic, which may keep it for up to 30 days, and for years in some cases. It does not use it to train AI.',
    nao: 'The Station, the Contacts page and the child safety page are not included in the count. If your browser asks not to be tracked, your visit is not counted.'
  },
  muda: { h: 'If something changes', p: 'The change appears here and is recorded in the code, in plain sight.' }
};
