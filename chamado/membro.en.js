// For whoever gives money and wants to be a member: how to tie the gift to a GitHub account. The rules are in GOVERNANCE.md.
export default {
  lang: 'en',
  h: 'I want my gift to count as hours',
  aviso: 'This ties your nickname to this gift, in public, forever.',
  porque: 'The address is public, so anyone could say a gift is theirs. That is why the notice comes before you send.',
  passos: [
    'Choose how many hours and draw four digits, which go at the end of the amount. The draw happens on your device.',
    'Open a notice on GitHub, with your account and those four digits. If another account already has a notice with them, draw new ones.',
    'After the notice, send from your bitcoin wallet an amount that ends with them. The notice expires in 48 hours, and one payment counts for one person only.'],
  sortear: 'Draw my digits', outro: 'Draw new ones', seu: 'are your four digits', abrir: 'Open the notice on GitHub',
  exemplo: f => `Want to give 0.0005 bitcoin? Send 0.0005${f}.`,
  taxa: 'The network fee is paid on top. If your wallet takes the fee out of the amount, the last digits change and nobody can check it.',
  direto: 'For now, only bitcoin sent directly counts. With the NOWPayments window, only someone inside their account could see which payment is yours, and we want anyone to be able to check.',
  voto: 'To vote with a gift, a GitHub account has to be at least six months old on the day the vote opens. With work alone, the age of the account does not matter.',
  empresa: ['Does your company want to support this?', 'It can help keep this house running. It gets no vote and no priority. It gets our public thanks, if it wants them, and a safer internet for everyone.'],
  semPrograma: 'To draw the digits, turn on JavaScript in your browser.'
};
