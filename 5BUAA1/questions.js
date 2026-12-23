/* 5BUAA1 : statistique à deux variables, 2 périodes (difficulté faible). verif() refait le calcul par un autre chemin. */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, n, sg, pt, fr, bloc, choix, multi, valeurs, distincts } = O;
const somme = l => l.reduce((s, v) => s + v, 0), moy = l => somme(l) / l.length, proche = (a, b) => Math.abs(a - b) < 1e-6;
const FEN = [-1, 11, -1, 11];
const nuage = (pts, o = {}) => FIG.nuage(pts, { fen: FEN, ...o });
const xs = p => p.map(q => q[0]), ys = p => p.map(q => q[1]);
const corr = p => { const a = moy(xs(p)), b = moy(ys(p)); return somme(p.map(([x, y]) => (x - a) * (y - b))) / Math.sqrt(somme(p.map(([x]) => (x - a) ** 2)) * somme(p.map(([, y]) => (y - b) ** 2))); };
const tableau = (p, nx = '<i>x</i>', ny = '<i>y</i>') => valeurs(nx, xs(p), ny, ys(p));
/* nuage de k points d'abscisses différentes, de forme demandée : 1 monte, -1 descend, 0 sans lien */
const forme = (s, k = 7, bruit = 1) => { for (;;) { const x = mel([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, k).sort((a, b) => a - b);
  const p = x.map(v => [v, s ? Math.max(1, Math.min(9, (s > 0 ? v : 10 - v) + ent(-bruit, bruit))) : ent(1, 9)]), r = corr(p); if (s ? r * s > .9 : Math.abs(r) < .2) return p; } };
/* le thème : [contexte, variable x, variable y] */
const THEMES = [['au stand de gaufres', 'température (°C)', 'gaufres vendues', 1], ['à la buvette', 'heure d\'ouverture', 'boissons servies', 1], ['à la tombola', 'billets achetés', 'lots gagnés', 1], ['au parking', 'voitures arrivées', 'places libres', -1], ['chez le glacier', 'heures de soleil', 'glaces vendues', 1], ['à la friterie', 'file d\'attente', 'minutes d\'attente', 1], ['au marché', 'prix d\'un panier', 'paniers vendus', -1], ['à la bibliothèque', 'jours de pluie', 'livres empruntés', 1]];
const liste = p => p.map(q => pt(q[0], q[1])).join(', ');

/* ---------- 1. Le nuage de points ---------- */
const s1 = [
() => { const p = forme(1, 5, 2), i = ent(0, 4), [ctx, a, b] = un(THEMES);
  return { type: 'nombre', ok: [p[i][1], 1], q: `Relevé ${ctx} : ${a} en abscisse, ${b} en ordonnée.${nuage(p)}Quelle ordonnée a le point d'abscisse ${p[i][0]} ?`,
    aide: `Pars de ${p[i][0]} sur l'axe horizontal, monte jusqu'au point, puis lis sur l'axe vertical.`, expl: `Le point est ${pt(...p[i])}.`, verif: () => p.filter(q => q[0] === p[i][0]).length === 1 && p.some(q => q[0] === p[i][0] && q[1] === p[i][1]) }; },
() => { const x = ent(1, 9), y = sauf(1, 9, x), autres = [[ent(1, 9), ent(1, 9)], [ent(1, 9), ent(1, 9)]].filter(q => q[0] !== x);
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: 0, max: 10, v: x === 5 ? 4 : 5, axe: 'x' }, { n: '<i>y</i>', min: 0, max: 10, v: 0, axe: 'y' }], ok: [x, y], draw: (v, fin) => ({ fen: FEN, viseur: v, points: fin ? [...autres, [x, y]] : autres }),
    q: `Un témoin signale : <b>${x}</b> heures de marché, <b>${y}</b> paniers vendus. Place ce point avec le viseur.`, aide: `La première valeur se lit horizontalement, la seconde verticalement.`,
    expl: `C'est le point ${pt(x, y)} : on avance de ${x}, puis on monte de ${y}.`, verif: () => x !== y && x > 0 && y < 10 }; },
() => { const s = un([1, -1, 0]), p = forme(s), lib = ['Les deux variables augmentent ensemble', 'Quand x augmente, y diminue', 'Aucune tendance ne se dégage'];
  const b = s === 1 ? 0 : s === -1 ? 1 : 2;
  return { ...choix(lib[b], lib.filter((_, i) => i !== b)), q: `Hulotte épingle ce nuage.${nuage(p)}Que montre-t-il ?`, aide: `Lis le nuage de gauche à droite : est-ce qu'il monte, descend, ou part dans tous les sens ?`,
    expl: ['Le nuage monte de gauche à droite.', 'Le nuage descend de gauche à droite.', 'Les points sont dispersés sans direction.'][b], verif: () => s ? corr(p) * s > .8 : Math.abs(corr(p)) < .3 }; },
() => { const p = forme(1, 6, 2), k = ent(3, 7), h = Math.random() < .5, r = p.filter(q => (h ? q[1] : q[0]) > k).length;
  return { type: 'nombre', ok: [r, 1], apres: 'points', q: `Sur ce nuage, combien de points ont une ${h ? 'ordonnée' : 'abscisse'} <b>strictement supérieure</b> à ${k} ?${nuage(p)}`,
    aide: `Trace en pensée la ligne ${h ? 'horizontale' : 'verticale'} à ${k}. Un point situé sur la ligne ne compte pas.`, expl: `Points concernés : ${liste(p.filter(q => (h ? q[1] : q[0]) > k)) || 'aucun'}. Il y en a ${r}.`, verif: () => (h ? ys(p) : xs(p)).filter(v => v - k >= 1).length === r }; },
() => { const p = forme(un([1, -1]), 4, 1), bon = p.map(q => q[1]);
  const autre = (i, d) => bon.map((v, k) => k === i ? Math.max(0, Math.min(10, v + d)) : v), F = distincts(String(bon), [String(autre(0, 2)), String(autre(2, -2)), String(bon.slice().reverse()), String(autre(3, 3)), String(autre(1, -3))]);
  const tab = c => valeurs('x', xs(p), 'y', c.split(',').map(Number));
  return { ...choix(tab(String(bon)), F.map(tab)), q: `Quel tableau correspond à ce nuage ?${nuage(p)}`, aide: `Vérifie les points un par un, abscisse puis ordonnée.`, expl: `Les points sont ${liste(p)}.`, verif: () => F.every(f => f !== String(bon)) }; },
() => { const p = forme(un([1, -1]), 5), xmax = p[4][0], x1 = p[0][0], ym = Math.max(...ys(p)), qui = p.find(q => q[1] === ym);
  const P = [[`Il y a ${un([5, 4, 6])} points`, null], [`Le point le plus à droite a pour abscisse ${xmax}`, true], [`La plus grande ordonnée est ${ym}`, true], [`Le point ${pt(p[1][1], p[1][0])} est dans le nuage`, p.some(q => q[0] === p[1][1] && q[1] === p[1][0])], [`La plus petite abscisse est ${x1 + 1}`, false]];
  P[0][1] = P[0][0].includes(' 5 ');
  return { ...multi(P), q: `Observe le nuage.${nuage(p)}Coche tout ce qui est vrai.`, aide: `Attention à l'ordre dans un couple : abscisse d'abord.`, expl: `Les points sont ${liste(p)}.`, verif: () => p.length === 5 && Math.min(...xs(p)) === x1 && Math.max(...ys(p)) === ym }; },
() => { let p; do p = forme(un([1, -1]), 4, 1); while (new Set(ys(p)).size < 4); const noms = ['A', 'B', 'C', 'D'];
  return { type: 'paires', L: noms.map(v => 'Point ' + v), R: p.map(q => pt(...q)), q: `Relie chaque point à ses coordonnées.${nuage(p, { el: p.map((q, i) => ({ t: 'point', x: q[0], y: q[1], nom: noms[i] })) })}`,
    aide: `Coordonnées : (abscisse ; ordonnée).`, expl: p.map((q, i) => `${noms[i]}${pt(...q)}`).join(', '), verif: () => new Set(p.map(String)).size === 4 }; },
() => { const L = mel([['La température et le nombre de glaces vendues', 0], ['La vitesse d\'un cycliste et la durée d\'un trajet fixé', 1], ['La pointure et la note en mathématiques', 2], ['Le nombre d\'heures de travail et le salaire d\'un étudiant', 0], ['Le prix d\'un billet et le nombre de billets vendus', 1], ['Le numéro de maison et l\'âge de l\'habitant', 2], ['La taille d\'un enfant et son âge', 0], ['La distance déjà parcourue et l\'essence restante', 1], ['Le jour de naissance dans le mois et le temps au 100 m', 2]]).slice(0, 4);
  if (L.every(l => l[1] === L[0][1])) return s1[7]();
  return { type: 'bascule', opts: ['monte', 'descend', 'pas de lien'], rows: L.map(([l, k]) => ({ l, ok: k })), q: `Si on dessinait le nuage, à quoi ressemblerait-il ?`, aide: `Demande-toi : quand la première grandeur augmente, que fait la seconde en général ?`,
    expl: `Monte : les deux augmentent ensemble. Descend : l'une augmente quand l'autre diminue. Sinon, pas de lien.`, verif: () => L.every(([l, k]) => [/glaces|salaire|taille/, /vitesse|prix|essence/, /pointure|maison|naissance/][k].test(l)) }; },
() => { const sens = Math.random() < .5 ? 1 : -1, bon = forme(sens, 6), L = [bon, forme(-sens, 6), forme(0, 6)], img = p => FIG.nuage(p, { fen: FEN, gradue: false, w: 130, h: 100 });
  const o = L.map(img);
  return { ...choix(o[0], o.slice(1)), q: `Hulotte cherche le nuage où <b>y ${sens > 0 ? 'augmente' : 'diminue'}</b> quand x augmente. Lequel est-ce ?`, aide: `Suis les points de gauche à droite.`,
    expl: `Seul ce nuage ${sens > 0 ? 'monte' : 'descend'} nettement.`, verif: () => L.filter(p => corr(p) * sens > .8).length === 1 }; },
() => { let p; do p = forme(1, 5, 2); while (new Set(ys(p)).size < 5); const [ctx] = un(THEMES), grand = Math.random() < .5, v = grand ? Math.max(...ys(p)) : Math.min(...ys(p)), x = p.find(q => q[1] === v)[0];
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: 0, max: 10, v: 0, axe: 'x' }, { n: '<i>y</i>', min: 0, max: 10, v: 0, axe: 'y' }], ok: [x, v], draw: (w, fin) => ({ fen: FEN, viseur: w, points: p }), q: `Relevé ${ctx}. Place le viseur sur le point dont l'ordonnée est la <b>plus ${grand ? 'grande' : 'petite'}</b>.`,
    aide: `Cherche le point le plus ${grand ? 'haut' : 'bas'} du nuage.`, expl: `Le point le plus ${grand ? 'haut' : 'bas'} est ${pt(x, v)}.`, verif: () => ys(p).every(y => grand ? y <= v : y >= v) && p.some(q => q[0] === x && q[1] === v) }; }
];

/* ---------- 2. Le point moyen ---------- */
const entiers = (k, m) => { for (;;) { const l = Array.from({ length: k - 1 }, () => ent(Math.max(1, m - 3), Math.min(9, m + 3))), d = k * m - somme(l); if (d >= 1 && d <= 9) return mel([...l, d]); } };
const jeuG = (k = 4) => { for (;;) { const gx = ent(3, 7), gy = ent(3, 7), x = entiers(k, gx).sort((a, b) => a - b), y = entiers(k, gy); if (new Set(x).size === k) return { p: x.map((v, i) => [v, y[i]]), gx, gy }; } };
const s2 = [
() => { const { p, gx, gy } = jeuG(), h = Math.random() < .5, [ctx] = un(THEMES), l = h ? xs(p) : ys(p), g = h ? gx : gy;
  return { type: 'nombre', ok: [g, 1], avant: `${h ? '<i>x̄</i>' : '<i>ȳ</i>'} =`, q: `Relevé ${ctx} :${tableau(p)}Calcule la moyenne des ${h ? '<i>x</i>' : '<i>y</i>'}.`,
    aide: `Additionne les 4 valeurs de la bonne ligne, puis divise par 4.`, expl: `(${l.join(' + ')}) : 4 = ${somme(l)} : 4 = ${g}.`, verif: () => somme(l) === 4 * g }; },
() => { const { p, gx, gy } = jeuG(5); const bon = pt(gx, gy);
  return { ...choix(bon, distincts(bon, [pt(gy, gx), pt(p[2][0], p[2][1]), pt(gx + 1, gy), pt(gx, gy - 1), pt(gx - 1, gy + 1)])), q: `Quel est le <b>point moyen</b> G de cette série ?${tableau(p)}`,
    aide: `L'abscisse de G est la moyenne des <i>x</i>, son ordonnée la moyenne des <i>y</i>.`, expl: `<i>x̄</i> = ${somme(xs(p))} : 5 = ${gx} ; <i>ȳ</i> = ${somme(ys(p))} : 5 = ${gy}. G${bon}.`, verif: () => somme(xs(p)) === 5 * gx && somme(ys(p)) === 5 * gy }; },
() => { const { p, gx, gy } = jeuG(4);
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: 0, max: 10, v: gx === 1 ? 2 : 0, axe: 'x' }, { n: '<i>y</i>', min: 0, max: 10, v: 0, axe: 'y' }], ok: [gx, gy], draw: (v, fin) => ({ fen: FEN, viseur: v, points: fin ? [...p, [gx, gy]] : p, noms: fin ? [[gx + .3, gy + .4, 'G']] : [] }),
    q: `Place le <b>point moyen</b> des quatre points :<br>${liste(p)}.`, aide: `Fais la moyenne des 4 abscisses, puis celle des 4 ordonnées.`, expl: `<i>x̄</i> = ${gx} et <i>ȳ</i> = ${gy} : G${pt(gx, gy)}.`, verif: () => proche(moy(xs(p)), gx) && proche(moy(ys(p)), gy) }; },
() => { const { p, gx, gy } = jeuG(), bas = Math.min(...ys(p)), haut = Math.max(...ys(p));
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: [{ l: `L'abscisse de G est ${gx}.`, ok: 0 }, { l: `L'ordonnée de G est ${gy + un([1, 2, -1])}.`, ok: 1 }, { l: `G est toujours un des points du tableau.`, ok: 1 }, { l: `L'ordonnée de G est comprise entre ${bas} et ${haut}.`, ok: 0 }],
    q: `G est le point moyen de :${tableau(p)}`, aide: `Une moyenne se situe entre la plus petite et la plus grande valeur.`, expl: `G${pt(gx, gy)}. Le point moyen n'est pas forcément un point du nuage.`, verif: () => proche(moy(xs(p)), gx) && gy >= bas && gy <= haut }; },
() => { const { p, gx, gy } = jeuG(4), x = xs(p), y = ys(p);
  return { type: 'ordre', lignes: [`Somme des <i>x</i> : ${x.join(' + ')} = ${4 * gx}`, `Moyenne : <i>x̄</i> = ${4 * gx} : 4 = ${gx}`, `Somme des <i>y</i> : ${y.join(' + ')} = ${4 * gy}`, `Moyenne : <i>ȳ</i> = ${4 * gy} : 4 = ${gy}`, `Point moyen : G${pt(gx, gy)}`],
    q: `Hulotte calcule G en commençant par les <i>x</i>, puis les <i>y</i>. Remets ses notes en ordre.${tableau(p)}`, aide: `Pour chaque variable : d'abord la somme, ensuite la division.`, expl: `x d'abord, puis y, puis le point G.`, verif: () => somme(x) === 4 * gx && somme(y) === 4 * gy }; },
() => { const m = ent(4, 8), k = 4, l = entiers(k, m), d = l[3];
  const [obj] = un([['gaufres (dizaines)'], ['boissons (dizaines)'], ['billets (dizaines)'], ['livres'], ['paniers']]);
  return { type: 'nombre', ok: [d, 1], q: `La moyenne de ces quatre valeurs de ${obj} est ${m}. Une valeur est effacée :<div class="formule">${l.slice(0, 3).join(' ; ')} ; ?</div>Laquelle ?`,
    aide: `Si la moyenne de 4 valeurs est ${m}, quelle est leur somme ?`, expl: `Somme : 4 × ${m} = ${4 * m}. Il manque ${4 * m} − ${somme(l.slice(0, 3))} = ${d}.`, verif: () => somme(l) / 4 === m }; },
() => { const { p, gx, gy } = jeuG(); const G = [gx, gy], c = mel([G, [gx + 2, gy], [gx, gy + 2], [gx - 2, gy - 2]].filter(q => q[0] >= 0 && q[0] <= 10 && q[1] >= 0 && q[1] <= 10)), noms = 'ABCD'.slice(0, c.length).split(''), i = c.indexOf(G);
  return { ...choix(noms[i], noms.filter((_, k) => k !== i)), q: `Les points sans nom forment le nuage ${liste(p)}. Quel point nommé est le <b>point moyen</b> ?${nuage(p, { el: c.map((q, k) => ({ t: 'point', x: q[0], y: q[1], nom: noms[k], c: 'alerte' })) })}`,
    aide: `Calcule les deux moyennes, puis cherche le point qui a ces coordonnées.`, expl: `G${pt(gx, gy)} : c'est le point ${noms[i]}.`, verif: () => proche(moy(xs(p)), c[i][0]) && proche(moy(ys(p)), c[i][1]) && c.length >= 3 }; },
() => { const { p, gx, gy } = jeuG(4), [ctx, a, b] = un(THEMES);
  return { ...multi([[`La moyenne des abscisses est ${gx}`, true], [`La moyenne des ordonnées est ${gy}`, true], [`La somme des abscisses est ${gx}`, false], [`Il faut diviser chaque somme par 2`, false], [`G a pour coordonnées ${pt(gx, gy)}`, true]]), q: `${a} et ${b} ${ctx} :${tableau(p)}Coche tout ce qui est vrai.`,
    aide: `Il y a 4 couples.`, expl: `Somme des <i>x</i> : ${4 * gx}, moyenne ${gx}. Somme des <i>y</i> : ${4 * gy}, moyenne ${gy}.`, verif: () => somme(xs(p)) === 4 * gx && somme(ys(p)) === 4 * gy && 4 * gx !== gx }; },
() => { let L; do L = [jeuG(), jeuG(), jeuG()]; while (new Set(L.map(j => pt(j.gx, j.gy))).size < 3);
  return { type: 'paires', L: L.map(j => liste(j.p)), R: L.map(j => `G${pt(j.gx, j.gy)}`), q: `Trois petites séries. Relie chacune à son point moyen.`, aide: `Une seule moyenne suffit parfois pour trancher.`, expl: L.map(j => `G${pt(j.gx, j.gy)} : sommes ${4 * j.gx} et ${4 * j.gy}, divisées par 4.`).join('<br>'), verif: () => L.every(j => proche(moy(xs(j.p)), j.gx) && proche(moy(ys(j.p)), j.gy)) }; },
() => { const a = ent(1, 4), b = ent(1, 5), x = a + ent(1, 3) * 2, y = b + ent(1, 2) * 2, G = [(a + x) / 2, (b + y) / 2];
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: 0, max: 10, v: 0, axe: 'x' }, { n: '<i>y</i>', min: 0, max: 10, v: 0, axe: 'y' }], ok: G, draw: (v, fin) => ({ fen: FEN, viseur: v, points: fin ? [[a, b], [x, y], G] : [[a, b], [x, y]] }), q: `Deux relevés seulement : ${pt(a, b)} et ${pt(x, y)}. Place leur <b>point moyen</b>.`,
    aide: `Moyenne des deux abscisses, puis moyenne des deux ordonnées.`, expl: `G(${n(G[0])} ; ${n(G[1])}) : c'est le milieu du segment qui joint les deux points.`, verif: () => proche(G[0] - a, x - G[0]) && proche(G[1] - b, y - G[1]) }; }
];

/* ---------- 3. La droite de Mayer ---------- */
/* six points en deux groupes de trois, points moyens entiers, pente entière */
const mayer = () => { for (;;) { const x1 = ent(1, 3), dx = un([2, 3, 4, 5]), a = un([1, -1, 2, -2, .5]), y1 = ent(2, 14), y2 = y1 + a * dx, x2 = x1 + dx; if (!Number.isInteger(y2) || y2 < 2 || y2 > 16 || x2 > 9) continue;
  const trois = (x, y) => { const d = un([0, 1]), e = un([-1, 0, 1]); return [[x - 1, y - e], [x, y + e + d], [x + 1, y - d]]; }, p = [...trois(x1 + 1, y1), ...trois(x2 + 1, y2)];
  if (p[2][0] < p[3][0] && p.every(q => q[1] >= 1) && y1 - a * (x1 + 1)) return { p, g1: [x1 + 1, y1], g2: [x2 + 1, y2], a, b: y1 - a * (x1 + 1) }; } };
const droite = (a, b) => `<i>y</i> = ${a === 1 ? '' : a === -1 ? '−' : n(a)}<i>x</i>${b ? sg(b) : ''}`;
const s3 = [
() => { const { p, g1, g2 } = mayer(), prem = Math.random() < .5, g = prem ? g1 : g2, l = prem ? p.slice(0, 3) : p.slice(3);
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: 0, max: 12, v: 0, axe: 'x' }, { n: '<i>y</i>', min: 0, max: 20, v: 0, axe: 'y' }], ok: g, draw: v => ({ fen: [-1, 13, -1, 21], pas: [1, 2], viseur: v, points: p }), q: `Les points sont rangés selon <i>x</i>.${tableau(p)}Place le point moyen du <b>${prem ? 'premier' : 'second'}</b> groupe de trois points.`,
    aide: `Ne prends que les trois ${prem ? 'premières' : 'dernières'} colonnes.`, expl: `Somme des <i>x</i> : ${somme(xs(l))}, divisée par 3 : ${g[0]}. Somme des <i>y</i> : ${somme(ys(l))}, divisée par 3 : ${g[1]}.`, verif: () => proche(moy(xs(l)), g[0]) && proche(moy(ys(l)), g[1]) }; },
() => { const { g1, g2, a } = mayer();
  return { type: 'nombre', avant: 'pente =', ok: [g2[1] - g1[1], g2[0] - g1[0]], q: `La droite de Mayer passe par G<sub>1</sub>${pt(...g1)} et G<sub>2</sub>${pt(...g2)}. Calcule sa <b>pente</b>.`,
    aide: `Différence des ordonnées divisée par différence des abscisses, dans le même ordre.`, expl: `(${n(g2[1])} − ${n(g1[1])}) : (${g2[0]} − ${g1[0]}) = ${n(a)}.`, verif: () => proche(g1[1] + a * (g2[0] - g1[0]), g2[1]) }; },
() => { const { g1, g2, a, b } = mayer(); const bon = droite(a, b), F = distincts(bon, [droite(-a, b), droite(a, b + 2), droite(a, g1[1]), droite(b || 3, a), droite(a + 1, b)]);
  return { ...choix(bon, F), q: `Quelle est l'équation de la droite qui passe par G<sub>1</sub>${pt(...g1)} et G<sub>2</sub>${pt(...g2)} ?`, aide: `Teste chaque équation avec les coordonnées de G<sub>1</sub>, puis de G<sub>2</sub>.`,
    expl: `Avec ${bon} : en <i>x</i> = ${g1[0]} on obtient ${g1[1]}, et en <i>x</i> = ${g2[0]} on obtient ${g2[1]}.`, verif: () => proche(a * g1[0] + b, g1[1]) && proche(a * g2[0] + b, g2[1]) }; },
() => { const { g1, g2 } = mayer(), [ctx] = un(THEMES);
  const fig = nuage([], { el: [{ t: 'droite', a: g1, b: g2, c: 'bien' }, { t: 'point', x: g1[0], y: g1[1], nom: 'G1', c: 'alerte' }, { t: 'point', x: g2[0], y: g2[1], nom: 'G2', c: 'alerte' }], fen: [-1, 11, -1, 18] });
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: [{ l: `G1 a pour abscisse ${g1[0]}.`, ok: 0 }, { l: `La tendance est ${g2[1] > g1[1] ? 'décroissante' : 'croissante'}.`, ok: 1 }, { l: `La droite passe par ${pt(g2[0], g2[1])}.`, ok: 0 }], q: `Droite de Mayer ${ctx} :${fig}Vrai ou faux ?`,
    aide: `Une droite qui monte de gauche à droite indique une tendance croissante.`, expl: `G1${pt(...g1)}, G2${pt(...g2)} ; la droite ${g2[1] > g1[1] ? 'monte' : 'descend'}.`, verif: () => g2[1] !== g1[1] && g2[0] > g1[0] }; },
() => { const t = [0, un(['température (°C)', 'heures de soleil', 'nombre de visiteurs', 'heure d\'ouverture', 'billets vendus', 'jours de pluie', 'prix d\'un panier', 'âge des clients'])];
  return { type: 'ordre', lignes: [`Ranger les points selon <i>x</i> (${t[1]})`, `Couper la série en deux groupes de même taille`, `Calculer le point moyen de chaque groupe`, `Tracer la droite qui joint ces deux points`, `Lire une estimation sur la droite`], q: `Variable <i>x</i> : ${t[1]}. Ordonne la méthode de Mayer.`,
    aide: `Sans points moyens, pas de droite ; sans rangement, pas de groupes.`, expl: `Ranger, couper, moyennes, droite, estimation.`, verif: () => t[1].length > 2 }; },
() => { const { a, b } = mayer(), x = ent(3, 12), y = a * x + b; if (!Number.isInteger(y) || y < 0) return s3[5]();
  const [ctx, va, vb] = un(THEMES);
  return { type: 'nombre', avant: '<i>y</i> =', ok: [y, 1], q: `${ctx[0].toUpperCase() + ctx.slice(1)}, la droite de Mayer est ${droite(a, b)}. Quelle estimation de <i>y</i> pour <i>x</i> = ${x} ?`,
    aide: `Remplace <i>x</i> par ${x} dans l'équation.`, expl: `<i>y</i> = ${n(a)} × ${x}${sg(b)} = ${y}.`, verif: () => proche((y - b) / a, x) }; },
() => { const { g1, g2 } = mayer(), c = [[g1, g2], [[g1[0], g2[1]], [g2[0], g1[1]]], [g1, [g2[0], g2[1] + 3]], [[g1[0], g1[1] + 3], g2]], F = [-1, 11, -3, 21];
  const img = ([u, v]) => FIG.plan({ fen: F, pas: [1, 3], w: 130, h: 110, el: [{ t: 'droite', a: u, b: v, c: 'bien' }, { t: 'point', x: g1[0], y: g1[1] }, { t: 'point', x: g2[0], y: g2[1] }] });
  const o = c.map(img);
  return { ...choix(o[0], mel(o.slice(1)).slice(0, 2)), q: `G<sub>1</sub> et G<sub>2</sub> sont les deux points marqués. Sur quel dessin la droite de Mayer est-elle bien tracée ?`, aide: `La droite de Mayer doit passer exactement par les deux points moyens.`,
    expl: `Seule la droite qui passe par les deux points marqués convient.`, verif: () => new Set(o).size === 4 }; },
() => { const L = mel([4, 6, 8, 10, 12]), k = L[0], [ctx] = un(THEMES);
  return { ...multi([[`On fait deux groupes de ${k / 2} points`, true], [`Les points sont d'abord rangés selon x`, true], [`La droite passe par les deux points moyens des groupes`, true], [`La droite passe par tous les points`, false], [`La droite relie le premier et le dernier point`, false]]), q: `Droite de Mayer pour ${k} relevés ${ctx}. Coche tout ce qui est vrai.`,
    aide: `Mayer résume chaque moitié par un seul point.`, expl: `On range, on coupe en deux groupes de ${k / 2}, et on joint G1 à G2 : la droite résume la tendance.`, verif: () => k % 2 === 0 }; },
() => { const { a, b, g1, g2 } = mayer(), G = [(g1[0] + g2[0]) / 2, (g1[1] + g2[1]) / 2];
  return { type: 'paires', L: ['Point moyen du 1er groupe', 'Point moyen du 2e groupe', 'Point moyen de toute la série'], R: [pt(...g1), pt(...g2), pt(...G)], q: `La droite de Mayer est ${droite(a, b)} et les groupes ont le même nombre de points. Les abscisses des groupes augmentent. Relie.`,
    aide: `Le point moyen de toute la série est à mi-chemin des deux autres.`, expl: `G est le milieu de [G1G2] : ${pt(...G)}. Il est aussi sur la droite.`, verif: () => proche(a * G[0] + b, G[1]) }; },
() => { const { a, b } = mayer(), x = ent(2, 9), y = a * x + b; if (!Number.isInteger(y) || y < 0 || y > 20) return s3[9]();
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: 0, max: 12, v: x, axe: 'x' }, { n: '<i>y</i>', min: 0, max: 20, v: y ? 0 : 1, axe: 'y' }], ok: [x, y], draw: (v, fin) => ({ fen: [-1, 13, -1, 21], pas: [1, 2], viseur: v, droites: fin ? [[a, b]] : [] }), q: `Droite de Mayer : ${droite(a, b)}. Place le point de cette droite dont l'abscisse est <b>${x}</b>.`,
    aide: `Remplace <i>x</i> par ${x} pour trouver l'ordonnée.`, expl: `${n(a)} × ${x}${sg(b)} = ${y} : le point est ${pt(x, y)}.`, verif: () => proche((y - b) / a, x) }; }
];

/* ---------- 4. La corrélation ---------- */
/* nuage avec un r proche d'une valeur cible */
const avecR = c => { if (c === 1 || c === -1) return forme(c, 7, 0); for (;;) { const x = [1, 2, 3, 4, 5, 6, 7, 8, 9], br = Math.abs(c) > .9 ? 1 : 3, p = x.map(v => [v, c ? Math.max(0, Math.min(10, (c > 0 ? v : 10 - v) + ent(-br, br))) : ent(1, 9)]), r = corr(p); if (Math.abs(r - c) < (Math.abs(c) > .9 ? .04 : .07)) return p; } };
const petit = p => FIG.nuage(p, { fen: FEN, gradue: false, w: 130, h: 100 });
const s4 = [
() => { const c = un([1, .7, 0, -.7, -1]), p = avecR(c), bon = n(c), F = distincts(bon, mel(['1', '0,7', '0', '−0,7', '−1']));
  return { ...choix(bon, F), q: `Quelle valeur de <i>r</i> convient à ce nuage ?${nuage(p)}`, aide: `Le signe dit si le nuage monte ou descend ; la valeur absolue dit s'il est proche d'une droite.`,
    expl: c === 0 ? `Aucune tendance : <i>r</i> est proche de 0.` : `Le nuage ${c > 0 ? 'monte' : 'descend'}${Math.abs(c) === 1 ? ' et les points sont alignés' : ' avec de la dispersion'} : <i>r</i> ≈ ${bon}.`, verif: () => Math.abs(corr(p) - c) < .08 }; },
() => { const R = [1, 0, -1].map(avecR);
  return { type: 'paires', L: R.map(petit), R: ['<i>r</i> = 1', '<i>r</i> ≈ 0', '<i>r</i> = −1'], q: `Relie chaque nuage à son coefficient de corrélation.`, aide: `<i>r</i> positif : ça monte. <i>r</i> négatif : ça descend.`, expl: `Points alignés montants : 1. Alignés descendants : −1. Dispersés : près de 0.`, verif: () => corr(R[0]) > .99 && corr(R[2]) < -.99 && Math.abs(corr(R[1])) < .1 }; },
() => { const L = mel([.97, .93, -.95, -.9, .88, .5, -.4, .2, -.15, .65]).slice(0, 4); if (!L.some(v => Math.abs(v) >= .87) || !L.some(v => Math.abs(v) < .87)) return s4[2]();
  return { type: 'bascule', opts: ['pertinent', 'peu pertinent'], rows: L.map(v => ({ l: `<i>r</i> = ${n(v)}`, ok: Math.abs(v) >= .87 ? 0 : 1 })), q: `Repère du cours : un ajustement par une droite est jugé pertinent si |<i>r</i>| ≥ 0,87. Classe.`, aide: `Le signe ne compte pas ici : regarde la valeur sans le signe.`,
    expl: L.map(v => `|${n(v)}| ${Math.abs(v) >= .87 ? '≥' : '&lt;'} 0,87`).join(' ; '), verif: () => L.every(v => (v * v >= .7569 - 1e-9) === (Math.abs(v) >= .87)) }; },
() => { const L = mel([un([.95, .98]), un([.6, .7]), un([.3, .4]), un([.05, .1])]).map(v => v * un([1, -1])), ord = L.slice().sort((a, b) => Math.abs(b) - Math.abs(a));
  return { type: 'ordre', lignes: ord.map(v => `<i>r</i> = ${n(v)}`), q: `Range les quatre affaires : de la corrélation linéaire la <b>plus forte</b> à la plus faible.`, aide: `La force se lit sur la distance à 0, pas sur le signe.`,
    expl: `Plus |<i>r</i>| est proche de 1, plus les points sont proches d'une droite.`, verif: () => ord.every((v, i) => !i || Math.abs(v) < Math.abs(ord[i - 1])) }; },
() => { const bons = mel([.5, -.8, 0, 1, -1, .99, -.2, .73]).slice(0, 2), mauvais = mel([1.3, -1.2, 2, 1.05, -3, 1.5, 87, -1.01]).slice(0, 2), L = mel([...bons, ...mauvais]);
  return { type: 'bascule', opts: ['possible', 'impossible'], rows: L.map(v => ({ l: `<i>r</i> = ${n(v)}`, ok: Math.abs(v) <= 1 ? 0 : 1 })), q: `Des témoins annoncent des coefficients de corrélation. Lesquels sont possibles ?`, aide: `Entre quelles bornes <i>r</i> se trouve-t-il toujours ?`, expl: `<i>r</i> est toujours compris entre −1 et 1, bornes comprises.`, verif: () => L.filter(v => v * v > 1).length === 2 }; },
() => { const v = un([.91, .94, .96, -.92, -.97, -.89]), [ctx, a, b] = un(THEMES), pos = v > 0;
  return { ...multi([[`Les points sont proches d'une droite`, true], [`Quand x augmente, y a tendance à ${pos ? 'augmenter' : 'diminuer'}`, true], [`La droite d'ajustement ${pos ? 'monte' : 'descend'}`, true], [`${Math.round(Math.abs(v) * 100)} % des points sont sur la droite`, false], [`La pente de la droite vaut ${n(v)}`, false]]), q: `${ctx[0].toUpperCase() + ctx.slice(1)}, entre « ${a} » et « ${b} » : <i>r</i> = ${n(v)}. Coche tout ce qui est vrai.`,
    aide: `<i>r</i> mesure la force et le sens du lien. Ce n'est ni un pourcentage de points, ni la pente.`, expl: `|<i>r</i>| proche de 1 : nuage allongé le long d'une droite, qui ${pos ? 'monte' : 'descend'}.`, verif: () => Math.abs(v) >= .87 }; },
() => { const sens = un([1, -1]), bon = avecR(sens * .97), F = [avecR(-sens * .97), avecR(0), avecR(sens * .7)], o = [bon, ...F].map(petit);
  return { ...choix(o[0], o.slice(1)), q: `Sur quel nuage a-t-on <i>r</i> ≈ ${n(sens * .97)} ?`, aide: `Cherche un nuage qui ${sens > 0 ? 'monte' : 'descend'} et serre bien une droite.`, expl: `Le signe donne le sens, 0,97 indique des points très proches d'une droite.`, verif: () => Math.abs(corr(bon) - sens * .97) < .05 && new Set(o).size === 4 }; },
() => { const s = un([1, -1]), p = avecR(s * .97), [ctx] = un(THEMES);
  return { type: 'bascule', opts: ['positif', 'négatif'], rows: [{ l: 'le signe de <i>r</i>', ok: s > 0 ? 0 : 1 }, { l: 'le signe de la pente', ok: s > 0 ? 0 : 1 }, { l: 'le signe de <i>r</i> si le nuage se retourne (miroir vertical)', ok: s > 0 ? 1 : 0 }], q: `Nuage relevé ${ctx}.${nuage(p)}Positif ou négatif ?`,
    aide: `La pente et <i>r</i> vont toujours dans le même sens.`, expl: `Le nuage ${s > 0 ? 'monte' : 'descend'} : <i>r</i> et la pente sont ${s > 0 ? 'positifs' : 'négatifs'}. Retourné, il ${s > 0 ? 'descendrait' : 'monterait'}.`, verif: () => corr(p) * s > .9 && corr(p.map(([x, y]) => [x, 10 - y])) * s < 0 }; },
() => { const s = un([1, -1]), [ctx] = un(THEMES);
  return { type: 'ordre', lignes: [`<i>r</i> = ${n(s * -un([.96, .9]))}`, `<i>r</i> = ${n(s * -un([.5, .4]))}`, `<i>r</i> = 0`, `<i>r</i> = ${n(s * un([.3, .6]))}`, `<i>r</i> = ${n(s * un([.93, .99]))}`].map((l, i, t) => s > 0 ? l : t[4 - i]), q: `Cinq coefficients relevés ${ctx}. Range-les <b>dans l'ordre croissant</b> (du plus petit nombre au plus grand).`,
    aide: `Ici on range les nombres eux-mêmes : les négatifs viennent avant zéro.`, expl: `Les négatifs d'abord, puis 0, puis les positifs. Attention : l'ordre croissant n'est pas l'ordre de « force » du lien.`, verif: () => Math.abs(s) === 1 }; },
() => { const p = avecR(un([1, -1])), c = corr(p);
  return { type: 'nombre', avant: '<i>r</i> =', ok: [Math.round(c), 1], q: `Les points sont parfaitement alignés.${nuage(p)}Que vaut <i>r</i> ?`, aide: `Alignement parfait : <i>r</i> prend une valeur extrême. Regarde le sens.`,
    expl: `Points alignés ${c > 0 ? 'sur une droite qui monte : r = 1' : 'sur une droite qui descend : r = −1'}.`, verif: () => proche(Math.abs(c), 1) }; }
];

/* ---------- 5. Prévoir ---------- */
const s5 = [
() => { const a = ent(2, 6), b = ent(5, 30), x = ent(12, 30);
  return { type: 'nombre', ok: [a * x + b, 1], apres: 'gaufres', q: `Au stand, la droite d'ajustement est <i>y</i> = ${a}<i>x</i> + ${b} (<i>x</i> : température en °C, <i>y</i> : gaufres vendues). Combien de gaufres prévoir à ${x} °C ?`,
    aide: `Remplace <i>x</i> par la température.`, expl: `${a} × ${x} + ${b} = ${a * x + b}.`, verif: () => (a * x + b - b) / x === a }; },
() => { const a = ent(2, 5), b = ent(5, 25), x = ent(6, 20), y = a * x + b;
  return { type: 'nombre', avant: '<i>x</i> =', ok: [x, 1], q: `Recette d'une buvette : <i>y</i> = ${a}<i>x</i> + ${b} (<i>x</i> : visiteurs en dizaines, <i>y</i> : euros en dizaines). On a encaissé <i>y</i> = ${y}. Estime <i>x</i>.`,
    aide: `Écris l'équation avec ${y} à la place de <i>y</i>.`, expl: `${y} = ${a}<i>x</i> + ${b} donne <i>x</i> = (${y} − ${b}) : ${a} = ${x}.`, verif: () => a * x + b === y }; },
() => { const min = un([8, 10, 12, 15]), max = min + un([10, 12, 15]), V = mel([ent(min + 1, max - 1), ent(min + 1, max - 1), max + ent(3, 15), min - ent(2, 6)]).filter((v, i, t) => t.indexOf(v) === i);
  return { type: 'bascule', opts: ['interpolation', 'extrapolation'], rows: V.map(v => ({ l: `<i>x</i> = ${v}`, ok: v >= min && v <= max ? 0 : 1 })), q: `Les relevés vont de <i>x</i> = ${min} à <i>x</i> = ${max}. Pour chaque prévision, de quoi s'agit-il ?`,
    aide: `Dans la plage observée : interpolation. En dehors : extrapolation.`, expl: `Entre ${min} et ${max} : interpolation ; ailleurs : extrapolation.`, verif: () => V.every(v => (Math.abs(2 * v - min - max) <= max - min) === (v >= min && v <= max)) }; },
() => { const a = ent(2, 9), b = ent(10, 40), [u, v] = un([['degré de plus', 'glaces'], ['euro de publicité en plus', 'billets'], ['heure de soleil en plus', 'boissons'], ['stand en plus', 'visiteurs'], ['musicien en plus', 'spectateurs'], ['jour de fête en plus', 'gaufres']]);
  const bon = `Chaque ${u} correspond à environ ${a} ${v} de plus`;
  return { ...choix(bon, [`On part de ${a} ${v} quand x vaut 0`, `Chaque ${u} correspond à environ ${b} ${v} de plus`, `On vend exactement ${a} ${v} en tout`]), q: `La droite d'ajustement est <i>y</i> = ${a}<i>x</i> + ${b}. Que signifie le nombre <b>${a}</b> ?`,
    aide: `Que devient <i>y</i> quand <i>x</i> augmente de 1 ?`, expl: `Quand <i>x</i> augmente de 1, <i>y</i> augmente de ${a} : c'est la pente.`, verif: () => (a * 2 + b) - (a + b) === a }; },
() => { const a = un([1, 2]), b = ent(1, 3), x = a === 1 ? ent(3, 7) : ent(2, 3), y = a * x + b;
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: 0, max: 10, v: 0, axe: 'x' }, { n: '<i>y</i>', min: 0, max: 10, v: 0, axe: 'y' }], ok: [x, y], draw: v => ({ fen: FEN, viseur: v, droites: [[a, b]] }), q: `Voici la droite d'ajustement. Place le viseur sur la prévision pour <i>x</i> = ${x}.`,
    aide: `Monte depuis ${x} jusqu'à la droite.`, expl: `La droite passe par ${pt(x, y)} : on prévoit <i>y</i> = ${y}.`, verif: () => y - a * x === b && y <= 10 }; },
() => { const a = ent(2, 6), b = ent(5, 20), x = ent(5, 15), y = a * x + b, d = un([-6, -4, -3, 3, 4, 6]), reel = y + d;
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: [{ l: `La droite prévoit ${y}.`, ok: 0 }, { l: `La valeur observée est ${d > 0 ? 'au-dessus' : 'en dessous'} de la prévision.`, ok: 0 }, { l: `Comme la prévision est différente, la droite est forcément fausse.`, ok: 1 }], q: `Prévision avec <i>y</i> = ${a}<i>x</i> + ${b} pour <i>x</i> = ${x}. On observe en réalité ${reel}. Vrai ou faux ?`,
    aide: `Calcule d'abord ce que prévoit la droite.`, expl: `Prévu : ${a} × ${x} + ${b} = ${y}. La droite donne une tendance : de petits écarts sont normaux.`, verif: () => reel - a * x - b === d }; },
() => { const [ctx, va] = un(THEMES), min = un([10, 12, 15]), max = min + 15, loin = max * 3;
  return { ...multi([[`Une prévision pour x = ${min + 5} est une interpolation`, true], [`Une prévision pour x = ${loin} est peu fiable`, true], [`Une prévision est toujours exacte`, false], [`Hors des données, la tendance peut changer`, true], [`Plus x est loin des données, plus on peut se fier à la droite`, false]]), q: `Données ${ctx} : ${va} entre ${min} et ${max}. Coche tout ce qui est vrai.`,
    aide: `La droite résume ce qu'on a observé, pas ce qu'on n'a pas vu.`, expl: `Dans la plage observée, l'estimation est raisonnable ; loin en dehors, rien ne garantit que la tendance continue.`, verif: () => loin > max && min + 5 < max }; },
() => { const a = ent(2, 6), b = ent(10, 30), X = mel([2, 3, 4, 5, 6, 7, 8, 10]).slice(0, 3);
  return { type: 'paires', L: X.map(x => `<i>x</i> = ${x}`), R: X.map(x => `<i>y</i> = ${a * x + b}`), q: `Droite d'ajustement : <i>y</i> = ${a}<i>x</i> + ${b}. Relie chaque <i>x</i> à son estimation.`, aide: `Multiplie par la pente, puis ajoute ${b}.`,
    expl: X.map(x => `${a} × ${x} + ${b} = ${a * x + b}`).join(' ; '), verif: () => X.every(x => (a * x + b - b) % a === 0) && new Set(X).size === 3 }; },
() => { const a = ent(2, 5), b = ent(4, 20), x = ent(3, 12), y = a * x + b;
  return { type: 'ordre', lignes: [`Équation : <i>y</i> = ${a}<i>x</i> + ${b}`, `On remplace <i>y</i> : ${y} = ${a}<i>x</i> + ${b}`, `On retire ${b} : ${y - b} = ${a}<i>x</i>`, `On divise par ${a} : <i>x</i> = ${x}`], q: `Hulotte cherche <i>x</i> quand <i>y</i> = ${y}. Remets ses lignes dans l'ordre.`, aide: `On part de l'équation de la droite.`, expl: `Remplacer, soustraire, diviser.`, verif: () => (y - b) / a === x }; },
() => { const a = -ent(2, 5), b = ent(60, 90), x = ent(4, 10), y = a * x + b, bon = String(y);
  return { ...choix(bon, distincts(bon, [n(b - x), n(b - a), n(b + a), n(-a * x), n(y - 2)])), q: `Au parking : places libres <i>y</i> = ${b} − ${-a}<i>x</i>, avec <i>x</i> voitures arrivées (en dizaines). Combien de places libres prévoir pour <i>x</i> = ${x} ?`,
    aide: `On enlève ${-a} places par dizaine de voitures.`, expl: `${b} − ${-a} × ${x} = ${y}.`, verif: () => y + (-a) * x === b }; }
];

/* ---------- 6. Boss : corrélation et causalité ---------- */
const AFF = [['les ventes de glaces et le nombre de noyades', 'la chaleur'], ['la taille des chaussures des enfants et leur niveau de lecture', 'l\'âge'], ['le nombre de pompiers envoyés et les dégâts d\'un incendie', 'la taille de l\'incendie'], ['les parapluies ouverts et les flaques sur le sol', 'la pluie'], ['le nombre de bars et le nombre d\'écoles dans des villes', 'la population'], ['les lunettes de soleil vendues et les coups de soleil', 'le soleil'], ['les ventes de chocolat chaud et les accidents sur le verglas', 'le froid'], ['le nombre de médecins et le nombre de malades par ville', 'la population']];
const s6 = [
() => { const [duo, cache] = un(AFF), F = mel(['le hasard uniquement', 'la couleur des murs', 'la première grandeur cause forcément la seconde', 'l\'heure du journal télévisé']).slice(0, 3);
  return { ...choix(cache, F), q: `On observe une forte corrélation entre ${duo}. Quelle explication est la plus probable ?`, aide: `Cherche une troisième grandeur qui agit sur les deux.`, expl: `${cache[0].toUpperCase() + cache.slice(1)} influence les deux grandeurs : c'est un facteur caché.`, verif: () => AFF.some(x => x[0] === duo && x[1] === cache) }; },
() => { const [duo, cache] = un(AFF), r = un([.91, .93, .95, .97]);
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: [{ l: 'Les deux grandeurs varient ensemble.', ok: 0 }, { l: 'On a prouvé que l\'une cause l\'autre.', ok: 1 }, { l: `Un facteur comme ${cache} peut expliquer le lien.`, ok: 0 }], q: `Entre ${duo} : <i>r</i> = ${n(r)}. Vrai ou faux ?`, aide: `Une corrélation dit « ensemble », pas « à cause de ».`,
    expl: `<i>r</i> élevé : les grandeurs varient ensemble. Cela ne prouve aucune cause.`, verif: () => r >= .87 }; },
() => { const t = mel([['Plus il fait chaud, plus on vend de glaces', 0], ['Plus on roule, plus le réservoir se vide', 0], ['Plus on arrose (sans excès), plus la plante assoiffée pousse', 0], ['Les villes avec plus d\'antennes ont plus de naissances', 1], ['Les élèves qui ont de grands pieds lisent mieux', 1], ['Les quartiers avec plus de pharmacies ont plus de boulangeries', 1], ['Plus on travaille d\'heures, plus on gagne avec un salaire horaire', 0], ['Les jours où l\'on vend des bonnets, on vend des bûches', 1]]).slice(0, 4); if (t.every(v => v[1] === t[0][1])) return s6[2]();
  return { type: 'bascule', opts: ['cause directe', 'pas directe'], rows: t.map(([l, k]) => ({ l, ok: k })), q: `Pour chaque constat : la première grandeur agit-elle <b>directement</b> sur la seconde ?`, aide: `Si on changeait seulement la première, la seconde changerait-elle ?`,
    expl: `Antennes, pieds, pharmacies, bonnets : un autre facteur (taille de la ville, âge, froid) explique le lien.`, verif: () => t.every(([l, k]) => k === +/antennes|pieds|pharmacies|bonnets/.test(l)) }; },
() => { const [duo, cache] = un(AFF);
  return { ...multi([['Une corrélation forte ne prouve pas une cause', true], [`Il faut se demander si ${cache} agit sur les deux`, true], ['Si r est proche de 1, la cause est certaine', false], ['Une autre enquête ou une expérience peut aider', true], ['Si r est négatif, il n\'y a aucun lien', false]]), q: `Un journal affirme un lien de cause entre ${duo}. Coche les bons réflexes.`, aide: `Qu'est-ce qui peut se cacher derrière un lien ?`,
    expl: `Cause, facteur caché, hasard : la corrélation seule ne permet pas de trancher.`, verif: () => cache.length > 0 }; },
() => { const L = mel(AFF).slice(0, 3); if (new Set(L.map(l => l[1])).size < 3) return s6[4]();
  return { type: 'paires', L: L.map(l => l[0]), R: L.map(l => l[1]), q: `Relie chaque lien étrange au facteur caché qui l'explique.`, aide: `Qu'est-ce qui fait bouger les deux grandeurs en même temps ?`, expl: L.map(l => `${l[0]} : ${l[1]}.`).join('<br>'), verif: () => new Set(L.map(l => l[1])).size === 3 }; },
() => { const a = un([2, 3, 5]), b = ent(5, 20), age = un([40, 60, 80, 100]);
  const bon = 'La prévision n\'a aucun sens : on est trop loin des données';
  return { ...choix(bon, [`Exact : à ${age} ans, on mesurera ${a * age + b + 60} cm`, 'La droite est fausse dès le départ', 'Il suffit d\'arrondir le résultat']), q: `Entre 5 et 10 ans, la taille d'enfants suit une droite. On l'utilise pour prévoir la taille à ${age} ans. Qu'en penses-tu ?`, aide: `La croissance continue-t-elle au même rythme toute la vie ?`, expl: `C'est une extrapolation très lointaine : la croissance s'arrête.`, verif: () => age > 10 }; },
() => { const k = un([3, 4, 5]), [ctx] = un(THEMES);
  const L = [['Avec ' + k + ' points seulement, la droite est fragile', true], ['Un point très isolé peut changer beaucoup la droite', true], ['Il faut regarder le nuage avant de calculer', true], ['Un point bizarre doit toujours être effacé', false], ['Toute série de points suit une droite', false]];
  return { ...multi(L), q: `Hulotte n'a que ${k} relevés ${ctx}. Coche les affirmations justes.`, aide: `Peu de données : le hasard pèse lourd.`, expl: `Peu de points et un point isolé rendent la conclusion fragile ; on vérifie avant d'écarter une valeur.`, verif: () => L.filter(x => x[1]).length === 3 }; },
() => { const [duo, cache] = un(AFF);
  return { type: 'ordre', lignes: [`Observer le nuage : ${duo}`, 'Calculer la corrélation', `Chercher un facteur caché, comme ${cache}`, 'Conclure avec prudence'], q: `Ordonne la démarche d'une enquête sérieuse.`, aide: `On regarde avant de calculer, et on conclut en dernier.`, expl: `Nuage, calcul, recherche d'explications, conclusion.`, verif: () => duo.length > 0 }; },
() => { const p = forme(1, 6, 1), x = ent(1, 9), y = ent(1, 9); if (Math.abs(y - x) < 4) return s6[8]();
  const i = 6, c = [...p, [x, y]], noms = 'ABC'.split(''), choisi = mel([[x, y], p[1], p[4]]), k = choisi.findIndex(q => q[0] === x && q[1] === y);
  if (p.some(q => q[0] === x)) return s6[8]();
  return { ...choix(noms[k], noms.filter((_, j) => j !== k)), q: `Un relevé ne colle pas avec les autres. Lequel ?${nuage(c, { el: choisi.map((q, j) => ({ t: 'point', x: q[0], y: q[1], nom: noms[j], c: 'alerte' })) })}`,
    aide: `Imagine la droite suivie par la plupart des points.`, expl: `Le point ${noms[k]}${pt(x, y)} est loin de la tendance : c'est un point à vérifier.`, verif: () => Math.abs(y - x) >= 4 && p.every(q => Math.abs(q[1] - q[0]) <= 1) }; },
() => { const a = ent(3, 9), x = un([10, 20, 30]), b = ent(5, 15);
  return { type: 'nombre', avant: '<i>y</i> =', ok: [a * x + b, 1], q: `Un article prévoit les ventes avec <i>y</i> = ${a}<i>x</i> + ${b}, mais les données allaient de 1 à 5. Que donne la droite pour <i>x</i> = ${x} ? (Puis méfie-toi du résultat.)`,
    aide: `Fais le calcul ; la prudence vient après.`, expl: `${a} × ${x} + ${b} = ${a * x + b}. C'est une extrapolation lointaine : ce nombre est peu fiable.`, verif: () => (a * x + b - b) / a === x }; }
];

const SECTEURS = [
  { nom: 'Le bureau', but: 'Lire un nuage', q: s1, idees: ['lire', 'placer', 'tendance', 'compter', 'tableau', 'affirmations', 'coordonnees', 'forme', 'choisir', 'extreme'],
    recit: 'Le stand de gaufres de la kermesse perd de l\'argent. Hulotte allume sa lampe et place les relevés sur un quadrillage.', memo: 'Chaque couple (<i>x</i> ; <i>y</i>) est un point. L\'ensemble forme le nuage.<br>Nuage qui monte : les deux grandeurs augmentent ensemble.', fin: 'Les points sont placés. Quelque chose monte avec la chaleur.' },
  { nom: 'Le tableau', but: 'Point moyen', q: s2, idees: ['moyenne', 'G', 'placerG', 'vraifaux', 'methode', 'manquante', 'reperer', 'affirmations', 'paires', 'deux'],
    recit: 'Au tableau de liège, un fil rouge cherche le centre du nuage. Hulotte veut un seul point qui résume tout.', memo: 'Point moyen G(<i>x̄</i> ; <i>ȳ</i>) : <i>x̄</i> est la moyenne des abscisses, <i>ȳ</i> celle des ordonnées.', fin: 'Le centre est trouvé : une journée typique au stand.' },
  { nom: 'La loupe', but: 'Droite de Mayer', q: s3, idees: ['groupe', 'pente', 'equation', 'lecture', 'methode', 'prevoir', 'tracer', 'affirmations', 'trois', 'point'],
    recit: 'Sous la loupe, deux moitiés d\'une même histoire. Une droite pourrait les relier.', memo: 'Ranger selon <i>x</i>, couper en deux groupes, calculer G<sub>1</sub> et G<sub>2</sub>.<br>Droite de Mayer : la droite (G<sub>1</sub>G<sub>2</sub>).', fin: 'La droite est tracée. La tendance devient lisible.' },
  { nom: 'Le dossier', but: 'Coefficient de corrélation', q: s4, idees: ['estimer', 'paires', 'pertinent', 'ordre', 'impossible', 'interpreter', 'choisir', 'signe', 'comparer', 'aligne'],
    recit: 'Hulotte ouvre le dossier secret : un nombre dit à quel point les indices suivent une droite.', memo: '−1 ≤ <i>r</i> ≤ 1. Signe : le sens du nuage.<br>|<i>r</i>| proche de 1 (repère : au moins 0,87) : ajustement pertinent.', fin: 'Le coefficient confirme le lien. Reste à prévoir la suite.' },
  { nom: 'Le tram', but: 'Prévoir avec prudence', q: s5, idees: ['prevoir', 'inverse', 'plage', 'pente', 'lire', 'ecart', 'fiabilite', 'paires', 'methode', 'decroissant'],
    recit: 'Dans le tram du retour, Hulotte prépare les commandes pour le week-end suivant.', memo: 'Prévoir : remplacer <i>x</i> dans <i>y</i> = <i>ax</i> + <i>b</i>.<br>Interpolation : dans la plage des données. Extrapolation : en dehors, prudence.', fin: 'La commande est prête. Mais un journal annonce une nouvelle étrange…' },
  { nom: 'Le coffre', but: 'Corrélation et cause', q: s6, boss: true, idees: ['facteur', 'vraifaux', 'cause', 'reflexes', 'paires', 'extrapoler', 'fragile', 'demarche', 'aberrant', 'calcul'],
    recit: 'Le coffre renferme la caisse du stand et un article qui crie au coupable. Ne te laisse pas piéger.', memo: 'Corrélation n\'est pas causalité : un troisième facteur, le hasard ou un point isolé peuvent tromper.', fin: 'Le coupable n\'existait pas : par temps frais, on vend moins de gaufres. Affaire classée !' }
];
/* range les modèles pour que deux voisins ne se répondent pas de la même façon */
const alterne = s => { const reste = s.q.map((g, k) => ({ g, i: s.idees[k], t: g().type })), L = [];
  while (reste.length) { const nb = t => reste.filter(e => e.t === t).length; let c = reste.filter(e => !L.length || e.t !== L.at(-1).t); if (!c.length) c = reste; const e = c.reduce((a, b) => nb(b.t) > nb(a.t) ? b : a); reste.splice(reste.indexOf(e), 1); L.push(e); }
  s.q = L.map(e => e.g); s.idees = L.map(e => e.i); };
SECTEURS.forEach(alterne);
const API = { code: '5BUAA1', titre: 'La Piste des gaufres', sujet: 'Statistique à deux variables, 5e (2 périodes)', accroche: 'Le stand de gaufres de la kermesse perd de l\'argent. Vol ou météo ? Hulotte suit les points.', SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
