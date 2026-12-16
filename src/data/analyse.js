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
    regarde: 'les engagements',
    definition: "Le Pilier tient les engagements. Quand une décision est prise ou une date annoncée, il s'y tient, devant sa direction comme devant son équipe.",
    apporte: "Quand vous dites oui, on sait que ce sera fait. Pour votre organisation, vous êtes quelqu'un de fiable. Pour votre équipe, vous êtes un repère : elle sait ce qu'on attend d'elle.",
    d: 'Défendre',
    revers: "À force de porter les décisions des autres, on finit parfois par ne plus porter les siennes. Dire à sa direction « là, mon équipe ne pourra pas » devient difficile.",
    second: "Vous avez aussi un côté Pilier : vous tenez ce que vous annoncez.",
    ouvrir: "On compte déjà sur vous pour tenir. On peut aussi compter sur vous pour dire ce que vous voyez du terrain. Un « oui, et voici ce qu'il nous faut » garde toute la valeur de votre parole. Il donne en plus à votre direction une information qu'elle n'a pas.",
    atouts: ["", "Quand on a donné sa parole, on a envie de garder le dossier près de soi. Le confier avec une date claire, c'est une autre façon de la tenir.", "Vous avez un atout : votre parole est fiable. Un non clair de votre part, on peut aussi s'appuyer dessus."],
  },
  {
    titre: 'avec vous, ça avance',
    regarde: 'le travail à faire',
    definition: "Le Bâtisseur regarde d'abord le travail à faire. Quand un dossier coince, il s'y met lui-même et il trouve comment le faire avancer.",
    apporte: "Vous savez faire, et vous faites bien. Pour votre organisation, c'est la garantie d'un travail bien fait. Pour votre équipe, vous êtes celui ou celle qui connaît le métier, et qu'on vient voir quand on bloque.",
    d: 'Déléguer',
    revers: "Celui qui sait tout faire finit souvent par tout faire. Confier un dossier à un collaborateur, sans le reprendre en cours de route, devient difficile.",
    second: "Vous avez aussi un côté Bâtisseur : vous mettez volontiers la main à la pâte.",
    ouvrir: "On compte déjà sur vous pour bien faire. Vous pouvez aussi faire grandir. Ce que vous savez, quelqu'un dans votre équipe a peut-être envie de l'apprendre. Et un dossier confié, c'est du temps retrouvé pour ce que vous êtes seul à pouvoir faire.",
    atouts: ["Vous avez un atout : vous connaissez le terrain, et vos arguments sont concrets.", "Quand on fait bien quelque chose, c'est normal d'avoir envie de le garder. Le confier, c'est aussi une belle façon de transmettre ce que vous savez.", "Vous avez un atout : vous connaissez le travail. Vos remarques partent du concret, et ça aide à les entendre."],
  },
  {
    titre: 'avec vous, on se sent écouté',
    regarde: 'les personnes',
    definition: "Le Fédérateur regarde d'abord les personnes. Avant de lancer un projet, il regarde la charge de chacun et il prend le temps d'écouter.",
    apporte: "Vous remarquez quand quelqu'un est débordé. Pour votre organisation, c'est une équipe où l'on travaille bien ensemble. Pour votre équipe, vous êtes quelqu'un à qui on peut parler.",
    d: 'Déplaire',
    revers: "À force de protéger le lien, on finit parfois par sacrifier le cadre. Dire non à un collaborateur, ou le recadrer, devient difficile.",
    second: "Vous avez aussi un côté Fédérateur : vous pensez à ceux qui travaillent avec vous.",
    ouvrir: "On vous fait déjà confiance. Cette confiance vous permet aussi de dire un non, ou une chose difficile à entendre. Votre équipe y gagne un cadre clair, posé par quelqu'un qui l'écoute.",
    atouts: ["Vous avez un atout : vous savez ce que vit votre équipe, et votre direction a besoin de l'entendre.", "Vous faites attention à la charge de chacun. Et parfois, un dossier confié est une marque de confiance que quelqu'un attend.", "Vous avez un atout : les gens savent que vous les respectez. Un non de votre part s'entend mieux."],
  },
];
// Profil net (8 réponses sur 12 et plus) : ce que le réflexe apporte, et comment le revers se voit.
export const NET = [
  "C'est ce qui vous rend si fiable. C'est aussi comme ça qu'on dit oui avant d'avoir regardé ce que ça demande à l'équipe.",
  "C'est ce qui vous rend si efficace. C'est aussi comme ça qu'un dossier arrive sur votre bureau sans que personne vous l'ait demandé.",
  "C'est ce qui donne envie de vous parler. C'est aussi comme ça qu'on répond « on verra », alors que la réponse est non.",
];
// L'enjeu : la même situation dans un an, si rien ne bouge. Affiché à l'écran seulement, jamais dans le PDF.
export const ENJEU = [
  ["L'objectif a encore monté, et vous avez encore dit oui. Votre équipe ne vous demande plus de la défendre. Elle a cessé d'y croire. Quelqu'un sur qui vous comptiez est parti.", "Et à votre entretien annuel, après tout ce que vous avez porté, on vous dit qu'il vous manque du leadership."],
  ["C'est toujours vous qu'on appelle, et vos soirées y passent. Votre équipe attend vos corrections. Celui qui voulait apprendre est parti apprendre ailleurs.", "Puis le poste du dessus se libère. On ne vous le propose pas : là où vous êtes, personne ne peut vous remplacer."],
  ["Le recadrage attend toujours, et toute l'équipe l'a vu. Ceux qui travaillent bien compensent pour les autres, puis ils se lassent. Le plus solide est parti.", "Et le jour où vous dites enfin non, on vous répond : « Pourquoi maintenant ? »"],
];
// Fin de page : quand la pression remonte, ce que le réflexe fait revenir.
export const RETOUR = ['on dit oui', 'on reprend le dossier', 'on répond « on verra »'];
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

// Code court (5 caractères) : les 12 réponses, la question 13 et le profil. Il rend l'analyse lisible sur tout appareil.
export function encoder({ r, d, main }) {
  return [...r, d, main].reduce((n, x) => n * 3 + x, 0).toString(36).padStart(5, '0');
}
export function decoder(code) {
  if (!/^[0-9a-z]{5}$/.test(code || '')) return null;
  let n = parseInt(code, 36);
  if (n >= 3 ** 14) return null;
  const x = Array.from({ length: 14 }, () => { const c = n % 3; n = (n - c) / 3; return c; }).reverse();
  return { r: x.slice(0, 12), d: x[12], main: x[13] };
}

// Lecture croisée : les 12 situations regroupées en trois moments du rôle.
export const MOMENTS = [
  { titre: 'Face à votre direction', court: 'devant votre direction', q: [0, 2, 9, 11], textes: [
    "Votre direction sait vite où elle en est avec vous : vous confirmez, vous annoncez, vous tenez. Dans un comité, c'est précieux. Et le jour où vous posez une condition, on l'écoute d'autant plus.",
    "Vous parlez concret. Quand on discute encore du principe, vous avez déjà la mise en place en tête. Votre direction repart avec un plan, pas seulement avec un accord.",
    "Vous apportez ce que votre direction voit moins bien de sa place : la charge, les réactions, ce qu'une décision va changer pour les gens. Vous faites le lien entre les deux.",
  ] },
  { titre: 'Avec votre équipe', court: 'avec votre équipe', q: [3, 4, 5, 6, 7], textes: [
    "Vous donnez des repères qui ne bougent pas : les dates, les règles, l'objectif. Quand tout s'accélère, votre équipe sait sur quoi s'appuyer.",
    "Vous êtes avec eux dans le travail. Vous montrez, vous prenez votre part, vous trouvez une méthode. On apprend beaucoup à côté de quelqu'un qui fait.",
    "Vous laissez de la place. Vous demandez, vous réunissez, vous faites confiance. Alors les gens vous disent les choses, et ça, aucun tableau de bord ne vous le donnera.",
  ] },
  { titre: 'Quand il faut aller vite', court: "dans l'urgence", q: [1, 8, 10], textes: [
    "Vous cherchez d'abord un appui solide : ce qu'on attend, pour quand, et qui décide. Vous évitez à tout le monde de courir dans la mauvaise direction.",
    "Vous avancez. Vous traitez, vous apprenez, vous trouvez. Les jours de bousculade, on est content que vous soyez là.",
    "Vous cherchez qui est disponible, qui sait, qui a un avis. Même pressé, vous pensez à plusieurs.",
  ] },
];
export const ARTICLES = ['les engagements pris', 'le travail à faire', 'les personnes'];
export const PHRASES = [
  ["« Oui, et pour y arriver, il nous faudrait… »", "« Je peux vous le rendre vendredi. Pour mercredi, il faut décaler autre chose. »", "« Avant qu'on décide, je voudrais vous dire ce que je vois du terrain. »"],
  ["« Voilà le résultat que j'attends. La méthode, c'est toi qui choisis. »", "« On en reparle jeudi. D'ici là, c'est toi qui as la main. »", "« Et toi, qu'est-ce que tu proposes ? »"],
  ["« C'est non pour cette fois, et voilà pourquoi. »", "« J'ai quelque chose à te dire, et je préfère te le dire directement. »", "« La décision est prise. Je vais t'expliquer ce qu'elle change pour toi. »"],
];

/** Profil dominant d'un moment, ou les profils à égalité. */
function lire(r, qs) {
  const n = [0, 1, 2].map((p) => qs.filter((q) => r[q] === p).length);
  const m = Math.max(...n);
  return [0, 1, 2].filter((p) => n[p] === m);
}
function contraste(l) {
  const [dir, eq, vite] = l.map((x) => (x.length === 1 ? x[0] : -1));
  if (dir >= 0 && eq >= 0 && dir !== eq) return [`Vous n'êtes pas tout à fait le même manager selon la pièce où vous entrez. Devant votre direction, vous êtes plutôt ${PROFILS[dir]}. Avec votre équipe, plutôt ${PROFILS[eq]}.`, "Votre équipe connaît donc une facette de vous que votre direction voit peut-être moins, et l'inverse est vrai aussi. Que se passerait-il si chacune voyait les deux ?"];
  if (dir >= 0 && dir === eq && vite >= 0 && vite !== dir) return [`Devant votre direction comme avec votre équipe, vous êtes ${PROFILS[dir]}. Et quand il faut aller vite, un autre réflexe arrive : ${PROFILS[vite]}.`, "C'est intéressant, parce que l'urgence laisse peu de temps pour choisir. Ce réflexe-là, depuis quand l'avez-vous ?"];
  if (dir >= 0 && dir === eq && eq === vite) return [`Devant votre direction, avec votre équipe, dans l'urgence : vous êtes ${PROFILS[dir]} partout. On sait à qui on a affaire, et ça met les gens en confiance.`, "Une façon de faire aussi stable vient souvent de loin. Savez-vous d'où vient la vôtre ?"];
  return ["Votre façon de faire bouge selon les moments. Vous avez plusieurs réflexes sous la main, et vous passez de l'un à l'autre.", "Votre entourage le voit sans doute mieux que vous. Que diraient votre N+1 et votre équipe, si on leur demandait de vous décrire en un mot ? Diraient-ils le même ?"];
}

/** Construit l'analyse. r : 12 réponses (0, 1 ou 2), d : question 13, main : profil principal. Sans r, version générale du profil. */
export function construire({ r, d, main }) {
  const T = TEXTES[main];
  const complet = Array.isArray(r) && r.length === QUESTIONS.length && r.every((x) => [0, 1, 2].includes(x));
  const energie = complet && [0, 1, 2].includes(d);
  const dd = energie ? d : main;
  const a = { profil: PROFILS[main], titre: T.titre, apporte: [T.apporte], definition: T.definition, d: T.d, revers: T.revers, net: '', retour: RETOUR[main], enjeu: ENJEU[main], ouvrir: T.ouvrir, dosage: '', parts: [], moments: [], contraste: [], energie: '', essai: ESSAIS[dd], phrases: PHRASES[dd], complet };
  if (!complet) return a;
  const n = [0, 1, 2].map((p) => r.filter((x) => x === p).length);
  const ordre = [main, ...[0, 1, 2].filter((p) => p !== main).sort((x, y) => n[y] - n[x])];
  a.parts = ordre.map((p) => ({ nom: PROFILS[p], regarde: TEXTES[p].regarde, n: n[p] }));
  const part = (p) => (n[p] >= 3 ? 'une belle part de' : 'une touche de');
  const autres = ordre.slice(1).filter((p) => n[p]);
  a.dosage = !autres.length
    ? `Vous êtes ${PROFILS[main]}, d'un bout à l'autre du test : 12 réponses sur 12.`
    : n[main] >= 8 ? `Vous êtes ${PROFILS[main]}, et nettement : ${n[main]} réponses sur 12.`
    : `Vous êtes d'abord ${PROFILS[main]}, avec ${part(autres[0])} ${PROFILS[autres[0]]}${autres[1] === undefined ? '' : ` et ${part(autres[1]) === part(autres[0]) ? 'de' : part(autres[1])} ${PROFILS[autres[1]]}`}.`;
  if (n[main] >= 8) a.net = `Chez vous, ce réflexe arrive ${n[main] === 12 ? 'à chaque fois' : n[main] >= 10 ? 'presque à chaque fois' : 'souvent'}. ${NET[main]}`;
  const lectures = MOMENTS.map((m) => lire(r, m.q));
  a.moments = MOMENTS.map((m, i) => {
    const l = lectures[i];
    // La réponse citée : la plus parlante du profil dominant, dans ce moment.
    const cite = (p) => { const q = [...PRIORITE[p], ...m.q].find((x) => m.q.includes(x) && r[x] === p); return COMMENTAIRES[q][p]; };
    return l.length === 1
      ? { titre: m.titre, role: PROFILS[l[0]], texte: m.textes[l[0]], exemples: [cite(l[0])] }
      : { titre: m.titre, role: l.map((p) => PROFILS[p]).join(' et ').replace(/^(\S+) et (\S+) et /, '$1, $2 et '), texte: `Ici, vous n'avez pas un réflexe unique : selon la situation, vous regardez d'abord ${l.map((p) => ARTICLES[p]).join(' ou ').replace(/^(.+?) ou (.+?) ou /, '$1, $2 ou ')}. Ça vous laisse du choix.`, exemples: l.slice(0, 2).map(cite) };
  });
  a.contraste = contraste(lectures);
  if (energie) a.energie = [ENERGIE[d], T.atouts[d], d === main ? '' : "C'est donc par là que je vous propose de commencer."].filter(Boolean).join(' ');
  return a;
}
