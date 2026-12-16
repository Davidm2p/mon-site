// Essai du nouveau parcours « Quel manager êtes-vous ? » : questions et textes de l'analyse.
// Ordre fixe partout : 0 = Pilier, 1 = Bâtisseur, 2 = Fédérateur. Question 13 : 0 = Défendre, 1 = Déléguer, 2 = Déplaire.
export const CLE = 'm2p-analyse';
export const RESERVATION = 'https://thecoachpilot.com/book/david-delord/echange-decouverte-30-min-m-p-coaching';
export const PROFILS = ['Pilier', 'Bâtisseur', 'Fédérateur'];
export const SLUGS = ['pilier', 'batisseur', 'federateur'];

export const QUESTIONS = [
  ["Votre direction relève l'objectif de votre équipe.", ["Je confirme l'objectif à ma direction.", "Je prépare le plan de travail.", "Je fais le point sur la charge de chacun."]],
  ["Un dossier arrive, à rendre sous deux jours.", ["J'accepte le délai.", "Je traite le dossier moi-même.", "Je demande qui est disponible."]],
  ["Votre N+1 prend une décision que vous ne partagez pas.", ["Je l'annonce telle quelle à l'équipe.", "J'organise sa mise en place.", "J'adapte l'annonce à l'équipe."]],
  ["Un collaborateur rend son travail en retard pour la troisième fois.", ["Je réorganise le service pour tenir la date.", "Je termine une partie du travail.", "Je lui laisse un délai de plus."]],
  ["Vous confiez un dossier que vous connaissez bien.", ["Je rappelle la date promise à la direction.", "Je montre comment je fais.", "Je demande à la personne si elle a le temps."]],
  ["Un collaborateur demande un congé en période chargée.", ["Je vérifie la règle de l'entreprise.", "Je regarde si je peux prendre son travail.", "J'accepte, puis je cherche une solution."]],
  ["Deux collaborateurs s'opposent sur une méthode.", ["Je rappelle ce que la direction attend.", "Je choisis la méthode.", "Je les réunis pour en parler."]],
  ["Un collaborateur est absent deux semaines.", ["Je maintiens les délais annoncés.", "Je prends une partie de ses dossiers.", "Je demande à l'équipe comment les répartir."]],
  ["Un nouvel outil est imposé à votre service, et vous ne le connaissez pas.", ["Je demande à ma direction ce qu'elle attend, et pour quand.", "J'apprends à m'en servir de mon côté.", "Je demande à l'équipe qui le connaît déjà."]],
  ["À l'entretien annuel, votre N+1 vous demande : « De quoi avez-vous besoin pour l'an prochain ? »", ["« De priorités claires. »", "« De temps pour mes dossiers. »", "« De renfort dans l'équipe. »"]],
  ["Un client attend une réponse avant ce soir. Votre N+1 est injoignable, et vous ne savez pas si vous pouvez décider seul.", ["Je dis au client que j'attends l'accord de mon N+1.", "Je traite la demande, puis j'informe mon N+1.", "J'en parle avec l'équipe avant de répondre."]],
  ["Votre direction présente un projet qui va changer le travail de votre équipe. Elle vous demande : « Qu'en pensez-vous ? »", ["« C'est d'accord, on le fera. »", "« Voici comment je m'y prendrais. »", "« Je voudrais d'abord en parler à l'équipe. »"]],
];
export const QUESTION_13 = ["Quand la pression monte, qu'est-ce qui vous demande le plus d'énergie ?", ["Dire que je ne suis pas d'accord.", "Confier un dossier à quelqu'un.", "Annoncer un refus ou faire un recadrage."]];
export const DEPARTAGE = ["Si vous ne deviez garder qu'une phrase sur vous :", ["On peut compter sur moi.", "Je sais faire avancer les dossiers.", "Avec moi, chacun se sent écouté."]];

// Un commentaire par réponse : COMMENTAIRES[question][profil]
export const COMMENTAIRES = [
  ["Quand l'objectif monte, vous répondez présent, et votre direction peut avancer.", "Quand l'objectif monte, vous préparez déjà le plan de travail. Avec vous, un chiffre devient vite du concret.", "Quand l'objectif monte, vous regardez d'abord la charge de chacun. Vous pensez à ceux qui vont le porter."],
  ["Quand un dossier arrive au dernier moment, vous acceptez le délai. On sait vers qui se tourner.", "Quand un dossier arrive au dernier moment, vous le prenez en main. On sait qu'il sera bien traité.", "Quand un dossier arrive au dernier moment, vous demandez qui est disponible. Chacun peut dire où il en est."],
  ["Quand une décision tombe, votre équipe l'apprend par vous, sans détour.", "Quand une décision tombe, vous cherchez comment l'organiser. Avec vous, les choses avancent.", "Quand une décision tombe, vous cherchez les bons mots pour votre équipe. Vous pensez à la façon dont elle sera reçue."],
  ["Quand un travail prend du retard, vous réorganisez le service, et la date est tenue.", "Quand un collaborateur prend du retard, vous l'aidez à finir. Il n'est pas seul devant son travail.", "Quand un collaborateur prend du retard, vous lui laissez une chance de plus. Vous faites confiance."],
  ["Quand vous confiez un dossier, la date est claire dès le départ. Chacun sait où il va.", "Quand vous confiez un dossier, vous montrez comment vous faites. Vous transmettez ce que vous savez.", "Quand vous confiez un dossier, vous demandez à la personne si elle a le temps. C'est simple, et ça compte."],
  ["Quand on vous demande un congé en période chargée, vous vérifiez la règle. Elle est la même pour tous.", "Quand on vous demande un congé en période chargée, vous regardez si vous pouvez prendre le relais. C'est généreux.", "Quand on vous demande un congé en période chargée, vous dites oui, puis vous trouvez une solution. Vous savez ce que représente un jour de repos."],
  ["Quand deux collaborateurs s'opposent, vous rappelez l'objectif commun. On repart dans le même sens.", "Quand deux collaborateurs s'opposent, vous choisissez une méthode. Le travail peut reprendre.", "Quand deux collaborateurs s'opposent, vous les réunissez pour en parler. Chacun a sa place autour de la table."],
  ["Quand il manque quelqu'un, vous tenez les délais annoncés. Votre parole tient aussi les jours difficiles.", "Quand un collaborateur est absent, vous prenez une partie de ses dossiers. Vous donnez de votre personne.", "Quand un collaborateur est absent, vous décidez avec l'équipe comment s'organiser. Chacun a son mot à dire."],
  ["Quand un nouvel outil arrive, vous demandez d'abord ce qu'on en attend. Vous partez dans la bonne direction.", "Quand un nouvel outil arrive, vous apprenez à vous en servir. Vous aimez comprendre par vous-même.", "Quand un nouvel outil arrive, vous demandez qui le connaît déjà. Vous faites de la place à ce que savent les autres."],
  ["Votre N+1 vous demande de quoi vous avez besoin, et vous répondez : « De priorités claires. » Vous voulez viser juste.", "Votre N+1 vous demande de quoi vous avez besoin, et vous répondez : « De temps pour mes dossiers. » Vous aimez le travail bien fait.", "Votre N+1 vous demande de quoi vous avez besoin, et vous répondez : « De renfort dans l'équipe. » On vous parle de vous, et vous pensez à eux."],
  ["Quand un client attend et que la décision ne dépend pas que de vous, vous le lui dites. Il sait à quoi s'en tenir.", "Quand un client attend, vous vous occupez de sa demande. Il a sa réponse à temps.", "Quand un client attend, vous en parlez avec l'équipe avant de répondre. Vous savez qu'on voit mieux à plusieurs."],
  ["Quand votre direction présente un projet, vous dites : « C'est d'accord, on le fera. » Et elle sait que ce sera fait.", "Quand votre direction présente un projet, vous dites : « Voici comment je m'y prendrais. » Vous le rendez concret.", "Quand votre direction présente un projet, vous voulez d'abord en parler à l'équipe. Elle compte pour vous."],
];
// Ordre de choix : les réponses les plus parlantes d'abord (index de question), par profil.
export const PRIORITE = [[11, 1, 7, 0, 9], [7, 4, 0, 9, 11], [9, 4, 6, 0, 11]];

export const TEXTES = [
  {
    titre: 'on peut compter sur vous',
    apporte: "Quand vous dites oui, on sait que ce sera fait. Votre direction peut avancer, et votre équipe sait où elle va.",
    second: "Vous avez aussi un côté Pilier : vous tenez ce que vous annoncez.",
    ouvrir: "On compte déjà sur vous pour tenir. On peut aussi compter sur vous pour dire ce que vous voyez du terrain. Un « oui, et voici ce qu'il nous faut » garde toute la valeur de votre parole. Il donne en plus à votre direction une information qu'elle n'a pas.",
    atouts: ["", "Quand on a donné sa parole, on a envie de garder le dossier près de soi. Le confier avec une date claire, c'est une autre façon de la tenir.", "Vous avez un atout : votre parole est fiable. Un non clair de votre part, on peut aussi s'appuyer dessus."],
  },
  {
    titre: 'avec vous, ça avance',
    apporte: "Vous savez faire, et vous faites bien. Quand un dossier coince, on pense à vous. Vous passez vite de l'idée au concret.",
    second: "Vous avez aussi un côté Bâtisseur : vous mettez volontiers la main à la pâte.",
    ouvrir: "On compte déjà sur vous pour bien faire. Vous pouvez aussi faire grandir. Ce que vous savez, quelqu'un dans votre équipe a peut-être envie de l'apprendre. Et un dossier confié, c'est du temps retrouvé pour ce que vous êtes seul à pouvoir faire.",
    atouts: ["Vous avez un atout : vous connaissez le terrain, et vos arguments sont concrets.", "Quand on fait bien quelque chose, c'est normal d'avoir envie de le garder. Le confier, c'est aussi une belle façon de transmettre ce que vous savez.", "Vous avez un atout : vous connaissez le travail. Vos remarques partent du concret, et ça aide à les entendre."],
  },
  {
    titre: 'avec vous, on se sent écouté',
    apporte: "Avec vous, les gens peuvent parler. Vous remarquez quand quelqu'un est débordé, et vous donnez envie de travailler ensemble.",
    second: "Vous avez aussi un côté Fédérateur : vous pensez à ceux qui travaillent avec vous.",
    ouvrir: "On vous fait déjà confiance. Cette confiance vous permet aussi de dire un non, ou une chose difficile à entendre. Votre équipe y gagne un cadre clair, posé par quelqu'un qui l'écoute.",
    atouts: ["Vous avez un atout : vous savez ce que vit votre équipe, et votre direction a besoin de l'entendre.", "Vous faites attention à la charge de chacun. Et parfois, un dossier confié est une marque de confiance que quelqu'un attend.", "Vous avez un atout : les gens savent que vous les respectez. Un non de votre part s'entend mieux."],
  },
];
export const RECRUTEUR = "Quand je recrutais, j'étais toujours content de rencontrer quelqu'un comme ça. Aucun CV ne le montre vraiment.";
export const ENERGIE = [
  "Vous avez répondu que dire votre désaccord vous demande de l'énergie. On est nombreux dans ce cas, moi le premier. J'ai longtemps été le bon soldat. J'ai obtenu les choses quand j'ai commencé à les demander.",
  "Vous avez répondu que confier un dossier vous demande de l'énergie. On est nombreux dans ce cas.",
  "Vous avez répondu qu'un refus ou un recadrage vous demande de l'énergie. On est nombreux dans ce cas, moi le premier. Quand j'étais manager, je me demandais pourquoi dire non était si compliqué.",
];
export const ESSAIS = [
  "À la prochaine demande, gardez votre oui et ajoutez une phrase : « Oui, et pour y arriver, il nous faudrait… » Puis regardez ce que ça change.",
  "Choisissez un dossier que quelqu'un aurait plaisir à prendre. Donnez-lui le résultat attendu, la date, et le jour où vous en reparlez. Puis regardez comment la personne s'en empare.",
  "Préparez une phrase pour votre prochaine réponse difficile : « C'est non pour cette fois, et voilà pourquoi. » Dites-la tranquillement. Puis regardez ce que ça change.",
];

/** Construit l'analyse. r : 12 réponses (0, 1 ou 2), d : question 13, main : profil principal. Sans r, version générale du profil. */
export function construire({ r, d, main }) {
  const T = TEXTES[main];
  const complet = Array.isArray(r) && r.length === QUESTIONS.length && r.every((x) => [0, 1, 2].includes(x));
  const energie = complet && [0, 1, 2].includes(d);
  const a = { profil: PROFILS[main], titre: T.titre, apporte: `${T.apporte} ${RECRUTEUR}`, ouvrir: T.ouvrir, dosage: '', parts: [], facon: [], energie: '', essai: ESSAIS[energie ? d : main], complet };
  if (!complet) return a;
  const n = [0, 1, 2].map((p) => r.filter((x) => x === p).length);
  const ordre = [main, ...[0, 1, 2].filter((p) => p !== main).sort((x, y) => n[y] - n[x])];
  a.parts = ordre.map((p) => ({ nom: PROFILS[p], n: n[p] }));
  const part = (p) => (n[p] >= 3 ? 'une belle part de' : 'une touche de');
  const autres = ordre.slice(1).filter((p) => n[p]);
  a.dosage = !autres.length
    ? `Vous êtes ${PROFILS[main]}, d'un bout à l'autre du test.`
    : `Vous êtes d'abord ${PROFILS[main]}, avec ${part(autres[0])} ${PROFILS[autres[0]]}${autres[1] === undefined ? '' : ` et ${part(autres[1]) === part(autres[0]) ? 'de' : part(autres[1])} ${PROFILS[autres[1]]}`}.`;
  const pris = new Set();
  const prendre = (p) => {
    const q = [...PRIORITE[p], ...QUESTIONS.keys()].find((i) => r[i] === p && !pris.has(i));
    if (q === undefined) return null;
    pris.add(q);
    return COMMENTAIRES[q][p];
  };
  const [, s, t] = ordre;
  if (n[s] > n[t] && n[s] > 0) a.facon.push(`${TEXTES[s].second} ${prendre(s)}`);
  else if (n[s]) a.facon.push(prendre(s));
  if (n[t]) a.facon.push(`Et il y a une réponse que j'aime beaucoup. ${prendre(t)}`);
  while (a.facon.length < 2) a.facon.push(prendre(main));
  if (energie) a.energie = [ENERGIE[d], T.atouts[d]].filter(Boolean).join(' ');
  return a;
}
