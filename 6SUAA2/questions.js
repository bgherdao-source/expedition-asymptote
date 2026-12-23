/* 6SUAA2 : lois de probabilités, 6e (6 périodes). verif() refait le calcul par un autre chemin. */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, X, n, sg, fr, rac, rat, choix, multi, arr, comb, distincts, pgcd } = O;

const VX = '<i>X</i>';
const E = '<i>E</i>(<i>X</i>)', MU = 'μ', SI = 'σ', PHI = 'Φ';
const P = s => `<i>P</i>(${s})`;
const PRENOMS = ['Inès', 'Noah', 'Lina', 'Arthur', 'Yasmine', 'Louis', 'Chloé', 'Sacha', 'Aya', 'Hugo', 'Manon', 'Elias'];
const proche = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
const somme = l => l.reduce((a, b) => a + b, 0);
const table = (a, va, b, vb) => `<table class="val-t"><tr><th>${a}</th>${va.map(v => `<td>${typeof v === 'number' ? n(v) : v}</td>`).join('')}</tr><tr><th>${b}</th>${vb.map(v => `<td>${typeof v === 'number' ? n(v) : v}</td>`).join('')}</tr></table>`;
/* k parts entières au moins égales à min, de somme total */
const parts = (k, total, min = 1) => { const l = Array(k).fill(min); for (let r = total - k * min; r > 0; r--) l[ent(0, k - 1)]++; return l; };
const loi = k => parts(k, 20, 1).map(v => v / 20);
const nb = v => [Math.round(v * 10000), 10000];
/* probabilité d'une condition sur le nombre de succès, en parcourant toutes les suites */
const suites = (m, p, cond) => { let s = 0; for (let c = 0; c < 1 << m; c++) { let k = 0; for (let i = 0; i < m; i++) if (c >> i & 1) k++; if (cond(k)) s += p ** k * (1 - p) ** (m - k); } return s; };
/* Φ : série (pour fabriquer) et aire par la méthode de Simpson (pour vérifier) */
const Phi = z => { let t = z, s = z; for (let k = 1; k < 60; k++) { t *= -z * z / 2 / k; s += t / (2 * k + 1); } return arr(.5 + s / Math.sqrt(2 * Math.PI), 4); };
const aire = z => { const m = 200, h = z / m; let s = 0; for (let i = 0; i <= m; i++) s += (i === 0 || i === m ? 1 : i % 2 ? 4 : 2) * Math.exp(-((i * h) ** 2) / 2); return .5 + s * h / 3 / Math.sqrt(2 * Math.PI); };
const f4 = v => v.toFixed(4).replace('.', ',');
const extrait = zs => `<table class="val-t"><tr><th><i>z</i></th>${zs.map(z => `<td>${n(z)}</td>`).join('')}</tr><tr><th>${PHI}(<i>z</i>)</th>${zs.map(z => `<td>${f4(Phi(z))}</td>`).join('')}</tr></table>`;
/* densité uniforme sur [a ; b] ; [c ; d] coloré */
const densite = (a, b, c, d) => { const h = 1 / (b - a);
  return FIG.plan({ fen: [-1, 13, -.07, .6], pas: [1, .1], w: 310, h: 180, el: [...(c === undefined ? [] : [{ t: 'poly', p: [[c, 0], [d, 0], [d, h], [c, h]], c: 'accent', plein: .5 }]), { t: 'seg', a: [a, h], b: [b, h], c: 'vif' }, { t: 'seg', a: [a, 0], b: [a, h], c: 'vif', tir: true }, { t: 'seg', a: [b, 0], b: [b, h], c: 'vif', tir: true }], alt: 'Densité uniforme' }); };


const V = '<i>V</i>(<i>X</i>)', EY = '<i>E</i>(<i>Y</i>)';
const cumul = p => p.map((_, i) => arr(somme(p.slice(0, i + 1)), 6));
const lois = k => parts(k, 10, 1).map(v => v / 10);
const moy = (v, p) => arr(somme(v.map((x, i) => x * p[i])), 6), vari = (v, p) => arr(somme(v.map((x, i) => p[i] * (x - moy(v, p)) ** 2)), 6);
/* intégrale par Simpson */
const integ = (f, a, b) => { const m = 200, h = (b - a) / m; let s = 0; for (let i = 0; i <= m; i++) s += (i === 0 || i === m ? 1 : i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
const binom = (m, p, k) => comb(m, k) * p ** k * (1 - p) ** (m - k);
/* probabilité binomiale par logarithmes, pour de grands n */
const exacte = (m, p, a, b) => { let t = 0; for (let j = a; j <= b; j++) { let l = j * Math.log(p) + (m - j) * Math.log(1 - p); for (let i = 1; i <= j; i++) l += Math.log((m - j + i) / i); t += Math.exp(l); } return t; };
const escalier = (v, F) => FIG.plan({ fen: [-1, v.at(-1) + 2, -.12, 1.15], pas: [1, .1], w: 320, h: 250, alt: 'Fonction de répartition', el: [{ t: 'seg', a: [-1, 0], b: [v[0], 0], c: 'vif' }, ...v.flatMap((x, i) => [{ t: 'seg', a: [x, F[i]], b: [i + 1 < v.length ? v[i + 1] : x + 2, F[i]], c: 'vif' }, { t: 'point', x, y: F[i] }, { t: 'point', x, y: i ? F[i - 1] : 0, creux: true }])] });

/* ---------- 1. Lois et répartition ---------- */
const s1 = [
() => { const m = ent(3, 8), forme = ent(0, 2), w = i => [i, i * i, m + 1 - i][forme], S = somme(Array.from({ length: m }, (_, i) => w(i + 1))), k = ent(2, m), haut = somme(Array.from({ length: m - k + 1 }, (_, i) => w(k + i))), f = ['<i>i</i>', '<i>i</i>²', `(${m + 1} − <i>i</i>)`][forme];
  return { type: 'nombre', avant: `${P(`<i>X</i> ≥ ${k}`)} =`, ok: [haut, S], tol: .001, q: `${VX} prend les valeurs 1, 2, …, ${m} avec ${P('<i>X</i> = <i>i</i>')} = <i>c</i> · ${f}. Détermine <i>c</i>, puis calcule ${P(`<i>X</i> ≥ ${k}`)} (fraction, ou arrondi au millième).`,
    aide: `La somme de toutes les probabilités fixe la constante <i>c</i>.`,
    expl: `<i>c</i> × ${S} = 1, donc <i>c</i> = ${fr(1, S)}. ${P(`<i>X</i> ≥ ${k}`)} = ${fr(haut, S)}.`, verif: () => { const p = Array.from({ length: m }, (_, i) => w(i + 1) / S); return proche(somme(p), 1) && proche(somme(p.slice(k - 1)), haut / S); } }; },
() => { const v = [0, un([1, 2]), 3, un([4, 5])], p = lois(4), F = cumul(p), e = moy(v, p);
  return { type: 'nombre', avant: `${E} =`, ok: nb(e), q: `Voici la fonction de répartition d'une variable ${VX} ; les marches ont des hauteurs qui sont des dixièmes. Calcule son espérance.${escalier(v, F)}`,
    aide: `Retrouve d'abord la loi : les valeurs sont les abscisses des sauts, les probabilités les hauteurs des sauts.`,
    expl: `Loi : ${v.map((x, i) => `${x} → ${n(p[i])}`).join(', ')}. ${E} = ${n(e)}.`, verif: () => { let s = 0; for (let i = 0; i < v.length; i++) s += v[i] * (F[i] - (i ? F[i - 1] : 0)); return proche(s, e); } }; },
() => { const v = [0, 1, 2, 3], c = un([1, 2, 3]), d = un([1, 2]), a = ent(1, 10 - c - d - 1), b = 10 - c - d - a, p = [c / 10, a / 10, b / 10, d / 10], e = moy(v, p);
  return { type: 'cadrans', d: [{ n: '<i>a</i> (dixièmes)', min: 0, max: 9, v: 0 }, { n: '<i>b</i> (dixièmes)', min: 0, max: 9, v: 0 }], ok: [a, b], live: w => `${P('<i>X</i> = 1')} = ${n(w[0] / 10)} ; ${P('<i>X</i> = 2')} = ${n(w[1] / 10)}`,
    q: `${VX} prend les valeurs 0, 1, 2, 3 avec les probabilités ${n(p[0])}, <i>a</i>, <i>b</i>, ${n(p[3])}, et ${E} = ${n(e)}. Retrouve <i>a</i> et <i>b</i> (en dixièmes).`,
    aide: `Deux inconnues, deux équations : la somme des probabilités et l'espérance.`,
    expl: `<i>a</i> + <i>b</i> = ${n((a + b) / 10)} et <i>a</i> + 2<i>b</i> = ${n(arr(e - 3 * p[3], 4))} : <i>a</i> = ${n(a / 10)}, <i>b</i> = ${n(b / 10)}.`, verif: () => { for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (i + j === 10 - c - d && proche(i / 10 + 2 * j / 10 + 3 * p[3], e)) return i === a && j === b; return false; } }; },
() => { const max = Math.random() < .5, m = un([6, 8, 10, 12, 20]), k = ent(2, m - 1), N = max ? '<i>M</i>' : '<i>m</i>';
  const f = { max: fr(`2<i>k</i> − 1`, `<i>n</i>²`), min: fr('2<i>n</i> − 2<i>k</i> + 1', '<i>n</i>²') }, bon = max ? f.max : f.min;
  return { ...choix(bon, [max ? f.min : f.max, fr('<i>k</i>²', '<i>n</i>²'), fr('2<i>k</i>', '<i>n</i>²')]), q: `On lance deux dés équilibrés à <i>n</i> faces et ${N} est le <b>${max ? 'maximum' : 'minimum'}</b> des deux résultats. Quelle expression donne ${P(`${N} = <i>k</i>`)} pour tout <i>k</i> de 1 à <i>n</i> ? (Tombola contrôle un stand où les dés ont ${m} faces.)`,
    aide: `Calcule d'abord ${P(`${N} ${max ? '≤' : '≥'} <i>k</i>`)}, puis fais une différence.`,
    expl: `${P(`${N} ${max ? '≤' : '≥'} <i>k</i>`)} = ${max ? fr('<i>k</i>²', '<i>n</i>²') : fr('(<i>n</i> − <i>k</i> + 1)²', '<i>n</i>²')} ; la différence de deux termes consécutifs donne ${bon}.`, verif: () => { let c = 0; for (let i = 1; i <= m; i++) for (let j = 1; j <= m; j++) if ((max ? Math.max(i, j) : Math.min(i, j)) === k) c++; return c === (max ? 2 * k - 1 : 2 * m - 2 * k + 1); } }; },
() => { const a = ent(1, 4), b = a + ent(2, 4);
  const T = mel([[`${P(`${a} &lt; <i>X</i> ≤ ${b}`)} = <i>F</i>(${b}) − <i>F</i>(${a})`, 0], [`${P(`${a} ≤ <i>X</i> ≤ ${b}`)} = <i>F</i>(${b}) − <i>F</i>(${a - 1})`, 0], [`${P(`${a} ≤ <i>X</i> ≤ ${b}`)} = <i>F</i>(${b}) − <i>F</i>(${a})`, 1], [`${P(`<i>X</i> &gt; ${b}`)} = 1 − <i>F</i>(${b})`, 0], [`${P(`<i>X</i> ≥ ${b}`)} = 1 − <i>F</i>(${b})`, 1], [`${P(`<i>X</i> &lt; ${b}`)} = <i>F</i>(${b - 1})`, 0], [`${P(`<i>X</i> = ${a}`)} = <i>F</i>(${a + 1}) − <i>F</i>(${a})`, 1]]).slice(0, 4);
  if (T.every(x => x[1] === T[0][1])) return s1[4]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: T.map(([l, ok]) => ({ l, ok })), q: `${VX} est une variable à valeurs entières positives, chacune de probabilité non nulle. Chaque égalité est-elle toujours vraie ?`,
    aide: `<i>F</i>(<i>x</i>) inclut la valeur <i>x</i>. Pour des valeurs entières, « avant <i>k</i> » signifie « jusqu'à <i>k</i> − 1 ».`,
    expl: `<i>F</i>(<i>x</i>) = ${P('<i>X</i> ≤ <i>x</i>')} : on retire <i>F</i> à la dernière valeur qu'on ne veut pas compter.`, verif: () => { const p = Array.from({ length: 12 }, (_, i) => (i + 1) / 78), F = x => somme(p.slice(0, Math.max(0, x + 1))), Pr = c => somme(p.filter((_, i) => c(i))); return T.every(([l, ok]) => { const [g, d] = l.split(') = '); const prob = g.includes('&lt; <i>X') ? Pr(i => i > a && i <= b) : g.includes(`${a} ≤ <i>X`) ? Pr(i => i >= a && i <= b) : g.includes('&gt;') ? Pr(i => i > b) : g.includes('≥') ? Pr(i => i >= b) : g.includes('&lt;') ? Pr(i => i < b) : Pr(i => i === a); const vals = [...d.matchAll(/<i>F<\/i>\((\d+)\)/g)].map(z => F(+z[1])); const rhs = d.startsWith('1 −') ? 1 - vals[0] : vals.length > 1 ? vals[0] - vals[1] : vals[0]; return proche(prob, rhs) === (ok === 0); }); } }; },
() => { const m = un([3, 4, 5]), S = m * (m + 1) / 2, c = ent(2, 4);
  const B = [[`${P('<i>X</i> = <i>k</i>')} = ${fr('<i>k</i>', S)}, <i>k</i> = 1, …, ${m}`, k => k / S, m], [`${P('<i>X</i> = <i>k</i>')} = ${fr(`C<sub>${m}</sub><sup><i>k</i></sup>`, 2 ** m)}, <i>k</i> = 0, …, ${m}`, k => comb(m, k) / 2 ** m, m, 0], [`${P('<i>X</i> = <i>k</i>')} = ${fr(1, c ** m)} · C<sub>${m}</sub><sup><i>k</i></sup> · ${c - 1}<sup>${m} − <i>k</i></sup>, <i>k</i> = 0, …, ${m}`, k => comb(m, k) * (c - 1) ** (m - k) / c ** m, m, 0]];
  const F = [[`${P('<i>X</i> = <i>k</i>')} = ${fr('<i>k</i>', m * m)}, <i>k</i> = 1, …, ${m}`, k => k / (m * m), m], [`${P('<i>X</i> = <i>k</i>')} = ${fr(1, m)}, <i>k</i> = 0, …, ${m}`, k => 1 / m, m, 0], [`${P('<i>X</i> = <i>k</i>')} = ${fr(`2<i>k</i> − ${m}`, m)}, <i>k</i> = 1, …, ${m}`, k => (2 * k - m) / m, m], [`${P('<i>X</i> = <i>k</i>')} = ${fr(1, 2 ** 1)}<sup><i>k</i></sup>, <i>k</i> = 1, …, ${m}`, k => .5 ** k, m]];
  const l = [...mel(B).slice(0, 2), ...mel(F).slice(0, 2)], ok = e => { let s = 0; for (let k = e[3] === 0 ? 0 : 1; k <= e[2]; k++) { if (e[1](k) < 0) return false; s += e[1](k); } return proche(s, 1); };
  return { ...multi(l.map(e => [e[0], B.includes(e)])), q: `Coche les formules qui définissent bien une <b>loi de probabilité</b>.`,
    aide: `Contrôle la positivité, puis la somme. Pense au binôme de Newton.`,
    expl: `Il faut des nombres positifs de somme 1 ; par exemple la somme des C<sub><i>n</i></sub><sup><i>k</i></sup> vaut 2<sup><i>n</i></sup>.`, verif: () => l.every(e => ok(e) === B.includes(e)) }; },
() => { const a = ent(1, 9), b = a + ent(1, 6);
  return { type: 'ordre', lignes: [`Les événements « <i>X</i> ≤ ${a} » et « ${a} &lt; <i>X</i> ≤ ${b} » sont incompatibles`, `Leur union est « <i>X</i> ≤ ${b} »`, `${P(`<i>X</i> ≤ ${b}`)} = ${P(`<i>X</i> ≤ ${a}`)} + ${P(`${a} &lt; <i>X</i> ≤ ${b}`)}`, `<i>F</i>(${b}) = <i>F</i>(${a}) + ${P(`${a} &lt; <i>X</i> ≤ ${b}`)}`, `Donc ${P(`${a} &lt; <i>X</i> ≤ ${b}`)} = <i>F</i>(${b}) − <i>F</i>(${a})`],
    q: `Remets en ordre la <b>démonstration</b> de la formule reliant ${P(`${a} &lt; <i>X</i> ≤ ${b}`)} à <i>F</i>.`, aide: `On commence par découper un événement en deux morceaux sans recouvrement.`,
    expl: `Partition, additivité, puis définition de <i>F</i>.`, verif: () => a < b }; },
() => { const v = [1, 2, 3, 4], p = lois(4), F = cumul(p), k = un([3, 4]), j = ent(2, k - 1), bon = [somme(p.slice(k - 1)), somme(p.slice(j - 1))].map(x => Math.round(x * 10));
  return { type: 'nombre', avant: 'Probabilité =', ok: [bon[0], bon[1]], tol: .001, q: `Calcule la probabilité conditionnelle ${P(`<i>X</i> ≥ ${k} | <i>X</i> ≥ ${j}`)} (fraction, ou arrondi au millième).${table('<i>k</i>', v, '<i>F</i>(<i>k</i>)', F)}`,
    aide: `« <i>X</i> ≥ ${k} et <i>X</i> ≥ ${j} » se simplifie, car ${k} ≥ ${j}.`,
    expl: `${fr(P(`<i>X</i> ≥ ${k}`), P(`<i>X</i> ≥ ${j}`))} = ${fr(n(bon[0] / 10), n(bon[1] / 10))} = ${rat(bon[0], bon[1])}.`, verif: () => { const u = v.flatMap((x, i) => Array(Math.round(p[i] * 10)).fill(x)); return u.filter(x => x >= k).length === bon[0] && u.filter(x => x >= j).length === bon[1]; } }; },
() => { const m = un([4, 6, 8, 10, 12]), k = ent(2, m - 1), qui = un(PRENOMS), cas = ent(0, 2);
  const R = [[`${P(`<i>M</i> ≤ ${k}`)} = ${fr(`2 · ${k}`, m)}, car les deux dés doivent être au plus ${k}`, `La ligne est fausse : avec des événements indépendants, on <b>multiplie</b> les probabilités`], [`${P(`<i>M</i> = ${k}`)} = ${fr(1, m * m)}, car le couple est (${k} ; ${k})`, `La ligne est fausse : d'autres couples ont aussi ${k} pour maximum`], [`${P(`<i>M</i> ≥ ${k}`)} = 1 − ${P(`<i>M</i> ≤ ${k}`)}`, `La ligne est fausse : le complément de « <i>M</i> ≥ ${k} » est « <i>M</i> ≤ ${k - 1} »`]];
  const autres = [`La ligne est correcte`, `La ligne est fausse : les deux lancers ne sont pas indépendants`];
  return { ...choix(R[cas][1], [...autres, R[(cas + 1) % 3][1]]), q: `${qui} écrit, pour le maximum <i>M</i> de deux dés à ${m} faces : « ${R[cas][0]} ». Qu'en penses-tu ?`,
    aide: `Teste la formule sur un petit cas, par exemple en comptant les couples.`,
    expl: `${R[cas][1]}. Valeur correcte : ${cas === 0 ? `${P(`<i>M</i> ≤ ${k}`)} = ${rat(k * k, m * m)}` : cas === 1 ? `${P(`<i>M</i> = ${k}`)} = ${rat(2 * k - 1, m * m)}` : `${P(`<i>M</i> ≥ ${k}`)} = 1 − ${P(`<i>M</i> ≤ ${k - 1}`)}`}.`, verif: () => { let a = 0, b = 0, c = 0; for (let i = 1; i <= m; i++) for (let j = 1; j <= m; j++) { const M = Math.max(i, j); if (M <= k) a++; if (M === k) b++; if (M >= k) c++; } return [a / (m * m) !== 2 * k / m, b !== 1, c / (m * m) !== 1 - a / (m * m)][cas]; } }; },
() => { const p = lois(4), v = [0, 1, 2, 3], F = cumul(p), L = []; mel([[`<i>X</i> ≤ 1`, i => i <= 1], [`<i>X</i> &gt; 1`, i => i > 1], [`1 &lt; <i>X</i> ≤ 2`, i => i === 2], [`<i>X</i> ≥ 1`, i => i >= 1], [`0 &lt; <i>X</i> &lt; 3`, i => i > 0 && i < 3], [`<i>X</i> &lt; 1`, i => i < 1]]).forEach(([t, c]) => { const x = arr(somme(p.filter((_, i) => c(i))), 2); if (L.length < 3 && !L.some(e => e[2] === x)) L.push([t, c, x]); });
  if (L.length < 3) return s1[9]();
  return { type: 'paires', L: L.map(e => P(e[0])), R: L.map(e => n(e[2])), q: `Voici le graphique de la fonction de répartition de ${VX} (sauts en 0, 1, 2, 3 ; hauteurs en dixièmes). Relie chaque probabilité à sa valeur.${escalier(v, F)}`,
    aide: `Exprime chaque probabilité comme une différence de hauteurs.`,
    expl: L.map(e => `${P(e[0])} = ${n(e[2])}`).join(' ; ') + '.', verif: () => L.every(([, c, x]) => proche(v.reduce((s, i) => s + (c(i) ? F[i] - (i ? F[i - 1] : 0) : 0), 0), x)) }; }
];

/* ---------- 2. Espérance, variance, changements de variable ---------- */
const sym = () => { const d = un([1, 2, 3, 4, 5]), m = ent(-3, 8), q = un([.1, .2, .4, .5]); return { v: [m - d, m, m + d], p: [q / 2, 1 - q, q / 2].map(x => arr(x, 4)), m, V: arr(q * d * d, 4), d, q }; };
const s2 = [
() => { const m = ent(2, 12), s = ent(2, 6), a = sauf(-5, 5, 0, 1, -1), b = sauf(-9, 9, 0), vr = a * a * s * s + 0;
  return { type: 'nombre', avant: `<i>V</i>(<i>Y</i>) =`, ok: [vr, 1], q: `${E} = ${m} et ${SI}(<i>X</i>) = ${s}. On pose <i>Y</i> = ${n(a)}<i>X</i>${sg(b)}. Calcule la <b>variance</b> de <i>Y</i>.`,
    aide: `Ajouter une constante ne change pas la dispersion ; multiplier par <i>a</i> agit sur les écarts, qui sont au carré dans la variance.`,
    expl: `<i>V</i>(<i>Y</i>) = <i>a</i>² <i>V</i>(<i>X</i>) = ${a * a} × ${s * s} = ${vr}.`, verif: () => vari([a * (m - s) + b, a * (m + s) + b], [.5, .5]) === vr }; },
() => { const v = [0, 1, un([3, 4]), un([6, 8])], p = lois(4), e = moy(v, p), e2 = moy(v.map(x => x * x), p), c = ent(1, 5), r = arr(e2 - 2 * c * e + c * c, 4);
  return { type: 'nombre', avant: `<i>E</i>((<i>X</i> − ${c})²) =`, ok: nb(r), q: `Calcule <i>E</i>((<i>X</i> − ${c})²).${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`,
    aide: `Développe le carré et utilise la linéarité, ou calcule les valeurs de (<i>X</i> − ${c})² une par une.`,
    expl: `${E} = ${n(e)}, <i>E</i>(<i>X</i>²) = ${n(e2)} : ${n(e2)} − ${2 * c} × ${n(e)} + ${c * c} = ${n(r)}.`, verif: () => proche(moy(v.map(x => (x - c) ** 2), p), r) }; },
() => { const q = un([.1, .2, .25, .4, .5]), mise = un([2, 3, 4, 5, 6, 8, 10]), g = arr(mise / q, 4), N = ent(3, 9) * 100;
  return { type: 'nombre', avant: '<i>g</i> =', apres: '€', ok: nb(g), q: `Un stand fait payer ${mise} € la partie et verse <i>g</i> € avec la probabilité ${n(q)}, sinon rien. Pour quelle valeur de <i>g</i> le jeu est-il équitable ? (Le stand prévoit ${N} parties.)`,
    aide: `Écris l'espérance du gain net en fonction de <i>g</i> et annule-la.`,
    expl: `${n(q)} <i>g</i> − ${mise} = 0, donc <i>g</i> = ${n(g)} €.`, verif: () => proche(q * (g - mise) - (1 - q) * mise, 0, 1e-6) && N > 0 }; },
() => { const s = un([2, 3, 4, 5]), m = ent(1, 9) * 2, A = fr(1, s), B = fr(m, s);
  const bon = `<i>Y</i> = ${fr(1, s)}<i>X</i> − ${rat(m, s)}`, faux = [`<i>Y</i> = <i>X</i> − ${m}`, `<i>Y</i> = ${fr(1, s * s)}<i>X</i> − ${rat(m, s * s)}`, `<i>Y</i> = ${fr(1, s)}<i>X</i> − ${m}`, `<i>Y</i> = ${s}<i>X</i> − ${m}`];
  return { ...choix(bon, mel(faux).slice(0, 3)), q: `${E} = ${m} et ${V} = ${s * s}. Quelle transformation donne une variable <i>Y</i> d'espérance 0 et d'écart-type 1 ?`,
    aide: `On centre (soustraire la moyenne) puis on réduit (diviser par l'écart-type, pas par la variance).`,
    expl: `<i>Y</i> = ${fr(`<i>X</i> − ${m}`, s)} : ${EY} = 0 et <i>V</i>(<i>Y</i>) = ${fr(1, s * s)} × ${s * s} = 1.`, verif: () => proche((m - s) / s - m / s, -1) && proche((m + s) / s - m / s, 1) && A !== B }; },
() => { const k = ent(2, 9);
  const vr = [[`<i>E</i>(<i>X</i> − ${E}) = 0`, true], [`<i>V</i>(−<i>X</i>) = ${V}`, true], [`<i>V</i>(<i>X</i> + ${k}) = ${V}`, true], [`<i>E</i>(<i>X</i>²) ≥ (${E})²`, true], [`Si ${V} = 0, alors <i>X</i> prend une seule valeur avec la probabilité 1`, true]], fx = [[`<i>E</i>(<i>X</i>²) = (${E})² pour toute variable`, false], [`<i>V</i>(${k}<i>X</i>) = ${k} ${V}`, false], [`Deux variables de même espérance et de même variance ont la même loi`, false], [`${SI}(<i>X</i> + ${k}) = ${SI}(<i>X</i>) + ${k}`, false], [`${V} est toujours inférieure à ${E}`, false]];
  const l = [...mel(vr).slice(0, ent(1, 3)), ...mel(fx)].slice(0, 4);
  return { ...multi(l), q: `Coche les affirmations vraies pour toute variable aléatoire discrète <i>X</i> à un nombre fini de valeurs.`,
    aide: `Cherche un contre-exemple avec une variable à deux valeurs.`,
    expl: `Vraies : ${l.filter(x => x[1]).map(x => x[0]).join(' ; ')}. Les autres tombent par un contre-exemple à deux valeurs.`, verif: () => { const v = [1, 5], p = [.25, .75], e = moy(v, p), var_ = vari(v, p); return proche(moy(v.map(x => x - e), p), 0) && proche(vari(v.map(x => -x), p), var_) && proche(vari(v.map(x => x + k), p), var_) && moy(v.map(x => x * x), p) > e * e && !proche(vari(v.map(x => k * x), p), k * var_) && l.every(([t, b]) => b === vr.some(y => y[0] === t)); } }; },
() => { const m = un(['μ', 'm', '<i>E</i>']), k = ent(1, 40);
  return { type: 'ordre', lignes: [`${V} = Σ <i>p<sub>i</sub></i> (<i>x<sub>i</sub></i> − ${m})²`, `= Σ <i>p<sub>i</sub></i> (<i>x<sub>i</sub></i>² − 2${m}<i>x<sub>i</sub></i> + ${m}²)`, `= Σ <i>p<sub>i</sub>x<sub>i</sub></i>² − 2${m} Σ <i>p<sub>i</sub>x<sub>i</sub></i> + ${m}² Σ <i>p<sub>i</sub></i>`, `= <i>E</i>(<i>X</i>²) − 2${m}² + ${m}²`, `= <i>E</i>(<i>X</i>²) − ${m}²`],
    q: `On note ${m} = ${E}. Remets en ordre la démonstration de la formule de König. (Tombola joint cette preuve à son rapport n° ${k}.)`, aide: `Partir de la définition, développer le carré, séparer les sommes, puis simplifier.`,
    expl: `On utilise Σ <i>p<sub>i</sub>x<sub>i</sub></i> = ${m} et Σ <i>p<sub>i</sub></i> = 1.`, verif: () => { const v = [1, 4, 6], p = [.2, .3, .5], e = moy(v, p); return proche(moy(v.map(x => x * x), p) - e * e, vari(v, p)); } }; },
() => { const L = []; while (L.length < 3) { const a = sym(); if (!L.some(x => x.V === a.V)) L.push(a); } const T = L.sort((a, b) => a.V - b.V), k = un([2, 3]), b = ent(1, 9);
  return { type: 'ordre', lignes: T.map(a => `valeurs ${a.v.map(n).join(' ; ')}, probabilités ${a.p.map(n).join(' ; ')}`), q: `Pour chacune de ces trois variables, on considère <i>Y</i> = ${k}<i>X</i> + ${b}. Classe-les par variance de <i>Y</i> <b>croissante</b>.`,
    aide: `La transformation agit de la même façon sur les trois variances : que faut-il donc comparer ?`,
    expl: `<i>V</i>(<i>Y</i>) = ${k * k} ${V} ; les variances de <i>X</i> valent ${T.map(a => n(a.V)).join(' &lt; ')}.`, verif: () => T.every((a, i) => !i || vari(T[i - 1].v.map(x => k * x + b), T[i - 1].p) < vari(a.v.map(x => k * x + b), a.p)) }; },
() => { const m = ent(3, 9), s = un([2, 3, 4]), a = un([-3, -2, 2, 3]), b = ent(1, 9);
  if (new Set([a * m + b, a * a * s * s, s * s + m * m, Math.abs(a) * s]).size < 4) return s2[7]();
  return { type: 'paires', L: [`<i>E</i>(${n(a)}<i>X</i> + ${b})`, `<i>V</i>(${n(a)}<i>X</i> + ${b})`, `<i>E</i>(<i>X</i>²)`, `${SI}(${n(a)}<i>X</i> + ${b})`], R: [n(a * m + b), n(a * a * s * s), n(s * s + m * m), n(Math.abs(a) * s)], q: `${E} = ${m} et ${SI}(<i>X</i>) = ${s}. Relie chaque grandeur à sa valeur.`,
    aide: `L'espérance est linéaire ; l'écart-type est multiplié par |<i>a</i>| ; pour <i>E</i>(<i>X</i>²), relis la formule de König.`,
    expl: `${n(a)} × ${m} + ${b} = ${n(a * m + b)} ; <i>a</i>²${SI}² = ${a * a * s * s} ; <i>E</i>(<i>X</i>²) = <i>V</i> + <i>E</i>² = ${s * s + m * m} ; |<i>a</i>|${SI} = ${Math.abs(a) * s}.`, verif: () => { const v = [m - s, m + s], p = [.5, .5], w = v.map(x => a * x + b); return moy(w, p) === a * m + b && vari(w, p) === a * a * s * s && moy(v.map(x => x * x), p) === s * s + m * m && new Set([a * m + b, a * a * s * s, s * s + m * m, Math.abs(a) * s]).size === 4; } }; },
() => { const v = [ent(-4, 0), ent(1, 3), ent(5, 9)], p = lois(3), e = moy(v, p);
  return { type: 'cadrans', d: [{ n: '<i>c</i>', min: -5, max: 10, v: -5 === Math.round(e) ? 0 : -5 }], ok: [Math.round(e)], live: w => `<i>E</i>((<i>X</i> − ${n(w[0])})²)`, q: `Pour quel entier <i>c</i> la quantité <i>E</i>((<i>X</i> − <i>c</i>)²) est-elle la <b>plus petite</b> ?${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`,
    aide: `Écris la quantité comme un trinôme du second degré en <i>c</i>. Où est son minimum ?`,
    expl: `<i>E</i>((<i>X</i> − <i>c</i>)²) = ${V} + (<i>c</i> − ${E})² : minimum en <i>c</i> = ${E} = ${n(e)} (entier le plus proche : ${n(Math.round(e))}).`, verif: () => { if (Math.abs(e - Math.floor(e) - .5) < 1e-6) return true; let b = -5; const f = c => moy(v.map(x => (x - c) ** 2), p); for (let c = -5; c <= 10; c++) if (f(c) < f(b)) b = c; return b === Math.round(e); } }; },
() => { const m = ent(3, 8), s = un([2, 3, 4]), a = un([2, 3]), b = ent(1, 6), qui = un(PRENOMS);
  const c = ent(0, 2), L = [[`<i>V</i>(${a}<i>X</i> − ${b}) = ${a * a} × ${s * s} − ${b} = ${a * a * s * s - b}`, `La constante ${b} ne doit pas intervenir dans la variance`], [`<i>V</i>(${a}<i>X</i> − ${b}) = ${a} × ${s * s} = ${a * s * s}`, `Le facteur ${a} doit être élevé au carré`], [`<i>E</i>(<i>X</i>²) = ${m}² = ${m * m}`, `Il manque la variance : <i>E</i>(<i>X</i>²) = <i>V</i> + <i>E</i>²`]];
  return { ...choix(L[c][1], [L[(c + 1) % 3][1], L[(c + 2) % 3][1], 'Le calcul est correct']), q: `On sait que ${E} = ${m} et ${V} = ${s * s}. ${qui} écrit : « ${L[c][0]} ». Quelle est l'erreur ?`,
    aide: `Vérifie la formule utilisée sur ses propriétés.`,
    expl: `${L[c][1]}. Résultat correct : ${c === 2 ? s * s + m * m : a * a * s * s}.`, verif: () => { const v = [m - s, m + s], p = [.5, .5]; return c === 2 ? moy(v.map(x => x * x), p) !== m * m : vari(v.map(x => a * x - b), p) === a * a * s * s; } }; }
];

/* ---------- 3. Lois uniformes et densités ---------- */
const s3 = [
() => { const a = ent(0, 3), L = un([4, 5, 6, 8, 9]), b = a + L, k = un([2, 3, 4]), num = a * (k + 1) + k * L;
  return { type: 'nombre', avant: '<i>c</i> =', ok: [num, k + 1], tol: .001, q: `${VX} suit la loi uniforme sur [${a} ; ${b}]. Détermine <i>c</i> tel que ${P('<i>X</i> ≤ <i>c</i>')} = ${k} × ${P('<i>X</i> &gt; <i>c</i>')} (fraction, ou arrondi au millième).${densite(a, b)}`,
    aide: `Les deux événements sont contraires : que vaut alors ${P('<i>X</i> ≤ <i>c</i>')} ?`,
    expl: `${P('<i>X</i> ≤ <i>c</i>')} = ${fr(k, k + 1)}, donc ${fr(`<i>c</i> − ${a}`, L)} = ${fr(k, k + 1)} et <i>c</i> = ${rat(num, k + 1)}.`, verif: () => { const c = num / (k + 1); return proche((c - a) / L, k * (b - c) / L, 1e-9); } }; },
() => { const a = ent(1, 3), b = a + ent(3, 8), m = ent(a + 1, b - 1), t = m * m, L = b - a, bon = rat(m - a, L);
  return { ...choix(bon, distincts(bon, [rat(t - a * a, b * b - a * a), rat(t, b * b), rat(b - m, L), rat(m, b), rat(1, L), rat(m - a, b), rat(m, L + m)])), q: `${VX} suit la loi uniforme sur [${a} ; ${b}]. Que vaut ${P(`<i>X</i>² ≤ ${t}`)} ?`,
    aide: `Ramène l'inégalité sur <i>X</i>² à une inégalité sur ${VX}, en tenant compte du signe des valeurs possibles.`,
    expl: `Comme <i>X</i> ≥ 0, <i>X</i>² ≤ ${t} équivaut à <i>X</i> ≤ ${m} : la probabilité vaut ${fr(`${m} − ${a}`, `${b} − ${a}`)} = ${bon}.`, verif: () => { const N = 1000 * L; let c = 0; for (let i = 0; i < N; i++) if ((a + (i + .5) / 1000) ** 2 <= t) c++; return bon === rat(Math.round(c / 1000), L); } }; },
() => { const a = ent(2, 10), L = un([8, 16, 20, 40]), b = a + L, pr = un([[1, 4], [1, 8], [1, 5], [1, 10]]), v = pr[0] / pr[1], q = arr(b - v * L, 3);
  return { ...choix(n(q), distincts(n(q), [arr(a + v * L, 3), arr((1 - v) * b, 3), arr((1 - v) * L, 3)].map(n))), q: `${VX} suit la loi uniforme sur [${a} ; ${b}]. Quelle valeur <i>q</i> n'est dépassée qu'avec la probabilité ${rat(pr[0], pr[1])} ?`,
    aide: `Écris ${P('<i>X</i> &gt; <i>q</i>')} comme un quotient de longueurs, puis résous l'équation.`,
    expl: `${fr(`${b} − <i>q</i>`, L)} = ${rat(pr[0], pr[1])}, donc <i>q</i> = ${n(q)}.`, verif: () => proche(integ(() => 1 / L, q, b), v, 1e-6) }; },
() => { const T = un([12, 15, 20, 24, 30]), s = ent(3, T - 6), t = ent(s + 1, T - 2), bon = [T - t, T - s], g = pgcd(...bon);
  return { type: 'nombre', avant: 'Probabilité =', ok: [bon[0] / g, bon[1] / g], tol: .001, q: `Une attente ${VX} (en min) suit la loi uniforme sur [0 ; ${T}]. Calcule ${P(`<i>X</i> &gt; ${t} | <i>X</i> &gt; ${s}`)} (fraction, ou arrondi au millième).`,
    aide: `Applique la définition d'une probabilité conditionnelle. Que vaut l'intersection des deux événements ?`,
    expl: `${fr(P(`<i>X</i> &gt; ${t}`), P(`<i>X</i> &gt; ${s}`))} = ${fr(T - t, T - s)}.`, verif: () => { let c = 0, d = 0; for (let i = 0; i < T * 100; i++) { const x = (i + .5) / 100; if (x > s) { d++; if (x > t) c++; } } return c * (T - s) === d * (T - t); } }; },
() => { const m = ent(4, 25), v = (m * m - 1) / 12;
  return { type: 'cadrans', d: [{ n: '<i>n</i>', min: 2, max: 30, v: 2 }], ok: [m], live: w => `uniforme sur {1 ; … ; ${w[0]}}`, q: `${VX} suit la loi uniforme sur {1 ; 2 ; … ; <i>n</i>} et ${V} = ${rat(m * m - 1, 12)}. Détermine <i>n</i>.`,
    aide: `Écris la variance en fonction de <i>n</i> et isole <i>n</i>².`,
    expl: `${fr('<i>n</i>² − 1', 12)} = ${rat(m * m - 1, 12)}, donc <i>n</i>² = ${m * m} et <i>n</i> = ${m}.`, verif: () => { const l = Array.from({ length: m }, (_, i) => i + 1), e = somme(l) / m; return proche(somme(l.map(x => (x - e) ** 2)) / m, v); } }; },
() => { const a = ent(0, 9), L = un([2, 3, 4, 6, 8, 10, 12]), b = a + L, c = un([2, 3, 5]), d = ent(1, 8);
  if (new Set([n(c * (a + b) / 2 - d), rat(c * c * L * L, 12), rat(1, 2), n(c * L)]).size < 4) return s3[5]();
  return { type: 'paires', L: [`${E.replace('<i>X</i>', '<i>Y</i>')}`, '<i>V</i>(<i>Y</i>)', `${P(`<i>Y</i> ≤ ${n(c * (a + L / 2) - d)}`)}`, 'longueur de l\'intervalle de <i>Y</i>'], R: [n(c * (a + b) / 2 - d), rat(c * c * L * L, 12), rat(1, 2), n(c * L)],
    q: `${VX} suit la loi uniforme sur [${a} ; ${b}] et <i>Y</i> = ${c}<i>X</i> − ${d}, qui suit aussi une loi uniforme. Relie chaque grandeur à sa valeur.`,
    aide: `Trouve les bornes de <i>Y</i> en transformant celles de ${VX}.`,
    expl: `<i>Y</i> est uniforme sur [${n(c * a - d)} ; ${n(c * b - d)}] : espérance ${n(c * (a + b) / 2 - d)}, variance ${fr(`${c * L}²`, 12)}, et la moitié des valeurs sous le milieu.`, verif: () => { const u = c * a - d, v = c * b - d; return (u + v) / 2 === c * (a + b) / 2 - d && rat((v - u) ** 2, 12) === rat(c * c * L * L, 12) && v - u === c * L && new Set([n(c * (a + b) / 2 - d), rat(c * c * L * L, 12), rat(1, 2), n(c * L)]).size === 4; } }; },
() => { const L = un(['0,5', '0,25', '0,2', '0,1']), h = 1 / +L.replace(',', '.'), a = ent(0, 8), b = n(a + +L.replace(',', '.'));
  const T = mel([[`La densité de ${VX} vaut ${n(h)} : une densité peut dépasser 1`, 0], [`La densité de ${VX} vaut ${n(h)} : c'est impossible, une probabilité ne dépasse pas 1`, 1], [`${P(`<i>X</i> = ${a}`)} = 0, pourtant ${VX} peut prendre la valeur ${a}`, 0], [`Un événement de probabilité nulle est forcément impossible`, 1], [`La fonction de répartition de ${VX} est continue`, 0], [`La fonction de répartition de ${VX} est en escalier`, 1], [`${E} = ${n(a + 1 / h / 2)}`, 0]]).slice(0, 4);
  if (T.every(x => x[1] === T[0][1])) return s3[6]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: T.map(([l, ok]) => ({ l, ok })), q: `${VX} suit la loi uniforme continue sur [${n(a)} ; ${b}]. Juge chaque phrase.`,
    aide: `Une densité n'est pas une probabilité : c'est l'aire sous la courbe qui en est une.`,
    expl: `L'aire vaut 1, donc la hauteur est ${n(h)}. Une valeur isolée a une probabilité nulle sans être impossible, et <i>F</i> est continue, affine sur l'intervalle.`, verif: () => proche(h * +L.replace(',', '.'), 1) && T.every(([l, ok]) => ok === (/impossible, une|forcément|escalier/.test(l) ? 1 : 0)) }; },
() => { const a = ent(0, 6), b = a + ent(2, 9), k = ent(1, 30), m = `${fr('<i>a</i> + <i>b</i>', 2)}`;
  return { type: 'ordre', lignes: [`${E} = ∫<sub><i>a</i></sub><sup><i>b</i></sup> <i>x</i> · ${fr(1, '<i>b</i> − <i>a</i>')} d<i>x</i>`, `= ${fr(1, '<i>b</i> − <i>a</i>')} [ ${fr('<i>x</i>²', 2)} ]<sub><i>a</i></sub><sup><i>b</i></sup>`, `= ${fr('<i>b</i>² − <i>a</i>²', '2(<i>b</i> − <i>a</i>)')}`, `= ${fr('(<i>b</i> − <i>a</i>)(<i>b</i> + <i>a</i>)', '2(<i>b</i> − <i>a</i>)')}`, `= ${m}`], q: `Démontre la formule de l'espérance de la loi uniforme sur [<i>a</i> ; <i>b</i>] : remets les lignes en ordre. (Preuve à joindre au rapport n° ${k} sur le stand d'intervalle [${a} ; ${b}].)`,
    aide: `On part de la définition avec la densité, on primitive, puis on factorise.`,
    expl: `Définition, primitive, différence de carrés, simplification.`, verif: () => proche(integ(x => x / (b - a), a, b), (a + b) / 2, 1e-9) }; },
() => { const a = ent(1, 5), b = a + ent(2, 6), e2 = [a * a + a * b + b * b, 3];
  const bon = rat(...e2), faux = [rat((a + b) ** 2, 4), rat((b - a) ** 2, 12), rat(a * a + b * b, 2), rat(a * a + a * b + b * b, 4)];
  return { ...choix(bon, distincts(bon, faux)), q: `Le côté ${VX} (en dm) d'un panneau carré du stand est tiré au hasard, avec la loi uniforme sur [${a} ; ${b}]. Quelle est l'<b>aire moyenne</b> du panneau (en dm²) ?`,
    aide: `L'aire moyenne est <i>E</i>(<i>X</i>²), qui n'est pas le carré de ${E}.`,
    expl: `<i>E</i>(<i>X</i>²) = ${V} + ${E}² = ∫ ${fr('<i>x</i>²', b - a)} d<i>x</i> = ${bon}.`, verif: () => Math.abs(integ(x => x * x / (b - a), a, b) - e2[0] / 3) < 1e-9 }; },
() => { const L = un([8, 10, 16, 20]), a = ent(0, 3), d = ent(1, L / 2 - 1), m = a + L / 2;
  return { type: 'cadrans', d: [{ n: '<i>d</i>', min: 0, max: L / 2, v: 0, axe: 'x' }], ok: [d], live: w => `${P(`|<i>X</i> − ${m}| ≤ ${w[0]}`)}`, q: `${VX} suit la loi uniforme sur [${a} ; ${a + L}]. Trouve <i>d</i> tel que ${P(`|<i>X</i> − ${E}| ≤ <i>d</i>`)} = ${rat(2 * d, L)}.`,
    aide: `Écris l'événement comme un intervalle centré en ${E}.`,
    expl: `${E} = ${m} ; l'intervalle [${m} − <i>d</i> ; ${m} + <i>d</i>] a pour probabilité ${fr('2<i>d</i>', L)}, donc <i>d</i> = ${d}.`, verif: () => { let c = 0; for (let i = 0; i < L * 100; i++) if (Math.abs(a + (i + .5) / 100 - m) <= d) c++; return rat(c / 100, L) === rat(2 * d, L); } }; }
];

/* ---------- 4. Loi binomiale ---------- */
const s4 = [
() => { const [p, q, t] = un([[1 / 6, '5/6', 'd\'obtenir un « 6 »'], [.1, '0,9', 'de gagner (probabilité 0,1)'], [.2, '0,8', 'de toucher la cible (probabilité 0,2)'], [.05, '0,95', 'de tirer le billet d\'or (probabilité 0,05)'], [.25, '0,75', 'de réussir (probabilité 0,25)']]), s = un([.9, .95, .99, .999]); let m = 1; while (1 - (1 - p) ** m < s) m++;
  return { type: 'nombre', avant: '<i>n</i> =', ok: [m, 1], q: `Quel est le nombre minimum d'essais indépendants pour que la probabilité ${t} au moins une fois soit au moins ${n(s)} ? (calculatrice permise, utilise ln)`,
    aide: `Passe par le complément, puis applique ln. Attention au sens de l'inégalité : ln d'un nombre entre 0 et 1 est négatif.`,
    expl: `(${q})<sup><i>n</i></sup> ≤ ${n(arr(1 - s, 3))} donne <i>n</i> ≥ ${fr(`ln ${n(arr(1 - s, 3))}`, `ln ${q}`)} ≈ ${n(arr(Math.log(1 - s) / Math.log(1 - p), 2))}, soit <i>n</i> = ${m}.`, verif: () => m === Math.ceil(Math.log(1 - s) / Math.log(1 - p) - 1e-9) }; },
() => { const m = ent(8, 30), k = ent(2, m - 3), [a, b] = un([[1, 3], [1, 4], [2, 3], [3, 4], [1, 5], [2, 5]]), num = (m - k) * a, den = (k + 1) * (b - a), bon = rat(num, den);
  return { ...choix(bon, distincts(bon, [rat((m - k) * a, (k + 1) * b), rat((k + 1) * a, (m - k) * (b - a)), rat((m - k) * (b - a), (k + 1) * a), rat(a, b - a), rat(m * a, (k + 1) * b)])), q: `${VX} suit <i>B</i>(${m} ; ${fr(a, b)}). Que vaut le quotient ${fr(P(`<i>X</i> = ${k + 1}`), P(`<i>X</i> = ${k}`))} ?`,
    aide: `Écris les deux probabilités et simplifie : les combinaisons et les puissances se réduisent presque entièrement.`,
    expl: `${fr('(<i>n</i> − <i>k</i>) <i>p</i>', '(<i>k</i> + 1) <i>q</i>')} = ${bon}.`, verif: () => proche(binom(m, a / b, k + 1) / binom(m, a / b, k), num / den, 1e-9) }; },
() => { const m = ent(8, 40), p = un([.1, .15, .2, .3, .35, .45, .6, .7, .8]), x = (m + 1) * p;
  if (Math.abs(x - Math.round(x)) < 1e-6) return s4[2]();
  const k = Math.floor(x);
  return { type: 'cadrans', d: [{ n: '<i>k</i>', min: 0, max: 40, v: 0 === k ? 1 : 0 }], ok: [k], live: w => `${P(`<i>X</i> = ${w[0]}`)}`, q: `${VX} suit <i>B</i>(${m} ; ${n(p)}). Quelle est la valeur la plus probable (le mode) ? Raisonne sur le quotient ${fr(P('<i>X</i> = <i>k</i> + 1'), P('<i>X</i> = <i>k</i>'))}.`,
    aide: `Cherche pour quels <i>k</i> ce quotient dépasse 1 : les probabilités montent tant que c'est le cas.`,
    expl: `Les probabilités croissent tant que <i>k</i> &lt; (<i>n</i> + 1)<i>p</i> − 1 = ${n(arr(x - 1, 3))} : le mode est ${k}.`, verif: () => { let b = 0; for (let i = 1; i <= m; i++) if (binom(m, p, i) > binom(m, p, b)) b = i; return b === k; } }; },
() => { const L = []; while (L.length < 3) { const m = un([12, 18, 20, 24, 36, 48, 50, 64, 75, 100]), p = un([.25, .5, .75, .2, .4]), e = arr(m * p, 4), v = arr(e * (1 - p), 4); if (!L.some(x => x[2] === e || x[3] === v)) L.push([m, p, e, v]); }
  return { type: 'paires', L: L.map(x => `${E} = ${n(x[2])} et ${V} = ${n(x[3])}`), R: L.map(x => `<i>B</i>(${x[0]} ; ${n(x[1])})`), q: `Trois lois binomiales sont données par leur espérance et leur variance. Retrouve chacune.`,
    aide: `Le quotient ${fr(V, E)} donne directement une des deux probabilités.`,
    expl: `<i>q</i> = ${fr('<i>V</i>', '<i>E</i>')}, <i>p</i> = 1 − <i>q</i>, <i>n</i> = ${fr('<i>E</i>', '<i>p</i>')}.`, verif: () => L.every(([m, p, e, v]) => proche(m * p, e) && proche(m * p * (1 - p), v)) }; },
() => { const m = ent(3, 30), k = ent(1, m - 1), p = [k + 1, m + 1], g = pgcd(...p);
  return { type: 'nombre', avant: '<i>p</i> =', ok: [p[0] / g, p[1] / g], tol: .0005, q: `${VX} suit <i>B</i>(${m} ; <i>p</i>) avec 0 &lt; <i>p</i> &lt; 1. Trouve <i>p</i> tel que ${P(`<i>X</i> = ${k}`)} = ${P(`<i>X</i> = ${k + 1}`)} (fraction, ou arrondi au millième).`,
    aide: `Écris l'égalité et simplifie par les facteurs communs : il reste une équation du premier degré.`,
    expl: `Le quotient ${fr(`(${m} − ${k}) <i>p</i>`, `(${k} + 1)(1 − <i>p</i>)`)} vaut 1, donc (${m} − ${k})<i>p</i> = (${k} + 1)(1 − <i>p</i>), soit <i>p</i> = ${rat(k + 1, m + 1)}.`, verif: () => { const x = (k + 1) / (m + 1); return proche(binom(m, x, k), binom(m, x, k + 1), 1e-9); } }; },
() => { const m = ent(5, 20), k = ent(1, m - 1), p = un([.2, .3, .4]), q = arr(1 - p, 2), B = (pr) => `<i>B</i>(${m} ; ${n(pr)})`;
  const T = mel([[`${P(`<i>X</i> = ${k}`)} = ${P(`<i>Y</i> = ${m - k}`)}`, 0], [`${V} = <i>V</i>(<i>Y</i>)`, 0], [`${E} + ${EY} = ${m}`, 0], [`${P(`<i>X</i> = ${k}`)} = ${P(`<i>Y</i> = ${k}`)}`, proche(binom(m, p, k), binom(m, q, k)) ? 0 : 1], [`${E} = ${EY}`, 1], [`${P(`<i>X</i> ≤ ${k}`)} = ${P(`<i>Y</i> ≤ ${m - k}`)}`, 1]]).slice(0, 4);
  if (T.every(x => x[1] === T[0][1])) return s4[5]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: T.map(([l, ok]) => ({ l, ok })), q: `${VX} suit ${B(p)} et <i>Y</i> suit ${B(q)}. Vrai ou faux ?`,
    aide: `Quel lien y a-t-il entre compter les succès et compter les échecs ?`,
    expl: `<i>Y</i> a la même loi que ${m} − ${VX} : ${P('<i>X</i> = <i>k</i>')} = ${P(`<i>Y</i> = ${m} − <i>k</i>`)}, mêmes variances et espérances complémentaires.`, verif: () => T.every(([l, ok]) => { const vals = l.startsWith(P('<i>X</i> = ' + k)) ? (l.endsWith(`= ${m - k})`) ? [binom(m, p, k), binom(m, q, m - k)] : [binom(m, p, k), binom(m, q, k)]) : l.startsWith(V) ? [m * p * q, m * q * p] : l.startsWith(E + ' +') ? [m * p + m * q, m] : l.startsWith(E) ? [m * p, m * q] : [exacte(m, p, 0, k), exacte(m, q, 0, m - k)]; return proche(vals[0], vals[1], 1e-9) === (ok === 0); }) }; },
() => { const m = ent(3, 9), x = un([2, 3, 4]);
  return { type: 'ordre', lignes: [`${E} = Σ<sub><i>k</i>=1</sub><sup><i>n</i></sup> <i>k</i> C<sub><i>n</i></sub><sup><i>k</i></sup> <i>p<sup>k</sup> q</i><sup><i>n−k</i></sup>`, `On remplace <i>k</i> C<sub><i>n</i></sub><sup><i>k</i></sup> par <i>n</i> C<sub><i>n</i>−1</sub><sup><i>k</i>−1</sup>`, `= <i>np</i> Σ C<sub><i>n</i>−1</sub><sup><i>k</i>−1</sup> <i>p</i><sup><i>k</i>−1</sup> <i>q</i><sup>(<i>n</i>−1)−(<i>k</i>−1)</sup>`, `= <i>np</i> (<i>p</i> + <i>q</i>)<sup><i>n</i>−1</sup>`, `= <i>np</i>`],
    q: `Remets en ordre la démonstration de ${E} = <i>np</i>. (Tu peux la tester avec <i>n</i> = ${m} et <i>p</i> = ${fr(1, x)}.)`, aide: `Définition, identité sur les combinaisons, mise en évidence, binôme de Newton.`,
    expl: `L'identité <i>k</i> C<sub><i>n</i></sub><sup><i>k</i></sup> = <i>n</i> C<sub><i>n</i>−1</sub><sup><i>k</i>−1</sup> puis le binôme donnent <i>np</i>.`, verif: () => { let s = 0; for (let k = 0; k <= m; k++) s += k * binom(m, 1 / x, k); return proche(s, m / x, 1e-9); } }; },
() => { const m = un([4, 5, 6, 8]), p = un([.2, .3, .4, .5]), v = binom(m, p, 2) / (1 - binom(m, p, 0));
  return { type: 'nombre', avant: `${P('<i>X</i> = 2 | <i>X</i> ≥ 1')} ≈`, ok: nb(arr(v, 4)), tol: .001, q: `${VX} suit <i>B</i>(${m} ; ${n(p)}). Calcule la probabilité d'avoir exactement 2 succès <b>sachant qu'il y en a au moins un</b> (au millième, calculatrice permise).`,
    aide: `Définition d'une probabilité conditionnelle : l'intersection se simplifie.`,
    expl: `${fr(P('<i>X</i> = 2'), '1 − ' + P('<i>X</i> = 0'))} = ${fr(n(arr(binom(m, p, 2), 4)), n(arr(1 - binom(m, p, 0), 4)))} ≈ ${n(arr(v, 3))}.`, verif: () => proche(suites(m, p, k => k === 2) / suites(m, p, k => k >= 1), v) }; },
() => { const m = ent(4, 12), k = ent(2, m - 1), p = un(['0,2', '0,3', '0,4']), q = n(arr(1 - +p.replace(',', '.'), 2)), c = ent(0, 2), qui = un(PRENOMS);
  const L = [[`${P(`<i>X</i> ≥ ${k}`)} = 1 − ${P(`<i>X</i> ≤ ${k}`)}`, `Il faut retirer seulement ${P(`<i>X</i> ≤ ${k - 1}`)}`], [`${P(`<i>X</i> = ${k}`)} = ${p}<sup>${k}</sup> · ${q}<sup>${m - k}</sup>`, `Il manque le nombre de chemins C<sub>${m}</sub><sup>${k}</sup>`], [`<i>V</i>(<i>X</i>) = ${m} · ${p}`, `C'est l'espérance ; la variance contient encore le facteur ${q}`]];
  return { ...choix(L[c][1], [L[(c + 1) % 3][1], L[(c + 2) % 3][1], 'Aucune erreur']), q: `${VX} suit <i>B</i>(${m} ; ${p}). ${qui} écrit : « ${L[c][0]} ». Quelle est l'erreur ?`,
    aide: `Teste la formule : quelles valeurs de ${VX} compte-t-elle vraiment ?`,
    expl: `${L[c][1]}.`, verif: () => { const a = +p.replace(',', '.'); return !proche([exacte(m, a, k, m), binom(m, a, k), m * a * (1 - a)][c], [1 - exacte(m, a, 0, k), a ** k * (1 - a) ** (m - k), m * a][c], 1e-9); } }; },
() => { const m = ent(8, 25), urne = ent(30, 60), k = ent(3, 6);
  const L = [[`${m} lancers d'une punaise, on compte les « pointe en l'air »`, 1], [`${k} cartes tirées sans remise d'un jeu de 52, on compte les cœurs`, 0], [`${k} jetons tirés avec remise parmi ${urne}, on compte les bleus`, 1], [`${m} passants interrogés dans une foule immense, on compte les « oui »`, 1], [`${m} lancers d'une pièce, on compte la longueur de la plus longue série de « face »`, 0], [`${m} tirs d'un joueur dont le taux de réussite baisse avec la fatigue`, 0]];
  const l = mel(L).slice(0, 4);
  if (l.every(x => x[1] === l[0][1])) return s4[9]();
  return { ...multi(l.map(([t, v]) => [t, v === 1])), q: `Coche les variables qui suivent (au moins approximativement) une loi binomiale.`,
    aide: `Vérifie indépendance, probabilité constante, et que la variable compte bien des succès.`,
    expl: `Il faut un nombre fixé d'épreuves indépendantes à deux issues, de même probabilité, et compter les succès.`, verif: () => l.every(([t, v]) => (v === 1) === /punaise|avec remise|immense/.test(t)) }; }
];

/* ---------- 5. Loi normale ---------- */
const ZL = [.5, .75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5];
const tab = (...z) => extrait([...new Set([...z, ...mel(ZL).slice(0, 4 - z.length)])].sort((a, b) => a - b));
const dens = (x, m, s) => Math.exp(-(((x - m) / s) ** 2) / 2) / s / Math.sqrt(2 * Math.PI);
const s5 = [
() => { const mu = ent(20, 60), s = un([4, 8]), z1 = un([.5, 1, 1.5]), z2 = un([.5, 1, 1.5, 2, 2.5]), a = mu - z1 * s, b = mu + z2 * s, pa = arr(1 - Phi(z1), 4), pb = arr(1 - Phi(z2), 4);
  return { type: 'cadrans', d: [{ n: MU, min: 0, max: 80, v: 0 }, { n: SI, min: 1, max: 12, v: 1 }], ok: [mu, s], live: w => `<i>N</i>(${w[0]} ; ${w[1]})`, q: `${VX} suit une loi normale avec ${P(`<i>X</i> &lt; ${n(a)}`)} = ${f4(pa)} et ${P(`<i>X</i> &gt; ${n(b)}`)} = ${f4(pb)}. Détermine ${MU} et ${SI}.${tab(z1, ...(z2 === z1 ? [] : [z2]))}`,
    aide: `Les deux probabilités sont des queues : une de chaque côté de la moyenne. Écris les deux <i>z</i> avec leurs signes.`,
    expl: `${fr(`${n(a)} − ${MU}`, SI)} = −${n(z1)} et ${fr(`${n(b)} − ${MU}`, SI)} = ${n(z2)} : ${SI} = ${s}, ${MU} = ${mu}.`, verif: () => proche((b - a) / (z1 + z2), s) && proche(a + z1 * s, mu) && proche(aire(-z1), pa, 1e-4) && proche(1 - aire(z2), pb, 1e-4) }; },
() => { const s = un([2, 4, 5, 8, 10, 20]), mu = ent(1, 30) * 5, h = fr(1, `${n(s)}${rac('2π')}`);
  return { type: 'nombre', avant: `${SI} =`, ok: [s, 1], q: `La densité d'une loi <i>N</i>(${MU} ; ${SI}) atteint son maximum en <i>x</i> = ${mu}, et ce maximum vaut ${h}. Ses points d'inflexion ont alors pour abscisses ${MU} − ${SI} et ${MU} + ${SI}. Que vaut ${SI} ?`,
    aide: `Écris la densité et évalue-la en <i>x</i> = ${MU} : que devient l'exponentielle ?`,
    expl: `<i>f</i>(${MU}) = ${fr(1, `${SI}${rac('2π')}`)}, donc ${SI} = ${s}.`, verif: () => proche(dens(mu, mu, s), 1 / (s * Math.sqrt(2 * Math.PI))) }; },
() => { const z = un(ZL), k = un(['|Z| &gt;', '|Z| &lt;']), P2 = `2 ${PHI}(<i>a</i>) − 1`, Q = `2 (1 − ${PHI}(<i>a</i>))`, bon = k === '|Z| &gt;' ? Q : P2;
  return { ...choix(bon, [k === '|Z| &gt;' ? P2 : Q, `1 − ${PHI}(<i>a</i>)`, `1 − 2 ${PHI}(<i>a</i>)`]), q: `<i>Z</i> suit <i>N</i>(0 ; 1) et <i>a</i> &gt; 0 (au stand : <i>a</i> = ${n(z)}). Quelle expression est égale à <i>P</i>(${k} <i>a</i>) ?`,
    aide: `Traduis la valeur absolue en intervalle ou en réunion d'intervalles, puis utilise la symétrie.`,
    expl: `<i>P</i>(${k} <i>a</i>) = ${bon}.`, verif: () => { const v = k === '|Z| &gt;' ? 2 * (1 - aire(z)) : aire(z) - aire(-z), w = k === '|Z| &gt;' ? 2 * (1 - Phi(z)) : 2 * Phi(z) - 1; return proche(v, w, 2e-4) && z > 0; } }; },
() => { const mu = ent(10, 50) * 4, s = un([4, 8, 12]), z = un([.5, 1, 1.25, 1.5, 2]), p = arr(2 * Phi(z) - 1, 4);
  return { type: 'nombre', avant: '<i>d</i> =', ok: nb(z * s), q: `${VX} suit <i>N</i>(${mu} ; ${s}). Trouve <i>d</i> tel que ${P(`|<i>X</i> − ${mu}| ≤ <i>d</i>`)} = ${f4(p)}.${tab(z)}`,
    aide: `L'intervalle est centré : exprime sa probabilité avec ${PHI}(<i>d</i>/${SI}).`,
    expl: `2 ${PHI}(<i>d</i>/${s}) − 1 = ${f4(p)} donne ${PHI}(<i>d</i>/${s}) = ${f4(Phi(z))}, donc <i>d</i>/${s} = ${n(z)} et <i>d</i> = ${n(z * s)}.`, verif: () => proche(aire(z) - aire(-z), p, 2e-4) }; },
() => { const mu = ent(20, 90), s = un([2, 3, 4, 5]), z = un([1, 2]), a = un([2, 3]), b = ent(5, 40), m = a * mu + b, e = a * s * z;
  const bon = `<i>N</i>(${m} ; ${a * s})`;
  return { ...choix(bon, distincts(bon, mel([`<i>N</i>(${m} ; ${s})`, `<i>N</i>(${m} ; ${a * a * s})`, `<i>N</i>(${a * mu} ; ${a * s + b})`, `<i>N</i>(${m} ; ${a * s + b})`]))), q: `${VX} suit <i>N</i>(${mu} ; ${s}) et le gain est <i>Y</i> = ${a}<i>X</i> + ${b}. On admet que <i>Y</i> suit encore une loi normale. Laquelle ? (Rapport d'inspection n° ${e}.)`,
    aide: `Applique les règles de l'espérance et de l'écart-type à une transformation affine.`,
    expl: `${EY} = ${a} × ${mu} + ${b} = ${m} et ${SI}(<i>Y</i>) = ${a} × ${s} = ${a * s}.`, verif: () => vari([a * (mu - s) + b, a * (mu + s) + b], [.5, .5]) === (a * s) ** 2 && moy([a * (mu - s) + b, a * (mu + s) + b], [.5, .5]) === m }; },
() => { const mu = ent(30, 90), s = un([4, 8]), z = un([1, 2]), a = mu - z * s, b = mu + z * s;
  return { type: 'zones', pts: [a, b], ok: [false, true, true, true, false], q: `${VX} suit <i>N</i>(${mu} ; ${s}). Sélectionne les valeurs <i>x</i> pour lesquelles la densité vérifie <i>f</i>(<i>x</i>) ≥ <i>f</i>(${a}).`,
    aide: `La courbe est symétrique par rapport à ${MU} et décroît quand on s'en éloigne.`,
    expl: `<i>f</i>(<i>x</i>) ≥ <i>f</i>(${a}) équivaut à |<i>x</i> − ${mu}| ≤ ${z * s}, soit <i>x</i> ∈ [${a} ; ${b}].`, verif: () => [a - 1, a, mu, b, b + 1].every((x, i) => (dens(x, mu, s) >= dens(a, mu, s) - 1e-12) === [false, true, true, true, false][i]) }; },
() => { const mu = ent(20, 80), s = un([2, 3, 5]), d = ent(3, 9);
  const T = mel([[`La courbe de <i>N</i>(${mu + d} ; ${s}) est celle de <i>N</i>(${mu} ; ${s}) translatée de ${d} vers la droite`, 0], [`${P(`<i>X</i> &lt; ${mu - d}`)} + ${P(`<i>X</i> &lt; ${mu + d}`)} = 1`, 0], [`La densité de <i>N</i>(${mu} ; ${s}) a deux points d'inflexion`, 0], [`Si ${SI} est doublé, le maximum de la densité est divisé par 2`, 0], [`Si ${SI} est doublé, l'aire totale sous la courbe est doublée`, 1], [`${P(`${mu} &lt; <i>X</i> &lt; ${mu + 2 * d}`)} = 2 ${P(`${mu} &lt; <i>X</i> &lt; ${mu + d}`)}`, 1], [`La densité ne dépasse jamais 0,1, quel que soit ${SI}`, 1]]).slice(0, 4);
  if (T.every(x => x[1] === T[0][1])) return s5[6]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: T.map(([l, ok]) => ({ l, ok })), q: `${VX} suit <i>N</i>(${mu} ; ${s}). Juge chaque affirmation.`,
    aide: `Utilise la symétrie, l'aire totale et la formule de la densité.`,
    expl: `La symétrie donne ${P(`<i>X</i> &lt; ${mu - d}`)} = ${P(`<i>X</i> &gt; ${mu + d}`)} ; l'aire reste 1 ; la densité maximale ${fr(1, SI + rac('2π'))} peut être grande si ${SI} est petit ; les aires ne sont pas proportionnelles aux longueurs.`, verif: () => proche(aire(-d / s) + aire(d / s), 1, 1e-6) && !proche(aire(2 * d / s) - .5, 2 * (aire(d / s) - .5), 1e-4) && proche(dens(mu, mu, 2 * s), dens(mu, mu, s) / 2) && dens(0, 0, 1) > .1 && T.every(([l, ok]) => ok === (/l'aire totale|= 2 <i>P|jamais/.test(l) ? 1 : 0)) }; },
() => { const mu = ent(10, 40) * 5, s = un([4, 8, 10]), z = un([1, 1.5, 2]), x = mu + z * s, m = un([3, 4, 5]), p = 1 - Phi(z), v = 1 - (1 - p) ** m;
  return { type: 'nombre', avant: 'Probabilité ≈', ok: nb(arr(v, 4)), tol: .001, q: `La masse (en g) d'une peluche suit <i>N</i>(${mu} ; ${s}). On en prend ${m}, indépendamment. Probabilité qu'<b>au moins une</b> pèse plus de ${n(x)} g ? (au millième, calculatrice permise)${tab(z)}`,
    aide: `Deux étapes : la probabilité pour une peluche, puis une loi binomiale.`,
    expl: `Pour une peluche : <i>p</i> = 1 − ${f4(Phi(z))} = ${f4(arr(p, 4))}. Puis 1 − (1 − <i>p</i>)<sup>${m}</sup> ≈ ${n(arr(v, 3))}.`, verif: () => Math.abs(suites(m, 1 - aire(z), k => k >= 1) - v) < 5e-4 }; },
() => { const mu = ent(5, 90), s = ent(2, 9), a = mu + ent(1, 12);
  return { type: 'ordre', lignes: [`${P(`<i>X</i> ≤ ${a}`)} = ∫<sub>−∞</sub><sup>${a}</sup> ${fr(1, `${s}${rac('2π')}`)} e<sup>−½((<i>x</i>−${mu})/${s})²</sup> d<i>x</i>`, `On pose <i>z</i> = ${fr(`<i>x</i> − ${mu}`, s)}, donc d<i>x</i> = ${s} d<i>z</i>`, `La borne <i>x</i> = ${a} devient <i>z</i> = ${rat(a - mu, s)}`, `Les facteurs ${s} se simplifient : on intègre la densité de <i>N</i>(0 ; 1)`, `${P(`<i>X</i> ≤ ${a}`)} = ${PHI}(${rat(a - mu, s)})`], q: `Remets en ordre la justification du passage à la loi normale centrée réduite.`,
    aide: `Intégrale de départ, changement de variable, borne, simplification, conclusion.`,
    expl: `Le changement de variable <i>z</i> = (<i>x</i> − ${MU})/${SI} ramène toute loi normale à <i>N</i>(0 ; 1).`, verif: () => Math.abs(integ(x => dens(x, mu, s), mu - 9 * s, a) - aire((a - mu) / s)) < 1e-5 }; },
() => { const z = un(ZL), mu = ent(10, 80), s = un([4, 8]), F = [`${PHI}(${n(z)})`, `1 − ${PHI}(${n(z)})`, `2 ${PHI}(${n(z)}) − 1`, `2 − 2 ${PHI}(${n(z)})`];
  const E2 = [P(`<i>X</i> &gt; ${n(mu - z * s)}`), P(`<i>X</i> &gt; ${n(mu + z * s)}`), P(`|<i>X</i> − ${mu}| &lt; ${n(z * s)}`), P(`|<i>X</i> − ${mu}| &gt; ${n(z * s)}`)], idx = mel([0, 1, 2, 3]).slice(0, 3);
  return { type: 'paires', L: idx.map(i => E2[i]), R: idx.map(i => F[i]), q: `${VX} suit <i>N</i>(${mu} ; ${s}). Relie chaque probabilité à son expression.`,
    aide: `Centre et réduis, puis pense à la symétrie : ${PHI}(−<i>a</i>) = 1 − ${PHI}(<i>a</i>).`,
    expl: idx.map(i => `${E2[i]} = ${F[i]}`).join(' ; ') + '.', verif: () => { const V2 = [1 - aire(-z), 1 - aire(z), aire(z) - aire(-z), 2 * (1 - aire(z))], W = [Phi(z), 1 - Phi(z), 2 * Phi(z) - 1, 2 - 2 * Phi(z)]; return idx.every(i => proche(V2[i], W[i], 2e-4)); } }; }
];

/* ---------- 6. Approximation normale et bilan ---------- */
const APPROX = () => un([[100, .5], [400, .5], [100, .2], [400, .2], [225, .2], [400, .1], [900, .1], [600, .4], [150, .4], [2500, .2], [625, .2], [1600, .2], [192, .25], [432, .25]]);
const SIG = (m, p) => arr(Math.sqrt(m * p * (1 - p)), 6);
const triee = (...z) => extrait([...new Set(z)].sort((a, b) => a - b));
const s6 = [
() => { const [m, p] = APPROX(), mu = arr(m * p, 4), s = SIG(m, p), z0 = un([.5, 1, 1.5]), k = Math.round(mu + z0 * s), j = Math.round(mu - z0 * s), z = arr((k + .5 - mu) / s, 2), y = arr((mu - j + .5) / s, 2), v = arr(Phi(z) + Phi(y) - 1, 4);
  return { type: 'nombre', avant: 'Probabilité ≈', ok: nb(v), tol: .002, q: `${VX} suit <i>B</i>(${m} ; ${n(p)}). Avec l'approximation normale et la correction de continuité, estime ${P(`${j} ≤ <i>X</i> ≤ ${k}`)} (arrondis les <i>z</i> au centième).${triee(z, y, arr((k - .5 - mu) / s, 2))}`,
    aide: `Élargis l'intervalle d'une demi-unité de chaque côté avant de centrer et réduire.`,
    expl: `<i>Y</i> ∼ <i>N</i>(${n(mu)} ; ${n(arr(s, 3))}), de ${n(j - .5)} à ${n(k + .5)} : <i>z</i> = −${n(y)} et ${n(z)}, soit ${PHI}(${n(z)}) + ${PHI}(${n(y)}) − 1 = ${f4(v)}.`, verif: () => Math.abs(exacte(m, p, j, k) - v) < .02 }; },
() => { const m = ent(4, 60) * 10, k = ent(2, 9) * 2, c = ent(0, 4);
  const T = [`au plus ${k}`, `strictement moins de ${k}`, `au moins ${k}`, `strictement plus de ${k}`, `exactement ${k}`], R = [`<i>Y</i> &lt; ${n(k + .5)}`, `<i>Y</i> &lt; ${n(k - .5)}`, `<i>Y</i> &gt; ${n(k - .5)}`, `<i>Y</i> &gt; ${n(k + .5)}`, `${n(k - .5)} &lt; <i>Y</i> &lt; ${n(k + .5)}`];
  const idx = mel([0, 1, 2, 3, 4]).slice(0, 4);
  return { type: 'paires', L: idx.map(i => T[i]), R: idx.map(i => R[i]), q: `${VX} binomiale (${m} essais) est approchée par <i>Y</i> normale. Relie chaque événement à sa traduction avec correction de continuité. (Dossier n° ${c + 1}.)`,
    aide: `Le bâton d'une valeur entière occupe une largeur 1, centrée sur elle.`,
    expl: idx.map(i => `${T[i]} : ${R[i]}`).join(' ; ') + '.', verif: () => { const C = [x => x <= k, x => x < k, x => x >= k, x => x > k, x => x === k], G = [y => y < k + .5, y => y < k - .5, y => y > k - .5, y => y > k + .5, y => y > k - .5 && y < k + .5]; return idx.every(i => [k - 2, k - 1, k, k + 1, k + 2].every(x => C[i](x) === G[i](x))); } }; },
() => { const N = un([200, 300, 400, 500]), p = un([.9, .92, .95]), mu = N * p, s = arr(Math.sqrt(N * p * (1 - p)), 6), cap = Math.round(mu + un([1, 1.5, 2]) * s), z = arr((cap + .5 - mu) / s, 2), v = arr(1 - Phi(z), 4);
  return { type: 'nombre', avant: 'Probabilité ≈', ok: nb(v), tol: .0015, q: `Le chapiteau a ${cap} places. On vend ${N} billets ; chaque acheteur vient avec la probabilité ${n(p)}, indépendamment. Estime la probabilité qu'il manque des places (approximation normale, correction de continuité, <i>z</i> au centième).${triee(z, arr((cap - mu) / s, 2), arr((cap - .5 - mu) / s, 2))}`,
    aide: `Traduis « il manque des places » avec une inégalité stricte sur le nombre de présents.`,
    expl: `${P(`<i>X</i> &gt; ${cap}`)} ≈ ${P(`<i>Y</i> &gt; ${n(cap + .5)}`)}, <i>z</i> = ${n(z)} : 1 − ${f4(Phi(z))} = ${f4(v)}.`, verif: () => proche(1 - aire(z), v, 1e-4) && Math.abs(exacte(N, p, cap + 1, N) - v) < .03 }; },
() => { const cap = un([180, 200, 250, 300, 400]), p = un([.8, .85, .9]), [al, z] = un([[5, 1.645], [1, 2.33], [2.5, 1.96], [10, 1.28]]);
  const g = N => (cap + .5 - N * p) / Math.sqrt(N * p * (1 - p)); let N = cap; while (g(N + 1) >= z) N++;
  return { type: 'cadrans', d: [{ n: 'billets', min: cap, max: cap + 120, v: cap }], ok: [N], live: w => `<i>N</i> = ${w[0]}, <i>np</i> = ${n(arr(w[0] * p, 2))}`, q: `Salle de ${cap} places, chaque acheteur vient avec la probabilité ${n(p)}. Quel est le nombre <b>maximal</b> de billets à vendre pour que le risque de manquer de places reste d'au plus ${n(al)} % (approximation normale avec correction de continuité) ? On donne ${PHI}(${n(z)}) ≈ ${n(arr(1 - al / 100, 3))}.`,
    aide: `Il faut que la valeur centrée réduite de ${cap} + 0,5 soit au moins ${n(z)}. Teste des valeurs de <i>N</i>.`,
    expl: `On veut ${fr(`${n(cap + .5)} − ${n(p)}<i>N</i>`, rac(`${n(arr(p * (1 - p), 4))}<i>N</i>`))} ≥ ${n(z)}. Pour <i>N</i> = ${N} : ${n(arr(g(N), 3))} ; pour <i>N</i> = ${N + 1} : ${n(arr(g(N + 1), 3))}.`, verif: () => { let b = 0; for (let k = cap; k <= cap + 150; k++) if (g(k) >= z) b = k; return b === N && N <= cap + 120; } }; },
() => { const N = un([200, 300, 500, 800]), p = un([.9, .95]);
  const L = mel([[`Les passagers sont des groupes de 4 qui viennent ou non ensemble`, 'indépendance'], [`La probabilité de venir dépend de l'heure et change d'un acheteur à l'autre`, 'probabilité constante'], [`On applique la loi normale à <i>B</i>(${N} ; 0,001)`, 'condition np ≥ 5'], [`On remplace ${P('<i>X</i> = <i>k</i>')} par ${P('<i>Y</i> = <i>k</i>')}`, 'correction de continuité']]).slice(0, 3);
  return { type: 'paires', L: L.map(x => x[0]), R: L.map(x => x[1]), q: `Modèle de surréservation : ${N} billets, présence avec la probabilité ${n(p)}. Relie chaque situation à l'hypothèse ou à la règle qui pose problème.`,
    aide: `Passe en revue : indépendance, probabilité constante, conditions d'approximation, passage du discret au continu.`,
    expl: L.map(x => `${x[0]} → ${x[1]}`).join(' ; ') + '.', verif: () => new Set(L.map(x => x[1])).size === 3 && N * .001 < 5 }; },
() => { const m = un([40, 60, 80, 120, 200, 300]);
  const L = mel([[`<i>B</i>(${m} ; 0,5)`, .5, m], [`<i>B</i>(${m * 2} ; 0,01)`, .01, m * 2], [`<i>B</i>(${m} ; 0,2)`, .2, m], [`<i>B</i>(20 ; 0,9)`, .9, 20], [`<i>B</i>(${m} ; 0,98)`, .98, m], [`<i>B</i>(12 ; 0,5)`, .5, 12]]).slice(0, 4), ok = x => Math.min(x[1], 1 - x[1]) * x[2] >= 5 - 1e-9;
  if (!L.some(ok) || L.every(ok)) return s6[5]();
  return { ...multi(L.map(x => [x[0], ok(x)])), q: `Pour quelles lois les conditions d'approximation par une loi normale sont-elles remplies ?`,
    aide: `Il faut contrôler les succès <b>et</b> les échecs.`,
    expl: L.map(x => `${x[0]} : <i>np</i> = ${n(arr(x[1] * x[2], 2))}, <i>nq</i> = ${n(arr((1 - x[1]) * x[2], 2))}`).join(' ; ') + '.', verif: () => L.every(x => ok(x) === (x[2] * x[1] >= 4.999999 && x[2] - x[2] * x[1] >= 4.999999)) }; },
() => { const [m, p] = APPROX(), mu = arr(m * p, 2), s = arr(SIG(m, p), 2), k = Math.round(mu + un([1, 1.5, 2]) * s), c = ent(0, 2), qui = un(PRENOMS), z = arr((k - .5 - mu) / s, 2);
  const L = [[`${P(`<i>X</i> ≥ ${k}`)} ≈ ${P(`<i>Y</i> ≥ ${n(k + .5)}`)}`, `La correction est dans le mauvais sens : il faut partir de ${n(k - .5)}`], [`<i>Y</i> suit <i>N</i>(${n(mu)} ; ${n(arr(m * p * (1 - p), 2))})`, `Le second paramètre doit être l'écart-type, pas la variance`], [`${P(`<i>X</i> ≥ ${k}`)} ≈ ${PHI}(${n(z)})`, `${PHI} donne l'aire à gauche : il faut prendre le complément`]];
  return { ...choix(L[c][1], [L[(c + 1) % 3][1], L[(c + 2) % 3][1], 'La ligne est correcte']), q: `${VX} suit <i>B</i>(${m} ; ${n(p)}). ${qui} écrit : « ${L[c][0]} ». Quelle est l'erreur ?`,
    aide: `Vérifie le paramètre, la demi-unité, puis le côté de l'aire.`,
    expl: `${L[c][1]}.`, verif: () => { const bonne = 1 - aire(z), ecrit = [1 - aire((k + .5 - mu) / s), 0, aire(z)][c]; return c === 1 ? !proche(m * p * (1 - p), Math.sqrt(m * p * (1 - p)), .1) : !proche(bonne, ecrit, 1e-3); } }; },
() => { const [m, p] = APPROX(), mu = arr(m * p, 2);
  return { type: 'ordre', lignes: [`Modéliser : ${VX} ∼ <i>B</i>(${m} ; ${n(p)})`, `Contrôler <i>np</i> et <i>nq</i> ≥ 5`, `Choisir <i>Y</i> ∼ <i>N</i>(${n(mu)} ; ${rac(n(arr(m * p * (1 - p), 4)))})`, `Traduire l'événement avec la correction de continuité`, `Centrer, réduire, lire ${PHI}`, `Interpréter et critiquer le modèle`], q: `Ordonne la démarche complète d'une résolution par approximation normale.`,
    aide: `La justification précède le calcul ; la critique vient à la fin.`,
    expl: `Modèle, conditions, loi normale, continuité, calcul, interprétation.`, verif: () => mu >= 5 && m - mu >= 5 }; },
() => { const p = un([.1, .2, .25, .4]), e = un([.01, .02, .05]), [z, niv] = un([[1.96, 95], [2.58, 99], [1.645, 90]]), m = Math.ceil((z / e) ** 2 * p * (1 - p) - 1e-9);
  return { type: 'nombre', avant: '<i>n</i> =', ok: [m, 1], tol: 1, q: `La fréquence de succès est ${fr(X, '<i>n</i>')} avec ${VX} ∼ <i>B</i>(<i>n</i> ; ${n(p)}). Avec l'approximation normale (sans correction), à partir de quel <i>n</i> a-t-on ${P(`|<i>X</i>/<i>n</i> − ${n(p)}| ≤ ${n(e)}`)} ≥ ${niv / 100 === .9 ? '0,90' : n(niv / 100)} ? On donne ${P(`|<i>Z</i>| ≤ ${n(z)}`)} ≈ ${n(niv / 100)}. (calculatrice permise)`,
    aide: `Quel est l'écart-type de la fréquence ${VX}/<i>n</i> ? Centre et réduis l'inégalité.`,
    expl: `${SI}(<i>X</i>/<i>n</i>) = ${rac('<i>pq</i>/<i>n</i>')} : il faut ${n(e)}·${rac('<i>n</i>')}/${rac(n(arr(p * (1 - p), 4)))} ≥ ${n(z)}, donc <i>n</i> ≥ ${m}.`, verif: () => e * Math.sqrt(m / p / (1 - p)) >= z - 1e-9 && e * Math.sqrt((m - 1) / p / (1 - p)) < z }; },
() => { const [m, p] = APPROX(), mu = m * p, s = SIG(m, p), k = un([1, 2, 3]), a = Math.ceil(mu - k * s - 1e-9), b = Math.floor(mu + k * s + 1e-9), v = ['68 %', '95 %', '99,7 %'], c = ent(0, 1);
  return { ...choix(v[k - 1], [...v.filter((_, i) => i !== k - 1), '50 %']), q: `${VX} ∼ <i>B</i>(${m} ; ${n(p)}). Sans table, ${c ? 'quelle proportion approximative des résultats' : 'quelle probabilité approximative'} trouve-t-on entre ${a} et ${b} ?`,
    aide: `Exprime la demi-largeur de l'intervalle en nombre d'écarts-types.`,
    expl: `${MU} = ${n(mu)}, ${SI} ≈ ${n(arr(s, 2))} : l'intervalle vaut environ ${MU} ± ${k}${SI}.`, verif: () => Math.abs(exacte(m, p, a, b) - [.68, .95, .997][k - 1]) < .09 }; }
];

const SECTEURS = [
  { nom: 'Le Guichet', but: 'Lois et répartition', q: s1, idees: ['constante', 'escalier', 'inconnues', 'deux dés', 'égalités', 'loi valide', 'démonstration', 'conditionnelle', 'erreur', 'graphique'], recit: `Moi c'est Tombola, nommée inspectrice de la foire. Des forains se plaignent : certains stands afficheraient de fausses lois. Commençons par vérifier les tickets.`,
    memo: `Loi : <i>p<sub>i</sub></i> ≥ 0 et Σ <i>p<sub>i</sub></i> = 1.<br><i>F</i>(<i>x</i>) = ${P('<i>X</i> ≤ <i>x</i>')} : escalier croissant de 0 à 1.<br>${P('<i>a</i> &lt; <i>X</i> ≤ <i>b</i>')} = <i>F</i>(<i>b</i>) − <i>F</i>(<i>a</i>).`, fin: `Premier rapport rendu. À la roue, les gains paraissent suspects.` },
  { nom: 'La Roue', but: 'Espérance et variance', q: s2, idees: ['linéarité', 'écart carré', 'équité', 'centrer réduire', 'contre-exemples', 'König', 'classer', 'transformation', 'minimum', 'erreur'], recit: `Le patron de la roue jure que son jeu est honnête. Pour le vérifier, il faut manipuler espérance et variance, avec des paramètres.`,
    memo: `<i>E</i>(<i>aX</i> + <i>b</i>) = <i>a</i>${E} + <i>b</i> ; <i>V</i>(<i>aX</i> + <i>b</i>) = <i>a</i>²${V}.<br>König : ${V} = <i>E</i>(<i>X</i>²) − ${E}².`, fin: `La roue est contrôlée. Passons aux hasards continus.` },
  { nom: 'Les Dés', but: 'Uniformes et densités', q: s3, idees: ['borne', 'carré', 'quantile', 'conditionnelle', 'retrouver n', 'transformation', 'pièges', 'démonstration', 'aire moyenne', 'centré'], recit: `Au stand suivant, les résultats remplissent tout un intervalle. Ici une probabilité est une aire : sors tes intégrales.`,
    memo: `Densité <i>f</i> ≥ 0 d'aire 1 ; ${P('<i>a</i> ≤ <i>X</i> ≤ <i>b</i>')} = ∫<sub><i>a</i></sub><sup><i>b</i></sup> <i>f</i>.<br>${E} = ∫ <i>x f</i>(<i>x</i>) d<i>x</i>.<br>Uniforme sur [<i>a</i> ; <i>b</i>] : <i>V</i> = (<i>b</i> − <i>a</i>)²/12.`, fin: `Aucune tricherie aux dés. Les canards, eux, méritent une enquête.` },
  { nom: 'La Pêche', but: 'Loi binomiale', q: s4, idees: ['au moins une fois', 'quotient', 'mode', 'retrouver', 'égalité', 'succès et échecs', 'démonstration', 'conditionnelle', 'erreur', 'modèle'], recit: `Le marchand de canards promet que tout le monde gagne en insistant un peu. Vérifions avec la loi binomiale.`,
    memo: `${P('<i>X</i> = <i>k</i>')} = C<sub><i>n</i></sub><sup><i>k</i></sup> <i>p<sup>k</sup> q</i><sup><i>n−k</i></sup> ; ${E} = <i>np</i> ; ${V} = <i>npq</i>.<br>Quotient de deux termes consécutifs : ${fr('(<i>n</i> − <i>k</i>)<i>p</i>', '(<i>k</i> + 1)<i>q</i>')}.`, fin: `Le marchand avoue avoir exagéré. Direction le grand huit.` },
  { nom: 'Le Grand Huit', but: 'Loi normale', q: s5, idees: ['paramètres', 'maximum', 'valeur absolue', 'intervalle centré', 'affine', 'densité', 'propriétés', 'deux étapes', 'réduction', 'expressions'], recit: `Les mesures des stands suivent des courbes en cloche. Il faut raisonner sur la densité, pas seulement lire la table.`,
    memo: `<i>Z</i> = (<i>X</i> − ${MU})/${SI} suit <i>N</i>(0 ; 1).<br>${PHI}(−<i>a</i>) = 1 − ${PHI}(<i>a</i>).<br>Maximum en ${MU}, inflexions en ${MU} ± ${SI}.`, fin: `Les cloches sont conformes. Reste l'audience finale.` },
  { nom: 'Le Chapiteau', but: 'Approximation et critique', q: s6, idees: ['encadrement', 'traduire', 'surréservation', 'billets', 'hypothèses', 'conditions', 'erreur', 'démarche', 'taille n', 'règle'], boss: true, recit: `Audience sous le chapiteau ! Des milliers de billets sont en jeu : approxime, justifie, et critique les modèles des forains.`,
    memo: `<i>np</i> ≥ 5 et <i>nq</i> ≥ 5 : <i>B</i>(<i>n</i> ; <i>p</i>) ≈ <i>N</i>(<i>np</i> ; ${rac('<i>npq</i>')}).<br>Correction de continuité : élargir de 0,5.<br>Vérifier indépendance et <i>p</i> constant.`, fin: `Rapport adopté : la foire peut rouvrir. Tombola te nomme inspecteur ou inspectrice en chef des lois.` }
];

const API = { code: '6SUAA2', titre: "L'Inspection de la Foire", sujet: 'Lois de probabilités, 6e (6 périodes)', accroche: `Des stands afficheraient de fausses lois. Tombola, devenue inspectrice, a besoin de ta rigueur : paramètres, preuves et erreurs à débusquer.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
