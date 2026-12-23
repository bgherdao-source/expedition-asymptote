/* 4UAA1 : statistique descriptive (univers enquête). verif() refait le calcul par un autre chemin. */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, n, fr, rac, bloc, choix, multi, valeurs, arr, distincts, pgcd } = O;
const XB = '<i>x̄</i>', SIG = 'σ';
const de = w => /^[aeiouéè]/i.test(w) ? 'd\'' : 'de ';
const somme = l => l.reduce((s, v) => s + v, 0);
const prod = (x, e) => somme(x.map((v, i) => v * e[i]));
const liste = (x, e) => x.flatMap((v, i) => Array(e[i]).fill(v));
const tri = l => l.slice().sort((a, b) => a - b);
const med = l => { const t = tri(l), N = t.length; return N % 2 ? t[(N - 1) / 2] : (t[N / 2 - 1] + t[N / 2]) / 2; };
const quart = (l, p) => tri(l)[Math.ceil(p * l.length - 1e-9) - 1];
const moy = l => somme(l) / l.length;
const vari = l => somme(l.map(v => (v - moy(l)) ** 2)) / l.length;
const proche = (a, b) => Math.abs(a - b) < 1e-6;
const dec = v => [Math.round(v * 100), 100];
const L = v => v.map(n).join(' ; ');
const effs = (k, a, b) => Array.from({ length: k }, () => ent(a, b));
/* effectifs de total donné, tous non nuls */
const parts = (k, total) => { const e = Array(k).fill(1); for (let i = k; i < total; i++) e[ent(0, k - 1)]++; return e; };
const CTX = [['livres lus cet été', 'élèves'], ['séances de sport par semaine', 'élèves'], ['animaux à la maison', 'familles'], ['retards ce mois-ci', 'trains'], ['appels reçus', 'soirs'], ['frères et sœurs', 'élèves'], ['cafés bus par jour', 'témoins'], ['parapluies oubliés', 'bus']];
const tabEff = (x, e, nom = '<i>x</i><sub>i</sub>') => valeurs(nom, x, '<i>n</i><sub>i</sub>', e);

/* ---------- 1. Vocabulaire et tableaux ---------- */
const QUALI = ['la couleur des yeux', 'le moyen de transport', 'le numéro de maillot', 'le code postal', 'la nationalité', 'le genre de film préféré', 'le numéro de la ligne de bus', 'la commune habitée'];
const DISC = ['le nombre de frères et sœurs', 'le nombre de livres lus', 'la pointure', 'le nombre de SMS envoyés', 'le nombre d\'animaux', 'le nombre d\'absences', 'le nombre de pièces du logement'];
const CONT = ['la taille', 'la masse d\'un colis', 'la durée d\'un trajet', 'la température à midi', 'la vitesse d\'une voiture', 'la quantité de pluie tombée', 'le temps d\'attente au guichet'];
const TYPES = [QUALI, DISC, CONT], NT = ['qualitatif', 'discret', 'continu'];
const typeDe = c => TYPES.findIndex(l => l.includes(c));
const s1 = [
() => { const t = ent(0, 2), bon = un(TYPES[t]), faux = mel(TYPES.filter((_, i) => i !== t).flat()).slice(0, 3);
  return { ...choix(bon, faux), q: `Hulotte trie ses fiches. Quel caractère est <b>${['qualitatif', 'quantitatif discret', 'quantitatif continu'][t]}</b> ?`,
    aide: `Demande-toi : la réponse est-elle un mot (ou un code), un comptage, ou une mesure ? Attention : un nombre n'est pas toujours une quantité.`,
    expl: `« ${bon} » est ${['qualitatif : on ne peut pas faire la moyenne de ses modalités', 'quantitatif discret : on compte des valeurs isolées', 'quantitatif continu : on mesure, toutes les valeurs d\'un intervalle sont possibles'][t]}.`, verif: () => typeDe(bon) === t && faux.every(f => typeDe(f) !== t) }; },
() => { const l = mel([un(QUALI), un(DISC), un(CONT), un(mel([...QUALI, ...DISC, ...CONT]).slice(0, 1))]).filter((v, i, a) => a.indexOf(v) === i);
  return { type: 'bascule', opts: ['qualitatif', 'discret', 'continu'], rows: l.map(c => ({ l: c, ok: typeDe(c) })), q: `Classe chaque caractère du dossier.`,
    aide: `Qualitatif : pas une quantité. Discret : on compte. Continu : on mesure.`, expl: l.map(c => `${c} : ${NT[typeDe(c)]}`).join('<br>'), verif: () => l.every(c => TYPES[typeDe(c)].includes(c)) }; },
() => { const N = un([300, 450, 620, 800, 1200]), k = un([30, 40, 50, 60, 80]), sujet = un(['le moyen de transport', 'le nombre d\'heures de sommeil', 'la durée du trajet', 'le nombre de livres lus']), cas = ent(0, 2);
  const lib = [`les ${n(N)} élèves de l'école`, `les ${k} élèves interrogés`, sujet, `un élève de l'école`];
  return { ...choix(lib[cas], lib.filter((_, i) => i !== cas)), q: `Pour étudier ${sujet}, Hulotte interroge ${k} des ${n(N)} élèves d'une école. Qu'est ${['la <b>population</b>', 'l\'<b>échantillon</b>', 'le <b>caractère</b>'][cas]} ?`,
    aide: `La population est tout l'ensemble étudié, l'échantillon la partie observée, le caractère la propriété qu'on relève.`,
    expl: `Population : ${lib[0]}. Échantillon : ${lib[1]}. Caractère : ${sujet}. Individu : un élève.`, verif: () => k < N && lib[cas].includes(cas === 0 ? n(N) : cas === 1 ? String(k) : sujet) }; },
() => { const [obj, pers] = un(CTX), N = un([20, 25, 40, 50]), e = parts(4, N), x = [0, 1, 2, 3], i = ent(0, 3);
  return { type: 'nombre', ok: [e[i] * 100, N], apres: '%', q: `Relevé de ${N} ${pers} : nombre ${de(obj)}${obj}.${tabEff(x, e)}Quelle est la <b>fréquence</b> (en %) de la valeur ${i} ?`,
    aide: `Commence par l'effectif total, puis compare l'effectif de la valeur ${i} à ce total.`,
    expl: `${XB.slice(0, 0)}<i>N</i> = ${e.join(' + ')} = ${N}. Fréquence : ${fr(e[i], N)} = ${n(100 * e[i] / N)} %.`, verif: () => proche(liste(x, e).filter(v => v === i).length / liste(x, e).length * 100, e[i] * 100 / N) }; },
() => { const [obj, pers] = un(CTX), x = [0, 1, 2, 3, 4], e = effs(5, 2, 9), k = ent(1, 3), sens = ent(0, 2), l = liste(x, e);
  const f = [v => v <= k, v => v > k, v => v >= k][sens], r = l.filter(f).length;
  return { type: 'nombre', ok: [r, 1], apres: pers, q: `Nombre ${de(obj)}${obj} :${tabEff(x, e)}Combien ${de(pers)}${pers} ont une valeur <b>${['au plus égale à', 'strictement supérieure à', 'au moins égale à'][sens]} ${k}</b> ?`,
    aide: `Repère d'abord quelles colonnes conviennent (la valeur ${k} est-elle comprise ?), puis additionne leurs effectifs.`,
    expl: x.filter(f).length > 1 ? `${x.filter(f).map(v => e[v]).join(' + ')} = ${r}.` : `Seule la colonne ${x.filter(f)[0]} convient : ${r}.`, verif: () => somme(e.filter((_, i) => f(x[i]))) === r }; },
() => { const [obj, pers] = un(CTX), N = un([20, 40, 50, 80]), pct = un([10, 15, 20, 25, 30, 35, 40].filter(p => p * N % 100 === 0)), cache = pct * N / 100, a = ent(2, Math.max(2, Math.floor((N - cache) / 3))), b = ent(2, Math.max(2, Math.floor((N - cache) / 3))), c = N - cache - a - b;
  return { type: 'nombre', ok: [cache, 1], q: `La pluie a effacé une case (nombre ${de(obj)}${obj}, ${N} ${pers} en tout).<table class="val-t"><tr><th><i>x</i><sub>i</sub></th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th><i>n</i><sub>i</sub></th><td>${a}</td><td>?</td><td>${b}</td><td>${c}</td></tr></table>Quel est l'effectif effacé ?`,
    aide: `La somme de tous les effectifs est l'effectif total.`, expl: `${N} − (${a} + ${b} + ${c}) = ${cache}.`, verif: () => a + cache + b + c === N && c > 0 }; },
() => { const lieu = un([['comment les élèves viennent à l\'école', 'à l\'arrêt de bus'], ['combien de sport font les élèves', 'à la sortie de la salle de sport'], ['combien de livres lisent les élèves', 'à la bibliothèque'], ['ce que les élèves mangent à midi', 'dans la file de la cantine'], ['combien de temps les élèves passent sur les jeux vidéo', 'au club de jeux vidéo'], ['si les élèves aiment le théâtre', 'à la sortie du spectacle de l\'école'], ['si les élèves aiment courir', 'au cross interscolaire'], ['à quelle heure les élèves arrivent', 'parmi les retardataires']]), k = un([40, 50, 60]);
  const L = mel([[`Tirer au sort ${k} noms dans la liste de tous les élèves`, true], [`Tirer au sort, dans chaque année, un nombre d'élèves proportionnel à sa taille`, true], [`Interroger ${k} élèves ${lieu[1]}`, false], [`Interroger les ${k} premiers volontaires`, false], [`Interroger les élèves d'une seule classe`, false], [`Interroger ses ${k} meilleurs amis`, false]]).slice(0, 5); if (!L.some(c => c[1])) L[0] = [`Tirer au sort ${k} noms dans la liste de tous les élèves`, true];
  return { ...multi(L), q: `On veut savoir ${lieu[0]}. Coche les façons d'obtenir un échantillon <b>représentatif</b>.`,
    aide: `Chaque élève doit avoir sa chance, et aucun groupe ne doit être favorisé.`, expl: `Le tirage au sort dans toute la population (éventuellement année par année, en proportion) évite de favoriser un groupe.`, verif: () => L.every(c => c[1] === c[0].startsWith('Tirer au sort')) }; },
() => { const N = un([20, 25, 40, 50]); let e; do e = parts(4, N); while (new Set(e).size < 4);
  return { type: 'paires', L: e.map((v, i) => `effectif ${v}`), R: e.map(v => `${n(100 * v / N)} %`), q: `L'effectif total est <i>N</i> = ${N}. Relie chaque effectif à sa fréquence.`,
    aide: `Fréquence = effectif divisé par <i>N</i>.`, expl: e.map(v => `${fr(v, N)} = ${n(100 * v / N)} %`).join(' ; '), verif: () => somme(e) === N && new Set(e).size === 4 }; },
() => { const [obj, pers] = un(CTX), x = [0, 1, 2, 3]; let e; do e = parts(4, 20); while (Math.max(...e) === Math.min(...e));
  const i = ent(0, 3), j = sauf(0, 3, i), cum = e.map((_, k) => somme(e.slice(0, k + 1))), l = liste(x, e);
  const P = [[`L'effectif total est ${un([20, 20, 19, 4])}`, null], [`La fréquence de la valeur ${i} est ${n(e[i] * un([5, 1]))} %`, null], [`L'effectif cumulé de la valeur ${j} est ${un([cum[j], e[j]])}`, null], [`${cum[2]} ${pers} ont une valeur au plus égale à 2`, true], [`La somme des fréquences vaut 100 %`, true]];
  P[0][1] = P[0][0].endsWith(' 20'); P[1][1] = P[1][0].endsWith(` ${n(e[i] * 5)} %`); P[2][1] = P[2][0].endsWith(` ${cum[j]}`);
  return { ...multi(P), q: `Nombre ${de(obj)}${obj} :${tabEff(x, e)}Coche tout ce qui est vrai.`, aide: `Calcule le total, puis les effectifs cumulés de gauche à droite.`,
    expl: `<i>N</i> = 20. Fréquences (en %) : ${e.map(v => v * 5).join(', ')}. Effectifs cumulés : ${cum.join(', ')}.`, verif: () => l.length === 20 && l.filter(v => v <= 2).length === cum[2] && l.filter(v => v <= j).length === cum[j] }; },
() => { const sujet = un(['le sommeil des élèves', 'les retards du bus', 'le temps d\'écran le soir', 'la pointure des élèves', 'les trajets vers l\'école', 'les livres empruntés', 'le gaspillage à la cantine', 'les séances de sport']);
  return { type: 'ordre', lignes: [`Formuler la question posée sur ${sujet}`, `Choisir la population et l'échantillon`, `Récolter les données`, `Les ranger dans un tableau d'effectifs`, `Calculer des indicateurs et conclure`], q: `Remets l'enquête sur ${sujet} dans l'ordre.`,
    aide: `On ne récolte rien avant de savoir ce qu'on cherche, et chez qui.`, expl: `Question, population, récolte, organisation, puis interprétation.`, verif: () => sujet.length > 0 }; }
];

/* ---------- 2. Graphiques ---------- */
const s2 = [
() => { const [obj, pers] = un(CTX), x = [0, 1, 2, 3, 4], e = effs(5, 2, 12), k = ent(1, 3), N = somme(e), bas = somme(e.slice(0, k)), v = un([N, N - 2, N + 3]), l = liste(x, e), m = Math.max(...e);
  const P = [[`${bas} ${pers} ont une valeur strictement inférieure à ${k}`, true], [`${e[k]} ${pers} ont une valeur au moins égale à ${k}`, false], [`L'effectif total est ${v}`, v === N], [`Le plus haut bâton représente ${m} ${pers}`, true], [`La somme des valeurs relevées est ${N}`, prod(x, e) === N]];
  return { ...multi(P), q: `Nombre ${de(obj)}${obj} :${FIG.batons(x, e)}Coche tout ce qui est vrai.`,
    aide: `La hauteur d'un bâton est un effectif ; la valeur est écrite dessous.`, expl: `<i>N</i> = ${e.join(' + ')} = ${N}. Strictement moins de ${k} : ${bas}. Au moins ${k} : ${N - bas}. La somme des valeurs relevées est ${prod(x, e)}.`, verif: () => l.length === N && l.filter(t => t < k).length === bas && l.filter(t => t >= k).length !== e[k] }; },
() => { const b = [0, 10, 20, 30, 40], e = mel([4, 6, 8, 10, 12, 14]).slice(0, 4), N = somme(e), i = ent(0, 2), deux = e[i] + e[i + 1], moins20 = e[0] + e[1];
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: [{ l: `${deux} trajets durent de ${b[i]} à moins de ${b[i + 2]} min.`, ok: 0 }, { l: `La moitié au moins dure moins de 20 min.`, ok: moins20 * 2 >= N ? 0 : 1 }, { l: `Un trajet a duré exactement ${b[i] + 5} min.`, ok: 1 }],
    q: `Durées des trajets (en min) de ${N} témoins :${FIG.histo(b, e)}Peut-on l'affirmer d'après l'histogramme ? (« faux » : le graphique ne le permet pas.)`,
    aide: `Un histogramme donne des effectifs par classe, pas les valeurs une à une.`, expl: `${e[i]} + ${e[i + 1]} = ${deux}. Moins de 20 min : ${moins20} sur ${N}. Les valeurs exactes à l'intérieur d'une classe sont perdues.`, verif: () => somme(e.filter((_, k) => b[k] >= b[i] && b[k + 1] <= b[i + 2])) === deux }; },
() => { const w = 5, m = un([2, 3, 4]), h = ent(2, 7), ni = h * m, ref = ent(6, 20), deb = un([10, 20, 30]), obj = un(['attente au guichet', 'appel au commissariat', 'trajet en tram', 'file à la cantine', 'recherche d\'un dossier']);
  return { type: 'nombre', ok: [h, 1], q: `Histogramme des durées (${obj}). La classe [0 ; ${w}[ a un effectif de ${ref} et un rectangle de hauteur ${ref}. La classe [${deb} ; ${deb + m * w}[ a un effectif de ${ni}. Quelle doit être la <b>hauteur</b> de son rectangle ?`,
    aide: `C'est l'<b>aire</b> du rectangle qui est proportionnelle à l'effectif. Compare les largeurs.`, expl: `Cette classe est ${m} fois plus large que la référence : ${ni} : ${m} = ${h}.`, verif: () => (m * w) * h === w * ni }; },
() => { const N = un([20, 24, 30, 36, 40, 60, 72, 90]), k = ent(2, Math.floor(N / 2)); if (360 * k % N) return s2[3]();
  const t = un(['à vélo', 'en bus', 'à pied', 'en train', 'en voiture', 'en tram']);
  return { type: 'nombre', ok: [360 * k, N], apres: '°', q: `Sur ${N} témoins, ${k} sont venus ${t}. Dans un diagramme circulaire, quel est l'angle de leur secteur ?`,
    aide: `Le disque entier représente tous les témoins.`, expl: `${fr(k, N)} × 360° = ${n(360 * k / N)}°.`, verif: () => proche(360 * k / N / 360 * N, k) }; },
() => { const F = [0, un([10, 15, 20]), un([30, 35, 40, 45]), un([60, 70, 80]), un([90, 95]), 100], xs = [0, 10, 20, 30, 40, 50], k = ent(1, 3), j = ent(k + 1, 4), r = F[j] - F[k];
  const fig = FIG.plan({ fen: [-5, 53, -12, 108], pas: [10, 10], h: 240, w: 300, gradue: true, alt: 'Polygone des fréquences cumulées : ' + xs.map((x, i) => `(${x} ; ${F[i]})`).join(' '), el: [...xs.slice(1).map((x, i) => ({ t: 'seg', a: [xs[i], F[i]], b: [x, F[i + 1]] })), ...xs.map((x, i) => ({ t: 'point', x, y: F[i] }))] });
  return { type: 'choix', ...choix(`${r} %`, distincts(`${r} %`, [`${F[j]} %`, `${F[k]} %`, `${100 - r} %`, `${100 - F[j]} %`, `${r + 10} %`])), q: `Fréquences cumulées (en %) des durées, en min :${fig}Quel pourcentage des durées est compris entre ${xs[k]} et ${xs[j]} minutes ?`,
    aide: `La courbe donne le pourcentage de durées <b>inférieures</b> à une valeur. Lis-la deux fois.`, expl: `${F[j]} % − ${F[k]} % = ${r} %.`, verif: () => F.every((v, i) => !i || v > F[i - 1]) && F[j] - F[k] === r }; },
() => { const a = un([200, 400, 500, 600, 800]), d = un([8, 10, 12, 20]), y0 = a - d, b = a + 2 * d, obj = un(['vols', 'plaintes', 'retards', 'appels', 'amendes', 'colis perdus']), an = ent(2019, 2024), pct = arr(100 * (b - a) / a, 1);
  const bon = `L'axe commence à ${y0} : la hausse paraît énorme, mais elle est faible.`;
  return { ...choix(bon, [`Les ${obj} ont triplé, comme le montrent les barres.`, `Le graphique est faux : les nombres ne correspondent pas aux barres.`, `La hausse est forte : la deuxième barre est 3 fois plus haute.`]), q: `Un journal montre les ${obj} : ${a} en ${an}, ${b} en ${an + 1}. Son axe vertical commence à ${y0}, si bien que la 2<sup>e</sup> barre est 3 fois plus haute que la 1<sup>re</sup>. Qu'en penses-tu ?`,
    aide: `Calcule la hausse réelle en pourcentage et compare avec l'impression donnée.`, expl: `Hauteurs dessinées : ${d} et ${3 * d}. Hausse réelle : ${fr(b - a, a)} ≈ ${n(pct)} %.`, verif: () => (b - y0) === 3 * (a - y0) && pct <= 20 }; },
() => { const b = [0, 5, 10, 15, 20, 25]; let e; do e = effs(5, 2, 12); while (e.filter(v => v === Math.max(...e)).length > 1 || somme(e) % 2);
  const N = somme(e), m = e.indexOf(Math.max(...e)), cum2 = e[0] + e[1], v = un([e[1] + e[2], N - e[0]]);
  const P = [[`La classe modale est [${b[m]} ; ${b[m + 1]}[`, true], [`L'effectif total est ${N}`, true], [`La classe modale est [20 ; 25[`, m === 4], [`${cum2} valeurs sont inférieures à 10`, true], [`${v} valeurs sont comprises entre 5 et 15`, v === e[1] + e[2]], [`Plus de la moitié des valeurs sont inférieures à 10`, cum2 > N / 2]];
  const Q = [P[1], P[2], P[3], P[4], P[5]].filter(p => !(m === 4 && p === P[2])); if (m === 4) Q.unshift(P[0]);
  return { ...multi(Q), q: `Âge (en jours) des indices retrouvés :${FIG.histo(b, e)}Coche tout ce qui est vrai.`, aide: `Additionne les rectangles concernés ; la classe modale est celle du plus haut (les amplitudes sont égales).`,
    expl: `<i>N</i> = ${N}. Moins de 10 : ${cum2}. De 5 à 15 : ${e[1] + e[2]}. Classe modale : [${b[m]} ; ${b[m + 1]}[.`, verif: () => somme(e) === N && e[m] === Math.max(...e) }; },
() => { const x = ['A', 'B', 'C', 'D'], N = 40; let e; do e = parts(4, N).map(v => v); while (new Set(e).size < 4 || Math.min(...e) < 2);
  return { type: 'paires', L: x.map(v => 'Barre ' + v), R: e.map(v => `${n(v * 9)}° du disque`), q: `${N} réponses réparties en quatre suspects.${FIG.batons(x, e)}Relie chaque bâton à l'angle de son secteur.`,
    aide: `Les ${N} réponses font 360°. Combien de degrés par réponse ?`, expl: `Une réponse vaut 9°. ${x.map((v, i) => `${v} : ${e[i]} × 9 = ${e[i] * 9}°`).join(' ; ')}.`, verif: () => somme(e.map(v => v * 9)) === 360 }; },
() => { const p = mel([['Un histogramme pour la taille des élèves', 0], ['Un diagramme circulaire pour la couleur préférée', 0], ['Un diagramme en bâtons pour le nombre de frères et sœurs', 0], ['Un polygone des fréquences cumulées pour la masse des cartables', 0], ['Un histogramme pour la marque du téléphone', 1], ['Un histogramme pour le moyen de transport', 1], ['Un polygone des fréquences cumulées pour la couleur préférée', 1], ['Un histogramme pour le code postal', 1]]).slice(0, 4);
  if (p.every(q => q[1] === p[0][1])) return s2[8]();
  return { type: 'bascule', opts: ['convient', 'ne convient pas'], rows: p.map(([l, k]) => ({ l, ok: k })), q: `Hulotte prépare son mur. Chaque graphique convient-il au caractère étudié ?`,
    aide: `Identifie d'abord le type de chaque caractère : en mots (ou code), compté, ou mesuré.`, expl: `Histogramme et polygone cumulatif demandent des mesures en classes (caractère continu). Un caractère compté se représente en bâtons ; un caractère qualitatif en bâtons ou en diagramme circulaire.`, verif: () => p.every(([l, k]) => k === (/(histogramme|polygone).*(marque|transport|couleur|code)/i.test(l) ? 1 : 0)) }; },
() => { const N = un([40, 60, 80, 120, 200]), ang = un([36, 45, 54, 72, 90, 108, 126, 144]); if (ang * N % 360) return s2[9]();
  const t = un(['dit avoir vu une voiture rouge', 'habite le quartier', 'était au marché', 'a entendu un bruit', 'possède un chien']);
  return { type: 'nombre', ok: [ang * N, 360], apres: 'témoins', q: `Dans un diagramme circulaire sur ${N} témoins, le secteur « ${t} » mesure ${ang}°. Combien de témoins cela représente-t-il ?`,
    aide: `Quelle fraction du disque représente ${ang}° ?`, expl: `${fr(ang + '°', '360°')} × ${N} = ${ang * N / 360}.`, verif: () => proche(ang * N / 360 / N * 360, ang) }; }
];

/* ---------- 3. Mode et moyenne ---------- */
const s3 = [
() => { let x, e; const [obj] = un(CTX); do { x = [0, 1, 2, 3, 4]; e = parts(5, un([10, 20, 25])); } while (e.filter(v => v === Math.max(...e)).length > 1);
  const r = prod(x, e) / somme(e);
  return { type: 'nombre', ok: [prod(x, e), somme(e)], avant: `${XB} =`, q: `Nombre ${de(obj)}${obj} :${tabEff(x, e)}Calcule la <b>moyenne</b>.`,
    aide: `Chaque valeur compte autant de fois que son effectif.`, expl: `${XB} = ${fr(x.map((v, i) => `${v} · ${e[i]}`).join(' + '), somme(e))} = ${n(r)}.`, verif: () => proche(moy(liste(x, e)), r) }; },
() => { let x, e; do { x = [1, 2, 3, 4, 5]; e = effs(5, 1, 9); } while (e.filter(v => v === Math.max(...e)).length > 1);
  const m = x[e.indexOf(Math.max(...e))], [obj] = un(CTX);
  const faux = distincts(String(m), [String(Math.max(...e)), '5', '3', '1', '2', '4']);
  return { ...choix(String(m), faux), q: `Nombre ${de(obj)}${obj} :${FIG.batons(x, e)}Quel est le <b>mode</b> ?`,
    aide: `Le mode est une <b>valeur</b> du caractère, pas un effectif.`, expl: `Le plus grand effectif est ${Math.max(...e)} : il correspond à la valeur ${m}.`, verif: () => liste(x, e).filter(v => v === m).length === Math.max(...e) }; },
() => { const k = ent(4, 5), m = ent(8, 16); let v; do { v = Array.from({ length: k - 1 }, () => ent(m - 5, m + 4)); v.push(k * m - somme(v)); } while (v[k - 1] < 4 || v[k - 1] > 20);
  const vu = v.slice(0, -1), qui = un(['Noa', 'Sam', 'Lina', 'Yanis', 'Zoé', 'Adam']);
  return { type: 'nombre', ok: [v[k - 1], 1], apres: '/20', q: `${qui} a déjà obtenu ${L(vu)} (sur 20). Quelle note faut-il à la prochaine interro pour avoir exactement ${m} de moyenne sur les ${k} ?`,
    aide: `Quel doit être le <b>total</b> des ${k} notes ?`, expl: `Total voulu : ${k} × ${m} = ${k * m}. Déjà obtenu : ${somme(vu)}. Il manque ${v[k - 1]}.`, verif: () => moy(v) === m }; },
() => { const n1 = un([10, 12, 15, 20]), n2 = un([5, 8, 10, 30]), m1 = ent(8, 15), m2 = sauf(8, 17, m1); if (n1 === n2) return s3[3]();
  const t = n1 * m1 + n2 * m2, N = n1 + n2, r = arr(t / N, 1);
  return { ...choix(n(r), distincts(n(r), [n(arr((m1 + m2) / 2, 1)), n(arr((n1 * m2 + n2 * m1) / N, 1)), n(arr(r + 1.2, 1)), n(arr(r - 1.3, 1))])), q: `Classe A : ${n1} élèves, moyenne ${m1}. Classe B : ${n2} élèves, moyenne ${m2}. Moyenne de tous les élèves (au dixième) ?`,
    aide: `Les deux classes n'ont pas la même taille.`, expl: `${fr(`${n1} · ${m1} + ${n2} · ${m2}`, N)} = ${fr(t, N)} ≈ ${n(r)}.`, verif: () => proche(arr(moy([...Array(n1).fill(m1), ...Array(n2).fill(m2)]), 1), r) }; },
() => { const b = [0, 10, 20, 30]; let e; do e = effs(3, 2, 12); while (somme(e) % 5);
  const c = [5, 15, 25], N = somme(e), r = prod(c, e) / N;
  return { type: 'nombre', ok: [prod(c, e), N], tol: .06, apres: 'min', q: `Durées en minutes :<table class="val-t"><tr><th>classe</th><td>[0 ; 10[</td><td>[10 ; 20[</td><td>[20 ; 30[</td></tr><tr><th><i>n</i><sub>i</sub></th><td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td></tr></table>Estime la <b>moyenne</b> (au dixième).`,
    aide: `Remplace chaque classe par son centre.`, expl: `${XB} ≈ ${fr(c.map((v, i) => `${v} · ${e[i]}`).join(' + '), N)} = ${fr(prod(c, e), N)} ≈ ${n(arr(r, 1))}.`, verif: () => proche(moy(liste([0, 1, 2].map(i => (b[i] + b[i + 1]) / 2), e)), r) }; },
() => { const base = tri(mel([2, 3, 4, 5, 6, 7, 8]).slice(0, 5)), gros = un([40, 55, 70, 90]), l = [...base.slice(0, 4), gros], avant = base.slice(), m1 = moy(avant), m2 = moy(l);
  return { type: 'bascule', opts: ['augmente', 'ne change pas'], rows: [{ l: 'la moyenne', ok: 0 }, { l: 'la médiane', ok: 1 }, { l: 'l\'étendue', ok: 0 }], q: `Retards (min) : ${L(avant)}. Une erreur de saisie remplace ${avant[4]} par ${gros}. Que devient chaque indicateur ?`,
    aide: `Quel indicateur utilise la grandeur de toutes les valeurs ? Lequel ne regarde que le milieu ?`, expl: `La moyenne passe de ${n(m1)} à ${n(m2)}, l'étendue de ${avant[4] - avant[0]} à ${gros - l[0]}. La médiane reste ${avant[2]}.`, verif: () => m2 > m1 && med(l) === med(avant) && gros - l[0] > avant[4] - avant[0] }; },
() => { const m = ent(6, 14), k = un([2, 3, 5]), f = un([2, 3]), cas = ent(0, 1), obj = un(['les notes d\'un test', 'les temps d\'attente', 'les âges d\'un groupe', 'les prix d\'un menu']);
  const bon = cas ? m * f : m + k;
  return { ...choix(n(bon), distincts(n(bon), [n(m), n(cas ? m + f : m * k), n(cas ? m * f * f : m + 2 * k), n(bon + 1)])), q: `La moyenne pour ${obj} est ${m}. ${cas ? `On multiplie <b>toutes</b> les données par ${f}` : `On ajoute ${k} à <b>toutes</b> les données`}. Nouvelle moyenne ?`,
    aide: `Essaie avec deux ou trois valeurs de ton choix.`, expl: cas ? `Toutes les données sont multipliées par ${f}, la moyenne aussi : ${m} × ${f} = ${bon}.` : `Toutes les données augmentent de ${k}, la moyenne aussi : ${m} + ${k} = ${bon}.`, verif: () => proche(moy([m - 2, m, m + 2].map(v => cas ? v * f : v + k)), bon) }; },
() => { const m = ent(4, 30), k = ent(1, 3); const L4 = [[m - k, m, m + k], [m, m, m + 6], [m - 1, m - 1, m + 5], [m + 1, m + 2, m + 6]].map(mel);
  return { type: 'paires', L: L4.map(L), R: L4.map(l => `${XB} = ${n(moy(l))}`), q: `Relie chaque série à sa moyenne.`, aide: `Additionne, puis divise par le nombre de valeurs.`,
    expl: L4.map(l => `${fr(l.join(' + '), 3)} = ${n(moy(l))}`).join(' ; '), verif: () => new Set(L4.map(moy)).size === 4 }; },
() => { const m = ent(9, 14), N = un([4, 5, 6]), ajout = sauf(2, 20, m), r = (N * m + ajout) / (N + 1);
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: [{ l: `La nouvelle moyenne est ${ajout > m ? 'plus grande' : 'plus petite'} que ${m}.`, ok: 0 }, { l: `La nouvelle moyenne vaut ${n(arr((m + ajout) / 2, 1))}.`, ok: proche(r, arr((m + ajout) / 2, 1)) ? 0 : 1 }, { l: `Le total des données passe à ${N * m + ajout}.`, ok: 0 }], q: `${N} données ont une moyenne de ${m}. On ajoute la donnée ${ajout}. Vrai ou faux ?`,
    aide: `Total = moyenne × effectif.`, expl: `Total : ${N} × ${m} + ${ajout} = ${N * m + ajout}, sur ${N + 1} données : ${XB} ≈ ${n(arr(r, 2))}.`, verif: () => (r > m) === (ajout > m) && !proche(r, (m + ajout) / 2) }; },
() => { const x = ent(1, 6), N = un([10, 20]), a = ent(2, 4), b = ent(2, 4), c = N - a - b, v = [x, x + 1, x + 2], e = [a, b, c], r = prod(v, e) / N;
  return { type: 'ordre', lignes: [`Total : ${a} + ${b} + ${c} = ${N}`, `Produits : ${v.map((w, i) => `${w}·${e[i]} = ${w * e[i]}`).join(' ; ')}`, `Somme des produits : ${prod(v, e)}`, `${XB} = ${prod(v, e)} : ${N} = ${n(r)}`], q: `Les valeurs ${L(v)} ont pour effectifs ${L(e)}. Ordonne le calcul de la moyenne.`,
    aide: `La division vient en dernier. Que faut-il connaitre avant de multiplier ou d'additionner ? Commence par le total des effectifs.`, expl: `Effectif total, produits, somme, puis quotient.`, verif: () => proche(moy(liste(v, e)), r) }; }
];

/* ---------- 4. Médiane, quartiles, boîte ---------- */
const serie = (N, a = 1, b = 20) => Array.from({ length: N }, () => ent(a, b));
const s4 = [
() => { const N = un([5, 7]); let S; do S = [serie(N), serie(N), serie(N)]; while (new Set(S.map(med)).size < 3); const [obj] = un(CTX);
  return { type: 'paires', L: S.map(L), R: S.map(l => `<i>Me</i> = ${med(l)}`), q: `Trois relevés ${de(obj)}${obj}. Relie chacun à sa <b>médiane</b>.`,
    aide: `Les séries sont-elles rangées ?`, expl: S.map(l => `${L(tri(l))} : médiane ${med(l)}`).join('<br>'), verif: () => S.every(l => l.filter(v => v <= med(l)).length > N / 2 && l.filter(v => v >= med(l)).length > N / 2) }; },
() => { const l = serie(un([8, 10])), r = med(l);
  return { type: 'nombre', ok: [Math.round(r * 2), 2], avant: '<i>Me</i> =', q: `Âges des objets trouvés (en jours) : ${L(l)}. Quelle est la <b>médiane</b> ?`,
    aide: `L'effectif est pair : il y a deux valeurs centrales.`, expl: `Rangée : ${L(tri(l))}. ${XB.slice(0, 0)}Moyenne des deux valeurs centrales : ${n(r)}.`, verif: () => l.filter(v => v <= r).length >= l.length / 2 && l.filter(v => v >= r).length >= l.length / 2 }; },
() => { const x = [0, 1, 2, 3, 4]; let e; do e = effs(5, 1, 9); while (somme(e) % 2 === 0);
  const l = liste(x, e), r = med(l), rg = (l.length + 1) / 2;
  return { ...choix(String(r), distincts(String(r), ['2', String(e[r]), '1', '3', String(rg), '0', '4'])), q: `Série en tableau :${tabEff(x, e)}Quelle est la <b>médiane</b> ?`,
    aide: `Calcule le rang central, puis avance dans les effectifs cumulés.`, expl: `<i>N</i> = ${l.length} : rang ${rg}. Effectifs cumulés : ${x.map(k => somme(e.slice(0, k + 1))).join(', ')}. La donnée de rang ${rg} vaut ${r}.`, verif: () => somme(e.slice(0, r)) < rg && somme(e.slice(0, r + 1)) >= rg }; },
() => { const N = un([9, 10, 11, 13, 14, 15]), l = tri(serie(N, 1, 40)), p = un([.25, .75]), r = quart(l, p), nom = p < .5 ? '<i>Q</i><sub>1</sub>' : '<i>Q</i><sub>3</sub>';
  return { type: 'nombre', ok: [r, 1], avant: `${nom} =`, q: `Série rangée de ${N} valeurs : ${L(l)}. Calcule ${nom}.`,
    aide: `Calcule ${p < .5 ? '25 %' : '75 %'} de ${N}, arrondis à l'entier <b>supérieur</b> : c'est un rang.`, expl: `${N} × ${n(p)} = ${n(N * p)}, donc rang ${Math.ceil(N * p)} : ${nom} = ${r}.`, verif: () => l.filter(v => v <= r).length >= p * N && l.filter(v => v < r).length < p * N }; },
() => { const a = ent(0, 4), b = a + ent(2, 4), c = b + ent(1, 4), d = c + ent(1, 4), e = d + ent(2, 5), ei = un([d - b, e - a, c - b]), me = un([c, (a + e) / 2 === c ? c + 1 : arr((a + e) / 2, 1)]);
  return { ...multi([[`La médiane vaut ${n(me)}`, me === c], [`L'écart interquartile vaut ${ei}`, ei === d - b], [`L'étendue vaut ${e - a}`, true], [`Au moins la moitié des délais sont entre ${b} et ${d}`, true], [`La boîte contient toutes les données`, false]]), q: `Boîte à moustaches des délais (en jours) :${FIG.boites([{ v: [a, b, c, d, e] }], { min: 0, max: 21, pas: 1 })}Coche tout ce qui est vrai.`,
    aide: `La boîte va de <i>Q</i><sub>1</sub> à <i>Q</i><sub>3</sub>, le trait intérieur est la médiane, les moustaches vont ici jusqu'aux extrêmes.`,
    expl: `<i>Me</i> = ${c}, écart interquartile ${d} − ${b} = ${d - b}, étendue ${e} − ${a} = ${e - a}. La boîte contient la moitié centrale seulement.`, verif: () => a < b && b < c && c < d && d < e }; },
() => { const g = () => { const b = ent(4, 9), c = b + ent(1, 4), d = c + ent(1, 4); return [b - ent(1, 3), b, c, d, d + ent(1, 3)]; }; const A = g(), B = g(); if (A[2] === B[2] || A[3] === B[3] || A[3] - A[1] === B[3] - B[1]) return s4[5]();
  const vit = v => v[3] - v[1];
  return { type: 'bascule', opts: ['équipe A', 'équipe B'], rows: [{ l: 'a la plus grande médiane', ok: A[2] > B[2] ? 0 : 1 }, { l: 'est la plus régulière dans sa moitié centrale', ok: vit(A) < vit(B) ? 0 : 1 }, { l: 'a le plus grand troisième quartile', ok: A[3] > B[3] ? 0 : 1 }],
    q: `Temps de réaction de deux équipes.${FIG.boites([{ nom: 'A', v: A }, { nom: 'B', v: B }], { min: 0, max: 20, pas: 2 })}Quelle équipe…`,
    aide: `Régulier = peu dispersé : compare les longueurs des boîtes.`, expl: `Médianes : ${A[2]} et ${B[2]}. Écarts interquartiles : ${vit(A)} et ${vit(B)}. <i>Q</i><sub>3</sub> : ${A[3]} et ${B[3]}.`, verif: () => A[3] !== B[3] && A[2] !== B[2] && vit(A) !== vit(B) }; },
() => { const x = [5, 10, 15, 20, 25, 30, 35], e = un([1, 2, 3]), a = ent(1, 3), b = a * 1, q1 = ent(14, 18), q3 = q1 + un([4, 6, 8]), ei = q3 - q1, lim = q3 + 1.5 * ei, bas = q1 - 1.5 * ei;
  const hors = [lim + ent(1, 6), ent(Math.max(0, Math.floor(bas) - 6), Math.floor(bas) - 1)], dans = [q3 + ent(1, Math.floor(1.5 * ei) - 1), q1 - ent(1, Math.floor(1.5 * ei) - 1), q3 + Math.floor(ei)];
  const cand = mel([...new Set([...hors.filter(v => v >= 0), ...dans])]).slice(0, 5); if (!cand.some(v => v > lim || v < bas)) cand[0] = lim + 2;
  const c2 = [...new Set(cand)];
  return { ...multi(c2.map(v => [n(v), v > lim || v < bas])), q: `<i>Q</i><sub>1</sub> = ${q1} et <i>Q</i><sub>3</sub> = ${q3}. Quelles valeurs sont <b>atypiques</b> (à plus de 1,5 écart interquartile de la boîte) ?`,
    aide: `Calcule l'écart interquartile, puis les deux limites : une sous la boîte et une au-dessus.`, expl: `Écart interquartile ${ei}, 1,5 × ${ei} = ${n(1.5 * ei)}. Limites : ${n(bas)} et ${n(lim)}.`, verif: () => c2.every(v => (v > lim || v < bas) === (Math.max(q1 - v, v - q3) > 1.5 * ei)) }; },
() => { const l = serie(9, 1, 30), t = tri(l);
  return { type: 'ordre', lignes: [`Ranger : ${L(t)}`, `25 % de 9 = 2,25, donc rang 3 : Q₁ = ${t[2]}`, `Rang 5 : Me = ${t[4]}`, `75 % de 9 = 6,75, donc rang 7 : Q₃ = ${t[6]}`, `Écart interquartile : ${t[6]} − ${t[2]} = ${t[6] - t[2]}`], q: `Ordonne les étapes, de la série brute ${L(l)} à l'écart interquartile (quartiles puis médiane dans l'ordre des rangs).`,
    aide: `On range d'abord. Puis les rangs croissants. L'écart vient à la fin.`, expl: `Rangement, puis Q₁ (rang 3), médiane (rang 5), Q₃ (rang 7), écart.`, verif: () => quart(l, .25) === t[2] && quart(l, .75) === t[6] && med(l) === t[4] }; },
() => { const F0 = un([10, 15, 20]), F1 = F0 + un([20, 25, 40, 50]), a = un([10, 20, 30]), w = un([10, 20]), cible = 50; if (!(F0 < 50 && F1 > 50)) return s4[8]();
  const r = a + w * (cible - F0) / (F1 - F0);
  return { type: 'nombre', ok: [Math.round(r * 1000), 1000], tol: .06, apres: 'min', q: `Des durées sont groupées en classes. La fréquence cumulée vaut ${F0} % à ${a} min et ${F1} % à ${a + w} min. Estime la <b>médiane</b> par interpolation linéaire (au dixième).`,
    aide: `Quelle fraction du chemin entre ${F0} % et ${F1} % faut-il pour atteindre 50 % ?`, expl: `<i>Me</i> = ${a} + ${w} · ${fr(`50 − ${F0}`, `${F1} − ${F0}`)} ≈ ${n(arr(r, 1))} min.`, verif: () => proche(F0 + (F1 - F0) / w * (r - a), 50) }; },
() => { const k = ent(3, 6), a = ent(1, 5), l = [a, a + 1, a + k, a + k + 2, a + k + 3, a + k + 4, a + 2 * k + 5];
  const bon = `La médiane vaut ${l[3]}`;
  return { ...choix(bon, [`La médiane vaut ${l[2]}`, `La moitié des valeurs valent exactement ${l[3]}`, `La médiane vaut ${n(moy([l[0], l[6]]))}`].filter((v, i, t) => v !== bon)), q: `Série : ${L(mel(l))}. Quelle affirmation est exacte ?`,
    aide: `Range les valeurs d'abord ; la médiane n'est pas le milieu entre les extrêmes.`, expl: `Rangée : ${L(l)}. La 4<sup>e</sup> des 7 valeurs est ${l[3]}.`, verif: () => med(l) === l[3] && moy([l[0], l[6]]) !== l[3] }; }
];

/* ---------- 5. Variance et écart type ---------- */
const GROUPES = [[-2, -1, 0, 1, 2], [-3, -3, 0, 3, 3], [-4, -2, 0, 2, 4], [-5, -1, 0, 1, 5], [-6, -2, 2, 6], [-3, -1, 1, 3], [-1, -1, 0, 1, 1], [-7, -1, 1, 7], [-2, -2, 2, 2], [-4, -4, 4, 4], [-3, -3, 3, 3], [-5, -5, 5, 5], [-4, -1, 0, 1, 4]];
const s5 = [
() => { const g = un(GROUPES), m = ent(Math.max(8, 1 - g[0]), 20), l = mel(g.map(v => v + m)), V = vari(l);
  return { type: 'nombre', ok: dec(V), tol: .011, avant: '<i>V</i> =', q: `Calcule la <b>variance</b> de la série ${L(l)} (au centième).`,
    aide: `Moyenne d'abord, puis la moyenne des <b>carrés</b> des écarts.`, expl: `${XB} = ${m}. <i>V</i> = ${fr(l.map(v => (v - m) ** 2).filter(Boolean).join(' + '), l.length)} = ${n(arr(V, 2))}.`, verif: () => proche(somme(l.map(v => v * v)) / l.length - m * m, V) }; },
() => { const x = [1, 2, 3, 4], N = un([10, 20]), e = parts(4, N), m = prod(x, e) / N, s2x = prod(x.map(v => v * v), e) / N, V = s2x - m * m; if (V < .2) return s5[1]();
  return { type: 'nombre', ok: dec(V), tol: .011, avant: '<i>V</i> =', q: `Calculatrice permise. La moyenne de cette série est ${XB} = ${n(m)}.${tabEff(x, e)}Calcule la <b>variance</b> (au centième).`,
    aide: `König : moyenne des carrés moins carré de la moyenne.`, expl: `<i>V</i> = ${fr(prod(x.map(v => v * v), e), N)} − ${n(m)}<sup>2</sup> = ${n(arr(V, 2))}.`, verif: () => proche(vari(liste(x, e)), V) }; },
() => { const s = un([2, 3, 4, 5]), m = ent(10, 15), k = un([1, 2, 3]), V = s * s;
  return { ...choix(`${s}`, distincts(`${s}`, [`${V}`, `${n(V / 2)}`, `${2 * s}`, `${s + 1}`])), q: `La variance des notes d'une classe vaut ${V} (points²), pour une moyenne de ${m}. Quel est l'<b>écart type</b>, en points ?`,
    aide: `L'écart type est lié à la variance par une opération simple. Quelle est son unité ?`, expl: `${SIG} = ${rac(V)} = ${s}.`, verif: () => s * s === V }; },
() => { const m = ent(10, 14), a = mel([m - 1, m, m + 1, m, m]), b = mel([m - 4, m - 2, m, m + 2, m + 4]), c = mel([m, m, m, m, m]), d = mel([m - 7, m - 6, m, m + 6, m + 7]);
  const S = mel([a, b, c, d]);
  return { type: 'paires', L: S.map(L), R: S.map(l => `${SIG} ≈ ${n(arr(Math.sqrt(vari(l)), 1))}`), q: `Ces quatre séries ont la même moyenne. Relie-les à leur écart type <b>sans tout calculer</b>.`,
    aide: `Plus les valeurs s'éloignent de la moyenne, plus l'écart type est grand.`, expl: `De la plus resserrée à la plus étalée, ${SIG} augmente. Une série constante a un écart type nul.`, verif: () => new Set(S.map(vari)).size === 4 }; },
() => { const g = un(GROUPES), m = ent(Math.max(10, 1 - g[0]), 20), l = g.map(v => v + m), k = un([2, 3, 4, 5, 10]), f = un([2, 3]), s = arr(Math.sqrt(vari(l)), 2);
  return { type: 'bascule', opts: ['inchangé', `+ ${k}`, `× ${f}`], rows: [{ l: `On ajoute ${k} à chaque donnée : la moyenne`, ok: 1 }, { l: `On ajoute ${k} à chaque donnée : l'écart type`, ok: 0 }, { l: `On multiplie chaque donnée par ${f} : l'écart type`, ok: 2 }], q: `Série : ${L(mel(l))}. Que devient l'indicateur ?`,
    aide: `L'écart type mesure les <b>distances</b> entre les données et leur moyenne.`, expl: `Ajouter ${k} déplace tout sans écarter. Multiplier par ${f} multiplie les écarts par ${f}.`, verif: () => proche(vari(l.map(v => v + k)), vari(l)) && proche(Math.sqrt(vari(l.map(v => v * f))), f * Math.sqrt(vari(l))) && proche(moy(l.map(v => v + k)), moy(l) + k) }; },
() => { const m = ent(8, 16), l = mel([m - 3, m - 1, m, m + 1, m + 3]), V = vari(l);
  return { type: 'ordre', lignes: [`${XB} = ${m}`, `Écarts à la moyenne : ${L(l.map(v => v - m))}`, `Carrés : ${L(l.map(v => (v - m) ** 2))}`, `<i>V</i> = 20 : 5 = 4`, `${SIG} = ${rac(4)} = 2`], q: `Ordonne le calcul de l'écart type de ${L(l)}.`,
    aide: `Moyenne, écarts, carrés… dans cet ordre, puis on moyenne et on prend la racine.`, expl: `Moyenne, écarts, carrés, variance, racine carrée.`, verif: () => V === 4 }; },
() => { const m = ent(10, 30), s = un([2, 3, 4, 5]), obj = un(['minutes', 'points', 'euros', 'cm', 'g']);
  const P = [[`Une variance ne peut pas être négative`, true], [`Si ${SIG} = 0, toutes les données sont égales`, true], [`Si ${XB} = ${m} et ${SIG} = ${s} ${obj}, la variance vaut ${s * s} ${obj}²`, true], [`Toutes les données sont entre ${m - s} et ${m + s}`, false], [`La somme des écarts à la moyenne est toujours nulle`, true], [`La variance s'exprime en ${obj}`, false], [`Une donnée aberrante ne change pas ${SIG}`, false]];
  const Q = mel(P).slice(0, 5); if (!Q.some(p => p[1])) Q[0] = P[0];
  const t = [m - s, m, m + s];
  return { ...multi(Q), q: `Dossier « ${obj} » : ${XB} = ${m}. Coche tout ce qui est toujours vrai.`, aide: `L'écart type est une sorte d'écart typique, pas un écart maximal.`,
    expl: `${SIG} est une racine d'une moyenne de carrés : positif, nul seulement si tout est égal. Des données peuvent sortir de [${XB} − ${SIG} ; ${XB} + ${SIG}].`, verif: () => proche(somme(t.map(v => v - moy(t))), 0) && vari(t) > 0 }; },
() => { const m = ent(8, 14), d1 = un([1, 2]), d2 = d1 + un([2, 3, 4]), inv = Math.random() < .5, A = inv ? [m - d2, m, m + d2] : [m - d1, m, m + d1], B = inv ? [m - d1, m, m + d1] : [m - d2, m, m + d2], reg = inv ? 'B' : 'A';
  const bon = `${reg} : même moyenne mais écart type plus petit`;
  return { ...choix(bon, [`${inv ? 'A' : 'B'} : ses meilleurs résultats sont plus hauts, donc plus régulier`, `Les deux pareil : même moyenne et même médiane`, `${inv ? 'A' : 'B'} : écart type plus grand, donc plus régulier`]), q: `Deux témoins ont chronométré : A ${L(mel(A))} ; B ${L(mel(B))}. Qui est le plus <b>régulier</b> ?`,
    aide: `Même centre ne veut pas dire même dispersion.`, expl: `Moyennes égales à ${m}. Les valeurs de ${reg} sont plus resserrées, son écart type est plus petit.`, verif: () => moy(A) === moy(B) && (vari(A) < vari(B)) === (reg === 'A') }; },
() => { const x = ent(2, 9), y = x + un([2, 4, 6, 8]), m = (x + y) / 2, d = (y - x) / 2;
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: [{ l: `L'écart type vaut ${d}.`, ok: 0 }, { l: `La variance vaut ${y - x}.`, ok: d * d === y - x ? 0 : 1 }, { l: `La moyenne vaut ${n(m)}.`, ok: 0 }], q: `Deux indices datent de ${x} et ${y} heures. Vrai ou faux ?`,
    aide: `À quelle distance de la moyenne se trouve chaque valeur ?`, expl: `<i>x̄</i> = ${n(m)}. Chaque écart vaut ${d} en valeur absolue : <i>V</i> = ${d * d} et σ = ${d}.`, verif: () => proche(Math.sqrt(vari([x, y])), d) && proche(vari([x, y]), d * d) }; },
() => { const V = un([4, 9, 16, 25]), m = ent(5, 15), N = un([4, 5, 10]), carre = N * (V + m * m);
  return { type: 'nombre', ok: [V, 1], avant: '<i>V</i> =', q: `Pour ${N} données, on a ∑<i>x</i><sub>i</sub> = ${N * m} et ∑<i>x</i><sub>i</sub><sup>2</sup> = ${carre}. Quelle est la <b>variance</b> ?`,
    aide: `Calcule la moyenne puis utilise König-Huygens.`, expl: `${XB} = ${m} ; <i>V</i> = ${fr(carre, N)} − ${m}<sup>2</sup> = ${V}.`, verif: () => proche(carre / N - (N * m / N) ** 2, V) }; }
];

/* ---------- 6. Boss : interpréter ---------- */
const s6 = [
() => { const m = ent(150, 180), s = un([4, 5, 6, 8]), k = un([2, 3, 4, 5]), N = un([180, 360, 720, 900, 1800]), p = 1 - 1 / k / k, r = Math.round(N * p); if (Math.abs(N * p - r) > 1e-9) return s6[0]();
  return { type: 'nombre', ok: [r, 1], apres: 'élèves', q: `${N} tailles : ${XB} = ${m} cm, ${SIG} = ${s} cm. Selon Tchebychev, <b>au moins</b> combien d'élèves mesurent entre ${m - k * s} et ${m + k * s} cm ?`,
    aide: `Combien d'écarts types séparent la moyenne des bornes ?`, expl: `<i>k</i> = ${k}. Au moins 1 − ${fr(1, k * k)} des données, soit ${r} élèves.`, verif: () => proche(N - N / k / k, r) }; },
() => { const k = un([2, 4, 5, 10]), m = ent(20, 60), s = un([2, 3, 4]), p = 100 - 100 / k / k, cas = ent(0, 1);
  const I = (a, b) => `[${n(a)} ; ${n(b)}]`, bon = I(m - k * s, m + k * s);
  return { ...choix(bon, distincts(bon, [I(m - s, m + s), I(m - (k + 1) * s, m + (k + 1) * s), I(m - 2 * s, m + 2 * s), I(m - 3 * s, m + 3 * s), I(m - k * s, m)])), q: `Masses de colis : ${XB} = ${m} g, ${SIG} = ${s} g. Quel intervalle contient à coup sûr <b>au moins ${n(p)} %</b> des masses (Tchebychev) ?`,
    aide: `Résous 1 − ${fr(1, '<i>k</i><sup>2</sup>')} = ${n(p / 100)}.`, expl: `${fr(1, '<i>k</i><sup>2</sup>')} = ${n(1 - p / 100)} donne <i>k</i> = ${k} : ${XB} ± ${k}${SIG}.`, verif: () => proche(100 * (1 - 1 / k / k), p) }; },
() => { const cas = un([['les salaires d\'une équipe où le patron gagne dix fois plus que les autres', 0], ['les prix de maisons avec quelques villas de luxe', 0], ['les temps d\'attente, avec une panne exceptionnelle de 3 heures', 0], ['les tailles de 500 élèves, réparties en cloche', 1], ['les masses de 800 paquets, réparties en cloche', 1], ['les notes d\'un test très équilibré, sans valeur extrême', 1], ['la couleur préférée des élèves', 2], ['le moyen de transport utilisé', 2], ['la filière choisie par les élèves', 2], ['les revenus d\'un village où vit un milliardaire', 0]]);
  const lib = ['Médiane et écart interquartile', 'Moyenne et écart type', 'Le mode'];
  return { ...choix(lib[cas[1]], lib.filter((_, i) => i !== cas[1]).concat(['Moyenne et étendue'])), q: `Quel résumé choisir pour ${cas[0]} ?`,
    aide: `Le caractère est-il quantitatif ? Y a-t-il des valeurs extrêmes ?`, expl: ['Les valeurs extrêmes faussent la moyenne : on préfère la médiane et l\'écart interquartile.', 'La série est symétrique, sans valeur extrême : moyenne et écart type utilisent toutes les données.', 'Un caractère qualitatif n\'a ni moyenne ni médiane : on donne le mode.'][cas[1]], verif: () => [/patron|luxe|panne|milliardaire/, /cloche|équilibré/, /couleur|transport|filière/][cas[1]].test(cas[0]) }; },
() => { const bas = ent(1500, 2000), me = bas + ent(2, 6) * 100, m = me + ent(5, 15) * 100, lieu = un(['de l\'usine', 'de la mairie', 'du garage', 'de l\'hôtel', 'de la librairie', 'du laboratoire']);
  return { type: 'bascule', opts: ['vrai', 'faux', 'on ne sait pas'], rows: [{ l: `Au moins la moitié gagne ${n(me)} € ou moins.`, ok: 0 }, { l: `Tout le monde gagne environ ${n(m)} €.`, ok: 1 }, { l: `Quelqu'un gagne exactement ${n(me + 50)} €.`, ok: 2 }, { l: `La masse salariale est ${fr('moyenne', 'effectif')}.`, ok: 1 }].slice(0, 4), q: `Salaires ${lieu} : moyenne ${n(m)} €, médiane ${n(me)} €.`,
    aide: `La médiane partage la série en deux ; la moyenne peut être tirée vers le haut.`, expl: `Moitié au plus ${n(me)} € : définition de la médiane. La moyenne n'est pas le salaire de chacun. La masse salariale est moyenne × effectif.`, verif: () => m > me }; },
() => { const b = ent(10, 30), me = b + ent(2, 4), h = me + ent(8, 15), m = me + ent(3, 6), obj = un(['les attentes aux urgences', 'les retards de trains', 'les durées d\'appels', 'les prix d\'un menu', 'les loyers']);
  const bon = 'Étalée vers les grandes valeurs';
  return { ...choix(bon, ['Étalée vers les petites valeurs', 'Symétrique', 'Toutes les valeurs sont égales']), q: `Pour ${obj} : médiane ${me}, moyenne ${m}, et la moustache droite de la boîte est bien plus longue que la gauche (min ${b}, max ${h}). Que dire de la forme ?`,
    aide: `La moyenne est « tirée » du côté des valeurs extrêmes.`, expl: `Moyenne &gt; médiane et longue moustache à droite : la distribution s'étire vers les grandes valeurs.`, verif: () => m > me && h - me > me - b }; },
() => { const m1 = ent(10, 14), s1 = un([1, 2]), s2 = s1 + un([2, 3, 4]), mm = un([0, 1]), m2 = m1 + mm, a = un([['machine A', 'machine B'], ['bus 4', 'bus 7'], ['Léa', 'Tom'], ['guichet 1', 'guichet 2']]);
  const P = [[`${a[0]} est plus régulier que ${a[1]}`, true], [`${a[1]} est plus régulier que ${a[0]}`, false], [`En moyenne, ${a[1]} donne une valeur plus élevée`, mm === 1], [`Les deux ont la même moyenne`, mm === 0], [`Toutes les valeurs de ${a[0]} sont sous celles de ${a[1]}`, false]];
  return { ...multi(P), q: `${a[0]} : ${XB} = ${m1}, ${SIG} = ${s1}. ${a[1]} : ${XB} = ${m2}, ${SIG} = ${s2}. Coche ce qu'on peut affirmer.`,
    aide: `Compare les centres, puis les dispersions. Un écart type ne dit rien sur chaque valeur isolée.`, expl: `Le plus petit écart type indique la régularité. Les moyennes sont ${mm ? 'différentes' : 'égales'}. Rien ne permet de comparer toutes les valeurs une à une.`, verif: () => s1 < s2 && (m2 > m1) === (mm === 1) }; },
() => { const m = ent(500, 510), s = un([2, 3, 4, 5]), k = un([2, 3]), N = un([144, 360, 900, 1800]), dehors = Math.floor(N / k / k + 1e-9);
  return { type: 'ordre', lignes: [`La demi-longueur vaut ${m + k * s} − ${m} = ${k * s}`, `<i>k</i> = ${k * s} : ${s} = ${k}`, `Proportion hors intervalle : au plus 1 : ${k * k}`, `Donc au plus ${dehors} paquets sur ${N} sont hors norme`], q: `Paquets : ${XB} = ${m} g, ${SIG} = ${s} g. Norme : [${m - k * s} ; ${m + k * s}]. Ordonne le raisonnement.`,
    aide: `On part de l'intervalle pour trouver <i>k</i>, avant de parler de proportion.`, expl: `Demi-longueur, puis <i>k</i>, puis Tchebychev, puis conversion en paquets.`, verif: () => dehors <= N / k / k }; },
() => { const x = [0, 1, 2], e = [ent(3, 8), ent(3, 8), ent(1, 3)], gros = un([20, 30, 50]), l = liste(x, e).concat(gros), m = arr(moy(l), 1), me = med(l);
  return { type: 'nombre', ok: [Math.round(me * 2), 2], avant: '<i>Me</i> =', q: `Appels nocturnes par soir :<table class="val-t"><tr><th>appels</th><td>0</td><td>1</td><td>2</td><td>${gros}</td></tr><tr><th>soirs</th><td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td><td>1</td></tr></table>La moyenne (≈ ${n(m)}) est trompeuse. Donne la <b>médiane</b>.`,
    aide: `Compte le nombre total de soirs, puis trouve le rang central.`, expl: `<i>N</i> = ${l.length}. La médiane vaut ${n(me)} : elle ignore la soirée exceptionnelle.`, verif: () => l.filter(v => v <= me).length >= l.length / 2 && l.filter(v => v >= me).length >= l.length / 2 }; },
() => { const c = un([['on interroge les clients d\'un fast-food', 'la consommation de légumes en Belgique'], ['on sonde les abonnés d\'une salle de sport', 'le sport pratiqué dans le pays'], ['on interroge des passagers d\'un train', 'les modes de transport des Belges'], ['un site web laisse voter ses visiteurs', 'l\'opinion de toute la ville'], ['on interroge les élèves d\'une école de musique', 'la pratique musicale des jeunes'], ['on appelle des numéros fixes en journée', 'les habitudes de tous les adultes']]), k = un([200, 1000, 5000, 20000]);
  return { ...multi([['L\'échantillon risque d\'être biaisé', true], [`Avec ${n(k)} réponses, la conclusion est forcément sûre`, false], ['Un tirage au sort dans toute la population serait préférable', true], ['Calculer l\'écart type corrige le biais', false], ['Les résultats ne sont qu\'une estimation', true]]), q: `Pour étudier ${c[1]}, ${c[0]} (${n(k)} réponses). Coche les critiques et conseils justes.`,
    aide: `Qui a une chance d'être interrogé ?`, expl: `Certaines personnes ont bien plus de chances d'être interrogées que d'autres : la taille ne répare pas un biais.`, verif: () => k > 0 }; },
() => { const m = ent(14, 24), s = un([2, 3]), x = m + un([2, 3, -2, -3]) * s, k = Math.abs(x - m) / s;
  return { type: 'nombre', ok: [k, 1], apres: 'écarts types', q: `Moyenne d'un test : ${m}/40, ${SIG} = ${s}. Une copie obtient ${x}/40. À combien d'écarts types de la moyenne se trouve-t-elle ?`,
    aide: `Calcule la distance à la moyenne, puis compare-la à ${SIG}.`, expl: `${fr(`|${x} − ${m}|`, s)} = ${k}.`, verif: () => x > 0 && proche(Math.abs(x - m), k * s) }; }
];

const SECTEURS = [
  { nom: 'Le bureau', but: 'Vocabulaire et tableaux', q: s1, idees: ['type', 'classer', 'population', 'frequence', 'cumul', 'manquant', 'biais', 'paires', 'lecture', 'demarche'],
    recit: 'Une nuit de pluie, la caisse du café Ardent a disparu. Hulotte ouvre un carnet : avant d\'accuser, on range les témoignages.', memo: 'Caractère qualitatif, quantitatif discret (on compte) ou continu (on mesure).<br>Fréquence = effectif : effectif total.<br>Un échantillon doit être représentatif (tiré au sort).', fin: 'Les fiches sont triées. Trois témoins parlent d\'une silhouette pressée.' },
  { nom: 'Tableau de liège', but: 'Graphiques', q: s2, idees: ['batons', 'histogramme', 'amplitudes', 'angle', 'cumul', 'trompeur', 'lecture', 'secteurs', 'choisir', 'angleinverse'],
    recit: 'Hulotte épingle les chiffres au mur et tend des fils rouges. Un graphique bien lu vaut dix témoins.', memo: 'Histogramme : l\'aire est proportionnelle à l\'effectif.<br>Secteur : angle = fréquence × 360°.<br>Toujours regarder où commence l\'axe.', fin: 'Le mur parle : les retards du tram collent avec l\'heure du vol.' },
  { nom: 'La loupe', but: 'Mode et moyenne', q: s3, idees: ['moyenne', 'mode', 'manquante', 'ponderee', 'classes', 'extreme', 'transformation', 'paires', 'ajout', 'methode'],
    recit: 'Sous la loupe, les empreintes du trottoir. Hulotte cherche la valeur typique avant de chercher l\'intrus.', memo: 'Mode : valeur de plus grand effectif.<br><i>x̄</i> = (∑ <i>n</i><sub>i</sub><i>x</i><sub>i</sub>) : <i>N</i> ; en classes, on prend les centres.<br>La moyenne est sensible aux valeurs extrêmes.', fin: 'La pointure moyenne ne suffit pas : une empreinte est bien trop grande.' },
  { nom: 'Le dossier', but: 'Médiane et quartiles', q: s4, idees: ['mediane', 'medianepaire', 'tableau', 'quartile', 'boite', 'comparer', 'atypique', 'methode', 'interpolation', 'piege'],
    recit: 'Au commissariat, un dossier épais. Pour repérer ce qui sort de l\'ordinaire, Hulotte découpe la série en quarts.', memo: 'Ranger d\'abord. Médiane : valeur centrale.<br><i>Q</i><sub>1</sub>, <i>Q</i><sub>3</sub> : rangs <i>N</i>/4 et 3<i>N</i>/4 arrondis vers le haut.<br>Atypique : à plus de 1,5 écart interquartile de la boîte.', fin: 'Une valeur atypique apparait : un tram arrivé bien trop tôt.' },
  { nom: 'Le tram 9', but: 'Variance, écart type', q: s5, idees: ['variance', 'konig', 'ecarttype', 'paires', 'transformation', 'methode', 'proprietes', 'comparer', 'deux', 'sommes'],
    recit: 'Hulotte monte dans le tram 9. Est-il vraiment régulier, ou seulement en moyenne ?', memo: '<i>V</i> = moyenne des carrés des écarts = <span class="fr"><span>∑<i>x</i><sup>2</sup></span><span><i>N</i></span></span> − <i>x̄</i><sup>2</sup>.<br>σ = √<i>V</i>.<br>Ajouter une constante ne change pas σ.', fin: 'Le tram est régulier à la minute près : le conducteur dit donc la vérité.' },
  { nom: 'Le coffre', but: 'Interpréter et critiquer', q: s6, boss: true, idees: ['tchebychev', 'intervalle', 'choisir', 'salaires', 'forme', 'comparer', 'raisonnement', 'mediane', 'biais', 'ecarts'],
    recit: 'Dernière porte : le coffre. Le suspect présente des chiffres arrangés ; à toi de ne pas te laisser duper.', memo: 'Tchebychev (<i>k</i> &gt; 1) : au moins 1 − 1/<i>k</i><sup>2</sup> des données dans ]<i>x̄</i> − <i>k</i>σ ; <i>x̄</i> + <i>k</i>σ[.<br>(<i>x̄</i> ; σ) : série sans extrêmes. (<i>Me</i> ; écart interquartile) : résiste aux extrêmes.', fin: 'Le coffre s\'ouvre sur la caisse intacte. Le serveur l\'avait mise à l\'abri de la pluie : affaire classée !' }
];
/* range les modèles pour que deux voisins ne se répondent pas de la même façon */
const alterne = s => { const reste = s.q.map((g, k) => ({ g, i: s.idees[k], t: g().type })), L = [];
  while (reste.length) { const nb = t => reste.filter(e => e.t === t).length; let c = reste.filter(e => !L.length || e.t !== L.at(-1).t); if (!c.length) c = reste; const e = c.reduce((a, b) => nb(b.t) > nb(a.t) ? b : a); reste.splice(reste.indexOf(e), 1); L.push(e); }
  s.q = L.map(e => e.g); s.idees = L.map(e => e.i); };
SECTEURS.forEach(alterne);
const API = { code: '4UAA1', titre: 'La Caisse envolée', sujet: 'Statistique descriptive, 4e', accroche: 'La caisse d\'un café disparait sous la pluie. Les rumeurs accusent ; Hulotte, elle, compte.', SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
