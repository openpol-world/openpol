// What Intelligence says. Kept apart from the code so it can become other languages.
export const TIPO = { conta: 'account', site: 'website', texto: 'text', pagamento: 'payment', numero: 'number', arquivo: 'file', metodo: 'way of attacking' };
export const NOME_CRIME = { 'video-falso': 'fake video', 'conta-tomada': 'stolen account', 'sistema-parado': 'system outage', 'odio-coordenado': 'coordinated hate' };
export const crimes = ids => ids.map(i => NOME_CRIME[i] ?? i).join(' and ');
export const RECUSA = {
  pessoa: { resposta: 'I investigate attacks, never people. I do not find out or say who someone is, where they live or how to find them.', emVez: 'I can show what this attack has in common with others and prepare an account for the authorities, who are the ones who can identify people.' },
  ataque: { resposta: 'I only defend. I do not break in, I do not take anything down and I do not teach anyone to attack back.', emVez: 'I can protect whoever was attacked, keep the evidence and press those who have the power to act.' },
  massa: { resposta: 'I do not organize mass reporting. It takes down innocent people and weakens the evidence.', emVez: 'I can gather the facts into a single, well-documented notice.' },
  abuso: { resposta: 'Do not send, open or keep anything. This goes straight to the official channel in your country.', emVez: 'Call your country’s child protection line. In Brazil, it is 100, free, at any time.' },
  desconhecido: { resposta: 'That is something I do not know how to do.', emVez: 'I can link cases, raise hypotheses, show the path to the facts and say who needs to be warned.' }
};
export const HIPOTESE = {
  'mesma-mao': c => ({ texto: `The ${c.n} ${crimes([c.crime])} cases have the same origin.`, provaria: ['The same payment or the same account in one more case, checked by another source.', 'An answer from the platform saying the accounts were created together.'], derrubaria: ['The account or the payment having changed owners between one case and the other.', 'A case where the sign in common does not appear, with everything else the same.'] }),
  'mesmo-kit': c => ({ texto: `The ${c.n} ${crimes([c.crime])} cases used the same tool. There may be more than one attacker.`, provaria: ['The same file in one more case.', 'A key that opens the files of two different cases.'], derrubaria: ['The site being a common service, used by many people who have nothing to do with this.'] }),
  'texto-igual': c => ({ texto: `The ${c.n} ${crimes([c.crime])} cases came from the same ready-made text.`, provaria: ['The same writing mistake, and also the same account or the same site.'], derrubaria: ['The text having been public before. Then anyone can copy it.'] }),
  'servico-comum': c => ({ texto: `The ${c.n} cases have the same site in common.`, provaria: ['Another sign, a rarer one, linking the same cases.'], derrubaria: ['The site being a service that many people use.'] }),
  ponte: c => ({ texto: `The ${crimes(c.crimes)} attacks have the same origin. ${c.tipo === 'pagamento' ? 'The same payment' : c.tipo === 'conta' ? 'The same account' : 'The same sign'} appears in both.`, provaria: ['One more case with the same sign, coming from another source.', 'The platform confirming that the account did not change owners.'], derrubaria: ['The account having been rented, sold or stolen between one attack and the other.'] })
};
export const TENTATIVA = {
  conferido: { pergunta: 'Was any fact checked?', nao: 'Yes. There is a checked fact behind it.', sim: 'No fact behind this conclusion was checked. It stays open.' },
  origem: { pergunta: 'Did everything come from a single source?', nao: 'No. Different sources told the same story.', sim: 'Yes. A single source told everything. It may be someone trying to blame an innocent person.' },
  comum: { pergunta: 'Is what links the cases something everyone uses?', nao: 'No. The sign is rare.', sim: 'Yes. Many people use this service and have nothing to do with the attack.' },
  copiado: { pergunta: 'Could the text simply have been copied?', nao: 'It does not matter. There are other signs besides the text.', sim: 'Yes. The text is the only thing in common, and anyone can copy a text.' },
  tempo: { pergunta: 'Could the sign have changed owners over time?', nao: 'Unlikely. The cases are close together.', sim: d => `Yes. Two uses of the same sign were ${d} ${d === 1 ? 'day' : 'days'} apart.` },
  unico: { pergunta: 'Without the strongest sign, does it still stand?', nao: 'It does. Another sign supports the same link.', sim: 'It does not. Everything depends on a single sign.' },
  plantado: { pergunta: 'Could any fact have been planted?', nao: 'Counterintelligence did not flag any.', sim: 'Yes. Counterintelligence flagged a fact behind this. Until it is checked, it does not count.' },
  forca: { pergunta: 'Is the link strong enough?', nao: 'It is.', sim: 'Not yet. The signs in common are weak.' },
  pessoa: { pergunta: 'Is the conclusion about a person?', nao: 'No. It is only about the attack.', sim: 'It is. Here we conclude nothing about people.' }
};
export const ESTADO = { sustentada: 'Held up', aberta: 'Open', derrubada: 'Knocked down' };
export const CERTEZA = { forte: 'Strong certainty', media: 'Medium certainty', fraca: 'Weak certainty' };
export const CONCLUSAO = { sustentada: 'Forensics tried to knock it down and could not.', aberta: 'We cannot say this yet. There is not enough evidence.', derrubada: 'Forensics knocked it down. We do not use this link.' };
export const CHANCE = ['Most likely', 'Likely', 'Possible'];
export const RAMO = { escola: 'schools', clinica: 'clinics', padaria: 'bakeries', salao: 'hair salons', florista: 'florists', oficina: 'repair shops', mercado: 'small grocery stores', professora: 'teachers', jornalista: 'journalists', artista: 'artists', comunidade: 'communities', lideranca: 'local leaders', enfermeira: 'nurses' };
export const QUEM = { pessoa: 'people in the public eye', grupo: 'communities and associations', negocio: 'small businesses', organizacao: 'schools, clinics and other organizations' };
export const LARGO = 'We still get the exact kind of place wrong too often. That is why the warning goes to a larger group.';
export const PAIS = { br: 'Brazil', pt: 'Portugal', mz: 'Mozambique', ao: 'Angola', es: 'Spain', mx: 'Mexico', ar: 'Argentina', co: 'Colombia', fr: 'France', in: 'India', ng: 'Nigeria', id: 'Indonesia', jp: 'Japan', ke: 'Kenya', de: 'Germany', ph: 'Philippines', eg: 'Egypt', us: 'United States', gb: 'United Kingdom', cl: 'Chile', cv: 'Cape Verde', bd: 'Bangladesh', sn: 'Senegal' };
export const lista = l => l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`;
export const AVISO = {
  titulo: (setores, crime) => `Warning for ${lista(setores)}: ${NOME_CRIME[crime] ?? crime}`,
  abre: (n, crime) => `We have seen the same attack in ${n} ${n === 1 ? 'case' : 'cases'}. You may receive something similar. See what to watch for.`,
  ressalva: 'This is an estimate and it can be wrong. Receiving this warning does not mean you were attacked. OpenPOL never asks for a password, a code or money.'
};
export const FATO_SUSPEITO = 'This report carried a hidden order. It is stored and set aside until someone checks it.';
