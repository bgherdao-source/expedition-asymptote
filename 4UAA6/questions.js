/* 4UAA6 : géométrie analytique plane. verif() refait le calcul par un autre chemin (utilisé par Jeux/tester.js). */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, n, sg, par, fr, rat, rac, racs, pt, bloc, choix, multi, col, vec, distincts, pgcd } = O;
const x = '<i>x</i>', y = '<i>y</i>', t = '<i>t</i>', S2 = '<sup>2</sup>';
const proche = (a, b) => Math.abs(a - b) < 1e-6;
/* somme de termes [coefficient, lettre] */
const som = l => { let s = ''; l.forEach(([k, v]) => { if (!k) return; const m = Math.abs(k); s += s ? (k < 0 ? ' − ' : ' + ') : (k < 0 ? '−' : ''); s += (m === 1 && v ? '' : n(m)) + v; }); return s || '0'; };
const D = (a, b, c) => `${som([[a, x], [b, y], [c, '']])} = 0`;
const MR = (m, p) => `${y} = ${som([[m, x], [p, '']])}`;
const car = (v, a) => a ? `(${v}${sg(-a)})${S2}` : `${v}${S2}`;
const cercleEq = (a, b, r) => `${car(x, a)} + ${car(y, b)} = ${n(r * r)}`;
const V = (a, b) => [b[0] - a[0], b[1] - a[1]];
const det = (u, v) => u[0] * v[1] - u[1] * v[0];
const sc = (u, v) => u[0] * v[0] + u[1] * v[1];
const alea = (a, b) => [ent(a, b), ent(a, b)];
const nonNul = (a, b) => { let v; do v = alea(a, b); while (!v[0] && !v[1]); return v; };
const simpl = (a, b) => { const g = pgcd(a, b) || 1; a /= g; b /= g; return a < 0 || (a === 0 && b < 0) ? [-a, -b] : [a, b]; };
/* équation cartésienne réduite de la droite passant par P, de vecteur directeur u */
const droitePar = (P, u) => { let [a, b, c] = [u[1], -u[0], u[0] * P[1] - u[1] * P[0]]; const g = pgcd(pgcd(a, b), c) || 1; a /= g; b /= g; c /= g; if (a < 0 || (!a && b < 0)) { a = -a; b = -b; c = -c; } return [a, b, c]; };
const sur = ([a, b, c], P) => a * P[0] + b * P[1] + c === 0;
const repere = (el, fen = [-6, 6, -6, 6]) => FIG.plan({ fen, el, w: 280 });
const point = (p, nom, c, pos) => ({ t: 'point', x: p[0], y: p[1], nom, c, pos });
const pl = v => v ? sg(v) : '';
const vide = l => new Set(l).size === l.length;

/* ---------- 1. Vecteurs ---------- */
const s1 = [
() => { let A, B; do { A = alea(-5, 5); B = alea(-5, 5); } while (Math.abs(A[0] - B[0]) < 2 || Math.abs(A[1] - B[1]) < 1); const u = V(A, B);
  return { type: 'cadrans', d: [{ n: x, min: -10, max: 10, v: 0 }, { n: y, min: -10, max: 10, v: 0 }], ok: u,
    q: `Quelles sont les composantes du vecteur ${vec('AB')} dessiné ?${repere([{ t: 'vec', a: A, b: B }, point(A, 'A', 'vif', 'bg'), point(B, 'B', 'vif')])}`,
    aide: `Pars de <i>A</i> et compte les carreaux pour arriver en <i>B</i> : d'abord horizontalement, puis verticalement.`,
    expl: `De <i>A</i>${pt(...A)} à <i>B</i>${pt(...B)} : ${vec('AB')} = ${col(...u)} (arrivée moins départ).`, verif: () => A[0] + u[0] === B[0] && A[1] + u[1] === B[1] }; },
() => { const [A, B, C, E] = mel(['A', 'B', 'C', 'D', 'E', 'M', 'N', 'P', 'Q', 'R']).slice(0, 4), v = (a, b) => vec(a + b);
  const cas = un([[`${v(A, B)} + ${v(B, C)} − ${v(E, C)}`, [A, E]], [`${v(B, C)} + ${v(A, B)} + ${v(C, E)}`, [A, E]], [`${v(A, C)} − ${v(B, C)} + ${v(B, E)}`, [A, E]], [`${v(A, B)} − ${v(E, B)} + ${v(E, C)}`, [A, C]]]);
  const [s, r] = cas, bon = v(...r), P = {}; [A, B, C, E].forEach((l, i) => { P[l] = [3 ** i, 7 ** i + i]; });
  return { ...choix(bon, distincts(bon, mel([v(r[1], r[0]), v(A, B), v(B, E), v(C, A), v(E, B), v(C, E)]), 3)), q: `Simplifie :${bloc(s)}`,
    aide: `Transforme d'abord chaque « moins » en « plus » en retournant le vecteur, puis enchaîne avec la relation de Chasles.`,
    expl: `On remplace −${vec('XY')} par ${vec('YX')}, on met les vecteurs bout à bout et Chasles donne ${bon}.`,
    verif: () => { let tot = [0, 0]; (' + ' + s).replace(/<[^>]+>/g, '').split(/ (?=[+−] )/).filter(m => m.trim()).forEach(m => { const z = m.trim(), k = z[0] === '−' ? -1 : 1, a = z.at(-2), b = z.at(-1); tot = [0, 1].map(j => tot[j] + k * (P[b][j] - P[a][j])); }); return V(P[r[0]], P[r[1]]).every((c, j) => c === tot[j]); } }; },
() => { const u = nonNul(-5, 5), v = nonNul(-5, 5), k = un([2, 3, -2]), l = un([-3, -2, 2]), i = ent(0, 1), r = k * u[i] + l * v[i];
  return { type: 'nombre', avant: `${i ? 'ordonnée' : 'abscisse'} :`, ok: [r, 1], q: `${vec('u')} = ${col(...u)} et ${vec('v')} = ${col(...v)}. Quelle est la <b>${i ? 'seconde' : 'première'} composante</b> de ${n(k)} ${vec('u')} ${l < 0 ? '−' : '+'} ${n(Math.abs(l))} ${vec('v')} ?`,
    aide: `On multiplie chaque composante par le réel, puis on additionne composante par composante.`,
    expl: `${n(k)} · ${par(u[i])} + ${par(l)} · ${par(v[i])} = ${n(r)}.`, verif: () => { let s = 0; for (let j = 0; j < Math.abs(k); j++) s += Math.sign(k) * u[i]; for (let j = 0; j < Math.abs(l); j++) s += Math.sign(l) * v[i]; return s === r; } }; },
() => { let A, B, C; do { A = alea(-5, 2); B = alea(-4, 5); C = alea(-4, 5); } while (Math.abs(det(V(A, B), V(A, C))) < 6 || [0, 1].some(j => Math.abs(A[j] + C[j] - B[j]) > 9)); const Dd = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
  return { type: 'cadrans', d: [{ n: `${x}<sub>D</sub>`, min: -9, max: 9, v: Dd[0] ? 0 : 1 }, { n: `${y}<sub>D</sub>`, min: -9, max: 9, v: 0 }], ok: Dd,
    q: `Le trésor est au quatrième sommet : trouve <i>D</i> pour que <i>ABCD</i> soit un parallélogramme, avec <i>A</i>${pt(...A)}, <i>B</i>${pt(...B)} et <i>C</i>${pt(...C)}.`,
    aide: `Dans le parallélogramme <i>ABCD</i> (dans cet ordre), on a ${vec('AD')} = ${vec('BC')}.`,
    expl: `${vec('BC')} = ${col(...V(B, C))} ; <i>D</i> = <i>A</i> + ${vec('BC')} = ${pt(...Dd)}.`, verif: () => (A[0] + C[0]) / 2 === (B[0] + Dd[0]) / 2 && (A[1] + C[1]) / 2 === (B[1] + Dd[1]) / 2 }; },
() => { const u = simpl(...nonNul(-4, 4)), k = mel([2, 3, -1, -2, -3]), vrais = [[k[0] * u[0], k[0] * u[1]], [k[1] * u[0], k[1] * u[1]]], faux = distincts(String(vrais[0]), [], 0); faux.length = 0;
  for (const c of mel([[u[1], u[0]], [-u[0], u[1]], [u[0] + 2, u[1] + 2], [2 * u[0], 3 * u[1]], [u[1], -u[0]], [u[0] + 1, u[1] - 1]])) if (det(u, c) && faux.length < 2 && !faux.some(f => String(f) === String(c))) faux.push(c);
  return { ...multi([...vrais.map(c => [col(...c), true]), ...faux.map(c => [col(...c), false])]), q: `Coche les vecteurs linéairement dépendants de ${vec('u')} = ${col(...u)}.`,
    aide: `${vec('u')} (<i>a</i> ; <i>b</i>) et ${vec('v')} (<i>c</i> ; <i>d</i>) sont dépendants si <i>ad</i> − <i>bc</i> = 0.`,
    expl: `Les multiples de ${vec('u')} sont ${vrais.map(c => col(...c)).join(' et ')} : le déterminant y vaut 0.`, verif: () => vrais.every(c => det(u, c) === 0) && faux.every(c => det(u, c) !== 0) }; },
() => { const u = simpl(...nonNul(-4, 4)), a = un([2, 3, 4, 5]), b = sauf(-7, 7, 0, a, -a), U = [a * u[0], a * u[1]], W = [b * u[0], b * u[1]], g = pgcd(a, b);
  return { type: 'nombre', avant: '<i>k</i> =', ok: [b / g, a / g], q: `Pour quel réel <i>k</i> a-t-on ${vec('v')} = <i>k</i> ${vec('u')}, avec ${vec('u')} = ${col(...U)} et ${vec('v')} = ${col(...W)} ?`,
    aide: `Regarde une composante non nulle : <i>k</i> = composante de ${vec('v')} divisée par celle de ${vec('u')}. Vérifie avec l'autre.`,
    expl: `<i>k</i> = ${rat(b, a)}, et le même réel convient pour les deux composantes.`, verif: () => [0, 1].every(j => proche(b / a * U[j], W[j])) }; },
() => { const P = { A: [0, 0], B: [4, 0], C: [5, 3], D: [1, 3], O: [2.5, 1.5] }, fig = repere(['AB', 'BC', 'CD', 'DA', 'AC', 'BD'].map(s => ({ t: 'seg', a: P[s[0]], b: P[s[1]], c: 'doux' })).concat(Object.keys(P).map(k => point(P[k], k, 'vif', k === 'A' || k === 'B' ? 'bg' : 'hd'))), [-1, 6.5, -1.2, 4.2]);
  const eg = [['AB', 'DC'], ['AD', 'BC'], ['AO', 'OC'], ['DO', 'OB']], diff = [['AB', 'CD'], ['AD', 'CB'], ['AO', 'CO'], ['BO', 'DO'], ['AC', 'BD'], ['AB', 'AD']];
  const L = mel([un(eg), un(diff), ...mel([...eg, ...diff]).slice(0, 4)]).filter((v, i, l) => l.indexOf(v) === i).slice(0, 3), vf = p => eg.includes(p);
  if (L.every(vf)) L[0] = un(diff); if (!L.some(vf)) L[0] = un(eg);
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: L.map(p => ({ l: `${vec(p[0])} = ${vec(p[1])}`, ok: vf(p) ? 0 : 1 })), q: `<i>ABCD</i> est un parallélogramme de centre <i>O</i>.${fig}`,
    aide: `Deux vecteurs égaux ont la même direction, le même sens et la même longueur.`, expl: `Sont vraies : ${L.filter(vf).map(p => `${vec(p[0])} = ${vec(p[1])}`).join(', ')}.`,
    verif: () => L.every(p => V(P[p[0][0]], P[p[0][1]]).every((c, j) => c === V(P[p[1][0]], P[p[1][1]])[j]) === vf(p)) }; },
() => { const u = nonNul(-4, 4), v = nonNul(-4, 4); const f = [[`${vec('u')} + ${vec('v')}`, 1, 1], [`${vec('u')} − ${vec('v')}`, 1, -1], [`2${vec('u')} + ${vec('v')}`, 2, 1], [`${vec('v')} − 2${vec('u')}`, -2, 1], [`−${vec('u')}`, -1, 0], [`3${vec('v')}`, 0, 3]];
  const c = f.map(([nom, a, b]) => [nom, [a * u[0] + b * v[0], a * u[1] + b * v[1]], a, b]), L = [], vu = []; for (const e of mel(c)) if (L.length < 3 && !vu.includes(String(e[1]))) { vu.push(String(e[1])); L.push(e); } while (L.length < 3) L.push([`${L.length + 4}${vec('u')}`, [(L.length + 4) * u[0], (L.length + 4) * u[1]], L.length + 4, 0]);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => col(...e[1])), q: `${vec('u')} = ${col(...u)} et ${vec('v')} = ${col(...v)}. Relie chaque vecteur à ses composantes.`,
    aide: `Calcule composante par composante, en faisant attention aux signes.`, expl: L.map(e => `${e[0]} = ${col(...e[1])}`).join(' ; '),
    verif: () => L.every(e => e[1][0] - e[2] * u[0] === e[3] * v[0] && e[1][1] - e[2] * u[1] === e[3] * v[1]) && vide(L.map(e => String(e[1]))) }; },
() => { let u, v; do { u = nonNul(-3, 3); v = nonNul(-3, 3); } while (det(u, v) === 0); const k = un([1, 2]), r = [k * u[0] - v[0], k * u[1] - v[1]], nom = `${k === 1 ? '' : k}${vec('u')} − ${vec('v')}`, bon = col(...r);
  return { ...choix(bon, distincts(bon, mel([col(k * u[0] + v[0], k * u[1] + v[1]), col(-r[0], -r[1]), col(u[0] - k * v[0], u[1] - k * v[1]), col(r[1], r[0]), col(r[0] + 1, r[1] - 1)]), 3)), q: `Lis les vecteurs sur la figure. Quelles sont les composantes de ${nom} ?${repere([{ t: 'vec', a: [-4, 1], b: [-4 + u[0], 1 + u[1]], nom: 'u' }, { t: 'vec', a: [1, -2], b: [1 + v[0], -2 + v[1]], nom: 'v', c: 'alerte' }])}`,
    aide: `Lis d'abord les composantes de chacun en comptant les carreaux de l'origine à l'extrémité de la flèche.`,
    expl: `${vec('u')} = ${col(...u)}, ${vec('v')} = ${col(...v)}, donc ${nom} = ${bon}.`, verif: () => r[0] + v[0] === k * u[0] && r[1] + v[1] === k * u[1] }; },
() => { const L = [0, 1, 2].map(i => { const A = alea(-4, 4), u = simpl(...nonNul(-3, 3)), k = un([2, 3, -1]), oui = i === 0 ? true : i === 1 ? false : Math.random() < .5, B = [A[0] + u[0], A[1] + u[1]], C = [A[0] + k * u[0] + (oui ? 0 : un([-1, 1])), A[1] + k * u[1]]; return { A, B, C, o: det(V(A, B), V(A, C)) === 0 }; });
  return { type: 'bascule', opts: ['alignés', 'pas alignés'], rows: mel(L).map(e => ({ l: `${pt(...e.A)}, ${pt(...e.B)}, ${pt(...e.C)}`, ok: e.o ? 0 : 1 })), q: `Les trois points de chaque ligne sont-ils alignés ?`,
    aide: `Forme deux vecteurs avec ces points, puis teste s'ils sont linéairement dépendants.`, expl: L.map(e => `${col(...V(e.A, e.B))} et ${col(...V(e.A, e.C))} : déterminant ${n(det(V(e.A, e.B), V(e.A, e.C)))}`).join(' ; ') + '.',
    verif: () => L.every(e => { const [a, b, c] = [e.A, e.B, e.C], aire = a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]); return (aire === 0) === e.o; }) }; }
];

/* ---------- 2. Coordonnées ---------- */
const triplets = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
const s2 = [
() => { const I = alea(-4, 4), d = nonNul(-4, 4), A = [I[0] - d[0], I[1] - d[1]], B = [I[0] + d[0], I[1] + d[1]];
  return { type: 'cadrans', d: [{ n: `${x}<sub>I</sub>`, min: -9, max: 9, v: I[0] ? 0 : 1 }, { n: `${y}<sub>I</sub>`, min: -9, max: 9, v: 0 }], ok: I, q: `La cachette est au milieu de [<i>AB</i>], avec <i>A</i>${pt(...A)} et <i>B</i>${pt(...B)}. Trouve <i>I</i>.`,
    aide: `Le milieu a pour coordonnées les moyennes des coordonnées des extrémités.`, expl: `<i>I</i> = (${fr(`${n(A[0])}${pl(B[0])}`, 2)} ; ${fr(`${n(A[1])}${pl(B[1])}`, 2)}) = ${pt(...I)}.`, verif: () => (I[0] - A[0]) ** 2 + (I[1] - A[1]) ** 2 === (I[0] - B[0]) ** 2 + (I[1] - B[1]) ** 2 && det(V(A, B), V(A, I)) === 0 }; },
() => { const A = nonNul(-5, 5), d = nonNul(-4, 4), I = [A[0] + d[0], A[1] + d[1]], B = [I[0] + d[0], I[1] + d[1]], bon = pt(...B);
  return { ...choix(bon, distincts(bon, mel([pt((A[0] + I[0]) / 2, (A[1] + I[1]) / 2), pt(A[0] - d[0], A[1] - d[1]), pt(d[0], d[1]), pt(A[0] + I[0], A[1] + I[1]), pt(B[1], B[0]), pt(B[0] + 1, B[1])]), 3)), q: `<i>I</i>${pt(...I)} est le milieu de [<i>AB</i>] et <i>A</i>${pt(...A)}. Où se trouve <i>B</i> ?`,
    aide: `Pour aller de <i>I</i> à <i>B</i>, on fait le même déplacement que pour aller de <i>A</i> à <i>I</i>.`, expl: `${vec('IB')} = ${vec('AI')} = ${col(...d)}, donc <i>B</i> = ${bon}.`, verif: () => (A[0] + B[0]) / 2 === I[0] && (A[1] + B[1]) / 2 === I[1] }; },
() => { const [a, b, c] = un(triplets.slice(0, 3)), k = mel([a, b]), A = alea(-5, 5), B = [A[0] + k[0] * un([-1, 1]), A[1] + k[1] * un([-1, 1])];
  return { type: 'nombre', avant: '<i>AB</i> =', ok: [c, 1], q: `La barque va en ligne droite de <i>A</i>${pt(...A)} à <i>B</i>${pt(...B)}. Quelle distance parcourt-elle ?`,
    aide: `La distance est la norme du vecteur ${vec('AB')} : Pythagore sur ses composantes.`, expl: `${vec('AB')} = ${col(...V(A, B))} ; <i>AB</i> = ${rac(`${k[0] ** 2} + ${k[1] ** 2}`)} = ${c}.`, verif: () => sc(V(A, B), V(A, B)) === c * c }; },
() => { const G = alea(-3, 3), A = alea(-4, 4), B = alea(-4, 4), C = [3 * G[0] - A[0] - B[0], 3 * G[1] - A[1] - B[1]];
  return { type: 'cadrans', d: [{ n: `${x}<sub>G</sub>`, min: -9, max: 9, v: G[0] ? 0 : 1 }, { n: `${y}<sub>G</sub>`, min: -9, max: 9, v: 0 }], ok: G, q: `Trois îlots : <i>A</i>${pt(...A)}, <i>B</i>${pt(...B)}, <i>C</i>${pt(...C)}. Place le centre de gravité <i>G</i> du triangle.`,
    aide: `Additionne les trois abscisses et divise par 3, puis fais de même avec les ordonnées.`, expl: `<i>G</i> = (${fr(`${n(A[0])}${pl(B[0])}${pl(C[0])}`, 3)} ; ${fr(`${n(A[1])}${pl(B[1])}${pl(C[1])}`, 3)}) = ${pt(...G)}.`,
    verif: () => [0, 1].every(j => (A[j] - G[j]) + (B[j] - G[j]) + (C[j] - G[j]) === 0) }; },
() => { const cas = ent(0, 2), A = alea(-3, 3), p = ent(2, 4), q = sauf(1, 4, p), o = () => un([-1, 1]), e = o(), f = o(); let B, C, bon;
  if (cas === 0) { B = [A[0] + e * p, A[1] + f * q]; C = [A[0] - e * q, A[1] + f * p]; bon = 'rectangle et isocèle'; }
  else if (cas === 1) { B = [A[0] + e * p, A[1] + f * q]; const k = un([1, 2]); C = [A[0] - e * q * k * 2, A[1] + f * p * k * 2]; bon = 'rectangle, non isocèle'; }
  else { B = [A[0] + 2 * e * p, A[1]]; C = [A[0] + e * p, A[1] + f * (p + q + 2)]; bon = 'isocèle, non rectangle'; }
  return { ...choix(bon, distincts(bon, ['rectangle et isocèle', 'rectangle, non isocèle', 'isocèle, non rectangle', 'ni rectangle ni isocèle'], 3)), q: `Le triangle <i>ABC</i>, avec <i>A</i>${pt(...A)}, <i>B</i>${pt(...B)} et <i>C</i>${pt(...C)}, est…`,
    aide: `Calcule les carrés des trois longueurs, puis cherche une égalité de longueurs et la relation de Pythagore.`, expl: `<i>AB</i>${S2} = ${sc(V(A, B), V(A, B))}, <i>AC</i>${S2} = ${sc(V(A, C), V(A, C))}, <i>BC</i>${S2} = ${sc(V(B, C), V(B, C))} : ${bon}.`,
    verif: () => { const l = [V(A, B), V(A, C), V(B, C)].map(u => sc(u, u)).sort((a, b) => a - b), rect = l[0] + l[1] === l[2], iso = l[0] === l[1] || l[1] === l[2]; return bon === (rect ? (iso ? 'rectangle et isocèle' : 'rectangle, non isocèle') : (iso ? 'isocèle, non rectangle' : 'ni rectangle ni isocèle')); } }; },
() => { const A = alea(-4, 4), u = [un([1, 2, 3]) * un([-1, 1]), sauf(-4, 4, 0)], k = un([2, 3, -1, -2]), B = [A[0] + u[0], A[1] + u[1]], C = [A[0] + k * u[0], A[1] + k * u[1]];
  return { type: 'nombre', avant: '<i>m</i> =', ok: [C[1], 1], q: `<i>A</i>${pt(...A)}, <i>B</i>${pt(...B)} et <i>C</i>(${n(C[0])} ; <i>m</i>) sont alignés. Que vaut <i>m</i> ?`,
    aide: `Exprime que ${vec('AB')} et ${vec('AC')} sont linéairement dépendants.`, expl: `${vec('AB')} = ${col(...u)} et ${vec('AC')} = ${col(C[0] - A[0], `<i>m</i>${pl(-A[1])}`)}. L'abscisse montre que ${vec('AC')} = ${n(k)} ${vec('AB')}, donc <i>m</i> = ${n(C[1])}.`, verif: () => det(V(A, B), V(A, C)) === 0 }; },
() => { const A = alea(-4, 4), u = simpl(...nonNul(-3, 3)), k = sauf(-3, 3, 0, 1), B = [A[0] + u[0], A[1] + u[1]], C = [A[0] + k * u[0], A[1] + k * u[1]];
  return { type: 'ordre', lignes: [`Écrire les coordonnées : <i>A</i>${pt(...A)}, <i>B</i>${pt(...B)}, <i>C</i>${pt(...C)}`, `Calculer les composantes de ${vec('AB')} et ${vec('AC')}`, `Trouver le réel <i>k</i> tel que ${vec('AC')} = <i>k</i> ${vec('AB')}`, `Conclure que les points sont alignés`], q: `Remets dans l'ordre la preuve de l'alignement de trois points.`,
    aide: `On part des données, on fabrique des vecteurs, on les compare, puis on conclut.`, expl: `${vec('AB')} = ${col(...u)}, ${vec('AC')} = ${col(...V(A, C))} = ${n(k)} ${vec('AB')}.`, verif: () => V(A, C)[0] === k * V(A, B)[0] && V(A, C)[1] === k * V(A, B)[1] }; },
() => { const L = mel(triplets).slice(0, 3).map(([a, b, c]) => { const A = alea(-4, 4); return { A, B: [A[0] + a * un([-1, 1]), A[1] + b * un([-1, 1])], c }; });
  return { type: 'paires', L: L.map(e => `${pt(...e.A)} et ${pt(...e.B)}`), R: L.map(e => `distance ${e.c}`), q: `Relie chaque couple de points à la distance qui les sépare.`,
    aide: `<i>AB</i> = ${rac('(Δ<i>x</i>)² + (Δ<i>y</i>)²')}.`, expl: L.map(e => `${rac(`${(e.B[0] - e.A[0]) ** 2} + ${(e.B[1] - e.A[1]) ** 2}`)} = ${e.c}`).join(' ; ') + '.', verif: () => L.every(e => proche(Math.hypot(...V(e.A, e.B)), e.c)) }; },
() => { const cas = ent(0, 3), A = alea(-3, 1), p = ent(2, 4), q = ent(1, 3); let u, v;
  if (cas === 0) { u = [p, q]; v = [-q, p]; } else if (cas === 1) { u = [2 * p, 2 * q]; v = [-q, p]; } else if (cas === 2) { u = [p + 3, q]; v = [q, p + 3]; } else { u = [p + 2, 0]; v = [q, p + 1]; }
  const B = [A[0] + u[0], A[1] + u[1]], C = [B[0] + v[0], B[1] + v[1]], Dd = [A[0] + v[0], A[1] + v[1]], perp = sc(u, v) === 0, lg = sc(u, u) === sc(v, v);
  return { ...multi([['<i>ABCD</i> est un parallélogramme', true], ['<i>ABCD</i> est un rectangle', perp], ['<i>ABCD</i> est un losange', lg], ['<i>ABCD</i> est un carré', perp && lg]]), q: `Quelles affirmations sont vraies pour <i>A</i>${pt(...A)}, <i>B</i>${pt(...B)}, <i>C</i>${pt(...C)}, <i>D</i>${pt(...Dd)} ?`,
    aide: `Compare ${vec('AB')} et ${vec('DC')}. Puis teste l'angle droit et l'égalité de deux côtés consécutifs.`, expl: `${vec('AB')} = ${vec('DC')} = ${col(...u)}. ${vec('AB')} · ${vec('AD')} = ${n(sc(u, v))} ; <i>AB</i>${S2} = ${sc(u, u)}, <i>AD</i>${S2} = ${sc(v, v)}.`,
    verif: () => { const d1 = sc(V(A, C), V(A, C)), d2 = sc(V(B, Dd), V(B, Dd)), losange = sc(V(A, C), V(B, Dd)) === 0; return (d1 === d2) === perp && losange === lg; } }; },
() => { const P = mel([[3, 2], [-2, 4], [-4, -2], [2, -4], [5, 0], [0, 5], [-5, 1], [4, -3], [1, 1], [-1, -5]]).slice(0, 3), B = alea(-2, 2), d = p => sc(V(B, p), V(B, p)), min = Math.min(...P.map(d)), bons = P.filter(p => d(p) === min);
  if (bons.length > 1) return s2[9](); const i = P.indexOf(bons[0]), noms = ['T<sub>1</sub>', 'T<sub>2</sub>', 'T<sub>3</sub>'];
  return { ...choix(noms[i], noms.filter((_, k) => k !== i)), q: `La barque est en <i>B</i>. Quel trésor est le plus proche ?${repere([point(B, 'B', 'alerte'), ...P.map((p, k) => point(p, 'T' + (k + 1), 'vif'))])}`,
    aide: `Inutile de prendre les racines : compare les carrés des distances.`, expl: P.map((p, k) => `<i>BT</i><sub>${k + 1}</sub>${S2} = ${d(p)}`).join(' ; ') + '.', verif: () => P.every((p, k) => k === i || Math.hypot(...V(B, p)) > Math.hypot(...V(B, P[i]))) }; }
];

/* ---------- 3. Équations de droites ---------- */
const s3 = [
() => { const [a, b] = simpl(sauf(-4, 4, 0), sauf(-4, 4, 0)), c = ent(-6, 6), u = [-b, a], k = un([2, -1, 3, -2]);
  return { ...multi([[col(...u), true], [col(k * u[0], k * u[1]), true], [col(a, b), false], [col(b, a), det(u, [b, a]) === 0], [col(u[0], -u[1]), det(u, [u[0], -u[1]]) === 0]].filter((e, i, l) => l.findIndex(f => f[0] === e[0]) === i)), q: `Coche les vecteurs directeurs de la droite <i>d</i> ≡ ${D(a, b, c)}.`,
    aide: `Une droite <i>ax</i> + <i>by</i> + <i>c</i> = 0 a pour vecteur directeur (−<i>b</i> ; <i>a</i>).`, expl: `${col(...u)} est directeur, ainsi que tous ses multiples non nuls.`,
    verif: () => [[u, true], [[a, b], false]].every(([v, r]) => (a * v[0] + b * v[1] === 0) === r) }; },
() => { const A = alea(-5, 4), dx = un([1, 2, 3, 4, -2, -3]), dy = sauf(-6, 6, 0, dx), B = [A[0] + dx, A[1] + dy], g = pgcd(dx, dy);
  return { type: 'nombre', avant: '<i>m</i> =', ok: dx < 0 ? [-dy / g, -dx / g] : [dy / g, dx / g], q: `Quel est le coefficient angulaire de la droite qui passe par <i>A</i>${pt(...A)} et <i>B</i>${pt(...B)} ?`,
    aide: `C'est la variation de ${y} divisée par la variation de ${x}, dans le même ordre.`, expl: `<i>m</i> = ${fr(`${n(B[1])} − ${par(A[1])}`, `${n(B[0])} − ${par(A[0])}`)} = ${rat(dy, dx)}.`, verif: () => { const m = dy / dx; return proche(A[1] - m * A[0], B[1] - m * B[0]); } }; },
() => { const A = alea(-4, 4), u = simpl(...[sauf(-4, 4, 0), sauf(-4, 4, 0)]), B = [A[0] + u[0], A[1] + u[1]], [a, b, c] = droitePar(A, u), bon = D(a, b, c);
  const F = [...new Set(mel([[a, b, -c || 2], [a, -b, c], [b, a, c], [a, b, c + 3]]).filter(f => !(sur(f, A) && sur(f, B))).map(f => D(...f)))].slice(0, 2);
  return { ...multi([[bon, true], [D(2 * a, 2 * b, 2 * c), true], ...F.map(f => [f, false])]), q: `Coche toutes les équations de la droite <i>AB</i>, avec <i>A</i>${pt(...A)} et <i>B</i>${pt(...B)}.`,
    aide: `Un vecteur directeur est ${vec('AB')}. Tu peux aussi remplacer les coordonnées des deux points dans chaque équation.`, expl: `${vec('AB')} = ${col(...u)}, ce qui donne ${bon}. <i>A</i> et <i>B</i> la vérifient.`, verif: () => sur([a, b, c], A) && sur([a, b, c], B) }; },
() => { const [a, b] = simpl(sauf(-4, 4, 0), sauf(-4, 4, 0)), c = ent(-5, 5), pts = []; const k = ent(-2, 2);
  const x0 = [...Array(41).keys()].map(i => i - 20).sort((u, v) => Math.abs(u) - Math.abs(v)).find(i => (a * i + c) % b === 0), dans = j => [x0 + j * b, (-c - a * x0) / b - j * a];
  if (x0 === undefined) return s3[3](); pts.push([dans(k), true], [[dans(k + 1)[0], dans(k + 1)[1] + un([-1, 1])], false], [dans(k - 1), Math.random() < .5]); if (!pts[2][1]) pts[2][0] = [pts[2][0][0] + 1, pts[2][0][1]];
  if (!sur([a, b, c], pts[2][0]) !== !pts[2][1]) return s3[3]();
  return { type: 'bascule', opts: ['sur la droite', 'en dehors'], rows: mel(pts).map(([p, o]) => ({ l: pt(...p), ok: o ? 0 : 1 })), q: `Quels coffres se trouvent sur <i>d</i> ≡ ${D(a, b, c)} ?`,
    aide: `Remplace ${x} et ${y} par les coordonnées : le résultat doit valoir 0.`, expl: pts.map(([p]) => `${pt(...p)} donne ${n(a * p[0] + b * p[1] + c)}`).join(' ; ') + '.', verif: () => pts.every(([p, o]) => (det([-b, a], V(dans(0), p)) === 0) === o) }; },
() => { const m = un([-3, -2, -1, 2, 3, .5, -.5, 1.5]), p = ent(-6, 6), x0 = 2 * sauf(-5, 5, 0), y0 = m * x0 + p, inv = Math.random() < .5;
  return { type: 'nombre', avant: inv ? `${x} =` : `${y} =`, ok: inv ? [x0, 1] : [y0, 1], q: `Le point ${inv ? `(<i>x</i> ; ${n(y0)})` : `(${n(x0)} ; <i>y</i>)`} appartient à la droite <i>d</i> ≡ ${MR(m, p)}. Trouve la coordonnée manquante.`,
    aide: `Remplace la coordonnée connue dans l'équation, puis résous.`, expl: inv ? `${n(y0)} = ${n(m)} · ${x}${pl(p)}, donc ${x} = ${n(x0)}.` : `${y} = ${n(m)} · ${par(x0)}${pl(p)} = ${n(y0)}.`, verif: () => proche(y0 - p, m * x0) }; },
() => { const m = un([-2, -1, 1, 2, -.5, .5, 3, -3]), p = ent(-3, 3), f = X => m * X + p;
  return { type: 'cadrans', d: [{ n: '<i>m</i>', vals: [-3, -2, -1, -.5, 0, .5, 1, 2, 3], v: 0 }, { n: '<i>p</i>', min: -5, max: 5, v: p === 0 ? 1 : 0 }], ok: [m, p], g: { f, points: [[0, p], [2, f(2)]] }, draw: (v, fin) => ({ f, points: [[0, p], [2, f(2)]], droites: fin ? [] : [[v[0], v[1]]] }),
    q: `Règle <i>m</i> et <i>p</i> de ${y} = <i>mx</i> + <i>p</i> pour superposer ta droite à celle du graphique.`, aide: `<i>p</i> est la hauteur sur l'axe vertical. <i>m</i> est la montée (ou la descente) quand ${x} augmente de 1.`,
    expl: `La droite coupe l'axe ${y} en ${n(p)} et varie de ${n(m)} par unité : ${MR(m, p)}.`, verif: () => proche(f(0), p) && proche(f(2) - f(0), 2 * m) }; },
() => { const P = alea(-4, 4), u = [sauf(-3, 3, 0), sauf(-3, 3, 0, 1)], [a, b, c] = droitePar(P, u), bon = D(a, b, c), sys = `<br>${x} = ${n(P[0])}${sg(u[0]).replace(/(\d+)$/, k => k === '1' ? '' : k)}${t}<br>${y} = ${n(P[1])}${sg(u[1]).replace(/(\d+)$/, k => k === '1' ? '' : k)}${t}`;
  return { ...choix(bon, distincts(bon, mel([D(a, -b, c), D(u[0], u[1], c), D(a, b, -c || 1), D(a, b, c + 2), D(b, a, c)]), 3)), q: `Quelle équation cartésienne correspond à ce système (${t} ∈ ℝ) ?${bloc(sys.slice(4))}`,
    aide: `Le vecteur directeur est donné par les coefficients de ${t}, et le point par les termes sans ${t}.`, expl: `Le point ${pt(...P)} et le vecteur ${col(...u)} donnent ${bon}.`, verif: () => [0, 1, -2].every(k => sur([a, b, c], [P[0] + k * u[0], P[1] + k * u[1]])) }; },
() => { const A = alea(-4, 4), u = [sauf(-4, 4, 0), sauf(-4, 4, 0)], [a, b, c] = droitePar(A, u);
  return { type: 'ordre', lignes: [`Calculer ${vec('AB')} = ${col(...u)}`, `Écrire que ${vec('AM')} et ${vec('AB')} sont dépendants`, `${par(u[1])} · (${x}${pl(-A[0])}) − ${par(u[0])} · (${y}${pl(-A[1])}) = 0`, `Simplifier : ${D(a, b, c)}`], q: `On cherche l'équation de <i>AB</i> avec <i>A</i>${pt(...A)} et <i>B</i>${pt(A[0] + u[0], A[1] + u[1])}. Ordonne les étapes pour un point <i>M</i>(${x} ; ${y}).`,
    aide: `D'abord le vecteur directeur, ensuite la condition, enfin les calculs.`, expl: `Vecteur directeur, condition de dépendance, déterminant nul, puis ${D(a, b, c)}.`, verif: () => sur([a, b, c], A) && sur([a, b, c], [A[0] + u[0], A[1] + u[1]]) }; },
() => { const L = []; for (let i = 0; L.length < 3 && i < 60; i++) { const [a, b] = simpl(sauf(-4, 4, 0), sauf(-4, 4, 0)), c = sauf(-5, 5, 0); if (!L.some(e => det([-e.b, e.a], [-b, a]) === 0)) L.push({ a, b, c }); }
  return { type: 'paires', L: L.map(e => D(e.a, e.b, e.c)), R: L.map(e => col(-e.b, e.a)), q: `Relie chaque droite à un de ses vecteurs directeurs.`, aide: `Pour <i>ax</i> + <i>by</i> + <i>c</i> = 0, pense à (−<i>b</i> ; <i>a</i>).`,
    expl: L.map(e => `${D(e.a, e.b, e.c)} → ${col(-e.b, e.a)}`).join(' ; '), verif: () => L.length === 3 && L.every((e, i) => L.every((f, j) => (e.a * -f.b + e.b * f.a === 0) === (i === j))) }; },
() => { const p = sauf(-5, 5, 0), q = sauf(-5, 5, 0, p), [a, b, c] = droitePar([p, 0], [-p, q]), bon = D(a, b, c), alt = droitePar([q, 0], [-q, p]);
  return { ...choix(bon, distincts(bon, mel([D(...alt), D(...droitePar([-p, 0], [p, q])), D(...droitePar([p, 0], [p, q])), D(a, b, -c)]), 3)), q: `Quelle est l'équation de la droite dessinée ?${repere([{ t: 'droite', a: [p, 0], b: [0, q] }, point([p, 0], '', 'vif'), point([0, q], '', 'vif')])}`,
    aide: `Repère les points d'intersection avec les deux axes, puis vérifie lesquels satisfont chaque équation.`, expl: `La droite passe par (${n(p)} ; 0) et (0 ; ${n(q)}) : ${fr(x, n(p))} + ${fr(y, n(q))} = 1, soit ${bon}.`, verif: () => sur([a, b, c], [p, 0]) && sur([a, b, c], [0, q]) }; }
];

/* ---------- 4. Parallèles, perpendiculaires, intersections ---------- */
const quelDroite = () => simpl(sauf(-4, 4, 0), sauf(-4, 4, 0));
const rel = (d, e) => det([d[0], d[1]], [e[0], e[1]]) === 0 ? 0 : sc([d[0], d[1]], [e[0], e[1]]) === 0 ? 1 : 2;
const s4 = [
() => { const L = [0, 1, 2].map(cible => { let d, e; do { d = quelDroite(); e = cible === 0 ? d.map(v => v * un([2, -2, 3, -1])) : cible === 1 ? [-d[1], d[0]] : quelDroite(); } while (rel(d, e) !== cible); return { d: [...d, ent(-5, 5)], e: [...e, ent(6, 9)], c: cible }; });
  const M = mel(L);
  return { type: 'bascule', opts: ['parallèles', 'perpendiculaires', 'ni l’un ni l’autre'], rows: M.map(z => ({ l: `${D(...z.d)} et ${D(...z.e)}`, ok: z.c })), q: `Sans dessiner, classe chaque paire de droites.`,
    aide: `Parallèles si <i>ab′</i> − <i>a′b</i> = 0 ; perpendiculaires si <i>aa′</i> + <i>bb′</i> = 0.`, expl: M.map((z, i) => `Paire ${i + 1} : <i>ab′</i> − <i>a′b</i> = ${n(det(z.d, z.e))}, <i>aa′</i> + <i>bb′</i> = ${n(sc(z.d, z.e))}`).join(' ; ') + '.', verif: () => L.every(z => { const u = Math.atan2(z.d[0], -z.d[1]), v = Math.atan2(z.e[0], -z.e[1]), c = Math.abs(Math.cos(u - v)); return (proche(c, 1) ? 0 : proche(c, 0) ? 1 : 2) === z.c; }) }; },
() => { const [a, b] = quelDroite(), c = ent(-6, 6), P = nonNul(-4, 4), c2 = -a * P[0] - b * P[1]; if (c2 === c) return s4[1](); const bon = D(a, b, c2);
  const F = [...new Set(mel([[b, -a, a * P[1] - b * P[0]], [a, b, -c2 || 4], [a, b, c2 + 2], [a, -b, -a * P[0] + b * P[1]]]).filter(f => !(det([f[0], f[1]], [a, b]) === 0 && sur(f, P))).map(f => D(...f)))].slice(0, 2);
  return { ...multi([[bon, true], [D(2 * a, 2 * b, 2 * c2), true], ...F.map(f => [f, false])]), q: `Coche toutes les équations de la parallèle à <i>d</i> ≡ ${D(a, b, c)} passant par <i>P</i>${pt(...P)}.`,
    aide: `Une parallèle a les mêmes coefficients de ${x} et ${y} ; seul <i>c</i> change.`, expl: `${som([[a, x], [b, y]])} + <i>c′</i> = 0 passe par <i>P</i> pour <i>c′</i> = ${n(c2)}.`, verif: () => sur([a, b, c2], P) && det([a, b], [a, b]) === 0 && !sur([a, b, c], P) }; },
() => { const [a, b] = quelDroite(), c = ent(-6, 6), P = nonNul(-4, 4), c2 = -b * P[0] + a * P[1], bon = D(b, -a, c2);
  return { ...choix(bon, distincts(bon, mel([D(a, b, -a * P[0] - b * P[1]), D(b, a, -b * P[0] - a * P[1]), D(b, -a, -c2 || 5), D(b, -a, c2 + 3), D(a, -b, -a * P[0] + b * P[1])]), 3)), q: `Quelle est l'équation de la perpendiculaire à <i>d</i> ≡ ${D(a, b, c)} passant par <i>P</i>${pt(...P)} ?`,
    aide: `Le vecteur normal de <i>d</i> devient un vecteur directeur de la perpendiculaire.`, expl: `Perpendiculaire : ${som([[b, x], [-a, y]])} + <i>c′</i> = 0, et <i>P</i> donne <i>c′</i> = ${n(c2)}.`, verif: () => sur([b, -a, c2], P) && a * b + b * -a === 0 }; },
() => { const I = alea(-4, 4); let d, e; do { d = quelDroite(); e = quelDroite(); } while (det(d, e) === 0); const c = -d[0] * I[0] - d[1] * I[1], c2 = -e[0] * I[0] - e[1] * I[1];
  return { type: 'cadrans', d: [{ n: x, min: -6, max: 6, v: I[0] ? 0 : 1, axe: 'x' }, { n: y, min: -6, max: 6, v: 0, axe: 'y' }], ok: I, draw: (v, fin) => ({ viseur: v, points: fin ? [I] : [] }), q: `Deux sentiers : ${bloc(`${D(d[0], d[1], c)}<br>${D(e[0], e[1], c2)}`)}Où se croisent-ils ?`,
    aide: `Résous le système : isole une inconnue, ou combine les équations pour en éliminer une.`, expl: `La solution du système est ${pt(...I)}.`, verif: () => { const dd = det(d, e), X = (-c * e[1] + c2 * d[1]) / dd, Y = (-d[0] * c2 + e[0] * c) / dd; return proche(X, I[0]) && proche(Y, I[1]); } }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-5, 5, 0), k = sauf(-4, 4, 0, 1), c = ent(-5, 5), pos = ent(0, 1), c2 = sauf(-9, 9, c * k, 0);
  return { type: 'cadrans', d: [{ n: '<i>k</i>', min: -20, max: 20, v: 0 }], ok: [pos ? k * b : k * a], q: `Pour quel <i>k</i> les droites ${D(a, b, c)} et ${pos ? `${som([[k * a, x]])} + <i>ky</i>${sg(c2)} = 0` : `<i>k</i>${x}${sg(k * b).replace(/(\d+)$/, v => v === '1' ? '' : v)}${y}${sg(c2)} = 0`} sont-elles parallèles ?`,
    aide: `La condition de parallélisme est <i>ab′</i> − <i>a′b</i> = 0.`, expl: pos ? `${par(a)} <i>k</i> − ${par(k * a)} · ${par(b)} = 0 donne <i>k</i> = ${n(k * b)}.` : `${par(a)} · ${par(k * b)} − <i>k</i> · ${par(b)} = 0 donne <i>k</i> = ${n(k * a)}.`, verif: () => det([a, b], pos ? [k * a, k * b] : [k * a, k * b]) === 0 }; },
() => { const q = sauf(-6, 6, 0), p = sauf(-6, 6, 0), b = sauf(-5, 5, 0), a = sauf(-5, 5, 0), c = ent(-5, 5), g = pgcd(b * q, a);
  return { type: 'nombre', avant: '<i>k</i> =', ok: a < 0 ? [b * q / g, -a / g] : [-b * q / g, a / g], q: `Pour quel <i>k</i> les droites ${D(a, b, c)} et <i>k</i>${x}${sg(q).replace(/(\d+)$/, v => v === '1' ? '' : v)}${y}${sg(p)} = 0 sont-elles perpendiculaires ?`,
    aide: `La condition de perpendicularité est <i>aa′</i> + <i>bb′</i> = 0.`, expl: `${par(a)} <i>k</i> + ${par(b)} · ${par(q)} = 0, donc <i>k</i> = ${rat(-b * q, a)}.`, verif: () => proche(a * (-b * q / a) + b * q, 0) }; },
() => { const [a, b] = quelDroite(), c = ent(1, 5), k = sauf(-4, 4, 0), o = () => ent(-7, 7);
  const P = [[2 * a, 2 * b, 2 * o() + 1, 'par'], [-a, -b, c + 2, 'par'], [b, -a, o(), 'perp'], [-2 * b, 2 * a, 2 * o() + 1, 'perp'], ...[[a, b + 5], [a + 6, b], [a + b, b - a], [a - b, a + b]].filter(v => det([a, b], v) && sc([a, b], v)).slice(0, 2).map(v => [v[0], v[1], k, 'non'])];
  const quoi = un(['par', 'perp']), L = mel(P.filter(e => e[3] === quoi)).concat(mel(P.filter(e => e[3] !== quoi)).slice(0, 2));
  return { ...multi(L.map(e => [D(e[0], e[1], e[2]), e[3] === quoi])), q: `Coche les droites ${quoi === 'par' ? '<b>parallèles</b>' : '<b>perpendiculaires</b>'} à <i>d</i> ≡ ${D(a, b, c)}.`,
    aide: quoi === 'par' ? `Les coefficients de ${x} et ${y} doivent être proportionnels à ceux de <i>d</i>.` : `Vérifie <i>aa′</i> + <i>bb′</i> = 0.`, expl: `Réponses : ${L.filter(e => e[3] === quoi).map(e => D(e[0], e[1], e[2])).join(' et ')}.`,
    verif: () => L.every(e => { const cos = Math.abs(a * e[0] + b * e[1]) / Math.hypot(a, b) / Math.hypot(e[0], e[1]); return proche(cos, quoi === 'par' ? 1 : 0) === (e[3] === quoi); }) }; },
() => { const I = alea(-4, 4), m = sauf(-3, 3, 0), m2 = sauf(-3, 3, 0, m, m - 1), p = I[1] - m * I[0], p2 = I[1] - m2 * I[0];
  return { type: 'ordre', lignes: [`${som([[m, x], [p, '']])} = ${som([[m2, x], [p2, '']])}`, `${som([[m - m2, x]])} = ${n(p2 - p)}`, `${x} = ${n(I[0])}`, `${y} = ${n(I[1])}`, `Point d'intersection : ${pt(...I)}`], q: `On croise ${MR(m, p)} et ${MR(m2, p2)}. Ordonne la résolution.`,
    aide: `On égale les deux expressions de ${y}, puis on isole ${x}.`, expl: `${x} = ${n(I[0])}, puis on remplace dans une des équations pour obtenir ${y} = ${n(I[1])}.`, verif: () => m * I[0] + p === I[1] && m2 * I[0] + p2 === I[1] }; },
() => { const L = []; while (L.length < 3) { const d = quelDroite(); if (!L.some(e => det(e.d, d) === 0 || sc(e.d, d) === 0)) L.push({ d, c: ent(-4, 4), c2: ent(-4, 4) }); }
  return { type: 'paires', L: L.map(e => D(...e.d, e.c)), R: L.map(e => D(e.d[1], -e.d[0], e.c2)), q: `Associe chaque droite à une perpendiculaire.`, aide: `Teste <i>aa′</i> + <i>bb′</i> = 0.`,
    expl: L.map(e => `${D(...e.d, e.c)} ⟂ ${D(e.d[1], -e.d[0], e.c2)}`).join(' ; '), verif: () => L.every((e, i) => L.every((f, j) => (e.d[0] * f.d[1] - e.d[1] * f.d[0] === 0) === (i === j))) }; },
() => { let A, B, C; do { A = alea(-4, 4); B = alea(-4, 4); C = alea(-4, 4); } while (Math.abs(det(V(A, B), V(A, C))) < 6 || (B[0] + C[0]) % 2 || (B[1] + C[1]) % 2); const u = V(B, C), M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], haut = Math.random() < .5;
  const d1 = droitePar(A, [-u[1], u[0]]), d2 = droitePar(A, V(A, M)), bon = D(...(haut ? d1 : d2));
  return { ...choix(bon, distincts(bon, [D(...(haut ? d2 : d1)), D(...droitePar(M, [-u[1], u[0]])), D(...droitePar(A, u)), D(...droitePar(B, V(B, [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2])))], 3)), q: `Dans le triangle <i>ABC</i>, avec <i>A</i>${pt(...A)}, <i>B</i>${pt(...B)}, <i>C</i>${pt(...C)} : quelle est l'équation de la <b>${haut ? 'hauteur' : 'médiane'}</b> issue de <i>A</i> ?`,
    aide: haut ? `La hauteur passe par <i>A</i> et est perpendiculaire à <i>BC</i>.` : `La médiane passe par <i>A</i> et par le milieu de [<i>BC</i>].`, expl: haut ? `Elle passe par <i>A</i> et a ${vec('BC')} = ${col(...u)} comme vecteur normal : ${bon}.` : `Milieu de [<i>BC</i>] : ${pt(...M)}. La droite <i>AM</i> a pour équation ${bon}.`,
    verif: () => { const d = haut ? d1 : d2; return sur(d, A) && (haut ? det([d[0], d[1]], u) === 0 : d[0] * (B[0] + C[0]) + d[1] * (B[1] + C[1]) + 2 * d[2] === 0); } }; }
];

/* ---------- 5. Distances et lieux ---------- */
const s5 = [
() => { const [a, b] = mel(un([[3, 4], [6, 8], [4, 3]])).map(v => v * un([-1, 1])), c = ent(-9, 9), P = alea(-4, 4), r = a * P[0] + b * P[1] + c, k = Math.hypot(a, b); if (!r) return s5[0](); const g = pgcd(r, k);
  return { type: 'nombre', avant: 'distance =', ok: [Math.abs(r) / g, k / g], q: `À quelle distance de la côte <i>d</i> ≡ ${D(a, b, c)} se trouve la barque <i>P</i>${pt(...P)} ?`,
    aide: `Distance = |<i>ax</i><sub>P</sub> + <i>by</i><sub>P</sub> + <i>c</i>| divisé par ${rac('<i>a</i>² + <i>b</i>²')}.`, expl: `${fr(`|${n(r)}|`, rac(`${a * a} + ${b * b}`))} = ${rat(Math.abs(r), k)}.`, verif: () => { const l = r / (k * k), H = [P[0] - l * a, P[1] - l * b]; return proche(a * H[0] + b * H[1] + c, 0) && proche(Math.hypot(P[0] - H[0], P[1] - H[1]), Math.abs(r) / k); } }; },
() => { const I = alea(-3, 3), d = [sauf(-3, 3, 0), sauf(-3, 3, 0)], A = [I[0] - d[0], I[1] - d[1]], B = [I[0] + d[0], I[1] + d[1]], m = droitePar(I, [-d[1], d[0]]), bon = D(...m);
  return { ...choix(bon, distincts(bon, mel([D(...droitePar(A, [-d[1], d[0]])), D(...droitePar(B, [-d[1], d[0]])), D(...droitePar(I, d)), D(m[0], m[1], -m[2] || 3), D(m[0], -m[1], m[2])]), 3)), q: `Le trésor est à égale distance de <i>A</i>${pt(...A)} et <i>B</i>${pt(...B)}. Sur quelle droite le chercher ?`,
    aide: `Il est sur la médiatrice de [<i>AB</i>] : par le milieu, perpendiculaire à <i>AB</i>.`, expl: `Milieu ${pt(...I)}, vecteur normal ${vec('AB')} = ${col(...V(A, B))} : ${bon}.`,
    verif: () => [-1, 2].every(k => { const M = [I[0] - k * d[1], I[1] + k * d[0]]; return sur(m, M) && sc(V(M, A), V(M, A)) === sc(V(M, B), V(M, B)); }) }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-4, 4, 0), r = ent(2, 6), e = a * a + b * b - r * r;
  return { type: 'cadrans', d: [{ n: `${x}<sub>C</sub>`, min: -6, max: 6, v: 0 }, { n: `${y}<sub>C</sub>`, min: -6, max: 6, v: 0 }, { n: '<i>r</i>', min: 1, max: 9, v: 1 }], ok: [a, b, r], q: `Trouve le centre et le rayon de l'île ronde :${bloc(`${x}${S2} + ${y}${S2}${sg(-2 * a)}${x}${sg(-2 * b)}${y}${e ? sg(e) : ''} = 0`)}`,
    aide: `Complète les carrés pour obtenir (${x} − <i>a</i>)${S2} + (${y} − <i>b</i>)${S2} = <i>r</i>${S2}.`, expl: `${cercleEq(a, b, r)} : centre ${pt(a, b)}, rayon ${r}.`,
    verif: () => [[a + r, b], [a, b - r], [a - r, b]].every(([X, Y]) => X * X + Y * Y - 2 * a * X - 2 * b * Y + e === 0) }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-4, 4, 0, a), r = ent(2, 6), bon = cercleEq(a, b, r);
  const dev = (a, b) => `${som([[1, x + S2], [1, y + S2], [-2 * a, x], [-2 * b, y], [a * a + b * b - r * r, '']])} = 0`;
  return { ...multi([[bon, true], [dev(a, b), true], [dev(-a, -b), false], [`${car(x, a)} + ${car(y, b)} = ${r}`, false]]), q: `Coche toutes les équations du cercle de centre <i>C</i>${pt(a, b)} et de rayon ${r}.`,
    aide: `Un point est sur le cercle quand sa distance au centre vaut le rayon.`, expl: `<i>CM</i>${S2} = <i>r</i>${S2} s'écrit ${bon}.`, verif: () => [[a + r, b], [a, b + r]].every(([X, Y]) => (X - a) ** 2 + (Y - b) ** 2 === r * r) }; },
() => { const a = ent(-3, 3), b = ent(-3, 3), r = 5, L = [[un([[3, 4], [4, 3], [5, 0], [0, 5]]), 1], [un([[2, 3], [4, 2], [1, 4], [3, 3]]), 0], [un([[4, 4], [5, 2], [3, 5], [6, 0]]), 2]].map(([v, k]) => ({ p: [a + v[0] * un([-1, 1]), b + v[1] * un([-1, 1])], k }));
  return { type: 'bascule', opts: ['intérieur', 'sur le cercle', 'extérieur'], rows: mel(L).map(e => ({ l: pt(...e.p), ok: e.k })), q: `Où se trouvent ces points par rapport au cercle ${cercleEq(a, b, r)} ?`,
    aide: `Calcule la distance (ou son carré) entre le point et le centre, puis compare avec le rayon.`, expl: L.map(e => `${pt(...e.p)} : ${(e.p[0] - a) ** 2 + (e.p[1] - b) ** 2}`).join(' ; ') + ` à comparer avec 25.`,
    verif: () => L.every(e => { const d = Math.hypot(e.p[0] - a, e.p[1] - b); return (proche(d, 5) ? 1 : d < 5 ? 0 : 2) === e.k; }) }; },
() => { const a = sauf(-2, 2, 0), b = sauf(-2, 2, 0), r = ent(2, 3), bon = cercleEq(a, b, r);
  return { ...choix(bon, distincts(bon, mel([cercleEq(-a, -b, r), cercleEq(b, a, r), `${car(x, a)} + ${car(y, b)} = ${r}`, cercleEq(a, b, r + 1)]), 3)), q: `Quelle est l'équation du cercle dessiné ?${repere([{ t: 'cercle', o: [a, b], r }, point([a, b], 'C', 'vif')])}`,
    aide: `Lis le centre, puis compte les carreaux du centre jusqu'au cercle, horizontalement.`, expl: `Centre ${pt(a, b)}, rayon ${r} : ${bon}.`, verif: () => (a + r - a) ** 2 === r * r && bon.endsWith(String(r * r)) }; },
() => { const r = 5, L = mel([['sécante', 0, un([1, 2, 3, 4])], ['tangente', 1, 5], ['extérieure', 2, un([6, 7, 8])]]).map(([_, k, d]) => ({ k, d, f: un([0, 1, 2]) })), eq = e => e.f === 0 ? `${x} = ${n(e.d)}` : e.f === 1 ? `${y} = ${n(-e.d)}` : D(3, 4, -5 * e.d);
  return { type: 'bascule', opts: ['sécante', 'tangente', 'extérieure'], rows: L.map(e => ({ l: eq(e), ok: e.k })), q: `Position de chaque droite par rapport au cercle ${x}${S2} + ${y}${S2} = 25 ?`,
    aide: `Compare la distance du centre <i>O</i> à la droite avec le rayon 5.`, expl: L.map(e => `${eq(e)} : distance ${e.d}`).join(' ; ') + ` ; rayon 5.`, verif: () => L.every(e => (e.d < 5 ? 0 : e.d === 5 ? 1 : 2) === e.k && (e.f !== 2 || proche(Math.abs(-5 * e.d) / Math.hypot(3, 4), e.d))) }; },
() => { const k = ent(2, 8), P = [[`à égale distance de deux points distincts`, `une médiatrice`], [`à ${k} unités d'un point fixe`, `un cercle`], [`à ${k} unités d'une droite`, `deux parallèles`], [`à égale distance de deux droites sécantes`, `deux bissectrices`], [`à égale distance d'un point et d'une droite ne le contenant pas`, `une parabole`], [`à égale distance de deux droites parallèles`, `une seule parallèle`]], L = mel(P).slice(0, 4);
  return { type: 'paires', L: L.map(e => 'Points ' + e[0]), R: L.map(e => e[1]), q: `Associe chaque description au lieu correspondant.`, aide: `Imagine quelques points qui conviennent et la forme qu'ils dessinent.`,
    expl: L.map(e => `${e[0]} → ${e[1]}`).join(' ; ') + '.', verif: () => L.every(e => P.some(f => f[0] === e[0] && f[1] === e[1])) && new Set(L.map(e => e[1])).size === 4 }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-5, 5, 0), r = ent(2, 6), e = a * a + b * b - r * r;
  return { type: 'ordre', lignes: [`${x}${S2} + ${y}${S2}${sg(-2 * a)}${x}${sg(-2 * b)}${y}${e ? sg(e) : ''} = 0`, `(${x}${S2}${sg(-2 * a)}${x}) + (${y}${S2}${sg(-2 * b)}${y}) = ${n(-e)}`, `(${x}${S2}${sg(-2 * a)}${x} + ${a * a}) + (${y}${S2}${sg(-2 * b)}${y} + ${b * b}) = ${n(-e)} + ${a * a} + ${b * b}`, cercleEq(a, b, r), `Centre ${pt(a, b)}, rayon ${r}`], q: `Remets dans l'ordre la mise sous forme réduite d'un cercle.`,
    aide: `On regroupe les termes en ${x} et en ${y}, puis on complète les carrés des deux côtés.`, expl: `${cercleEq(a, b, r)}.`, verif: () => -e + a * a + b * b === r * r }; },
() => { const I = alea(-3, 3), d = [sauf(-3, 3, 0), sauf(-3, 3, 0)], A = [I[0] - d[0], I[1] - d[1]], B = [I[0] + d[0], I[1] + d[1]], M = k => [I[0] - k * d[1], I[1] + k * d[0]];
  const vr = [pt(...M(un([1, 2]))), pt(...M(un([-1, -2])))], fa = [pt(...M(1).map((v, j) => v + d[j])), pt(B[0] - 2 * d[1], B[1] + 2 * d[0])];
  return { ...multi([...vr.map(v => [v, true]), ...fa.map(v => [v, false])]), q: `Coche les points situés sur la médiatrice de [<i>AB</i>], avec <i>A</i>${pt(...A)} et <i>B</i>${pt(...B)}.`,
    aide: `Un point <i>M</i> de la médiatrice vérifie <i>MA</i> = <i>MB</i>.`, expl: `Les points qui vérifient <i>MA</i> = <i>MB</i> sont ${vr.join(' et ')}.`, verif: () => [1, -1, 2].every(k => sc(V(M(k), A), V(M(k), A)) === sc(V(M(k), B), V(M(k), B))) && sc(V(M(1).map((v, j) => v + d[j]), A), V(M(1).map((v, j) => v + d[j]), A)) !== sc(V(M(1).map((v, j) => v + d[j]), B), V(M(1).map((v, j) => v + d[j]), B)) }; }
];

/* ---------- 6. Le coffre ---------- */
const paraEq = (a, b, p) => `${car(x, a)} = ${n(4 * p)}${b ? `(${y}${sg(-b)})` : y}`;
const s6 = [
() => { const a = sauf(-4, 4, 0), b = sauf(-3, 3, 0), p = un([1, 2, 3, -1, -2]), bon = paraEq(a, b, p);
  return { ...choix(bon, distincts(bon, mel([paraEq(a, b, -p), paraEq(a, b + p, p), paraEq(-a, b, p), paraEq(a, b, 2 * p), paraEq(b, a, p)]), 3)), q: `Une parabole a pour foyer <i>F</i>${pt(a, b + p)} et pour directrice ${y} = ${n(b - p)}. Quelle est son équation ?`,
    aide: `Le sommet est à mi-chemin entre foyer et directrice. Forme : (${x} − <i>α</i>)${S2} = 4<i>p</i>(${y} − <i>β</i>).`, expl: `Sommet ${pt(a, b)}, <i>p</i> = ${n(p)} : ${bon}.`,
    verif: () => [a + 2 * p, a - 2 * p, a].every(X => { const Y = (X - a) ** 2 / (4 * p) + b; return proche(Math.hypot(X - a, Y - b - p), Math.abs(Y - b + p)); }) }; },
() => { const a = ent(-3, 3), b = ent(-2, 2), p = un([1, 2, -1, -2]), f = X => (X - a) ** 2 / (4 * p) + b;
  return { type: 'cadrans', d: [{ n: `${x}<sub>F</sub>`, min: -6, max: 6, v: a === 0 ? 1 : 0, axe: 'x' }, { n: `${y}<sub>F</sub>`, min: -6, max: 6, v: -5, axe: 'y' }], ok: [a, b + p], g: { f, droites: [[0, b - p]] }, draw: (v, fin) => ({ f, droites: [[0, b - p]], viseur: v, points: fin ? [[a, b + p]] : [] }), q: `La parabole tracée a pour directrice la droite horizontale ${y} = ${n(b - p)}. Place son foyer.`,
    aide: `Le sommet est exactement au milieu entre la directrice et le foyer.`, expl: `Sommet ${pt(a, b)} ; le foyer est à la même distance du sommet que la directrice, de l’autre côté : ${pt(a, b + p)}.`, verif: () => proche(Math.hypot(2 * p, f(a + 2 * p) - b - p), Math.abs(f(a + 2 * p) - b + p)) }; },
() => { const s = un([1, -1]), c = un([[3, 4], [4, 3]]), p = [c[0] * un([1, -1]), c[1] * un([1, -1])]; let q = [-s * p[1], s * p[0]]; const u = V(p, q), d = droitePar(p, u);
  const fa = [[-p[0], -p[1]], [p[1], p[0]], [-q[0], -q[1]], [5, 0], [0, 5]].filter(v => String(v) !== String(p) && String(v) !== String(q)), L = mel(fa).slice(0, 2);
  if (L.some(v => sur(d, v))) return s6[2]();
  return { ...multi([...[p, q].map(v => [pt(...v), true]), ...L.map(v => [pt(...v), false])]), q: `Le cercle ${x}${S2} + ${y}${S2} = 25 et la droite ${D(...d)} se coupent. Coche les points d'intersection.`,
    aide: `Un point d'intersection vérifie les deux équations à la fois.`, expl: `${pt(...p)} et ${pt(...q)} vérifient les deux équations.`, verif: () => [p, q].every(v => v[0] ** 2 + v[1] ** 2 === 25 && sur(d, v)) && L.every(v => !sur(d, v)) }; },
() => { const L = [2, 1, 0].map(nb => { const m = ent(-4, 4), h = nb === 1 ? 0 : (nb === 2 ? 1 : -1) * ent(1, 4), r = sauf(-3, 3, 0); const p = -r * r + h; return { nb, m: 2 * r + 0, p, h }; }).map(e => { const k = e.m / 2; return { ...e, p: -k * k + e.h }; });
  return { type: 'bascule', opts: ['0', '1', '2'], rows: mel(L).map(e => ({ l: MR(e.m, e.p), ok: e.nb })), q: `Combien de points communs ont chacune de ces droites et la parabole ${y} = ${x}${S2} ?`,
    aide: `Égale les deux expressions et regarde le signe de Δ.`, expl: L.map(e => `${MR(e.m, e.p)} : Δ = ${n(e.m * e.m + 4 * e.p)}`).join(' ; ') + '.', verif: () => L.every(e => { const d = e.m * e.m + 4 * e.p; return (d > 0 ? 2 : d < 0 ? 0 : 1) === e.nb; }) }; },
() => { const m = 2 * sauf(-6, 6, 0), a = un([1, 1, 2]), M = m * a; const k = -M * M / (4 * a);
  return { type: 'nombre', avant: '<i>p</i> =', ok: [k, 1], q: `Pour quel <i>p</i> la droite ${y} = ${som([[M, x]])} + <i>p</i> est-elle tangente à la parabole ${y} = ${som([[a, x + S2]])} ?`,
    aide: `Tangente signifie un seul point commun : Δ = 0 pour l'équation obtenue en égalant.`, expl: `${som([[a, x + S2], [-M, x]])} − <i>p</i> = 0 ; Δ = ${M * M} + ${4 * a}<i>p</i> = 0, donc <i>p</i> = ${n(k)}.`, verif: () => { const X = M / (2 * a); return proche(a * X * X, M * X + k) && proche(2 * a * X, M); } }; },
() => { const [a, b, c] = un([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]]), s = un([1, -1]), B = s * b;
  const e = d => D(d[0], d[1], 0);
  const vr = [[e(simpl(a, -(B + c))), true], [e(simpl(a, c - B)), true]];
  const fa = [e(simpl(a, -B)), e(simpl(b, a * s)), e(simpl(c, -a)), e([1, 1]), e([1, -1])].filter(z => !vr.some(v => v[0] === z)), L = [...new Set(fa)].slice(0, 2);
  return { ...multi([...vr, ...L.map(z => [z, false])]), q: `Coche les bissectrices des droites ${y} = 0 et ${D(a, -B, 0)}.`,
    aide: `Un point d'une bissectrice est à la même distance des deux droites. Écris |<i>y</i>| = distance à la seconde droite.`, expl: `${c}|${y}| = |${som([[a, x], [-B, y]])}| donne ${vr.map(v => v[0]).join(' et ')}.`,
    verif: () => [simpl(a, -(B + c)), simpl(a, c - B)].every(([p, q]) => { const M = [-q, p]; return proche(Math.abs(M[1]), Math.abs(a * M[0] - B * M[1]) / c); }) }; },
() => { const p = un([1, 2, 3, 4, 5, 6]), k = un([2, 4, -2, -4, 6, -6]), X = k * p, Y = X * X / (4 * p), d = Y + p;
  return { type: 'nombre', avant: '<i>PF</i> =', ok: [d, 1], q: `<i>P</i>(${n(X)} ; ${y}) est sur la parabole ${x}${S2} = ${4 * p}${y}, de foyer <i>F</i>(0 ; ${p}). Sans calculer de racine, que vaut <i>PF</i> ?`,
    aide: `Définition de la parabole : <i>PF</i> est égale à la distance de <i>P</i> à la directrice.`, expl: `${y} = ${n(Y)} ; la directrice est ${y} = ${n(-p)}, donc <i>PF</i> = ${n(Y)} + ${p} = ${n(d)}.`, verif: () => proche(Math.hypot(X, Y - p), d) }; },
() => { const p = ent(1, 9);
  return { type: 'ordre', lignes: [`<i>MF</i> = distance de <i>M</i> à la directrice`, `${x}${S2} + (${y} − ${p})${S2} = (${y} + ${p})${S2}`, `${x}${S2} + ${y}${S2} − ${2 * p}${y} + ${p * p} = ${y}${S2} + ${2 * p}${y} + ${p * p}`, `${x}${S2} = ${4 * p}${y}`], q: `On cherche le lieu des points <i>M</i>(${x} ; ${y}) à égale distance de <i>F</i>(0 ; ${p}) et de la droite ${y} = ${n(-p)}. Ordonne les étapes.`,
    aide: `On traduit la condition, on élève au carré, on développe, puis on simplifie.`, expl: `On obtient la parabole ${x}${S2} = ${4 * p}${y}.`, verif: () => (2 * p) ** 2 + (p - p) ** 2 === (p + p) ** 2 && (2 * p) ** 2 === 4 * p * p }; },
() => { const L = mel([1, 2, 3, -1, -2, -3]).slice(0, 3).map(p => ({ p, vert: true })); L[0].vert = Math.random() < .5;
  const eq = e => e.vert ? `${x}${S2} = ${n(4 * e.p)}${y}` : `${y}${S2} = ${n(4 * e.p)}${x}`, F = e => e.vert ? pt(0, e.p) : pt(e.p, 0);
  return { type: 'paires', L: L.map(eq), R: L.map(F), q: `Associe chaque parabole à son foyer.`, aide: `Dans ${x}${S2} = 4<i>py</i>, le foyer est sur l'axe ${y} ; dans ${y}${S2} = 4<i>px</i>, sur l'axe ${x}.`,
    expl: L.map(e => `${eq(e)} → ${F(e)}`).join(' ; '), verif: () => L.every(e => { const q = 2 * Math.abs(e.p); return e.vert ? proche(Math.hypot(q, q * q / (4 * e.p) - e.p), Math.abs(q * q / (4 * e.p) + e.p)) : proche(Math.hypot(q * q / (4 * e.p) - e.p, q), Math.abs(q * q / (4 * e.p) + e.p)); }) && new Set(L.map(F)).size === 3 }; },
() => { const [a, b] = mel([3, 4]).map(v => v * un([-1, 1])), P = alea(-3, 3), r = ent(1, 6), c = r * 5 * un([-1, 1]) - a * P[0] - b * P[1];
  return { type: 'cadrans', d: [{ n: 'rayon', min: 0, max: 10, v: 0 }], ok: [r], q: `Le cercle de centre <i>C</i>${pt(...P)} est tangent à la droite ${D(a, b, c)}. Quel est son rayon ?`,
    aide: `Une droite tangente à un cercle est à une distance du centre égale au rayon.`, expl: `<i>r</i> = ${fr(`|${n(a * P[0] + b * P[1] + c)}|`, 5)} = ${r}.`, verif: () => { const k = (a * P[0] + b * P[1] + c) / 25, H = [P[0] - k * a, P[1] - k * b]; return proche(a * H[0] + b * H[1] + c, 0) && proche(Math.hypot(P[0] - H[0], P[1] - H[1]), r); } }; }
];

const SECTEURS = [
  { nom: 'La Barque', but: 'Les vecteurs', q: s1, idees: ['lecture', 'Chasles', 'combinaison', 'parallélogramme', 'dépendance', 'coefficient', 'égalité', 'relier', 'figure', 'alignement'],
    recit: `Cacahuète ! Moi, c'est Boussole. La vieille capitaine Corail a caché son coffre, et sa carte ne parle qu'en flèches. Monte dans la barque : un vecteur, c'est un cap et une longueur.`,
    memo: `${vec('AB')} = (${x}<sub>B</sub> − ${x}<sub>A</sub> ; ${y}<sub>B</sub> − ${y}<sub>A</sub>).<br>Chasles : ${vec('AB')} + ${vec('BC')} = ${vec('AC')}.<br>(<i>a</i> ; <i>b</i>) et (<i>c</i> ; <i>d</i>) sont dépendants si <i>ad</i> − <i>bc</i> = 0.`, fin: `Tu rames droit comme un vrai matelot. Cap sur les îles !` },
  { nom: 'La Rose des vents', but: 'Milieux et distances', q: s2, idees: ['milieu', 'symétrique', 'distance', 'gravité', 'nature', 'alignement', 'preuve', 'longueurs', 'quadrilatère', 'proximité'],
    recit: `La rose des vents donne des coordonnées. Pour savoir où mouiller l'ancre, il faut mesurer des distances et trouver des milieux.`,
    memo: `Milieu de [<i>AB</i>] : moyennes des coordonnées. Centre de gravité : moyenne des trois sommets.<br><i>AB</i> = ${rac('(<i>x</i><sub>B</sub> − <i>x</i><sub>A</sub>)² + (<i>y</i><sub>B</sub> − <i>y</i><sub>A</sub>)²')}.`, fin: `L'archipel n'a plus de secret. Un palmier solitaire nous attend.` },
  { nom: 'Le Palmier', but: 'Équations de droites', q: s3, idees: ['directeur', 'pente', 'deux points', 'appartenance', 'coordonnée', 'graphique', 'paramétriques', 'étapes', 'relier', 'axes'],
    recit: `Sous le palmier, des sillons tracent des lignes droites dans le sable. Chaque ligne a son équation : apprenons à la lire.`,
    memo: `Vecteur directeur de <i>ax</i> + <i>by</i> + <i>c</i> = 0 : (−<i>b</i> ; <i>a</i>).<br><i>y</i> = <i>mx</i> + <i>p</i> : <i>m</i> coefficient angulaire, <i>p</i> ordonnée à l'origine.<br>Paramétriques : <i>x</i> = <i>x</i><sub>0</sub> + <i>u</i><sub>1</sub><i>t</i>, <i>y</i> = <i>y</i><sub>0</sub> + <i>u</i><sub>2</sub><i>t</i>.`, fin: `Les sillons sont décodés. Le pont de corde oscille devant nous.` },
  { nom: 'Le Pont de corde', but: 'Positions des droites', q: s4, idees: ['classer', 'parallèle', 'perpendiculaire', 'intersection', 'paramètre parallèle', 'paramètre perpendiculaire', 'repérer', 'étapes', 'relier', 'triangle'],
    recit: `Sur le pont, les cordes se croisent ou se longent. Un faux pas et c'est le plongeon : vérifie qui est parallèle, qui est perpendiculaire.`,
    memo: `Parallèles : <i>ab′</i> − <i>a′b</i> = 0.<br>Perpendiculaires : <i>aa′</i> + <i>bb′</i> = 0.<br>Intersection : on résout le système.`, fin: `Tu as traversé sans trembler. La grotte s'ouvre.` },
  { nom: 'La Grotte', but: 'Distances et cercles', q: s5, idees: ['distance', 'médiatrice', 'cercle réduit', 'cercle', 'position', 'graphique', 'droite et cercle', 'lieux', 'étapes', 'médiatrice points'],
    recit: `Dans la grotte, les échos dessinent des cercles et des médiatrices. Le coffre est à égale distance de repères bien choisis.`,
    memo: `Distance de <i>P</i> à <i>ax</i> + <i>by</i> + <i>c</i> = 0 : |<i>ax</i><sub>P</sub> + <i>by</i><sub>P</sub> + <i>c</i>| / ${rac('<i>a</i>² + <i>b</i>²')}.<br>Cercle : (<i>x</i> − <i>a</i>)² + (<i>y</i> − <i>b</i>)² = <i>r</i>².<br>Médiatrice : les points avec <i>MA</i> = <i>MB</i>.`, fin: `Un rayon de lumière frappe le coffre de la capitaine. Il a une serrure en forme de parabole !` },
  { nom: 'Le Coffre', but: 'Paraboles et intersections', q: s6, idees: ['équation', 'foyer', 'cercle et droite', 'comptage', 'tangente', 'bissectrices', 'définition', 'preuve', 'relier', 'rayon'], boss: true,
    recit: `Voici le coffre de Corail. Sa serrure mêle paraboles, cercles et droites. Une dernière série et l'or est à nous !`,
    memo: `Parabole : <i>PF</i> = distance de <i>P</i> à la directrice. (<i>x</i> − <i>α</i>)² = 4<i>p</i>(<i>y</i> − <i>β</i>).<br>Droite et courbe : on substitue, puis Δ &gt; 0, = 0 ou &lt; 0.`, fin: `Le couvercle grince… c'est un trésor d'anciennes cartes et de doublons. Bravo, capitaine !` }
];
const API = { code: '4UAA6', titre: 'La Carte de Corail', sujet: 'Géométrie analytique plane, 4e secondaire', accroche: `La capitaine Corail a caché son coffre, et sa carte ne parle qu'en vecteurs et en équations. Aide Boussole à la déchiffrer.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
