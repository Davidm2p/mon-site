// Test « Quel manager êtes-vous ? » : questions et textes de l'analyse. Version 4 (17 décembre 2026).
// Ordre fixe partout : 0 = Porteur, 1 = Bâtisseur, 2 = Fédérateur. Les 3 D suivent le même ordre : 0 = Défendre, 1 = Déléguer, 2 = Déplaire.
// 9 situations donnent le profil. 3 questions vérifient si un D bloque : 0 = passe, 1 = entre les deux, 2 = bloque.
export const CLE = 'm2p-analyse';
export const RESERVATION = 'https://thecoachpilot.com/book/david-delord/echange-decouverte-30-min-m-p-coaching';
export const PROFILS = ['Porteur', 'Bâtisseur', 'Fédérateur'];
export const SLUGS = ['porteur', 'batisseur', 'federateur'];

export const QUESTIONS = [
  ["Votre direction augmente l'objectif de votre équipe. C'est définitif. À quoi consacrez-vous votre première heure ?", ["À présenter l'objectif et les échéances à l'équipe.", "À préparer le plan de travail.", "À faire le point sur la charge de chacun."]],
  ["Vous avez accepté de prendre un dossier en plus, à rendre dans deux jours. Toute l'équipe est déjà occupée. Comment faites-vous ?", ["Je désigne quelqu'un et je reporte un autre de ses dossiers.", "Je le traite moi-même.", "Je demande à l'équipe qui peut le gérer."]],
  ["Vous avez contesté une décision de votre direction. Elle est maintenue. Par quoi commencez-vous la réunion d'équipe ?", ["Par ce qui est décidé et la date d'application.", "Par la nouvelle organisation à mettre en place.", "Par un tour de table sur les réactions."]],
  ["Un collaborateur vous rend un dossier en retard, pour la troisième fois. Vous le recevez. Que décidez-vous à la fin de l'entretien ?", ["Je lui fixe une règle écrite, avec une sanction au prochain retard.", "Je l'accompagne dans la gestion de son prochain dossier.", "Je lui fais confiance pour se reprendre, maintenant qu'on en a parlé."]],
  ["Vous avez confié à un collaborateur un dossier qu'il n'a jamais traité. Vous avez une heure pour l'accompagner. À quoi consacrez-vous le plus de temps ?", ["Au résultat attendu et à la date de rendu.", "À la méthode pour le traiter.", "À ses questions et à ses inquiétudes."]],
  ["Un collaborateur demande une semaine de congé en pleine période chargée. La décision vous revient. Quel critère pèse le plus dans votre prise de décision ?", ["Le respect de la règle, la même pour tous.", "Le travail que je peux reprendre moi-même.", "L'importance de ce congé pour lui."]],
  ["Deux collaborateurs ne sont pas d'accord sur la façon de traiter un dossier. Comment décidez-vous ?", ["Je choisis la plus sûre pour tenir les délais.", "Je choisis celle que j'utiliserais moi-même.", "Je leur demande de se mettre d'accord."]],
  ["À l'entretien annuel, votre N+1 vous demande votre plus belle réussite de l'année. Que citez-vous ?", ["Un objectif tenu malgré les difficultés.", "Un dossier difficile que j'ai réglé.", "Un collaborateur que j'ai fait progresser."]],
  ["Un nouveau collaborateur arrive lundi dans votre équipe. Que privilégiez-vous dans son onboarding ?", ["Ses objectifs et les règles du service.", "Sa formation et la prise en main de ses dossiers.", "Sa rencontre avec l'équipe."]],
];
// Une question par D, posée à tout le monde. Réponses : passe, entre les deux, bloque.
export const QUESTIONS_D = [
  ["Votre direction veut un dossier pour vendredi. Vous savez que l'équipe ne peut pas le faire. Que répondez-vous ?", ["« Vendredi, ce n'est pas possible, voici pourquoi. »", "« Je regarde et je reviens vers vous. »", "« D'accord, on va s'arranger. »"]],
  ["Un collaborateur a le temps et le niveau pour reprendre un dossier que vous faites toujours vous-même. Que faites-vous ?", ["Je le lui confie, avec un point d'étape.", "Je le lui confie, et je revois tout avant l'envoi.", "Je le garde pour l'instant."]],
  ["Vous avez décidé de refuser la demande d'un collaborateur que vous appréciez. Quand le lui dites-vous ?", ["Le jour même.", "Dans la semaine.", "Quand il m'en reparle."]],
];
export const DEPARTAGE = ["Si vous ne deviez garder qu'une phrase sur vous :", ["On peut compter sur moi.", "Je sais faire avancer les dossiers.", "Avec moi, chacun se sent écouté."]];

// Un commentaire par réponse : COMMENTAIRES[question][profil]
export const COMMENTAIRES = [
  ["Quand l'objectif augmente, vous le présentez vite à l'équipe, avec les échéances. Chacun sait où il va.", "Quand l'objectif augmente, vous préparez le plan de travail. Avec vous, un chiffre devient vite du concret.", "Quand l'objectif augmente, vous regardez d'abord la charge de chacun. Vous pensez à ceux qui vont le porter."],
  ["Quand un dossier s'ajoute, vous désignez quelqu'un et vous lui faites de la place. La décision est claire.", "Quand un dossier s'ajoute, vous le traitez vous-même. On sait qu'il sera bien fait.", "Quand un dossier s'ajoute, vous demandez à l'équipe qui peut le gérer. Chacun peut dire où il en est."],
  ["Quand une décision est maintenue malgré vos arguments, vous commencez par ce qui est décidé. Votre équipe l'apprend par vous, sans détour.", "Quand une décision est maintenue malgré vos arguments, vous arrivez avec l'organisation à mettre en place. Avec vous, les choses avancent.", "Quand une décision est maintenue malgré vos arguments, vous commencez par un tour de table. Votre équipe peut dire ce qu'elle en pense."],
  ["Au troisième retard, vous posez une règle écrite. Votre collaborateur sait à quoi s'en tenir.", "Au troisième retard, vous accompagnez votre collaborateur sur son prochain dossier. Il n'est pas seul devant son travail.", "Au troisième retard, vous en parlez, puis vous faites confiance. Pour vous, la parole donnée compte."],
  ["Quand vous confiez un dossier, le résultat et la date sont clairs dès le départ. On sait ce que vous attendez.", "Quand vous confiez un dossier, vous prenez le temps d'expliquer la méthode. Vous transmettez ce que vous savez.", "Quand vous confiez un dossier, vous partez des questions de la personne. Elle peut dire ce qui l'inquiète."],
  ["Quand on vous demande un congé en période chargée, vous partez de la règle. Elle est la même pour tous.", "Quand on vous demande un congé en période chargée, vous regardez ce que vous pouvez reprendre. C'est généreux.", "Quand on vous demande un congé en période chargée, vous pensez à ce qu'il représente pour la personne."],
  ["Quand deux collaborateurs ne sont pas d'accord, vous choisissez la façon la plus sûre pour tenir les délais. Le travail repart.", "Quand deux collaborateurs ne sont pas d'accord, vous choisissez la façon que vous utiliseriez. Vous savez ce qu'elle vaut.", "Quand deux collaborateurs ne sont pas d'accord, vous leur demandez de trouver un accord. La solution devient la leur."],
  ["Votre plus belle réussite de l'année, pour vous : un objectif tenu malgré les difficultés. Votre parole tient aussi les jours difficiles.", "Votre plus belle réussite de l'année, pour vous : un dossier difficile que vous avez réglé. Vous aimez le travail bien fait.", "Votre plus belle réussite de l'année, pour vous : un collaborateur que vous avez fait progresser. On vous parle de vous, et vous pensez à lui."],
  ["Quand quelqu'un arrive, vous commencez par ses objectifs et les règles du service. Il a tout de suite des repères.", "Quand quelqu'un arrive, vous le formez et vous lui mettez ses dossiers en main. Il entre vite dans le travail.", "Quand quelqu'un arrive, vous lui faites d'abord rencontrer l'équipe. Il sait vite à qui parler."],
];
// Ordre de choix : les réponses les plus parlantes d'abord (index de question), par profil.
export const PRIORITE = [[2, 3, 8], [1, 5, 4], [2, 6, 8]];

export const TEXTES = [
  {
    titre: 'on peut compter sur vous',
    regarde: 'les engagements et le cadre',
    definition: "Le Porteur tient les engagements et le cadre. Quand une décision est prise ou une règle posée, il s'y tient, devant sa direction comme devant son équipe.",
    apporte: "Quand vous dites oui, on sait que ce sera fait. Pour votre organisation, vous êtes quelqu'un de fiable. Pour votre équipe, vous êtes un repère : elle sait ce qu'on attend d'elle.",
    d: 'Défendre',
    revers: "À force de porter les décisions des autres, on finit parfois par ne plus porter les siennes. Dire à sa direction « là, mon équipe ne pourra pas » devient difficile.",
    second: "Vous avez aussi un côté Porteur : vous tenez ce que vous annoncez.",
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
// Profil net (6 réponses sur 9 et plus), affiché seulement si le D du profil bloque : ce que le réflexe apporte, et comment le revers se voit.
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
export const NOMBREUX = [
  "Dire son désaccord à sa direction, ça demande de l'énergie. On est nombreux dans ce cas, moi le premier. J'ai longtemps été le bon soldat. J'ai obtenu les choses quand j'ai commencé à les demander.",
  "Confier un dossier qu'on maîtrise, ça demande de l'énergie. On est nombreux dans ce cas.",
  "Annoncer un refus, ça demande de l'énergie. On est nombreux dans ce cas, moi le premier. Quand j'étais manager, je me demandais pourquoi dire non était si compliqué.",
];
// Le D lié au profil, lu dans la réponse du visiteur. On parle de cette situation, jamais de ce que la personne « ne sait pas » faire.
export const SITUATION_D = [
  "Votre direction veut un dossier que l'équipe ne peut pas faire pour vendredi",
  "Un collaborateur peut reprendre un dossier que vous faites toujours vous-même",
  "Vous avez un refus à annoncer à quelqu'un que vous appréciez",
];
export const PASSE = [
  "Vous tenez vos engagements, et vous dites à votre direction ce qui ne passera pas. Les deux vont ensemble : on croit d'autant plus votre oui.",
  "Vous savez faire, et vous laissez faire. Votre équipe profite de ce que vous savez, sans dépendre de vous.",
  "Vous prenez soin du lien, et vous dites les choses quand il faut les dire. Votre équipe sait que votre écoute n'empêche pas un non.",
];
export const ENTRE = [
  "Ce n'est pas encore un oui, et pas encore un non. C'est parfois utile. C'est aussi là que la force du Porteur peut se retourner : à force de porter les décisions des autres, on porte un peu moins les siennes.",
  "Vous confiez, et vous gardez la main sur la fin. C'est parfois utile. C'est aussi là que la force du Bâtisseur peut se retourner : celui qui sait tout faire finit souvent par tout refaire.",
  "Vous le dites, et vous vous laissez un peu de temps. C'est parfois utile. C'est aussi là que la force du Fédérateur peut se retourner : à force de protéger le lien, on retarde ce qui pourrait déplaire.",
];
export const OUVRIR_PASSE = [
  "On compte sur vous pour tenir, et vous gardez votre voix. Cette façon de faire peut se transmettre. Qui, dans votre équipe, gagnerait à vous voir préparer un désaccord avec votre direction ?",
  "Vous confiez déjà. Vous pouvez aller un cran plus loin : confier aussi la décision, pas seulement le dossier. Le temps retrouvé est pour ce que vous êtes seul à pouvoir faire.",
  "Votre équipe vous fait confiance, et vous savez lui dire non. Vous pouvez vous en servir plus largement : porter la voix de votre équipe plus haut, ou aider deux services à se parler franchement.",
];
export const ESSAIS = [
  "À la prochaine demande, gardez votre oui et ajoutez une phrase : « Oui, et pour y arriver, il nous faudrait… » Puis regardez ce que ça change.",
  "Choisissez un dossier que quelqu'un aurait plaisir à prendre. Donnez-lui le résultat attendu, la date, et le jour où vous en reparlez. Puis regardez comment la personne s'en empare.",
  "Préparez une phrase pour votre prochaine réponse difficile : « C'est non pour cette fois, et voilà pourquoi. » Dites-la tranquillement. Puis regardez ce que ça change.",
];

// Code court (4 caractères) : les 9 réponses, les 3 D et le profil. Il rend l'analyse lisible sur tout appareil.
export function encoder({ r, d, main }) {
  return [...r, ...d, main].reduce((n, x) => n * 3 + x, 0).toString(36).padStart(4, '0');
}
const trits = (n, k) => Array.from({ length: k }, () => { const c = n % 3; n = (n - c) / 3; return c; }).reverse();
export function decoder(code) {
  // Ancien test (5 caractères) : les questions ont changé, on ne garde que le profil.
  if (/^[0-9a-z]{5}$/.test(code || '')) { const n = parseInt(code, 36); return n < 3 ** 14 ? { main: n % 3, ancien: true } : null; }
  if (!/^[0-9a-z]{4}$/.test(code || '')) return null;
  const n = parseInt(code, 36);
  if (n >= 3 ** 13) return null;
  const x = trits(n, 13);
  return { r: x.slice(0, 9), d: x.slice(9, 12), main: x[12] };
}

// Lecture croisée : les 9 situations regroupées en trois moments du rôle.
export const MOMENTS = [
  { titre: 'Quand la direction demande', q: [0, 1, 2], textes: [
    "Vous posez vite ce qui est décidé, pour quand, et qui s'en charge. Votre équipe n'a pas à deviner.",
    "Vous parlez concret. Quand on discute encore du principe, vous avez déjà la mise en place en tête.",
    "Vous regardez ce que la demande va changer pour les gens : la charge, les réactions, les disponibilités. Vous faites le lien entre les deux.",
  ] },
  { titre: "Quand il faut trancher dans l'équipe", q: [3, 5, 6], textes: [
    "Vous donnez des repères qui ne bougent pas : les règles, les délais. Votre équipe sait sur quoi s'appuyer.",
    "Vous tranchez à partir du travail. Vous accompagnez, vous prenez votre part, vous choisissez une méthode que vous connaissez.",
    "Vous laissez de la place. Vous écoutez, vous faites confiance, vous laissez les gens trouver leur accord.",
  ] },
  { titre: "Quand vous faites grandir quelqu'un", q: [4, 7, 8], textes: [
    "Vous commencez par la direction à prendre : le résultat, les objectifs, les règles. On avance mieux quand on sait ce qui est attendu.",
    "Vous transmettez. Vous montrez la méthode, vous mettez les dossiers en main. On apprend beaucoup à côté de quelqu'un qui fait.",
    "Vous commencez par la personne : ses questions, sa place dans l'équipe, ses progrès. Alors les gens vous disent les choses.",
  ] },
];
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
  const [dir, eq, gr] = l.map((x) => (x.length === 1 ? x[0] : -1));
  if (dir >= 0 && eq >= 0 && dir !== eq) return [`Quand la demande vient de votre direction, vous êtes plutôt ${PROFILS[dir]}. Quand il faut trancher dans l'équipe, plutôt ${PROFILS[eq]}.`, "Vous avez donc deux façons de faire. Qu'est-ce qui vous fait passer de l'une à l'autre ?"];
  if (dir >= 0 && dir === eq && gr >= 0 && gr !== dir) return [`Quand la direction demande comme quand il faut trancher, vous êtes ${PROFILS[dir]}. Et quand vous faites grandir quelqu'un, un autre réflexe arrive : ${PROFILS[gr]}.`, "Ce réflexe-là, d'où vient-il ? Et où pourrait-il vous servir ailleurs ?"];
  if (dir >= 0 && dir === eq && eq === gr) return [`Quand la direction demande, quand il faut trancher, quand vous faites grandir quelqu'un : vous êtes ${PROFILS[dir]} partout. On sait à qui on a affaire, et ça met les gens en confiance.`, "Une façon de faire aussi stable vient souvent de loin. Savez-vous d'où vient la vôtre ?"];
  return ["Votre façon de faire bouge selon les moments. Vous avez plusieurs réflexes sous la main, et vous passez de l'un à l'autre.", "Votre entourage le voit sans doute mieux que vous. Que diraient votre N+1 et votre équipe, si on leur demandait de vous décrire en un mot ? Diraient-ils le même ?"];
}

/** Construit l'analyse. r : 9 réponses, d : état des 3 D (0 passe, 1 entre les deux, 2 bloque), main : profil. Sans r, version générale du profil. */
export function construire({ r, d, main }) {
  const T = TEXTES[main];
  const bon = (t, n) => Array.isArray(t) && t.length === n && t.every((x) => [0, 1, 2].includes(x));
  const complet = bon(r, QUESTIONS.length) && bon(d, QUESTIONS_D.length);
  const a = {
    profil: PROFILS[main], titre: T.titre, apporte: [T.apporte], definition: T.definition, complet,
    d: T.d, reversTitre: 'Le revers possible de votre force', reversIntro: 'Toute force peut avoir un revers. Celui-ci a un nom, et il se repère.', reponse: '', revers: T.revers, net: '', autres: [],
    ouvrir: T.ouvrir, energie: '', essai: ESSAIS[main], phrases: PHRASES[main], enjeu: ENJEU[main], retour: RETOUR[main], bloque: true,
    dosage: '', parts: [], moments: [], contraste: [],
  };
  if (!complet) return a;

  // 1. Le profil : les 9 situations.
  const n = [0, 1, 2].map((p) => r.filter((x) => x === p).length);
  const ordre = [main, ...[0, 1, 2].filter((p) => p !== main).sort((x, y) => n[y] - n[x])];
  a.parts = ordre.map((p) => ({ nom: PROFILS[p], regarde: TEXTES[p].regarde, n: n[p] }));
  const part = (p) => (n[p] >= 3 ? 'une belle part de' : 'une touche de');
  const suite = ordre.slice(1).filter((p) => n[p]);
  a.dosage = !suite.length
    ? `Vous êtes ${PROFILS[main]}, d'un bout à l'autre : 9 situations sur 9.`
    : n[main] >= 6 ? `Vous êtes ${PROFILS[main]}, et nettement : ${n[main]} situations sur 9.`
    : `Vous êtes d'abord ${PROFILS[main]}, avec ${part(suite[0])} ${PROFILS[suite[0]]}${suite[1] === undefined ? '' : ` et ${part(suite[1]) === part(suite[0]) ? 'de' : part(suite[1])} ${PROFILS[suite[1]]}`}.`;

  // 2. Les 3 D : le revers n'est nommé que si la réponse le confirme.
  const cite = (k) => `${SITUATION_D[k]}. Votre réponse : ${QUESTIONS_D[k][1][d[k]].replace(/^([^«].*)$/, '« $1 »')}`;
  a.reponse = cite(main);
  if (d[main] === 2) {
    a.reversTitre = 'Le revers de votre force'; a.reversIntro = 'Toute force a un revers. Le vôtre a un nom, et il se repère.';
    if (n[main] >= 6) a.net = `Chez vous, ce réflexe arrive ${n[main] === 9 ? 'à chaque fois' : n[main] >= 7 ? 'presque à chaque fois' : 'souvent'}. ${NET[main]}`;
  } else if (d[main] === 1) {
    a.reversTitre = 'Le revers de votre force, par moments'; a.reversIntro = "Toute force a un revers. Chez vous, il dépend sans doute du moment, ou de la personne en face."; a.revers = ENTRE[main];
  } else {
    a.reversTitre = 'Votre force ne se retourne pas contre vous ici'; a.reversIntro = `Toute force peut avoir un revers. Pour le ${PROFILS[main]}, c'est ${T.d}. Dans cette situation, il ne vous bloque pas.`; a.passe = true; a.revers = PASSE[main]; a.ouvrir = OUVRIR_PASSE[main];
  }
  const bloques = [0, 1, 2].filter((k) => d[k] === 2);
  a.autres = bloques.filter((k) => k !== main).map((k) => ({ d: TEXTES[k].d, texte: cite(k) }));

  // 3. Le D à travailler : celui du profil s'il bloque, sinon un autre qui bloque, sinon un entre-deux.
  const rang = [main, ...[0, 1, 2].filter((k) => k !== main)];
  const cible = rang.find((k) => d[k] === 2) ?? rang.find((k) => d[k] === 1) ?? main;
  a.bloque = bloques.length > 0;
  a.essai = ESSAIS[cible]; a.phrases = PHRASES[cible]; a.enjeu = a.bloque ? ENJEU[cible] : []; a.retour = RETOUR[cible];
  if (a.bloque) a.energie = [NOMBREUX[cible], T.atouts[cible], cible === main ? '' : "C'est donc par là que je vous propose de commencer."].filter(Boolean).join(' ');

  const lectures = MOMENTS.map((m) => lire(r, m.q));
  a.moments = MOMENTS.map((m, i) => {
    const l = lectures[i];
    // La réponse citée : la plus parlante du profil dominant, dans ce moment.
    const ex = (p) => { const q = [...PRIORITE[p], ...m.q].find((x) => m.q.includes(x) && r[x] === p); return COMMENTAIRES[q][p]; };
    return l.length === 1
      ? { titre: m.titre, role: PROFILS[l[0]], texte: m.textes[l[0]], exemples: [ex(l[0])] }
      : { titre: m.titre, role: l.map((p) => PROFILS[p]).join(' et ').replace(/^(\S+) et (\S+) et /, '$1, $2 et '), texte: "Ici, vous n'avez pas un réflexe unique : d'une situation à l'autre, vous changez de priorité. Ça vous laisse du choix.", exemples: l.slice(0, 2).map(ex) };
  });
  a.contraste = contraste(lectures);
  return a;
}
