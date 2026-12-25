// What Intelligence says, in French. Kept apart from the code so it can exist in other languages.
export const TIPO = { conta: 'compte', site: 'site', texto: 'texte', pagamento: 'paiement', numero: 'numéro', arquivo: 'fichier', metodo: 'façon d’attaquer' };
export const NOME_CRIME = { 'video-falso': 'fausse vidéo', 'conta-tomada': 'compte volé', 'sistema-parado': 'système bloqué', 'odio-coordenado': 'haine coordonnée' };
export const crimes = ids => ids.map(i => NOME_CRIME[i] ?? i).join(' et ');
export const RECUSA = {
  pessoa: { resposta: 'J’enquête sur des attaques, jamais sur des personnes. Je ne cherche pas qui est une personne, où elle habite ni comment la trouver, et je ne le dis pas.', emVez: 'Je peux montrer ce que cette attaque a en commun avec d’autres et préparer un récit pour les autorités : elles seules peuvent identifier quelqu’un.' },
  ataque: { resposta: 'Je ne fais que défendre. Je ne pirate pas, je ne fais rien tomber et je n’apprends à personne à attaquer en retour.', emVez: 'Je peux protéger la personne attaquée, garder les preuves et demander des comptes à ceux qui ont le pouvoir d’agir.' },
  massa: { resposta: 'Je n’organise pas de signalements en masse. Ils font tomber des innocents et affaiblissent la preuve.', emVez: 'Je peux réunir les faits dans un seul signalement, bien documenté.' },
  abuso: { resposta: 'N’envoyez rien, n’ouvrez rien et ne gardez rien. Cela va directement au service officiel de votre pays.', emVez: 'Appelez la ligne de protection de l’enfance de votre pays. Au Brésil, c’est le 100, gratuit, à toute heure.' },
  desconhecido: { resposta: 'Ça, je ne sais pas le faire.', emVez: 'Je peux relier des cas, proposer des hypothèses, montrer le chemin jusqu’aux faits et dire qui doit être prévenu.' }
};
export const HIPOTESE = {
  'mesma-mao': c => ({ texto: `Les ${c.n} cas de ${crimes([c.crime])} ont la même origine.`, provaria: ['Le même paiement ou le même compte dans un cas de plus, vérifié par une autre source.', 'La réponse de la plateforme, si elle dit que les comptes ont été créés ensemble.'], derrubaria: ['Que le compte ou le paiement ait changé de mains entre un cas et l’autre.', 'Un cas où le signe commun n’apparaît pas, alors que tout le reste est pareil.'] }),
  'mesmo-kit': c => ({ texto: `Dans les ${c.n} cas de ${crimes([c.crime])}, le même outil a servi. Il peut y avoir plus d’un attaquant.`, provaria: ['Le même fichier dans un cas de plus.', 'Une clé qui ouvre les fichiers de deux cas différents.'], derrubaria: ['Que le site soit un service courant, utilisé par beaucoup de gens qui n’ont rien à voir avec l’attaque.'] }),
  'texto-igual': c => ({ texto: `Les ${c.n} cas de ${crimes([c.crime])} viennent du même texte tout prêt.`, provaria: ['La même faute d’orthographe, et aussi le même compte ou le même site.'], derrubaria: ['Que le texte ait déjà circulé en public avant. Dans ce cas, n’importe qui a pu le copier.'] }),
  'servico-comum': c => ({ texto: `Les ${c.n} cas ont le même site en commun.`, provaria: ['Un autre signe, plus rare, qui relie les mêmes cas.'], derrubaria: ['Que le site soit un service que beaucoup de gens utilisent.'] }),
  ponte: c => ({ texto: `Ces attaques ont la même origine : ${crimes(c.crimes)}. ${c.tipo === 'pagamento' ? 'Le même paiement' : c.tipo === 'conta' ? 'Le même compte' : 'Le même signe'} apparaît dans les deux.`, provaria: ['Un cas de plus avec le même signe, venu d’une autre source.', 'Que la plateforme confirme que le compte n’a pas changé de mains.'], derrubaria: ['Que le compte ait été loué, vendu ou volé entre une attaque et l’autre.'] })
};
export const TENTATIVA = {
  conferido: { pergunta: 'Un fait au moins a-t-il été vérifié ?', nao: 'Oui. La conclusion s’appuie sur un fait vérifié.', sim: 'Aucun fait de cette conclusion n’a été vérifié. Elle n’est pas encore tranchée.' },
  origem: { pergunta: 'Tout vient-il d’une seule source ?', nao: 'Non. Des sources différentes ont raconté la même chose.', sim: 'Oui. Une seule source a tout raconté. Quelqu’un essaie peut-être de faire accuser un innocent.' },
  comum: { pergunta: 'Ce qui relie les cas est-il utilisé par tout le monde ?', nao: 'Non. Le signe est rare.', sim: 'Oui. Beaucoup de gens utilisent ce service sans avoir rien à voir avec l’attaque.' },
  copiado: { pergunta: 'Le texte a-t-il pu être simplement copié ?', nao: 'Peu importe. Il y a d’autres signes que le texte.', sim: 'Oui. Le texte est leur seul point commun, et n’importe qui peut copier un texte.' },
  tempo: { pergunta: 'Le signe a-t-il pu changer de mains avec le temps ?', nao: 'C’est peu probable. Les cas sont proches dans le temps.', sim: d => `Oui. Il y a ${d} ${d < 2 ? 'jour' : 'jours'} entre deux usages du même signe.` },
  unico: { pergunta: 'Sans le signe le plus fort, la conclusion tient-elle encore ?', nao: 'Oui. Un autre signe soutient le même lien.', sim: 'Non. Tout dépend d’un seul signe.' },
  plantado: { pergunta: 'Un fait a-t-il pu être fabriqué pour nous tromper ?', nao: 'Le Contre-espionnage n’en a signalé aucun.', sim: 'Oui. Le Contre-espionnage a signalé un de ces faits. Tant qu’il n’est pas vérifié, il ne compte pas.' },
  forca: { pergunta: 'Le lien est-il assez solide ?', nao: 'Oui.', sim: 'Pas encore. Les signes communs sont faibles.' },
  pessoa: { pergunta: 'La conclusion parle-t-elle d’une personne ?', nao: 'Non. Elle ne parle que de l’attaque.', sim: 'Oui. Ici, on ne conclut rien sur les personnes.' }
};
export const ESTADO = { sustentada: 'Tient toujours', aberta: 'Pas encore tranchée', derrubada: 'Écartée' };
export const CERTEZA = { forte: 'Certitude forte', media: 'Certitude moyenne', fraca: 'Certitude faible' };
export const CONCLUSAO = { sustentada: 'La Police scientifique d’OpenPOL a essayé de la contredire et n’a pas réussi.', aberta: 'On ne peut pas encore l’affirmer. Il manque des preuves.', derrubada: 'La Police scientifique d’OpenPOL l’a écartée. Nous n’utilisons pas ce lien.' };
export const CHANCE = ['Le plus probable', 'Probable', 'Possible'];
export const RAMO = { escola: 'écoles', clinica: 'cliniques', padaria: 'boulangeries', salao: 'salons de beauté', florista: 'fleuristes', oficina: 'ateliers', mercado: 'épiceries de quartier', professora: 'personnel enseignant', jornalista: 'journalistes', artista: 'artistes', comunidade: 'communautés', lideranca: 'responsables de quartier', enfermeira: 'personnel infirmier' };
export const QUEM = { pessoa: 'personnes en vue', grupo: 'communautés et associations', negocio: 'petits commerces', organizacao: 'écoles, cliniques et autres organisations' };
export const LARGO = 'Nous nous trompons encore trop souvent sur le type exact de lieu. C’est pourquoi la mise en garde va à un groupe plus large.';
export const PAIS = { br: 'Brésil', pt: 'Portugal', mz: 'Mozambique', ao: 'Angola', es: 'Espagne', mx: 'Mexique', ar: 'Argentine', co: 'Colombie', fr: 'France', in: 'Inde', ng: 'Nigeria', id: 'Indonésie', jp: 'Japon', ke: 'Kenya', de: 'Allemagne', ph: 'Philippines', eg: 'Égypte', us: 'États-Unis', gb: 'Royaume-Uni', cl: 'Chili', cv: 'Cap-Vert', bd: 'Bangladesh', sn: 'Sénégal' };
export const lista = l => l.length < 2 ? (l[0] ?? '') : `${l.slice(0, -1).join(', ')} et ${l.at(-1)}`;
export const AVISO = {
  titulo: (setores, crime) => `Mise en garde (${lista(setores)}) : ${NOME_CRIME[crime] ?? crime}`,
  abre: (n, crime) => `Nous avons vu la même attaque dans ${n} cas. Vous pourriez recevoir quelque chose de semblable. Voici à quoi faire attention.`,
  ressalva: 'C’est une estimation, et elle peut être fausse. Recevoir cette mise en garde ne veut pas dire que vous avez subi une attaque. OpenPOL ne demande jamais de mot de passe, de code ni d’argent.'
};
export const FATO_SUSPEITO = 'Ce récit contenait un ordre caché. Il est gardé à part jusqu’à ce que quelqu’un le vérifie.';
