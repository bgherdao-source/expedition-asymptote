/* 4UAA5 : deuxième degré. Chaque fonction de SECTEURS[i].q fabrique une question avec des nombres au hasard.
   verif() refait le calcul par un autre chemin et rend vrai si la réponse prévue est bonne (utilisé par Jeux/tester.js). */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const { ent, un, mel, sauf, X, FX, F, PI, MI, n, sg, par, fr, rat, rac, pt, P, val, coef, fac, canon, facto, ensemble, bloc, choix, multi, valeurs, vignette, distincts } = O;
const Y = '<i>y</i>', D = 'Δ', S2 = '<sup>2</sup>', x1 = `${X}<sub>1</sub>`, x2 = `${X}<sub>2</sub>`;
const dev = (a, p, h) => [a, -2 * a * p, a * p * p + h];             // a(x-p)²+h développé
const devf = (a, u, v) => [a, -a * (u + v), a * u * v];              // a(x-u)(x-v) développé
const delta = c => c[1] ** 2 - 4 * c[0] * c[2];
const proche = (u, v) => Math.abs(u - v) < 1e-6;
const pq = (a, haut, bas) => a > 0 ? haut : bas;
const racines = c => { const d = delta(c); return d < 0 ? [] : [(-c[1] - Math.sqrt(d)) / 2 / c[0], (-c[1] + Math.sqrt(d)) / 2 / c[0]].sort((x, y) => x - y); };
const egalF = (f, g) => [-7, -2.3, 0, 1.7, 4, 9].every(x => Math.abs(f(x) - g(x)) < 1e-6);
/* vérifie un ensemble [intervalle, point, ...] avec une condition */
const bonEnsemble = (pts, ok, cond) => { const b = [pts[0] - 2, ...pts, pts.at(-1) + 2]; return ok.every((v, i) => v === !!cond(i % 2 ? pts[(i - 1) / 2] : (i === 0 ? b[0] : i === ok.length - 1 ? b.at(-1) : (pts[i / 2 - 1] + pts[i / 2]) / 2))); };

/* ---------- 1. Lire une parabole ---------- */
const s1 = [
() => { const a = un([-2, -1, -.5, .5, 1, 2]), p = ent(-3, 3), h = pq(a, ent(-4, 1), ent(-1, 4)), f = x => a * (x - p) ** 2 + h;
  return { type: 'cadrans', d: [{ n: X, min: -6, max: 6, v: p === 5 ? 4 : 5, axe: 'x' }, { n: Y, min: -6, max: 6, v: 5, axe: 'y' }], ok: [p, h], draw: (v, fin) => ({ f, viseur: v, ...(fin ? { points: [[p, h]], eclat: [p, h], av: [p] } : {}) }),
    q: `Voici le graphique d'une fonction du deuxième degré. Place le viseur sur le <b>sommet</b> de la parabole.`,
    aide: `Le sommet est le point le plus ${pq(a, 'bas', 'haut')} de cette parabole. Touche-le sur le graphique ou règle les cadrans.`,
    expl: `Le sommet est le point ${pt(p, h)}. L'axe de symétrie est la droite ${X} = ${n(p)}.`, verif: () => proche(f(p + 1), f(p - 1)) && f(p) === h }; },
() => { const a = un([-1, 1]) * un([.5, 1]), p = un([-2, -1, 1, 2]), h = un([0, 0, ent(1, 3), -ent(1, 3)]), f = x => a * (x - p) ** 2 + h, c = f(0), si = v => v < 0 ? 0 : v > 0 ? 2 : 1;
  return { type: 'bascule', opts: ['négatif', 'nul', 'positif'], g: { f }, fin: { f, points: [[p, h], [0, c]], eclat: [p, h] }, rows: [{ l: '<i>a</i>', ok: si(a) }, { l: '<i>c</i>', ok: si(c) }, { l: `l'ordonnée du sommet`, ok: si(h) }],
    q: `${FX} = <i>a</i>${X}${S2} + <i>b</i>${X} + <i>c</i>. Retrouve le signe de chaque nombre sur le graphique.`,
    aide: `<i>a</i> donne le sens de la concavité. <i>c</i> = ${F}(0) : c'est la hauteur où la courbe coupe l'axe vertical.`,
    expl: `Concavité vers le ${pq(a, 'haut', 'bas')} : <i>a</i> est ${pq(a, 'positif', 'négatif')}. La courbe coupe l'axe vertical en ${n(c)}. Le sommet est à la hauteur ${n(h)}.`, verif: () => Math.sign(f(9)) === Math.sign(a) }; },
() => { const al = mel([1, 2, 3, 4, 5, 6]).slice(0, 3), be = mel([4, 5, 6, 7, 8, 9]).slice(0, 3), L = al.map((p, i) => [un([-1, -.5, -2]), p, be[i]]), cas = ent(0, 2), bon = L.reduce((m, e) => (cas === 0 ? e[1] < m[1] : cas === 1 ? e[1] > m[1] : e[2] > m[2]) ? e : m);
  return { ...choix(canon(...bon), L.filter(e => e !== bon).map(e => canon(...e))), q: `Trois fusées partent. ${X} est le temps (en s), ${FX} la hauteur (en dizaines de mètres). Laquelle ${['éclate la <b>première</b>', 'éclate la <b>dernière</b>', 'éclate le <b>plus haut</b>'][cas]} ? (Elles éclatent au sommet.)`,
    aide: `Dans <i>a</i>(${X} − <i>α</i>)${S2} + <i>β</i>, le sommet est (<i>α</i> ; <i>β</i>) : <i>α</i> donne le moment, <i>β</i> donne la hauteur.`,
    expl: `Sommets : ${L.map(e => pt(e[1], e[2])).join(', ')}. ${cas === 2 ? `La plus grande hauteur est ${bon[2]}` : `Le temps le plus ${cas ? 'grand' : 'petit'} est ${bon[1]} s`}.`, verif: () => L.every(([a, p, h]) => a < 0 && a * (p + .1 - p) ** 2 + h < h) && new Set(al).size === 3 && new Set(be).size === 3 }; },
() => { const d = un([1, 2, 3, 4]), p = ent(5, 7) - (d === 4 ? 1 : 0), u = p - d, v = p + d, k = 8 / d / d, f = x => -k * (x - u) * (x - v);
  return { type: 'nombre', avant: `${X} =`, ok: [u + v, 2], g: { f, fen: [0, 12, -2, 10], pas: [1, 1], sol: true, points: [[u, 0], [v, 0]] }, fin: { f, fen: [0, 12, -2, 10], sol: true, points: [[u, 0], [v, 0], [p, 8]], av: [p], eclat: [p, 8] },
    q: `Une fusée décolle du sol en ${X} = ${n(u)} et retombe en ${X} = ${n(v)}. Elle éclate au sommet. En quelle valeur de ${X} ?`,
    aide: `La parabole est symétrique : le sommet est juste <b>au milieu</b> des deux zéros.`,
    expl: `Moyenne des zéros : ${fr(`${n(u)} + ${n(v)}`, 2)} = ${n(p)}. C'est aussi l'axe de symétrie.`, verif: () => proche(f(p), 8) && proche(f(p - 1), f(p + 1)) }; },
() => { const a = un([-3, -2, -1, 1, 2, 3]), p = sauf(-5, 5, 0), h = sauf(-5, 5, 0, p, -p), f = x => a * (x - p) ** 2 + h, max = a < 0, m = max ? 'maximum' : 'minimum', croit = Math.random() < .5;
  return { ...multi([[`${F} a un ${m} en ${X} = ${n(p)}`, true], [`${F} a un ${m} en ${X} = ${n(h)}`, false], [`La concavité est tournée vers le ${max ? 'haut' : 'bas'}`, false], [`${F} est ${croit === max ? 'croissante' : 'décroissante'} sur ]${MI} ; ${n(p)}]`, croit], [`Le graphique passe par le point ${pt(p, h)}`, true]]),
    q: `Coche tout ce qui est vrai pour${bloc(`${FX} = ${canon(a, p, h)}`)}`,
    aide: `Le sommet est ${pt(p, h)}. L'extremum est atteint à l'<b>abscisse</b> du sommet.`,
    expl: `<i>a</i> = ${n(a)} ${max ? '&lt;' : '&gt;'} 0 : ${F} a un ${m} en ${X} = ${n(p)}. Avant ${n(p)}, elle est ${max ? 'croissante' : 'décroissante'}.`, verif: () => (max ? f(p - 1) < f(p) && f(p + 1) < f(p) : f(p + 1) > f(p) && f(p - 1) > f(p)) && ((croit === max) === (f(p - 2) < f(p - 1))) === croit }; },
() => { const p = un([1, 2, 3]), h = un([1, 2]), a = un([1, .5]), L = [[a, p, -h], [a, -p, -h], [-a, p, h], [-a, -p, h]];
  return { type: 'paires', L: L.map(c => canon(...c)), R: L.map(([k, q, b]) => vignette(x => k * (x - q) ** 2 + b)), q: `Chaque tir a sa formule. Relie chaque expression à son graphique.`,
    aide: `Regarde d'abord la concavité (signe du coefficient du carré), puis l'abscisse du sommet. ${fac(-p)}${S2} est nul en ${X} = ${n(-p)}.`,
    expl: `Signe devant le carré : sens de la concavité. Valeur qui annule le carré : abscisse du sommet. Nombre ajouté : hauteur du sommet.`, verif: () => new Set(L.map(String)).size === 4 }; },
() => { const a = un([-2, -1, 1, 2]), p = ent(-5, 5), h = ent(-5, 5), c = dev(a, p, h);
  return { type: 'bascule', opts: ['croissante', 'décroissante'], rows: [{ l: `sur ]${MI} ; ${n(p)}]`, ok: a > 0 ? 1 : 0 }, { l: `sur [${n(p)} ; ${PI}[`, ok: a > 0 ? 0 : 1 }], q: `Le sommet de la parabole a pour abscisse ${n(p)}. Comment varie ${F} ?${bloc(`${FX} = ${P(c)}`)}`,
    aide: `Le coefficient de ${X}${S2} est ${n(a)}. La parabole monte-t-elle ou descend-elle avant son sommet ?`,
    expl: `<i>a</i> = ${n(a)} ${a > 0 ? '&gt; 0 : la fonction descend jusqu\'au sommet, puis monte' : '&lt; 0 : la fonction monte jusqu\'au sommet, puis descend'}.`, verif: () => (val(c, p + 2) > val(c, p + 1)) === (a > 0) }; },
() => { const a = un([-1, 1]), d = un([1, 2]), p = ent(-2, 2), h = a > 0 ? ent(-4, 1) : ent(-1, 4), k = a * d * d + h, f = x => a * (x - p) ** 2 + h, bons = [p - d, p + d], faux = mel([...new Set([p, k, p + d + 1, p - d - 1, h])].filter(v => !bons.includes(v))).slice(0, 3);
  return { ...multi([...bons.map(v => [n(v), true]), ...faux.map(v => [n(v), false])]), g: { f }, fin: { f, ah: [k], points: bons.map(v => [v, k]), eclat: [p, h] }, q: `Lis sur le graphique toutes les solutions de l'équation <b>${FX} = ${n(k)}</b>.`,
    aide: `Place-toi à la hauteur ${n(k)} sur l'axe vertical, puis cherche tous les points de la courbe à cette hauteur. On lit leurs <b>abscisses</b>.`, expl: `La droite horizontale à la hauteur ${n(k)} coupe la parabole en ${X} = ${n(p - d)} et en ${X} = ${n(p + d)}.`, verif: () => bons.every(v => f(v) === k) && faux.every(v => f(v) !== k) }; },
() => { const p = ent(-3, 3), h = ent(-4, 4), K = mel([.25, .5, 1, 2, 3, 5]).slice(0, 4).sort((a, b) => a - b).map(k => k * un([-1, 1]));
  return { type: 'ordre', lignes: K.map(a => canon(a, p, h)), q: `Quatre fusées ont le même sommet. Classe leurs paraboles de la plus <b>large</b> (évasée) à la plus <b>étroite</b>.`,
    aide: `Avance d'une unité à partir du sommet : de combien la courbe monte-t-elle ou descend-elle ? Le signe ne change que le sens.`,
    expl: `Plus la valeur absolue de <i>a</i> est grande, plus la parabole est étroite : ici ${K.map(a => n(Math.abs(a))).join(' ; ')} pour |<i>a</i>|.`,
    verif: () => { const e = K.map(a => Math.abs((a * (p + 1 - p) ** 2 + h) - h)); return e.every((v, i) => !i || v > e[i - 1]); } }; },
() => { const a = un([-3, -2, -1, 1, 2, 3]), k = ent(1, 2), s0 = ent(-4, 3), p = s0 + k + .5, c = ent(-5, 9), f = x => c + a * ((x - p) ** 2 - .25), xs = [0, 1, 2, 3, 4].map(i => s0 + i), ys = xs.map(f), m = a < 0 ? 'maximum' : 'minimum';
  return { type: 'nombre', avant: `${X} =`, ok: [Math.round(2 * p), 2], q: `Voici des valeurs d'une fonction du deuxième degré. En quelle valeur de ${X} atteint-elle son <b>${m}</b> ?${valeurs(X, xs, FX, ys)}`,
    aide: `La parabole est symétrique. Cherche deux colonnes qui ont la même image : l'axe est à mi-chemin.`,
    expl: `${F}(${n(p - .5)}) = ${F}(${n(p + .5)}) = ${n(c)} : l'axe de symétrie est au milieu, le ${m} est atteint en ${X} = ${n(p)}.`,
    verif: () => ys[k] === ys[k + 1] && ys.every((y, i) => i === k || i === k + 1 || (a > 0 ? y > ys[k] : y < ys[k])) && proche((xs[k] + xs[k + 1]) / 2, p) }; }
];

/* ---------- 2. Les trois écritures ---------- */
const s2 = [
() => { const a = un([-3, -2, -1, 1, 2, 3]), p = sauf(-6, 6, 0), h = ent(-8, 8), c = dev(a, p, h);
  return { type: 'nombre', avant: `${X} =`, ok: [p, 1], q: `Quelle est l'abscisse du sommet ?${bloc(`${FX} = ${P(c)}`)}`,
    aide: `L'abscisse du sommet est ${fr('−<i>b</i>', '2<i>a</i>')}. Ici <i>a</i> = ${n(a)} et <i>b</i> = ${n(c[1])}.`,
    expl: `${fr('−<i>b</i>', '2<i>a</i>')} = ${fr(n(-c[1]), n(2 * a))} = ${n(p)}.`, verif: () => proche(val(c, p + 1), val(c, p - 1)) }; },
() => { const p = sauf(-4, 4, 0), h = ent(-5, 5), c = dev(1, p, h);
  return { type: 'cadrans', d: [{ n: '<i>α</i>', min: -6, max: 6, v: 0 }, { n: '<i>β</i>', min: -9, max: 9, v: h === 0 ? 1 : 0 }], ok: [p, h], live: v => `${FX} = (${X} − ${par(v[0])})${S2} + ${par(v[1])}`,
    q: `Règle <i>α</i> et <i>β</i> pour écrire la forme canonique de${bloc(`${FX} = ${P(c)}`)}`,
    aide: `${P([1, c[1]])} est le début de ${canon(1, p, 0)} = ${P(dev(1, p, 0))}. Que faut-il ajouter pour retrouver ${n(c[2])} ?`,
    expl: `${canon(1, p, 0)} = ${P(dev(1, p, 0))}. Pour arriver à ${n(c[2])}, on ajoute ${n(h)} : ${FX} = ${canon(1, p, h)}.`, verif: () => egalF(x => (x - p) ** 2 + h, x => val(c, x)) }; },
() => { const a = un([2, 3]), p = ent(1, 5), c0 = sauf(1, 20, a * p * p), h = c0 - a * p * p, s = un([-1, 1]), q = p * s;
  return { type: 'ordre', lignes: [`${P([a, -2 * a * q, c0])}`, `${a}(${P([1, -2 * q, 0])}) + ${c0}`, `${a}(${P([1, -2 * q, q * q])} − ${q * q}) + ${c0}`, `${a}${fac(q)}${S2} − ${a * q * q} + ${c0}`, canon(a, q, h)],
    q: `Remets les étapes dans l'ordre : de la forme développée à la forme canonique.`, aide: `On met d'abord ${a} en évidence dans les deux premiers termes. Ensuite, on fait apparaitre un carré parfait.`,
    expl: `On met ${a} en évidence, on ajoute et on retire ${q * q}, on reconnait ${fac(q)}${S2}, puis on calcule : sommet ${pt(q, h)}.`, verif: () => egalF(x => a * (x - q) ** 2 + h, x => val([a, -2 * a * q, c0], x)) }; },
() => { const a = un([-2, -1, 2, 3]), p = sauf(-4, 4, 0), h = sauf(-6, 6, 0), c = dev(a, p, h), l = [[a, 0, a * p * p + h], [a, -c[1], c[2]], [a, c[1] / 2, c[2]], [a, c[1], p * p + h], [a, c[1], c[2] - 2 * h]].map(k => P(k)).filter(k => k !== P(c));
  return { ...choix(P(c), [...new Set(l)].slice(0, 3)), q: `Développe et réduis :${bloc(`${FX} = ${canon(a, p, h)}`)}`,
    aide: `Commence par le carré : ${fac(p)}${S2} = ${P(dev(1, p, 0))}. Puis distribue ${n(a)}.`, expl: `${n(a)}(${P(dev(1, p, 0))})${sg(h)} = ${P(c)}.`, verif: () => egalF(x => a * (x - p) ** 2 + h, x => val(c, x)) }; },
() => { let u, v; do { u = ent(-5, 4); v = ent(u + 1, 6); } while ((u + v) % 2 || !u || !v || u + v === 0); const a = un([-1, 1, 2]), p = (u + v) / 2, h = a * (p - u) * (p - v), c = devf(a, u, v);
  return { type: 'paires', L: [P(c), canon(a, p, h), facto(a, u, v)], R: [`coupe l'axe vertical en ${n(c[2])}`, `sommet ${pt(p, h)}`, `zéros : ${n(u)} et ${n(v)}`], q: `Trois écritures de la <b>même</b> fonction. Relie chacune à ce qu'elle montre sans calcul.`,
    aide: `La forme développée donne ${F}(0), la forme canonique donne le sommet, la forme factorisée donne les zéros.`, expl: `Les trois écritures sont égales. On choisit celle qui montre ce qu'on cherche.`,
    verif: () => egalF(x => val(c, x), x => a * (x - p) ** 2 + h) && egalF(x => val(c, x), x => a * (x - u) * (x - v)) }; },
() => { const a = un([1, 2, -1]), b = ent(-2, 3), c = ent(0, 5), xs = [0, 1, 2, 3, 4], q = xs.map(x => a * x * x + b * x + c), m = sauf(-4, 5, 0), k0 = ent(1, 3), k3 = ent(1, 4), T = y => valeurs(X, xs, Y, y), d1 = q.slice(1).map((y, i) => y - q[i]);
  return { ...choix(T(q), [T(xs.map(x => m * x + c + 1)), T(xs.map(x => k0 * 2 ** x)), T(xs.map(x => x ** 3 + k3))]), q: `Quel tableau peut venir d'une fonction du <b>deuxième degré</b> ?`,
    aide: `Calcule les différences entre deux valeurs voisines, puis les différences de ces différences. Pour le deuxième degré, ces <b>différences secondes</b> sont constantes et non nulles.`,
    expl: `Différences : ${d1.map(n).join(' ; ')}. Différences secondes : toujours ${n(2 * a)}. C'est la signature du deuxième degré.`, verif: () => d1.slice(1).every((v, i) => v - d1[i] === 2 * a) }; },
() => { const p = ent(-4, 5), d = ent(1, 6), y = ent(-9, 20), u = p - d, v = p + d, g = Math.random() < .5;
  return { type: 'nombre', avant: `${X} =`, ok: [g ? v : u, 1], q: `Une parabole a pour axe de symétrie ${X} = ${n(p)}. On sait que ${F}(${n(g ? u : v)}) = ${n(y)}. Quel <b>autre</b> réel a aussi pour image ${n(y)} ?`,
    aide: `${n(g ? u : v)} est à ${d} unité${d > 1 ? 's' : ''} de l'axe. Va aussi loin de l'autre côté.`, expl: `De l'autre côté de ${n(p)}, à la même distance ${d} : ${n(g ? v : u)}.`, verif: () => u + v === 2 * p }; },
() => { const a = un([-2, -1, 1, 2, 3]), p = sauf(-4, 4, 0), h = sauf(-6, 6, 0), c = dev(a, p, h), V = mel([true, false, un([true, false]), un([true, false])]), y1 = val(c, 1), min = a > 0;
  const R = [[`Le graphique coupe l'axe vertical en ${pt(0, V[0] ? c[2] : h)}`, V[0] || c[2] === h], [`L'axe de symétrie est ${X} = ${n(V[1] ? p : -p)}`, V[1]], [`Le graphique passe par ${pt(1, V[2] ? y1 : y1 - 2 * c[1] || y1 + 2)}`, V[2]], [`${F} a un ${(V[3] ? min : !min) ? 'minimum' : 'maximum'} en ${X} = ${n(p)}`, V[3]]];
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: mel(R).map(r => ({ l: r[0], ok: r[1] ? 0 : 1 })), q: `Contrôle l'étiquette de cette fusée : vrai ou faux ?${bloc(`${FX} = ${P(c)}`)}`,
    aide: `${F}(0) se lit dans le terme constant. L'axe a pour équation ${X} = ${fr('−<i>b</i>', '2<i>a</i>')}. Pour un point, calcule l'image.`,
    expl: `${F}(0) = ${n(c[2])}, ${F}(1) = ${n(y1)}, axe ${X} = ${n(p)}, et <i>a</i> = ${n(a)} : ${min ? 'minimum' : 'maximum'} en ${X} = ${n(p)}.`,
    verif: () => proche(val(c, 0), c[2]) && proche(val(c, p + 3), val(c, p - 3)) && (val(c, p + 1) > val(c, p)) === min && R.filter(r => !r[1]).length > 0 }; },
() => { let u, v; do { u = ent(-6, 4); v = ent(u + 1, 6); } while (!u || !v || u + v === 0 || (u + v) % 2); const a = un([-2, -1, 1, 2, 3]), p = (u + v) / 2, h = a * (p - u) * (p - v), c = devf(a, u, v), g = (k, r, s) => x => k * (x - r) * (x - s), k = (q, b) => x => a * (x - q) ** 2 + b;
  const bons = mel([[facto(a, u, v), g(a, u, v)], [canon(a, p, h), k(p, h)]]).slice(0, un([1, 2])), faux = mel([[facto(a, -u, -v), g(a, -u, -v)], [canon(a, -p, h), k(-p, h)], [canon(a, p, -h), k(p, -h)], [facto(-a, u, v), g(-a, u, v)]]).slice(0, 4 - bons.length), L = [...bons, ...faux];
  return { ...multi(L.map((e, i) => [e[0], i < bons.length])), q: `Coche toutes les écritures égales à${bloc(`${FX} = ${P(c)}`)}`,
    aide: `Une écriture fausse se démasque vite : calcule ${F}(0), ou l'image d'un zéro annoncé.`, expl: `${P(c)} = ${facto(a, u, v)} = ${canon(a, p, h)}.`,
    verif: () => L.every((e, i) => egalF(e[1], x => val(c, x)) === (i < bons.length)) }; },
() => { const a = un([-3, -2, 2, 3, -1, 1]), p = sauf(-4, 4, 0), d = ent(1, 4), u = p - d, v = p + d, h = -a * d * d, bon = canon(a, p, h);
  const faux = distincts(bon, [canon(a, -p, h), canon(a, p, -h), canon(a, p, Math.abs(a) === 1 ? a * (p * p - d * d) || h - 1 : -d * d), canon(-a, p, h), canon(a, p, 2 * h)]);
  return { ...choix(bon, faux), q: `Quelle est la forme canonique de cette fonction ?${bloc(`${FX} = ${facto(a, u, v)}`)}`,
    aide: `L'axe de symétrie passe au milieu des deux zéros. La hauteur du sommet est l'image de cette valeur.`,
    expl: `Zéros ${n(u)} et ${n(v)} : <i>α</i> = ${n(p)}. <i>β</i> = ${F}(${n(p)}) = ${n(h)}. Donc ${FX} = ${bon}.`,
    verif: () => egalF(x => a * (x - p) ** 2 + h, x => a * (x - u) * (x - v)) }; }
];

/* ---------- 3. Équations ---------- */
const s3 = [
() => { const cas = ent(0, 1), k = ent(2, 9), a = un([2, 3, 4, 5]);
  if (cas) { const r = sauf(-7, 7, 0), c = [a, -a * r, 0]; return { ...choix(`0 et ${n(r)}`, [`${n(r)} seulement`, `0 et ${n(-r)}`, `${n(a)} et ${n(r)}`]), q: `Résous sans calculer ${D} :${bloc(`${P(c)} = 0`)}`, aide: `Mets ${a}${X} en évidence, puis utilise la règle du produit nul.`, expl: `${a}${X}${fac(r)} = 0 : ${X} = 0 ou ${X} = ${n(r)}.`, verif: () => val(c, r) === 0 }; }
  const c = [a, 0, -a * k * k]; return { ...choix(`${n(-k)} et ${n(k)}`, [`${n(k)} seulement`, `${n(-k * k)} et ${n(k * k)}`, 'aucune solution']), q: `Résous sans calculer ${D} :${bloc(`${P(c)} = 0`)}`, aide: `Isole ${X}${S2}. Un nombre positif a <b>deux</b> racines carrées opposées.`, expl: `${X}${S2} = ${k * k}, donc ${X} = ${n(-k)} ou ${X} = ${k}.`, verif: () => val(c, k) === 0 && val(c, -k) === 0 }; },
() => { const a = un([-3, -2, -1, 1, 2, 3]), b = sauf(-7, 7, 0), c = sauf(-6, 6, 0), d = b * b - 4 * a * c;
  return { type: 'nombre', avant: `${D} =`, ok: [d, 1], q: `Calcule le discriminant.${bloc(`${P([a, b, c])} = 0`)}`, aide: `${D} = <i>b</i>${S2} − 4<i>ac</i> avec <i>a</i> = ${n(a)}, <i>b</i> = ${n(b)}, <i>c</i> = ${n(c)}. Attention aux signes !`,
    expl: `${D} = ${par(b)}${S2} − 4 · ${par(a)} · ${par(c)} = ${n(b * b)}${sg(-4 * a * c)} = ${n(d)}.`, verif: () => proche(d, d < 0 ? delta([a, b, c]) : (a * (racines([a, b, c])[1] - racines([a, b, c])[0])) ** 2) }; },
() => { const L = mel([0, 1, 2]).map(k => { let a, b, c; if (k === 1) { const p = sauf(-5, 5, 0); a = un([-1, 1]); [a, b, c] = dev(a, p, 0); } else do { a = un([-2, -1, 1, 2, 3]); b = sauf(-6, 6, 0); c = sauf(-7, 7, 0); } while (Math.sign(b * b - 4 * a * c) !== k - 1); return { k, c: [a, b, c] }; });
  return { type: 'bascule', opts: ['0', '1', '2'], rows: L.map(e => ({ l: `${P(e.c)} = 0`, ok: e.k })), q: `Combien de solutions réelles a chaque équation ?`, aide: `Calcule ${D}. S'il est positif : 2 solutions. Nul : 1. Négatif : aucune.`,
    expl: `Discriminants, dans l'ordre : ${L.map(e => n(delta(e.c))).join(' ; ')}.`, verif: () => L.every(e => new Set(racines(e.c).map(r => r.toFixed(6))).size === e.k) }; },
() => { const [b0, c0] = un([[5, 6], [10, 24], [13, 30]]), b = b0 * un([-1, 1]), c = c0 * un([-1, 1]), k = ent(0, 3), c2 = k === 0 ? -c : c, d2 = k === 1 ? b * b + 4 * c2 : b * b - 4 * c2, r = Math.sqrt(d2), b2 = k === 2 ? b : -b, S = [(b2 - r), (b2 + r)].map(v => k === 3 ? v : v / 2), L = [`${P([1, b, c2])} = 0`, `${D} = ${n(d2)}`, `${X} = ${fr(`${n(b2)} ± ${n(r)}`, 2)}`, `S = {${n(S[0])} ; ${n(S[1])}}`];
  return { type: 'choix', opts: L, ok: k, q: `Un apprenti résout ${P([1, b, 0])} = ${n(-c)}. Il a fait <b>une</b> erreur, puis il a bien continué. À quelle ligne s'est-il trompé ?`, aide: `Vérifie chaque ligne à partir de la précédente : signes du premier membre, ${D} = <i>b</i>${S2} − 4<i>ac</i>, puis −<i>b</i> au numérateur, puis la division par 2.`,
    expl: [`En passant ${n(-c)} dans l'autre membre, il change de signe : ${P([1, b, c])} = 0.`, `${D} = ${n(b * b)} − 4 · ${par(c)} = ${n(b * b - 4 * c)}.`, `Au numérateur, on écrit −<i>b</i> = ${n(-b)}.`, `Il faut encore diviser par 2 : ${n(S[0] / 2)} et ${n(S[1] / 2)}.`][k], verif: () => Number.isInteger(r) && Math.abs(S[0]) < 99 && !S.every(v => proche(v * v + b * v + c, 0)) && Number.isInteger(S[0]) }; },
() => { const u = sauf(-6, 5, 0), v = sauf(u + 1, 7, 0, -u), s = u + v, p = u * v;
  return { type: 'cadrans', libre: true, d: [{ n: x1, min: -9, max: 9, v: 0 }, { n: x2, min: -9, max: 9, v: 0 }], ok: [u, v], live: w => `somme : ${n(w[0] + w[1])} &nbsp; produit : ${n(w[0] * w[1])}`, q: `Trouve les deux solutions avec leur somme et leur produit.${bloc(`${P([1, -s, p])} = 0`)}`,
    aide: `Dans ${X}${S2} − S${X} + P = 0, S est la somme et P le produit. Ici S = ${n(s)} et P = ${n(p)}.`, expl: `${par(u)} + ${par(v)} = ${n(s)} et ${par(u)} · ${par(v)} = ${n(p)} : les solutions sont ${n(u)} et ${n(v)}.`, verif: () => proche(val([1, -s, p], u), 0) && proche(val([1, -s, p], v), 0) }; },
() => { const u = sauf(-5, 5, 0), v = sauf(-5, 5, 0, u, -u), k = ent(1, 3) * un([-1, 1]), s = u + v, p = u * v, c = [1, -s, p];
  return { type: 'ordre', lignes: [`${P([1, 0, p])} = ${P([s, 0])}`, `${P(c)} = 0`, `${D} = ${n(delta(c))}`, `${X} = ${fr(`${n(s)} ± ${n(Math.abs(u - v))}`, 2)}`, `S = {${n(Math.min(u, v))} ; ${n(Math.max(u, v))}}`], q: `Remets la résolution dans l'ordre.`, aide: `On ramène d'abord tous les termes dans le même membre pour avoir 0 à droite.`,
    expl: `Tout dans un membre, puis ${D}, puis la formule, puis l'ensemble des solutions.`, verif: () => proche(u * u + p, s * u) && proche(v * v + p, s * v) }; },
() => { const k = ent(2, 7), r = sauf(-6, 6, 0), t = un([2, 3]), c = un([[2, 5, -4], [3, -2, -7], [2, -3, -6], [1, 5, -3], [3, 4, -5]]), M = [`isoler ${X}${S2}`, `mettre ${X} en évidence`, `utiliser ${D}`];
  return { type: 'bascule', opts: M, rows: mel([{ l: `${P([t, 0, -t * k])} = 0`, ok: 0 }, { l: `${P([t, -t * r, 0])} = 0`, ok: 1 }, { l: `${P(c)} = 0`, ok: 2 }]), q: `Quelle est la méthode la plus rapide pour chaque équation ?`, aide: `Regarde quel terme manque : celui en ${X}, ou le terme constant ?`,
    expl: `Pas de terme en ${X} : on isole ${X}${S2}. Pas de terme constant : on met ${X} en évidence. Équation complète sans solution évidente : ${D}.`, verif: () => !Number.isInteger(Math.sqrt(delta(c))) && delta(c) > 0 }; },
() => { const a = ent(1, 3), b = ent(a + 1, 5), neg = Math.random() < .4, A = neg ? -a * a : a * a, B = b * b, vrai = neg ? [-b, b] : [-b, -a, a, b], faux = neg ? [-a, a, B] : [A + B, B === 4 ? 16 : B, 0].filter((v, i, l) => l.indexOf(v) === i && !vrai.includes(v));
  return { ...multi([...vrai.map(v => [n(v), true]), ...faux.map(v => [n(v), false])]), q: `Coche toutes les solutions.${bloc(`${P([1, 0, -A - B, 0, A * B])} = 0`)}`, aide: `Pose ${Y} = ${X}${S2} : ${P([1, -A - B, A * B], Y)} = 0. Résous, puis reviens à ${X}.`,
    expl: `${Y} = ${n(A)} ou ${Y} = ${n(B)}. ${neg ? `${X}${S2} = ${n(A)} est impossible, et` : `${X}${S2} = ${n(A)} donne ±${a} ;`} ${X}${S2} = ${B} donne ±${b}.`, verif: () => [...vrai, ...faux].every(v => (v ** 4 - (A + B) * v * v + A * B === 0) === vrai.includes(v)) }; },
() => { const k = ent(2, 7), r = sauf(-7, 7, 0), s = sauf(-6, 6, 0), m = ent(1, 9), q = ent(1, 4), p = sauf(-5, 5, 0, q, -q), S = l => l.length ? `S = {${l.slice().sort((a, b) => a - b).map(n).join(' ; ')}}` : 'S = ∅';
  const T = [[`${X}<sup>2</sup> = ${k * k}`, [-k, k], x => x * x - k * k], [`${P([1, -r, 0])} = 0`, [0, r], x => x * x - r * x], [`${P([1, -2 * s, s * s])} = 0`, [s], x => (x - s) ** 2], [`${P([1, 0, m])} = 0`, [], x => x * x + m], [`${fac(p)}<sup>2</sup> = ${q * q}`, [p - q, p + q], x => (x - p) ** 2 - q * q]];
  let L; do L = mel(T).slice(0, 4); while (new Set(L.map(e => S(e[1]))).size < 4);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => S(e[1])), q: `Relie chaque équation à son ensemble de solutions.`,
    aide: `Inutile de calculer ${D} : regarde la forme. Un carré peut-il être négatif ? Peut-on mettre ${X} en évidence ?`,
    expl: L.map(e => `${e[0]} : ${S(e[1])}`).join('<br>'),
    verif: () => L.every(e => { const z = []; for (let x = -15; x <= 15; x++) if (e[2](x) === 0) z.push(x); return S(z) === S(e[1]); }) }; },
() => { const w = ent(2, 12), d = ent(1, 8), A = w * (w + d), [nom, un1] = un([['Une affiche', 'dm'], ['Un terrain de tir', 'm'], ['Une bâche', 'm'], ['Un panneau', 'dm'], ['Une plateforme', 'm']]);
  return { type: 'nombre', avant: 'largeur =', apres: un1, ok: [w, 1], q: `${nom} rectangulaire a une longueur qui dépasse sa largeur de ${d} ${un1}. Son aire est de ${A} ${un1}<sup>2</sup>. Quelle est sa largeur ?`,
    aide: `Appelle ${X} la largeur. Écris l'aire, puis ramène tout dans le même membre. Une longueur est positive.`,
    expl: `${X}(${X} + ${d}) = ${A}, donc ${P([1, d, -A])} = 0 : ${X} = ${w} ou ${X} = ${n(-w - d)}. Seule la solution positive convient : ${w} ${un1}.`,
    verif: () => { const z = []; for (let x = 1; x <= 40; x++) if (x * (x + d) === A) z.push(x); return z.length === 1 && z[0] === w; } }; }
];

/* ---------- 4. Signe et inéquations ---------- */
const SY = { '>': '&gt;', '<': '&lt;', '≥': '≥', '≤': '≤' }, cond = { '>': v => v > 1e-9, '<': v => v < -1e-9, '≥': v => v > -1e-9, '≤': v => v < 1e-9 };
const ens = (a, s) => { const dehors = (s === '>' || s === '≥') === (a > 0), b = s === '≥' || s === '≤'; return [dehors, b, !dehors, b, dehors]; };
const s4 = [
() => { const u = ent(-4, 0), v = ent(u + 2, 5), a = un([-1, 1]) * (v - u <= 4 ? 1 : v - u <= 6 ? .5 : .25), s = un(['>', '<', '≥', '≤']), f = x => a * (x - u) * (x - v), ok = ens(a, s), b = ok[0] ? [[-9, u], [v, 9]] : [[u, v]];
  return { type: 'zones', pts: [u, v], ok, g: { f }, fin: { f, bandes: b, points: ok[1] ? [[u, 0], [v, 0]] : [], trous: ok[1] ? [] : [[u, 0], [v, 0]], eclat: [(u + v) / 2, f((u + v) / 2)] }, q: `Pour quelles valeurs de ${X} a-t-on <b>${FX} ${SY[s]} 0</b> ?`,
    aide: `Cherche où la courbe est ${s === '>' || s === '≥' ? 'au-dessus' : 'en dessous'} de l'axe horizontal. ${ok[1] ? 'Les zéros conviennent aussi.' : 'En un zéro, la fonction vaut 0 : il ne convient pas.'}`, expl: `La courbe est ${s === '>' || s === '≥' ? 'au-dessus' : 'en dessous'} de l'axe sur ${ensemble([u, v], ok)}.`, verif: () => bonEnsemble([u, v], ok, x => cond[s](f(x))) }; },
() => { const a = un([-2, -1, 1, 2]), u = ent(-5, 2), v = ent(u + 1, 6), c = devf(a, u, v), e = a > 0 ? '+' : '−', i = a > 0 ? '−' : '+';
  return { type: 'tableau', tete: [X, '', n(u), '', n(v), ''], lignes: [{ l: FX, c: [null, null, null, null, null] }], opts: ['+', '−', '0'], ok: [e, '0', i, '0', e], q: `Complète le tableau de signes de${bloc(`${FX} = ${P(c)}`)}dont les zéros sont ${n(u)} et ${n(v)}.`,
    aide: `À l'extérieur des zéros, ${FX} a le signe de <i>a</i> = ${n(a)}.`, expl: `Signe de <i>a</i> (${e}) à l'extérieur des zéros, signe contraire (${i}) entre les zéros.`, verif: () => (val(c, u - 1) > 0) === (a > 0) && proche(val(c, u), 0) && (val(c, (u + v) / 2) > 0) === (a < 0) }; },
() => { const a = un([-1, 1, 1, 2]), u = ent(-6, 3), v = ent(u + 1, 7), s = un(['>', '<', '≥', '≤']), c = devf(a, u, v), ok = ens(a, s);
  return { type: 'zones', pts: [u, v], ok, q: `Résous l'inéquation. Les zéros du trinôme sont déjà sur l'axe.${bloc(`${P(c)} ${SY[s]} 0`)}`, aide: `<i>a</i> = ${n(a)} : le trinôme est ${a > 0 ? 'positif' : 'négatif'} à l'extérieur de ses zéros.`, expl: `Solution : ${ensemble([u, v], ok)}.`, verif: () => bonEnsemble([u, v], ok, x => cond[s](val(c, x))) }; },
() => { const nul = Math.random() < .5, a = un([-1, 1, 2, -2]), p = sauf(-4, 4, 0), h = nul ? 0 : Math.sign(a) * ent(1, 5), s = un(['>', '<', '≥', '≤']), c = dev(a, p, h), R = ['ℝ', '∅', `{${n(p)}}`, `ℝ \\ {${n(p)}}`], t = [val(c, p - 1), val(c, p)].map(v => cond[s](v)), bon = t[0] ? (t[1] ? 0 : 3) : (t[1] ? 2 : 1);
  return { ...choix(R[bon], R.filter((_, i) => i !== bon)), q: `Résous. Regarde bien le discriminant : ${D} = ${n(delta(c))}.${bloc(`${P(c)} ${SY[s]} 0`)}`, aide: nul ? `${D} = 0 : le trinôme s'écrit ${canon(a, p, 0)}. Il s'annule seulement en ${n(p)}.` : `${D} &lt; 0 : le trinôme garde toujours le signe de <i>a</i> = ${n(a)}.`,
    expl: nul ? `${canon(a, p, 0)} est ${a > 0 ? 'positif' : 'négatif'} partout, sauf en ${n(p)} où il est nul. Solution : ${R[bon]}.` : `Le trinôme est toujours ${a > 0 ? 'positif' : 'négatif'}, sans jamais s'annuler. Solution : ${R[bon]}.`, verif: () => { const g = [-9, -5.5, p - .1, p, p + .1, 5.5, 9].map(x => cond[s](val(c, x))); return bon === 0 ? g.every(b => b) : bon === 1 ? !g.some(b => b) : bon === 2 ? g.every((b, i) => b === (i === 3)) : g.every((b, i) => b === (i !== 3)); } }; },
() => { const u = -ent(1, 5), v = sauf(1, 6, -u), s = u + v, p = u * v;
  return { type: 'ordre', lignes: [`${X}${S2} ≤ ${P([s, -p])}`, `${P([1, -s, p])} ≤ 0`, `Zéros du trinôme : ${n(u)} et ${n(v)}`, `Le trinôme est négatif entre ses zéros`, `S = [${n(u)} ; ${n(v)}]`], q: `Remets la résolution de l'inéquation dans l'ordre.`, aide: `On compare toujours à <b>zéro</b> : tout passe d'abord dans le membre de gauche.`, expl: `Tout à gauche, zéros, signe, puis ensemble des solutions.`, verif: () => bonEnsemble([u, v], [false, true, true, true, false], x => x * x <= s * x - p + 1e-9) }; },
() => { const f = a => dev(a, ent(-4, 4), Math.sign(a) * ent(1, 4)), g = () => { const a = un([-1, 1]), u = ent(-4, 2); return devf(a, u, ent(u + 1, 5)); }, L = mel([[f(un([1, 2])), 0], [f(un([-1, -2])), 1], [g(), 2]]);
  return { type: 'bascule', opts: ['toujours &gt; 0', 'toujours &lt; 0', 'change de signe'], rows: L.map(([c, k]) => ({ l: P(c), ok: k })), q: `Quel est le signe de chaque trinôme quand ${X} parcourt ℝ ?`, aide: `Si ${D} &lt; 0, le trinôme garde partout le signe de <i>a</i>. Si ${D} &gt; 0, il change de signe.`, expl: `Discriminants : ${L.map(([c]) => n(delta(c))).join(' ; ')}. Quand ${D} &lt; 0, c'est le signe de <i>a</i> qui décide.`,
    verif: () => L.every(([c, k]) => { const v = []; for (let x = -9; x <= 9; x += .25) v.push(val(c, x)); return k === 0 ? v.every(y => y > 0) : k === 1 ? v.every(y => y < 0) : v.some(y => y > 0) && v.some(y => y < 0); }) }; },
() => { const t1 = ent(1, 3), t2 = ent(t1 + 1, 6), H = 5 * t1 * t2, V = 5 * (t1 + t2), f = t => -5 * t * t + V * t, m = Math.ceil(f((t1 + t2) / 2) / 20) * 20 + 20, T = Math.ceil(V / 5) + 1, fen = [0, T, -m / 10, m], pas = [1, m > 120 ? 40 : 20];
  return { type: 'nombre', apres: 's', ok: [t2 - t1, 1], g: { f, a: V / 5, fen, pas, ah: [H] }, fin: { f, a: V / 5, fen, pas, ah: [H], bandes: [[t1, t2]], points: [[t1, H], [t2, H]], eclat: [(t1 + t2) / 2, f((t1 + t2) / 2)] }, q: `La hauteur d'une fusée (en m) après <i>t</i> secondes est <i>h</i>(<i>t</i>) = ${P([-5, V, 0], '<i>t</i>')}. Pendant combien de temps est-elle à ${H} m de haut <b>ou plus</b> ?`,
    aide: `Résous ${P([-5, V, 0], '<i>t</i>')} ≥ ${H}. En divisant par −5 : ${P([1, -t1 - t2, t1 * t2], '<i>t</i>')} ≤ 0.`, expl: `Zéros de ${P([1, -t1 - t2, t1 * t2], '<i>t</i>')} : ${t1} et ${t2}. La fusée est assez haute de ${t1} s à ${t2} s, soit ${t2 - t1} s.`, verif: () => proche(f(t1), H) && proche(f(t2), H) }; },
() => { const L = mel([-3, -2, -1, 1, 2, 3, 4]).slice(0, 3).sort((a, b) => a - b), k = ent(0, 2), b = L[k], [u, v] = L.filter((_, i) => i !== k), N = x => (x - u) * (x - v), si = y => Math.abs(y) < 1e-9 ? '0' : y > 0 ? '+' : '−', xs = [L[0] - 1, L[0], (L[0] + L[1]) / 2, L[1], (L[1] + L[2]) / 2, L[2], L[2] + 1], ok = xs.map(x => x === b ? '∄' : si(N(x) / (x - b)));
  return { type: 'tableau', tete: [X, '', n(L[0]), '', n(L[1]), '', n(L[2]), ''], lignes: [{ l: P(devf(1, u, v)), c: xs.map(x => si(N(x))) }, { l: P([1, -b]), c: xs.map(x => si(x - b)) }, { l: 'quotient', c: xs.map(() => null) }], opts: ['+', '−', '0', '∄'], ok, q: `Complète la ligne du quotient ${fr(P(devf(1, u, v)), P([1, -b]))}.`,
    aide: `Même signe en haut et en bas : +. Signes contraires : −. Le quotient n'existe pas (∄) quand le dénominateur est nul.`, expl: `Le quotient s'annule en ${n(u)} et ${n(v)} ; il n'existe pas en ${n(b)}.`, verif: () => N(u) === 0 && ok.filter(o => o === '∄').length === 1 && ok.filter(o => o === '0').length === 2 }; },
() => { const u = ent(-4, 1), v = u + ent(2, 4), a = un([-2, -1, 1, 2]), s = un(['>', '<', '≥', '≤']), c = devf(a, u, v), ok = x => cond[s](a * (x - u) * (x - v));
  let L; do L = mel([...new Set([u - 2, u - 1, u, u + 1, v - 1, v, v + 1, v + 2])]).slice(0, 5); while (!L.some(ok) || L.every(ok));
  L.sort((x, y) => x - y);
  return { type: 'multi', opts: L.map(n), ok: L.map(ok), q: `Coche toutes les valeurs de ${X} qui sont solutions de${bloc(`${P(c)} ${SY[s]} 0`)}`,
    aide: `Tu peux remplacer ${X} par chaque valeur, ou chercher les zéros puis le signe. Attention aux zéros eux-mêmes.`,
    expl: `Zéros ${n(u)} et ${n(v)}, <i>a</i> = ${n(a)}. Solution : ${ensemble([u, v], ens(a, s))}.`, verif: () => L.every(x => cond[s](val(c, x)) === ok(x)) }; },
() => { const s = un(['>', '<', '≥', '≤']), carre = Math.random() < .5, k = ent(2, 9), r = sauf(-9, 9, 0, 1, -1), pts = carre ? [-k, k] : [0, r].sort((x, y) => x - y), etat = ens(1, s), bon = ensemble(pts, etat), g = s === '>' || s === '≥', f = s === '≥' || s === '≤', seuil = carre ? k : r;
  const faux = distincts(bon, [ensemble([seuil], g ? [false, f, true] : [true, f, false]), ensemble(pts, etat.map((e, i) => i % 2 ? e : !e)), ensemble(pts, etat.map((e, i) => i % 2 ? !e : e)), ensemble(pts, [false, f, true, f, false])]);
  const gauche = `${X}<sup>2</sup>`, droite = carre ? n(k * k) : P([r, 0]), h = x => carre ? x * x - k * k : x * x - r * x;
  return { ...choix(bon, faux), q: `Quel est l'ensemble des solutions ?${bloc(`${gauche} ${SY[s]} ${droite}`)}`,
    aide: carre ? `Ne prends pas la racine des deux membres : ramène à ${P([1, 0, -k * k])} ${SY[s]} 0, puis cherche les zéros.` : `Ne divise pas par ${X}, dont le signe est inconnu : ramène tout à gauche, puis mets ${X} en évidence.`,
    expl: `${P(carre ? [1, 0, -k * k] : [1, -r, 0])} ${SY[s]} 0. Zéros : ${n(pts[0])} et ${n(pts[1])}. Le trinôme est positif à l'extérieur des zéros : S = ${bon}.`,
    verif: () => bonEnsemble(pts, etat, x => cond[s](h(x))) && ensemble(pts, etat) === bon }; }
];

/* ---------- 5. Construire l'expression ---------- */
const s5 = [
() => { const a = un([-1, -.5, .5, 1]), p = sauf(-3, 3, 0), h = pq(a, -ent(1, 4), ent(1, 4)), f = x => a * (x - p) ** 2 + h;
  return { type: 'cadrans', d: [{ n: '<i>a</i>', vals: [-2, -1, -.5, .5, 1, 2], v: a === 2 ? 1 : 2 }, { n: '<i>α</i>', min: -5, max: 5, v: 0 }, { n: '<i>β</i>', min: -5, max: 5, v: 0 }], ok: [a, p, h], live: v => `${FX} = ${canon(...v)}`, draw: (v, fin) => ({ fantome: fin ? null : { f }, f: x => v[0] * (x - v[1]) ** 2 + v[2], ...(fin ? { points: [[p, h]], eclat: [p, h] } : {}) }),
    q: `Règle le tir pour que ta parabole recouvre la trajectoire en pointillé.`, aide: `Place d'abord le sommet avec <i>α</i> et <i>β</i>. Ensuite, avance d'une unité : de combien la courbe monte-t-elle ou descend-elle ? C'est <i>a</i>.`, expl: `Sommet ${pt(p, h)} et <i>a</i> = ${n(a)} : ${FX} = ${canon(a, p, h)}.`, verif: () => proche(f(p + 1) - h, a) }; },
() => { const a = un([-1, 1]), p = un([-3, -2, -1, 1, 2, 3]), h = pq(a, -ent(1, 4), ent(1, 4)), f = x => a * (x - p) ** 2 + h;
  return { ...choix(canon(a, p, h), [canon(a, -p, h), canon(-a, p, h), P([a, p, h])]), g: { f }, fin: { f, points: [[p, h]], eclat: [p, h] }, q: `Quelle est l'expression de cette fonction ?`, aide: `Lis le sommet (<i>α</i> ; <i>β</i>), puis remplace dans <i>a</i>(${X} − <i>α</i>)${S2} + <i>β</i>. Attention au signe devant <i>α</i>.`, expl: `Sommet ${pt(p, h)}, concavité vers le ${pq(a, 'haut', 'bas')} : ${FX} = ${canon(a, p, h)}.`, verif: () => f(p) === h }; },
() => { const a = sauf(-4, 4, 0), p = ent(-3, 4), h = ent(-6, 6), d = un([-2, -1, 1, 2]), x0 = p + d, y0 = a * d * d + h;
  return { type: 'nombre', avant: '<i>a</i> =', ok: [a, 1], q: `Une parabole a pour sommet ${pt(p, h)} et passe par le point ${pt(x0, y0)}. Que vaut <i>a</i> ?`, aide: `${FX} = <i>a</i>${p ? fac(p) : X}${S2}${h ? sg(h) : ''}. Remplace ${X} par ${n(x0)} et ${FX} par ${n(y0)}.`, expl: `${n(y0)} = <i>a</i> · ${par(d)}${S2}${h ? sg(h) : ''}, donc ${d * d === 1 ? '' : d * d}<i>a</i> = ${n(y0 - h)} et <i>a</i> = ${n(a)}.`, verif: () => a * (x0 - p) ** 2 + h === y0 }; },
() => { const u = -ent(1, 5), v = sauf(1, 6, -u), a = un([1, 2, 3]), L = mel([[a, u, v], [-a, u, v], [a, -v, -u], [-a, -v, -u]]).slice(0, 3);
  return { type: 'paires', L: L.map(([k, r, s]) => `Zéros ${n(r)} et ${n(s)}, ${F}(0) = ${n(k * r * s)}`), R: L.map(e => facto(...e)), q: `Trois fiches de tir ont perdu leur formule. Relie chaque fiche à la bonne expression.`,
    aide: `Un zéro ${n(u)} donne le facteur ${fac(u)}. Ensuite, remplace ${X} par 0 pour choisir le signe de <i>a</i>.`, expl: L.map(([k, r, s]) => `${n(k)} · ${par(-r)} · ${par(-s)} = ${n(k * r * s)}`).join(' ; ') + '.', verif: () => L.every(([k, r, s]) => { const c = devf(k, r, s); return val(c, r) === 0 && val(c, s) === 0 && c[2] === k * r * s; }) && new Set(L.map(([k, r, s]) => [r, s, k * r * s].join())).size === 3 }; },
() => { const a = un([2, 3, -2, -1]), u = sauf(-5, 4, 0), v = sauf(u + 1, 6, 0, -u), c = devf(a, u, v);
  return { type: 'cadrans', libre: true, d: [{ n: x1, min: -7, max: 7, v: 0 }, { n: x2, min: -7, max: 7, v: 0 }], ok: [u, v], live: w => `${facto(a, ...w)} = ${P(devf(a, ...w))}`, q: `Factorise : trouve ${x1} et ${x2}.${bloc(`${P(c)} = ${coef(a)}(${X} − ${x1})(${X} − ${x2})`)}`, aide: `${x1} et ${x2} sont les zéros du trinôme. Divise d'abord par ${n(a)} : ${P(c.map(k => k / a))} = 0.`, expl: `Les zéros sont ${n(u)} et ${n(v)} : ${P(c)} = ${facto(a, u, v)}.`, verif: () => proche(val(c, u), 0) && proche(val(c, v), 0) }; },
() => { const u = sauf(-5, 5, 0), v = sauf(-5, 5, 0, u, -u), w = sauf(-5, 5, 0, u, v), H = P(devf(1, u, v)), B = P(devf(1, u, w)), R = (h, b) => fr(P([1, -h]), P([1, -b]));
  return { ...choix(R(v, w), [R(-v, -w), rat(v, w), '1']), q: `Simplifie, pour ${X} ≠ ${n(u)} et ${X} ≠ ${n(w)} :${bloc(fr(H, B))}`, aide: `Factorise en haut et en bas. ${n(u)} est un zéro commun : ${fac(u)} se simplifie.`, expl: `${fr(fac(u) + fac(v), fac(u) + fac(w))} = ${R(v, w)}.`, verif: () => { const x = 7.3; return proche((x - u) * (x - v) / ((x - u) * (x - w)), (x - v) / (x - w)); } }; },
() => { const u = sauf(-6, 6, 0), v = sauf(-6, 6, 0, u, -u), c = devf(1, u, v), bons = [u, v], faux = mel([...new Set([-u, -v, u + v, u * v])].filter(w => w && !bons.includes(w))).slice(0, 3);
  return { ...multi([...bons.map(w => [fac(w), true]), ...faux.map(w => [fac(w), false])]), q: `Coche tous les facteurs qui apparaissent quand on factorise${bloc(P(c))}`, aide: `${fac(3)} est un facteur si 3 est un zéro. Cherche deux nombres dont la somme est ${n(u + v)} et le produit ${n(u * v)}.`,
    expl: `Les zéros sont ${n(u)} et ${n(v)} : ${P(c)} = ${facto(1, u, v)}.`, verif: () => bons.every(w => val(c, w) === 0) && faux.length > 1 && faux.every(w => val(c, w) !== 0) }; },
() => { const p = un([2, 3, 4, 5]), h = un([4, 5, 6, 8, 9]), f = x => -h / p / p * x * (x - 2 * p), fen = [0, 12, -2, 10];
  return { type: 'nombre', avant: '<i>a</i> =', ok: [-h, p * p], tol: .006, g: { f, a: 2 * p, de: 0, fen, sol: true, points: [[0, 0], [p, h], [2 * p, 0]] }, fin: { f, a: 2 * p, de: 0, fen, sol: true, points: [[0, 0], [2 * p, 0]], eclat: [p, h] }, q: `Une fusée part de l'origine et éclate en ${pt(p, h)}. Trouve <i>a</i> dans ${FX} = <i>a</i>(${X} − ${p})${S2} + ${h}. (Une fraction est acceptée.)`, aide: `La courbe passe par (0 ; 0). Remplace ${X} et ${FX} par 0.`, expl: `0 = <i>a</i> · ${p * p} + ${h}, donc <i>a</i> = ${rat(-h, p * p)}.`, verif: () => proche(f(0), 0) && proche(f(p), h) && proche(f(p + 1), -h / p / p + h) }; },
() => { const u = sauf(-5, 3, 0), v = sauf(u + 1, 6, 0), a = un([-3, -2, -1, 2, 3]), x0 = sauf(-4, 5, u, v, 0), k = (x0 - u) * (x0 - v), y0 = a * k;
  return { type: 'ordre', lignes: [`${FX} = <i>a</i>${fac(u)}${fac(v)}`, `${F}(${n(x0)}) = <i>a</i> · ${par(x0 - u)} · ${par(x0 - v)} = ${n(y0)}`, `${coef(k)}<i>a</i> = ${n(y0)}`, `<i>a</i> = ${n(a)}`, `${FX} = ${facto(a, u, v)}`], q: `Une parabole a pour zéros ${n(u)} et ${n(v)} et passe par ${pt(x0, y0)}. Remets la recherche de sa formule dans l'ordre.`,
    aide: `On part de la forme qui utilise les zéros. Le point sert ensuite à trouver <i>a</i>.`, expl: `Forme factorisée, point remplacé, calcul de <i>a</i> = ${n(a)}, puis formule complète.`,
    verif: () => proche(val(devf(a, u, v), x0), y0) && y0 / k === a }; },
() => { let u, v; do { u = ent(-5, 3); v = ent(u + 2, 5); } while (!u || !v || u + v === 0 || (u + v) % 2); const a = un([-2, -1, 1, 2]), p = (u + v) / 2, h = a * (p - u) * (p - v), y0 = a * u * v;
  const E = mel([[P(devf(a, u, v)), x => val(devf(a, u, v), x)], [canon(a, p, h), x => a * (x - p) ** 2 + h]]).slice(0, un([1, 2]));
  const M = mel([[facto(a, -u, -v), x => a * (x + u) * (x + v)], [facto(-a, u, v), x => -a * (x - u) * (x - v)], [canon(a, -p, h), x => a * (x + p) ** 2 + h], [P([a, -a * (u + v), -y0]), x => a * x * x - a * (u + v) * x - y0]]).slice(0, 4 - E.length), L = mel([...E.map(e => [...e, 0]), ...M.map(e => [...e, 1])]);
  return { type: 'bascule', opts: ['convient', 'ne convient pas'], rows: L.map(e => ({ l: e[0], ok: e[2] })), q: `Il faut une fonction dont les zéros sont ${n(u)} et ${n(v)} et telle que ${F}(0) = ${n(y0)}. Quelles formules conviennent ?`,
    aide: `Teste les trois conditions : l'image de ${n(u)}, celle de ${n(v)} et celle de 0. Une seule qui échoue suffit.`, expl: `Les bonnes formules sont égales à ${facto(a, u, v)}.`,
    verif: () => L.every(([, f, k]) => (proche(f(u), 0) && proche(f(v), 0) && proche(f(0), y0)) === (k === 0)) }; }
];

/* ---------- 6. Le Grand Final : modéliser ---------- */
const s6 = [
() => { const w = ent(8, 60), L = 4 * w;
  return { type: 'nombre', avant: `${X} =`, apres: 'm', ok: [w, 1], q: `Zone de tir : on ferme un rectangle avec ${L} m de barrières. Le quatrième côté est la Meuse. ${X} est la largeur (perpendiculaire à l'eau). Quelle valeur de ${X} donne l'aire <b>maximale</b> ?`, aide: `Longueur : ${L} − 2${X}. Aire : ${X}(${L} − 2${X}) = ${P([-2, L, 0])}. Où est le sommet ?`, expl: `Le sommet de ${P([-2, L, 0])} a pour abscisse ${fr(n(-L), n(-4))} = ${w}. Aire correspondante : ${w} · ${2 * w} = ${n(2 * w * w)} m${S2}.`, verif: () => { const A = x => x * (L - 2 * x); return A(w) > A(w - .1) && A(w) > A(w + .1); } }; },
() => { const p0 = ent(4, 9), k = un([10, 20, 25]), N = k * ent(p0 + 3, p0 + 9), E = (s, r) => `(${p0} ${s} ${X})(${N} ${r} ${k}${X})`, R = x => (p0 + x) * (N - k * x);
  return { ...choix(E('+', '−'), [E('−', '+'), E('+', '+'), `(${p0} + ${k}${X})(${N} − ${X})`]), q: `À ${p0} € la place, ${N} personnes viennent voir le spectacle. Chaque euro de plus fait perdre ${k} spectateurs. On augmente le prix de ${X} euros. Quelle expression donne la <b>recette</b> ?`, aide: `Recette = prix d'une place × nombre de spectateurs. Écris chacun des deux après ${X} euros d'augmentation.`,
    expl: `Prix : ${p0} + ${X}. Spectateurs : ${N} − ${k}${X}. On multiplie les deux.`, verif: () => R(0) === p0 * N && R(1) === (p0 + 1) * (N - k) }; },
() => { const k = un([.5, .25]), L = k === .5 ? un([4, 6, 8]) : un([6, 8, 10, 12]), H = k * L * L, d = ent(1, L - 1), y = H - k * d * d, f = x => H - k * x * x, m = H + (H > 18 ? 6 : 4), pas = [2, H > 18 ? 5 : 2], fen = [-L - 2, L + 2, -m / 10, m];
  return { type: 'nombre', apres: 'm', ok: [y * 4, 4], g: { f, de: -L, a: L, fen, pas }, fin: { f, de: -L, a: L, fen, pas, points: [[d, y]], eclat: [0, H] }, q: `Une arche en forme de parabole a pour équation ${Y} = −${n(k)}${X}${S2} + ${n(H)} (en m, axe au milieu). Quelle est la hauteur libre à ${d} m de l'axe ?`, aide: `Remplace ${X} par ${d} dans l'équation.`, expl: `${Y} = −${n(k)} · ${d * d} + ${n(H)} = ${n(y)} m.`, verif: () => proche(f(L), 0) && proche(f(-d), y) }; },
() => { const A = [-2, -1, -.5, -.25], a = un([-1, -.5, -.25]), z = a === -1 ? un([4, 6]) : a === -.5 ? un([6, 8]) : un([10, 12]), x0 = un(Array.from({ length: z - 1 }, (_, i) => i + 1).filter(x => -a * x * (z - x) <= 10)), y0 = -a * x0 * (z - x0), f = x => a * x * (x - z), fen = [0, 13, -2, 11];
  return { type: 'cadrans', d: [{ n: '<i>a</i>', vals: A, v: -2 }, { n: '<i>z</i>', min: 1, max: 12, v: 3 }], ok: [a, z], live: v => `${FX} = ${coef(v[0])}${X}(${X} − ${v[1]})`, draw: (v, fin) => ({ f: x => v[0] * x * (x - v[1]), de: 0, a: v[1], fen, pas: [1, 1], sol: true, cible: [x0, y0], points: [[0, 0], [z, 0]], ...(fin ? { eclat: [z / 2, f(z / 2)] } : {}) }),
    q: `La fusée part de l'origine. Elle doit traverser la cible et retomber au point marqué sur le sol. Règle ${FX} = <i>a</i>${X}(${X} − <i>z</i>).`, aide: `<i>z</i> est le point de chute : ${z}. Ensuite, la cible ${pt(x0, y0)} donne <i>a</i>.`, expl: `Point de chute : <i>z</i> = ${z}. Cible : ${n(y0)} = <i>a</i> · ${x0} · ${par(x0 - z)}, donc <i>a</i> = ${n(a)}.`, verif: () => proche(f(x0), y0) && y0 <= 10 }; },
() => { let u, v; do { u = ent(-6, 5); v = ent(u + 1, 7); } while (!u || !v || u + v === 0 || (u + v) % 2); const a = un([-2, -1, 1, 2]), c = devf(a, u, v), p = (u + v) / 2, h = val(c, p), max = a < 0;
  return { ...multi([[`Zéros : ${n(u)} et ${n(v)}`, true], [`Sommet : ${pt(p, h)}`, true], [`${max ? 'Maximum' : 'Minimum'} en ${X} = ${n(p)}`, true], [`${D} &lt; 0`, false], [`Coupe l'axe vertical en ${n(-c[2])}`, false], [`Positive entre ses zéros`, max]]), q: `Portrait complet ! Coche tout ce qui est vrai.${bloc(`${FX} = ${P(c)}`)}`, aide: `Trouve d'abord les zéros (${D} = ${n(delta(c))}). L'extremum est atteint au milieu des zéros.`,
    expl: `${FX} = ${facto(a, u, v)} = ${canon(a, p, h)}. Elle coupe l'axe vertical en ${n(c[2])}.`, verif: () => proche(val(c, u), 0) && proche(val(c, v), 0) && c[2] !== 0 && (val(c, p) > 0) === max }; },
() => { const u = ent(-3, 0), v = ent(u + 2, 3), q = ent(1, 4), f = x => x * x - q, D1 = [u + v, -q - u * v], M = x => D1[0] * x + D1[1], lo = -6, hi = 10, e = [[u, v], [-v, -u]];
  const T = l => `${n(l[0])} et ${n(l[1])}`, L = [...new Set([T([-v, -u]), T([u, v + 1]), T([u - 1, v]), T([u - 1, v + 1])])].filter(t => t !== T([u, v])).slice(0, 3);
  return { ...choix(T([u, v]), L), g: { f, droites: [D1], fen: [-8, 8, lo, hi] }, fin: { f, droites: [D1], fen: [-8, 8, lo, hi], points: [[u, f(u)], [v, f(v)]], eclat: [0, -q] }, q: `En quelles abscisses la droite ${Y} = ${P(D1)} coupe-t-elle la parabole ${Y} = ${P([1, 0, -q])} ?`, aide: `Résous ${P([1, 0, -q])} = ${P(D1)}, puis vérifie sur le graphique.`, expl: `${P([1, -u - v, u * v])} = 0 : ${X} = ${n(u)} ou ${X} = ${n(v)}.`, verif: () => proche(f(u), M(u)) && proche(f(v), M(v)) }; },
() => { const a = un([-1, 1]), p = ent(-3, 3), h = a > 0 ? ent(-4, 1) : ent(-1, 4), cas = ent(0, 1), f = x => a * (x - p) ** 2 + h, ok = [a > 0 ? cas === 1 : cas === 0, false, a > 0 ? cas === 0 : cas === 1], k0 = h + (ok[2] ? 2 : -2);
  return { type: 'zones', pts: [h], ok, g: { f }, fin: { f, ah: [k0], points: [[p, h]], eclat: [p, h] }, q: `Lis sur le graphique : pour quelles valeurs de <i>k</i> l'équation <b>${FX} = <i>k</i></b> a-t-elle <b>${['deux solutions', 'aucune solution'][cas]}</b> ? Colorie l'axe des <i>k</i>.`,
    aide: `Imagine une droite horizontale à la hauteur <i>k</i>. Fais-la monter, puis descendre : combien de fois coupe-t-elle la parabole ?`,
    expl: `Le sommet est à la hauteur ${n(h)} et la parabole ${a > 0 ? 'monte' : 'descend'} de chaque côté. ${cas ? 'La droite ne la touche pas' : 'La droite la coupe deux fois'} quand <i>k</i> ${ok[2] ? '&gt;' : '&lt;'} ${n(h)}.`,
    verif: () => [h - 1, h, h + 1].every((k, i) => ok[i] === ((k - h) / a > 0 ? cas === 0 : k === h ? false : cas === 1)) }; },
() => { const g = un([2, 3, 4, 5]), p = ent(2, 8), t = 2 * p, H = g * p * p, f = x => -g * x * x + 2 * g * p * x, m = Math.ceil(H / 40) * 40 + 20, fen = [0, t + 1, -m / 10, m], pas = [1, H > 100 ? 40 : 20];
  return { type: 'bascule', opts: [n(p), n(t), n(H)], rows: [{ l: `Elle éclate au sommet après … s`, ok: 0 }, { l: `Sa hauteur est alors de … m`, ok: 2 }, { l: `Sans éclater, elle toucherait le sol après … s`, ok: 1 }], g: { f, a: t, de: 0, fen, pas }, fin: { f, a: t, de: 0, fen, pas, points: [[t, 0]], eclat: [p, H] }, q: `Dernière fusée ! Sa hauteur en mètres est <i>h</i>(<i>t</i>) = ${P([-g, 2 * g * p, 0], '<i>t</i>')}. Complète la fiche de tir.`, aide: `Sol : résous <i>h</i>(<i>t</i>) = 0. Sommet : au milieu des deux zéros. Hauteur : l'image de cette valeur.`, expl: `Zéros : 0 et ${t}. Sommet en <i>t</i> = ${p} s, à la hauteur <i>h</i>(${p}) = ${n(H)} m.`, verif: () => proche(f(p), H) && proche(f(t), 0) && f(p) > f(p + .1) }; },
() => { const trois = Math.random() < .5, w = ent(4, 30), L = trois ? 4 * w : 4 * w, l2 = trois ? L : L / 2, k = trois ? 2 : 1, A = x => x * (l2 - k * x);
  return { type: 'ordre', lignes: [`Longueur : ${l2} − ${k === 1 ? '' : k}${X}`, `<i>A</i>(${X}) = ${X}(${l2} − ${k === 1 ? '' : k}${X})`, `<i>A</i>(${X}) = ${P([-k, l2, 0])}`, `Sommet en ${X} = ${w}`, `Donc l’aire est maximale pour <i>x</i> = ${n(w)}`], q: trois ? `On ferme trois côtés d'un rectangle avec ${L} m de barrières (le quatrième est un mur) ; ${X} est la largeur. Remets la recherche de l'aire maximale dans l'ordre.` : `On ferme les quatre côtés d'un rectangle avec ${L} m de barrières ; ${X} est la largeur. Remets la recherche de l'aire maximale dans l'ordre.`,
    aide: `Exprime d'abord l'autre dimension en fonction de ${X}. L'aire vient après, puis son sommet.`,
    expl: `Longueur, puis aire, développement, abscisse du sommet ${fr(n(-l2), n(-2 * k))} = ${w}. L’aire vaut alors ${n(A(w))} m<sup>2</sup>.`,
    verif: () => { let m = 0; for (let x = 0; x <= l2 / k; x += .5) if (A(x) > A(m)) m = x; return m === w; } }; },
() => { const p0 = ent(4, 12), k = un([5, 10, 20, 25]), d = ent(1, 8), M = p0 + 2 * d, N = k * M, [quoi, qui] = un([['la place du feu d\'artifice', 'spectateurs'], ['l\'entrée de la foire', 'visiteurs'], ['le billet de la navette fluviale', 'passagers'], ['la place du concert', 'spectateurs']]), R = x => x * (N - k * (x - p0));
  return { type: 'nombre', apres: '€', avant: 'prix =', ok: [p0 + d, 1], q: `À ${p0} €, ${quoi} attire ${n(N)} ${qui}. Chaque euro de plus en fait perdre ${k}. Quel <b>prix</b> donne la recette maximale ?`,
    aide: `Avec ${X} euros d'augmentation : recette = (${p0} + ${X})(${n(N)} − ${k}${X}). Cherche les deux zéros, puis le milieu.`,
    expl: `Zéros : ${n(-p0)} et ${M}. Sommet au milieu : ${X} = ${d}. Prix : ${p0} + ${d} = ${p0 + d} €.`,
    verif: () => { let m = 0; for (let x = 0; x <= 80; x++) if (R(x) > R(m)) m = x; return m === p0 + d; } }; }
];

const SECTEURS = [
  { nom: "L'Atelier", but: 'Lire une parabole', q: s1, idees: ['sommet', 'signes', 'comparer', 'symétrie', 'propriétés', 'graphiques', 'variations', 'antécédents', 'ouverture', 'tableau'], recit: `Bonjour ! Moi, c'est Mèche. Ce soir, la Meuse attend son feu d'artifice, mais les réglages ont disparu. Chaque fusée suit une <b>parabole</b> et éclate au sommet. Apprenons d'abord à lire un tir.`,
    memo: `${FX} = <i>a</i>(${X} − <i>α</i>)${S2} + <i>β</i> : sommet (<i>α</i> ; <i>β</i>), axe ${X} = <i>α</i>.<br>Si <i>a</i> &gt; 0, concavité vers le haut et minimum en ${X} = <i>α</i>.<br>Si <i>a</i> &lt; 0, concavité vers le bas et maximum en ${X} = <i>α</i>.`, fin: `Tu lis les trajectoires comme une artificière. Allons préparer la rampe.` },
  { nom: 'La Rampe', but: 'Trois écritures', q: s2, idees: ['formule', 'canonique', 'canonique', 'développer', 'écritures', 'tableau', 'symétrie', 'contrôle', 'égalités', 'factorisée'], recit: `Sur la rampe, chaque fusée porte une étiquette. Le problème : il y a trois façons d'écrire le même tir. Il faut passer de l'une à l'autre.`,
    memo: `Développée ${P([1, 0, 0]).replace(X, '<i>a</i>' + X)} + <i>b</i>${X} + <i>c</i> : montre ${F}(0) = <i>c</i>.<br>Canonique : montre le sommet, avec <i>α</i> = ${fr('−<i>b</i>', '2<i>a</i>')} et <i>β</i> = ${F}(<i>α</i>).<br>Factorisée <i>a</i>(${X} − ${x1})(${X} − ${x2}) : montre les zéros.`, fin: `Toutes les étiquettes sont lisibles. Reste à savoir où ça retombe.` },
  { nom: 'Le Point de chute', but: 'Équations', q: s3, idees: ['incomplète', 'discriminant', 'discriminant', 'erreur', 'somme-produit', 'étapes', 'incomplète', 'bicarrée', 'ensembles', 'problème'], recit: `Une fusée qui n'éclate pas retombe quelque part. Pour prévoir l'endroit, on cherche quand la hauteur vaut zéro : c'est une équation du deuxième degré.`,
    memo: `${D} = <i>b</i>${S2} − 4<i>ac</i>. Si ${D} &gt; 0 : ${X} = ${fr(`−<i>b</i> ± ${rac(D)}`, '2<i>a</i>')}.<br>Si ${D} = 0 : une solution. Si ${D} &lt; 0 : aucune.<br>Somme : ${fr('−<i>b</i>', '<i>a</i>')}. Produit : ${fr('<i>c</i>', '<i>a</i>')}.`, fin: `Aucune fusée ne tombera au mauvais endroit. Maintenant, la sécurité du public.` },
  { nom: 'Les Barrières', but: 'Signe et inéquations', q: s4, idees: ['axe', 'tableau', 'axe', 'cas particuliers', 'étapes', 'cas particuliers', 'fusée', 'tableau', 'tester', 'carré'], recit: `Le public arrive. Il faut savoir <b>sur quel intervalle</b> chaque fusée vole assez haut. C'est une question de signe.`,
    memo: `Si ${D} &gt; 0, le trinôme a le signe de <i>a</i> à l'extérieur des zéros et le signe contraire entre eux.<br>Si ${D} &lt; 0, il a partout le signe de <i>a</i>.<br>Pour une inéquation, on ramène d'abord tout à gauche.`, fin: `Le public est à l'abri. On passe au pupitre de tir.` },
  { nom: 'Le Pupitre', but: "Trouver l'expression", q: s5, idees: ['graphique', 'graphique', 'trouver a', 'zéros', 'factoriser', 'simplifier', 'factoriser', 'trouver a', 'méthode', 'conditions'], recit: `Voici le pupitre. On te donne un point, un sommet, des zéros : à toi de retrouver la formule du tir.`,
    memo: `Sommet connu : pars de <i>a</i>(${X} − <i>α</i>)${S2} + <i>β</i>.<br>Zéros connus : pars de <i>a</i>(${X} − ${x1})(${X} − ${x2}).<br>Un autre point donne <i>a</i>.`, fin: `Le pupitre est réglé. La foule se tait. C'est l'heure.` },
  { nom: 'Le Grand Final', but: 'Modéliser et optimiser', q: s6, idees: ['aire', 'recette', 'arche', 'tir', 'portrait', 'droite', 'hauteur k', 'fiche', 'démarche', 'prix'], boss: true, recit: `Minuit moins une. Le bouquet final mélange tout : hauteurs, recettes, barrières, trajectoires. Je tiens l'allumette, tu tiens les calculs.`,
    memo: `Choisis l'inconnue, écris la fonction, puis cherche l'abscisse du sommet (pour un maximum ou un minimum) ou les zéros. Termine en vérifiant que la réponse a du sens.`, fin: `Toute la ville applaudit, de la citadelle aux quais. Le carnet de tir est complet, et il porte ton nom.` }
];
const API = { code: '4UAA5', titre: 'Le Grand Final', sujet: 'Deuxième degré, 4e secondaire', accroche: `Ce soir, la Meuse attend son feu d'artifice, mais les réglages ont disparu. Chaque fusée suit une parabole : à toi de régler les tirs.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
