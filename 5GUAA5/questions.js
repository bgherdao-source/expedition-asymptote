/* 5GUAA5 : fonctions trigonométriques (4 périodes). verif() refait chaque calcul par un autre chemin. */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, X, FX, n, sg, par, fr, rat, rac, pi, pgcd, bloc, choix, multi, distincts, arr } = O;
const PI = Math.PI, S = Math.sin, C = Math.cos, T = Math.tan;
const proche = (u, v, e = 1e-6) => Math.abs(u - v) < e;
const R = 'ℝ';
/* valeurs exactes */
const TAB = [[0, '0'], [.5, fr(1, 2)], [Math.SQRT1_2, fr(rac(2), 2)], [Math.sqrt(3) / 2, fr(rac(3), 2)], [1, '1'], [Math.sqrt(3) / 3, fr(rac(3), 3)], [Math.sqrt(3), rac(3)]];
const ex = v => (v < -1e-9 ? '−' : '') + TAB.find(e => proche(Math.abs(v), e[0]))[1];
const FN = { sin: S, cos: C, tan: T };
/* les réels remarquables sont notés en douzièmes de π */
const P12 = m => pi(m, 12), V = m => m * PI / 12;
const REM = [2, 3, 4, 8, 9, 10, 14, 15, 16, 20, 21, 22, -2, -3, -4, -8, -10];
const principal = m => { let r = ((m % 24) + 24) % 24; return r > 12 ? r - 24 : r; };
const meme = (u, v) => proche(C(u), C(v)) && proche(S(u), S(v));
/* scène d'une sinusoïde : abscisses en unités de π */
const sinu = (a, b, c, d) => u => a * S(b * u * PI + c) + d;
const SC = (f, o = {}) => ({ f, axePi: true, fen: [-.25, 2.25, -6, 6], pas: [.5, 1], ...o });
const terme = (a, b, c = 0, d = 0) => `${a === 1 ? '' : a === -1 ? '−' : n(a) + ' '}sin(${b === 1 ? '' : n(b)}${X}${c ? (c > 0 ? ' + ' : ' − ') + pi(Math.abs(c), 2) : ''})${d ? sg(d) : ''}`;
const periode = b => pi(2, b);

/* ---------- 1. Radians, arcs et secteurs ---------- */
const s1 = [
() => { const m = un([1, 2, 3, 4, 5, 6, 8, 9, 10, 14, 15, 16, 18, 20]), d = m * 15;
  return { ...choix(`${P12(m)} rad`, distincts(`${P12(m)} rad`, [`${P12(m * 2)} rad`, `${pi(180, d)} rad`, `${P12(m + 2)} rad`, `${pi(d, 360)} rad`])), q: `La girouette tourne de <b>${d}°</b>. Exprime cet angle en radians.`,
    aide: `180° correspondent à π radians. Fais une proportion et simplifie.`, expl: `${d}° = ${fr(d + ' π', 180)} = ${P12(m)} rad.`, verif: () => proche(V(m) * 180 / PI, d) }; },
() => { const b = un([2, 3, 4, 5, 6, 9, 10, 12, 18]), a = sauf(1, 2 * b - 1, b); if (pgcd(a, b) !== 1) return s1[1]();
  return { type: 'nombre', apres: '°', ok: [a * 180, b], q: `Le cadran du ponton affiche un angle de <b>${pi(a, b)} rad</b>. Que vaut-il en degrés ?`,
    aide: `Remplace π radians par 180°.`, expl: `${fr(a + ' · 180°', b)} = ${n(a * 180 / b)}°.`, verif: () => proche(a * 180 / b * PI / 180, a * PI / b) }; },
() => { const r = ent(2, 9) * 3, m = un([2, 3, 4, 6, 8, 9]), num = r * m;
  return { type: 'nombre', avant: 'L =', apres: 'π cm', ok: [num, 12], q: `Une aiguille de ${r} cm balaie un angle au centre de <b>${P12(m)} rad</b>. Quelle est la longueur de l'arc décrit par sa pointe ? (Donne le coefficient de π, fraction admise.)`,
    aide: `Avec un angle en radians, la longueur d'un arc est très simple : L = R · α.`, expl: `L = R · α = ${r} · ${P12(m)} = ${pi(num, 12)} cm.`, verif: () => proche(2 * PI * r * V(m) / (2 * PI), num / 12 * PI) }; },
() => { const r = ent(2, 12), m = un([2, 3, 4, 6, 8, 9, 10]), num = r * r * m;
  return { type: 'nombre', avant: 'A =', apres: 'π m²', ok: [num, 24], q: `La lampe d'un feu éclaire un secteur de rayon ${r} m et d'angle <b>${P12(m)} rad</b>. Quelle est l'aire éclairée ? (Donne le coefficient de π, fraction admise.)`,
    aide: `L'aire d'un secteur est la fraction ${fr('α', '2π')} de l'aire du disque.`, expl: `A = ${fr('R² · α', 2)} = ${fr(1, 2)} · ${r * r} · ${P12(m)} = ${pi(num, 24)} m².`, verif: () => proche(PI * r * r * (V(m) / (2 * PI)), num / 24 * PI) }; },
() => { const r = ent(2, 12), k = un([.5, 1.5, 2, 2.5, 3, 4]), L = r * k, sec = Math.random() < .5;
  return { type: 'cadrans', d: [{ n: 'α (rad)', vals: [.5, 1, 1.5, 2, 2.5, 3, 3.5, 4], v: k === 1.5 ? 1 : 3.5 }], ok: [k], q: `Sur un cercle de rayon ${r} cm, ${sec ? `un secteur a une aire de ${n(r * r * k / 2)} cm²` : `un arc mesure ${n(L)} cm`}. Quel est l'angle au centre, en radians ?`,
    aide: sec ? `Aire d'un secteur : R² · α : 2.` : `Un radian intercepte un arc de longueur égale au rayon. Combien de rayons dans cet arc ?`, expl: sec ? `α = 2 · ${n(r * r * k / 2)} : ${r * r} = ${n(k)} rad.` : `α = L : R = ${n(L)} : ${r} = ${n(k)} rad.`, verif: () => proche(sec ? PI * r * r * k / (2 * PI) : 2 * PI * r * k / (2 * PI), sec ? r * r * k / 2 : L) }; },
() => { const m = un([2, 3, 4, 8, 9, 10, -2, -3, -4, -8, -9, -10]) + 24 * un([-3, -2, -1, 1, 2, 3]), p = principal(m);
  return { type: 'cadrans', d: [{ n: 'k', min: -11, max: 12, v: p ? 0 : 1 }], ok: [p], live: w => `mesure principale : ${P12(w[0])}`, q: `Règle la <b>mesure principale</b> de ${P12(m)} (le cadran compte des douzièmes de π).`,
    aide: `La mesure principale est dans ]−π ; π]. Ajoute ou retire des multiples de 2π (des tours complets).`, expl: `${P12(m)} ${m > p ? '−' : '+'} ${pi(Math.abs(m - p) / 12)} = ${P12(p)}.`, verif: () => meme(V(m), V(p)) && V(p) > -PI && V(p) <= PI + 1e-9 }; },
() => { const m = un([2, 3, 4, 8, 9, 10, 14, 15, 16, 20, 21, 22]), sym = [m, ((12 - m) % 24 + 24) % 24, (12 + m) % 24, (24 - m) % 24];
  return { ...choix(P12(m), [...new Set(sym)].filter(v => v !== m).map(P12)), q: `${FIG.cercle([{ a: V(m), nom: 'M' }], { arc: true })}Quel réel de [0 ; 2π[ est associé au point M ?`,
    aide: `On part de (1 ; 0) et on tourne dans le sens positif. Un demi-tour vaut π.`, expl: `M correspond à ${P12(m)}.`, verif: () => m > 0 && m < 24 && sym.filter(v => v === m).length === 1 }; },
() => { const L = mel([30, 45, 60, 90, 120, 135, 150, 180, 210, 270, 300]).slice(0, 4);
  return { type: 'paires', L: L.map(d => d + '°'), R: L.map(d => P12(d / 15) + ' rad'), q: `Relie chaque graduation en degrés à sa graduation en radians.`, aide: `180° = π, donc 30° = ${pi(1, 6)}, 45° = ${pi(1, 4)} et 60° = ${pi(1, 3)}.`,
    expl: L.map(d => `${d}° = ${P12(d / 15)}`).join(' ; ') + '.', verif: () => L.every(d => proche(V(d / 15), d * PI / 180)) }; },
() => { const m = un([2, 3, 4, 8, 9, 10]) * un([-1, 1]), k = un([-4, -3, -2, 2, 3, 4]), g = m + 24 * k, p = m;
  return { type: 'ordre', lignes: [`α = ${P12(g)}`, `α = ${P12(m)} ${k > 0 ? '+' : '−'} ${Math.abs(k)} · 2π`, `On retire les ${Math.abs(k)} tours complets : il reste ${P12(p)}`, `Comme ${P12(p)} est dans ]−π ; π], c'est la mesure principale`], q: `Remets dans l'ordre la recherche de la mesure principale de ${P12(g)}.`,
    aide: `On écrit d'abord l'angle comme un « reste » plus des tours.`, expl: `${P12(g)} = ${P12(m)} ${k > 0 ? '+' : '−'} ${pi(2 * Math.abs(k))}.`, verif: () => meme(V(g), V(p)) && Math.abs(V(p)) < PI }; },
() => { const m = un([2, 3, 4, 8, 9, 10]), L = mel([[m + 24 * ent(1, 3), 0], [m - 24 * ent(1, 3), 0], [-m, 1], [m + 12 * un([-3, -1, 1, 3]), 1], [12 - m, 1], [m - 24 * ent(4, 6), 0]]).slice(0, 4); if (L.every(e => e[1] === L[0][1])) return s1[9]();
  return { type: 'bascule', opts: ['même point', 'autre point'], rows: L.map(([v, k]) => ({ l: P12(v), ok: k })), q: `Le point M est associé au réel ${P12(m)}. Ces réels désignent-ils le même point du cercle ?`,
    aide: `Même point : la différence avec ${P12(m)} est un multiple de 2π.`, expl: `Seuls les réels qui diffèrent de ${P12(m)} par un nombre pair de fois π désignent M.`, verif: () => L.every(([v, k]) => meme(V(v), V(m)) === (k === 0)) }; }
];

/* ---------- 2. Les fonctions de référence ---------- */
const s2 = [
() => { const f = un(['sin', 'cos', 'tan']), m = un(REM), v = FN[f](V(m)), autres = distincts(ex(v), [ex(-v), ex(f === 'sin' ? C(V(m)) : S(V(m))), ex(f === 'sin' ? -C(V(m)) : -S(V(m))), ex(Math.SQRT1_2), ex(.5)]);
  return { ...choix(ex(v), autres), q: `Quelle est la valeur exacte de <b>${f}(${P12(m)})</b> ?`, aide: `Place le réel sur le cercle, repère le quadrant, puis l'angle aigu avec l'axe des abscisses.`,
    expl: `${f}(${P12(m)}) = ${ex(v)}.`, verif: () => proche(FN[f](V(m) + 2 * PI), v) && ex(v) === ex(FN[f](V(m - 24))) }; },
() => { const cols = ['ℝ', '2π', 'π', 'impaire', 'paire'], f = mel(['sin', 'cos', 'tan']);
  const D = { sin: ['2π', 'impaire', '[−1 ; 1]'], cos: ['2π', 'paire', '[−1 ; 1]'], tan: ['π', 'impaire', 'ℝ'] };
  return { type: 'tableau', tete: ['fonction', 'période', 'parité', 'images'], lignes: f.map(k => ({ l: `${k} ${X}`, c: [null, null, null] })), opts: ['π', '2π', 'paire', 'impaire', 'ℝ', '[−1 ; 1]'].slice(0, 5).concat(['[−1 ; 1]']).filter((v, i, l) => l.indexOf(v) === i), ok: f.flatMap(k => D[k]),
    q: `Complète la carte d'identité des trois fonctions.`, aide: `Pense au cercle : après combien de tours la valeur se répète-t-elle ? Et que se passe-t-il quand on remplace x par −x ?`,
    expl: `sin : période 2π, impaire, images dans [−1 ; 1]. cos : 2π, paire, [−1 ; 1]. tan : π, impaire, ℝ.`, verif: () => f.every(k => proche(FN[k](.7 + PI), FN[k](.7)) === (D[k][0] === 'π') && proche(FN[k](-.7), FN[k](.7)) === (D[k][1] === 'paire') && (Math.abs(FN[k](1.5)) > 1) === (D[k][2] === 'ℝ')) }; },
() => { const P = [['sin(−x)', a => S(-a), '−sin x'], ['cos(−x)', a => C(-a), 'cos x'], ['sin(π − x)', a => S(PI - a), 'sin x'], ['cos(π − x)', a => C(PI - a), '−cos x'], ['sin(π + x)', a => S(PI + a), '−sin x'], ['cos(π + x)', a => C(PI + a), '−cos x'], [`sin(${pi(1, 2)} − x)`, a => S(PI / 2 - a), 'cos x'], [`cos(${pi(1, 2)} − x)`, a => C(PI / 2 - a), 'sin x'], ['cos(x + 2π)', a => C(a + 2 * PI), 'cos x']];
  const G = { 'sin x': S, '−sin x': a => -S(a), 'cos x': C, '−cos x': a => -C(a) }, o = mel(Object.keys(G)), L = o.map(k => un(P.filter(e => e[2] === k)));
  return { type: 'paires', L: L.map(e => e[0]), R: o, q: `Réels associés : relie chaque expression à son écriture la plus simple.`, aide: `Dessine le point associé à un petit x, puis celui de la nouvelle expression, et compare les coordonnées.`,
    expl: L.map((e, i) => `${e[0]} = ${o[i]}`).join(' ; ') + '.', verif: () => L.every((e, i) => [.3, 1.1, 2.6].every(a => proche(e[1](a), G[o[i]](a)))) }; },
() => { const f = un(['sin', 'cos', '−sin', '−cos']), s = f[0] === '−' ? -1 : 1, b = f.replace('−', ''), a = un([1, 2, 3]), g = u => s * a * FN[b](u * PI), lib = (k, t) => `${k < 0 ? '−' : ''}${a === 1 ? '' : a + ' '}${t} x`, bon = lib(s, b);
  return { ...choix(bon, [lib(1, 'sin'), lib(-1, 'sin'), lib(1, 'cos'), lib(-1, 'cos')].filter(v => v !== bon)), g: SC(g, { fen: [-.25, 2.25, -4, 4] }), fin: SC(g, { fen: [-.25, 2.25, -4, 4], eclat: [.5, g(.5)] }), q: `Quelle fonction est représentée ?`,
    aide: `Regarde la valeur en 0 : nulle ou extrême ? Puis le sens de la courbe juste après 0.`, expl: `En x = 0 la courbe vaut ${n(g(0))} et vaut ${n(arr(g(.5)))} en ${pi(1, 2)} : c'est ${bon}.`, verif: () => proche(g(0), b === 'cos' ? s * a : 0) && proche(g(.5), b === 'sin' ? s * a : 0) }; },
() => { const f = un(['sin', 'cos', 'tan']), k = ent(2, 6), dec = un([0, 1]);
  const lo = dec ? -PI / 4 : 0, hi = lo + k * PI, attendu = f === 'cos' ? k : (dec ? k : k + 1);
  return { type: 'nombre', ok: [attendu, 1], q: `Combien de zéros la fonction <b>${f}</b> possède-t-elle sur l'intervalle [${dec ? pi(-1, 4) : '0'} ; ${dec ? pi(4 * k - 1, 4) : pi(k)}] ?`,
    aide: `Écris la forme de tous les zéros avec un entier k, puis compte ceux qui sont dans l'intervalle, bornes comprises.`, expl: `Zéros : ${f === 'cos' ? `${pi(1, 2)} + kπ` : 'kπ'}. Il y en a ${attendu} dans l'intervalle.`,
    verif: () => { let c = 0; for (let j = -3; j <= 12; j++) { const z = (f === 'cos' ? PI / 2 : 0) + j * PI; if (z >= lo - 1e-9 && z <= hi + 1e-9) { if (Math.abs(FN[f](z)) < 1e-9) c++; } } return c === attendu; } }; },
() => { const P = [['sin est croissante sur [0 ; π]', 0], [`sin est croissante sur [${pi(-1, 2)} ; ${pi(1, 2)}]`, 1], ['cos est décroissante sur [0 ; π]', 1], ['cos est croissante sur [π ; 2π]', 1], [`sin est décroissante sur [${pi(1, 2)} ; ${pi(3, 2)}]`, 1], [`cos est décroissante sur [${pi(-1, 2)} ; ${pi(1, 2)}]`, 0], [`tan est croissante sur ]${pi(-1, 2)} ; ${pi(1, 2)}[`, 1], ['tan est définie en ' + pi(1, 2), 0], [`sin est positive sur ]π ; 2π[`, 0], [`cos est négative sur ]${pi(1, 2)} ; ${pi(3, 2)}[`, 1], ['la plus petite période de tan est 2π', 0], ['cos est positive sur ]0 ; π[', 0]];
  const L = mel(P).slice(0, 5); if (L.every(e => !e[1])) L[0] = P[1];
  return { ...multi(L.map(e => [e[0], !!e[1]])), q: `Coche toutes les affirmations exactes.`, aide: `Imagine le point qui tourne sur le cercle : suis son abscisse (cos) et son ordonnée (sin).`,
    expl: `sin monte de ${pi(-1, 2)} à ${pi(1, 2)} puis descend ; cos descend de 0 à π puis monte ; tan monte sur chaque intervalle où elle est définie, avec la période π.`,
    verif: () => { const mono = (f, a, b, s) => Array.from({ length: 30 }, (_, i) => a + (b - a) * (i + .5) / 31).every(x => (f(x + .01) - f(x)) * s > 0); return mono(S, -PI / 2, PI / 2, 1) && mono(C, 0, PI, -1) && !mono(S, 0, PI, 1) && L.length === 5; } }; },
() => { const [c, s, w] = un([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29]]), q = ent(2, 4), sx = q === 4 ? 1 : -1, sy = q === 2 ? 1 : -1, don = Math.random() < .5;
  const I = q === 2 ? `]${pi(1, 2)} ; π[` : q === 3 ? `]π ; ${pi(3, 2)}[` : `]${pi(3, 2)} ; 2π[`, t = Math.atan2(sy * s, sx * c);
  return { type: 'nombre', avant: 'tan x =', ok: [sx * sy * s, c], q: `On sait que ${don ? `cos x = ${rat(sx * c, w)}` : `sin x = ${rat(sy * s, w)}`} et que x ∈ ${I}. Calcule <b>tan x</b> (fraction admise).`,
    aide: `sin²x + cos²x = 1 donne l'autre nombre ; le quadrant donne son signe.`, expl: `${don ? `sin x = ${rat(sy * s, w)}` : `cos x = ${rat(sx * c, w)}`}, donc tan x = ${rat(sy * s, sx * c)}.`, verif: () => proche(T(t), sy * s / (sx * c)) && proche(don ? C(t) : S(t), don ? sx * c / w : sy * s / w) }; },
() => { const f = un(['sin', 'cos']), v = un([.5, -.5, Math.sqrt(3) / 2, -Math.sqrt(3) / 2, Math.SQRT1_2, -Math.SQRT1_2]), vals = Array.from({ length: 24 }, (_, i) => i), sol = [0, 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22].filter(m => proche(FN[f](V(m)), v));
  return { type: 'cadrans', d: [{ n: 'k<sub>1</sub>', vals, v: 0 }, { n: 'k<sub>2</sub>', vals, v: 0 }], ok: sol, live: w => `x<sub>1</sub> = ${P12(w[0])} &nbsp; x<sub>2</sub> = ${P12(w[1])}`, q: `Règle les deux réels de [0 ; 2π[ tels que <b>${f} x = ${ex(v)}</b> (le plus petit d'abord). Les cadrans avancent par pas de ${pi(1, 12)}.`,
    aide: `Trouve l'angle de référence, puis les deux quadrants où le signe convient.`, expl: `x = ${P12(sol[0])} ou x = ${P12(sol[1])}.`, verif: () => sol.length === 2 && sol.every(m => proche(FN[f](V(m)), v)) }; },
() => { const L = mel([['sin', 2, 3, 4, 8, 9, 10], ['cos', 2, 3, 4, 8, 9, 10], ['sin', 14, 15, 16, 20, 21, 22], ['cos', 14, 15, 16, 20, 21, 22]]).slice(0, 4).map(([f, ...l]) => [f, un(l)]);
  return { type: 'bascule', opts: ['positif', 'négatif'], rows: L.map(([f, m]) => ({ l: `${f}(${P12(m)})`, ok: FN[f](V(m)) > 0 ? 0 : 1 })), q: `Sans calculatrice, donne le signe de chaque nombre.`, aide: `cos : abscisse (positive à droite). sin : ordonnée (positive en haut).`,
    expl: `Il suffit de repérer le quadrant de chaque réel.`, verif: () => L.every(([f, m]) => f === 'sin' ? (m % 24 < 12) === (S(V(m)) > 0) : (m > 6 && m < 18) === (C(V(m)) < 0)) }; },
() => { const m = un([2, 3, 4]), f = un(['sin', 'cos']), k = un([-5, -4, -3, 3, 4, 5]), neg = un([1, -1]), tot = neg * m + 24 * k, v = FN[f](V(tot));
  return { type: 'ordre', lignes: [`${f}(${P12(tot)})`, `= ${f}(${P12(neg * m)} ${k > 0 ? '+' : '−'} ${Math.abs(k)} · 2π)`, `= ${f}(${P12(neg * m)})`, neg < 0 ? (f === 'sin' ? `= −sin(${P12(m)})` : `= cos(${P12(m)})`) : `L'angle ${P12(m)} est remarquable`, `= ${ex(v)}`], q: `Remets le calcul dans l'ordre.`,
    aide: `Retire les tours complets, puis utilise la parité.`, expl: `${f} est périodique de période 2π : ${f}(${P12(tot)}) = ${ex(v)}.`, verif: () => proche(v, FN[f](neg * V(m))) }; }
];

/* ---------- 3. Les paramètres ---------- */
const param = () => ({ a: un([2, 3, 4, 5, -2, -3]), b: un([2, 3, 4, 6]), c: un([-1, 1, 0]), d: sauf(-4, 4, 0) });
const s3 = [
() => { const { a, b, c, d } = param(), max = Math.random() < .5, v = max ? d + Math.abs(a) : d - Math.abs(a);
  return { type: 'nombre', ok: [v, 1], q: `Quelle est la <b>${max ? 'plus grande' : 'plus petite'} valeur</b> prise par${bloc(`${FX} = ${terme(a, b, c, d)}`)}`,
    aide: `Un sinus varie entre −1 et 1. Attention au signe du coefficient.`, expl: `L'ensemble image est [d − |a| ; d + |a|] = [${n(d - Math.abs(a))} ; ${n(d + Math.abs(a))}].`,
    verif: () => { let m = max ? -1e9 : 1e9; for (let x = 0; x < 7; x += .001) { const y = a * S(b * x + c * PI / 2) + d; m = max ? Math.max(m, y) : Math.min(m, y); } return proche(m, v, 1e-4); } }; },
() => { const { a, c, d } = param(), b = un([2, 3, 4, 6, 8, .5]), bon = b === .5 ? '4π' : periode(b);
  return { ...choix(bon, distincts(bon, ['2π', pi(b === .5 ? 1 : 2 * b), pi(1, b === .5 ? 2 : b), pi(4, b === .5 ? 1 : b), 'π', pi(Math.abs(a))])), q: `Quelle est la <b>période</b> de${bloc(`${FX} = ${terme(a, b === .5 ? .5 : b, c, d)}`)}`,
    aide: `Seul le coefficient de x modifie la période : T = 2π : b.`, expl: `T = 2π : ${n(b)} = ${bon}.`, verif: () => { const t = 2 * PI / b; return [.2, 1.3].every(x => proche(S(b * (x + t)), S(b * x))) && !proche(S(b * (.2 + t / 2)), S(b * .2)); } }; },
() => { const a = un([2, 3, 4, 5]), d = sauf(-4, 4, 0), s = un([1, -1]), b = un([2, 3, 4]), bon = `[${n(d - a)} ; ${n(d + a)}]`;
  return { ...choix(bon, distincts(bon, [`[${n(-a)} ; ${n(a)}]`, `[${n(d - 1)} ; ${n(d + 1)}]`, `[${n(a - d)} ; ${n(a + d)}]`, `[${n(d)} ; ${n(d + a)}]`])), q: `Quel est l'<b>ensemble image</b> de ${FX} = ${terme(s * a, b, 0, d)} ?`,
    aide: `L'amplitude est la valeur absolue du coefficient, et la ligne médiane est y = d.`, expl: `Ligne médiane y = ${n(d)}, amplitude ${a} : images dans ${bon}.`, verif: () => { const l = Array.from({ length: 2000 }, (_, i) => s * a * S(b * i / 300) + d); return proche(Math.min(...l), d - a, 1e-3) && proche(Math.max(...l), d + a, 1e-3); } }; },
() => { const b = un([2, 3, 4]), k = un([-3, -2, -1, 1, 2, 3]), c = k, num = -k, den = 4;
  return { type: 'nombre', avant: 'déphasage =', apres: 'π', ok: [num, den * b], q: `${FX} = 3 sin(${b}${X} ${c > 0 ? '+' : '−'} ${pi(Math.abs(c), 4)}). De combien la courbe de 3 sin(${b}${X}) est-elle <b>décalée horizontalement</b> (positif : vers la droite) ? Donne le coefficient de π (fraction admise).`,
    aide: `Mets ${b} en évidence dans l'argument : b x + c = b (x + c : b).`, expl: `Le déphasage vaut −c : b = ${pi(num, den * b)}.`, verif: () => { const h = num / (den * b) * PI; return [.4, 2].every(x => proche(3 * S(b * x + c * PI / 4), 3 * S(b * (x - h)))); } }; },
() => { const a = un([2, 3, 4]), d = ent(1, 3), b = un([2, 3]);
  const P = [['L\'amplitude', `${a} → ${2 * a}`, `${X} ↦ ${2 * a} sin(${b}${X}) + ${d}`], ['La période', 'divisée par 2', `${X} ↦ ${a} sin(${2 * b}${X}) + ${d}`], ['La courbe', 'monte de 2', `${X} ↦ ${a} sin(${b}${X}) + ${d + 2}`], ['La courbe', 'est retournée', `${X} ↦ −${a} sin(${b}${X}) + ${d}`], ['La courbe', 'avance de ' + pi(1, 2), `${X} ↦ ${a} sin(${b}(${X} − ${pi(1, 2)})) + ${d}`]];
  const L = mel(P).slice(0, 4), G = e => { const k = P.indexOf(e); return x => [2 * a * S(b * x) + d, a * S(2 * b * x) + d, a * S(b * x) + d + 2, -a * S(b * x) + d, a * S(b * (x - PI / 2)) + d][k]; };
  return { type: 'paires', L: L.map(e => e[2].replace(`${X} ↦ `, '')), R: L.map(e => `${e[0]} : ${e[1]}`), q: `On part de ${FX} = ${terme(a, b, 0, d)}. Relie chaque nouvelle fonction à l'effet obtenu.`,
    aide: `Cherche quel nombre a changé : devant le sinus, devant x, à l'intérieur ou ajouté à la fin.`, expl: `Devant sin : amplitude ; devant x : période ; ajouté à x : décalage horizontal ; ajouté à la fin : décalage vertical.`,
    verif: () => L.every(e => { const g = G(e), f = x => a * S(b * x) + d, k = P.indexOf(e); return k === 1 ? proche(g(.3), f(.6)) : k === 2 ? proche(g(.3) - f(.3), 2) : k === 3 ? proche(g(.3) + f(.3), 2 * d) : k === 0 ? proche(g(.3) - d, 2 * (f(.3) - d)) : proche(g(.3 + PI / 2), f(.3)); }) }; },
() => { const { a, b, d } = param();
  const L = mel([[`L'amplitude est ${Math.abs(a)}`, true], [`L'amplitude est ${n(2 * Math.abs(a))}`, false], [`La période est ${periode(b)}`, true], [`La période est ${pi(2 * b)}`, false], [`La ligne médiane est y = ${n(d)}`, true], [`La ligne médiane est y = ${n(-d)}`, false], [`f(0) = ${n(d)}`, true], [`f est paire`, false]]).slice(0, 5);
  if (!L.some(e => e[1])) L[0] = [`L'amplitude est ${Math.abs(a)}`, true];
  return { ...multi(L), q: `Coche tout ce qui est vrai pour ${FX} = ${terme(a, b, 0, d)}.`, aide: `Amplitude |a|, période 2π : b, ligne médiane y = d.`, expl: `Amplitude ${Math.abs(a)}, période ${periode(b)}, ligne médiane y = ${n(d)}, f(0) = ${n(d)}.`, verif: () => proche(a * S(0) + d, d) && proche(a * S(b * (.3 + 2 * PI / b)) + d, a * S(b * .3) + d) }; },
() => { const a = un([2, 3, 4, -2, -3]), d = sauf(-3, 3, 0), b = un([1, 2, 4]), x0 = [0, 1, 2, 3, 4].map(k => k * 2 / (4 * b));
  const val = [d, d + a, d, d - a, d];
  return { type: 'tableau', tete: ['x', '0', pi(1, 2 * b), pi(1, b), pi(3, 2 * b), periode(b)], lignes: [{ l: FX, c: [null, null, null, null, null] }], opts: [...new Set([d - Math.abs(a), d, d + Math.abs(a)])].map(n), ok: val.map(n),
    q: `Complète les cinq points de la période pour ${FX} = ${terme(a, b, 0, d)}.`, aide: `Aux quarts de période, le sinus vaut successivement 0, 1, 0, −1, 0.`, expl: `Images : ${val.map(n).join(' ; ')}.`, verif: () => x0.every((u, i) => proche(a * S(b * u * PI) + d, val[i])) }; },
() => { const a = un([1, 2, 3, -2, -3]), b = un([1, 2, 3]), d = ent(-2, 2), f = sinu(a, b, 0, d);
  return { type: 'cadrans', d: [{ n: '<i>a</i>', vals: [-3, -2, -1, 1, 2, 3], v: a === 1 ? 2 : 1 }, { n: '<i>b</i>', min: 1, max: 4, v: b === 4 ? 3 : 4 }, { n: '<i>d</i>', min: -3, max: 3, v: d === 3 ? 2 : 3 }], ok: [a, b, d], live: w => `${FX} = ${terme(...[w[0], w[1], 0, w[2]])}`, draw: (w, fin) => SC(sinu(w[0], w[1], 0, w[2]), { fantome: fin ? null : { f }, ...(fin ? { eclat: [.5 / b, f(.5 / b)] } : {}) }),
    q: `Règle les paramètres pour que ta courbe recouvre la vague en pointillé.`, aide: `D'abord d (la ligne médiane), puis a (hauteur et sens au départ), enfin b (nombre de vagues sur 2π).`, expl: `${FX} = ${terme(a, b, 0, d)}.`, verif: () => proche(f(.5 / b) - d, a) && proche(f(2 / b), d) }; },
() => { const { b } = param(), a = un([2, 3]), d = un([1, -1, 2]), c = un([-1, 1]);
  return { type: 'ordre', lignes: [`sin ${X}`, `sin(${b}${X})`, `sin(${b}(${X} ${c > 0 ? '+' : '−'} ${pi(1, 2 * b)})) = sin(${b}${X} ${c > 0 ? '+' : '−'} ${pi(1, 2)})`, `${a} sin(${b}${X} ${c > 0 ? '+' : '−'} ${pi(1, 2)})`, `${a} sin(${b}${X} ${c > 0 ? '+' : '−'} ${pi(1, 2)})${sg(d)}`], q: `Construis la courbe par étapes. Ordre imposé : changer la période, décaler horizontalement, étirer verticalement, déplacer verticalement.`,
    aide: `Chaque étape n'ajoute qu'une transformation à la précédente.`, expl: `Période, décalage horizontal, amplitude, puis translation verticale.`, verif: () => proche(S(b * (.4 + c * PI / (2 * b))), S(b * .4 + c * PI / 2)) }; },
() => { const L = mel([2, 3, 4, 6, 8, .5]).slice(0, 3), a = [ent(2, 5), ent(2, 5), ent(2, 5)];
  const lib = b => b === .5 ? '4π' : periode(b), R0 = L.map((b, i) => lib(b));
  return { type: 'paires', L: L.map((b, i) => `${a[i]} sin(${n(b)}${X})${sg(i - 1 || 2)}`), R: R0.map(v => `période ${v}`), q: `Trois vagues, trois périodes. Relie.`, aide: `T = 2π : b. Plus b est grand, plus la vague est courte.`, expl: L.map(b => `2π : ${n(b)} = ${lib(b)}`).join(' ; ') + '.', verif: () => L.every(b => proche(S(b * (.7 + 2 * PI / b)), S(b * .7))) }; }
];

/* ---------- 4. Lire et reconnaître une sinusoïde ---------- */
const lire = () => ({ a: un([1, 2, 3]), b: un([1, 2, 3, 4]), d: ent(-2, 2) });
const sc4 = (a, b, d, o = {}) => SC(sinu(a, b, 0, d), o);
const s4 = [
() => { const { a, b, d } = lire();
  return { type: 'nombre', avant: 'amplitude =', ok: [a, 1], g: sc4(a, b, d), fin: sc4(a, b, d, { ah: [d], eclat: [.5 / b, d + a] }), q: `Lis l'amplitude de cette vague.`, aide: `L'amplitude est la moitié de l'écart entre le point le plus haut et le point le plus bas.`, expl: `(${n(d + a)} − ${par(d - a)}) : 2 = ${a}.`, verif: () => proche((sinu(a, b, 0, d)(.5 / b) - sinu(a, b, 0, d)(1.5 / b)) / 2, a) }; },
() => { const { a, b, d } = lire(), bon = periode(b);
  return { type: 'nombre', avant: 'T =', apres: 'π', ok: [2, b], g: sc4(a, b, d), fin: sc4(a, b, d, { eclat: [2 / b, d] }), q: `Quelle est la période T de cette fonction ? Donne le coefficient de π (fraction admise).`, aide: `Mesure la distance horizontale entre deux sommets consécutifs, ou compte les vagues complètes entre 0 et 2π.`,
    expl: `La courbe oscille autour de y = ${n(d)} et compte ${b} période${b > 1 ? 's' : ''} sur [0 ; 2π] : T = ${bon}.`, verif: () => [.1, .45].every(u => proche(sinu(a, b, 0, d)(u + 2 / b), sinu(a, b, 0, d)(u))) }; },
() => { const a = un([1, 2, 3]), b = un([1, 2, 3]), d = sauf(-2, 2, 0), s = un([1, -1]), f = sinu(s * a, b, 0, d), lib = (aa, bb, dd) => terme(aa, bb, 0, dd), bon = lib(s * a, b, d);
  return { ...choix(bon, distincts(bon, [lib(-s * a, b, d), lib(s * a, b === 1 ? 2 : b - 1, d), lib(s * a, b, -d), lib(s * (a + 1), b, d)])), g: SC(f), fin: SC(f, { ah: [d], eclat: [.5 / b, f(.5 / b)] }), q: `Quelle expression correspond à ce graphique ?`, aide: `Lis dans l'ordre : ligne médiane, amplitude, période, puis le sens de la courbe en partant de 0.`,
    expl: `Médiane y = ${n(d)}, amplitude ${a}, période ${periode(b)}, ${s > 0 ? 'elle monte' : 'elle descend'} au départ : ${bon}.`, verif: () => (f(.1) > d) === (s > 0) && proche(f(.5 / b), d + s * a) }; },
() => { const a = un([1, 2, 3]), b = un([1, 2, 3]), d = ent(-2, 2), s = un([1, -1]), f = u => s * a * C(b * u * PI) + d, lib = (k, t) => `${k < 0 ? '−' : ''}${a === 1 ? '' : a + ' '}${t}(${b === 1 ? '' : b}${X})${d ? sg(d) : ''}`, bon = lib(s, 'cos');
  return { ...choix(bon, [lib(1, 'cos'), lib(-1, 'cos'), lib(1, 'sin'), lib(-1, 'sin')].filter(v => v !== bon)), g: SC(f), fin: SC(f, { eclat: [1 / b, f(1 / b)] }), q: `Cette courbe part d'un extremum. Quelle est son expression ?`, aide: `Une courbe qui commence à son sommet ou à son creux est une cosinusoïde.`,
    expl: `En 0, la courbe est à son ${s > 0 ? 'maximum' : 'minimum'} : c'est ${bon}.`, verif: () => proche(f(0), d + s * a) && proche(f(1 / b), d - s * a) }; },
() => { const a = un([1, 2, 3]), b = un([1, 2, 3]), d = ent(-2, 2), f = sinu(a, b, 0, d);
  return { type: 'cadrans', d: [{ n: '<i>a</i>', min: 1, max: 4, v: a === 4 ? 3 : 4 }, { n: '<i>d</i>', min: -3, max: 3, v: d === 3 ? 2 : 3 }], ok: [a, d], live: w => `${FX} = ${terme(w[0], b, 0, w[1])}`, g: SC(f), fin: SC(f, { ah: [d], eclat: [.5 / b, d + a] }), q: `La courbe est de la forme <i>a</i> sin(${b === 1 ? '' : b}${X}) + <i>d</i>. Règle <i>a</i> et <i>d</i>.`,
    aide: `d est la hauteur de la ligne médiane, entre le maximum et le minimum.`, expl: `Maximum ${n(d + a)}, minimum ${n(d - a)} : d = ${n(d)} et a = ${a}.`, verif: () => proche((f(.5 / b) + f(1.5 / b)) / 2, d) && proche(f(.5 / b) - d, a) }; },
() => { const { a, b, d } = lire(), f = sinu(a, b, 0, d);
  const L = [[`La ligne médiane est y = ${n(d)}`, 'y = ' + n(d)], [`L'amplitude`, String(a)], [`Le maximum est atteint en premier à x =`, pi(1, 2 * b)]];
  return { type: 'bascule', opts: ['vrai', 'faux'], g: SC(f), fin: SC(f, { eclat: [.5 / b, d + a] }), rows: mel([{ l: `La ligne médiane est y = ${n(d)}`, ok: 0 }, { l: `L'amplitude est ${2 * a}`, ok: 1 }, { l: `La période est ${periode(b)}`, ok: 0 }, { l: `Le premier maximum positif est en x = ${pi(1, b)}`, ok: 1 }]), q: `Observe la courbe. Vrai ou faux ?`,
    aide: `Repère le plus haut et le plus bas point, puis l'abscisse du premier sommet.`, expl: `Médiane y = ${n(d)}, amplitude ${a}, période ${periode(b)}, premier maximum en x = ${pi(1, 2 * b)}.`, verif: () => proche(f(.5 / b), d + a) && proche(f(1 / b), d) && proche(f(2 / b), d) }; },
() => { const { a, b, d } = lire(), f = sinu(a, b, 0, d), k = ent(0, b - 1);
  const bon = pi(1 + 4 * k, 2 * b), autre = pi(1 + 4 * ((k + 1) % (b + 1)), 2 * b), faux = distincts(bon, [pi(3 + 4 * k, 2 * b), pi(k + 1, b), pi(1 + 2 * k, b), pi(4 * k + 2, 2 * b), pi(4 * k + 4, 2 * b)]).filter(x => x !== autre);
  return { ...multi([[bon, true], ...(b > 1 ? [[autre, true]] : []), ...faux.slice(0, b > 1 ? 3 : 4).map(x => [x, false])]), g: SC(f), fin: SC(f, { eclat: [(1 + 4 * k) / (2 * b), d + a], points: [[(1 + 4 * k) / (2 * b), d + a]] }), q: `Parmi ces abscisses, coche celles où la fonction atteint un <b>maximum</b>.`,
    aide: `Le premier maximum est à un quart de période ; les suivants sont espacés d'une période.`, expl: `Les maximums sont en x = ${pi(1, 2 * b)} + ${periode(b)} k : ici ${bon}${b > 1 ? ` et ${autre}` : ''}.`, verif: () => { const est = j => proche(f(j / (2 * b)), d + a); return est(1 + 4 * k) && (b === 1 || est(1 + 4 * ((k + 1) % (b + 1)))) && faux.length >= 2; } }; },
() => { const L = mel([[2, 1], [2, 2], [3, 1], [1, 3], [1, 2], [3, 2]]).slice(0, 3), v = ([a, b]) => FIG.plan({ fen: [0, 6.6, -3.5, 3.5], w: 90, h: 70, gradue: false, el: [{ t: 'courbe', f: x => a * S(b * x), c: 'vif' }] });
  return { type: 'paires', L: L.map(([a, b]) => terme(a, b)), R: L.map(v), q: `Chaque graphique montre l'intervalle [0 ; 2π] avec la même échelle. Relie les expressions aux dessins.`, aide: `Compte le nombre de vagues (b) et compare les hauteurs (a). Un carreau vaut 1 unité.`,
    expl: L.map(([a, b]) => `${terme(a, b)} : amplitude ${a}, ${b} vague${b > 1 ? 's' : ''}`).join(' ; ') + '.', verif: () => new Set(L.map(String)).size === 3 }; },
() => { const { a, b, d } = lire(), D = d || 1, f = sinu(a, b, 0, D);
  const L = mel([[`L'ensemble image est [${n(D - a)} ; ${n(D + a)}]`, true], [`L'ensemble image est [${n(-a)} ; ${n(a)}]`, false], [`La période est ${periode(b)}`, true], [`La période est ${pi(4, b)}`, false], [`f(0) = ${n(D)}`, true], [`f(${pi(1, b)}) = ${n(D)}`, true], [`f(${pi(1, b)}) = ${n(D + a)}`, false]]).slice(0, 5); if (!L.some(e => e[1])) L[0] = [`f(0) = ${n(D)}`, true];
  return { ...multi(L), g: SC(f), fin: SC(f, { ah: [D], eclat: [0, D] }), q: `Coche tout ce que le graphique confirme.`, aide: `Lis la courbe : hauteurs extrêmes, longueur d'une vague, points particuliers.`, expl: `Images [${n(D - a)} ; ${n(D + a)}], période ${periode(b)}, f(0) = f(${pi(1, b)}) = ${n(D)}.`, verif: () => proche(f(0), D) && proche(f(1 / b), D) && proche(f(.5 / b), D + a) }; },
() => { const M = ent(2, 7), m = M - 2 * ent(1, 4), b = un([1, 2, 3, 4]); if (!m) return s4[9]();
  return { type: 'ordre', lignes: [`Relever le maximum ${n(M)} et le minimum ${n(m)} sur le graphique`, `d = (${n(M)} + ${par(m)}) : 2 = ${n((M + m) / 2)}`, `a = ${n(M)} − ${par((M + m) / 2)} = ${n((M - m) / 2)}`, `b = 2π : ${periode(b)} = ${b}`, `f(x) = ${terme((M - m) / 2, b, 0, (M + m) / 2)}`], q: `Une sinusoïde passe par sa ligne médiane en montant en x = 0, avec une période de ${periode(b)}. Remets la recherche de son expression dans l'ordre : médiane, amplitude, pulsation.`,
    aide: `L'amplitude se calcule à partir de la ligne médiane.`, expl: `f(x) = ${terme((M - m) / 2, b, 0, (M + m) / 2)}.`, verif: () => proche((M - m) / 2 + (M + m) / 2, M) && proche(2 * PI / (2 * PI / b), b) }; }
];

/* ---------- 5. Équations ---------- */
const V5 = [.5, -.5, Math.SQRT1_2, -Math.SQRT1_2, Math.sqrt(3) / 2, -Math.sqrt(3) / 2];
const M12 = [0, 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22];
const solM = (f, v) => M12.filter(m => proche(FN[f](V(m)), v));
const acirc = (f, v) => f === 'sin' ? M12.map(m => m > 12 ? m - 24 : m).find(m => Math.abs(m) <= 6 && proche(S(V(m)), v)) : f === 'cos' ? M12.find(m => m <= 12 && proche(C(V(m)), v)) : M12.map(m => m > 12 ? m - 24 : m).find(m => Math.abs(m) < 6 && proche(T(V(m)), v));
const s5 = [
() => { const f = un(['sin', 'cos']), v = un(V5), sol = solM(f, v), a = acirc(f, v), faux = mel(M12.filter(m => !sol.includes(m) && (proche(Math.abs(FN[f](V(m))), Math.abs(v)) || m === 6))).slice(0, 3);
  return { ...multi([...sol.map(m => [P12(m), true]), ...faux.map(m => [P12(m), false])]), q: `Coche toutes les solutions de <b>${f} x = ${ex(v)}</b> dans [0 ; 2π[.`, aide: `Deux points du cercle conviennent. Trouve d'abord l'angle de référence.`,
    expl: `x = ${sol.map(P12).join(' ou x = ')}.`, verif: () => sol.length === 2 && faux.every(m => !proche(FN[f](V(m)), v)) }; },
() => { const f = un(['sin', 'cos', 'tan']), v = f === 'tan' ? un([1, -1, Math.sqrt(3), -Math.sqrt(3), Math.sqrt(3) / 3, -Math.sqrt(3) / 3]) : un(V5), a = acirc(f, v), al = P12(a), par_ = a < 0 ? `(${al})` : al;
  const L = { sin: `x = ${al} + 2kπ ou x = π − ${par_} + 2kπ`, cos: `x = ${al} + 2kπ ou x = −${par_} + 2kπ`, tan: `x = ${al} + kπ` }, autre = { sin: [`x = ${al} + 2kπ ou x = −${par_} + 2kπ`, `x = ${al} + kπ`, `x = ${al} + 2kπ`], cos: [`x = ${al} + 2kπ ou x = π − ${par_} + 2kπ`, `x = ${al} + kπ`, `x = ${al} + 2kπ`], tan: [`x = ${al} + 2kπ`, `x = ${al} + 2kπ ou x = π − ${par_} + 2kπ`, `x = ${al} + 2kπ ou x = −${par_} + 2kπ`] };
  return { ...choix(L[f], autre[f]), q: `Quelle est la solution générale de <b>${f} x = ${ex(v)}</b> (k ∈ ℤ) ?`, aide: `Chaque fonction a sa propre règle. Combien de points du cercle conviennent ? Au bout de combien retrouve-t-on la même valeur ?`,
    expl: `${f} x = ${f}(${al}) donne ${L[f]}.`, verif: () => { const sols = []; for (let k = -2; k <= 2; k++) { sols.push(V(a) + (f === 'tan' ? k * PI : 2 * k * PI)); if (f !== 'tan') sols.push((f === 'sin' ? PI - V(a) : -V(a)) + 2 * k * PI); } return sols.every(x => proche(FN[f](x), v)); } }; },
() => { const f = un(['sin', 'cos']), b = un([2, 3]), v = un([.5, -.5, Math.sqrt(3) / 2, .7, -.2, 1, -1]), extr = Math.abs(v) === 1, nb = extr ? b : 2 * b, lib = proche(Math.abs(v), Math.sqrt(3) / 2) ? ex(v) : n(v);
  return { type: 'nombre', ok: [nb, 1], q: `Combien de solutions l'équation <b>${f}(${b}x) = ${lib}</b> a-t-elle dans [0 ; 2π[ ?`, aide: `Quand x parcourt [0 ; 2π[, ${b}x fait ${b} tours du cercle.`, expl: `${f} u = ${lib} a ${extr ? '1 solution' : '2 solutions'} par tour, et u = ${b}x fait ${b} tours : ${nb} solutions.`,
    verif: () => { let c = 0; const g = x => FN[f](b * x) - v, h = 2 * PI / 20000; for (let i = 0; i < 20000; i++) { const x = i * h - 1e-3; if (extr) { if (Math.abs(g(x)) < 1e-5 && Math.abs(g(x)) <= Math.abs(g(x - h)) && Math.abs(g(x)) < Math.abs(g(x + h))) c++; } else if (g(x) * g(x + h) < 0) c++; } return c === nb; } }; },
() => { const f = un(['sin', 'cos', 'tan']), v = f === 'tan' ? un([2, -3, .5, 1.5, -.8, 4]) : un([.3, .8, -.6, -.3, .9, .45]), g = { sin: Math.asin, cos: Math.acos, tan: Math.atan }[f], a = g(v);
  let x = f === 'sin' ? (v > 0 ? PI - a : PI - a) : f === 'cos' ? 2 * PI - a : (v > 0 ? PI + a : 2 * PI + a);
  return { type: 'nombre', avant: 'x<sub>2</sub> ≈', ok: [Math.round(x * 100), 100], tol: .015, q: `Calculatrice en radians : ${f} x = ${n(v)} donne x<sub>1</sub> ≈ ${n(arr(a, 2))}. Quelle est ${f === 'tan' && v < 0 ? 'la plus grande' : 'l\'autre'} solution de [0 ; 2π[ ? Arrondis au centième.`,
    aide: f === 'sin' ? `Deux points du cercle ont la même ordonnée : comment sont-ils placés l'un par rapport à l'autre ?` : f === 'cos' ? `Deux points du cercle ont la même abscisse : comment sont-ils placés l'un par rapport à l'autre ?` : `Après quel angle la tangente reprend-elle la même valeur ?`, expl: `${f === 'sin' ? `π − ${par(arr(a, 2))}` : f === 'cos' ? `2π − ${n(arr(a, 2))}` : v > 0 ? `π + ${n(arr(a, 2))}` : `2π + ${par(arr(a, 2))}`} ≈ ${n(arr(x, 2))}.`,
    verif: () => proche(FN[f](x), v, 1e-6) && x >= 0 && x < 2 * PI }; },
() => { const amp = un([2, 4, 6]), s = un([1, -1]), b = un([2, 3]), k = s * amp / 2, m = s > 0 ? 2 : -2;
  return { type: 'ordre', lignes: [`${amp} sin(${b}x) ${s > 0 ? '−' : '+'} ${amp / 2} = 0`, `sin(${b}x) = ${s > 0 ? '' : '−'}${fr(1, 2)}`, `${b}x = ${P12(m)} + 2kπ ou ${b}x = ${P12(12 - m)} + 2kπ`, `x = ${pi(m, 12 * b)} + ${pi(2, b)} k ou x = ${pi(12 - m, 12 * b)} + ${pi(2, b)} k`], q: `Remets la résolution dans l'ordre (k ∈ ℤ).`, aide: `On isole le sinus, puis on résout pour l'argument, et on divise en dernier.`, expl: `La période aussi est divisée par ${b}.`, verif: () => [m / 12 / b, (12 - m) / 12 / b].every(u => proche(amp * S(b * u * PI) - s * amp / 2, 0)) }; },
() => { const P = [['sin x = 1', 1], ['cos x = −1', 1], ['sin x = 0', 2], ['cos x = 0,4', 2], ['sin x = 1,2', 0], ['cos x = −2', 0], ['tan x = 7', 2], ['sin x = −0,7', 2], ['cos x = 1', 1], ['sin x = −1', 1], ['cos x = π', 0], [`sin x = ${rac(2)}`, 0]];
  const L = mel(P.filter(e => e[1] < 3)).slice(0, 4); if (L.every(e => e[1] === L[0][1])) L[0] = P.find(e => e[1] !== L[1][1]);
  return { type: 'bascule', opts: ['0', '1', '2'], rows: L.map(e => ({ l: e[0], ok: e[1] })), q: `Combien de solutions dans [0 ; 2π[ ?`, aide: `Compare le second membre à 1 et à −1, et regarde la droite sur le cercle.`, expl: `Hors de [−1 ; 1] : aucune solution (sin et cos). En ±1 : une. Sinon deux. tan prend chaque réel deux fois sur un tour.`,
    verif: () => L.every(([t, k]) => { const f = t.slice(0, 3), d = t.split('= ')[1], v = d === 'π' ? PI : d.includes('rac') ? Math.SQRT2 : Number(d.replace('−', '-').replace(',', '.')); if (f !== 'tan' && Math.abs(v) > 1) return k === 0; return k === (f === 'tan' ? 2 : Math.abs(v) === 1 ? 1 : 2); }) }; },
() => { const b = un([2, 3, 4]), a = un([3, 4, 5, 6]), m = un([2, 4]), v = m === 2 ? .5 : Math.sqrt(3) / 2, k = ent(0, 3);
  const L = [`sin(${b}x) = ${fr(1, 2)}`, `${b}x = ${pi(1, 6)} + 2kπ ou ${b}x = ${pi(5, 6)} + 2kπ`, `x = ${pi(1, 6 * b)} + ${pi(2, b)} k`, `ou x = ${pi(5, 6 * b)} + ${pi(2, b)} k`], F = [`sin(${b}x) = ${a} · 2`, `${b}x = ${pi(1, 6)} + 2kπ ou ${b}x = ${pi(-1, 6)} + 2kπ`, `x = ${pi(1, 6 * b)} + 2kπ`, `ou x = ${pi(5, 6 * b)} + 2kπ`];
  const lignes = L.slice(); lignes[k] = F[k];
  return { type: 'choix', opts: lignes, ok: k, q: `Un élève résout ${2 * a} sin(${b}x) = ${a}. <b>Une seule</b> ligne est fausse. Laquelle ?`, aide: `Vérifie l'isolement du sinus, les deux familles, puis la division de <b>tous</b> les termes par ${b}.`, expl: `La bonne ligne est : ${L[k]}.`, verif: () => [pi(1, 6 * b), pi(5, 6 * b)].length === 2 && proche(2 * a * S(b * PI / (6 * b)), a) && proche(2 * a * S(b * (5 * PI / (6 * b) + 2 * PI / b)), a) }; },
() => { const L = mel([['sin', .5], ['cos', .5], ['sin', -.5], ['cos', -.5], ['sin', Math.sqrt(3) / 2], ['cos', Math.sqrt(3) / 2], ['sin', Math.SQRT1_2], ['cos', -Math.SQRT1_2]]).slice(0, 3);
  const lib = ([f, v]) => `{${solM(f, v).map(P12).join(' ; ')}}`;
  return { type: 'paires', L: L.map(([f, v]) => `${f} x = ${ex(v)}`), R: L.map(lib), q: `Relie chaque équation à ses solutions dans [0 ; 2π[.`, aide: `sin : points de même ordonnée. cos : points de même abscisse.`, expl: L.map(e => `${e[0]} x = ${ex(e[1])} : ${lib(e)}`).join(' ; ') + '.', verif: () => L.every(([f, v]) => solM(f, v).every(m => proche(FN[f](V(m)), v))) }; },
() => { const f = un(['sin', 'cos']), v = un(V5), m = un(solM(f, v)), k = ent(2, 4), c = un([-2, 2, 3, -3]), cible = m - c, x = ((cible % 24) + 24) % 24;
  const sols = solM(f, v).map(s => ((s - c) % 24 + 24) % 24).sort((a, b) => a - b);
  return { type: 'cadrans', d: [{ n: 'k<sub>1</sub>', min: 0, max: 23, v: 0 }, { n: 'k<sub>2</sub>', min: 0, max: 23, v: 0 }], ok: sols, live: w => `x<sub>1</sub> = ${P12(w[0])} &nbsp; x<sub>2</sub> = ${P12(w[1])}`, q: `Résous dans [0 ; 2π[ : <b>${f}(x ${c > 0 ? '+' : '−'} ${P12(Math.abs(c))}) = ${ex(v)}</b>. Plus petite solution d'abord (x = kπ : 12).`,
    aide: `Résous d'abord pour u = x ${c > 0 ? '+' : '−'} ${P12(Math.abs(c))}, puis reviens à x, et replace dans [0 ; 2π[.`, expl: `u = ${solM(f, v).map(P12).join(' ou ')}, donc x = ${sols.map(P12).join(' ou ')}.`, verif: () => sols.every(s => proche(FN[f](V(s + c)), v)) && sols[0] < sols[1] }; },
() => { const a = un([2, 3, 4]), d = sauf(-3, 3, 0), b = un([1, 2]), cas = ent(0, 1), k = cas ? d + a : d - a;
  const s = cas ? 6 : 18, bon = `x = ${pi(s, 12 * b)} + ${periode(b)} k`;
  const vrai = [pi(s, 12 * b), pi(s + 24, 12 * b)], faux = distincts(vrai[0], [pi(24 - s, 12 * b), pi(12, 12 * b), pi(0 + 24, 12 * b), pi(s, 6 * b), pi(s + 12, 12 * b)], 5).filter(x => !vrai.includes(x)).slice(0, 3);
  return { ...multi([...vrai.map(x => [x, true]), ...faux.map(x => [x, false])]), q: `Coche tous les réels qui sont solutions de <b>${terme(a, b, 0, d)} = ${n(k)}</b>.`,
    aide: `Isole le sinus : sa valeur est remarquable, et un seul point du cercle convient.`, expl: `sin(${b === 1 ? '' : b}x) = ${cas ? 1 : '−1'}, donc ${bon}.`, verif: () => [s, s + 24].every(j => proche(a * S(b * j * PI / (12 * b)) + d, k)) && faux.length === 3 }; }
];

/* ---------- 6. Modéliser ---------- */
const maree = () => ({ a: un([1.5, 2, 2.5, 3]), d: un([4, 5, 6]), T: un([12, 24, 8, 6]) });
const om = T => pi(2, T);
const H = (a, T, d) => `${n(a)} sin(${om(T)} <i>t</i>) + ${n(d)}`;
const h = (a, T, d) => t => a * S(2 * PI * t / T) + d;
const s6 = [
() => { const { a, d, T } = maree(), haut = Math.random() < .5, v = haut ? d + a : d - a;
  return { type: 'nombre', apres: 'm', ok: [Math.round(v * 10), 10], q: `La hauteur d'eau au pied du phare est <i>h</i>(<i>t</i>) = ${H(a, T, d)} (en m, t en heures). Quelle est la hauteur à marée <b>${haut ? 'haute' : 'basse'}</b> ?`, aide: `Le sinus est compris entre −1 et 1.`, expl: `${n(d)} ${haut ? '+' : '−'} ${n(a)} = ${n(v)} m.`,
    verif: () => { const l = Array.from({ length: 4000 }, (_, i) => h(a, T, d)(i * T / 4000)); return proche(haut ? Math.max(...l) : Math.min(...l), v, 1e-3); } }; },
() => { const { a, d, T } = maree();
  return { type: 'cadrans', d: [{ n: 'période (h)', min: 2, max: 30, v: T === 10 ? 12 : 10 }], ok: [T], q: `<i>h</i>(<i>t</i>) = ${H(a, T, d)}. Après combien d'heures le phénomène se répète-t-il ?`, aide: `La période vaut 2π divisé par le coefficient de t.`, expl: `2π : ${om(T)} = ${T} h.`, verif: () => [1, 2.5].every(t => proche(h(a, T, d)(t + T), h(a, T, d)(t))) && !proche(h(a, T, d)(1 + T / 2), h(a, T, d)(1)) }; },
() => { const { a, d, T } = maree(), k = un([[1 / 4, 1], [3 / 4, -1], [1 / 2, 0], [1, 0], [1 / 12, .5], [5 / 12, .5], [7 / 12, -.5]]), t = k[0] * T, v = d + a * k[1];
  return { type: 'nombre', apres: 'm', ok: [Math.round(v * 100), 100], q: `<i>h</i>(<i>t</i>) = ${H(a, T, d)}. Quelle est la hauteur d'eau à <i>t</i> = ${n(t)} h ? (Sans calculatrice.)`, aide: `Calcule d'abord l'angle ${om(T)} · ${n(t)}, puis son sinus.`, expl: `L'angle vaut ${pi(Math.round(24 * k[0]), 12)} : h = ${n(a)} · ${par(k[1])} + ${n(d)} = ${n(v)} m.`, verif: () => proche(h(a, T, d)(t), v) }; },
() => { const M = un([7, 8, 9, 10]), m = un([1, 2, 3]), T = un([12, 24, 8]), a = (M - m) / 2, d = (M + m) / 2, bon = H(a, T, d);
  return { ...choix(bon, distincts(bon, [H(d, T, a), H(M - m, T, d), H(a, T === 12 ? 24 : 12, d), H(a, T, m)])), q: `Au port, l'eau oscille entre ${m} m (marée basse) et ${M} m (marée haute) avec une période de ${T} h. En t = 0, elle est à mi-hauteur et monte. Quel modèle convient ?`, aide: `d est la moyenne des extrêmes, a la demi-différence, et le coefficient de t vaut 2π : T.`, expl: `a = ${n(a)}, d = ${n(d)}, 2π : ${T} = ${om(T)}.`, verif: () => proche(h(a, T, d)(0), d) && proche(h(a, T, d)(T / 4), M) && proche(h(a, T, d)(3 * T / 4), m) }; },
() => { const { a, d, T } = maree(), t = T / 4;
  const L = [[`La marée monte entre t = 0 et t = ${n(t)}`, 1], [`La marée descend entre t = ${n(t)} et t = ${n(3 * t)}`, 1], [`La première marée basse a lieu à t = ${n(T / 2)}`, 0], [`À t = ${n(T / 2)}, l'eau est à ${n(d)} m`, 1], [`L'écart entre marée haute et basse est ${n(a)} m`, 0], [`Il y a une marée haute toutes les ${T} heures`, 1], [`À t = 0, c'est la marée basse`, 0]];
  const R0 = mel(L).slice(0, 4); if (R0.every(e => e[1] === R0[0][1])) R0[0] = L.find(e => e[1] !== R0[1][1]);
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: R0.map(e => ({ l: e[0], ok: e[1] ? 0 : 1 })), q: `<i>h</i>(<i>t</i>) = ${H(a, T, d)}. Vrai ou faux ?`, aide: `Calcule h aux quarts de période : 0, ${n(t)}, ${n(2 * t)}, ${n(3 * t)}.`, expl: `Maximum à t = ${n(t)}, minimum à t = ${n(3 * t)}, mi-hauteur en 0 et ${n(2 * t)}.`, verif: () => { const g = h(a, T, d); return proche(g(t), d + a) && proche(g(3 * t), d - a) && proche(g(2 * t), d); } }; },
() => { const a = un([2, 3]), d = un([5, 6]), T = un([12, 24]), c = un([0, 1]);
  const g = h(a, T, d), t1 = T / 12, t2 = 5 * T / 12, t3 = 7 * T / 12, t4 = 11 * T / 12, haut = c === 0, val = haut ? d + a / 2 : d - a / 2, sol = haut ? [t1, t2] : [t3, t4];
  const pts = sol;
  const faux = [...new Set([...(haut ? [t3, t4] : [t1, t2]), T / 4, 3 * T / 4, T / 6, T / 3, T / 2])].filter(x => !proche(g(x), val)).slice(0, 3);
  return { ...multi([...sol.map(x => [`t = ${n(x)} h`, true]), ...faux.map(x => [`t = ${n(x)} h`, false])]), q: `<i>h</i>(<i>t</i>) = ${H(a, T, d)}. Coche tous les instants de [0 ; ${T}[ où l'eau est à <b>${n(val)} m</b>.`, aide: `Isole le sinus, puis résous pour l'angle ${om(T)} t.`, expl: `sin(${om(T)} t) = ${haut ? '' : '−'}${fr(1, 2)}, donc t = ${n(sol[0])} h ou t = ${n(sol[1])} h.`, verif: () => sol.every(t => proche(g(t), val)) && faux.every(t => !proche(g(t), val)) }; },
() => { const R0 = ent(5, 20), ax = R0 + ent(2, 6), T = un([20, 30, 40, 60]), bon = `${n(ax)} − ${R0} cos(${om(T)} <i>t</i>)`;
  return { ...choix(bon, [`${n(ax)} + ${R0} cos(${om(T)} <i>t</i>)`, `${n(ax)} − ${R0} sin(${om(T)} <i>t</i>)`, `${R0} − ${n(ax)} cos(${om(T)} <i>t</i>)`]), q: `La roue d'un moulin à marée a un rayon de ${R0} dm ; son axe est à ${ax} dm du sol. Une pale part du <b>point le plus bas</b> et fait un tour en ${T} s. Quelle est sa hauteur (en dm) à l'instant t (en secondes) ?`, aide: `Au départ, la pale est au plus bas : quelle fonction vaut un extrême en 0 ?`, expl: `En t = 0 : ${ax} − ${R0} = ${ax - R0} ; la période est ${T} s.`, verif: () => { const g = t => ax - R0 * C(2 * PI * t / T); return proche(g(0), ax - R0) && proche(g(T / 2), ax + R0) && proche(g(T / 4), ax); } }; },
() => { const { a, d, T } = maree(), f = u => a * S(2 * PI * u / T) + d, fen = [-1, T + 1, 0, 10];
  return { type: 'cadrans', d: [{ n: '<i>a</i>', vals: [1, 1.5, 2, 2.5, 3, 3.5], v: a === 1 ? 2 : 1 }, { n: '<i>d</i>', min: 3, max: 7, v: d === 7 ? 6 : 7 }], ok: [a, d], live: w => `<i>h</i>(<i>t</i>) = ${H(w[0], T, w[1])}`, draw: (w, fin) => ({ f: u => w[0] * S(2 * PI * u / T) + w[1], fen, pas: [T > 12 ? 4 : 2, 1], fantome: fin ? null : { f }, ...(fin ? { eclat: [T / 4, d + a] } : {}) }),
    q: `Règle le modèle pour qu'il recouvre la courbe des marées en pointillé (heures en abscisse, mètres en ordonnée).`, aide: `d : hauteur moyenne. a : écart entre la moyenne et le maximum.`, expl: `h(t) = ${H(a, T, d)}.`, verif: () => proche(f(T / 4), d + a) && proche(f(3 * T / 4), d - a) }; },
() => { const { a, d, T } = maree(), seuil = d;
  return { type: 'ordre', lignes: [`${H(a, T, d)} ≥ ${n(seuil)}`, `sin(${om(T)} t) ≥ 0`, `0 ≤ ${om(T)} t ≤ π (sur une période)`, `0 ≤ t ≤ ${n(T / 2)}`, `Le bateau peut entrer pendant ${n(T / 2)} heures par période`], q: `Un bateau a besoin d'au moins ${n(seuil)} m d'eau. Remets le raisonnement dans l'ordre.`, aide: `Isole le sinus, lis l'intervalle sur le cercle, puis reviens à t.`, expl: `Sur une période, l'eau est assez haute la moitié du temps.`, verif: () => h(a, T, d)(T / 4) > d && h(a, T, d)(3 * T / 4) < d && proche(h(a, T, d)(T / 2), d) }; },
() => { const tours = un([2, 3, 4, 5, 6, 10, 12, 15]), T = 60 / tours, dist = ent(2, 9) * 100, ang = un([1, 2, 3, 4, 6]);
  const v = pi(2 * tours, 60), L = dist * PI / ang;
  return { type: 'paires', L: ['Durée d\'un tour (s)', 'Vitesse angulaire (rad/s)', `Arc balayé à ${dist} m pour ${pi(1, ang)} rad (m)`], R: [n(T), v, pi(dist, ang)], q: `La lampe du phare fait ${tours} tours par minute. Relie chaque grandeur à sa valeur.`, aide: `Une minute = 60 s ; un tour = 2π rad ; arc = rayon · angle.`, expl: `Un tour : 60 : ${tours} = ${n(T)} s ; ω = 2π : ${n(T)} = ${v} rad/s ; arc = ${dist} · ${pi(1, ang)} = ${pi(dist, ang)} m.`, verif: () => proche(2 * PI / T, 2 * tours * PI / 60) && proche(dist * PI / ang, L) && new Set([n(T), v, pi(dist, ang)]).size === 3 }; }
];

const SECTEURS = [
  { nom: 'Le Ponton', but: 'Radians et arcs', q: s1, idees: ['degrés en radians', 'radians en degrés', 'arc', 'secteur', 'angle', 'mesure principale', 'figure', 'associer', 'démarche', 'même point'], recit: `Salut, moussaillon ! Moi, c'est Cap. Les marées de la mer du Nord suivent des vagues bien régulières. Pour les prévoir, il faut d'abord mesurer les angles en <b>radians</b>.`,
    memo: `π rad = 180°. Arc : L = R · α. Secteur : A = R² · α : 2 (α en radians).<br>Mesure principale : dans ]−π ; π].`, fin: `Tu parles radian couramment. La boussole t'attend.` },
  { nom: 'La Boussole', but: 'Fonctions de référence', q: s2, idees: ['valeur', 'carte', 'associés', 'graphique', 'zéros', 'variations', 'tangente', 'équation', 'signe', 'périodicité'], recit: `Ma boussole tourne et revient toujours au même point. Voici les trois fonctions qui le traduisent : sinus, cosinus et tangente.`,
    memo: `sin et cos : période 2π, images dans [−1 ; 1]. tan : période π, non définie en π : 2 + kπ.<br>sin et tan impaires, cos paire.<br>tan x = sin x : cos x.`, fin: `Les trois fonctions sont rangées dans le coffre. En route vers la bouée.` },
  { nom: 'La Bouée', but: 'Les paramètres', q: s3, idees: ['extrêmes', 'période', 'images', 'déphasage', 'transformations', 'propriétés', 'cinq points', 'ajuster', 'construction', 'périodes'], recit: `La bouée monte et descend au rythme des vagues. Grandeur, rythme, décalage : chaque paramètre de la formule a son rôle.`,
    memo: `f(x) = a sin(bx + c) + d avec b &gt; 0.<br>Amplitude |a|, période 2π : b, déphasage −c : b.<br>Images : [d − |a| ; d + |a|].`, fin: `Les vagues n'ont plus de secret. Allons observer les marées.` },
  { nom: 'Les Marées', but: 'Lire les graphiques', q: s4, idees: ['amplitude', 'période', 'expression', 'cosinus', 'ajuster', 'vérifier', 'maximum', 'comparer', 'images', 'méthode'], recit: `L'horloge des marées dessine des courbes toute la journée. À toi de les lire et d'en retrouver la formule.`,
    memo: `d = (max + min) : 2 ; a = (max − min) : 2.<br>b = 2π : période.<br>En x = 0 : sinus à la médiane, cosinus à un extrême.`, fin: `Tu lis les courbes comme la carte des courants. Voile dehors !` },
  { nom: 'Le Voilier', but: 'Équations', q: s5, idees: ['solutions', 'solution générale', 'compter', 'calculatrice', 'résoudre', 'nombre', 'erreur', 'associer', 'décalage', 'extrême'], recit: `Pour arriver au phare à l'heure, on doit savoir <b>quand</b> la vague atteint une hauteur donnée : ce sont des équations trigonométriques.`,
    memo: `sin x = sin α : x = α + 2kπ ou π − α + 2kπ.<br>cos x = cos α : x = ±α + 2kπ.<br>tan x = tan α : x = α + kπ.`, fin: `Le voilier arrive dans la baie. Le phare est en vue.` },
  { nom: 'Le Phare', but: 'Modéliser', q: s6, idees: ['hauteur', 'période', 'calcul', 'modèle', 'vrai ou faux', 'instants', 'roue', 'ajuster', 'accès', 'lampe'], boss: true, recit: `Le phare ne se rallume que si tu modélises les marées et la lampe tournante. Des heures, des mètres, des radians : tout se relie.`,
    memo: `h(t) = a sin(ω t) + d avec ω = 2π : T.<br>a : demi-écart des extrêmes ; d : moyenne.<br>Pour un instant : remplace t ; pour une hauteur : résous.`, fin: `La lampe tourne sur la mer ! Grâce à toi, les bateaux entrent à la bonne heure.` }
];
const API = { code: '5GUAA5', titre: 'La Grande Marée', sujet: 'Fonctions trigonométriques, 5e (4 périodes)', accroche: `La mer monte et descend comme une sinusoïde. Avec Cap, mesure, lis et résous pour rallumer le phare à la bonne heure.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
