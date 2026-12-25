// How much work or money gives one vote, in French. The numbers live in conselho/marco.js (VOTO).
export default {
  lang: 'fr',
  frase: (horas, valor) => `${horas} heures de ce que vous savez faire donnent un vote, pour un an. Si vous ne pouvez pas toutes les donner, chaque tranche de ${valor} dollars compte pour une heure.`,
  razao: 'Une heure vaut ce que vaut, en moyenne, une heure de travail dans le monde.',
  primeira: horas => `Pour élire le premier Conseil, seules les personnes qui ont ${horas} heures de travail accepté votent. Les personnes qui n’arrivent à ${horas} heures qu’en ajoutant un don voteront ensuite, sur ce qui viendra après.`,
  breve: 'Vous pourrez bientôt donner de l’argent. Le travail que vous faites ici compte déjà pour le vote.',
  nunca: 'La personne qui a subi une attaque ne paie jamais.',
  doar: {
    h: 'Combien d’heures vaut votre don', rotulo: 'Heures que vous voulez donner en argent',
    da: (horas, valor) => `${horas === 1 ? '1 heure' : `${horas} heures`} : ${valor} dollars`,
    falta: horas => horas === 1 ? 'Avec 1 heure de travail de plus, vous avez un vote, pour un an.' : `Avec ${horas} heures de travail de plus, vous avez un vote, pour un an.`,
    chega: 'Cela suffit pour un vote, pour un an.', demais: 'Ce qui dépasse compte déjà pour continuer à voter.',
    colunas: ['Don', 'Compte pour', 'Il manque, pour un vote'], dolares: v => `${v} dollars`, horas: h => h === 1 ? '1 heure' : `${h} heures`, nada: 'Rien',
    lista: [
      continuar => `Plusieurs dons s’additionnent, avec votre travail. Pour continuer à voter, il faut ${continuar} heures chaque année.`,
      () => 'Un don de moins d’une heure est aussi le bienvenu, mais il ne compte pas pour le vote.',
      () => 'Les votes obtenus par des dons ne dépassent jamais un tiers. S’il y en a plus, un tirage au sort public dit lesquels comptent.',
      () => 'Donner n’apporte ni poste, ni priorité, ni deuxième vote.'] },
  conta: { abrir: 'D’où vient la valeur de l’heure', p: ['C’est notre propre calcul, approximatif. En 2025, environ 62 000 milliards de dollars sont allés aux personnes qui travaillent : 52,6 % de l’économie du monde.', 'Nous avons réparti cette somme entre 3,56 milliards de personnes qui ont un travail, à 41 heures par semaine, toute l’année. Cela donne un peu plus de 8 dollars.', 'Nous refaisons ce calcul une fois par an, sous les yeux de tous. Le changement ne touche pas les personnes qui votent déjà.'],
    fontes: [['Banque mondiale', 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'], ['OIT, part du travail dans l’économie', 'https://doi.org/10.54394/AHRT2681'], ['OIT, heures par semaine', 'https://ilostat.ilo.org/topics/working-time/']] },
  preco: 'C’est le prix du bitcoin le jour de l’envoi qui compte. Comme il varie, nous acceptons jusqu’à 10 % de moins.',
  hoje: (valor, quando, dolares) => `Au cours du ${quando}, ${dolares} dollars avec vos derniers chiffres font ${valor} bitcoin.`,
  semPreco: dolares => `Regardez dans votre portefeuille combien font ${dolares} dollars aujourd’hui. Envoyez cette somme, ou un peu plus, en terminant par vos derniers chiffres.`,
  tarefa: {
    conta: horas => horas === .5 ? 'Vaut une demi-heure.' : horas === 1 ? 'Vaut 1 heure.' : `Vaut ${horas} heures.`, combinar: 'Les heures se fixent à l’avance, avec l’équipe.', rapida: 'Met votre nom sur la liste. N’ajoute pas d’heures.',
    coluna: 'Heures', combinarCurto: 'À fixer ensemble', rapidaCurto: 'Seulement le nom sur la liste',
    p: (horas, teto) => `Ce sont des suggestions. Vous pouvez aussi proposer ce que vous savez faire : l’équipe fixe avec vous, à l’avance, le nombre d’heures que cela vaut, et quelqu’un d’autre accepte le travail rendu. Avec ${horas} heures acceptées, vous avez un vote, pour un an. Si vous répétez la même mission, ${teto} heures au maximum sont comptées.` }
};
