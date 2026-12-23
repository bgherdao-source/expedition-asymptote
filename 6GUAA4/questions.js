/* 6GUAA4 : exponentielles et logarithmes (4 périodes). verif() refait le calcul par un autre chemin. */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const { ent, un, mel, sauf, X, FX, F, PI, MI, n, sg, par, fr, rat, rac, pt, P, ensemble, bloc, choix, multi, valeurs, vignette, distincts, arr } = O;
const Y = '<i>y</i>', T = '<i>t</i>', E = 'e';
const pw = (a, u) => `${a}<sup>${u}</sup>`;
const L_ = (a, u) => `log<sub>${a}</sub> ${u}`;
const proche = (u, v, t = 1e-6) => Math.abs(u - v) < t;
const moins = a => a ? `${X}${sg(-a)}` : X;
const sur = f => x => { const y = f(x); return isNaN(y) ? 99 : y; };
const lim = (a, e) => `lim<sub>${X}→${a}</sub> ${e}`;
const base = a => a === .5 ? `(${fr(1, 2)})` : a === .25 ? `(${fr(1, 4)})` : a < 1 || a % 1 ? n(a) : String(a);

/* ---------- 1. Exponentielles ---------- */
const s1 = [
() => { const a = un([.5, 2, 3, 1.5, .25]), b = ent(-3, 2), f = x => a ** x + b;
  return { type: 'cadrans', d: [{ n: '<i>a</i>', vals: [.25, .5, 1.5, 2, 3], v: a === 2 ? 3 : 2 }, { n: '<i>b</i>', min: -4, max: 4, v: b === 0 ? 1 : 0 }], ok: [a, b], live: v => `${FX} = ${pw(base(v[0]), X)}${v[1] ? sg(v[1]) : ''}`,
    draw: (v, fin) => ({ fantome: fin ? null : { f }, f: x => v[0] ** x + v[1], ah: [v[1]], ...(fin ? { points: [[0, 1 + b]], eclat: [0, 1 + b] } : {}) }),
    q: `Règle ${FX} = ${pw('<i>a</i>', X)} + <i>b</i> pour recouvrir la courbe en pointillé.`, aide: `La hauteur dont la courbe s'approche donne <i>b</i>. Ensuite, regarde l'image de 1.`,
    expl: `Asymptote ${Y} = ${n(b)}, et ${F}(1) = ${n(a)}${b ? sg(b) : ''} : <i>a</i> = ${n(a)}.`, verif: () => proche(f(1) - f(0), a - 1) }; },
() => { const a = un([2, 3, 5]), m = ent(3, 7), p = ent(-4, -1), q = ent(1, 5), k = m + p - q, c = Math.abs(k) > (a === 2 ? 6 : 3);
  if (c) return s1[1]();
  return { type: 'nombre', avant: 'résultat =', ok: k >= 0 ? [a ** k, 1] : [1, a ** -k], q: `Simplifie puis calcule sans calculatrice :${bloc(fr(`${pw(a, m)} · ${pw(a, n(p))}`, pw(a, q)))}`,
    aide: `Produit de puissances de même base : on additionne les exposants. Quotient : on les soustrait.`, expl: `${pw(a, `${m} − ${-p} − ${q}`)} = ${pw(a, n(k))} = ${k >= 0 ? a ** k : rat(1, a ** -k)}.`, verif: () => proche(a ** m * a ** p / a ** q, a ** k) }; },
() => { const L = [[pw(3, X), 3], [pw(`(${fr(1, 2)})`, X), .5], [pw(2, `−${X}`), .5], [pw('0,8', X), .8], [pw('1,05', X), 1.05], [pw(E, `−${X}`), 1 / Math.E], [pw(`(${fr(3, 2)})`, X), 1.5], [pw(`(${fr(2, 5)})`, `−${X}`), 2.5], [pw(E, `${X}`), Math.E], [pw(1, X), 1], [pw('0,5', `−${X}`), 2], [pw(5, `−${X}`), .2]];
  let l; do l = mel(L).slice(0, 4); while (new Set(l.map(e => e[1] > 1 ? 0 : e[1] < 1 ? 1 : 2)).size < 2);
  return { type: 'bascule', opts: ['croissante', 'décroissante', 'constante'], rows: l.map(e => ({ l: e[0], ok: e[1] > 1 ? 0 : e[1] < 1 ? 1 : 2 })), q: `Comment varie chaque fonction sur ℝ ?`,
    aide: `Écris chaque expression sous la forme ${pw('<i>a</i>', X)} et compare <i>a</i> avec 1.`, expl: `<i>a</i> &gt; 1 : croissante ; 0 &lt; <i>a</i> &lt; 1 : décroissante ; <i>a</i> = 1 : constante. Un exposant −${X} inverse la base.`,
    verif: () => l.every(e => e[1] > 0) }; },
() => { const a = un([2, 3, 4, 5, 10, .5, .25, .2]), c = a > 1, b = a === .5 ? `(${fr(1, 2)})` : a === .25 ? `(${fr(1, 4)})` : a === .2 ? `(${fr(1, 5)})` : a;
  const V = [[`son domaine est ℝ`, true], [`son domaine est ]0 ; ${PI}[`, false], [`son ensemble image est ]0 ; ${PI}[`, true], [`son ensemble image est ℝ`, false], [`son graphique passe par (0 ; 1)`, true], [`son graphique passe par (1 ; 0)`, false], [`elle est croissante sur ℝ`, c], [`elle est décroissante sur ℝ`, !c], [`la droite ${Y} = 0 est asymptote`, true], [`la droite ${X} = 0 est asymptote`, false], [`l'équation ${pw(b, X)} = −1 a une solution`, false], [`son graphique passe par (−1 ; ${n(arr(1 / a, 3))})`, true]];
  let l; do l = mel(V).slice(0, 5); while (l.filter(e => e[1]).length < 2 || l.every(e => e[1]));
  return { ...multi(l), q: `Coche tout ce qui est vrai pour ${X} ↦ ${pw(b, X)}.`, aide: `Fais un croquis : où passe la courbe, dans quel sens va-t-elle, de quoi s'approche-t-elle ?`,
    expl: `Une exponentielle est définie sur ℝ, toujours strictement positive, passe par (0 ; 1) ; elle est ${c ? 'croissante' : 'décroissante'} car sa base est ${c ? 'plus grande' : 'plus petite'} que 1.`, verif: () => a ** 0 === 1 && (a ** 2 > a) === c && a ** -1 === 1 / a }; },
() => { const a = un([2, 3]), L = [[pw(a, X), x => a ** x], [pw(`(${fr(1, a)})`, X), x => a ** -x], [`−${pw(a, X)}`, x => -(a ** x)], [`${pw(a, X)} − 3`, x => a ** x - 3], [`${pw(a, X)} + 1`, x => a ** x + 1], [pw(a, `${X} − 2`), x => a ** (x - 2)], [`−${pw(`(${fr(1, a)})`, X)}`, x => -(a ** -x)]];
  const l = mel(L).slice(0, 3);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => vignette(e[1])), q: `Trois échantillons, trois courbes. Relie chaque formule à son graphique.`, aide: `Calcule l'image de 0, puis regarde si la courbe monte ou descend et vers quelle hauteur elle se tasse.`,
    expl: l.map(e => `${e[0]} : image de 0 égale à ${n(arr(e[1](0), 2))}`).join(' ; ') + '.', verif: () => new Set(l.map(e => [-2, 0, 2].map(x => e[1](x).toFixed(3)).join())).size === 3 }; },
() => { const a = un([2, 3, 5]), m = ent(2, 4), c = ent(0, 3);
  const Q = [`(${pw(a, X)})<sup>${m}</sup>`, `${pw(a, X)} · ${pw(a, m)}`, fr(pw(a, X), pw(a, m)), `${pw(a, X)} · ${pw(m + 5, X)}`][c];
  const R = [pw(a, `${m}${X}`), pw(a, `${X} + ${m}`), pw(a, `${X} − ${m}`), pw(a * (m + 5), X)][c];
  const faux = [pw(a, `${X} + ${m}`), pw(a, `${m}${X}`), pw(a, `${X} − ${m}`), pw(a, pw(X, m)), pw(a * a, `${m}${X}`), pw(a + m + 5, X), pw(a * (m + 5), `2${X}`), pw(a, fr(X, m))];
  return { ...choix(R, distincts(R, mel(faux), 3)), q: `À quoi est égal ${Q} pour tout réel ${X} ?`, aide: `Teste avec ${X} = 1 ou ${X} = 2 si tu hésites sur la règle.`, expl: `${Q} = ${R}.`,
    verif: () => [1, 2.5].every(x => proche([(a ** x) ** m, a ** x * a ** m, a ** x / a ** m, a ** x * (m + 5) ** x][c] / [a ** (m * x), a ** (x + m), a ** (x - m), (a * (m + 5)) ** x][c], 1)) }; },
() => { const a = un([2, 3, .5, .3, 1.2, .9]), ex = mel([-3, -2, -1, 0, 1, 2, 3, .5, 1.5]).slice(0, 4), tri = [...ex].sort((x, y) => a ** x - a ** y);
  return { type: 'ordre', lignes: tri.map(x => pw(base(a), n(x))), q: `Sans calculatrice, range ces nombres du <b>plus petit</b> au <b>plus grand</b>.`, aide: `Même base : compare les exposants, mais demande-toi d'abord si ${pw(base(a), X)} est croissante ou décroissante.`,
    expl: `La base ${a > 1 ? 'dépasse 1 : l\'ordre des exposants est conservé' : 'est entre 0 et 1 : l\'ordre des exposants est inversé'}.`, verif: () => tri.every((x, i) => !i || a ** tri[i - 1] < a ** x) }; },
() => { const k = ent(2, 9), a = un([2, 3, 4, 5]), m = un([2, 2, 3]), ask = un(['a', 'k']), v = k * a ** m;
  return { type: 'nombre', avant: `${ask === 'a' ? '<i>a</i>' : '<i>k</i>'} =`, ok: [ask === 'a' ? a : k, 1], q: ask === 'a' ? `${FX} = <i>k</i> · ${pw('<i>a</i>', X)} avec <i>a</i> &gt; 0. On a ${F}(0) = ${k} et ${F}(${m}) = ${v}. Que vaut <i>a</i> ?` : `${FX} = <i>k</i> · ${pw(a, X)}. On a ${F}(${m}) = ${v}. Que vaut <i>k</i> ?`,
    aide: ask === 'a' ? `${F}(0) donne <i>k</i>. Remplace ensuite ${X} par ${m}.` : `Remplace ${X} par ${m} et calcule ${pw(a, m)}.`, expl: ask === 'a' ? `<i>k</i> = ${k}, puis ${pw('<i>a</i>', m)} = ${a ** m} et <i>a</i> = ${a}.` : `<i>k</i> · ${a ** m} = ${v}, donc <i>k</i> = ${k}.`, verif: () => k * a ** m === v }; },
() => { const c = ent(2, 6), a = un([2, 3]), d = ent(2, 7), xs = [0, 1, 2, 3], Tb = y => valeurs(X, xs, Y, y), bon = xs.map(x => c * a ** x);
  return { ...choix(Tb(bon), [Tb(xs.map(x => c + d * x)), Tb(xs.map(x => c + x * x * a)), Tb([c, c * 2, c * 6, c * 24])]), q: `Quel tableau peut venir d'une fonction exponentielle ${X} ↦ <i>k</i> · ${pw('<i>a</i>', X)} ?`,
    aide: `Pour une exponentielle, des pas égaux en ${X} donnent des <b>rapports</b> égaux entre les images.`, expl: `Seul ce tableau a un rapport constant (${a}) : ${bon.join(' ; ')}.`, verif: () => bon.every((y, i) => !i || y / bon[i - 1] === a) }; },
() => { const a = un([2, 3, 4, 5]), p = un([-3, -2, -1, 1, 2, 3]), v = rat(p > 0 ? a ** p : 1, p > 0 ? 1 : a ** -p), R = (x, y) => `(${n(x)} ; ${y})`;
  return { ...choix(R(-p, v), [R(p, rat(p > 0 ? 1 : a ** -p, p > 0 ? a ** p : 1)), R(-p, rat(p > 0 ? 1 : a ** -p, p > 0 ? a ** p : 1)), `(${v} ; ${n(p)})`]), q: `Le point (${n(p)} ; ${v}) est sur le graphique de ${X} ↦ ${pw(a, X)}. Quel point est <b>forcément</b> sur celui de ${X} ↦ ${pw(`(${fr(1, a)})`, X)} ?`,
    aide: `${pw(`(${fr(1, a)})`, X)} = ${pw(a, `−${X}`)} : quelle symétrie relie les deux courbes ?`, expl: `Les deux graphiques sont symétriques par rapport à l'axe <i>Oy</i> : le point devient (${n(-p)} ; ${v}).`, verif: () => proche((1 / a) ** (-p), a ** p) }; }
];

/* ---------- 2. Modèles exponentiels ---------- */
const s2 = [
() => { const C = un([200, 500, 800, 1200, 1500]), r = un([2, 3, 5, 8, 12, 15, 20]), up = Math.random() < .5, a = arr(1 + (up ? r : -r) / 100, 2), M = q => `${C} · ${pw(n(q), T)}`;
  return { ...choix(M(a), distincts(M(a), [M(arr(r / 100, 2)), M(arr(2 - a, 2)), `${C} ${up ? '+' : '−'} ${n(arr(r / 100, 2))}${T}`, `${C} · ${pw(n(arr(up ? 1 + r / 10 : 1 - r / 1000, 3)), T)}`], 3)), q: `Une culture compte ${C} cellules. Leur nombre ${up ? 'augmente' : 'diminue'} de ${r} % par heure. Quelle formule donne le nombre après <i>t</i> heures ?`,
    aide: `${up ? 'Augmenter' : 'Diminuer'} de ${r} %, c'est multiplier par quel nombre ?`, expl: `Le facteur vaut 1 ${up ? '+' : '−'} ${fr(r, 100)} = ${n(a)}.`, verif: () => proche(C * a ** 1, C * (100 + (up ? r : -r)) / 100) }; },
() => { const T_ = ent(2, 6), k = un([2, 3]), m = ent(2, k === 2 ? 5 : 4), C = un([10, 20, 50, 100, 150, 300]), v = C * k ** m;
  return { type: 'nombre', avant: 'nombre =', ok: [v, 1], q: `Une population de ${C} bactéries est multipliée par ${k} toutes les ${T_} heures. Combien y en a-t-il après ${m * T_} heures ?`, aide: `Combien de fois la durée de ${T_} h tient-elle dans ${m * T_} h ?`,
    expl: `${C} · ${pw(k, m)} = ${v}.`, verif: () => { let x = C; for (let t = T_; t <= m * T_; t += T_) x *= k; return x === v; } }; },
() => { const r = ent(1, 60), up = Math.random() < .5, a = arr(1 + (up ? r : -r) / 100, 2);
  return { type: 'nombre', avant: up ? 'hausse :' : 'baisse :', apres: '%', ok: [r, 1], q: `La masse d'un cristal suit <i>m</i>(<i>t</i>) = ${ent(2, 9) * 10} · ${pw(n(a), T)} (<i>t</i> en jours). De quel pourcentage ${up ? 'augmente' : 'diminue'}-t-elle chaque jour ?`,
    aide: `Compare le facteur ${n(a)} avec 1.`, expl: `${n(a)} = 1 ${up ? '+' : '−'} ${n(r / 100)} : ${r} % par jour.`, verif: () => Math.round(Math.abs(a - 1) * 100) === r }; },
() => { const c = ent(2, 9) * 10, p = ent(2, 9);
  const L = [[`on ajoute ${p} mL chaque minute`, 0], [`le volume est multiplié par ${p} chaque minute`, 1], [`une masse perd ${p} % par jour`, 1], [`une masse perd ${p} g par jour`, 0], [`un capital de ${c} € rapporte ${p} % d'intérêts composés par an`, 1], [`un capital de ${c} € rapporte ${p} € chaque année`, 0], [`l'aire d'un carré dont le côté grandit de ${p} cm par minute`, 2], [`la moitié d'un produit disparait toutes les ${p} h`, 1], [`la distance de chute est proportionnelle au carré du temps (coefficient ${p})`, 2], [`un abonnement coute ${c} € puis ${p} € par mois`, 0]];
  let l; do l = mel(L).slice(0, 3); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['affine', 'exponentielle', 'ni l\'une ni l\'autre'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Quel modèle convient à chaque situation ?`, aide: `Accroissements égaux : affine. Rapports égaux : exponentielle.`,
    expl: `Ajouter la même quantité : affine. Multiplier par le même facteur (ou un pourcentage fixe) : exponentielle.`, verif: () => l.every(e => L.includes(e)) }; },
() => { const C = un([40, 60, 80, 120]), T_ = un([3, 4, 5, 6, 8]), U = un([7, 11]);
  const S = mel([[`double toutes les ${T_} h`, `${C} · ${pw(2, fr(T, T_))}`, 2 ** (1 / T_)], [`est divisée par 2 toutes les ${T_} h`, `${C} · ${pw(`(${fr(1, 2)})`, fr(T, T_))}`, .5 ** (1 / T_)], [`triple toutes les ${T_} h`, `${C} · ${pw(3, fr(T, T_))}`, 3 ** (1 / T_)], [`double toutes les heures`, `${C} · ${pw(2, T)}`, 2], [`est multipliée par ${T_} toutes les ${U} h`, `${C} · ${pw(T_, fr(T, U))}`, T_ ** (1 / U)]]).slice(0, 3);
  return { type: 'paires', L: S.map(e => `La quantité ${e[0]}`), R: S.map(e => e[1]), q: `La quantité initiale vaut ${C}. Relie chaque description à sa formule (<i>t</i> en heures).`, aide: `Teste chaque formule au bout d'une période : que vaut-elle ?`,
    expl: `Multipliée par <i>k</i> toutes les <i>T</i> heures : <i>C</i> · ${pw('<i>k</i>', `<i>t</i>/<i>T</i>`)}.`, verif: () => new Set(S.map(e => e[2].toFixed(6))).size === 3 }; },
() => { const T_ = un([3, 5, 6, 8, 12, 15, 30]), m = ent(2, 6), C = un([64, 128, 320, 640, 960, 1280]), v = C / 2 ** m;
  if (!Number.isInteger(v)) return s2[5]();
  return { type: 'nombre', apres: 'jours', ok: [m * T_, 1], avant: 'après', q: `Un isotope a une demi-vie de ${T_} jours. On part de ${C} mg. Après combien de jours en reste-t-il ${v} mg ?`, aide: `Combien de fois faut-il diviser ${C} par 2 pour obtenir ${v} ?`,
    expl: `${C} / ${v} = ${2 ** m} = ${pw(2, m)} : il faut ${m} demi-vies, soit ${m * T_} jours.`, verif: () => proche(C * .5 ** (m * T_ / T_), v) }; },
() => { const C = ent(2, 30) * 10, a = un([2, 3, 4]), m = un([2, 3]);
  return { type: 'ordre', lignes: [`On pose <i>N</i>(<i>t</i>) = <i>C</i> · ${pw('<i>a</i>', T)}`, `<i>N</i>(0) = ${C}, donc <i>C</i> = ${C}`, `<i>N</i>(${m}) = ${C * a ** m}, donc ${C} · ${pw('<i>a</i>', m)} = ${C * a ** m}`, `${pw('<i>a</i>', m)} = ${a ** m}, donc <i>a</i> = ${a}`, `<i>N</i>(<i>t</i>) = ${C} · ${pw(a, T)}`], q: `On mesure ${C} cellules au départ et ${C * a ** m} après ${m} h. Remets la recherche du modèle dans l'ordre.`,
    aide: `On écrit d'abord la forme générale, puis chaque mesure fournit une information.`, expl: `Forme, valeur initiale, deuxième mesure, facteur, conclusion.`, verif: () => C * a ** m / C === a ** m }; },
() => { const r = un([10, 20, 30, 40, 50]), up = Math.random() < .5, s = up ? 1 : -1, tot = Math.round(((1 + s * r / 100) ** 2 - 1) * 100), R = v => `${v > 0 ? 'hausse' : 'baisse'} de ${Math.abs(v)} %`;
  return { ...choix(R(tot), distincts(R(tot), [R(s * 2 * r), R(s * r), R(s * Math.round(r * r / 100)), R(-tot)], 3)), q: `Une concentration ${up ? 'augmente' : 'diminue'} de ${r} % deux heures de suite. Quelle est l'évolution totale ?`, aide: `On multiplie deux fois par le même facteur ; les pourcentages ne s'additionnent pas.`,
    expl: `${pw(n(1 + s * r / 100), 2)} = ${n(arr((1 + s * r / 100) ** 2, 2))} : ${R(tot)}.`, verif: () => Math.round((100 + s * r) * (100 + s * r) / 100) - 100 === tot }; },
() => { const C = un([40, 80, 160, 240]), T_ = un([2, 4, 5, 8]);
  const V = [[`<i>m</i>(0) = ${C}`, true], [`<i>m</i>(${T_}) = ${C / 2}`, true], [`<i>m</i>(${2 * T_}) = ${C / 4}`, true], [`<i>m</i>(${2 * T_}) = 0`, false], [`<i>m</i> est décroissante`, true], [`<i>m</i> perd ${C / 2} mg toutes les ${T_} h`, false], [`${fr(`<i>m</i>(<i>t</i> + ${T_})`, '<i>m</i>(<i>t</i>)')} = ${fr(1, 2)} pour tout <i>t</i>`, true], [`au bout d'un certain temps, il reste exactement 0 mg`, false], [`<i>m</i>(${3 * T_}) = ${n(arr(C / 6, 2))}`, false]];
  let l; do l = mel(V).slice(0, 5); while (l.filter(e => e[1]).length < 2 || l.every(e => e[1]));
  return { ...multi(l.map(e => [e[0], e[1]])), q: `La masse restante (en mg) est <i>m</i>(<i>t</i>) = ${C} · ${pw(`(${fr(1, 2)})`, fr(T, T_))}, <i>t</i> en heures. Coche tout ce qui est vrai.`, aide: `${T_} h est la demi-vie. Calcule quelques valeurs.`,
    expl: `Toutes les ${T_} h, la masse est divisée par 2 : elle diminue sans jamais s'annuler.`, verif: () => proche(C * .5 ** 2, C / 4) && C * .5 ** 100 > 0 }; },
() => { const C = un([2, 3, 4, 5, 6, 8]), a = un([.5, 1.5, 2, 3]), ys = [0, 1, 2].map(x => arr(C * a ** x, 3)), f = x => C * a ** x;
  return { type: 'cadrans', d: [{ n: '<i>C</i>', min: 1, max: 10, v: 1 }, { n: '<i>a</i>', vals: [.5, 1.5, 2, 3], v: a === 1.5 ? 2 : 1.5 }], ok: [C, a], live: v => `<i>f</i>(<i>x</i>) = ${v[0]} · ${pw(n(v[1]), X)}`,
    q: `Retrouve le modèle <i>C</i> · ${pw('<i>a</i>', X)} à partir de ces mesures.${valeurs(X, [0, 1, 2], FX, ys)}`, aide: `<i>C</i> est la valeur en 0. <i>a</i> est le rapport de deux valeurs voisines.`, expl: `<i>C</i> = ${C}, <i>a</i> = ${n(ys[1])} / ${C} = ${n(a)}.`, verif: () => proche(f(2) / f(1), a) && ys[0] === C }; }
];

/* ---------- 3. Logarithmes ---------- */
const s3 = [
() => { const a = un([2, 3, 4, 5, 10]), k = un([-3, -2, -1, 2, 3, 4, .5]), max = a === 2 ? 6 : a === 10 ? 4 : 3; if (k > max) return s3[0]();
  if (k === .5) return { type: 'nombre', avant: 'résultat =', ok: [1, 2], q: `Calcule sans calculatrice : ${L_(a, rac(a))}`, aide: `${rac(a)} = ${pw(a, '?')}.`, expl: `${rac(a)} = ${pw(a, fr(1, 2))}, donc le logarithme vaut ${fr(1, 2)}.`, verif: () => proche(Math.log(Math.sqrt(a)) / Math.log(a), .5) };
  const arg = k > 0 ? (a === 10 ? n(a ** k) : a ** k) : fr(1, a ** -k);
  return { type: 'nombre', avant: 'résultat =', ok: [k, 1], q: `Calcule sans calculatrice : ${a === 10 ? 'log ' : `log<sub>${a}</sub> `}${arg}`, aide: `Quelle puissance de ${a} donne ce nombre ?`, expl: `${pw(a, n(k))} = ${arg}, donc le résultat est ${n(k)}.`, verif: () => proche(Math.log(a ** k) / Math.log(a), k) }; },
() => { const L = mel([[2, 3], [3, 2], [2, 5], [5, 2], [4, 3], [3, 4], [10, 2], [7, 2], [2, 4]]).slice(0, 3);
  return { type: 'paires', L: L.map(([a, c]) => `${pw(a, c)} = ${a ** c}`), R: L.map(([a, c]) => `${L_(a, a ** c)} = ${c}`).map(s => s), q: `Relie chaque égalité exponentielle à l'égalité logarithmique équivalente.`, aide: `${pw('<i>a</i>', '<i>c</i>')} = <i>b</i> ⇔ log<sub><i>a</i></sub> <i>b</i> = <i>c</i> : la base reste la base.`,
    expl: `La base de la puissance devient la base du logarithme, l'exposant devient le résultat.`, verif: () => L.every(([a, c]) => proche(Math.log(a ** c) / Math.log(a), c)) && new Set(L.map(String)).size === 3 }; },
() => { const m = un([2, 3]), k = un([2, 3]), c = ent(0, 2), a = '<i>x</i>', b = '<i>y</i>', z = '<i>z</i>';
  const Q = [`${m} log ${a} + log ${b} − ${k} log ${z}`, `log ${a} − ${m} log ${b} + ${k} log ${z}`, `${m} log ${a} − ${k} log ${b}`][c];
  const R = [`log ${fr(`${pw(a, m)}${b}`, pw(z, k))}`, `log ${fr(`${a}${pw(z, k)}`, pw(b, m))}`, `log ${fr(pw(a, m), pw(b, k))}`][c];
  const F_ = [[`log ${fr(`${m}${a}${b}`, `${k}${z}`)}`, `log (${pw(a, m)} + ${b} − ${pw(z, k)})`, `log ${fr(pw(a, m), `${b}${pw(z, k)}`)}`], [`log ${fr(a, `${pw(b, m)}${pw(z, k)}`)}`, `log ${fr(`${k}${a}${z}`, `${m}${b}`)}`, `log (${a} − ${pw(b, m)} + ${pw(z, k)})`], [`log ${fr(`${m}${a}`, `${k}${b}`)}`, `log (${pw(a, m)} − ${pw(b, k)})`, fr(`log ${pw(a, m)}`, `log ${pw(b, k)}`)]][c];
  return { ...choix(R, F_), q: `Écris en un seul logarithme (${a}, ${b}${c < 2 ? ', ' + z : ''} strictement positifs) :${bloc(Q)}`, aide: `D'abord les coefficients deviennent des exposants ; ensuite + donne un produit et − un quotient.`, expl: `${Q} = ${R}.`,
    verif: () => { const x = 3, y = 5, w = 7, l = Math.log10; return proche([m * l(x) + l(y) - k * l(w), l(x) - m * l(y) + k * l(w), m * l(x) - k * l(y)][c], [l(x ** m * y / w ** k), l(x * w ** k / y ** m), l(x ** m / y ** k)][c]); } }; },
() => { const u = ent(1, 4), v = ent(1, 3), c = ent(0, 1), N_ = c ? 2 ** u * 3 ** v : 2 ** u / 3 ** v;
  const e = c ? String(N_) : fr(2 ** u, 3 ** v), ok = c ? [u, v] : [u, -v];
  return { type: 'cadrans', d: [{ n: '<i>m</i>', min: -5, max: 5, v: 0 }, { n: '<i>k</i>', min: -5, max: 5, v: 0 }], ok, live: w => `${n(w[0])}<i>p</i> ${w[1] < 0 ? '−' : '+'} ${Math.abs(w[1])}<i>q</i>`,
    q: `On pose <i>p</i> = ${L_('<i>a</i>', 2)} et <i>q</i> = ${L_('<i>a</i>', 3)}. Écris ${L_('<i>a</i>', e)} sous la forme <i>mp</i> + <i>kq</i>.`, aide: `Décompose le nombre en puissances de 2 et de 3.`, expl: `${e} = ${pw(2, u)} ${c ? '·' : '/'} ${pw(3, v)}, d'où <i>m</i> = ${u} et <i>k</i> = ${n(ok[1])}.`, verif: () => proche(2 ** ok[0] * 3 ** ok[1], N_) }; },
() => { const a = ent(2, 9);
  const L = [[`log(<i>xy</i>) = log <i>x</i> + log <i>y</i>`, 1], [`log(<i>x</i> + <i>y</i>) = log <i>x</i> + log <i>y</i>`, 0], [`log ${fr('<i>x</i>', '<i>y</i>')} = log <i>x</i> − log <i>y</i>`, 1], [`${fr('log <i>x</i>', 'log <i>y</i>')} = log <i>x</i> − log <i>y</i>`, 0], [`log ${pw('<i>x</i>', a)} = ${a} log <i>x</i>`, 1], [`(log <i>x</i>)<sup>${a}</sup> = ${a} log <i>x</i>`, 0], [`log(${a}<i>x</i>) = ${a} log <i>x</i>`, 0], [`log(${a}<i>x</i>) = log ${a} + log <i>x</i>`, 1], [`log ${fr(1, '<i>x</i>')} = −log <i>x</i>`, 1], [`${L_(a, a)} = 1`, 1], [`${L_(a, 1)} = 1`, 0], [`${L_(a, pw(a, '<i>x</i>'))} = <i>x</i>`, 1]];
  let l; do l = mel(L).slice(0, 4); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['faux', 'vrai'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `<i>x</i> et <i>y</i> sont strictement positifs. Chaque égalité est-elle toujours vraie ?`, aide: `Teste avec des puissances de 10, ou reviens aux propriétés des puissances.`,
    expl: `Le logarithme transforme les produits en sommes, les quotients en différences et les puissances en produits. Rien pour log(<i>x</i> + <i>y</i>).`, verif: () => l.every(e => L.includes(e)) && proche(Math.log10(a * 3), Math.log10(a) + Math.log10(3)) }; },
() => { const h = sauf(-7, 7, 0), s = un([1, -1]), a = un(['2', '3', '']), ok = s > 0 ? [false, false, true] : [true, false, false], arg = s > 0 ? moins(h) : `${n(h)} − ${X}`;
  return { type: 'zones', pts: [h], ok, q: `Colorie le domaine de${bloc(`${FX} = log${a ? `<sub>${a}</sub>` : ''}(${arg})`)}`, aide: `Un logarithme n'est défini que pour un argument <b>strictement</b> positif.`, expl: `Condition : ${arg} &gt; 0, soit ${X} ${s > 0 ? '&gt;' : '&lt;'} ${n(h)}.`,
    verif: () => [h - 1, h, h + 1].every((x, i) => ok[i] === (s * (x - h) > 0)) }; },
() => { const a = un([2, 3, 4, 5, 10, .5, .2]), c = a > 1, b = a === .5 ? '1/2' : a === .2 ? '1/5' : a, A = a < 1 ? `(${fr(1, 1 / a)})` : a;
  const V = [[`son domaine est ]0 ; ${PI}[`, true], [`son domaine est ℝ`, false], [`son ensemble image est ℝ`, true], [`son graphique passe par (1 ; 0)`, true], [`son graphique passe par (0 ; 1)`, false], [`elle est croissante`, c], [`elle est décroissante`, !c], [`la droite ${X} = 0 est asymptote`, true], [`la droite ${Y} = 0 est asymptote`, false], [`${F}(${n(a)}) = 1`, true], [`${FX} &gt; 0 pour ${X} &gt; 1`, c], [`son graphique est symétrique de celui de ${pw(A, X)} par rapport à ${Y} = ${X}`, true]];
  let l; do l = mel(V).slice(0, 5); while (l.filter(e => e[1]).length < 2 || l.every(e => e[1]));
  return { ...multi(l), q: `Soit ${FX} = log<sub>${b}</sub> ${X}. Coche tout ce qui est vrai.`, aide: `La fonction logarithme est la réciproque de l'exponentielle de même base : les rôles de ${X} et ${Y} sont échangés.`,
    expl: `Domaine ]0 ; ${PI}[, image ℝ, passe par (1 ; 0) et (${n(a)} ; 1), ${c ? 'croissante' : 'décroissante'}.`, verif: () => (Math.log(4) / Math.log(a) > 0) === c }; },
() => { const a = un([2, 3, .5]), h = un([0, 1, -1, 2]), L = v => x => x > v[1] ? Math.log(x - v[1]) / Math.log(v[0]) : NaN, nom = v => `log<sub>${v[0] === .5 ? '1/2' : v[0]}</sub>${v[1] ? `(${moins(v[1])})` : ` ${X}`}`, v = [a, h], autres = mel([[a === .5 ? 2 : .5, h], [a, h + 1], [a, -h - 1], [a === 2 ? 3 : 2, h]]).slice(0, 3);
  const s = { f: L(v), de: h + 1e-4, av: [h], points: [[h + 1, 0], [h + (a < 1 ? 2 : a), a < 1 ? -1 : 1]] };
  return { ...choix(nom(v), distincts(nom(v), [...autres.map(nom), nom([a, h + 2]), nom([a, h - 1])], 3)), g: s, fin: s, q: `Quelle formule correspond à cette courbe ?`, aide: `Repère l'asymptote verticale, puis les deux points marqués.`, expl: `Asymptote ${X} = ${n(h)}, et la courbe passe par les points marqués : c'est ${nom(v)}.`,
    verif: () => s.points.every(([x, y]) => proche(L(v)(x), y)) }; },
() => { const a = un([2, 3, 5, 10]), L = []; const used = new Set(); while (L.length < 4) { const k = ent(0, a === 2 ? 5 : 2), x = a ** k + ent(1, a ** k * (a - 1) - 1 || 1); const v = Math.log(x) / Math.log(a); if (!used.has(k) && !Number.isInteger(v)) { used.add(k); L.push(x); } else if (used.size >= 3) { const y = a ** -1 * ent(1, 9) / 10 + 0; if (!used.has(-1)) { used.add(-1); L.push(arr(1 / a + ent(1, 3) / 100, 2)); } } }
  const tri = [...L].sort((x, y) => x - y);
  return { type: 'ordre', lignes: tri.map(x => `log<sub>${a}</sub> ${n(x)}`), q: `Range ces logarithmes du <b>plus petit</b> au <b>plus grand</b>, sans calculatrice.`, aide: `La base ${a} est plus grande que 1 : le logarithme est croissant.`, expl: `La fonction log de base ${a} est croissante : on range les arguments.`,
    verif: () => tri.every((x, i) => !i || Math.log(tri[i - 1]) < Math.log(x)) }; },
() => { const b = un([[2, .301], [3, .477], [5, .699], [7, .845]]), k = sauf(-3, 5, 0), x = arr(b[0] * 10 ** k, 4), v = arr(k + b[1], 3);
  return { type: 'nombre', avant: `log ${n(x)} ≈`, ok: [Math.round(v * 1000), 1000], tol: .002, q: `On donne log ${b[0]} ≈ ${n(b[1])}. Sans la touche log, calcule log ${n(x)}.`, aide: `${n(x)} = ${b[0]} · ${pw(10, n(k))}.`, expl: `log ${n(x)} = log ${b[0]} + ${k < 0 ? `(${n(k)})` : k} ≈ ${n(v)}.`, verif: () => proche(Math.log10(x), v, 2e-3) }; }
];

/* ---------- 4. Équations et inéquations ---------- */
const s4 = [
() => { const a = un([2, 3, 5]), p = un([2, 3, -1, -2]), q = ent(-4, 4), x = ent(-3, 4), r = p * x + q; if (r > (a === 2 ? 7 : 4) || r < -3) return s4[0]();
  const m = r >= 0 ? a ** r : fr(1, a ** -r);
  return { type: 'nombre', avant: `${X} =`, ok: [x, 1], q: `Résous :${bloc(`${pw(a, P([p, q]))} = ${m}`)}`, aide: `Écris le second membre comme une puissance de ${a}, puis égale les exposants.`, expl: `${m} = ${pw(a, n(r))}, donc ${P([p, q])} = ${n(r)} et ${X} = ${n(x)}.`, verif: () => proche(a ** (p * x + q) / a ** r, 1) }; },
() => { const a = un([2, 3, 5, 7]), b = un([11, 13, 20, 30, 45, 60]), Q = (u, v) => fr(`log ${u}`, `log ${v}`);
  return { ...choix(`${X} = ${Q(b, a)}`, [`${X} = ${Q(a, b)}`, `${X} = log ${fr(b, a)}`, `${X} = ${fr(b, a)}`]), q: `Quelle est la solution exacte de ${pw(a, X)} = ${b} ?`, aide: `Prends le logarithme des deux membres et utilise log ${pw('<i>a</i>', X)} = ${X} log <i>a</i>.`, expl: `${X} log ${a} = log ${b}, donc ${X} = ${Q(b, a)} ≈ ${n(arr(Math.log(b) / Math.log(a), 2))}.`, verif: () => proche(a ** (Math.log10(b) / Math.log10(a)), b) }; },
() => { const a = un([2, 3, 4, 5]), r = ent(1, a === 2 ? 5 : 3), u = sauf(-9, 9, 0), p = un([1, 1, 2, 3]), v = a ** r - u;
  return { type: 'nombre', avant: `${X} =`, ok: [v, p], q: `Résous (une fraction est acceptée) :${bloc(`${L_(a, `(${P([p, u])})`)} = ${r}`)}`, aide: `log<sub><i>a</i></sub> <i>X</i> = <i>r</i> ⇔ <i>X</i> = ${pw('<i>a</i>', '<i>r</i>')}, avec <i>X</i> &gt; 0.`, expl: `${P([p, u])} = ${pw(a, r)} = ${a ** r}, donc ${X} = ${rat(v, p)}.`, verif: () => proche(Math.log(p * v / p + u) / Math.log(a), r) }; },
() => { const a = un([2, 3]), m = ent(0, 2), k = ent(m + 1, a === 2 ? 4 : 3), s = a ** m + a ** k, p = a ** (m + k);
  return { type: 'cadrans', libre: true, d: [{ n: '<i>x</i><sub>1</sub>', min: -2, max: 6, v: 5 }, { n: '<i>x</i><sub>2</sub>', min: -2, max: 6, v: 5 }], ok: [m, k], live: w => `${pw(a, n(w[0]))} + ${pw(a, n(w[1]))} et leur produit`,
    q: `Résous en posant ${Y} = ${pw(a, X)} :${bloc(`${pw(a * a, X)} − ${s} · ${pw(a, X)} + ${p} = 0`)}`, aide: `${pw(a * a, X)} = ${pw(Y, 2)}. Résous l'équation du 2e degré en ${Y}, puis reviens à ${X}.`, expl: `${Y} = ${a ** m} ou ${Y} = ${a ** k}, donc ${X} = ${m} ou ${X} = ${k}.`, verif: () => [m, k].every(x => (a * a) ** x - s * a ** x + p === 0) }; },
() => { const a = un([2, 3, .5, .25]), k = sauf(-3, 3, 0), s = un(['≤', '&lt;', '≥', '&gt;']), c = a > 1, sup = s === '≥' || s === '&gt;', droite = sup === c, inc = s === '≤' || s === '≥', ok = [!droite, inc, droite];
  const m = k > 0 ? arr(a ** k, 6) : arr(a ** k, 6), A = a === .5 ? `(${fr(1, 2)})` : a === .25 ? `(${fr(1, 4)})` : a, M = Number.isInteger(m) ? m : fr(1, Math.round(1 / m));
  return { type: 'zones', pts: [k], ok, q: `Colorie les solutions de${bloc(`${pw(A, X)} ${s} ${M}`)}`, aide: `Écris ${typeof M === 'number' ? M : 'le second membre'} comme puissance de la même base, puis demande-toi si la fonction est croissante.`,
    expl: `${pw(A, X)} ${s} ${pw(A, n(k))} ⇔ ${X} ${droite ? (inc ? '≥' : '&gt;') : (inc ? '≤' : '&lt;')} ${n(k)} (base ${c ? '&gt; 1 : sens conservé' : '&lt; 1 : sens inversé'}).`,
    verif: () => [k - 1, k, k + 1].every((x, i) => { const u = a ** x, v = a ** k; return ok[i] === (s === '≤' ? u <= v : s === '&lt;' ? u < v : s === '≥' ? u >= v : u > v); }) }; },
() => { const a = un([2, 3, 5]), c = ent(2, 9);
  const L = [[`${pw(a, X)} = −${c}`, 0], [`${pw(a, X)} = 0`, 0], [`${pw(a, X)} = ${c}`, 1], [`log<sub>${a}</sub> ${X} = −${c}`, 1], [`${pw(a, pw(X, 2))} = ${a ** 4}`, 2], [`log<sub>${a}</sub>(${pw(X, 2)}) = 2`, 2], [`log<sub>${a}</sub> ${X} + log<sub>${a}</sub>(−${X}) = 1`, 0], [`${pw(a, X)} = ${pw(a, '2' + X)}`, 1], [`${pw(a, `2${X}`)} − ${pw(a, X)} − ${c * (c - 1)} = 0`, 1], [`log ${pw(X, 2)} = log ${c * c}`, 2]];
  let l; do l = mel(L).slice(0, 4); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['0', '1', '2'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Combien de solutions réelles a chaque équation ?`, aide: `Pense aux conditions : une exponentielle est toujours positive, un argument de logarithme aussi.`,
    expl: `Une exponentielle ne prend que des valeurs strictement positives ; un logarithme prend une fois chaque réel.`, verif: () => l.every(e => L.includes(e)) && c * (c - 1) > 0 }; },
() => { const a = un([2, 3]), r = ent(1, 3), u = ent(1, 9), x = a ** r + u;
  return { type: 'ordre', lignes: [`Condition d'existence : ${X} &gt; ${u}`, `${L_(a, `(${X} − ${u})`)} = ${r}`, `${X} − ${u} = ${pw(a, r)}`, `${X} = ${x}`, `${x} &gt; ${u} : la condition est respectée, S = {${x}}`], q: `Remets dans l'ordre la résolution de ${L_(a, `(${X} − ${u})`)} = ${r}.`, aide: `On pose les conditions avant de transformer, et on les vérifie à la fin.`, expl: `Condition, équation, définition du logarithme, solution, vérification.`, verif: () => Math.abs(Math.log(x - u) / Math.log(a) - r) < 1e-9 }; },
() => { const [u, v] = un([[2, 3], [2, 5], [3, 4], [2, 6], [3, 6], [4, 5], [2, 8], [5, 7], [3, 8], [2, 10]]), k = v - u, m = u * v;
  return { ...choix(`{${v}}`, [`{−${u} ; ${v}}`, `{${u} ; −${v}}`, '∅']), q: `Résous (n'oublie pas les conditions d'existence) :${bloc(`log ${X} + log(${moins(k)}) = log ${m}`)}`, aide: `Condition : les deux arguments doivent être strictement positifs. Puis log <i>a</i> + log <i>b</i> = log(<i>ab</i>).`,
    expl: `${X}(${moins(k)}) = ${m} donne ${X} = ${v} ou ${X} = −${u}. Or ${X} &gt; ${Math.max(0, k)} : S = {${v}}.`, verif: () => v * (v - k) === m && v > k && -u <= Math.max(0, k) }; },
() => { const a = un([2, 3, 5]), r = ent(2, 3), k = ent(1, 6);
  const L = mel([[`${pw(a, `${X} + ${k}`)} = ${a ** r}`, r - k], [`${pw(a, `${X} − ${k}`)} = ${a ** r}`, r + k], [`log<sub>${a}</sub>(${X} + ${k}) = ${r}`, a ** r - k], [`log<sub>${a}</sub>(${X} − ${k}) = ${r}`, a ** r + k], [`log<sub>${a}</sub>(${k + 1}${X}) = log<sub>${a}</sub>(${k > 1 ? k : ''}${X} + ${r + k + 2})`, r + k + 2]]).slice(0, 3);
  if (new Set(L.map(e => e[1])).size < 3) return s4[8]();
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => `${X} = ${n(e[1])}`), q: `Relie chaque équation à sa solution.`, aide: `Équation exponentielle : même base. Équation logarithmique : définition ou injectivité.`, expl: L.map(e => `${e[0]} → ${n(e[1])}`).join(' ; ') + '.',
    verif: () => new Set(L.map(e => e[1])).size === 3 }; },
() => { const i = un([2, 3, 4, 5, 6, 8]), k = un([1.5, 2, 3]), C = un([1000, 2000, 5000]), N = Math.ceil(Math.log(k) / Math.log(1 + i / 100));
  return { type: 'nombre', avant: '<i>n</i> =', apres: 'ans', ok: [N, 1], q: `On place ${C} € à ${i} % par an (intérêts composés). Après combien d'années <b>complètes</b> le capital dépasse-t-il ${n(C * k)} € ? (Calculatrice permise.)`, aide: `Résous ${n(1 + i / 100)}<sup><i>n</i></sup> &gt; ${n(k)} avec des logarithmes.`, expl: `<i>n</i> &gt; ${fr(`log ${n(k)}`, `log ${n(1 + i / 100)}`)} ≈ ${n(arr(Math.log(k) / Math.log(1 + i / 100), 2))} : <i>n</i> = ${N}.`,
    verif: () => { let c = C, t = 0; while (c <= C * k) { c *= 1 + i / 100; t++; } return t === N; } }; }
];

/* ---------- 5. Le nombre e, dérivées et limites ---------- */
const s5 = [
() => { const k = sauf(-5, 6, 0, 1, -1), c = ent(0, 3), m = ent(1, 9), K = n(k);
  const Q = [`${pw(E, `${K}${X}`)}`, `ln(${pw(X, 2)} + ${m})`, `${X} ${pw(E, X)}${sg(k)}${X}`, `ln(${Math.abs(k)}${X} + ${m})`][c];
  const R = [`${K}${pw(E, `${K}${X}`)}`, fr(`2${X}`, `${pw(X, 2)} + ${m}`), `(${X} + 1)${pw(E, X)}${sg(k)}`, fr(Math.abs(k), `${Math.abs(k)}${X} + ${m}`)][c];
  const Fx = [[`${pw(E, `${K}${X}`)}`, `${K}${X} ${pw(E, `${K}${X} − 1`)}`, fr(pw(E, `${K}${X}`), K)], [fr(1, `${pw(X, 2)} + ${m}`), fr(`2${X}`, X), `2${X} ln(${pw(X, 2)} + ${m})`], [`${pw(E, X)}${sg(k)}`, `${X} ${pw(E, X)}${sg(k)}`, `${pw(E, X)} + ${X} ${pw(E, `${X} − 1`)}${sg(k)}`], [fr(1, `${Math.abs(k)}${X} + ${m}`), fr(1, X), fr(Math.abs(k), X)]][c];
  const f = [x => Math.exp(k * x), x => Math.log(x * x + m), x => x * Math.exp(x) + k * x, x => Math.log(Math.abs(k) * x + m)][c], d = [x => k * Math.exp(k * x), x => 2 * x / (x * x + m), x => (x + 1) * Math.exp(x) + k, x => Math.abs(k) / (Math.abs(k) * x + m)][c];
  return { ...choix(R, distincts(R, Fx, 3)), q: `Quelle est la dérivée de ${FX} = ${Q} ?`, aide: c === 2 ? `Règle du produit pour ${X} ${pw(E, X)}.` : `Fonction composée : multiplie par la dérivée de l'intérieur.`, expl: `${F}′(${X}) = ${R}.`, verif: () => [.3, 1.1].every(x => proche((f(x + 1e-6) - f(x - 1e-6)) / 2e-6, d(x), 1e-3)) }; },
() => { const k = ent(2, 6), L = [[pw(E, `${k}${X}`), `${k}${pw(E, `${k}${X}`)}`, x => Math.exp(k * x)], [`${k}${pw(E, X)}`, `${k}${pw(E, X)}`, x => k * Math.exp(x)], [`ln ${X}`, fr(1, X), Math.log], [`${k} ln ${X}`, fr(k, X), x => k * Math.log(x)], [pw(k, X), `${pw(k, X)} ln ${k}`, x => k ** x], [pw(E, `−${X}`), `−${pw(E, `−${X}`)}`, x => Math.exp(-x)], [`log<sub>${k}</sub> ${X}`, fr(1, `${X} ln ${k}`), x => Math.log(x) / Math.log(k)]];
  const l = mel(L).slice(0, 4);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => e[1]), q: `Relie chaque fonction à sa dérivée.`, aide: `(${pw(E, '<i>u</i>')})′ = <i>u</i>′ ${pw(E, '<i>u</i>')} ; (${pw('<i>a</i>', X)})′ = ${pw('<i>a</i>', X)} ln <i>a</i> ; (ln ${X})′ = ${fr(1, X)}.`, expl: l.map(e => `(${e[0]})′ = ${e[1]}`).join(' ; ') + '.',
    verif: () => new Set(l.map(e => [1.3, 2].map(x => ((e[2](x + 1e-6) - e[2](x - 1e-6)) / 2e-6).toFixed(3)).join())).size === 4 }; },
() => { const k = sauf(-6, 6, 0), m = sauf(-5, 5, 0), c = ent(0, 2);
  const Q = [`${m > 0 && m !== 1 ? m : m === 1 ? '' : m === -1 ? '−' : n(m)}${pw(E, `${n(k)}${X}`)}`, `ln(${Math.abs(k)}${X} + 1)${sg(m)}${X}`, `(${X}${sg(m)})${pw(E, X)}`][c], v = [m * k, Math.abs(k) + m, 1 + m][c];
  const f = [x => m * Math.exp(k * x), x => Math.log(Math.abs(k) * x + 1) + m * x, x => (x + m) * Math.exp(x)][c];
  return { type: 'nombre', avant: `<i>f</i>′(0) =`, ok: [v, 1], q: `Soit ${FX} = ${Q}. Calcule ${F}′(0).`, aide: `Dérive d'abord, puis remplace ${X} par 0. ${pw(E, 0)} = 1.`, expl: `${F}′(0) = ${n(v)}.`, verif: () => proche((f(1e-6) - f(-1e-6)) / 2e-6, v, 1e-3) }; },
() => { const k = ent(2, 6);
  const L = [[lim(PI, pw(E, `${k}${X}`)), 2, x => Math.exp(k * x), 30], [lim(MI, pw(E, `${k}${X}`)), 0, x => Math.exp(k * x), -30], [lim(PI, pw(E, `−${k}${X}`)), 0, x => Math.exp(-k * x), 30], [lim(MI, pw(E, `−${k}${X}`)), 2, x => Math.exp(-k * x), -30], [lim('0<sup>+</sup>', `ln ${X}`), 1, Math.log, 1e-30], [lim(PI, `ln ${X}`), 2, Math.log, 1e30], [lim('0<sup>+</sup>', `${k} ln ${X}`), 1, x => k * Math.log(x), 1e-30], [lim(PI, pw(`(${fr(1, k)})`, X)), 0, x => k ** -x, 40], [lim(MI, pw(k, X)), 0, x => k ** x, -40], [lim('0<sup>+</sup>', `log<sub>1/${k}</sub> ${X}`), 2, x => -Math.log(x) / Math.log(k), 1e-60], [lim(PI, `(${k} − ${pw(E, X)})`), 1, x => k - Math.exp(x), 40]];
  let l; do l = mel(L).slice(0, 4); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['0', MI, PI], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Que vaut chaque limite ?`, aide: `Visualise les graphiques de l'exponentielle et du logarithme.`, expl: `L'exponentielle tend vers 0 d'un côté et vers ${PI} de l'autre ; ln part de ${MI} en 0<sup>+</sup>.`,
    verif: () => l.every(e => { const y = e[2](e[3]); return e[1] === 0 ? Math.abs(y) < 1e-10 : e[1] === 1 ? y < -40 : y > 40; }) }; },
() => { const m = sauf(-9, 9, 0), k = ent(1, 7), c = ent(0, 1);
  return { type: 'nombre', avant: 'limite =', ok: [m, k], q: `Calcule :${bloc(lim(0, c ? fr(`ln(1 ${m < 0 ? '−' : '+'} ${Math.abs(m)}${X})`, `${k}${X}`) : fr(`${pw(E, `${n(m)}${X}`)} − 1`, `${k}${X}`)))}`, aide: `Forme « 0/0 » : la règle de l'Hospital s'applique.`, expl: `On dérive numérateur et dénominateur : la limite vaut ${rat(m, k)}.`,
    verif: () => proche((c ? Math.log(1 + m * 1e-6) : Math.exp(m * 1e-6) - 1) / (k * 1e-6), m / k, 1e-3) }; },
() => { const k = ent(2, 6), m = ent(1, 6);
  const V = [[`(${pw(E, X)})′ = ${pw(E, X)}`, true], [`(${pw(E, X)})′ = ${X} ${pw(E, `${X} − 1`)}`, false], [`ln ${E} = 1`, true], [`ln 1 = ${E}`, false], [`${pw(E, `ln ${k}`)} = ${k}`, true], [`ln(${pw(E, k)}) = ${k}`, true], [`${pw(E, `${k} ln ${X}`)} = ${k}${X}`, false], [`${pw(E, `${k} ln ${X}`)} = ${pw(X, k)} (pour ${X} &gt; 0)`, true], [`ln ${X} est la réciproque de ${pw(E, X)}`, true], [`ln(${m} + ${k}) = ln ${m} + ln ${k}`, false], [`la tangente à ${Y} = ${pw(E, X)} en 0 est ${Y} = ${X} + 1`, true], [`la tangente à ${Y} = ln ${X} en 1 est ${Y} = ${X}`, false]];
  let l; do l = mel(V).slice(0, 5); while (l.filter(e => e[1]).length < 2 || l.every(e => e[1]));
  return { ...multi(l), q: `Coche toutes les affirmations vraies sur le nombre e et le logarithme népérien.`, aide: `ln est le logarithme de base e : il « annule » l'exponentielle de base e.`, expl: `ln et ${pw(E, X)} sont réciproques ; la tangente à ln en 1 est ${Y} = ${X} − 1.`, verif: () => proche(Math.exp(k * Math.log(2)), 2 ** k) && l.every(e => V.includes(e)) }; },
() => { const k = un([-3, -2, -1, 1, 2, 3]), b = ent(-3, 2), p = 1 + b, f = x => Math.exp(k * x) + b;
  return { type: 'cadrans', d: [{ n: '<i>m</i>', min: -4, max: 4, v: 0 }, { n: '<i>p</i>', min: -4, max: 4, v: p === 0 ? 1 : 0 }], ok: [k, p], live: w => `${Y} = ${P([w[0], w[1]])}`, draw: w => ({ f, droites: [w], points: [[0, p]] }),
    q: `Règle la <b>tangente</b> ${Y} = <i>mx</i> + <i>p</i> au graphique de ${FX} = ${pw(E, `${k === 1 ? '' : k === -1 ? '−' : n(k)}${X}`)}${b ? sg(b) : ''} au point d'abscisse 0.`, aide: `La pente est ${F}′(0), et la tangente passe par (0 ; ${F}(0)).`, expl: `${F}′(0) = ${n(k)} et ${F}(0) = ${n(p)} : ${Y} = ${P([k, p])}.`,
    verif: () => proche((f(1e-6) - f(-1e-6)) / 2e-6, k, 1e-3) && f(0) === p }; },
() => { const k = ent(2, 9), c = ent(0, 2);
  const f = [x => x * Math.exp(x / k), x => Math.log(x) - x / k, x => x * Math.exp(-x / k)][c], sol = [-k, k, k][c], e = [`${X} ${pw(E, fr(X, k))}`, `ln ${X} − ${fr(X, k)}`, `${X} ${pw(E, `−${X}/${k}`)}`][c];
  return { type: 'nombre', avant: `${X} =`, ok: [sol, 1], q: `En quelle abscisse ${FX} = ${e} a-t-elle un <b>${c ? 'maximum' : 'minimum'}</b> ?`, aide: `Dérive, puis cherche où la dérivée s'annule en changeant de signe.`, expl: `${F}′(${X}) s'annule en ${n(sol)} : ${c ? 'maximum' : 'minimum'} en ${X} = ${n(sol)}.`,
    verif: () => c ? f(sol) > f(sol - .1) && f(sol) > f(sol + .1) : f(sol) < f(sol - .1) && f(sol) < f(sol + .1) }; },
() => { const a = ent(2, 9), m = ent(1, 5);
  return { type: 'ordre', lignes: [`Forme « 0/0 » : les hypothèses de l'Hospital sont vérifiées`, `On dérive : ${fr(`${a}${pw(E, `${a}${X}`)}`, m + 1)}`, `On remplace ${X} par 0 : ${fr(`${a} · 1`, m + 1)}`, `La limite vaut ${rat(a, m + 1)}`], q: `Remets dans l'ordre le calcul de ${lim(0, fr(`${pw(E, `${a}${X}`)} − 1`, `${m + 1}${X}`))}.`, aide: `On identifie la forme avant de dériver.`, expl: `Forme, dérivées séparées, remplacement, conclusion.`, verif: () => proche((Math.exp(a * 1e-7) - 1) / ((m + 1) * 1e-7), a / (m + 1), 1e-4) }; },
() => { const a = sauf(-4, 5, 0), s = un([1, -1]), z = a - 1, f = x => s * (x - a) * Math.exp(x), d = x => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
  const g = s > 0 ? '−' : '+', h = s > 0 ? '+' : '−', ok = [g, '0', h, s > 0 ? '↘' : '↗', s > 0 ? 'min' : 'max', s > 0 ? '↗' : '↘'];
  return { type: 'tableau', tete: [X, '', n(z), ''], lignes: [{ l: `${F}′`, c: [null, null, null] }, { l: F, c: [null, null, null] }], opts: ['+', '−', '0', '↗', '↘', 'min', 'max'], ok, q: `Étudie ${FX} = ${s < 0 ? `(${n(a)} − ${X})` : `(${X}${sg(-a)})`}${pw(E, X)}. Complète le signe de la dérivée et les variations.`,
    aide: `Règle du produit : la dérivée s'écrit (un binôme)·${pw(E, X)}, et ${pw(E, X)} &gt; 0.`, expl: `${F}′(${X}) = ${s < 0 ? `(${n(z)} − ${X})` : `(${moins(z)})`}${pw(E, X)}, nulle en ${n(z)}.`,
    verif: () => Math.abs(d(z)) < 1e-4 && (d(z - 1) < 0) === (s > 0) && (d(z + 1) > 0) === (s > 0) }; }
];

/* ---------- 6. Modéliser et mesurer ---------- */
const s6 = [
() => { const L1 = ent(3, 7) * 10, k = ent(1, 4), L2 = L1 + 10 * k, c = un([['un aspirateur', 'un concert'], ['une conversation', 'une tondeuse'], ['la hotte du labo', 'l\'alarme incendie']]);
  return { type: 'nombre', avant: 'facteur :', ok: [10 ** k, 1], q: `Niveau sonore : <i>L</i> = 10 log ${fr('<i>I</i>', '<i>I</i><sub>0</sub>')} (en dB). ${c[0][0].toUpperCase() + c[0].slice(1)} produit ${L1} dB et ${c[1]} ${L2} dB. Combien de fois l'intensité est-elle plus grande dans le second cas ?`, aide: `Écris la différence des niveaux avec une seule fraction d'intensités.`,
    expl: `${L2} − ${L1} = 10 log ${fr('<i>I</i><sub>2</sub>', '<i>I</i><sub>1</sub>')}, donc le rapport vaut ${pw(10, k)} = ${10 ** k}.`, verif: () => proche(10 * Math.log10(10 ** k), L2 - L1) }; },
() => { const a = ent(2, 6), k = ent(1, 3), L = mel([['le jus de citron', 'le second liquide'], ['la solution A', 'la solution B'], ['le flacon rouge', 'le flacon bleu']])[0];
  return { type: 'nombre', avant: 'facteur :', ok: [10 ** k, 1], q: `pH = −log [H<sub>3</sub>O<sup>+</sup>]. ${L[0][0].toUpperCase() + L[0].slice(1)} a un pH de ${a}, ${L[1]} un pH de ${a + k}. Combien de fois la concentration en H<sub>3</sub>O<sup>+</sup> est-elle plus grande dans le premier ?`, aide: `[H<sub>3</sub>O<sup>+</sup>] = ${pw(10, '−pH')}.`, expl: `${fr(pw(10, `−${a}`), pw(10, `−${a + k}`))} = ${pw(10, k)}.`, verif: () => proche(10 ** -a / 10 ** -(a + k), 10 ** k, 1e-3) }; },
() => { const d = un([1, 2]), m = ent(3, 6), M1 = m + d, v = d === 1 ? 'environ 32' : 'environ 1000';
  return { ...choix(v, distincts(v, ['environ 1,5', `environ ${d * 10}`, d === 1 ? 'environ 10' : 'environ 100', d === 1 ? 'environ 15' : 'environ 30'], 3)), q: `L'énergie <i>E</i> d'un séisme vérifie log <i>E</i> = 1,5<i>M</i> + <i>k</i>. Combien de fois un séisme de magnitude ${M1} libère-t-il plus d'énergie qu'un séisme de magnitude ${m} ?`, aide: `Soustrais les deux relations : la constante <i>k</i> disparait.`,
    expl: `log ${fr('<i>E</i><sub>1</sub>', '<i>E</i><sub>2</sub>')} = 1,5 · ${d} = ${n(1.5 * d)}, donc le rapport vaut ${pw(10, n(1.5 * d))} ≈ ${d === 1 ? 32 : 1000}.`, verif: () => Math.round(10 ** (1.5 * d)) === (d === 1 ? 32 : 1000) }; },
() => { const i = un([2, 3, 4, 5, 7, 8, 10, 12, 15]), v = arr(Math.log(2) / Math.log(1 + i / 100), 1);
  return { type: 'nombre', avant: 'durée ≈', apres: 'h', ok: [Math.round(v * 10), 10], tol: .05, q: `Une colonie croît de ${i} % par heure. Quel est son <b>temps de doublement</b> ? (Calculatrice permise, arrondis au dixième.)`, aide: `Résous ${n(1 + i / 100)}<sup><i>t</i></sup> = 2.`, expl: `<i>t</i> = ${fr('ln 2', `ln ${n(1 + i / 100)}`)} ≈ ${n(v)} h.`, verif: () => Math.abs((1 + i / 100) ** v - 2) < .02 }; },
() => { const a = ent(2, 9), b = ent(2, 5);
  const L = [[`${Y} = ${a}<i>x</i> + ${b}`, 'des pas égaux ajoutent la même quantité'], [`${Y} = ${a} · ${pw(b, X)}`, 'des pas égaux multiplient par le même facteur'], [`${Y} = ${a} ${pw(X, b)}`, `doubler ${X} multiplie ${Y} par ${2 ** b}`], [`${Y} = ${a} log ${X}`, `multiplier ${X} par 10 ajoute ${a}`], [`${Y} = ${fr(a, X)}`, `doubler ${X} divise ${Y} par 2`]];
  const l = mel(L).slice(0, 4);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => e[1]), q: `Relie chaque modèle à sa signature.`, aide: `Calcule ce que devient ${Y} quand ${X} augmente de 1, double ou est multiplié par 10.`, expl: `Affine : différences constantes ; exponentiel : rapports constants ; puissance et logarithme réagissent aux multiplications de ${X}.`,
    verif: () => proche(a * Math.log10(70) - a * Math.log10(7), a) && a * 6 ** b === 2 ** b * a * 3 ** b && new Set(l.map(e => e[1])).size === 4 }; },
() => { const k = ent(2, 9);
  const L = [[`${Y} = ${k} · ${pw(2, X)}, ${X} de 0 à 20`, 1], [`${Y} = ${k} ${pw(X, 3)}, ${X} de 1 à 10 000`, 2], [`${Y} = ${k}<i>x</i> + 3, ${X} de 0 à 10`, 0], [`une population multipliée par ${k} chaque siècle, sur 10 siècles`, 1], [`masses d'animaux et leurs métabolismes, de la souris à la baleine (loi puissance)`, 2], [`températures d'une semaine entre 12 et ${12 + k} °C`, 0], [`${Y} = ${k} · ${pw(10, `−${X}`)}, ${X} de 0 à 8`, 1], [`aire ${Y} = ${pw(X, 2)} pour des côtés de 1 mm à ${k} km`, 2]];
  let l; do l = mel(L).slice(0, 3); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['ordinaire', 'semi-log', 'log-log'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Quel repère choisir pour voir une droite ou lire les données confortablement ?`, aide: `Semi-log : redresse une exponentielle. Log-log : redresse une loi puissance, quand les deux variables varient énormément.`,
    expl: `Exponentielle : semi-log. Puissance sur de grands intervalles : log-log. Valeurs modérées : repère ordinaire.`, verif: () => l.every(e => L.includes(e)) }; },
() => { const m = un([-1, 1, 2, -2, .5, -.5]), p = ent(-2, 3), f = x => m * x + p;
  return { type: 'cadrans', d: [{ n: '<i>m</i>', vals: [-2, -1, -.5, .5, 1, 2], v: m === 1 ? 2 : 1 }, { n: '<i>p</i>', min: -3, max: 4, v: p === 0 ? 1 : 0 }], ok: [m, p], live: w => `${Y} = ${pw(10, P([w[0], w[1]]))}`,
    g: { f, fen: [-4, 4, -5, 7], points: [[0, p], [2, f(2)]] },
    q: `En repère semi-logarithmique, une grandeur ${Y} donne la droite ci-dessous (l'axe vertical indique log ${Y}). Retrouve ${Y} = ${pw(10, '<i>mx</i> + <i>p</i>')}.`, aide: `La droite est log ${Y} = <i>mx</i> + <i>p</i> : lis l'ordonnée à l'origine et la pente.`, expl: `log ${Y} = ${P([m, p])}, donc ${Y} = ${pw(10, P([m, p]))}.`, verif: () => proche(Math.log10(10 ** f(2)) - Math.log10(10 ** f(0)), 2 * m) }; },
() => { const Ta = un([18, 20, 22]), T0 = un([70, 80, 90]), k = un([.05, .1, .2]), D = T0 - Ta;
  const V = [[`<i>T</i>(0) = ${T0}`, true], [`<i>T</i> est décroissante`, true], [`la température tend vers ${Ta} °C`, true], [`la température tend vers 0 °C`, false], [`<i>T</i>(0) = ${D}`, false], [`l'écart avec la pièce est multiplié par le même facteur chaque minute`, true], [`la température baisse du même nombre de degrés chaque minute`, false], [`<i>T</i>′(0) = −${n(arr(D * k, 2))}`, true], [`la température vaut exactement ${Ta} °C après ${Math.round(1 / k)} min`, false]];
  let l; do l = mel(V).slice(0, 5); while (l.filter(e => e[1]).length < 2 || l.every(e => e[1]));
  return { ...multi(l), q: `Un bécher refroidit : <i>T</i>(<i>t</i>) = ${Ta} + ${D} ${pw(E, `−${n(k)}<i>t</i>`)} (°C, <i>t</i> en min). Coche tout ce qui est vrai.`, aide: `${pw(E, `−${n(k)}<i>t</i>`)} vaut 1 au départ puis tend vers 0.`, expl: `Départ ${T0} °C, puis la température descend vers ${Ta} °C sans l'atteindre.`, verif: () => Ta + D === T0 && Ta + D * Math.exp(-k / k) > Ta }; },
() => { const k = un([2, 3, 4, 5, 6, 8]), w = un(['demi', 'quart']), N_ = w === 'demi' ? 2 : 4, R = `${fr(`ln ${N_}`, `0,${k < 10 ? '0' + k : k}`)}`;
  return { ...choix(`<i>t</i> = ${R}`, [`<i>t</i> = ${fr(`−ln ${N_}`, `0,0${k}`)}`, `<i>t</i> = ${fr(`0,0${k}`, `ln ${N_}`)}`, `<i>t</i> = ${fr(N_, `0,0${k}`)}`]), q: `Un médicament suit <i>Q</i>(<i>t</i>) = <i>Q</i><sub>0</sub> ${pw(E, `−0,0${k}<i>t</i>`)}. Au bout de quel temps reste-t-il le ${w === 'demi' ? 'la moitié' : 'quart'} de la dose ?`.replace('le la moitié', 'la moitié'), aide: `Résous ${pw(E, `−0,0${k}<i>t</i>`)} = ${fr(1, N_)} en prenant le ln des deux membres.`,
    expl: `−0,0${k}<i>t</i> = ln ${fr(1, N_)} = −ln ${N_}, donc <i>t</i> = ${R}.`, verif: () => proche(Math.exp(-k / 100 * Math.log(N_) / (k / 100)), 1 / N_) }; },
() => { const Ta = un([18, 20, 22]), D = un([60, 70, 80]), m = un([2, 4]), k = un([.05, .1, .2]), T1 = Ta + D / m;
  return { type: 'ordre', lignes: [`${Ta} + ${D} ${pw(E, `−${n(k)}<i>t</i>`)} = ${n(T1)}`, `${D} ${pw(E, `−${n(k)}<i>t</i>`)} = ${n(D / m)}`, `${pw(E, `−${n(k)}<i>t</i>`)} = ${fr(1, m)}`, `−${n(k)}<i>t</i> = −ln ${m}`, `<i>t</i> = ${fr(`ln ${m}`, n(k))}`], q: `La température d'un bécher est <i>T</i>(<i>t</i>) = ${Ta} + ${D} ${pw(E, `−${n(k)}<i>t</i>`)} (°C, <i>t</i> en min). Après combien de temps est-il à ${n(T1)} °C ? Remets la résolution dans l'ordre.`, aide: `On isole l'exponentielle avant de prendre le logarithme.`, expl: `On retranche ${Ta}, on divise par ${D}, on prend le ln, on divise par −${n(k)}.`, verif: () => proche(Ta + D * Math.exp(-Math.log(m)), T1) }; }
];

const SECTEURS = [
  { nom: 'Les Éprouvettes', but: 'Les exponentielles', q: s1, idees: ['régler', 'puissances', 'variations', 'propriétés', 'graphiques', 'règles', 'ordre', 'paramètre', 'tableau', 'symétrie'],
    recit: `Moi, c'est Pipette, axolotl chimiste. J'ai préparé un élixir qui grossit d'heure en heure… et je ne sais pas à quelle vitesse. Commençons par les fonctions exponentielles.`,
    memo: `${pw('<i>a</i>', X)} avec <i>a</i> &gt; 0, <i>a</i> ≠ 1 : définie sur ℝ, toujours &gt; 0, vaut 1 en 0.<br>Croissante si <i>a</i> &gt; 1, décroissante si <i>a</i> &lt; 1.<br>${pw('<i>a</i>', '<i>x</i>+<i>y</i>')} = ${pw('<i>a</i>', X)} · ${pw('<i>a</i>', Y)}.`, fin: `Les éprouvettes sont étiquetées. Voyons maintenant ce qui pousse sous le microscope.` },
  { nom: 'Le Microscope', but: 'Modèles exponentiels', q: s2, idees: ['formule', 'doublement', 'pourcentage', 'type de modèle', 'périodes', 'demi-vie', 'démarche', 'composé', 'décroissance', 'mesures'],
    recit: `Sous la lentille, les cellules se multiplient. Trouve la règle : un pourcentage, un doublement ou une demi-vie ?`,
    memo: `<i>f</i>(<i>t</i>) = <i>C</i> · ${pw('<i>a</i>', T)} : <i>C</i> valeur initiale, <i>a</i> facteur par unité.<br>Hausse de <i>r</i> % : <i>a</i> = 1 + <i>r</i>/100. Baisse : 1 − <i>r</i>/100.<br>Multiplié par <i>k</i> toutes les <i>T</i> unités : <i>C</i> · ${pw('<i>k</i>', '<i>t</i>/<i>T</i>')}.`, fin: `Le modèle tient. Pour trouver le temps, il faut un nouvel outil : le logarithme.` },
  { nom: 'Le Bécher', but: 'Les logarithmes', q: s3, idees: ['calculer', 'équivalence', 'réduire', 'décomposer', 'règles', 'domaine', 'propriétés', 'graphique', 'ordre', 'approximation'],
    recit: `Dans ce bécher, l'exposant est caché. Le logarithme est la pince qui permet de l'attraper.`,
    memo: `log<sub><i>a</i></sub> <i>b</i> = <i>c</i> ⇔ ${pw('<i>a</i>', '<i>c</i>')} = <i>b</i> (<i>b</i> &gt; 0).<br>log(<i>xy</i>) = log <i>x</i> + log <i>y</i> ; log(<i>x</i>/<i>y</i>) = log <i>x</i> − log <i>y</i> ; log ${pw('<i>x</i>', '<i>r</i>')} = <i>r</i> log <i>x</i>.`, fin: `La pince est bien en main. Il reste à résoudre des équations.` },
  { nom: 'Le Thermomètre', but: 'Équations', q: s4, idees: ['même base', 'logarithme', 'équation log', 'substitution', 'inéquation', 'nombre de solutions', 'démarche', 'conditions', 'relier', 'placement'],
    recit: `La température de l'élixir monte. À quel moment dépasse-t-elle le seuil ? C'est une équation, parfois une inéquation.`,
    memo: `${pw('<i>a</i>', '<i>u</i>')} = ${pw('<i>a</i>', '<i>v</i>')} ⇔ <i>u</i> = <i>v</i>.<br>Pour une inéquation, si 0 &lt; <i>a</i> &lt; 1, le sens s'inverse.<br>Avec des logarithmes, on écrit d'abord les conditions d'existence.`, fin: `Aucune surchauffe en vue. Allons étudier la vitesse de la réaction.` },
  { nom: "L'Atome", but: 'Le nombre e', q: s5, idees: ['dériver', 'relier', 'en zéro', 'limites', 'Hospital', 'propriétés', 'tangente', 'extremum', 'démarche', 'variations'],
    recit: `Il existe une base idéale, e, dont l'exponentielle est sa propre dérivée. Avec elle, je mesure la vitesse de chaque réaction.`,
    memo: `(${pw(E, '<i>u</i>')})′ = <i>u</i>′ ${pw(E, '<i>u</i>')} ; (ln <i>u</i>)′ = <i>u</i>′/<i>u</i> ; (${pw('<i>a</i>', X)})′ = ${pw('<i>a</i>', X)} ln <i>a</i>.<br>En ${PI} : ln ≪ puissance ≪ exponentielle.`, fin: `La vitesse de la réaction n'a plus de secret. Place au grand final.` },
  { nom: 'La Réaction finale', but: 'Modéliser et mesurer', q: s6, idees: ['décibels', 'pH', 'séisme', 'doublement', 'modèles', 'repères', 'semi-log', 'refroidissement', 'demi-dose', 'résoudre'], boss: true,
    recit: `L'élixir bouillonne ! Son, acidité, secousses, refroidissement : partout la même mathématique. Stabilise la réaction.`,
    memo: `<i>L</i> = 10 log(<i>I</i>/<i>I</i><sub>0</sub>) ; pH = −log [H<sub>3</sub>O<sup>+</sup>].<br>Pour isoler un exposant : isole la puissance, puis prends le logarithme.`, fin: `Eurêka ! L'élixir est stable et la formule est notée dans le cahier. Pipette agite ses branchies de joie.` }
];
const API = { code: '6GUAA4', titre: "L'Élixir qui double", sujet: 'Exponentielles et logarithmes, 6e (4 périodes)', accroche: `L'élixir de Pipette grossit d'heure en heure. Exponentielles et logarithmes sont les seuls instruments capables de le maitriser.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
