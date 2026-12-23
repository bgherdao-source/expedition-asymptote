/* 5GUAA4 : la dérivée, 5e (4 périodes). verif() recalcule la réponse par un autre chemin (dérivée numérique, essais). */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const { ent, un, mel, sauf, X, FX, F, PI, MI, n, sg, par, fr, rat, rac, pt, P, val, fac, bloc, choix, multi, valeurs, vignette, distincts } = O;
const D = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
const D2 = (f, x) => (f(x + 1e-3) - 2 * f(x) + f(x - 1e-3)) / 1e-6;
const pr = (a, b, e = 1e-4) => Math.abs(a - b) < e;
const FP = `<i>f</i>\u200a′(<i>x</i>)`, fp = a => `<i>f</i>\u200a′(${n(a)})`, fv = a => `<i>f</i>\u200a(${n(a)})`;
const S2 = '<sup>2</sup>';
const der = c => c.slice(0, -1).map((k, i) => k * (c.length - 1 - i));
const fct = c => x => val(c, x);
const Y = '<i>y</i>', T = '<i>t</i>', H = '<i>h</i>';
const droite = (m, p) => `${Y} = ${P([m, p])}`;
const PRENOMS = ['Noah', 'Lina', 'Sacha', 'Yanis', 'Milo', 'Zoé', 'Jules', 'Nora', 'Tom', 'Léa'];
/* cubique dont la dérivée est 3k(x−a)(x−b), a et b de même parité */
const cubique = (a, b, k, d = 0) => [k, -3 * k * (a + b) / 2, 3 * k * a * b, d];
const deuxRacines = () => { const a = ent(-4, 1); return [a, a + un([2, 4])]; };

/* ---------- 1. Le nombre dérivé ---------- */
const s1 = [
() => { const t1 = ent(0, 3), d = un([2, 4, 5]), v = ent(2, 12), y1 = ent(1, 20) * 10, y2 = y1 + v * d * 10, q = un(PRENOMS);
  return { type: 'nombre', ok: [v * 10, 1], apres: 'm/min', q: `Altitude de ${q} au fil de la montée :${valeurs(`${T} (min)`, [t1, t1 + d], 'altitude (m)', [y1 + 800, y2 + 800])}Quel est le <b>taux d'accroissement</b> de l'altitude entre ces deux instants (la vitesse ascensionnelle moyenne) ?`,
    aide: `Un taux d'accroissement, c'est la variation de la fonction divisée par la variation de la variable.`,
    expl: `${fr(`${n(y2 + 800)} − ${n(y1 + 800)}`, `${n(t1 + d)} − ${n(t1)}`)} = ${fr(n(y2 - y1), d)} = ${n(v * 10)} m/min.`, verif: () => pr(y1 + 800 + v * 10 * (t1 + d - t1), y2 + 800) }; },
() => { const a = un([-1, -.5, .5, 1]), x0 = ent(-2, 2), y0 = ent(-2, 2), m = un([-2, -1, 1, 2]), f = x => a * (x - x0) ** 2 + m * (x - x0) + y0;
  return { type: 'nombre', avant: `${fp(x0)} =`, ok: [m, 1], g: { f, droites: [[m, y0 - m * x0]], points: [[x0, y0]] }, q: `La droite verte est la tangente au graphique de ${F} au point d'abscisse ${n(x0)}. Que vaut ${fp(x0)} ?`,
    aide: `Le nombre dérivé est la pente de la tangente. Part du point marqué, avance d'une unité vers la droite et regarde de combien tu montes ou descends.`,
    expl: `La tangente passe par ${pt(x0, y0)} et ${pt(x0 + 1, y0 + m)} : sa pente est ${n(m)}, donc ${fp(x0)} = ${n(m)}.`, verif: () => pr(D(f, x0), m) }; },
() => { const [a, b] = deuxRacines(), k = un([-1, 1]), m = (a + b) / 2, h = (b - a) / 2, c = 2 / h ** 3 * k, f = x => c * ((x - m) ** 3 / 3 - h * h * (x - m)), L = mel([['A', a - 1], ['B', un([a, b])], ['C', m]]).map((e, i) => [['A', 'B', 'C'][i], e[1]]), si = v => Math.abs(v) < 1e-6 ? 1 : v < 0 ? 0 : 2;
  return { type: 'bascule', opts: ['négatif', 'nul', 'positif'], g: { f, points: L.map(e => [e[1], f(e[1])]), noms: L.map(e => [e[1], f(e[1]), e[0]]) }, rows: L.map(e => ({ l: `${F}\u200a′ au point ${e[0]}`, ok: si(D(f, e[1])) })),
    q: `Quel est le signe du nombre dérivé aux points A, B et C ? (A, B, C ont pour abscisses ${L.map(e => n(e[1])).join(', ')}.)`, aide: `Imagine la tangente en chaque point : monte-t-elle, descend-elle, est-elle horizontale ?`,
    expl: `Tangente qui monte : dérivée positive. Tangente horizontale (sommet d'une bosse ou fond d'un creux) : dérivée nulle. Qui descend : négative.`,
    verif: () => L.every(e => { const s = f(e[1] + 1e-3) - f(e[1] - 1e-3); return si(Math.abs(s) < 1e-7 ? 0 : s) === si(D(f, e[1])); }) }; },
() => { const a = sauf(-3, 4, 0), b = sauf(-5, 5, 0), k = 2 * a + b;
  if (!k) return s1[3]();
  return { ...choix(`${H}${sg(k)}`, distincts(`${H}${sg(k)}`, [`${H}${sg(2 * a)}`, `${H}${sg(a + b || k - 3 || k + 3)}`, `${H}${S2}${sg(k)}${H}`, `${k < 0 ? '−' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}${H}`, `${H}${sg(k + 2 || k - 2)}`])), q: `${FX} = ${P([1, b, 0])}. Pour ${H} ≠ 0, à quoi est égal le taux d'accroissement ${fr(`${F}\u200a(${n(a)} + ${H}) − ${fv(a)}`, H)} après simplification ?`,
    aide: `Développe ${F}\u200a(${n(a)} + ${H}), soustrais ${fv(a)}, mets ${H} en évidence puis simplifie.`,
    expl: `Le numérateur vaut ${H}${S2}${sg(k)}${H} = ${H}(${H}${sg(k)}). En simplifiant par ${H} : ${H}${sg(k)}. Donc ${fp(a)} = ${n(k)}.`, verif: () => [.5, 2, -3].every(h => pr((val([1, b, 0], a + h) - val([1, b, 0], a)) / h, h + k)) }; },
() => { const a = ent(1, 5), c = ent(1, 9), lim = 2 * a, L = [`${fp(a)} = lim ${fr(`(${a} + ${H})${S2} + ${c} − ${a * a + c}`, H)}`, `= lim ${fr(`${a * a} + ${2 * a}${H} + ${H}${S2} + ${c} − ${a * a + c}`, H)}`, `= lim ${fr(`${2 * a}${H} + ${H}${S2}`, H)}`, `= lim (${2 * a} + ${H})`, `= ${lim}`];
  return { type: 'ordre', lignes: L, q: `${FX} = ${X}${S2} + ${c}. Remets dans l'ordre le calcul de ${fp(a)} par la définition (les limites sont prises pour ${H} → 0).`,
    aide: `On écrit d'abord le taux d'accroissement, on développe, on réduit, on simplifie par ${H}, et on ne fait tendre ${H} vers 0 qu'à la fin.`, expl: `Taux, développement, réduction, simplification par ${H}, puis limite : ${fp(a)} = ${lim}.`, verif: () => pr(D(x => x * x + c, a), lim) }; },
() => { const t = ent(2, 9), t2 = t + ent(2, 6), q = un(PRENOMS), C = un([['la distance parcourue (en m)', 's', 'la vitesse', 'm/s'], ["l'altitude (en m) d'un drone", 's', 'la vitesse verticale', 'm/s'], ["le volume d'eau (en L) d'une gourde qu'on remplit", 's', 'le débit', 'L/s']]);
  return { type: 'paires', L: [fv(t), fp(t), fr(`${F}\u200a(${t2}) − ${F}\u200a(${t})`, `${t2} − ${t}`)], R: [`la valeur à ${t} s`, `${C[2]} instantanée à ${t} s`, `${C[2]} moyenne entre ${t} s et ${t2} s`],
    q: `${q} note ${C[0]} : ${F}\u200a(${T}), avec ${T} en secondes. Relie chaque écriture à son sens.`, aide: `Une image donne une valeur, un quotient de différences donne une moyenne, une dérivée donne ce qui se passe à un instant précis.`,
    expl: `${fv(t)} : valeur à l'instant ${t}. ${fp(t)} : ${C[2]} instantanée (${C[3]}). Le quotient : ${C[2]} moyenne.`, verif: () => { const g = x => x * x; return pr(D(g, t), 2 * t, 1e-3) && pr((g(t2) - g(t)) / (t2 - t), t + t2); } }; },
() => { const x0 = sauf(-4, 4, 0), m = sauf(-4, 4, 0), p = sauf(-6, 6, 0), y0 = m * x0 + p;
  return { type: 'cadrans', d: [{ n: fv(x0), min: -22, max: 22, v: 0 }, { n: fp(x0), min: -6, max: 6, v: 0 }], ok: [y0, m], q: `La tangente au graphique de ${F} au point d'abscisse ${n(x0)} a pour équation <b>${droite(m, p)}</b>. Règle ${fv(x0)} et ${fp(x0)}.`,
    aide: `Le point de tangence appartient à la fois à la courbe et à la tangente. Et le nombre dérivé se lit dans l'équation de la tangente.`,
    expl: `${fv(x0)} = ${n(m)} · ${par(x0)}${sg(p)} = ${n(y0)} (point commun). La pente de la tangente donne ${fp(x0)} = ${n(m)}.`, verif: () => val([m, p], x0) === y0 && val([m, p], x0 + 1) - y0 === m }; },
() => { const y = [ent(8, 12) * 100]; const pentes = mel([-30, -10, 0, 10, 20, 40]).slice(0, 3); pentes.forEach(p => y.push(y.at(-1) + p * 10)); const xs = [0, 10, 20, 30], maxi = Math.max(...pentes), k = pentes.indexOf(maxi), tot = (y[3] - y[0]) / 30;
  const moy = rat(y[3] - y[0], 30);
  return { ...multi([[`Le taux d'accroissement le plus grand est sur [${xs[k]} ; ${xs[k] + 10}]`, true], [`Sur [0 ; 10], le taux vaut ${n(pentes[0])} m/min`, true], [`Sur [10 ; 20], le taux vaut ${n(pentes[1] * 10)} m/min`, pentes[1] === 0], [`Sur [0 ; 30], le taux moyen vaut ${moy} m/min`, true], [`Le sentier n'a fait que monter`, pentes.every(p => p > 0)]]),
    q: `Altitude (en m) d'une randonnée, ${T} en minutes :${valeurs(T, xs, 'alt.', y)}Coche tout ce qui est vrai.`, aide: `Sur chaque intervalle : (altitude à la fin − altitude au début) divisé par la durée.`,
    expl: `Taux successifs : ${pentes.map(n).join(' ; ')} m/min. Sur tout le trajet : ${moy} m/min.`, verif: () => pentes.every((p, i) => (y[i + 1] - y[i]) / 10 === p) && pr(tot, (pentes[0] + pentes[1] + pentes[2]) / 3) }; },
() => { const a = ent(-5, 6), k = sauf(-9, 9, 0), m = sauf(-4, 5, 0, 1);
  return { type: 'cadrans', d: [{ n: fp(a), min: -10, max: 10, v: 0 }], ok: [k], q: `Pour une fonction ${F}, on a trouvé, pour tout ${H} ≠ 0 :${bloc(`${fr(`${F}\u200a(${n(a)} + ${H}) − ${fv(a)}`, H)} = ${P([m, k], H)}`)}Que vaut ${fp(a)} ?`,
    aide: `Le nombre dérivé est la limite du taux d'accroissement quand ${H} tend vers 0.`, expl: `lim (${P([m, k], H)}) pour ${H} → 0 = ${n(k)}.`, verif: () => pr(val([m, k], 1e-7), k) }; },
() => { const sa = un([-1, 1]), sb = un([-1, 1]), x0 = un([-2, -1, 1, 2]), h = ent(1, 3), g = (s, v) => x => v + s * (x - x0) + .3 * (x - x0) ** 2, bon = g(sb, sa * h);
  return { ...choix(vignette(bon), [vignette(g(-sb, sa * h)), vignette(g(sb, -sa * h)), vignette(g(-sb, -sa * h))]), q: `Quel graphique montre une fonction avec ${fv(x0)} <b>${sa > 0 ? '&gt;' : '&lt;'} 0</b> et ${fp(x0)} <b>${sb > 0 ? '&gt;' : '&lt;'} 0</b> ?`,
    aide: `Regarde en ${X} = ${n(x0)} : la courbe est-elle au-dessus ou sous l'axe ? Y monte-t-elle ou y descend-elle ?`, expl: `En ${n(x0)}, le point doit être ${sa > 0 ? 'au-dessus' : 'en dessous'} de l'axe (signe de ${fv(x0)}) et la courbe doit ${sb > 0 ? 'monter' : 'descendre'} (signe de ${fp(x0)}).`,
    verif: () => Math.sign(bon(x0)) === sa && Math.sign(D(bon, x0)) === sb }; }
];

/* ---------- 2. Les formules ---------- */
const s2 = [
() => { const a = sauf(-4, 5, 0, 1), b = sauf(-6, 6, 0), c = sauf(-8, 8, 0), d = ent(2, 9), C = [a, b, c, d], bon = P(der(C));
  return { ...choix(bon, distincts(bon, [P([3 * a, 2 * b, c, d]), P([a, b, c]), P([3 * a, 2 * b, 0]), P([2 * a, b, c]), P([3 * a, 2 * b, c, 0])])), q: `Quelle est la dérivée de ${FX} = ${P(C)} ?`,
    aide: `On dérive terme à terme : (${X}<sup><i>n</i></sup>)′ = <i>n</i>${X}<sup><i>n</i>−1</sup>. La dérivée d'une constante est nulle.`, expl: `${FP} = ${bon}.`, verif: () => [-2, 0, 1.5].every(x => pr(D(fct(C), x), val(der(C), x), 1e-3)) }; },
() => { const a = sauf(-3, 4, 0), b = sauf(-5, 5, 0), c = sauf(-7, 7, 0), x0 = sauf(-3, 3, 0), C = [a, b, c], m = 2 * a * x0 + b;
  return { type: 'nombre', avant: `${fp(x0)} =`, ok: [m, 1], q: `${FX} = ${P(C)}. Calcule ${fp(x0)}.`, aide: `Dérive d'abord, puis remplace ${X} par ${n(x0)}. Pas l'inverse !`, expl: `${FP} = ${P(der(C))}, donc ${fp(x0)} = ${n(m)}.`, verif: () => pr(D(fct(C), x0), m) }; },
() => { const k = ent(2, 7), m = ent(2, 9), p = ent(3, 5), L = mel([
    [`${X}<sup>${p}</sup>`, `${p}${X}<sup>${p - 1}</sup>`, x => x ** p, x => p * x ** (p - 1)], [`${fr(k, X)}`, `−${fr(k, `${X}${S2}`)}`, x => k / x, x => -k / x / x],
    [`${k}√${X}`, `${fr(k, `2√${X}`)}`, x => k * Math.sqrt(x), x => k / 2 / Math.sqrt(x)], [`${m}${X} + ${k}`, `${m}`, x => m * x + k, () => m], [`${k}${X}${S2}`, `${2 * k}${X}`, x => k * x * x, x => 2 * k * x]]).slice(0, 4);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `Relie chaque fonction à sa dérivée.`, aide: `Repense au tableau des dérivées : puissance, inverse, racine carrée, fonction affine.`,
    expl: L.map(e => `(${e[0]})′ = ${e[1]}`).join('<br>'), verif: () => L.every(e => pr(D(e[2], 1.7), e[3](1.7))) }; },
() => { const cas = ent(0, 1), k = sauf(-12, 12, 0), r = ent(1, 5), x0 = cas ? r * r : sauf(-5, 5, 0), den = cas ? 2 * r : x0 * x0, num = cas ? k : -k, f = cas ? x => k * Math.sqrt(x) : x => k / x, c = ent(1, 9);
  return { type: 'nombre', avant: `${fp(x0)} =`, ok: [num, den], q: `${FX} = ${cas ? `${P([k], '')}√${X}` : fr(n(k), X)} + ${c}. Calcule ${fp(x0)} (une fraction est permise).`,
    aide: cas ? `La dérivée de √${X} est ${fr(1, `2√${X}`)}.` : `La dérivée de ${fr(1, X)} est −${fr(1, `${X}${S2}`)}.`,
    expl: cas ? `${FP} = ${fr(n(k), `2√${X}`)}, donc ${fp(x0)} = ${rat(num, den)}.` : `${FP} = ${fr(n(-k), `${X}${S2}`)}, donc ${fp(x0)} = ${rat(num, den)}.`, verif: () => pr(D(f, x0), num / den) }; },
() => { const k = ent(2, 9), m = ent(2, 5), L = mel([
    [`(${k})′ = ${k}`, false], [`(${k}${X})′ = ${k}`, true], [`(${X}<sup>${m + 1}</sup>)′ = ${m + 1}${X}<sup>${m}</sup>`, true], [`(${fr(1, X)})′ = ${fr(1, `${X}${S2}`)}`, false], [`(√${X})′ = ${fr(1, `2√${X}`)}`, true],
    [`(${k}${X}${S2} + ${m})′ = ${2 * k}${X} + ${m}`, false], [`(${X}${S2} − ${k}${X})′ = 2${X} − ${k}`, true], [`(${k}√${X})′ = ${fr(1, `2√${X}`)}`, false]]).slice(0, 4);
  if (L.every(e => e[1]) || L.every(e => !e[1])) return s2[4]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: L.map(e => ({ l: e[0], ok: e[1] ? 0 : 1 })), q: `Vrai ou faux ?`, aide: `Attention aux constantes : ajoutée, elle disparait ; multipliée, elle reste.`,
    expl: `(constante)′ = 0, (${fr(1, X)})′ = −${fr(1, `${X}${S2}`)}, et un facteur constant se conserve.`, verif: () => L.length === 4 && [3, 4, 5].every(x => pr(D(t => t ** (m + 1), x), (m + 1) * x ** m, 1e-2)) && pr(D(t => 1 / t, 2), -.25) }; },
() => { const a = sauf(-4, 5, 0), b = sauf(-5, 5, 0), c = sauf(-9, 9, 0), C = [a, b, 0, c];
  return { type: 'cadrans', d: [{ n: '<i>a</i>', min: -6, max: 6, v: 0 }, { n: '<i>b</i>', min: -6, max: 6, v: 0 }], ok: [a, b], live: v => `(<i>a</i>${X}<sup>3</sup> + <i>b</i>${X}${S2}${sg(c)})′ avec <i>a</i> = ${n(v[0])}, <i>b</i> = ${n(v[1])}`,
    q: `Trouve <i>a</i> et <i>b</i> pour que ${FX} = <i>a</i>${X}<sup>3</sup> + <i>b</i>${X}${S2}${sg(c)} ait pour dérivée <b>${P([3 * a, 2 * b, 0])}</b>.`, aide: `Dérive ${FX} avec <i>a</i> et <i>b</i>, puis compare les coefficients de ${X}${S2} et de ${X}.`,
    expl: `${FP} = 3<i>a</i>${X}${S2} + 2<i>b</i>${X}. Donc 3<i>a</i> = ${n(3 * a)} et 2<i>b</i> = ${n(2 * b)} : <i>a</i> = ${n(a)}, <i>b</i> = ${n(b)}.`, verif: () => [1, 2].every(x => pr(D(fct(C), x), 3 * a * x * x + 2 * b * x, 1e-3)) }; },
() => { const k = un([2, 4, 6, 8, 10]), c = sauf(-9, 9, 0), c2 = sauf(-9, 9, 0, c), m = k / 2;
  const L = [[P([m, 0, c]), true, x => m * x * x + c], [P([m, 0, c2]), true, x => m * x * x + c2], [P([k, 0, c]), false, x => k * x * x + c], [P([m, c, 0]), false, x => m * x * x + c * x], [`${n(k)}`, false, () => k]];
  return { ...multi(L.map(e => [`${FX} = ${e[0]}`, e[1]])), q: `Coche toutes les fonctions dont la dérivée est <b>${P([k, 0])}</b>.`, aide: `Dérive chaque proposition. Deux fonctions différentes peuvent avoir la même dérivée.`,
    expl: `(${P([m, 0, c])})′ = (${P([m, 0, c2])})′ = ${P([k, 0])} : la constante disparait à la dérivation.`, verif: () => L.every(e => e[1] === pr(D(e[2], 3), 3 * k, 1e-3)) }; },
() => { const a = un([-2, -1, 1, 2, 3]), x0 = sauf(-5, 5, 0), b = sauf(-7, 7, 0), k = 2 * a * x0 + b, c = sauf(-6, 6, 0);
  return { type: 'cadrans', d: [{ n: X, min: -6, max: 6, v: 0 }], ok: [x0], q: `${FX} = ${P([a, b, c])}. Pour quelle valeur de ${X} a-t-on <b>${FP} = ${n(k)}</b> ?`, aide: `Dérive ${F}, puis résous une équation du premier degré.`,
    expl: `${FP} = ${P([2 * a, b])}. ${P([2 * a, b])} = ${n(k)} donne ${X} = ${n(x0)}.`, verif: () => pr(D(fct([a, b, c]), x0), k) }; },
() => { const a = ent(2, 5), b = sauf(-9, 9, 0), x0 = ent(2, 4), C = [a, b, 0], m = 2 * a * x0 + b;
  return { type: 'ordre', lignes: [`${FX} = ${P(C)}`, `${FP} = ${a} · 2${X}${sg(b)}`, `${FP} = ${P(der(C))}`, `${fp(x0)} = ${2 * a} · ${x0}${sg(b)}`, `${fp(x0)} = ${n(m)}`], q: `Remets dans l'ordre le calcul du nombre dérivé en ${x0}.`,
    aide: `La fonction, sa dérivée avec les formules, la simplification, puis seulement le remplacement de ${X}.`, expl: `On dérive d'abord, on remplace ensuite : ${fp(x0)} = ${n(m)}.`, verif: () => pr(D(fct(C), x0), m) }; },
() => { const a = un([-1, 1]), p = ent(-2, 2), h = ent(-2, 2), m = 2 * a * .5, f = x => .5 * a * (x - p) ** 2 + h, d = x => a * (x - p);
  return { ...choix(vignette(d), [vignette(x => -a * (x - p)), vignette(x => a * (x - p - 2)), vignette(x => a * (x - p + 2))]), g: { f }, q: `Voici le graphique de ${F} (sommet ${pt(p, h)}). Quel est le graphique de sa dérivée ${F}\u200a′ ?`,
    aide: `Là où ${F} descend, ${F}\u200a′ est négative ; au sommet, ${F}\u200a′ est nulle.`, expl: `${F} a un ${a > 0 ? 'minimum' : 'maximum'} en ${X} = ${n(p)} : ${F}\u200a′ s'annule en ${n(p)} et est ${a > 0 ? 'négative puis positive' : 'positive puis négative'}. La dérivée d'un second degré est une droite.`,
    verif: () => [p - 1, p, p + 2].every(x => pr(D(f, x), d(x))) && m === a }; }
];

/* ---------- 3. Produit, quotient, composée ---------- */
const s3 = [
() => { const a = ent(2, 4), b = sauf(-4, 4, 0), c = ent(1, 6), u = `(${P([a, b])})`, v = `(${X}${S2} + ${c})`, C = [3 * a, 2 * b, a * c], bon = P(C);
  return { type: 'cadrans', d: [{ n: '<i>m</i>', min: -12, max: 12, v: 0 }, { n: '<i>p</i>', min: -12, max: 12, v: 0 }, { n: '<i>q</i>', min: 0, max: 24, v: 0 }], ok: C, live: w => `${FP} = ${P(w)}`, q: `${FX} = ${u}${v}. Règle <i>m</i>, <i>p</i> et <i>q</i> pour que ${FP} = <i>m</i>${X}${S2} + <i>p</i>${X} + <i>q</i>.`,
    aide: `(<i>uv</i>)′ = <i>u</i>′<i>v</i> + <i>uv</i>′. La dérivée d'un produit n'est pas le produit des dérivées.`, expl: `${a} · ${v} + ${u} · 2${X} = ${bon}.`, verif: () => [-1, 0, 2].every(x => pr(D(t => (a * t + b) * (t * t + c), x), val(C, x), 1e-3)) }; },
() => { const a = ent(1, 6), b = sauf(-6, 6, 0), d = sauf(-6, 6, 0), num = a * d - b, den = `(${P([1, d])})${S2}`;
  if (!num) return s3[1]();
  const bon = fr(n(num), den);
  return { ...choix(bon, distincts(bon, [fr(n(-num), den), `${a}`, fr(n(a * d + b), den), fr(n(num), P([1, d])), fr(n(a * d), den)])), q: `Quelle est la dérivée de ${FX} = ${fr(P([a, b]), P([1, d]))} ?`,
    aide: `(<i>u</i>/<i>v</i>)′ = (<i>u</i>′<i>v</i> − <i>uv</i>′)/<i>v</i>${S2} : l'ordre au numérateur compte.`, expl: `${fr(`${n(a)}(${P([1, d])}) − (${P([a, b])}) · 1`, den)} = ${bon}.`, verif: () => [1.3, 7.1].every(x => pr(D(t => (a * t + b) / (t + d), x), num / (x + d) ** 2, 1e-3)) }; },
() => { const a = un([-3, -2, 2, 3, 4]), b = sauf(-5, 5, 0), k = ent(3, 5), x0 = ent(-2, 2), u = a * x0 + b;
  if (Math.abs(u) > 3) return s3[2]();
  const v = k * u ** (k - 1) * a;
  return { type: 'nombre', avant: `${fp(x0)} =`, ok: [v, 1], q: `${FX} = (${P([a, b])})<sup>${k}</sup>. Calcule ${fp(x0)}.`, aide: `(<i>u</i><sup><i>n</i></sup>)′ = <i>n</i> <i>u</i><sup><i>n</i>−1</sup> · <i>u</i>′. N'oublie pas la dérivée de l'intérieur.`,
    expl: `${FP} = ${k}(${P([a, b])})<sup>${k - 1}</sup> · ${par(a)}, donc ${fp(x0)} = ${k} · ${par(u)}<sup>${k - 1}</sup> · ${par(a)} = ${n(v)}.`, verif: () => pr(D(t => (a * t + b) ** k, x0), v, 1e-3) }; },
() => { const a = ent(2, 7), b = ent(1, 9), k = ent(3, 6);
  const L = mel([[`${X}<sup>${k}</sup>(${P([a, b])})`, 0], [`${fr(P([1, b]), `${X}${S2} + ${a}`)}`, 1], [`(${X}${S2} + ${P([a, 0])})<sup>${k}</sup>`, 2], [`√(${P([a, b])})`, 2], [`(${X}${S2} + ${b}) · √${X}`, 0], [`${fr(`√${X}`, P([a, -b]))}`, 1]]).slice(0, 4);
  if (new Set(L.map(e => e[1])).size < 2) return s3[3]();
  return { type: 'bascule', opts: ['produit', 'quotient', 'composée'], rows: L.map(e => ({ l: e[0], ok: e[1] })), q: `Quelle formule faut-il utiliser <b>en premier</b> pour dériver chaque fonction ?`, aide: `Demande-toi quelle est la dernière opération que ferait ta calculatrice.`,
    expl: `Dernière opération : une multiplication (produit), une division (quotient), ou une fonction appliquée à une expression (composée).`, verif: () => L.length === 4 && L.every(e => e[1] >= 0) }; },
() => { const a = ent(2, 4), d = sauf(-5, 5, 0), c = ent(1, 7), C = [a, 2 * a * d, -c];
  return { type: 'ordre', lignes: [`<i>u</i> = ${P([a, 0, c])} &nbsp;et&nbsp; <i>v</i> = ${P([1, d])}`, `<i>u</i>′ = ${2 * a}${X} &nbsp;et&nbsp; <i>v</i>′ = 1`, `${FP} = ${fr(`${2 * a}${X}(${P([1, d])}) − (${P([a, 0, c])})`, `(${P([1, d])})${S2}`)}`, `${FP} = ${fr(`${P([2 * a, 2 * a * d, 0])} − ${P([a, 0, 0])} − ${c}`, `(${P([1, d])})${S2}`)}`, `${FP} = ${fr(P(C), `(${P([1, d])})${S2}`)}`],
    q: `Remets dans l'ordre la dérivée de ${FX} = ${fr(P([a, 0, c]), P([1, d]))}.`, aide: `On identifie <i>u</i> et <i>v</i>, puis leurs dérivées, puis on applique la formule, on distribue et on réduit.`,
    expl: `Résultat : ${fr(P(C), `(${P([1, d])})${S2}`)}.`, verif: () => [1.5, 6.5].every(x => pr(D(t => (a * t * t + c) / (t + d), x), val(C, x) / (x + d) ** 2, 1e-3)) }; },
() => { const a = sauf(-4, 5, 0, 1), b = sauf(-9, 9, 0), k = ent(3, 7);
  if (Math.abs(a * k) > 30) return s3[5]();
  return { type: 'cadrans', d: [{ n: '<i>m</i>', min: -30, max: 35, v: k }, { n: '<i>p</i>', min: 1, max: 8, v: 1 }], ok: [a * k, k - 1], live: v => `${FP} = ${n(v[0])} · (${P([a, b])})<sup>${n(v[1])}</sup>`,
    q: `${FX} = (${P([a, b])})<sup>${k}</sup>. Complète sa dérivée ${FP} = <i>m</i> · (${P([a, b])})<sup><i>p</i></sup>.`, aide: `L'exposant descend et diminue d'une unité ; on multiplie ensuite par la dérivée de ce qui est entre parenthèses.`,
    expl: `${FP} = ${k} · (${P([a, b])})<sup>${k - 1}</sup> · ${par(a)} = ${n(a * k)}(${P([a, b])})<sup>${k - 1}</sup>.`, verif: () => { const x = (1.1 - b) / a; return pr(D(t => (a * t + b) ** k, x), a * k * 1.1 ** (k - 1), 1e-2); } }; },
() => { const x0 = ent(1, 6), u = sauf(-5, 6, 0), v = un([-3, -2, 2, 3, 4]), du = sauf(-5, 5, 0), dv = sauf(-5, 5, 0), S = du + dv, Pr = du * v + u * dv, Q = du * v - u * dv;
  const R = [n(S), n(Pr), rat(Q, v * v)];
  if (new Set(R).size < 3) return s3[6]();
  return { type: 'paires', L: [`(<i>u</i> + <i>v</i>)′(${x0})`, `(<i>uv</i>)′(${x0})`, `(<i>u</i>/<i>v</i>)′(${x0})`], R, q: `On connait :<table class="val-t"><tr><th></th><th><i>u</i></th><th><i>u</i>′</th><th><i>v</i></th><th><i>v</i>′</th></tr><tr><th>en ${x0}</th><td>${n(u)}</td><td>${n(du)}</td><td>${n(v)}</td><td>${n(dv)}</td></tr></table>Relie chaque nombre dérivé à sa valeur.`,
    aide: `Somme : on additionne les dérivées. Produit : <i>u</i>′<i>v</i> + <i>uv</i>′. Quotient : (<i>u</i>′<i>v</i> − <i>uv</i>′)/<i>v</i>${S2}.`, expl: `Somme : ${n(S)}. Produit : ${par(du)} · ${par(v)} + ${par(u)} · ${par(dv)} = ${n(Pr)}. Quotient : ${fr(n(Q), v * v)} = ${rat(Q, v * v)}.`,
    verif: () => { const U = t => u + du * (t - x0), V = t => v + dv * (t - x0); return pr(D(t => U(t) + V(t), x0), S) && pr(D(t => U(t) * V(t), x0), Pr) && pr(D(t => U(t) / V(t), x0), Q / v / v, 1e-3); } }; },
() => { const a = ent(2, 6), b = ent(1, 8), k = ent(3, 6), err = ent(0, 2), N = q => `${n(q)}`;
  const L = [`${FX} = (${a}${X}${S2} + ${b})<sup>${k}</sup> &nbsp;: on pose <i>u</i> = ${a}${X}${S2} + ${b}`, `<i>u</i>′ = ${err === 0 ? `${2 * a}${X} + ${b}` : `${2 * a}${X}`}`, `${FP} = ${k} <i>u</i><sup>${err === 1 ? k : k - 1}</sup> · <i>u</i>′`], p = err === 1 ? k : k - 1;
  L.push(`${FP} = ${N(err === 2 ? k + 2 * a : k * 2 * a)}${X}${err === 0 ? ` + ${k * b}` : ''} · <i>u</i><sup>${p}</sup>`);
  if (err === 0) L[3] = `${FP} = ${k}(${2 * a}${X} + ${b}) · <i>u</i><sup>${p}</sup>`;
  const k3 = err === 0 ? 1 : err === 1 ? 2 : 3;
  return { type: 'choix', opts: L.map((l, i) => `ligne ${i + 1}`), ok: k3, q: `Un élève dérive une fonction. Il fait <b>une</b> erreur puis continue logiquement. Quelle ligne est la première fausse ?<br>${L.map((l, i) => `${i + 1}) ${l}`).join('<br>')}`,
    aide: `Vérifie la dérivée de <i>u</i> (que devient la constante ?), puis l'exposant de la formule, puis les multiplications.`,
    expl: [`<i>u</i>′ = ${2 * a}${X} : la dérivée de la constante ${b} est nulle.`, `L'exposant doit diminuer : ${k} <i>u</i><sup>${k - 1}</sup> · <i>u</i>′.`, `${k} · ${2 * a}${X} = ${k * 2 * a}${X} : on multiplie, on n'additionne pas.`][err], verif: () => pr(D(t => (a * t * t + b) ** k, 1) / (a + b) ** (k - 1), 2 * a * k, 1e-2) && k3 === err + 1 }; },
() => { const a = ent(1, 6) * 2, b = ent(1, 9), c = ent(2, 7), m = a / 2, f = x => Math.sqrt(a * x + b), x0 = 1;
  return { ...multi([[`${FP} = ${fr(n(m), `√(${P([a, b])})`)}`, true], [`${FP} = ${fr(n(a), `2√(${P([a, b])})`)}`, true], [`${FP} = ${fr(1, `2√(${P([a, b])})`)}`, false], [`${FP} = ${fr(1, `2√${a}`)}`, false], [`${FP} est positive pour tout ${X} &gt; ${rat(-b, a)}`, true]].filter((e, i) => i !== c % 2)),
    q: `${FX} = √(${P([a, b])}). Coche tout ce qui est vrai.`, aide: `(√<i>u</i>)′ = ${fr('<i>u</i>′', '2√<i>u</i>')}. Deux écritures différentes peuvent être égales.`,
    expl: `${FP} = ${fr(n(a), `2√(${P([a, b])})`)} = ${fr(n(m), `√(${P([a, b])})`)}, toujours positive sur son domaine de dérivabilité.`, verif: () => pr(D(f, x0), m / Math.sqrt(a + b)) && D(f, x0 + 2) > 0 }; },
() => { const x0 = ent(1, 6), u = sauf(-6, 6, 0), v = un([-3, -2, -1, 1, 2, 3]), du = sauf(-5, 5, 0), dv = sauf(-5, 5, 0), num = du * v - u * dv;
  return { type: 'nombre', avant: `(<i>u</i>/<i>v</i>)′(${x0}) =`, ok: [num, v * v], q: `On sait que <i>u</i>(${x0}) = ${n(u)}, <i>u</i>′(${x0}) = ${n(du)}, <i>v</i>(${x0}) = ${n(v)} et <i>v</i>′(${x0}) = ${n(dv)}. Calcule la dérivée du quotient en ${x0} (fraction permise).`,
    aide: `(<i>u</i>/<i>v</i>)′ = (<i>u</i>′<i>v</i> − <i>uv</i>′)/<i>v</i>${S2}.`, expl: `${fr(`${par(du)} · ${par(v)} − ${par(u)} · ${par(dv)}`, `${par(v)}${S2}`)} = ${rat(num, v * v)}.`, verif: () => pr(D(t => (u + du * (t - x0)) / (v + dv * (t - x0)), x0), num / v / v, 1e-3) }; }
];

/* ---------- 4. Tangentes ---------- */
const s4 = [
() => { const a = sauf(-3, 3, 0), b = sauf(-4, 4, 0), c = sauf(-6, 6, 0), x0 = sauf(-3, 3, 0), C = [a, b, c], y0 = val(C, x0), m = 2 * a * x0 + b, p = y0 - m * x0;
  const bon = droite(m, p);
  return { ...choix(bon, distincts(bon, [droite(m, y0), droite(y0, m), droite(m, y0 + m * x0), droite(m, c + 1), droite(m + b, p), droite(m, p + 2), droite(m + 1, y0), droite(m, p - 3)])), q: `Quelle est l'équation de la tangente à la courbe ${Y} = ${P(C)} au point d'abscisse ${n(x0)} ?`,
    aide: `${Y} = ${F}\u200a′(<i>a</i>)(${X} − <i>a</i>) + ${F}\u200a(<i>a</i>).`, expl: `${fv(x0)} = ${n(y0)}, ${fp(x0)} = ${n(m)} : ${Y} = ${n(m)}(${X}${sg(-x0)})${sg(y0)}, soit ${bon}.`, verif: () => pr(m * x0 + p, val(C, x0)) && pr(D(fct(C), x0), m) }; },
() => { const x0 = sauf(-3, 3, 0), a = sauf(-2, 3, 0), c = sauf(-7, 7, 0), b = ent(-4, 4), C = [a, b, c], y0 = val(C, x0), m = 2 * a * x0 + b, p = y0 - m * x0;
  return { type: 'cadrans', d: [{ n: '<i>p</i>', min: -40, max: 40, v: p ? 0 : 1 }], ok: [p], q: `La tangente à la courbe de ${FX} = ${P(C)} au point d'abscisse ${n(x0)} s'écrit ${Y} = <i>m</i>${X} + <i>p</i>. Que vaut <i>p</i> ?`,
    aide: `Calcule la pente ${fp(x0)}, puis impose que la droite passe par le point de la courbe.`, expl: `<i>m</i> = ${n(m)} et ${fv(x0)} = ${n(y0)}. <i>p</i> = ${n(y0)} − ${par(m)} · ${par(x0)} = ${n(p)}.`, verif: () => pr(D(fct(C), x0) * x0 + p, y0) }; },
() => { const a = un([-2, -1, 1, 2]), x0 = sauf(-4, 4, 0), y0 = sauf(-8, 8, 0), C = [a, -2 * a * x0, a * x0 * x0 + y0];
  return { type: 'cadrans', d: [{ n: X, min: -6, max: 6, v: 0 }, { n: Y, min: -9, max: 9, v: 0 }], ok: [x0, y0], q: `En quel point la courbe de ${FX} = ${P(C)} a-t-elle une tangente <b>horizontale</b> ?`,
    aide: `Une tangente horizontale a une pente nulle : résous ${FP} = 0, puis calcule l'image.`, expl: `${FP} = ${P(der(C))} = 0 pour ${X} = ${n(x0)}. ${fv(x0)} = ${n(y0)} : point ${pt(x0, y0)}.`, verif: () => pr(D(fct(C), x0), 0) && val(C, x0) === y0 }; },
() => { const a = un([-2, -1, 1, 2, 3]), b = ent(-5, 5), c = ent(-6, 6), x0 = sauf(-4, 4, 0), m = 2 * a * x0 + b, q = sauf(-9, 9, 0, c);
  if (!m) return s4[3]();
  return { type: 'nombre', avant: `${X} =`, ok: [x0, 1], q: `En quelle abscisse la tangente à la courbe ${Y} = ${P([a, b, c])} est-elle <b>parallèle</b> à la droite ${droite(m, q)} ?`,
    aide: `Deux droites parallèles ont la même pente. La pente de la tangente est ${FP}.`, expl: `${P([2 * a, b])} = ${n(m)} donne ${X} = ${n(x0)}.`, verif: () => pr(D(fct([a, b, c]), x0), m) }; },
() => { const x0 = ent(2, 5), c = sauf(1, 9, x0 ** 3), y0 = x0 ** 3 - c, m = 3 * x0 * x0;
  return { type: 'ordre', lignes: [`${fv(x0)} = ${n(y0)}`, `${FP} = 3${X}${S2}`, `${fp(x0)} = ${m}`, `${Y} = ${m}(${X} − ${x0})${sg(y0)}`, `${droite(m, y0 - m * x0)}`], q: `Tangente à la courbe de ${FX} = ${X}<sup>3</sup> − ${c} au point d'abscisse ${x0} : remets les étapes dans l'ordre (on commence par le point).`,
    aide: `Le point, la dérivée, la pente, la formule ${Y} = ${F}\u200a′(<i>a</i>)(${X} − <i>a</i>) + ${F}\u200a(<i>a</i>), puis la réduction.`, expl: `Point ${pt(x0, y0)}, pente ${m} : ${droite(m, y0 - m * x0)}.`, verif: () => pr(D(t => t ** 3 - c, x0), m, 1e-3) && m * x0 + (y0 - m * x0) === y0 }; },
() => { const a = un([1, 2, -1, -2]), L = mel([-3, -2, -1, 1, 2, 3]).slice(0, 3), c = sauf(-5, 5, 0), C = [a, 0, c], T = x => droite(2 * a * x, c - a * x * x);
  return { type: 'paires', L: L.map(x => `abscisse ${n(x)}`), R: L.map(T), q: `Courbe ${Y} = ${P(C)}. Relie chaque point de tangence à sa tangente.`, aide: `La pente de la tangente au point d'abscisse <i>a</i> vaut ${fp(0).replace('(0)', '(<i>a</i>)')} = ${n(2 * a)}<i>a</i>.`,
    expl: L.map(x => `en ${n(x)} : ${T(x)}`).join('<br>'), verif: () => L.every(x => pr(D(fct(C), x), 2 * a * x) && 2 * a * x * x + c - a * x * x === val(C, x)) }; },
() => { const a = un([-.5, .5]), x0 = un([-2, -1, 1, 2]), y0 = ent(-2, 2), m = un([-2, -1, 1, 2]), p = y0 - m * x0, f = x => a * (x - x0) ** 2 + m * (x - x0) + y0, bon = droite(m, p);
  return { ...choix(bon, distincts(bon, [droite(-m, y0 + m * x0), droite(m, y0), droite(m, -p + 1), droite(p || 3, m), droite(m * 2, y0 - 2 * m * x0)])), g: { f, points: [[x0, y0]] }, fin: { f, droites: [[m, p]], points: [[x0, y0]] },
    q: `Voici la courbe de ${F}. On sait que ${fp(x0)} = ${n(m)}. Quelle est l'équation de la tangente au point marqué ${pt(x0, y0)} ?`, aide: `Pente connue, point connu : la droite doit passer par ${pt(x0, y0)}.`,
    expl: `${Y} = ${n(m)}(${X}${sg(-x0)})${sg(y0)}, soit ${bon}.`, verif: () => pr(D(f, x0), m) && m * x0 + p === y0 }; },
() => { const [a, b] = deuxRacines(), k = un([-1, 1]), C = cubique(a, b, k, ent(-5, 5)), L = mel([a, b, a - ent(1, 2), (a + b) / 2, b + ent(1, 2)]).slice(0, 4), si = x => { const v = val(der(C), x); return v > 0 ? 0 : v < 0 ? 1 : 2; };
  if (new Set(L.map(si)).size < 2) return s4[7]();
  return { type: 'bascule', opts: ['monte', 'descend', 'horizontale'], rows: L.map(x => ({ l: `tangente en ${X} = ${n(x)}`, ok: si(x) })), q: `${FX} = ${P(C)}. Comment est la tangente en chacun de ces points (lue de gauche à droite) ?`, aide: `Calcule ${FP} une fois, puis regarde son signe en chaque abscisse.`,
    expl: `${FP} = ${P(der(C))}. Valeurs : ${L.map(x => `${fp(x)} = ${n(val(der(C), x))}`).join(' ; ')}.`, verif: () => L.every(x => { const v = D(fct(C), x); return si(x) === (Math.abs(v) < 1e-5 ? 2 : v > 0 ? 0 : 1); }) }; },
() => { const x0 = un([1, 2, -1, -2, 3]), k = ent(1, 6) * x0 * x0, y0 = k / x0, m = -k / x0 / x0, p = y0 - m * x0;
  return { ...multi([[`Le point de tangence est ${pt(x0, y0)}`, true], [`La pente de la tangente est ${n(m)}`, true], [`La pente de la tangente est ${n(-m)}`, false], [`La tangente coupe l'axe ${Y} en ${n(p)}`, true], [`La tangente passe par l'origine`, false]]),
    q: `Tangente à l'hyperbole ${Y} = ${fr(n(k), X)} au point d'abscisse ${n(x0)}. Coche tout ce qui est vrai.`, aide: `La dérivée de ${fr(n(k), X)} est ${fr(n(-k), `${X}${S2}`)}.`,
    expl: `Point ${pt(x0, y0)}, pente ${n(m)} : ${droite(m, p)}.`, verif: () => pr(D(t => k / t, x0), m, 1e-3) && p !== 0 && pr(m * x0 + p, k / x0) }; },
() => { const r = ent(3, 9), x0 = r * r, h = un([1, 2, 3, -1, -2]), v = r + h / (2 * r);
  return { type: 'nombre', ok: [2 * r * r + h, 2 * r], q: `Près de ${X} = ${x0}, la courbe de √${X} est presque confondue avec sa tangente. Utilise la tangente en ${x0} pour estimer <b>√${x0 + h}</b> (donne une fraction exacte).`,
    aide: `Écris la tangente à ${Y} = √${X} en ${x0}, puis remplace ${X} par ${x0 + h}.`, expl: `${Y} = ${r} + ${fr(`${X} − ${x0}`, 2 * r)}. En ${X} = ${x0 + h} : ${r}${h < 0 ? ' − ' : ' + '}${fr(Math.abs(h), 2 * r)} = ${rat(2 * r * r + h, 2 * r)}.`,
    verif: () => pr(r + D(Math.sqrt, x0) * h, v) && Math.abs(v - Math.sqrt(x0 + h)) < .1 }; }
];

/* ---------- 5. Variations et extremums ---------- */
const s5 = [
() => { const [a, b] = deuxRacines(), k = un([-2, -1, 1, 2]), C = cubique(a, b, k, ent(-5, 5)), s = k > 0 ? '+' : '−', o = k > 0 ? '−' : '+', f1 = k > 0 ? '↗' : '↘', f2 = k > 0 ? '↘' : '↗';
  return { type: 'tableau', tete: [X, n(a), `]${n(a)} ; ${n(b)}[`, n(b), `après ${n(b)}`], opts: ['+', '−', '0', '↗', '↘'], lignes: [{ l: FP, c: [null, null, null, null] }, { l: FX, c: [n(val(C, a)), null, n(val(C, b)), null] }], ok: ['0', o, '0', s, f2, f1],
    q: `${FX} = ${P(C)}. Complète la partie du tableau de signes et de variations à partir de ${n(a)}.`, aide: `Factorise : ${FP} = ${n(3 * k)}${fac(a)}${fac(b)}. Un second degré a le signe de <i>a</i> à l'extérieur des racines.`,
    expl: `${FP} = ${P(der(C))} s'annule en ${n(a)} et ${n(b)} ; signe ${o} entre les racines, ${s} à l'extérieur.`, verif: () => pr(D(fct(C), a), 0) && pr(D(fct(C), b), 0) && (D(fct(C), (a + b) / 2) > 0 ? '+' : '−') === o && (D(fct(C), b + 1) > 0 ? '+' : '−') === s }; },
() => { const [a, b] = deuxRacines(), k = un([-1, 1]), C = cubique(a, b, k, ent(-6, 6)), pos = Math.random() < .5, int = k > 0 === pos, ok = [int, false, !int, false, int];
  return { type: 'zones', pts: [a, b], ok, q: `${FX} = ${P(C)}. Sélectionne l'ensemble des ${X} pour lesquels <b>${FP} ${pos ? '&gt;' : '&lt;'} 0</b>.`, aide: `Calcule ${FP}, cherche ses racines, puis fais un tableau de signes.`,
    expl: `${FP} = ${n(3 * k)}${fac(a)}${fac(b)}. ${F} est ${pos ? 'croissante' : 'décroissante'} ${int ? 'à l\'extérieur des racines' : 'entre les racines'}.`,
    verif: () => [a - 1, a, (a + b) / 2, b, b + 1].every((x, i) => { const v = D(fct(C), x); return ok[i] === (i % 2 ? false : pos ? v > 0 : v < 0); }) }; },
() => { const [a, b] = deuxRacines(), k = un([-2, -1, 1, 2]), C = cubique(a, b, k, ent(-9, 9)), max = Math.random() < .5, r = (k > 0) === max ? a : b;
  return { type: 'nombre', avant: `${X} =`, ok: [r, 1], q: `${FX} = ${P(C)}. En quelle abscisse ${F} admet-elle un <b>${max ? 'maximum' : 'minimum'}</b> local ?`,
    aide: `Résous ${FP} = 0, puis regarde comment le signe de ${FP} change en chaque racine.`, expl: `${FP} = ${P(der(C))}, racines ${n(a)} et ${n(b)}. ${F} a un ${max ? 'maximum' : 'minimum'} en ${X} = ${n(r)}.`,
    verif: () => { const f = fct(C); return max ? f(r) > f(r - .1) && f(r) > f(r + .1) : f(r) < f(r - .1) && f(r) < f(r + .1); } }; },
() => { const [a, b] = deuxRacines(), k = un([-1, 1]), d = x => k * .5 * (x - a) * (x - b), si = x => d(x) > 0 ? 0 : 1, L = [[`sur ]${MI} ; ${n(a)}[`, a - 1], [`sur ]${n(a)} ; ${n(b)}[`, (a + b) / 2], [`sur ]${n(b)} ; ${PI}[`, b + 1]];
  return { type: 'bascule', opts: ['croissante', 'décroissante'], g: { f: d }, rows: L.map(e => ({ l: e[0], ok: si(e[1]) })), q: `Attention : voici le graphique de la <b>dérivée</b> ${F}\u200a′ (zéros ${n(a)} et ${n(b)}). Comment varie ${F} ?`,
    aide: `Ne lis pas la pente de cette courbe : regarde seulement si elle est au-dessus ou en dessous de l'axe.`, expl: `Là où ${F}\u200a′ est positive, ${F} croit ; là où ${F}\u200a′ est négative, ${F} décroit.`,
    verif: () => L.every(e => si(e[1]) === ((k * ((e[1] - a) * (e[1] - b)) > 0) ? 0 : 1)) }; },
() => { const p = ent(-2, 2), h = ent(-3, 3), s = un([-1, 1]), f = x => h + s * ((x - p) ** 3 / 6 - 2 * (x - p)), a = p - 2, b = p + 2;
  return { ...multi([[`${F}\u200a′(${n(a)}) = 0`, true], [`${F}\u200a′(${n(b)}) = 0`, true], [`${F}\u200a′(${n(p)}) = 0`, false], [`${F}\u200a′(${n(p)}) ${s > 0 ? '&lt;' : '&gt;'} 0`, true], [`${F}\u200a′ est positive sur tout ]${n(a)} ; ${n(b)}[`, s < 0]]), g: { f, fen: [-6, 6, -7, 7] },
    q: `Le graphique de ${F} a un sommet de bosse et un fond de creux en ${X} = ${n(a)} et ${X} = ${n(b)}. Coche tout ce qui est vrai.`, aide: `Aux extremums, la tangente est horizontale. Entre les deux, regarde si la courbe monte ou descend.`,
    expl: `${F}\u200a′ s'annule en ${n(a)} et ${n(b)}. Entre les deux, ${F} est ${s > 0 ? 'décroissante : la dérivée y est négative' : 'croissante : la dérivée y est positive'}.`, verif: () => pr(D(f, a), 0) && pr(D(f, b), 0) && Math.sign(D(f, p)) === -s }; },
() => { const [a, b] = deuxRacines(), k = un([-1, 1]), m = (a + b) / 2, h = (b - a) / 2, c = 2 / h ** 3 * k, f = x => c * ((x - m) ** 3 / 3 - h * h * (x - m)), d = x => k * .7 * (x - a) * (x - b);
  return { ...choix(vignette(d), [vignette(x => -d(x)), vignette(x => k * .7 * (x + a) * (x + b) + 1), vignette(x => k * (x - m))]), g: { f }, q: `Voici ${F}, avec ses extremums en ${X} = ${n(a)} et en ${X} = ${n(b)}. Quel graphique peut être celui de ${F}\u200a′ ?`,
    aide: `${F}\u200a′ doit s'annuler aux abscisses des extremums et avoir le bon signe entre les deux.`, expl: `${F}\u200a′ s'annule en ${n(a)} et ${n(b)}, et est ${k > 0 ? 'négative' : 'positive'} entre les deux.`,
    verif: () => pr(D(f, a), 0) && pr(D(f, b), 0) && Math.sign(D(f, m)) === Math.sign(d(m)) }; },
() => { const [a, b] = mel([-4, -3, -2, -1, 1, 2, 3, 4, 5]).slice(0, 2), k = ent(1, 5), s = un([-1, 1]), mx = s < 0;
  const bon = `${mx ? 'un maximum' : 'un minimum'} en ${n(b)} seulement`;
  return { ...choix(bon, [`${mx ? 'un minimum' : 'un maximum'} en ${n(b)} seulement`, `un extremum en ${n(a)} et un en ${n(b)}`, `${mx ? 'un maximum' : 'un minimum'} en ${n(a)} seulement`]),
    q: `Une fonction ${F} a pour dérivée ${FP} = ${s < 0 ? '−' : ''}${k > 1 ? k : ''}${fac(a)}${S2}${fac(b)}. Quels sont ses extremums ?`, aide: `Un zéro de la dérivée ne suffit pas : il faut que ${FP} <b>change de signe</b>. Que fait un carré ?`,
    expl: `${fac(a)}${S2} ne change pas de signe : pas d'extremum en ${n(a)}. En ${n(b)}, ${FP} passe du ${mx ? '+ au −' : '− au +'} : ${bon.replace(' seulement', '')}.`,
    verif: () => { const d = x => s * k * (x - a) ** 2 * (x - b); return d(a - .1) * d(a + .1) > 0 && d(b - .1) * d(b + .1) < 0 && (d(b - .1) > 0) === mx; } }; },
() => { const [a, b] = deuxRacines(), k = un([-2, -1, 1, 2]), C = cubique(a, b, k, ent(-9, 9)), mx = k > 0 ? a : b, mn = k > 0 ? b : a;
  return { type: 'cadrans', d: [{ n: 'max en', min: -6, max: 6, v: 0 }, { n: 'min en', min: -6, max: 6, v: 0 }], ok: [mx, mn], q: `${FX} = ${P(C)}. Règle les abscisses du maximum et du minimum locaux.`,
    aide: `Les deux abscisses sont les racines de ${FP}. Le signe de <i>a</i> te dit dans quel ordre elles viennent.`, expl: `Racines de ${P(der(C))} : ${n(a)} et ${n(b)}. Maximum en ${n(mx)}, minimum en ${n(mn)}.`,
    verif: () => { const f = fct(C); return f(mx) > f(mx + .1) && f(mx) > f(mx - .1) && f(mn) < f(mn + .1) && f(mn) < f(mn - .1); } }; },
() => { const [a, b] = deuxRacines(), k = un([1, 2]), C = cubique(a, b, k);
  return { type: 'ordre', lignes: [`dériver : ${FP} = ${P(der(C))}`, `résoudre ${FP} = 0 : ${X} = ${n(a)} ou ${X} = ${n(b)}`, `étudier le signe de ${FP}`, `conclure : maximum en ${n(a)}, minimum en ${n(b)}`], q: `On cherche les extremums de ${FX} = ${P(C)}. Remets la démarche dans l'ordre.`,
    aide: `On ne peut conclure qu'après avoir vu les changements de signe.`, expl: `Dériver, annuler la dérivée, faire le tableau de signes, conclure.`, verif: () => pr(D(fct(C), a), 0) && pr(D(fct(C), b), 0) && fct(C)(a) > fct(C)(b) }; },
() => { const a = sauf(-4, 4, 0), k = ent(1, 4), K = k > 1 ? k : '', L = [
    [`${K}${fac(a)}`, `un minimum en ${n(a)}`, x => k * (x - a)], [`−${K}${fac(a)}`, `un maximum en ${n(a)}`, x => -k * (x - a)], [`${K}${fac(a)}${S2}`, `tangente horizontale en ${n(a)}, sans extremum`, x => k * (x - a) ** 2], [`${K}${fac(a)}${S2} + 1`, `aucune tangente horizontale`, x => k * (x - a) ** 2 + 1]];
  return { type: 'paires', L: L.map(e => `${FP} = ${e[0]}`), R: L.map(e => e[1]), q: `Relie chaque dérivée à ce qu'elle dit de ${F}.`, aide: `Cherche d'abord si ${FP} s'annule, puis si elle change de signe (et dans quel sens).`,
    expl: `Passage de − à + : minimum. De + à − : maximum. Zéro sans changement de signe : simple palier.`, verif: () => L[0][2](a - 1) < 0 && L[1][2](a - 1) > 0 && L[2][2](a - 1) > 0 && L[3][2](a) > 0 }; }
];

/* ---------- 6. Concavité et optimisation ---------- */
const s6 = [
() => { const x0 = sauf(-5, 5, 0), a = un([-2, -1, 1, 2]), b = -3 * a * x0, c = sauf(-9, 9, 0), d = sauf(-9, 9, 0), C = [a, b, c, d];
  return { type: 'nombre', avant: `${X} =`, ok: [x0, 1], q: `En quelle abscisse le graphique de ${FX} = ${P(C)} a-t-il un <b>point d'inflexion</b> ?`, aide: `La concavité change là où la dérivée seconde change de signe.`,
    expl: `<i>f</i>\u200a″(${X}) = ${P([6 * a, 2 * b])}, qui s'annule et change de signe en ${X} = ${n(x0)}.`, verif: () => D2(fct(C), x0 - .5) * D2(fct(C), x0 + .5) < 0 && pr(D2(fct(C), x0), 0, 1e-2) }; },
() => { const p = un([-1, 0, 1]), s = un([-1, 1]), f = x => s * ((x - p) ** 3 / 9 - (x - p)), L = [['A', p - ent(1, 3)], ['B', p + ent(1, 3)], ['C', p + un([-2.5, 2.5])]].filter((e, i, l) => l.findIndex(o => o[1] === e[1]) === i), si = x => D2(f, x) > 0 ? 0 : 1;
  return { type: 'bascule', opts: ['vers le haut', 'vers le bas'], g: { f, points: L.map(e => [e[1], f(e[1])]), noms: L.map(e => [e[1], f(e[1]), e[0]]) }, rows: L.map(e => ({ l: `en ${e[0]} (abscisse ${n(e[1])})`, ok: si(e[1]) })),
    q: `Le point d'inflexion de cette courbe a pour abscisse ${n(p)}. Vers où est tournée la concavité en chaque point ?`, aide: `Vers le haut, la courbe ressemble à une cuvette ∪ et passe au-dessus de ses tangentes ; vers le bas, à un dôme ∩.`,
    expl: `${s > 0 ? 'À gauche' : 'À droite'} de ${n(p)} : ∩. ${s > 0 ? 'À droite' : 'À gauche'} : ∪.`, verif: () => L.every(e => si(e[1]) === (s * (e[1] - p) > 0 ? 0 : 1)) }; },
() => { const x0 = ent(5, 30), L = 4 * x0, q = un(PRENOMS);
  return { type: 'nombre', avant: `${X} =`, ok: [x0, 1], apres: 'm', q: `${q} installe un bivouac rectangulaire contre une paroi rocheuse : ${L} m de cordon pour <b>trois</b> côtés (la paroi fait le quatrième). Les deux côtés perpendiculaires à la paroi mesurent ${X}. Quelle valeur de ${X} donne l'aire maximale ?`,
    aide: `Le troisième côté mesure ${L} − 2${X}. Écris l'aire en fonction de ${X}, puis dérive.`, expl: `<i>A</i>(${X}) = ${X}(${L} − 2${X}), <i>A</i>′(${X}) = ${L} − 4${X} = 0 pour ${X} = ${x0} (maximum car <i>A</i>′ passe de + à −).`,
    verif: () => { const A = x => x * (L - 2 * x); return A(x0) > A(x0 - .5) && A(x0) > A(x0 + .5); } }; },
() => { const x0 = ent(2, 14), L = 6 * x0;
  return { type: 'nombre', avant: `${X} =`, ok: [x0, 1], apres: 'cm', q: `Dans une feuille carrée de ${L} cm de côté, on découpe un carré de côté ${X} à chaque coin, puis on plie pour faire une boite sans couvercle. Pour quelle valeur de ${X} le volume est-il maximal ?`,
    aide: `<i>V</i>(${X}) = ${X}(${L} − 2${X})${S2}, avec 0 &lt; ${X} &lt; ${L / 2}. Dérive comme un produit.`, expl: `<i>V</i>′(${X}) = (${L} − 2${X})(${L} − 6${X}). Dans le domaine, le maximum est atteint en ${X} = ${x0}.`,
    verif: () => { const V = x => x * (L - 2 * x) ** 2; return V(x0) > V(x0 - .1) && V(x0) > V(x0 + .1) && pr(D(V, x0), 0, 1e-2); } }; },
() => { const P0 = ent(8, 40) * 2, h = P0 / 2, bon = `<i>A</i>(${X}) = ${X}(${h} − ${X})`, q = un(PRENOMS);
  return { ...choix(bon, [`<i>A</i>(${X}) = ${X}(${P0} − ${X})`, `<i>A</i>(${X}) = ${X}(${P0} − 2${X})`, `<i>A</i>(${X}) = 2${X} + 2(${h} − ${X})`]), q: `${q} dispose de ${P0} m de clôture pour entourer entièrement un potager rectangulaire de largeur ${X}. Quelle fonction faut-il maximiser pour avoir la plus grande aire ?`,
    aide: `Exprime d'abord la longueur à partir du périmètre : 2 longueurs + 2 largeurs = ${P0}.`, expl: `Longueur : ${h} − ${X}. Aire : ${bon}.`, verif: () => 2 * 3 + 2 * (h - 3) === P0 }; },
() => { const x0 = ent(10, 60), k = un([1, 2, 3]), b = 2 * k * x0, c = ent(1, 9) * 50, obj = un(['gourdes', 'lampes frontales', 'piolets', 'bonnets', 'cartes du massif']);
  return { type: 'cadrans', d: [{ n: X, min: 0, max: 70, v: 0 }], ok: [x0], q: `Le bénéfice (en €) du refuge pour ${X} ${obj} vendus est <i>B</i>(${X}) = ${P([-k, b, -c])}. Pour quel nombre de ventes est-il maximal ?`,
    aide: `Au maximum, la dérivée s'annule en changeant de signe.`, expl: `<i>B</i>′(${X}) = ${P([-2 * k, b])} = 0 pour ${X} = ${x0}.`, verif: () => val([-k, b, -c], x0) > val([-k, b, -c], x0 + 1) && val([-k, b, -c], x0) > val([-k, b, -c], x0 - 1) }; },
() => { const s = ent(10, 60), p = un(['produit', 'produit']);
  return { type: 'ordre', lignes: [`choisir l'inconnue ${X} et son domaine : ]0 ; ${s}[`, `écrire la grandeur : <i>P</i>(${X}) = ${X}(${s} − ${X})`, `dériver : <i>P</i>′(${X}) = ${s} − 2${X}`, `tableau de signes : <i>P</i>′ passe de + à − en ${n(s / 2)}`, `conclure : les deux nombres valent ${n(s / 2)}`], q: `Deux nombres positifs ont pour somme ${s}. On cherche le ${p} le plus grand. Remets la démarche dans l'ordre.`,
    aide: `Inconnue, fonction, dérivée, signe, réponse à la question posée.`, expl: `Le produit est maximal quand les deux nombres sont égaux à ${n(s / 2)}.`, verif: () => pr(D(x => x * (s - x), s / 2), 0) }; },
() => { const x0 = un([-3, -2, -1, 1, 2, 3]), a = un([-2, -1, 1, 2]), b = -3 * a * x0, c = sauf(-9, 9, 0), C = [a, b, c, 0], h = a > 0;
  return { ...multi([[`<i>f</i>\u200a″(${X}) = ${P([6 * a, 2 * b])}`, true], [`Concavité vers le haut sur ]${n(x0)} ; ${PI}[`, h], [`Concavité vers le bas sur ]${n(x0)} ; ${PI}[`, !h], [`Il y a un point d'inflexion en ${X} = ${n(x0)}`, true], [`<i>f</i> a un extremum en ${X} = ${n(x0)}`, false]]),
    q: `${FX} = ${P(C)}. Coche tout ce qui est vrai.`, aide: `Dérive deux fois, puis étudie le signe de la dérivée seconde.`,
    expl: `<i>f</i>\u200a″(${X}) = ${P([6 * a, 2 * b])}, de signe ${h ? '+' : '−'} après ${n(x0)} : concavité vers le ${h ? 'haut' : 'bas'} et inflexion en ${n(x0)}.`,
    verif: () => (D2(fct(C), x0 + 1) > 0) === h && pr(D2(fct(C), x0 + 1), 6 * a * (x0 + 1) + 2 * b, 1e-2) && D(fct(C), x0 - 1e-3) * D(fct(C), x0 + 1e-3) > 0 }; },
() => { const k = un([.35, .45, .55]), p = un([-1, 0, 1]), h = un([-1, 0, 1]), L = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([d1, d2]) => ({ d1, d2, f: x => h + 2 * d2 * (Math.exp(d1 * d2 * k * (x - p)) - 1) }));
  const s = v => v > 0 ? '&gt; 0' : '&lt; 0';
  return { type: 'paires', L: L.map(e => `${F}\u200a′ ${s(e.d1)} et <i>f</i>\u200a″ ${s(e.d2)}`), R: L.map(e => vignette(e.f)), q: `Relie les signes des deux dérivées à l'allure de la courbe.`, aide: `${F}\u200a′ dit si la courbe monte ou descend ; <i>f</i>\u200a″ dit si elle a la forme ∪ ou ∩.`,
    expl: `${F}\u200a′ &gt; 0 : monte. ${F}\u200a′ &lt; 0 : descend. <i>f</i>\u200a″ &gt; 0 : ∪. <i>f</i>\u200a″ &lt; 0 : ∩. Ici, les quatre courbes passent par ${pt(p, h)} : compare-les en ce point.`,
    verif: () => L.every(e => Math.sign(D(e.f, p)) === e.d1 && Math.sign(D2(e.f, p)) === e.d2) }; },
() => { const x0 = un([-3, -2, -1, 1, 2, 3]), a = un([-1, 1]), C = [a, -3 * a * x0, ent(-5, 5), ent(-5, 5)], haut = Math.random() < .5, droiteOk = (a > 0) === haut, ok = [!droiteOk, false, droiteOk];
  return { type: 'zones', pts: [x0], ok, q: `${FX} = ${P(C)}. Sélectionne où la concavité est tournée <b>vers le ${haut ? 'haut' : 'bas'}</b> (sans le point d'inflexion).`, aide: `Étudie le signe de <i>f</i>\u200a″.`,
    expl: `<i>f</i>\u200a″(${X}) = ${P([6 * a, -6 * a * x0])} : concavité vers le ${haut ? 'haut' : 'bas'} ${droiteOk ? 'après' : 'avant'} ${n(x0)}.`, verif: () => [x0 - 1, x0, x0 + 1].every((x, i) => ok[i] === (i !== 1 && (haut ? D2(fct(C), x) > 0 : D2(fct(C), x) < 0))) }; }
];

const SECTEURS = [
  { nom: 'Le refuge', but: 'Le nombre dérivé', q: s1, idees: ['taux', 'lecture', 'signe', 'définition', 'étapes', 'sens', 'tangente', 'tableau', 'limite', 'graphique'],
    recit: `Au refuge, je sors mon carnet de cordée. Avant de partir, apprends à mesurer une pente en un seul point du sentier.`, memo: `Taux d'accroissement : (f(a + h) − f(a)) / h<br>Nombre dérivé f′(a) : limite de ce taux quand h → 0<br>f′(a) = pente de la tangente en a = variation instantanée`, fin: `Tu sais lire une pente. Le sentier nous attend !` },
  { nom: 'Le panneau', but: 'Formules de dérivation', q: s2, idees: ['polynôme', 'nombre', 'formules', 'inverse et racine', 'vrai ou faux', 'coefficients', 'primitive cachée', 'équation', 'étapes', 'graphique'],
    recit: `Au panneau du sentier, calculer chaque limite à la main serait trop long. Voici mes raccourcis de guide.`, memo: `(k)′ = 0 &nbsp; (xⁿ)′ = n xⁿ⁻¹<br>(1/x)′ = −1/x² &nbsp; (√x)′ = 1/(2√x)<br>(u + v)′ = u′ + v′ &nbsp; (k u)′ = k u′`, fin: `Les formules sont dans le sac. Direction le torrent.` },
  { nom: 'Le pont', but: 'Produit, quotient, composée', q: s3, idees: ['produit', 'quotient', 'puissance', 'structure', 'étapes', 'exposant', 'valeurs', 'erreur', 'racine', 'valeurs quotient'],
    recit: `Sur le pont du torrent, les planches sont assemblées les unes aux autres, comme les fonctions. Avance planche par planche.`, memo: `(uv)′ = u′v + uv′<br>(u/v)′ = (u′v − uv′)/v²<br>(uⁿ)′ = n uⁿ⁻¹ u′ &nbsp; (√u)′ = u′/(2√u)`, fin: `Pont franchi sans glisser. La paroi se dresse devant nous.` },
  { nom: 'La paroi', but: 'Les tangentes', q: s4, idees: ['équation', 'ordonnée', 'horizontale', 'parallèle', 'étapes', 'relier', 'graphique', 'sens', 'hyperbole', 'approximation'],
    recit: `Sur la paroi, chaque prise suit la direction de la roche : la tangente. Trouve-la avant de poser le pied.`, memo: `Tangente en a : y = f′(a)(x − a) + f(a)<br>Horizontale si f′(a) = 0<br>Parallèle à y = mx + p si f′(a) = m`, fin: `Belle grimpe ! Le téléphérique nous fera gagner un peu de hauteur.` },
  { nom: 'Le téléphérique', but: 'Variations et extremums', q: s5, idees: ['tableau', 'signe', 'extremum', 'graphe de la dérivée', 'lecture', 'allure', 'piège', 'max et min', 'démarche', 'relier'],
    recit: `Depuis la cabine, je vois des bosses et des creux. Le signe de la dérivée dit si l'on monte ou si l'on descend.`, memo: `f′ &gt; 0 : f croit &nbsp; f′ &lt; 0 : f décroit<br>Extremum en a : f′ s'annule en a <b>en changeant de signe</b><br>+ puis − : maximum ; − puis + : minimum`, fin: `Le sommet est en vue. Il ne reste que l'arête finale.` },
  { nom: 'Le sommet', but: 'Concavité et optimisation', boss: true, q: s6, idees: ['inflexion', 'concavité', 'bivouac', 'boite', 'modéliser', 'bénéfice', 'démarche', 'dérivée seconde', 'allures', 'intervalle'],
    recit: `Dernière arête ! Avec le vent qui se lève, il faut choisir le meilleur chemin : le plus grand, le plus court, le plus malin.`, memo: `f″ &gt; 0 : concavité ∪ &nbsp; f″ &lt; 0 : concavité ∩<br>Inflexion : f″ change de signe<br>Optimiser : inconnue, fonction, dérivée, signe, conclusion`, fin: `Tu es au sommet ! La pente y est nulle, et ta fierté maximale.` }
];
const API = { code: '5GUAA4', titre: 'La Cordée des pentes', sujet: 'La dérivée, 5e (4 périodes)', accroche: `Je suis Piton, ton bouquetin guide. Du refuge au sommet, chaque pente a son nombre : apprends à le lire.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
