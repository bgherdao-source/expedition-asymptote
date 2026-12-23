/* 6GUAA2 : lois de probabilités, 6e (4 périodes). verif() refait le calcul par un autre chemin. */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, X, n, fr, rac, rat, choix, multi, arr, comb, distincts } = O;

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



/* ---------- 1. Loi et fonction de répartition ---------- */
const cumul = p => p.map((_, i) => arr(somme(p.slice(0, i + 1)), 4));
/* escalier de la fonction de répartition : sauts aux entiers v[i], hauteurs cumulées */
const escalier = (v, F) => FIG.plan({ fen: [-1, v.at(-1) + 2, -.12, 1.15], pas: [1, .1], w: 320, h: 250, alt: 'Fonction de répartition', el: [{ t: 'seg', a: [-1, 0], b: [v[0], 0], c: 'vif' }, ...v.flatMap((x, i) => [{ t: 'seg', a: [x, F[i]], b: [i + 1 < v.length ? v[i + 1] : x + 2, F[i]], c: 'vif' }, { t: 'point', x, y: F[i] }, { t: 'point', x, y: i ? F[i - 1] : 0, creux: true }])] });
const lois = k => parts(k, 10, 1).map(v => v / 10);
const s1 = [
() => { const v = [0, 1, 2, 3], p = lois(4), F = cumul(p), a = ent(0, 1), b = ent(a + 1, 3), bon = arr(F[b] - F[a], 2);
  return { type: 'nombre', avant: `${P(`${a} &lt; <i>X</i> ≤ ${b}`)} =`, ok: nb(bon), q: `${VX} compte les boites renversées. On connait sa fonction de répartition <i>F</i>. Calcule ${P(`${a} &lt; <i>X</i> ≤ ${b}`)}.${table('<i>k</i>', v, '<i>F</i>(<i>k</i>)', F)}`,
    aide: `<i>F</i>(<i>k</i>) cumule tout ce qui est inférieur ou égal à <i>k</i>. Que faut-il retirer ?`,
    expl: `<i>F</i>(${b}) − <i>F</i>(${a}) = ${n(F[b])} − ${n(F[a])} = ${n(bon)}.`, verif: () => proche(somme(p.filter((_, i) => i > a && i <= b)), bon) }; },
() => { const v = [0, 1, 2, 3], p = lois(4), F = cumul(p), k = ent(1, 3);
  return { type: 'nombre', avant: `${P(`<i>X</i> = ${k}`)} =`, ok: nb(p[k]), q: `Voici le graphique de la fonction de répartition <i>F</i> de ${VX} (${VX} prend les valeurs 0, 1, 2, 3 et les hauteurs sont des dixièmes). Que vaut ${P(`<i>X</i> = ${k}`)} ?${escalier(v, F)}`,
    aide: `Une probabilité d'une seule valeur se voit sur le graphique comme la hauteur d'une marche.`,
    expl: `Saut en ${k} : <i>F</i>(${k}) − <i>F</i>(${k - 1}) = ${n(F[k])} − ${n(F[k - 1])} = ${n(p[k])}.`, verif: () => proche(F[k] - F[k - 1], p[k]) }; },
() => { const v = [1, 2, 3, 4], p = lois(4), F = cumul(p), dP = a => arr(somme(p.filter((_, i) => a(v[i]))), 2);
  const tout = mel([['&gt; 2', x => x > 2], ['≥ 2', x => x >= 2], ['≤ 3', x => x <= 3], ['&lt; 3', x => x < 3], ['&gt; 3', x => x > 3], ['≥ 3', x => x >= 3]]), L = [];
  tout.forEach(([t, c]) => { if (L.length < 3 && !L.some(e => e[2] === dP(c))) L.push([t, c, dP(c)]); });
  if (L.length < 3) return s1[0]();
  return { type: 'paires', L: L.map(e => P(`<i>X</i> ${e[0]}`)), R: L.map(e => n(e[2])), q: `Relie chaque probabilité à sa valeur.${table('<i>k</i>', v, '<i>F</i>(<i>k</i>) = P(X ≤ k)', F)}`,
    aide: `Exprime chaque probabilité avec <i>F</i> : attention à la valeur de la borne, incluse ou non.`,
    expl: L.map(e => `${P(`<i>X</i> ${e[0]}`)} = ${n(e[2])}`).join(' ; ') + '.', verif: () => L.every(e => { const k = +e[0].match(/\d$/)[0], g = k2 => k2 < 1 ? 0 : F[k2 - 1], w = e[0].startsWith('&gt;') ? 1 - g(k) : e[0].startsWith('≥') ? 1 - g(k - 1) : e[0].startsWith('≤') ? g(k) : g(k - 1); return proche(w, e[2]); }) }; },
() => { const a = un([0, 1, 2]), p = lois(4), v = [a, a + 1, a + 3, a + 4], F = cumul(p), t = mel([['est croissante', 0], ['est une fonction en escalier', 0], ['vaut 0 pour tout x strictement inférieur à ' + a, 0], [`vaut 1 à partir de ${v[3]}`, 0], [`vaut ${n(F[1])} en x = ${a + 2}`, 0], [`vaut 0 en x = ${a + 2}, car ${a + 2} n'est pas une valeur de ${VX}`, 1], ['peut dépasser 1 pour les grandes valeurs', 1], [`vaut ${n(p[1])} en x = ${a + 1}`, proche(p[1], F[1]) ? 0 : 1]]).slice(0, 3);
  if (t.every(x => x[1] === t[0][1])) return s1[3]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: t.map(([l, ok]) => ({ l: `<i>F</i> ${l}`, ok })), q: `${VX} prend les valeurs ${v.join(', ')} avec les probabilités ${p.map(n).join(', ')}. Sa fonction de répartition <i>F</i>…`,
    aide: `<i>F</i>(<i>x</i>) = ${P('<i>X</i> ≤ <i>x</i>')} est définie pour <b>tout</b> réel <i>x</i>.`,
    expl: `<i>F</i> est un escalier croissant de 0 à 1 ; entre deux valeurs de ${VX} elle reste constante, par exemple <i>F</i>(${a + 2}) = ${n(F[1])}.`, verif: () => { const G = x => somme(p.filter((_, i) => v[i] <= x)); return proche(G(a + 2), F[1]) && G(a - 1) === 0 && proche(G(v[3] + 5), 1); } }; },
() => { const f = un([4, 6, 8, 10, 12]), max = Math.random() < .5, c = k => max ? 2 * k - 1 : 2 * (f - k) + 1, T = f * f, k = ent(2, f - 1), mot = max ? 'plus grand' : 'plus petit';
  const V = [[`${P('<i>X</i> = 1')} = ${rat(c(1), T)}`, true], [`${P(`<i>X</i> = ${f}`)} = ${rat(c(f), T)}`, true], [`${P(`<i>X</i> = ${k}`)} = ${rat(c(k), T)}`, true]], Fx = [[`${P(`<i>X</i> = ${k}`)} = ${rat(1, f)}`, false], [`${P(`<i>X</i> = ${max ? f : 1}`)} = ${rat(1, T)}`, false], [`Les valeurs de <i>X</i> sont équiprobables`, false]];
  const l = [...mel(V).slice(0, 2), ...mel(Fx).slice(0, 2)];
  if (new Set(l.map(x => x[0])).size < 4) return s1[4]();
  return { ...multi(l), q: `On lance deux dés équilibrés à ${f} faces. ${VX} est le <b>${mot}</b> des deux résultats (ou leur valeur commune). Coche ce qui est exact.`,
    aide: `Compte les couples (dé 1 ; dé 2) : il y en a ${T} au total.`,
    expl: `Nombre de couples qui donnent <i>k</i> : ${max ? '2<i>k</i> − 1' : `2(${f} − <i>k</i>) + 1`}. Les valeurs ne sont donc pas équiprobables.`, verif: () => { const nbC = v => { let m = 0; for (let i = 1; i <= f; i++) for (let j = 1; j <= f; j++) if ((max ? Math.max(i, j) : Math.min(i, j)) === v) m++; return m; }; return [1, f, k].every(v => nbC(v) === c(v)) && l.filter(x => x[1]).length === 2; } }; },
() => { const v = [1, 2, 3, 4], p = lois(3), a = ent(1, 3); const q = parts(4, 10, 1).map(x => x / 10), k = ent(0, 3), aff = q.map((x, i) => i === k ? '?' : n(x));
  return { ...choix(n(q[k]), distincts(n(q[k]), [arr(1 - q[k], 2), arr(q[k] + .1, 2), arr(q[(k + 1) % 4], 2), arr(1 - somme(q.filter((_, i) => i !== k && i !== (k + 1) % 4)), 2), arr(q[k] / 2, 2), .05].map(n))), q: `La loi du nombre de balles lancées avant de renverser la pyramide de boites est incomplète. Que vaut la case « ? » ?${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), aff)}`,
    aide: `Toutes les probabilités d'une loi ont une propriété commune quand on les ajoute.`,
    expl: `1 − (${q.filter((_, i) => i !== k).map(n).join(' + ')}) = ${n(q[k])}.`, verif: () => proche(somme(q), 1) }; },
() => { const v = [0, 2, 5, 10], p = lois(4), F = cumul(p), bon = F, err = mel([p, p.map((_, i) => arr(somme(p.slice(i)), 2)), F.map((x, i) => arr(x - p[0], 2)), mel(F)]).filter(e => String(e) !== String(bon)).slice(0, 3);
  const l = distincts(bon.map(n).join(' ; '), err.map(e => e.map(n).join(' ; ')), 3);
  if (l.length < 2) return s1[6]();
  return { ...choix(bon.map(n).join(' ; '), l), q: `${VX} prend les valeurs ${v.join(', ')} avec les probabilités ${p.map(n).join(', ')}. Donne les valeurs de <i>F</i> en ces quatre points, dans l'ordre.`,
    aide: `<i>F</i>(<i>x</i>) additionne les probabilités de toutes les valeurs jusqu'à <i>x</i> compris.`,
    expl: `On cumule : ${F.map(n).join(' ; ')}. La dernière vaut toujours 1.`, verif: () => F.every((x, i) => proche(x, somme(p.filter((_, j) => v[j] <= v[i])))) }; },
() => { const p = lois(4), v = [0, 1, 2, 3], F = cumul(p), c = un([.45, .55, .65, .75, .85]), k = F.findIndex(x => x >= c);
  return { type: 'cadrans', d: [{ n: '<i>k</i>', min: 0, max: 3, v: k === 0 ? 1 : 0, axe: 'x' }], ok: [k], live: w => `${P(`<i>X</i> ≤ ${w[0]}`)}`, q: `Quel est le <b>plus petit</b> entier <i>k</i> tel que ${P('<i>X</i> ≤ <i>k</i>')} ≥ ${n(c)} ?${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`,
    aide: `Cumule les probabilités de gauche à droite et arrête-toi dès que le seuil est atteint.`,
    expl: `<i>F</i> vaut successivement ${F.map(n).join(' ; ')} : le seuil ${n(c)} est atteint pour la première fois en <i>k</i> = ${k}.`, verif: () => { let s = 0, i = -1; while (s < c - 1e-9) s += p[++i]; return i === k; } }; },
() => { const N = un([10, 12, 15, 20]), g = ent(2, 5), P2 = [(N - g) * (N - g - 1), 2 * g * (N - g), g * (g - 1)], T = N * (N - 1), k = ent(0, 2);
  const f = c => rat(c, T);
  return { ...choix(f(P2[k]), distincts(f(P2[k]), [rat([(N - g) ** 2, 2 * g * (N - g), g * g][k], N * N), rat(g * (N - g), T), f(P2[(k + 1) % 3]), f(P2[(k + 2) % 3]), rat(k, N)])), q: `Un bac contient ${N} balles dont ${g} dorées. On en tire 2 <b>sans remise</b> ; ${VX} est le nombre de balles dorées tirées. Que vaut ${P(`<i>X</i> = ${k}`)} ?`,
    aide: `Fais un arbre : au second tirage, la composition du bac a changé.${k === 1 ? ' Il y a deux chemins.' : ''}`,
    expl: `${k === 0 ? `${fr(N - g, N)} · ${fr(N - g - 1, N - 1)}` : k === 2 ? `${fr(g, N)} · ${fr(g - 1, N - 1)}` : `2 · ${fr(g, N)} · ${fr(N - g, N - 1)}`} = ${f(P2[k])}.`, verif: () => { let c = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (i !== j && (i < g ? 1 : 0) + (j < g ? 1 : 0) === k) c++; return c === P2[k]; } }; },
() => { const L = mel([['la durée de la file devant le stand, en minutes', 1], ['le nombre de boites renversées au premier lancer', 0], ['la masse d\'une peluche', 1], ['le nombre de clients servis avant midi', 0], ['la vitesse d\'une balle lancée', 1], ['le nombre de lancers avant la première réussite', 0], ['le gain en euros à la loterie', 0], ['la température de l\'huile à croustillons', 1]]).slice(0, 4);
  if (L.every(x => x[1] === L[0][1])) return s1[9]();
  const c = Math.random() < .5;
  return { ...multi(L.map(([t, v]) => [t, v === (c ? 1 : 0)])), q: `Coche les variables aléatoires <b>${c ? 'continues' : 'discrètes'}</b>.`,
    aide: `Une variable discrète a des valeurs qu'on peut énumérer une à une ; une variable continue remplit un intervalle.`,
    expl: `${c ? 'Continues' : 'Discrètes'} : ${L.filter(x => x[1] === (c ? 1 : 0)).map(x => x[0]).join(' ; ')}.`, verif: () => L.every(([t, v]) => v === (/durée|masse|vitesse|température/.test(t) ? 1 : 0)) }; }
];

/* ---------- 2. Espérance et variance ---------- */
const moy = (v, p) => arr(somme(v.map((x, i) => x * p[i])), 6), vari = (v, p) => arr(somme(v.map((x, i) => p[i] * (x - moy(v, p)) ** 2)), 6);
const sym = () => { const d = un([1, 2, 3, 4, 5]), m = ent(-2, 8), q = un([.1, .2, .25, .4, .5]); return { v: [m - d, m, m + d], p: [q / 2, 1 - q, q / 2].map(x => arr(x, 4)), m, V: arr(q * d * d, 4), d, q }; };
const s2 = [
() => { const { v, p, m, V, d, q } = sym();
  return { type: 'nombre', avant: `<i>V</i>(<i>X</i>) =`, ok: nb(V), q: `Calcule la <b>variance</b> du gain ${VX} (en €) de ce stand.${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`,
    aide: `Cherche d'abord ${E}. Ensuite, la moyenne des carrés des écarts, ou la formule de König.`,
    expl: `${E} = ${n(m)}. La valeur ${n(m)} ne contribue pas (écart nul) ; <i>V</i> = 2 × ${n(p[0])} × ${d * d} = ${n(V)}.`, verif: () => proche(moy(v.map(x => x * x), p) - moy(v, p) ** 2, V) }; },
() => { const s = un([.5, 1.5, 2, 2.5, 3, 4, 5]), m = ent(2, 12), S2 = arr(s * s + m * m, 4);
  return { type: 'nombre', avant: `${SI}(<i>X</i>) =`, ok: nb(s), q: `Pour les points ${VX} d'un jeu de fléchettes, on a calculé ${E} = ${m} et ${E.replace('<i>X</i>', '<i>X</i>²')} = ${n(S2)} (la moyenne des carrés). Calcule l'écart-type.`,
    aide: `Formule de König : la moyenne des carrés moins le carré de la moyenne. Que donne-t-elle ?`,
    expl: `<i>V</i> = ${n(S2)} − ${m}² = ${n(arr(s * s, 4))}, donc ${SI} = ${n(s)}.`, verif: () => proche(Math.sqrt(S2 - m * m), s) }; },
() => { const v = [0, un([2, 3, 4]), un([10, 15, 20])], p = mel([[.5, .3, .2], [.6, .3, .1], [.7, .2, .1], [.4, .4, .2], [.55, .4, .05]])[0], e = moy(v, p), mise = un([1, 2, 3, 5]), net = arr(e - mise, 4);
  return { type: 'nombre', avant: `${E.replace('<i>X</i>', '<i>G</i>')} =`, apres: '€', ok: nb(net), q: `Au chamboule-tout, on paie ${mise} € et on reçoit un lot ${VX} (en €) selon ce tableau. <i>G</i> = ${VX} − ${mise} est le gain net. Calcule son espérance.${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`,
    aide: `Calcule ${E}, puis pense à ce que la mise change pour chaque partie.`,
    expl: `${E} = ${n(e)} et ${E.replace('<i>X</i>', '<i>G</i>')} = ${n(e)} − ${mise} = ${n(net)} €.`, verif: () => proche(moy(v.map(x => x - mise), p), net) }; },
() => { const [a, b, q] = un([[0, 10, .2], [0, 20, .1], [0, 5, .4], [0, 8, .25], [0, 4, .5], [0, 50, .04], [0, 12, .25], [0, 30, .1]]), e = arr(b * q, 4);
  return { type: 'cadrans', d: [{ n: 'mise (€)', min: 0, max: 20, v: e === 0 ? 1 : 0 }], ok: [e], live: w => `${E.replace('<i>X</i>', '<i>G</i>')} = ${n(e)} − ${w[0]}`,
    q: `Un stand verse ${b} € avec la probabilité ${n(q)}, sinon rien. Quelle mise rend le jeu <b>équitable</b> ?`,
    aide: `Le jeu est équitable quand l'espérance du gain net est nulle.`,
    expl: `Mise = ${E} = ${b} × ${n(q)} = ${n(e)} €.`, verif: () => Number.isInteger(e) && proche(q * (b - e) - (1 - q) * e, 0) }; },
() => { const L = []; while (L.length < 3) { const a = sym(); if (!L.some(x => x.V === a.V)) L.push(a); }
  const T = L.slice().sort((a, b) => a.V - b.V), t = a => `valeurs ${a.v.map(n).join(' ; ')} avec ${a.p.map(n).join(' ; ')}`;
  return { type: 'ordre', lignes: T.map(t), q: `Trois jeux, chacun avec ses gains et leurs probabilités. Classe-les de la variance la <b>plus petite</b> à la plus grande.`,
    aide: `Chaque loi est symétrique autour de sa valeur centrale : seuls les écarts et les probabilités extrêmes comptent.`,
    expl: T.map(a => `<i>V</i> = ${n(a.q)} × ${a.d}² = ${n(a.V)}`).join(' ; ') + '.', verif: () => T.every((a, i) => !i || vari(T[i - 1].v, T[i - 1].p) < vari(a.v, a.p)) }; },
() => { const v = [ent(-3, 0), ent(1, 3), ent(5, 8)], p = lois(3), e = moy(v, p), e2 = moy(v.map(x => x * x), p);
  return { type: 'ordre', lignes: [`${E} = ${v.map((x, i) => `${n(x)} · ${n(p[i])}`).join(' + ')} = ${n(e)}`, `Carrés des valeurs : ${v.map(x => x * x).join(' ; ')}`, `Moyenne des carrés : ${n(e2)}`, `<i>V</i>(<i>X</i>) = ${n(e2)} − (${n(e)})² = ${n(arr(e2 - e * e, 4))}`, `${SI}(<i>X</i>) = ${rac(n(arr(e2 - e * e, 4)))} ≈ ${n(arr(Math.sqrt(e2 - e * e), 2))}`],
    q: `Remets dans l'ordre le calcul de l'écart-type par la formule de König.`, aide: `Chaque ligne utilise le résultat d'une ligne précédente.`,
    expl: `Espérance, carrés, moyenne des carrés, variance, écart-type.`, verif: () => proche(e2 - e * e, vari(v, p)) }; },
() => { const { v, p, m, V } = sym();
  const T = mel([[`${E} = ${n(m)}`, true], [`<i>V</i>(<i>X</i>) = ${n(V)}`, true], [`${SI}(<i>X</i>) = ${rac(n(V))}`, true], [`<i>V</i>(<i>X</i>) = ${E.replace('<i>X</i>', '<i>X</i>²')} − ${E}`, false], [`${SI}(<i>X</i>) = ${n(arr(V * V, 4))}`, proche(V * V, Math.sqrt(V))], [`<i>V</i>(<i>X</i>) peut être négative`, false], [`${E} est toujours l'une des valeurs de <i>X</i>`, false]]).slice(0, 4);
  if (!T.some(t => t[1])) return s2[6]();
  return { ...multi(T), q: `Coche ce qui est exact pour cette loi.${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`, aide: `Vérifie chaque formule : la variance est une moyenne de carrés d'écarts.`,
    expl: `${E} = ${n(m)}, <i>V</i> = ${n(V)}, ${SI} = ${rac(n(V))}.`, verif: () => proche(moy(v, p), m) && proche(vari(v, p), V) }; },
() => { const v = [1, 2, 3, 4], p = lois(4), e = moy(v, p);
  return { ...choix(n(e), distincts(n(e), [2.5, moy(v, p.slice().reverse()), arr(somme(v.map((x, i) => x * p[i])) / 4, 4), moy(v.map(x => x * x), p), arr(e + .5, 4)].map(n))), q: `Voici la loi du nombre ${VX} de balles utilisées par joueur. Quelle est son espérance ?${FIG.batons(v, p, { alt: 'Loi de X' })}`,
    aide: `Chaque valeur est pondérée par sa probabilité, qui n'est pas la même pour toutes.`,
    expl: `${v.map((x, i) => `${x} × ${n(p[i])}`).join(' + ')} = ${n(e)}.`, verif: () => proche(somme(v.flatMap((x, i) => Array(Math.round(p[i] * 10)).fill(x))) / 10, e) }; },
() => { const L = []; while (L.length < 3) { const a = sym(); if (!L.some(x => x.V === a.V || x.m === a.m)) L.push(a); }
  return { type: 'paires', L: L.map(a => `${a.v.map(n).join(' | ')} avec ${a.p.map(n).join(' | ')}`), R: L.map(a => `${E} = ${n(a.m)} et <i>V</i> = ${n(a.V)}`),
    q: `Chaque ligne donne les valeurs d'une loi puis leurs probabilités. Relie chaque loi à son espérance et à sa variance.`,
    aide: `Toutes ces lois sont symétriques : l'espérance se lit sans calcul, puis seuls les écarts comptent.`,
    expl: L.map(a => `<i>V</i> = ${n(a.q)} × ${a.d}² = ${n(a.V)}`).join(' ; ') + '.', verif: () => L.every(a => proche(moy(a.v, a.p), a.m) && proche(vari(a.v, a.p), a.V)) }; },
() => { const g = un([2, 4, 5, 8]), p = un([.1, .2, .25, .5]), perte = un([1, 2]), e = arr(g * p - perte * (1 - p), 4), N = un([100, 200, 400, 1000]), tot = arr(-e * N, 4);
  if (e === 0) return s2[9]();
  return { ...choix(`${n(tot)} €`, distincts(`${n(tot)} €`, [-tot, arr(N * (g * p - perte), 4), arr(g * p * N, 4), arr(tot / 2, 4), arr(tot + N * .1, 4), arr(N * e * 2, 4)].map(v => `${n(v)} €`))), q: `Le joueur gagne ${g} € avec la probabilité ${n(p)} et perd ${perte} € sinon. Sur ${N} parties, combien la <b>baraque</b> peut-elle espérer gagner ? (un nombre négatif signifie qu'elle perd)`,
    aide: `L'argent du joueur passe dans la caisse, et inversement. Commence par une seule partie.`,
    expl: `Le joueur a ${E} = ${g} × ${n(p)} − ${perte} × ${n(arr(1 - p, 2))} = ${n(e)} €. La baraque : ${N} × (${n(-e)}) = ${n(tot)} €.`, verif: () => proche(N * (perte * (1 - p) - g * p), tot) }; }
];

/* ---------- 3. Lois uniformes ---------- */
const s3 = [
() => { const f = un([5, 7, 9, 11, 13, 15, 17, 19, 25]), v = (f * f - 1) / 12;
  return { type: 'nombre', avant: `<i>V</i>(<i>X</i>) =`, ok: [f * f - 1, 12], tol: .005, q: `Le billet tiré porte un numéro ${VX} qui suit la loi uniforme sur {1 ; 2 ; … ; ${f}}. Calcule sa variance (fraction, ou arrondi au centième).`,
    aide: `La variance d'une loi uniforme sur {1 ; … ; <i>n</i>} dépend uniquement de <i>n</i>, par son carré.`,
    expl: `<i>V</i> = ${fr('<i>n</i>² − 1', 12)} = ${fr(f * f - 1, 12)} ≈ ${n(arr(v, 2))}.`, verif: () => { const l = Array.from({ length: f }, (_, i) => i + 1), m = somme(l) / f; return proche(somme(l.map(x => (x - m) ** 2)) / f, v); } }; },
() => { const T = mel([4, 6, 8, 10, 12, 20]).slice(0, 3).map(L => { const a = ent(0, 8); return [a, a + L]; });
  const c = ([a, b]) => `${E} = ${n((a + b) / 2)} et <i>V</i> = ${rat((b - a) ** 2, 12)}`;
  return { type: 'paires', L: T.map(([a, b]) => `[${a} ; ${b}]`), R: T.map(c), q: `Des boulets partent à un instant au hasard (en s), selon une loi uniforme sur l'un de ces intervalles. Relie chaque intervalle à son espérance et à sa variance.`,
    aide: `Le milieu donne l'espérance ; la variance ne dépend que de la longueur.`,
    expl: T.map(([a, b]) => `[${a} ; ${b}] : <i>V</i> = ${fr(`${b - a}²`, 12)}`).join(' ; ') + '.', verif: () => T.every(([a, b]) => { let v = 0; const N = 2000; for (let i = 0; i < N; i++) v += (a + (i + .5) * (b - a) / N - (a + b) / 2) ** 2 / N; return Math.abs(v - (b - a) ** 2 / 12) < .001; }) && new Set(T.map(c)).size === 3 }; },
() => { const a = ent(0, 6), L = un([4, 5, 8, 10]), b = a + L, c = ent(a + 1, b - 1), v = (c - a) / L;
  return { type: 'nombre', avant: `<i>F</i>(${c}) =`, ok: [c - a, L], tol: .005, q: `${VX} suit la loi uniforme sur [${a} ; ${b}] ; <i>F</i> est sa fonction de répartition. Que vaut <i>F</i>(${c}) ? (fraction, ou arrondi au centième)${densite(a, b, a, c)}`,
    aide: `<i>F</i>(<i>x</i>) est l'aire sous la densité à gauche de <i>x</i>. Attention : l'intervalle ne commence pas forcément en 0.`,
    expl: `<i>F</i>(${c}) = ${fr(`${c} − ${a}`, `${b} − ${a}`)} = ${fr(c - a, L)}.`, verif: () => proche((c - a) * (1 / (b - a)), v) }; },
() => { const a = ent(1, 5), L = un([4, 5, 8, 10, 12, 20]), b = a + L;
  const F = x => `<i>F</i>(<i>x</i>) = ${x}`, bon = F(fr(`<i>x</i> − ${a}`, L)), faux = [F(fr('<i>x</i>', b)), F(fr(1, L)), F(fr(`<i>x</i> − ${a}`, b)), F(fr(`${b} − <i>x</i>`, L))];
  return { ...choix(bon, mel(faux).slice(0, 3)), q: `${VX} suit la loi uniforme sur [${a} ; ${b}]. Pour <i>x</i> dans cet intervalle, quelle est sa fonction de répartition ?`,
    aide: `Contrôle les deux extrémités : <i>F</i> doit valoir 0 en ${a} et 1 en ${b}.`,
    expl: `${F(fr(`<i>x</i> − ${a}`, `${b} − ${a}`))} : elle vaut 0 en ${a} et 1 en ${b}, et elle croît de façon linéaire.`, verif: () => { let s = 0; for (let i = 0; i < 200; i++) s += (L / 2 / 200) * (1 / L); return proche(s, (a + L / 2 - a) / L) && bon === F(fr(`<i>x</i> − ${a}`, b - a)); } }; },
() => { const a = ent(0, 8), L = un([8, 10, 12, 16, 20]), b = a + L, m = a + L / 2, d = ent(1, L / 2 - 1);
  return { type: 'nombre', avant: 'Probabilité =', ok: [2 * d, L], tol: .005, q: `${VX} suit la loi uniforme sur [${a} ; ${b}]. Calcule la probabilité que ${VX} s'écarte de son espérance <b>d'au plus ${d}</b> (fraction, ou arrondi au centième).`,
    aide: `Calcule ${E}, puis écris l'intervalle des valeurs qui conviennent, de part et d'autre.`,
    expl: `${E} = ${n(m)} : ${P(`${n(m - d)} ≤ <i>X</i> ≤ ${n(m + d)}`)} = ${fr(2 * d, L)}.`, verif: () => { let c = 0; for (let i = 0; i < L * 100; i++) if (Math.abs(a + (i + .5) / 100 - m) <= d) c++; return c === 200 * d; } }; },
() => { const T = un([10, 12, 15, 20]), s = ent(2, T - 5), t = ent(1, T - s - 1), bon = rat(T - s - t, T - s);
  return { ...choix(bon, distincts(bon, [rat(T - s - t, T), rat(t, T), rat(T - t, T), rat(T - s, T), rat(t, T - s)])), q: `L'attente ${VX} (en min) devant le stand suit la loi uniforme sur [0 ; ${T}]. Tu attends déjà depuis ${s} min. Quelle est la probabilité que tu attendes encore <b>plus de ${t} min</b> ?`,
    aide: `On sait que ${VX} &gt; ${s} : c'est une probabilité conditionnelle. L'intervalle des possibles a rétréci.`,
    expl: `${P(`<i>X</i> &gt; ${s + t} | <i>X</i> &gt; ${s}`)} = ${fr(`(${T} − ${s + t}) / ${T}`, `(${T} − ${s}) / ${T}`)} = ${bon}.`, verif: () => { let n1 = 0, n2 = 0; for (let i = 0; i < T * 100; i++) { const x = (i + .5) / 100; if (x > s) { n2++; if (x > s + t) n1++; } } return rat(n1 / 100, n2 / 100) === bon; } }; },
() => { const a = ent(0, 10), b = a + un([4, 6, 8, 10, 12, 20]), m = (a + b) / 2, L = b - a;
  return { type: 'cadrans', d: [{ n: '<i>a</i>', min: 0, max: 30, v: a === 0 ? 1 : 0 }, { n: '<i>b</i>', min: 0, max: 40, v: b === 40 ? 39 : 40 }], ok: [a, b], live: w => `[${w[0]} ; ${w[1]}]`, q: `${VX} suit une loi uniforme sur [<i>a</i> ; <i>b</i>], avec ${E} = ${n(m)} et une densité de hauteur ${fr(1, L)}. Retrouve <i>a</i> et <i>b</i>.`,
    aide: `La hauteur donne la longueur de l'intervalle ; l'espérance donne son milieu.`,
    expl: `<i>b</i> − <i>a</i> = ${L} et le milieu vaut ${n(m)} : <i>a</i> = ${a}, <i>b</i> = ${b}.`, verif: () => (a + b) / 2 === m && b - a === L }; },
() => { const f = un([8, 10, 12, 20]), k = ent(2, f - 3), j = ent(k + 1, f - 1), L = mel([[`${k} &lt; <i>X</i> ≤ ${j}`, j - k], [`${k} ≤ <i>X</i> ≤ ${j}`, j - k + 1], [`${k} &lt; <i>X</i> &lt; ${j}`, j - k - 1], [`<i>X</i> &gt; ${j}`, f - j], [`<i>X</i> ≤ ${k}`, k]]), T = [];
  L.forEach(e => { if (T.length < 3 && !T.some(x => x[1] === e[1])) T.push(e); });
  return { type: 'paires', L: T.map(e => P(e[0])), R: T.map(e => rat(e[1], f)), q: `${VX} suit la loi uniforme sur {1 ; … ; ${f}}. Relie chaque probabilité à sa valeur.`,
    aide: `Pour une variable discrète, &lt; et ≤ ne donnent pas la même réponse : liste les valeurs.`,
    expl: T.map(e => `${e[0]} : ${e[1]} valeurs sur ${f}`).join(' ; ') + '.', verif: () => T.every(([t, c]) => { const l = Array.from({ length: f }, (_, i) => i + 1).filter(x => { if (t.startsWith('<i>X</i> &gt;')) return x > j; if (t.startsWith('<i>X</i> ≤')) return x <= k; const g = t.includes(`${k} &lt;`) ? x > k : x >= k, d = t.includes(`&lt; ${j}`) ? x < j : x <= j; return g && d; }); return l.length === c; }) }; },
() => { const a = ent(0, 5), b = a + un([5, 10, 4, 8]), c = ent(a + 1, b - 1), T = mel([[`${P(`<i>X</i> &lt; ${c}`)} = ${P(`<i>X</i> ≤ ${c}`)}`, 0], [`${E} = ${n((a + b) / 2)}`, 0], [`la densité vaut ${fr(1, b - a)} sur [${a} ; ${b}]`, 0], [`${P(`<i>X</i> = ${c}`)} = ${fr(1, b - a)}`, 1], [`${SI}(<i>X</i>) = ${fr((b - a) ** 2, 12)}`, 1], [`${P(`<i>X</i> &gt; ${c}`)} = ${fr(c - a, b - a)}`, proche(c - a, b - c) ? 0 : 1], [`<i>F</i>(${b + 3}) = 0`, 1]]).slice(0, 4);
  if (T.every(x => x[1] === T[0][1])) return s3[8]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: T.map(([l, ok]) => ({ l, ok })), q: `${VX} suit la loi uniforme continue sur [${a} ; ${b}]. Vrai ou faux ?`,
    aide: `Distingue la densité (une hauteur) d'une probabilité (une aire), et l'écart-type de la variance.`,
    expl: `Une valeur isolée a une probabilité nulle ; <i>V</i> = ${fr((b - a) ** 2, 12)} est la variance ; au-delà de ${b}, <i>F</i> vaut 1 ; ${P(`<i>X</i> &gt; ${c}`)} = ${fr(b - c, b - a)}.`, verif: () => T.every(([l, ok]) => { if (l.includes('&gt;')) return (ok === 0) === proche((b - c) / (b - a), (c - a) / (b - a)); if (l.startsWith(SI)) return ok === 1; if (l.startsWith('<i>F</i>')) return ok === 1; return true; }) }; },
() => { const v = un([1, 2]), f = un([6, 8, 10, 12, 20]), gain = un([2, 3, 4, 5]), k = ent(1, f - 2), e = arr(gain * (f - k) / f - v, 6);
  return { type: 'nombre', avant: `${E.replace('<i>X</i>', '<i>G</i>')} ≈`, apres: '€', ok: nb(arr(e, 4)), tol: .006, q: `On paie ${v} € puis on tire au hasard un numéro de 1 à ${f}. On reçoit ${gain} € si le numéro est strictement supérieur à ${k}. Calcule l'espérance du gain net <i>G</i> (au centième).`,
    aide: `Cherche d'abord la probabilité de recevoir le lot avec la loi uniforme.`,
    expl: `${gain} · ${fr(f - k, f)} − ${v} ≈ ${n(arr(e, 2))} €.`, verif: () => { let s = 0; for (let i = 1; i <= f; i++) s += (i > k ? gain : 0) - v; return proche(s / f, e, 1e-5); } }; }
];

/* ---------- 4. Loi binomiale ---------- */
const binom = (m, p, k) => comb(m, k) * p ** k * (1 - p) ** (m - k);
const P0 = () => un([[.1, '0,1'], [.2, '0,2'], [.25, '0,25'], [.3, '0,3'], [.4, '0,4'], [.6, '0,6'], [.7, '0,7'], [.8, '0,8']]);
const s4 = [
() => { const m = ent(5, 10), [p, t] = P0(), k = ent(2, m - 2), v = binom(m, p, k);
  return { type: 'nombre', avant: `${P(`<i>X</i> = ${k}`)} ≈`, ok: nb(arr(v, 4)), tol: .001, q: `${VX} suit la loi <i>B</i>(${m} ; ${t}). Calcule ${P(`<i>X</i> = ${k}`)} au millième (calculatrice permise).`,
    aide: `Trois facteurs : le nombre de chemins, la probabilité des succès, celle des échecs.`,
    expl: `C<sub>${m}</sub><sup>${k}</sup> · ${t}<sup>${k}</sup> · ${n(arr(1 - p, 2))}<sup>${m - k}</sup> ≈ ${n(arr(v, 3))}.`, verif: () => proche(suites(m, p, x => x === k), v) }; },
() => { const m = ent(5, 12), [p, t] = P0(), v = 1 - binom(m, p, 0) - binom(m, p, 1);
  return { type: 'nombre', avant: `${P('<i>X</i> ≥ 2')} ≈`, ok: nb(arr(v, 4)), tol: .001, q: `À chaque lancer, la probabilité de renverser toutes les boites est ${t}. On lance ${m} fois, de façon indépendante. Probabilité de réussir <b>au moins deux fois</b> ? (au millième, calculatrice permise)`,
    aide: `Le contraire de « au moins deux » comporte deux cas.`,
    expl: `1 − ${P('<i>X</i> = 0')} − ${P('<i>X</i> = 1')} ≈ 1 − ${n(arr(binom(m, p, 0), 4))} − ${n(arr(binom(m, p, 1), 4))} ≈ ${n(arr(v, 3))}.`, verif: () => proche(suites(m, p, x => x >= 2), v) }; },
() => { const p = un([.1, .2, .25, .3, .4, .5]), seuil = un([.8, .9, .95, .99]); let m = 1; while (1 - (1 - p) ** m < seuil) m++;
  return { type: 'cadrans', d: [{ n: '<i>n</i>', min: 1, max: 60, v: m === 1 ? 2 : 1 }], ok: [m], live: w => `${w[0]} lancer${w[0] > 1 ? 's' : ''}`, q: `La probabilité de gagner à un lancer est ${n(p)}. Combien de lancers au <b>minimum</b> pour avoir au moins ${n(seuil * 100)} % de chances de gagner au moins une fois ? (calculatrice permise, essais successifs)`,
    aide: `Écris la probabilité de ne jamais gagner en <i>n</i> lancers, puis essaie des valeurs de <i>n</i>.`,
    expl: `Il faut ${n(arr(1 - p, 2))}<sup><i>n</i></sup> ≤ ${n(arr(1 - seuil, 2))}. Pour <i>n</i> = ${m - 1} : ${n(arr((1 - p) ** (m - 1), 6))} ; pour <i>n</i> = ${m} : ${n(arr((1 - p) ** m, 6))}.`, verif: () => 1 - (1 - p) ** m >= seuil - 1e-12 && 1 - (1 - p) ** (m - 1) < seuil }; },
() => { const T = []; const pool = mel([[100, .5, 5], [400, .5, 10], [100, .2, 4], [225, .2, 6], [400, .1, 6], [900, .1, 9], [150, .4, 6], [192, .25, 6], [600, .4, 12], [72, 1 / 3, 4], [180, 1 / 6, 5], [720, 1 / 6, 10], [625, .2, 10], [64, .5, 4]]);
  pool.forEach(x => { if (T.length < 3 && !T.some(y => y[2] === x[2])) T.push(x); });
  const t = p => p === 1 / 3 ? '1/3' : p === 1 / 6 ? '1/6' : n(p);
  return { type: 'paires', L: T.map(([m, p]) => `<i>B</i>(${m} ; ${t(p)})`), R: T.map(x => `${SI} = ${x[2]}`), q: `Relie chaque loi binomiale à son écart-type.`,
    aide: `L'écart-type est la racine carrée de la variance, qui contient trois facteurs.`,
    expl: T.map(([m, p, s]) => `<i>B</i>(${m} ; ${t(p)}) : ${rac('<i>npq</i>')} = ${rac(s * s)} = ${s}`).join(' ; ') + '.', verif: () => T.every(([m, p, s]) => proche(m * p * (1 - p), s * s, 1e-6)) }; },
() => { const [m, p] = un([[20, .25], [30, .2], [40, .5], [50, .1], [60, .25], [80, .2], [100, .3], [25, .4], [16, .75], [36, .5], [100, .9], [64, .25]]), e = arr(m * p, 4), v = arr(e * (1 - p), 4);
  return { type: 'cadrans', d: [{ n: '<i>n</i>', min: 1, max: 100, v: m === 10 ? 11 : 10 }, { n: '<i>p</i> (en %)', min: 5, max: 95, v: 5 }], ok: [m, Math.round(p * 100)], live: w => `<i>B</i>(${w[0]} ; ${n(w[1] / 100)})`, q: `${VX} suit une loi binomiale avec ${E} = ${n(e)} et <i>V</i>(<i>X</i>) = ${n(v)}. Retrouve <i>n</i> et <i>p</i>.`,
    aide: `Divise la variance par l'espérance : que reste-t-il ?`,
    expl: `<i>q</i> = ${fr('<i>V</i>', E)} = ${n(arr(1 - p, 4))}, donc <i>p</i> = ${n(p)} et <i>n</i> = ${fr(E, '<i>p</i>')} = ${m}.`, verif: () => proche(v / e, 1 - p, 1e-3) && proche(m * p, e) }; },
() => { const m = ent(8, 30), sac = ent(20, 60), k = ent(3, 8);
  const L = [[`${m} lancers d'un dé, on compte les 6`, 1], [`${k} boules tirées sans remise d'un sac de ${sac}, on compte les vertes`, 0], [`${k} boules tirées avec remise d'un sac de ${sac}, on compte les vertes`, 1], [`${m} clients interrogés dans une très grande foule, on compte les satisfaits`, 1], [`on lance jusqu'à la première réussite, on compte les lancers`, 0], [`${m} tirs d'un joueur qui s'améliore à chaque tir, on compte les réussites`, 0]];
  const l = mel(L).slice(0, 4);
  if (l.every(x => x[1] === l[0][1])) return s4[5]();
  return { ...multi(l.map(([t, v]) => [t, v === 1])), q: `Coche les situations que l'on peut modéliser par une loi binomiale (au moins approximativement).`,
    aide: `Vérifie trois choses : nombre d'essais fixé, indépendance, probabilité de succès constante. Un tirage dans une très grande population se comporte presque comme avec remise.`,
    expl: `Il faut un nombre fixé d'essais indépendants de même probabilité de succès.`, verif: () => l.every(([t, v]) => (v === 1) === /dé|avec remise|très grande/.test(t)) }; },
() => { const m = un([10, 12, 15, 20]), [p] = un([[.2], [.3], [.4], [.6], [.7]]); const P2 = Array.from({ length: m + 1 }, (_, i) => binom(m, p, i)), k = P2.indexOf(Math.max(...P2)), e = m * p;
  if (P2.filter(x => proche(x, P2[k], 1e-6)).length > 1) return s4[6]();
  return { ...choix(n(k), distincts(n(k), [m - k, Math.floor(m / 2), k + 2, k - 2, m].map(n))), q: `Le stand fait ${m} parties indépendantes, chacune gagnée avec la probabilité ${n(p)}. Quel est le nombre de parties gagnées le <b>plus probable</b> ?`,
    aide: `Le bâton le plus haut d'une loi binomiale se trouve près de l'espérance. Teste les entiers voisins.`,
    expl: `${E} = ${n(arr(e, 2))} ; les probabilités autour de cette valeur donnent le maximum en ${k}.`, verif: () => { let b = 0; for (let i = 1; i <= m; i++) if (binom(m, p, i) > binom(m, p, b)) b = i; return b === k; } }; },
() => { const m = un([6, 8, 9, 10, 12]), k = un(PRENOMS), q = un(['0,3', '0,4', '0,2']), p = n(arr(1 - +q.replace(',', '.'), 2));
  return { type: 'ordre', lignes: [`${VX} suit <i>B</i>(${m} ; ${p})`, `${P(`<i>X</i> ≥ ${m - 1}`)} = ${P(`<i>X</i> = ${m - 1}`)} + ${P(`<i>X</i> = ${m}`)}`, `${P(`<i>X</i> = ${m - 1}`)} = ${m} · ${p}<sup>${m - 1}</sup> · ${q}`, `${P(`<i>X</i> = ${m}`)} = ${p}<sup>${m}</sup>`, `On additionne les deux résultats`],
    q: `Ordonne la résolution de « probabilité de gagner au moins ${m - 1} parties sur ${m} » quand chaque partie est gagnée avec la probabilité ${p}. (C'est la question ${/^[AEÉÈIOUYH]/.test(k) ? 'd\'' : 'de '}${k}.)`, aide: `Modéliser, découper en cas, calculer chaque cas dans l'ordre croissant des valeurs, conclure.`,
    expl: `Loi, découpage en événements incompatibles, deux calculs, somme.`, verif: () => comb(m, m - 1) === m && proche(+p.replace(',', '.') + +q.replace(',', '.'), 1) }; },
() => { const m = un([5, 6, 8]), k = ent(1, m - 2), p = un([['1/3', 1 / 3, '2/3'], ['1/4', .25, '3/4'], ['1/6', 1 / 6, '5/6'], ['2/5', .4, '3/5']]);
  const e = j => `C<sub>${m}</sub><sup>${j[0]}</sup> · (${j[1]})<sup>${j[2]}</sup> · (${j[3]})<sup>${j[4]}</sup>`, bon = e([k, p[0], k, p[2], m - k]);
  return { ...choix(bon, [e([k, p[2], k, p[0], m - k]), `(${p[0]})<sup>${k}</sup> · (${p[2]})<sup>${m - k}</sup>`, e([k, p[0], k, p[2], m])]), q: `On lance ${m} fois ; chaque lancer réussit avec la probabilité ${p[0]}. Quelle expression donne la probabilité d'exactement ${k} réussite${k > 1 ? 's' : ''} ?`,
    aide: `Les exposants des succès et des échecs s'additionnent pour donner le nombre total de lancers.`,
    expl: `${bon} : ${k} succès, ${m - k} échecs, et le choix de leurs positions.`, verif: () => proche(comb(m, k) * p[1] ** k * (1 - p[1]) ** (m - k), suites(m, p[1], x => x === k)) }; },
() => { const m = un([5, 6, 7, 8]), p = un([.3, .4, .5, .6]), d = Array.from({ length: m + 1 }, (_, i) => arr(binom(m, p, i), 3)), k = ent(2, m - 2), v = arr(somme(d.slice(0, k + 1)), 3);
  const cas = un(['au plus', 'strictement plus de']), r = cas === 'au plus' ? v : arr(somme(d.slice(k + 1)), 3);
  return { type: 'nombre', avant: 'Probabilité ≈', ok: nb(r), tol: .003, q: `Le diagramme donne la loi <i>B</i>(${m} ; ${n(p)}), valeurs arrondies au millième. Quelle est la probabilité d'obtenir <b>${cas} ${k}</b> succès ?${FIG.batons(d.map((_, i) => i), d, { w: 320, vifs: [k], alt: 'Loi binomiale' })}`,
    aide: `La barre ${k} est mise en évidence : appartient-elle à l'événement ?`,
    expl: `On additionne les bâtons ${cas === 'au plus' ? `de 0 à ${k}` : `de ${k + 1} à ${m}`} : ${(cas === 'au plus' ? d.slice(0, k + 1) : d.slice(k + 1)).filter(x => x).map(n).join(' + ')}, soit environ ${n(r)}.`, verif: () => Math.abs(suites(m, p, x => cas === 'au plus' ? x <= k : x > k) - r) < .004 }; }
];

/* ---------- 5. Loi normale ---------- */
const CTX = () => un([['la taille (en cm) des forains', 172, 8], ['la masse (en g) des balles de chamboule-tout', 150, 4], ['la durée (en s) d\'un tour de grand huit', 95, 5], ['la masse (en g) des sachets de nougat', 200, 8], ['le volume (en ml) des gobelets de limonade', 330, 10], ['la durée (en min) d\'une partie', 12, 2], ['la distance (en cm) d\'un jet d\'anneau', 180, 20], ['la masse (en g) des peluches', 400, 16]]);
const ZL = [.25, .5, .75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5];
const tab = (...z) => extrait([...new Set([...z, ...mel(ZL).slice(0, 4 - z.length)])].sort((a, b) => a - b));
const s5 = [
() => { const [t, mu, s] = CTX(), z = un(ZL), inf = Math.random() < .5, x = inf ? mu - z * s : mu + z * s, v = arr(1 - Phi(z), 4);
  return { type: 'nombre', avant: `${P(`<i>X</i> ${inf ? '&lt;' : '&gt;'} ${n(x)}`)} =`, ok: nb(v), tol: .0005, q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Calcule ${P(`<i>X</i> ${inf ? '&lt;' : '&gt;'} ${n(x)}`)} (4 décimales).${tab(z)}`,
    aide: `Centre et réduis, fais un croquis, puis ramène-toi à un ${PHI} d'un nombre positif.`,
    expl: `<i>z</i> = ${n(inf ? -z : z)} : la probabilité vaut 1 − ${PHI}(${n(z)}) = ${f4(v)}.`, verif: () => proche(inf ? aire(-z) : 1 - aire(z), v, 1e-4) }; },
() => { const [t, mu, s] = CTX(), [z1, z2] = mel(ZL).slice(0, 2), v = arr(Phi(z2) + Phi(z1) - 1, 4), a = mu - z1 * s, b = mu + z2 * s;
  return { type: 'nombre', avant: `${P(`${n(a)} &lt; <i>X</i> &lt; ${n(b)}`)} =`, ok: nb(v), tol: .0006, q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Calcule ${P(`${n(a)} &lt; <i>X</i> &lt; ${n(b)}`)} (4 décimales).${tab(z1, z2)}${FIG.gauss(mu, s, a, b, { cotes: [a, mu, b] })}`,
    aide: `${PHI}(<i>z</i><sub>2</sub>) − ${PHI}(<i>z</i><sub>1</sub>), et pour un <i>z</i> négatif on utilise la symétrie.`,
    expl: `<i>z</i><sub>1</sub> = −${n(z1)} et <i>z</i><sub>2</sub> = ${n(z2)} : ${f4(Phi(z2))} − (1 − ${f4(Phi(z1))}) = ${f4(v)}.`, verif: () => proche(aire(z2) - aire(-z1), v, 2e-4) }; },
() => { const [t, mu, s] = CTX(), [pr, z] = un([[10, 1.28], [5, 1.645], [2.5, 1.96], [1, 2.33], [20, .84]]), haut = Math.random() < .5, x = arr(mu + (haut ? z : -z) * s, 2);
  const c = v => n(arr(v, 2));
  return { ...choix(c(x), distincts(c(x), [mu + (haut ? -z : z) * s, mu + (haut ? pr : -pr) * s / 10, mu + (haut ? 1 : -1) * z, mu + (haut ? 1 - pr / 100 : pr / 100 - 1) * s, mu * (1 - pr / 100)].map(c))), q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). ${haut ? `Quelle valeur n'est <b>dépassée</b> que dans ${n(pr)} % des cas ?` : `Sous quelle valeur ne trouve-t-on que ${n(pr)} % des cas ?`} On donne ${PHI}(${n(z)}) ≈ ${n(arr(1 - pr / 100, 3))}.`,
    aide: `La valeur cherchée est-elle au-dessus ou au-dessous de la moyenne ? Cela fixe le signe de <i>z</i>.`,
    expl: `<i>x</i> = ${MU} ${haut ? '+' : '−'} <i>z</i>${SI} = ${mu} ${haut ? '+' : '−'} ${n(z)} × ${s} = ${n(x)}.`, verif: () => proche(haut ? 1 - aire((x - mu) / s) : aire((x - mu) / s), pr / 100, .002) }; },
() => { const mu = ent(20, 30) * 10, s = un([4, 5, 8, 10]), z = un([.5, 1, 1.5, 2]), a = mu - z * s, b = mu + z * s;
  return { type: 'zones', pts: [a, b], ok: [true, false, false, false, true], q: `${VX} suit la loi <i>N</i>(${mu} ; ${s}). Un lot est refusé si <i>z</i> = ${fr(`<i>x</i> − ${mu}`, s)} est <b>strictement</b> inférieur à −${n(z)} ou <b>strictement</b> supérieur à ${n(z)}. Sélectionne les valeurs de ${VX} refusées.`,
    aide: `Reviens de <i>z</i> vers <i>x</i> avec <i>x</i> = ${MU} + <i>z</i>${SI}.`,
    expl: `Refus pour <i>x</i> &lt; ${n(a)} ou <i>x</i> &gt; ${n(b)} ; les bornes sont acceptées.`, verif: () => [a - 1, a, mu, b, b + 1].every((x, i) => (Math.abs((x - mu) / s) > z) === [true, false, false, false, true][i]) }; },
() => { const mu = ent(8, 40) * 5, s = un([3, 4, 6, 8]), k = un([2, 3]);
  const T = mel([[`Les deux points d'inflexion ont pour abscisses ${mu - s} et ${mu + s}`, 0], [`Le maximum de la densité est atteint en x = ${mu}`, 0], [`${P(`<i>X</i> &lt; ${mu - k * s}`)} = ${P(`<i>X</i> &gt; ${mu + k * s}`)}`, 0], [`${P(`<i>X</i> = ${mu}`)} = 0`, 0], [`Si ${SI} double, la courbe devient plus haute`, 1], [`Si ${MU} augmente, la courbe devient plus large`, 1], [`${P(`<i>X</i> &lt; ${mu + s}`)} = ${P(`<i>X</i> &gt; ${mu + s}`)}`, 1], [`La courbe est symétrique par rapport à x = ${s}`, 1]]).slice(0, 4);
  if (T.every(x => x[1] === T[0][1])) return s5[4]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: T.map(([l, ok]) => ({ l, ok })), q: `${VX} suit la loi <i>N</i>(${mu} ; ${s}). Vrai ou faux ?`,
    aide: `${MU} place la courbe, ${SI} l'étale. Une probabilité est une aire.`,
    expl: `La courbe est centrée en ${mu}, ses inflexions sont à ${MU} ± ${SI} ; augmenter ${SI} l'aplatit, augmenter ${MU} la déplace.`, verif: () => T.every(([l, ok]) => ok === (l.includes('double') || l.includes('augmente') || l.includes(`par rapport à x = ${s}`) || l === `${P(`<i>X</i> &lt; ${mu + s}`)} = ${P(`<i>X</i> &gt; ${mu + s}`)}` ? 1 : 0)) }; },
() => { const [t, mu, s] = CTX(), [z1, z2, z3] = mel(ZL).slice(0, 3).sort((a, b) => a - b), x = z => n(mu + z * s);
  const L = mel([[P(`<i>X</i> &lt; ${x(z2)}`), `${PHI}(${n(z2)})`], [P(`<i>X</i> &gt; ${x(z2)}`), `1 − ${PHI}(${n(z2)})`], [P(`${x(-z2)} &lt; <i>X</i> &lt; ${x(z2)}`), `2 ${PHI}(${n(z2)}) − 1`], [P(`${x(z1)} &lt; <i>X</i> &lt; ${x(z3)}`), `${PHI}(${n(z3)}) − ${PHI}(${n(z1)})`]]).slice(0, 3);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Relie chaque probabilité à son expression avec ${PHI}.`,
    aide: `Centre chaque borne ; dessine la zone sous la courbe.`,
    expl: L.map(e => `${e[0]} = ${e[1]}`).join(' ; ') + '.', verif: () => new Set(L.map(e => e[1])).size === 3 && proche(Phi(z2) - Phi(-z2), 2 * Phi(z2) - 1, 2e-4) }; },
() => { const [t, mu, s] = CTX(), z = un(ZL), x = mu + z * s;
  return { type: 'ordre', lignes: [`Écrire ${P(`<i>X</i> &gt; ${n(x)}`)} avec ${VX} ∼ <i>N</i>(${mu} ; ${s})`, `Calculer <i>z</i> = ${fr(`${n(x)} − ${mu}`, s)} = ${n(z)}`, `Passer au complément : 1 − ${PHI}(${n(z)})`, `Lire la table : 1 − ${f4(Phi(z))}`, `Conclure : ≈ ${n(arr(100 * (1 - Phi(z)), 1))} % des cas`], q: `Remets la résolution dans l'ordre (contexte : ${t}).`,
    aide: `La table se lit une fois qu'on n'a plus que des ${PHI} de nombres positifs.`,
    expl: `Modèle, centrage-réduction, complément, lecture, conclusion.`, verif: () => proche((x - mu) / s, z) }; },
() => { const mu = ent(30, 60) * 2, s = un([4, 8]), z = un([.25, .5, 1, 1.5, 2]), p = Phi(z);
  return { type: 'cadrans', d: [{ n: '<i>a</i>', min: mu - 25, max: mu + 25, v: mu, axe: 'x' }], ok: [mu - z * s], live: w => `${P(`<i>X</i> &gt; ${w[0]}`)}`, q: `${VX} suit la loi <i>N</i>(${mu} ; ${s}) et ${PHI}(${n(z)}) = ${f4(p)}. Règle <i>a</i> pour que ${P(`<i>X</i> &gt; <i>a</i>`)} = ${f4(p)}.`,
    aide: `Une probabilité supérieure à 0,5 « à droite » : de quel côté de la moyenne se trouve <i>a</i> ?`,
    expl: `${P('<i>X</i> &gt; <i>a</i>')} &gt; 0,5 donc <i>a</i> &lt; ${MU} : <i>a</i> = ${mu} − ${n(z)} × ${s} = ${n(mu - z * s)}.`, verif: () => Number.isInteger(mu - z * s) && proche(1 - aire(-z), p, 1e-4) }; },
() => { const [z, pc] = un([[1, 68], [2, 95], [3, 99.7]]), [t, mu, s] = CTX(), N = un([2000, 4000, 6000, 8000]);
  const bon = Math.round(N * (100 - pc) / 200);
  return { ...choix(n(bon), distincts(n(bon), [N * (100 - pc) / 100, N * pc / 100, N * pc / 200, bon * 4, bon + N / 10].map(v => n(Math.round(v))))), q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Avec la règle 68 – 95 – 99,7, sur ${N} cas, combien environ dépassent ${mu + z * s} ?`,
    aide: `Seul un des deux côtés de la courbe t'intéresse.`,
    expl: `${fr(`100 % − ${n(pc)} %`, 2)} = ${n(arr((100 - pc) / 2, 3))} %, soit environ ${bon} sur ${N}.`, verif: () => Math.abs(N * (1 - aire(z)) - bon) < N * .003 }; },
() => { const Z = mel([-1.5, -1, -.5, .5, 1, 1.5, 2]).slice(0, 3).sort((a, b) => a - b), D = mel([['au tir à l\'arc', 2], ['au lancer d\'anneaux', 8], ['au jeu de massacre', 4]]), M = D.map(() => ent(10, 40)), qui = un(PRENOMS);
  const L = D.map(([nom, s], i) => `${nom} : ${n(M[i] + Z[i] * s)} points (moyenne ${M[i]}, écart-type ${s})`);
  return { type: 'ordre', lignes: L, q: `Les scores suivent des lois normales. Classe les trois résultats de ${qui}, du <b>moins bon</b> au <b>meilleur</b> par rapport aux autres joueurs.`,
    aide: `Des points de jeux différents ne se comparent pas directement : ramène-les sur la même échelle.`,
    expl: D.map(([nom], i) => `${nom} : <i>z</i> = ${n(Z[i])}`).join(' ; ') + '.', verif: () => D.every(([, s], i) => !i || (M[i] + Z[i] * s - M[i]) / s > (M[i - 1] + Z[i - 1] * D[i - 1][1] - M[i - 1]) / D[i - 1][1]) }; }
];

/* ---------- 6. Approximation normale et bilan ---------- */
const APPROX = () => un([[100, .5], [400, .5], [100, .2], [400, .2], [225, .2], [400, .1], [900, .1], [600, .4], [150, .4], [2500, .2], [64, .5], [144, .5], [900, .5], [1600, .2], [625, .2]]);
const SIG = (m, p) => arr(Math.sqrt(m * p * (1 - p)), 6);
const s6 = [
() => { const [m, p] = APPROX(), mu = arr(m * p, 4), s = SIG(m, p), bon = `<i>N</i>(${n(mu)} ; ${n(arr(s, 2))})`;
  return { ...choix(bon, distincts(bon, [`<i>N</i>(${n(mu)} ; ${n(arr(s * s, 2))})`, `<i>N</i>(${n(arr(s, 2))} ; ${n(mu)})`, `<i>N</i>(${n(mu)} ; ${n(arr(Math.sqrt(mu), 2))})`, `<i>N</i>(0 ; 1)`])), q: `${VX} suit la loi <i>B</i>(${m} ; ${n(p)}). Par quelle loi normale peut-on l'approcher ?`,
    aide: `La loi normale d'approximation a la même espérance et le même écart-type que la binomiale.`,
    expl: `${MU} = <i>np</i> = ${n(mu)}, ${SI} = ${rac('<i>npq</i>')} ≈ ${n(arr(s, 2))}.`, verif: () => m * p >= 5 && m * (1 - p) >= 5 && proche(s * s, m * p * (1 - p), 1e-4) }; },
() => { const L = mel([[un([20, 30, 40]), .1], [un([100, 200]), .5], [un([50, 60, 80]), .3], [un([200, 300]), .01], [un([8, 9]), .5], [un([25, 35]), .9], [un([60, 90]), .2]]).slice(0, 3), ok = ([m, p]) => m * p >= 5 && m * (1 - p) >= 5;
  if (L.every(x => ok(x) === ok(L[0]))) return s6[1]();
  return { type: 'bascule', opts: ['oui', 'non'], rows: L.map(([m, p]) => ({ l: `<i>B</i>(${m} ; ${n(p)})`, ok: ok([m, p]) ? 0 : 1 })), q: `L'approximation normale est-elle justifiée pour chaque loi ?`,
    aide: `Deux produits doivent atteindre le seuil, pas seulement <i>n</i>.`,
    expl: L.map(([m, p]) => `<i>B</i>(${m} ; ${n(p)}) : <i>np</i> = ${n(arr(m * p, 2))}, <i>nq</i> = ${n(arr(m * (1 - p), 2))}`).join(' ; ') + ' (il faut les deux ≥ 5).', verif: () => L.every(([m, p]) => ok([m, p]) === (Math.min(p, 1 - p) * m >= 5 - 1e-9)) }; },
() => { const m = ent(20, 90), [t, a, b] = un([['au moins', 1, 0], ['plus de', 2, 0], ['au plus', 3, 0], ['moins de', 4, 0], ['exactement', 5, 0]]), k = ent(10, m - 5);
  const f = [`${P(`<i>Y</i> &gt; ${n(k - .5)}`)}`, `${P(`<i>Y</i> &gt; ${n(k + .5)}`)}`, `${P(`<i>Y</i> &lt; ${n(k + .5)}`)}`, `${P(`<i>Y</i> &lt; ${n(k - .5)}`)}`, `${P(`${n(k - .5)} &lt; <i>Y</i> &lt; ${n(k + .5)}`)}`], i = a - 1;
  return { ...choix(f[i], mel(f.filter((_, j) => j !== i)).slice(0, 3)), q: `${VX} (binomiale, ${m * 3} essais) est approchée par la variable normale <i>Y</i>. Avec la correction de continuité, par quoi remplace-t-on « ${t} ${k} succès » ?`,
    aide: `Le bâton <i>k</i> occupe l'intervalle de <i>k</i> − 0,5 à <i>k</i> + 0,5 : le veux-tu dedans ou dehors ?`,
    expl: `${t} ${k} : ${f[i]}.`, verif: () => { const c = [x => x >= k, x => x > k, x => x <= k, x => x < k, x => x === k][i], g = [y => y > k - .5, y => y > k + .5, y => y < k + .5, y => y < k - .5, y => y > k - .5 && y < k + .5][i]; return [k - 2, k - 1, k, k + 1, k + 2].every(x => c(x) === g(x)); } }; },
() => { const [m, p] = un([[100, .5], [400, .5], [400, .2], [225, .2], [900, .1], [100, .2], [2500, .2]]), mu = m * p, s = SIG(m, p), z0 = un([1, 1.5, 2]), k = Math.round(mu + z0 * s + .5), z = arr((k - .5 - mu) / s, 2), v = arr(1 - Phi(z), 4);
  return { type: 'nombre', avant: `${P(`<i>X</i> ≥ ${k}`)} ≈`, ok: nb(v), tol: .0015, q: `Sur ${m} lancers indépendants, chacun réussit avec la probabilité ${n(p)} : ${VX} ∼ <i>B</i>(${m} ; ${n(p)}). Avec l'approximation normale et la correction de continuité, estime ${P(`<i>X</i> ≥ ${k}`)} (arrondis <i>z</i> au centième).${extrait([...new Set([z, arr((k - mu) / s, 2), arr((k + .5 - mu) / s, 2)])].sort((a, b) => a - b))}`,
    aide: `${MU} = <i>np</i>, ${SI} = ${rac('<i>npq</i>')}, puis on part de ${n(k - .5)}.`,
    expl: `<i>Y</i> ∼ <i>N</i>(${n(mu)} ; ${n(arr(s, 3))}), <i>z</i> = ${n(z)} : 1 − ${f4(Phi(z))} = ${f4(v)}.`, verif: () => { let ex = 0; for (let j = k; j <= m; j++) { let l = j * Math.log(p) + (m - j) * Math.log(1 - p); for (let i = 1; i <= j; i++) l += Math.log((m - j + i) / i); ex += Math.exp(l); } return Math.abs(ex - v) < .012; } }; },
() => { const [m, p] = un([[100, .5], [400, .2], [400, .5], [225, .2], [900, .1], [100, .1], [625, .2], [150, .4]]), mu = m * p, s = SIG(m, p);
  return { type: 'ordre', lignes: [`${VX} ∼ <i>B</i>(${m} ; ${n(p)})`, `Vérifier <i>np</i> ≥ 5 et <i>nq</i> ≥ 5`, `Poser <i>Y</i> ∼ <i>N</i>(${n(arr(mu, 2))} ; ${n(arr(s, 2))})`, `Appliquer la correction de continuité`, `Centrer, réduire et lire la table`], q: `Remets dans l'ordre l'approximation d'une loi binomiale.`,
    aide: `On justifie avant d'utiliser ; on standardise en dernier.`,
    expl: `Modèle, conditions, loi normale, continuité, table.`, verif: () => mu >= 5 && m - mu >= 5 }; },
() => { const L = mel([['nombre de « pile » en 300 lancers d\'une pièce', 'normale approchée'], ['numéro d\'une boule tirée au hasard entre 1 et 50', 'uniforme discrète'], ['nombre de gagnants parmi 8 joueurs, chacun gagnant avec la probabilité 0,2', 'binomiale'], ['temps d\'attente au hasard sur [0 ; 6] min', 'uniforme continue']]).slice(0, 3), m = ent(3, 12);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `Au stand n° ${m}, quel modèle choisis-tu pour chaque grandeur (le plus pratique) ?`,
    aide: `Équiprobabilité, nombre de succès, ou très grand nombre d'essais ?`,
    expl: L.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => new Set(L.map(e => e[1])).size === 3 }; },
() => { const [m, p] = un([[100, .5], [400, .5], [100, .2], [400, .2], [225, .2], [900, .1], [600, .4], [1600, .2], [2500, .2]]), mu = m * p, s = SIG(m, p), k = un([1, 2]), a = Math.round(mu - k * s), b = Math.round(mu + k * s);
  const bon = k === 1 ? '68 %' : '95 %';
  return { ...choix(bon, [k === 1 ? '95 %' : '68 %', '50 %', '99,7 %']), q: `${VX} ∼ <i>B</i>(${m} ; ${n(p)}). En approchant par une loi normale, environ quel pourcentage des résultats tombe entre ${a} et ${b} ?`,
    aide: `Calcule ${MU} et ${SI}, puis compte combien d'écarts-types séparent les bornes de la moyenne.`,
    expl: `${MU} = ${n(mu)}, ${SI} ≈ ${n(arr(s, 2))} : les bornes sont environ ${MU} ± ${k === 1 ? '' : k}${SI}.`, verif: () => { let ex = 0; for (let j = a; j <= b; j++) { let l = j * Math.log(p) + (m - j) * Math.log(1 - p); for (let i = 1; i <= j; i++) l += Math.log((m - j + i) / i); ex += Math.exp(l); } return Math.abs(ex - (k === 1 ? .68 : .95)) < .1; } }; },
() => { const mu = ent(20, 50), z1 = un([-1.5, -1.25, -1, -.5]), z2 = un([.5, 1, 1.5, 2]), s = un([4, 8]), a = mu + z1 * s, b = mu + z2 * s, p1 = Phi(-z1), p2 = Phi(z2);
  return { type: 'cadrans', d: [{ n: MU, min: 10, max: 60, v: 10 }, { n: SI, min: 1, max: 12, v: 1 }], ok: [mu, s], live: w => `<i>N</i>(${w[0]} ; ${w[1]})`, q: `${VX} suit une loi normale. ${P(`<i>X</i> &lt; ${n(a)}`)} = ${f4(arr(1 - p1, 4))} et ${P(`<i>X</i> &lt; ${n(b)}`)} = ${f4(p2)}. Trouve ${MU} et ${SI}.${extrait([...new Set([-z1, z2])].sort((u, v) => u - v))}`,
    aide: `Traduis chaque probabilité en une valeur de <i>z</i> (avec son signe), puis résous le système.`,
    expl: `(${n(a)} − ${MU}) / ${SI} = ${n(z1)} et (${n(b)} − ${MU}) / ${SI} = ${n(z2)} : ${SI} = ${n(s)}, ${MU} = ${mu}.`, verif: () => proche((b - a) / (z2 - z1), s) && proche(a - z1 * s, mu) }; },
() => { const N = un([200, 300, 400, 500]), p = un([.9, .92, .95]), mu = N * p, s = arr(Math.sqrt(N * p * (1 - p)), 6), cap = Math.round(mu + un([1, 1.5, 2]) * s), z = arr((cap + .5 - mu) / s, 2), v = arr(1 - Phi(z), 4);
  return { type: 'nombre', avant: 'Probabilité ≈', ok: nb(v), tol: .0015, q: `Le chapiteau a ${cap} places. On vend ${N} billets ; chaque acheteur vient avec la probabilité ${n(p)}, indépendamment. Avec l'approximation normale (correction de continuité, <i>z</i> au centième), estime la probabilité qu'il <b>manque</b> des places.${extrait([...new Set([z, arr((cap - mu) / s, 2), arr((cap - .5 - mu) / s, 2)])].sort((a, b) => a - b))}`,
    aide: `Il manque des places dès qu'il y a strictement plus de ${cap} venus.`,
    expl: `${P(`<i>X</i> &gt; ${cap}`)} ≈ ${P(`<i>Y</i> ≥ ${n(cap + .5)}`)} avec <i>z</i> = ${n(z)} : 1 − ${f4(Phi(z))} = ${f4(v)}.`, verif: () => proche(1 - aire(z), v, 1e-4) && Math.abs(z - (cap + .5 - mu) / s) < .0051 }; },
() => { const m = ent(150, 900), T = mel([['la loi binomiale est discrète et la loi normale continue', true], [`la correction de continuité remplace ${P('<i>X</i> = <i>k</i>')} par une aire de largeur 1`, true], ['l\'approximation est meilleure quand p est proche de 0,5', true], [`pour Y normale, ${P('<i>Y</i> = <i>k</i>')} est égale à ${P('<i>X</i> = <i>k</i>')}`, false], ['il suffit que n dépasse 30', false], ['on prend pour écart-type de Y le nombre npq', false]]).slice(0, 4);
  if (!T.some(x => x[1])) return s6[9]();
  return { ...multi(T), q: `On approche une loi binomiale <i>B</i>(${m} ; <i>p</i>) par une loi normale. Coche ce qui est exact.`,
    aide: `Pense à la nature (discrète ou continue) des deux variables.`,
    expl: `Y est continue : ${P('<i>Y</i> = <i>k</i>')} = 0 ; il faut <i>np</i> et <i>nq</i> ≥ 5 ; ${SI} = ${rac('<i>npq</i>')}.`, verif: () => T.every(([t, v]) => v === /discrète|largeur|proche/.test(t)) }; }
];

const SECTEURS = [
  { nom: 'Le Guichet', but: 'Lois et répartition', q: s1, idees: ['intervalle', 'escalier', 'bornes', 'propriétés', 'deux dés', 'case', 'cumuler', 'seuil', 'sans remise', 'nature'], recit: `Moi c'est Tombola. Le grand tournoi des forains commence : pour concourir, il faut connaître les lois de chaque stand. Première étape, les tickets.`,
    memo: `Loi de ${VX} : valeurs et probabilités, de somme 1.<br><i>F</i>(<i>x</i>) = ${P('<i>X</i> ≤ <i>x</i>')} : escalier croissant de 0 à 1.<br>${P('<i>a</i> &lt; <i>X</i> ≤ <i>b</i>')} = <i>F</i>(<i>b</i>) − <i>F</i>(<i>a</i>).`, fin: `Les billets sont en règle. Le juge du tournoi veut maintenant des moyennes.` },
  { nom: 'La Roue', but: 'Espérance et variance', q: s2, idees: ['variance', 'König', 'gain net', 'mise juste', 'comparer', 'méthode', 'formules', 'espérance', 'relier', 'la caisse'], recit: `Au stand de la roue, deux jeux peuvent rapporter autant en moyenne et pourtant être très différents. Mesurons le risque.`,
    memo: `${E} = Σ <i>p<sub>i</sub>x<sub>i</sub></i>.<br><i>V</i>(<i>X</i>) = Σ <i>p<sub>i</sub></i>(<i>x<sub>i</sub></i> − ${MU})² = ${E.replace('<i>X</i>', '<i>X</i>²')} − ${MU}².<br>${SI} = ${rac('<i>V</i>')}. Jeu équitable : gain net moyen nul.`, fin: `Le juge hoche la tête. Passons au stand des hasards réguliers.` },
  { nom: 'Les Dés', but: 'Lois uniformes', q: s3, idees: ['variance', 'écart-type', 'répartition', 'formule F', 'autour du centre', 'conditionnelle', 'paramètres', 'inégalités', 'pièges', 'gain'], recit: `Des dés, des numéros tirés, des attentes au hasard : partout, aucune valeur n'est préférée. Sois précis sur les bornes.`,
    memo: `{1 ; … ; <i>n</i>} : ${E} = ${fr('<i>n</i> + 1', 2)}, <i>V</i> = ${fr('<i>n</i>² − 1', 12)}.<br>[<i>a</i> ; <i>b</i>] : ${E} = ${fr('<i>a</i> + <i>b</i>', 2)}, ${SI} = ${fr('<i>b</i> − <i>a</i>', rac(12))}, <i>F</i>(<i>x</i>) = ${fr('<i>x</i> − <i>a</i>', '<i>b</i> − <i>a</i>')}.`, fin: `Sans faute aux dés. À la pêche, on répète les essais.` },
  { nom: 'La Pêche', but: 'Loi binomiale', q: s4, idees: ['exactement', 'au moins deux', 'minimum', 'écart-type', 'paramètres', 'conditions', 'mode', 'méthode', 'expression', 'diagramme'], recit: `Canards, boites à renverser : on recommence le même essai, encore et encore. La loi binomiale est ton meilleur allié.`,
    memo: `<i>B</i>(<i>n</i> ; <i>p</i>) : ${P('<i>X</i> = <i>k</i>')} = C<sub><i>n</i></sub><sup><i>k</i></sup> <i>p<sup>k</sup></i> <i>q</i><sup><i>n − k</i></sup>.<br>${E} = <i>np</i>, ${SI} = ${rac('<i>npq</i>')}.<br>Essais indépendants, <i>p</i> constant.`, fin: `Le tournoi continue sous la cloche de Gauss.` },
  { nom: 'Le Grand Huit', but: 'Loi normale', q: s5, idees: ['une queue', 'intervalle', 'inverse', 'refus', 'propriétés', 'expressions', 'méthode', 'seuil', 'règle', 'comparer'], recit: `Pour noter les grandeurs mesurées, une seule courbe revient sans cesse. Sors la table, Tombola t'attend au sommet.`,
    memo: `<i>Z</i> = ${fr(`<i>X</i> − ${MU}`, SI)} suit <i>N</i>(0 ; 1).<br>${PHI}(−<i>a</i>) = 1 − ${PHI}(<i>a</i>).<br>Retour : <i>x</i> = ${MU} + <i>z</i>${SI}.`, fin: `Le manège s'arrête. Une dernière épreuve sous le chapiteau.` },
  { nom: 'Le Chapiteau', but: 'Approximation et bilan', q: s6, idees: ['modèle normal', 'conditions', 'continuité', 'calcul', 'méthode', 'choisir', 'règle', 'paramètres', 'surréservation', 'vrai'], boss: true, recit: `Finale du tournoi ! Des centaines de spectateurs, des milliers de lancers : il faut remplacer la binomiale par une normale, sans tricher.`,
    memo: `Si <i>np</i> ≥ 5 et <i>nq</i> ≥ 5 : <i>B</i>(<i>n</i> ; <i>p</i>) ≈ <i>N</i>(<i>np</i> ; ${rac('<i>npq</i>')}).<br>Correction : ${P('<i>X</i> ≥ <i>k</i>')} ≈ ${P('<i>Y</i> &gt; <i>k</i> − 0,5')}.`, fin: `Victoire ! Tombola t'offre la coupe du tournoi : tu maîtrises toutes les lois de la foire.` }
];

const API = { code: '6GUAA2', titre: 'Le Chamboule-tout', sujet: 'Lois de probabilités, 6e (4 périodes)', accroche: `Le grand tournoi des forains commence. Tombola te prête ses boites à renverser : pour les gagner, il faut maîtriser les lois de probabilités.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
