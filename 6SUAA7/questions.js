/* 6SUAA7 : nombres complexes (6 périodes). verif() refait le calcul par un autre chemin (utilisé par Jeux/tester.js). */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, n, sg, fr, rat, rac, racs, pt, pi, bloc, choix, multi, distincts, pgcd } = O;
const i_ = '<i>i</i>', z_ = '<i>z</i>', k_ = '<i>k</i>', m_ = '<i>m</i>', x = '<i>x</i>', y = '<i>y</i>', S2 = '<sup>2</sup>', PI_ = Math.PI;
const zb = '<i>z\u0304</i>';
const proche = (a, b) => Math.abs(a - b) < 1e-6;
const pl = v => v ? sg(v) : '';
/* écriture de a + bi */
const Z = (a, b) => { const im = Math.abs(b) === 1 ? i_ : n(Math.abs(b)) + i_; return !b ? n(a) : !a ? (b < 0 ? '−' : '') + im : `${n(a)} ${b < 0 ? '−' : '+'} ${im}`; };
const Zt = p => Z(p[0], p[1]);
const som = l => { let s = ''; l.forEach(([k, v]) => { if (!k) return; const m = Math.abs(k); s += s ? (k < 0 ? ' − ' : ' + ') : (k < 0 ? '−' : ''); s += (m === 1 && v ? '' : n(m)) + v; }); return s || '0'; };
const add = (u, v) => [u[0] + v[0], u[1] + v[1]], sub = (u, v) => [u[0] - v[0], u[1] - v[1]];
const mul = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];
const div = (u, v) => { const d = v[0] * v[0] + v[1] * v[1]; return [(u[0] * v[0] + u[1] * v[1]) / d, (u[1] * v[0] - u[0] * v[1]) / d]; };
const puiss = (u, k) => { let r = [1, 0]; for (let j = 0; j < k; j++) r = mul(r, u); return r; };
const mod = u => Math.hypot(u[0], u[1]);
const eg = (u, v) => proche(u[0], v[0]) && proche(u[1], v[1]);
const polaire = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
const nz = (a = -5, b = 5) => [sauf(a, b, 0), sauf(a, b, 0)];
const triplets = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
const Zc = (a, b) => (a && b) || a < 0 || b < 0 ? `(${Z(a, b)})` : Z(a, b);
/* « + c » et « − c v », rien si c est nul */
const plus = (a, b) => !a && !b ? '' : a && b ? ` + ${Zc(a, b)}` : ` ${(a || b) < 0 ? '−' : '+'} ${Z(Math.abs(a), Math.abs(b))}`;
const moins = (a, b, v = '') => !a && !b ? '' : !b ? ` ${a < 0 ? '+' : '−'} ${v && Math.abs(a) === 1 ? '' : Math.abs(a)}${v}` : ` − ${Zc(a, b)}${v}`;
const plan = (el, f = 6) => FIG.plan({ fen: [-f, f, -f, f], w: 280, el });
const point = (p, nom, pos) => ({ t: 'point', x: p[0], y: p[1], nom, pos });

/* ---------- 1. Forme algébrique ---------- */
const s1 = [
() => { const u = nz(-3, 3), v = nz(-3, 3), w = mul(u, v);
  return { type: 'cadrans', d: [{ n: 'partie réelle', min: -20, max: 20, v: w[0] ? 0 : 1 }, { n: 'partie imaginaire', min: -20, max: 20, v: w[1] ? 0 : 1 }], ok: w, q: `Calcule le produit ${bloc(`${Zc(...u)} · ${Zc(...v)}`)}`,
    aide: `Distribue comme en algèbre, puis remplace ${i_}² par −1.`, expl: `${n(u[0] * v[0])} + (${som([[u[0] * v[1] + u[1] * v[0], i_]])}) + (${n(u[1] * v[1])}) ${i_}² = ${Z(...w)}.`, verif: () => eg(div(w, v), u) }; },
() => { const v = un([[1, 1], [1, -1], [2, 1], [1, -2], [3, 1], [1, 2], [2, -1], [3, -4]]), q = nz(-3, 3), u = mul(q, v), d = v[0] * v[0] + v[1] * v[1], bon = Zt(q);
  return { ...choix(bon, distincts(bon, mel([Zt(mul(u, v)), Z(q[1], q[0]), Z(q[0], -q[1]), Z(u[0] * v[0] - u[1] * v[1], u[1]), Z(q[0] * d, q[1] * d), Z(q[0] + 1, q[1])]), 3)), q: `Quelle est la forme algébrique de ${fr(Zt(u), Zt(v))} ?`,
    aide: `Multiplie le numérateur et le dénominateur par le conjugué du dénominateur.`, expl: `${fr(`${Zc(...u)}(${Z(v[0], -v[1])})`, d)} = ${bon}.`, verif: () => eg(mul(q, v), u) }; },
() => { const a = ent(1, 24) * 4, L = mel([0, 1, 2, 3]).map(r => a + r + 4 * ent(0, 3)), val = ['1', i_, '−1', `−${i_}`];
  return { type: 'paires', L: L.map(k => `${i_}<sup>${k}</sup>`), R: L.map(k => val[k % 4]), q: `Associe chaque puissance de ${i_} à sa valeur.`, aide: `${i_}⁴ = 1 : seul le reste de la division de l'exposant par 4 compte.`,
    expl: L.map(k => `${k} a pour reste ${k % 4} : ${val[k % 4]}`).join(' ; ') + '.', verif: () => L.every(k => { const w = puiss([0, 1], k), v = [[1, 0], [0, 1], [-1, 0], [0, -1]][val.indexOf(val[k % 4])]; return eg(w, v); }) && new Set(L.map(k => k % 4)).size === 4 }; },
() => { const k = ent(6, 90), r = k % 4, vals = ['0', i_, `−1 + ${i_}`, '−1'], bon = vals[r];
  return { ...choix(bon, vals.filter(v => v !== bon)), q: `Que vaut la somme ${i_} + ${i_}² + ${i_}³ + … + ${i_}<sup>${k}</sup> ?`,
    aide: `Regroupe les termes par quatre : que vaut ${i_} + ${i_}² + ${i_}³ + ${i_}⁴ ?`, expl: `Chaque bloc de quatre vaut 0. ${r === 0 ? 'Il ne reste aucun terme' : r === 1 ? 'Il reste un terme' : `Il reste ${r} termes`} : ${bon}.`,
    verif: () => { let s = [0, 0], p = [1, 0]; for (let j = 0; j < k; j++) { p = mul(p, [0, 1]); s = add(s, p); } return eg(s, [[0, 0], [0, 1], [-1, 1], [-1, 0]][r]); } }; },
() => { const a = sauf(-6, 6, 0), c = sauf(-4, 4, 0), d = sauf(-4, 4, 0), g = pgcd(a * c, d);
  return { type: 'nombre', avant: `${x} =`, ok: d < 0 ? [a * c / g, -d / g] : [-a * c / g, d / g], q: `Pour quel réel ${x} le produit (${x} ${a < 0 ? '−' : '+'} ${Z(0, Math.abs(a))}) · ${Zc(c, d)} est-il un <b>réel</b> ?`,
    aide: `Développe et annule la partie imaginaire.`, expl: `Partie imaginaire : ${som([[d, x]])}${sg(a * c)} = 0, donc ${x} = ${rat(-a * c, d)}.`, verif: () => proche(mul([-a * c / d, a], [c, d])[1], 0) }; },
() => { const a = sauf(-6, 6, 0), c = sauf(-4, 4, 0), d = sauf(-4, 4, 0), g = pgcd(a * d, c);
  return { type: 'nombre', avant: `${x} =`, ok: c < 0 ? [-a * d / g, -c / g] : [a * d / g, c / g], q: `Pour quel réel ${x} le produit (${x} ${a < 0 ? '−' : '+'} ${Z(0, Math.abs(a))}) · ${Zc(c, d)} est-il un <b>imaginaire pur</b> ?`,
    aide: `Développe et annule la partie réelle.`, expl: `Partie réelle : ${som([[c, x]])}${sg(-a * d)} = 0, donc ${x} = ${rat(a * d, c)}.`, verif: () => proche(mul([a * d / c, a], [c, d])[0], 0) }; },
() => { const [a, b] = nz(-6, 6), z = [a, b], c = [a, -b];
  const L = [...mel([[`${z_} + ${zb} = ${n(2 * a)}`, true], [`${z_} · ${zb} = ${a * a + b * b}`, true], [`${z_} − ${zb} = ${Z(0, 2 * b)}`, true], [`le conjugué de ${i_}${z_} est ${Z(-b, -a)}`, true]]).slice(0, 2), ...mel([[`${z_} + ${zb} = ${Z(0, 2 * b)}`, false], [`${z_} · ${zb} = ${n(a * a - b * b) === n(a * a + b * b) ? '0' : n(a * a - b * b)}`, false], [`${zb} = ${Z(-a, b)}`, false], [`le conjugué de ${i_}${z_} est ${Z(-b, a)}`, false]]).slice(0, 2)];
  return { ...multi(L), q: `Soit ${z_} = ${Z(a, b)}. Coche les égalités vraies (${zb} désigne le conjugué).`, aide: `Le conjugué change le signe de la partie imaginaire.`, expl: `Vraies : ${L.filter(e => e[1]).map(e => e[0]).join(' ; ')}.`,
    verif: () => { const s = add(z, c), p = mul(z, c), d = sub(z, c), iz = mul([0, 1], z); return s[0] === 2 * a && s[1] === 0 && p[0] === a * a + b * b && p[1] === 0 && d[1] === 2 * b && eg([iz[0], -iz[1]], [-b, -a]) && L.filter(e => e[1]).length === 2; } }; },
() => { const u = nz(-5, 5), v = nz(-5, 5), d = v[0] * v[0] + v[1] * v[1], num = mul(u, [v[0], -v[1]]);
  return { type: 'ordre', lignes: [`${fr(Zt(u), Zt(v))}`, `${fr(`${Zc(...u)}(${Z(v[0], -v[1])})`, `${Zc(...v)}(${Z(v[0], -v[1])})`)}`, `${fr(Zt(num), `${v[0] * v[0]} + ${v[1] * v[1]}`)}`, `${fr(Zt(num), d)}`], q: `Ordonne le calcul de ce quotient, ligne après ligne.`,
    aide: `D'abord on multiplie par le conjugué, puis on développe.`, expl: `Le dénominateur devient le réel ${d}.`, verif: () => eg(mul(div(u, v), v), u) && proche(mul(v, [v[0], -v[1]])[0], d) }; },
() => { const sol = nz(-4, 4), a = un([[1, 1], [2, 1], [1, -1], [0, 2], [3, 1], [1, -2]]), b = nz(-5, 5), c = add(mul(a, sol), b);
  return { type: 'cadrans', d: [{ n: 'partie réelle', min: -5, max: 5, v: 0 }, { n: 'partie imaginaire', min: -5, max: 5, v: 0 }], ok: sol, q: `Résous dans ℂ :${bloc(`${Zc(...a)} ${z_} + ${Zc(...b)} = ${Zt(c)}`)}`,
    aide: `Isole ${z_}, puis divise en multipliant par le conjugué.`, expl: `${z_} = ${fr(Zt(sub(c, b)), Zt(a))} = ${Zt(sol)}.`, verif: () => eg(div(sub(c, b), a), sol) }; },
() => { const a = sauf(-9, 9, 0), b = sauf(-9, 9, 0), z = [a, b], c = [a, -b], T = ['réel', 'imaginaire pur', 'ni l’un ni l’autre'];
  const E = [[`${z_} + ${zb}`, add(z, c)], [`${z_} − ${zb}`, sub(z, c)], [`${z_} · ${zb}`, mul(z, c)], [`${z_}²`, mul(z, z)], [`${i_} (${z_} − ${zb})`, mul([0, 1], sub(z, c))], [`${i_} ${z_} · ${zb}`, mul([0, 1], mul(z, c))]], L = mel(E).slice(0, 4), cl = w => !w[1] ? 0 : !w[0] ? 1 : 2;
  return { type: 'bascule', opts: T, rows: L.map(e => ({ l: e[0], ok: cl(e[1]) })), q: `Soit ${z_} = ${Z(a, b)}${Math.abs(a) === Math.abs(b) ? ' (cas particulier !)' : ''}. Classe chaque nombre.`,
    aide: `Calcule chaque expression sous la forme <i>a</i> + <i>bi</i>.`, expl: L.map(e => `${e[0]} = ${Zt(e[1])}`).join(' ; ') + '.', verif: () => L.every(e => { const w = e[1]; return cl(e[1]) === (proche(w[1], 0) ? 0 : proche(w[0], 0) ? 1 : 2); }) && add(z, c)[1] === 0 && sub(z, c)[0] === 0 }; }
];

/* ---------- 2. Le plan de Gauss ---------- */
const s2 = [
() => { const p = nz(-5, 5), q = nz(-5, 5), quoi = un([['son conjugué', v => [v[0], -v[1]]], ['son opposé', v => [-v[0], -v[1]]], [`${i_} fois son affixe`, v => [-v[1], v[0]]]]), r = quoi[1](p);
  return { type: 'cadrans', d: [{ n: 'partie réelle', min: -6, max: 6, v: r[0] === 0 ? 1 : 0, axe: 'x' }, { n: 'partie imaginaire', min: -6, max: 6, v: 0, axe: 'y' }], ok: r, g: { points: [p], noms: [[p[0], p[1], 'M']] }, draw: (v, fin) => ({ points: [p], noms: [[p[0], p[1], 'M']], viseur: v, ...(fin ? { points: [p, r] } : {}) }),
    q: `<i>M</i> a pour affixe ${z_}. Place le point dont l'affixe est ${quoi[0]}.`, aide: `Lis d'abord ${z_} : abscisse = partie réelle, ordonnée = partie imaginaire.`, expl: `${z_} = ${Zt(p)}, donc on obtient ${Zt(r)}.`, verif: () => proche(mod(r), mod(p)) && eg(quoi[1](quoi[1](quoi[1](quoi[1](p)))), p) }; },
() => { const [a, b, c] = un(triplets), [d, e, f] = un(triplets), s = un([1, -1]), t = un([1, -1]), inv = ent(0, 1), u = [a * s, b], v = [d, e * t], g = pgcd(c, f);
  return { type: 'nombre', avant: 'module =', ok: inv ? [c / g, f / g] : [c * f, 1], q: `Sans calculer l'expression, donne le module de ${inv ? fr(Zt(u), Zt(v)) : `${Zc(...u)} · ${Zc(...v)}`}.`,
    aide: `Le module d'un produit (ou d'un quotient) est le produit (ou le quotient) des modules.`, expl: `Les modules valent ${c} et ${f} : ${inv ? rat(c, f) : n(c * f)}.`, verif: () => proche(mod(inv ? div(u, v) : mul(u, v)), inv ? c / f : c * f) }; },
() => { const c = nz(-4, 4), r = ent(2, 6), bon = `|${z_} − ${Zc(...c)}| = ${r}`, E = p => `|${z_} − ${Zc(...p)}| = ${r}`;
  return { ...choix(bon, distincts(bon, [E([-c[0], -c[1]]), E([c[0], -c[1]]), `|${z_} − ${Zc(...c)}| = ${r * r}`, E([c[1], c[0]])], 3)), q: `Quelle égalité décrit le cercle de centre d'affixe ${Zt(c)} et de rayon ${r} ?`,
    aide: `|${z_} − <i>a</i>| est la distance entre les points d'affixes ${z_} et <i>a</i>.`, expl: bon, verif: () => [0, 1.3, 4].every(t => proche(mod(sub(add(c, polaire(r, t)), c)), r)) }; },
() => { const I = [ent(-3, 3), ent(-3, 3)], d = [sauf(-3, 3, 0), sauf(-3, 3, 0)], A = sub(I, d), B = add(I, d), g = pgcd(pgcd(d[0], d[1]), d[0] * I[0] + d[1] * I[1]) || 1, s = d[0] < 0 ? -1 : 1;
  const eq = (a, b, c) => `${som([[a, x], [b, y], [c, '']])} = 0`, a = s * d[0] / g, b = s * d[1] / g, c = -s * (d[0] * I[0] + d[1] * I[1]) / g || 0, bon = eq(a, b, c);
  return { ...choix(bon, distincts(bon, mel([eq(a, b, -c || 2), eq(b, -a, c), eq(a, -b, c), eq(a, b, c + 3), eq(a, b, c - 2)]), 3)), q: `Avec ${z_} = ${x} + ${y}${i_}, quelle est l'équation cartésienne de l'ensemble |${z_}${moins(...A)}| = |${z_}${moins(...B)}| ?`,
    aide: `C'est l'ensemble des points à égale distance de deux points. Élève au carré.`, expl: `C'est la médiatrice du segment joignant les points d'affixes ${Zt(A)} et ${Zt(B)} : ${bon}.`, verif: () => [1, -2].every(k => { const M = [I[0] - k * d[1], I[1] + k * d[0]]; return proche(mod(sub(M, A)), mod(sub(M, B))) && a * M[0] + b * M[1] + c === 0; }) }; },
() => { const L = mel([[zb, 'symétrie d’axe réel'], [`−${z_}`, 'symétrie centrale de centre <i>O</i>'], [`−${zb}`, 'symétrie d’axe imaginaire'], [`${i_}${z_}`, 'rotation de <i>O</i> d’un quart de tour antihorloger'], [`−${i_}${z_}`, 'rotation de <i>O</i> d’un quart de tour horloger'], [`${z_} + ${ent(2, 9)}${i_}`, 'translation verticale'], [`${ent(2, 9)}${z_}`, 'homothétie de centre <i>O</i>']]).slice(0, 4), a = [2, 3];
  return { type: 'paires', L: L.map(e => `${z_} → ${e[0]}`), R: L.map(e => e[1]), q: `Associe chaque transformation complexe à son effet géométrique.`, aide: `Teste avec ${z_} = 2 + 3${i_} et place les points.`,
    expl: L.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => new Set(L.map(e => e[1])).size === 4 && eg(mul([0, 1], a), [-3, 2]) && eg(mul([0, -1], a), [3, -2]) }; },
() => { const [a, b, c] = un(triplets), r = ent(1, c - 1), s = [a * un([1, -1]), b * un([1, -1])], plus = ent(0, 1);
  return { type: 'nombre', avant: `${plus ? 'maximum' : 'minimum'} :`, ok: [plus ? c + r : c - r, 1], q: `Quand ${z_} vérifie |${z_} − ${Zc(...s)}| = ${r}, quelle est la plus ${plus ? 'grande' : 'petite'} valeur possible de |${z_}| ?`,
    aide: `Fais un dessin : un cercle et l'origine. Le point cherché est sur la droite passant par <i>O</i> et le centre.`, expl: `Le centre est à la distance ${c} de <i>O</i> : |${z_}| varie de ${c - r} à ${c + r}.`, verif: () => { let m = plus ? 0 : 99; for (let k = 0; k < 20000; k++) { const v = mod(add(s, polaire(r, 2 * PI_ * k / 20000))); m = plus ? Math.max(m, v) : Math.min(m, v); } return Math.abs(m - (plus ? c + r : c - r)) < 1e-4; } }; },
() => { const c = [ent(-2, 2), ent(-2, 2)], r = 5, L = mel([[un([[3, 4], [4, 3], [5, 0], [0, 5]]), 1], [un([[2, 3], [4, 2], [1, 4], [3, 3]]), 0], [un([[4, 4], [5, 2], [3, 5], [6, 0]]), 2]]).map(([v, k]) => ({ p: add(c, [v[0] * un([1, -1]), v[1] * un([1, -1])]), k }));
  return { type: 'bascule', opts: ['intérieur', 'sur le bord', 'extérieur'], rows: L.map(e => ({ l: `${z_} = ${Zt(e.p)}`, ok: e.k })), q: `Situe chaque point par rapport au disque |${z_}${moins(...c)}| ≤ 5.`, aide: `Calcule le module de la différence entre ${z_} et l'affixe du centre.`,
    expl: L.map(e => `${Zt(e.p)} : distance² = ${(e.p[0] - c[0]) ** 2 + (e.p[1] - c[1]) ** 2}`).join(' ; ') + ' (à comparer avec 25).', verif: () => L.every(e => { const d = mod(sub(e.p, c)); return (proche(d, r) ? 1 : d < r ? 0 : 2) === e.k; }) }; },
() => { const k = ent(2, 9);
  const L = [...mel([[`|${k}${z_}| = ${k} |${z_}|`, true], [`|${zb}| = |${z_}|`, true], [`${z_} · ${zb} = |${z_}|²`, true], [`|−${k}${i_}${z_}| = ${k} |${z_}|`, true]]).slice(0, 2), ...mel([[`|${z_} + ${k}| = |${z_}| + ${k} pour tout ${z_}`, false], [`|${z_}²| = ${z_}² pour tout ${z_}`, false], [`|${z_} + <i>w</i>| = |${z_}| + |<i>w</i>| pour tous ${z_}, <i>w</i>`, false], [`|−${k}${z_}| = −${k} |${z_}|`, false]]).slice(0, 2)];
  return { ...multi(L), q: `Coche les affirmations vraies.`, aide: `Teste avec ${z_} = ${i_} ou ${z_} = −1.`, expl: `Vraies : ${L.filter(e => e[1]).map(e => e[0]).join(' ; ')}. Pour la somme, seule l'inégalité triangulaire |${z_} + <i>w</i>| ≤ |${z_}| + |<i>w</i>| est vraie.`,
    verif: () => { const z = [0, 1], w = [0, -1]; return proche(mod([k * z[0], k * z[1]]), k * mod(z)) && !proche(mod(add(z, [k, 0])), mod(z) + k) && !eg([mod(mul(z, z)), 0], mul(z, z)) && !proche(mod(add(z, w)), mod(z) + mod(w)) && L.filter(e => e[1]).length === 2; } }; },
() => { const [a, b, c] = un(triplets), sw = ent(0, 1), B = sw ? b : a, X = sw ? a : b, sens = ent(0, 1);
  return { type: 'zones', pts: [-X, X], ok: sens ? [false, true, true, true, false] : [true, false, false, false, true], q: `Pour quels réels ${x} a-t-on |${x} + ${B}${i_}| ${sens ? '≤' : '&gt;'} ${c} ?`,
    aide: `|${x} + <i>b</i>${i_}|² = ${x}² + <i>b</i>².`, expl: `${x}² + ${B * B} ${sens ? '≤' : '&gt;'} ${c * c} donne ${x}² ${sens ? '≤' : '&gt;'} ${X * X}.`, verif: () => [-X - 1, -X, 0, X, X + 1].every((v, j) => { const m = Math.hypot(v, B); return (sens ? m <= c + 1e-9 : m > c + 1e-9) === (sens ? j >= 1 && j <= 3 : j === 0 || j === 4); }) }; },
() => { const p = ent(1, 8), q = sauf(1, 8, p);
  return { type: 'ordre', lignes: [`Poser ${z_} = ${x} + ${y}${i_}`, `Écrire |(${x} − ${p}) + ${y}${i_}| = |${x} + (${y} − ${q})${i_}|`, `Élever au carré : (${x} − ${p})² + ${y}² = ${x}² + (${y} − ${q})²`, `Simplifier : ${som([[-2 * p, x], [p * p, '']])} = ${som([[-2 * q, y], [q * q, '']])}`, `Conclure : c'est une droite (une médiatrice)`], q: `On cherche l'ensemble |${z_} − ${p}| = |${z_} − ${Z(0, q)}|. Ordonne la résolution.`,
    aide: `On traduit ${z_} en coordonnées avant de calculer des modules.`, expl: `C'est la médiatrice des points d'affixes ${p} et ${Z(0, q)}.`, verif: () => { const M = [(p + 0) / 2, q / 2]; return proche(mod(sub(M, [p, 0])), mod(sub(M, [0, q]))) && proche(-2 * p * M[0] + p * p, -2 * q * M[1] + q * q); } }; }
];

/* ---------- 3. Racines carrées et équations ---------- */
const s3 = [
() => { const u = ent(1, 6), v = sauf(-6, 6, 0), w = mul([u, v], [u, v]);
  return { type: 'cadrans', d: [{ n: x, min: 1, max: 8, v: u === 1 ? 2 : 1 }, { n: y, min: -8, max: 8, v: 0 }], ok: [u, v], q: `Trouve la racine carrée ${x} + ${y}${i_} de ${Zt(w)} dont la partie réelle ${x} est positive.`,
    aide: `Écris (${x} + ${y}${i_})² = ${Zt(w)} : égale parties réelles, parties imaginaires et modules.`, expl: `${x}² − ${y}² = ${n(w[0])}, 2${x}${y} = ${n(w[1])}, ${x}² + ${y}² = ${u * u + v * v} : ${Z(u, v)} (et son opposé).`, verif: () => eg(mul([u, v], [u, v]), w) && u > 0 && proche(mod(w), u * u + v * v) }; },
() => { const p = sauf(-5, 5, 0), q = ent(1, 6), b = -2 * p, c = p * p + q * q, P = (a, k) => `{${Z(a, k)} ; ${Z(a, -k)}}`, bon = P(p, q);
  return { ...choix(bon, distincts(bon, [P(-p, q), P(2 * p, 2 * q), `{${p + q === 0 ? '0' : n(p + q)} ; ${n(p - q)}}`, P(p, q * q === q ? q + 1 : q * q), P(p, q + 2)], 3)), q: `Résous dans ℂ : ${z_}²${sg(b).replace(/ 1$/, ' ')}${z_}${sg(c)} = 0.`,
    aide: `Calcule Δ. S'il est négatif, ses racines carrées sont ±${i_}${rac('−Δ')}.`, expl: `Δ = ${n(b * b - 4 * c)} = (${Z(0, 2 * q)})², donc ${z_} = ${Z(p, q)} ou ${Z(p, -q)}.`, verif: () => [[p, q], [p, -q]].every(z => eg(add(add(mul(z, z), [b * z[0], b * z[1]]), [c, 0]), [0, 0])) }; },
() => { const z1 = nz(-4, 4), z2 = un([nz(-4, 4), nz(-4, 4)].filter(v => !eg(v, z1)).concat([[-z1[0], 1 - z1[1]]]).filter(v => !eg(v, z1))), S = add(z1, z2), P = mul(z1, z2);
  return { type: 'cadrans', d: [{ n: 'partie réelle', min: -5, max: 5, v: 0 }, { n: 'partie imaginaire', min: -5, max: 5, v: 0 }], ok: z2, q: `L'équation ${z_}²${moins(...S, z_)}${plus(...P)} = 0 a pour solution ${Zt(z1)}. Quelle est l'autre solution ?`,
    aide: `La somme des solutions vaut −<i>b</i>/<i>a</i>. Pas besoin de Δ.`, expl: `Somme = ${Zt(S)}, donc l'autre solution est ${Zt(S)} − ${Zc(...z1)} = ${Zt(z2)}.`, verif: () => eg(add(sub(mul(z2, z2), mul(S, z2)), P), [0, 0]) }; },
() => { const r = sauf(-4, 4, 0), p = ent(-3, 3), q = ent(1, 4), z = [p, q], B = -r - 2 * p, C = 2 * p * r + p * p + q * q, D = -r * (p * p + q * q);
  const oui = [[r, 0], [p, -q]], non = [[-r, 0], [-p, q], [p + 1, -q]].filter(v => !oui.some(w => eg(v, w)) && !eg(v, z));
  return { ...multi([...oui.map(v => [Zt(v), true]), ...mel(non).slice(0, 2).map(v => [Zt(v), false])]), q: `${Zt(z)} est solution de ${som([[1, z_ + '³'], [B, z_ + '²'], [C, z_], [D, '']])} = 0. Coche les deux autres solutions.`,
    aide: `Les coefficients sont réels. Que sait-on alors du conjugué ? Puis utilise la somme ou le produit des racines.`, expl: `Le conjugué ${Z(p, -q)} est solution, et la troisième est ${n(r)}.`,
    verif: () => { const f = v => add(add(add(puiss(v, 3), mul([B, 0], puiss(v, 2))), mul([C, 0], v)), [D, 0]); return oui.every(v => eg(f(v), [0, 0])) && non.every(v => !eg(f(v), [0, 0])); } }; },
() => { const p = sauf(-5, 5, 0), q = ent(1, 5), c = p * p + q * q, E = (b, c) => `${som([[1, z_ + '²'], [b, z_], [c, '']])} = 0`, bon = E(-2 * p, c);
  return { ...choix(bon, distincts(bon, [E(2 * p, c), E(-2 * p, p * p - q * q), E(-p, c), E(-2 * p, -c), E(-2 * p, q * q)], 3)), q: `Quelle équation du second degré à coefficients <b>réels</b> admet ${Z(p, q)} comme solution ?`,
    aide: `L'autre solution est forcément le conjugué. Calcule leur somme et leur produit.`, expl: `Somme ${n(2 * p)}, produit ${c} : ${bon}.`, verif: () => eg(add(add(mul([p, q], [p, q]), [-2 * p * p, -2 * p * q]), [c, 0]), [0, 0]) }; },
() => { const z1 = nz(-3, 3), z2 = add(z1, nz(-3, 3)), S = add(z1, z2), P = mul(z1, z2), d = sub(z1, z2), D = mul(d, d);
  return { type: 'ordre', lignes: [`Calculer Δ = <i>b</i>² − 4<i>ac</i>`, `Chercher ${x} + ${y}${i_} tel que (${x} + ${y}${i_})² = Δ`, `Résoudre le système en ${x} et ${y}`, `Choisir une racine carrée δ de Δ`, `Écrire ${z_} = (−<i>b</i> ± δ) / (2<i>a</i>)`], q: `Ordonne la résolution de ${z_}²${moins(...S, z_)}${plus(...P)} = 0 (coefficients complexes).`,
    aide: `Δ d'abord ; il n'y a pas de signe pour un complexe : on cherche des racines carrées.`, expl: `Δ = ${Zt(D)}. Les solutions sont ${Zt(z1)} et ${Zt(z2)}.`, verif: () => eg(sub(mul(S, S), [4 * P[0], 4 * P[1]]), D) }; },
() => { const k = ent(2, 7), [a, b] = nz(-4, 4);
  const L = mel([[`Une équation du second degré à coefficients réels et Δ &lt; 0 a deux solutions conjuguées`, true], [`L'équation ${z_}² + ${k * k} = 0 a deux solutions dans ℂ`, true], [`Si ${Z(a, b)} est racine d'un polynôme à coefficients réels, ${Z(a, -b)} l'est aussi`, true], [`Une équation du second degré à coefficients complexes a toujours des solutions conjuguées`, false], [`L'équation ${z_}² = −${k * k} n'a pas de solution dans ℂ`, false], [`Dans ℂ, on peut dire que ${k}${i_} est un nombre positif`, false]]).slice(0, 4);
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: L.map(e => ({ l: e[0], ok: e[1] ? 0 : 1 })), q: `Vrai ou faux dans ℂ ?`, aide: `Contre-exemple : (${z_} − ${i_})(${z_} − 2) = 0.`, expl: `ℂ n'est pas ordonné, et la conjugaison des solutions demande des coefficients réels.`, verif: () => eg(mul([0, k], [0, k]), [-k * k, 0]) && L.some(e => e[1]) }; },
() => { const L = mel([1, 2, 3, 4, 5, 6]).slice(0, 2), m = sauf(1, 6, ...L), k = L[0], l = L[1];
  const E = [[`${z_}² = ${k * k}`, [[k, 0], [-k, 0]], `±${k}`], [`${z_}² = −${l * l}`, [[0, l], [0, -l]], `±${l === 1 ? '' : l}${i_}`], [`${z_}² = ${Z(0, 2 * m * m)}`, [[m, m], [-m, -m]], `±(${Z(m, m)})`], [`${z_}² = ${Z(0, -2 * m * m)}`, [[m, -m], [-m, m]], `±(${Z(m, -m)})`]];
  return { type: 'paires', L: E.map(e => e[0]), R: E.map(e => e[2]), q: `Associe chaque équation à ses solutions.`, aide: `Développe le carré des réponses proposées.`, expl: E.map(e => `${e[0]} : ${e[2]}`).join(' ; ') + '.',
    verif: () => E.every(e => e[1].every(z => { const w = mul(z, z); return `${z_}² = ${Zt(w)}` === e[0]; })) }; },
() => { const p = sauf(-6, 6, 0), q = ent(1, 6), quoi = ent(0, 1);
  return { type: 'nombre', avant: `${quoi ? '<i>c</i>' : '<i>b</i>'} =`, ok: [quoi ? p * p + q * q : -2 * p, 1], q: `${Z(p, q)} est solution de ${z_}² + <i>b</i>${z_} + <i>c</i> = 0, avec <i>b</i> et <i>c</i> réels. Que vaut ${quoi ? '<i>c</i>' : '<i>b</i>'} ?`,
    aide: `L'autre solution est le conjugué. Utilise ${quoi ? 'le produit' : 'la somme'} des racines.`, expl: quoi ? `<i>c</i> = (${Z(p, q)})(${Z(p, -q)}) = ${p * p + q * q}.` : `−<i>b</i> = ${n(2 * p)}, donc <i>b</i> = ${n(-2 * p)}.`,
    verif: () => { const b = -2 * p, c = p * p + q * q; return eg(add(add(mul([p, q], [p, q]), [b * p, b * q]), [c, 0]), [0, 0]); } }; },
() => { const k = ent(1, 8);
  return { type: 'zones', pts: [-2 * k, 2 * k], ok: [false, false, true, false, false], q: `Pour quels réels ${m_} l'équation ${z_}² + ${m_}${z_} + ${k * k} = 0 a-t-elle deux solutions <b>non réelles</b> ?`,
    aide: `Coefficients réels : les solutions sont non réelles exactement quand Δ &lt; 0.`, expl: `Δ = ${m_}² − ${4 * k * k} &lt; 0 pour ${n(-2 * k)} &lt; ${m_} &lt; ${2 * k}.`, verif: () => [-2 * k - 1, -2 * k, 0, 2 * k, 2 * k + 1].every((v, j) => (v * v - 4 * k * k < 0) === (j === 2)) }; }
];

/* ---------- 4. Forme trigonométrique ---------- */
const cis = (r, th) => `${r === 1 || r === '1' ? '' : r}(cos ${th} + ${i_} sin ${th})`;
const ang = k => k < 0 ? `(${pi(k, 12)})` : pi(k, 12);
const princ = k => { k = ((k % 24) + 24) % 24; return k > 12 ? k - 24 : k; };
/* complexes d'angle remarquable : [texte, module (texte), k avec argument kπ/12, module] */
const remarquables = () => { const m = ent(1, 5), rt = v => (v === 1 ? '' : v) + rac(3), L = [];
  [[m, m, 3, `${m === 1 ? '' : m}${rac(2)}`], [-m, m, 9], [-m, -m, -9], [m, -m, -3]].forEach(([a, b, k]) => L.push([Z(a, b), `${m === 1 ? '' : m}${rac(2)}`, k, [a, b]]));
  [[1, 1, 4], [-1, 1, 8], [-1, -1, -8], [1, -1, -4]].forEach(([s, t, k]) => L.push([`${n(s * m)} ${t > 0 ? '+' : '−'} ${rt(m)}${i_}`, String(2 * m), k, [s * m, t * m * Math.sqrt(3)]]));
  [[1, 1, 2], [-1, 1, 10], [-1, -1, -10], [1, -1, -2]].forEach(([s, t, k]) => L.push([`${s < 0 ? '−' : ''}${rt(m)} ${t > 0 ? '+' : '−'} ${m === 1 ? '' : m}${i_}`, String(2 * m), k, [s * m * Math.sqrt(3), t * m]]));
  L.push([Z(0, m), String(m), 6, [0, m]], [Z(0, -m), String(m), -6, [0, -m]], [n(-m), String(m), 12, [-m, 0]]);
  return L; };
const s4 = [
() => { const [t, r, k, v] = un(remarquables()), bon = cis(r, ang(k));
  return { ...choix(bon, distincts(bon, mel([cis(r, ang(princ(-k))), cis(r, ang(princ(k + 12))), cis(r, ang(princ(12 - k))), cis(r, ang(princ(6 - k))), cis(r, ang(princ(k + 6)))]), 3)), q: `Quelle est la forme trigonométrique de ${t} ?`,
    aide: `Calcule le module, puis cherche l'angle avec son cosinus <b>et</b> son sinus (place le point).`, expl: `Module ${r}, argument ${pi(k, 12)} : ${bon}.`, verif: () => eg(polaire(mod(v), k * PI_ / 12), v) }; },
() => { const L = []; for (const e of mel(remarquables())) if (L.length < 4 && !L.some(f => f[2] === e[2])) L.push(e);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => pi(e[2], 12)), q: `Associe chaque complexe à un argument.`, aide: `Place mentalement le point : dans quel quadrant ? Puis regarde le rapport des deux parties.`,
    expl: L.map(e => `${e[0]} → ${pi(e[2], 12)}`).join(' ; ') + '.', verif: () => L.every(e => proche(Math.atan2(e[3][1], e[3][0]), e[2] * PI_ / 12)) && new Set(L.map(e => e[2])).size === 4 }; },
() => { const r1 = ent(2, 4), r2 = ent(2, 4), a = un([2, 3, 4, 6, 8, 9, -2, -3, -4]), b = un([2, 3, 4, 6, 8, 9, 10]), quo = ent(0, 1), k = princ(quo ? a - b : a + b), R = quo ? r1 : r1 * r2, z1 = quo ? r1 * r2 : r1;
  return { type: 'cadrans', d: [{ n: 'module', min: 1, max: 20, v: 1 }, { n: k_, min: -11, max: 12, v: k === 0 ? 1 : 0 }], ok: [R, k], live: v => `argument : ${pi(v[1], 12)}`, q: `<i>z</i><sub>1</sub> = ${cis(z1, ang(a))} et <i>z</i><sub>2</sub> = ${cis(r2, ang(b))}. Donne le module et l'argument principal ${k_}π/12 de ${quo ? fr('<i>z</i><sub>1</sub>', '<i>z</i><sub>2</sub>') : '<i>z</i><sub>1</sub> · <i>z</i><sub>2</sub>'}.`,
    aide: quo ? `On divise les modules et on soustrait les arguments, puis on ramène dans ]−π ; π].` : `On multiplie les modules et on additionne les arguments, puis on ramène dans ]−π ; π].`, expl: `Module ${R}, argument ${pi(quo ? a : a, 12)} ${quo ? '−' : '+'} ${ang(b)}, soit ${pi(k, 12)} (à 2π près).`,
    verif: () => { const u = polaire(z1, a * PI_ / 12), w = polaire(r2, b * PI_ / 12); return eg(polaire(R, k * PI_ / 12), quo ? div(u, w) : mul(u, w)); } }; },
() => { const m = ent(1, 6), puissance = ent(2, 4);
  return { type: 'nombre', avant: 'module =', ok: [(2 * m) ** puissance, 1], q: `Quel est le module de (${n(m * un([1, -1]))} + ${m === 1 ? '' : m}${rac(3)}${i_})<sup>${puissance}</sup> ?`,
    aide: `Calcule d'abord le module de la base, puis utilise |${z_}<sup><i>n</i></sup>| = |${z_}|<sup><i>n</i></sup>.`, expl: `|base| = ${rac(`${m * m} + ${3 * m * m}`)} = ${2 * m}, donc le module vaut ${2 * m}<sup>${puissance}</sup> = ${(2 * m) ** puissance}.`, verif: () => proche(mod(puiss([m, m * Math.sqrt(3)], puissance)) / (2 * m) ** puissance, 1) }; },
() => { const r = ent(2, 9), k = un([1, 2, 3, 4, 5, 7, 9]), bon = cis(r, ang(princ(k + 12)));
  return { ...choix(bon, distincts(bon, [cis(r, ang(k)), cis(r, ang(-k)), cis(r, ang(princ(12 - k))), cis(r, ang(princ(k + 6)))], 3)), q: `Attention : −${cis(r, ang(k))} n'est pas une forme trigonométrique. Laquelle lui est égale ?`,
    aide: `Un module est positif : le signe « moins » doit passer dans l'argument.`, expl: `Multiplier par −1, c'est tourner d'un demi-tour : on ajoute π. ${bon}.`, verif: () => eg(polaire(r, princ(k + 12) * PI_ / 12), polaire(-r, k * PI_ / 12)) }; },
() => { const r = 2 * ent(1, 8), k = un([4, 8, -4, -8]), a = r * (Math.abs(k) === 4 ? 1 : -1) / 2;
  return { type: 'nombre', avant: 'partie réelle =', ok: [a, 1], q: `Quelle est la partie réelle de ${z_} = ${cis(r, ang(k))} ?`,
    aide: `La partie réelle vaut <i>r</i> cos θ. Situe θ sur le cercle trigonométrique.`, expl: `cos (${pi(k, 12)}) = ${a > 0 ? fr(1, 2) : '−' + fr(1, 2)}, donc la partie réelle vaut ${n(a)}.`, verif: () => proche(polaire(r, k * PI_ / 12)[0], a) }; },
() => { const k = sauf(-11, 11, 0), r = ent(1, 5);
  const oui = mel([k + 24, k - 24, k + 48]).slice(0, 2), non = mel([k + 12, -k, k + 36, 12 - k].filter(v => (v - k) % 24)).slice(0, 2);
  return { ...multi([...oui.map(v => [pi(v, 12), true]), ...non.filter((v, j, l) => l.indexOf(v) === j && !oui.includes(v)).map(v => [pi(v, 12), false])]), q: `${z_} = ${cis(r, ang(k))}. Coche les autres arguments possibles de ${z_}.`,
    aide: `Un argument est défini à un nombre entier de tours près.`, expl: `Les bons sont ${pi(k, 12)} + 2<i>n</i>π (<i>n</i> entier).`, verif: () => oui.every(v => eg(polaire(r, v * PI_ / 12), polaire(r, k * PI_ / 12))) && non.every(v => !eg(polaire(r, v * PI_ / 12), polaire(r, k * PI_ / 12))) }; },
() => { const [t, r, k, v] = un(remarquables().slice(0, 12));
  return { type: 'ordre', lignes: [`Calculer le module : <i>r</i> = ${r}`, `Calculer cos θ = <i>a</i>/<i>r</i> et sin θ = <i>b</i>/<i>r</i>`, `En déduire θ = ${pi(k, 12)}`, `Écrire ${z_} = ${cis(r, ang(k))}`], q: `Ordonne le passage de ${t} à sa forme trigonométrique.`,
    aide: `On a besoin de <i>r</i> pour calculer le cosinus et le sinus.`, expl: `${t} = ${cis(r, ang(k))}.`, verif: () => eg(polaire(mod(v), k * PI_ / 12), v) }; },
() => { const k = un([1, 2, 3, 4, 5]), r = ent(2, 6), T = [`θ`, `−θ`, `π + θ`, `π − θ`];
  const E = [[zb, 1], [`−${z_}`, 2], [`−${zb}`, 3], [`${r}${z_}`, 0], [fr(1, z_), 1], [`${fr(1, zb)}`, 0]], L = mel(E).slice(0, 4);
  return { type: 'bascule', opts: T, rows: L.map(e => ({ l: e[0], ok: e[1] })), q: `${z_} a pour argument θ (par exemple θ = ${pi(k, 12)}). Quel est un argument de chacun de ces nombres ?`,
    aide: `Pense aux symétries dans le plan de Gauss, et à la division des arguments.`, expl: L.map(e => `${e[0]} : ${T[e[1]]}`).join(' ; ') + '.',
    verif: () => { const t = k * PI_ / 12, z = polaire(2, t), c = [z[0], -z[1]], V = [c, [-z[0], -z[1]], [-c[0], -c[1]], [r * z[0], r * z[1]], div([1, 0], z), div([1, 0], c)], A = [t, -t, PI_ + t, PI_ - t]; return L.every(e => { const w = V[E.indexOf(e)], a = Math.atan2(w[1], w[0]); return proche(Math.cos(a - A[e[1]]), 1); }); } }; },
() => { const [t, r, k, v] = un(remarquables());
  const f = Math.max(2, Math.ceil(mod(v)) + 1);
  return { type: 'cadrans', d: [{ n: k_, min: -11, max: 12, v: k === 0 ? 1 : 0 }], ok: [k], live: w => `argument : ${pi(w[0], 12)}`, q: `Le point <i>M</i> de la figure a pour module ${r}. Règle son argument principal ${k_}π/12.${plan([{ t: 'seg', a: [0, 0], b: v }, { t: 'cercle', o: [0, 0], r: mod(v), tir: true }, point(v, 'M')], f)}`,
    aide: `Repère le quadrant, puis compare les coordonnées de <i>M</i> au module.`, expl: `<i>M</i> a pour affixe ${t} : argument ${pi(k, 12)}.`, verif: () => proche(Math.atan2(v[1], v[0]), k * PI_ / 12) }; }
];

/* ---------- 5. Moivre et racines n-ièmes ---------- */
const s5 = [
() => { const m = ent(1, 2), k = un([4, 6, 8, 10, 12]), s = un([1, -1]), z = [m, m * s];
  const w = puiss(z, k).map(v => Math.round(v)), bon = Zt(w), M = (2 * m * m) ** (k / 2);
  return { ...choix(bon, distincts(bon, mel([Zt([w[1], w[0]]), Zt([-w[0], -w[1]]), n(M), Z(0, M), n(-M), Z(0, -M), Z(2 ** (k / 2) * m, 0), Zt(mul(w, [k, 0]))]), 3)), q: `Calcule (${Z(m, m * s)})<sup>${k}</sup>.`,
    aide: `Passe à la forme trigonométrique et applique la formule de Moivre.`, expl: `Module ${m === 1 ? '' : m}${rac(2)}, argument ${pi(3 * s, 12)}. La puissance a pour module ${M} et pour argument ${pi(3 * s * k, 12)} : ${bon}.`,
    verif: () => eg(polaire(Math.pow(Math.SQRT2 * m, k) / M, s * k * PI_ / 4), [w[0] / M, w[1] / M]) }; },
() => { const [t, r, k, v] = un(remarquables().slice(0, 16)), reel = ent(0, 1);
  let N = 1; while (!(reel ? (N * k) % 12 === 0 : (N * k - 6) % 12 === 0) && N < 30) N++; if (N === 30 || N === 1 || Math.abs(k) === 12) return s5[1]();
  return { type: 'nombre', avant: '<i>n</i> =', ok: [N, 1], q: `Quel est le plus petit entier <i>n</i> ≥ 1 pour lequel (${t})<sup><i>n</i></sup> est un ${reel ? 'nombre <b>réel</b>' : '<b>imaginaire pur</b>'} ?`,
    aide: `Cherche l'argument θ, puis les conditions sur <i>n</i>θ.`, expl: `θ = ${pi(k, 12)} ; <i>n</i>θ doit valoir ${reel ? 'un multiple de π' : 'π/2 plus un multiple de π'}. Le plus petit est <i>n</i> = ${N}.`,
    verif: () => { for (let j = 1; j <= N; j++) { const a = j * Math.atan2(v[1], v[0]), ok = reel ? proche(Math.sin(a), 0) : proche(Math.cos(a), 0); if (ok !== (j === N)) return false; } return true; } }; },
() => { const r = ent(1, 5), cas = ent(0, 3), R = r ** 3, cible = [[R, 0], [-R, 0], [0, R], [0, -R]][cas], bonnes = [[0, 4, 8], [6, 2, 10], [1, 5, 9], [11, 3, 7]][cas];
  const h = r === 2 ? '' : rat(r, 2), ecrit = k => { const c = Math.cos(k * PI_ / 6), sn = Math.sin(k * PI_ / 6); if (k % 3 === 0) return Z(Math.round(r * c), Math.round(r * sn));
    const grand = Math.abs(c) > .7, re = grand ? h + rac(3) : rat(r, 2), im = (grand ? h : h + rac(3)) + i_; return `${c < 0 ? '−' : ''}${re} ${sn < 0 ? '−' : '+'} ${im}`; };
  const L = mel(bonnes).slice(0, 2), F = mel([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(k => !bonnes.includes(k))).slice(0, 2);
  return { ...multi([...L.map(k => [ecrit(k), true]), ...F.map(k => [ecrit(k), false])]), q: `Coche les racines cubiques de ${Zt(cible)}.`,
    aide: `Trois racines de même module, dont les arguments diffèrent de 2π/3. Élève au cube pour contrôler.`, expl: `Module ${r}, arguments ${bonnes.map(k => pi(k, 6)).join(', ')}.`,
    verif: () => L.every(k => eg(puiss(polaire(r, k * PI_ / 6), 3), cible)) && F.every(k => !eg(puiss(polaire(r, k * PI_ / 6), 3), cible)) }; },
() => { const nb = ent(3, 8), r = ent(2, 5), dec = un([0, 0, 1]), P = [...Array(nb).keys()].map(j => polaire(r, 2 * PI_ * j / nb + dec * PI_ / nb));
  return { type: 'cadrans', d: [{ n: '<i>n</i>', min: 2, max: 10, v: 2 }, { n: 'module', min: 1, max: 9, v: 1 }], ok: [nb, r], q: `Les points de la figure sont les racines <i>n</i>-ièmes d'un complexe <i>w</i>. Trouve <i>n</i> et le module des racines.${plan([{ t: 'cercle', o: [0, 0], r, tir: true }, { t: 'poly', p: P, c: 'bien' }, ...P.map(p => point(p, ''))])}`,
    aide: `Compte les sommets du polygone régulier et lis le rayon du cercle.`, expl: `Polygone régulier à ${nb} sommets sur le cercle de rayon ${r}.`, verif: () => P.every(p => eg(puiss(p, nb), puiss(P[0], nb)) && proche(mod(p), r)) }; },
() => { const r = ent(2, 3), nb = ent(3, 5), cas = ent(0, 3), R = r ** nb, k = [0, 12, 6, -6][cas], cible = polaire(R, k * PI_ / 12).map(v => Math.round(v)), K = k / nb + (k < 0 ? 24 / nb : 0);
  if (!Number.isInteger(k / nb)) return s5[4]();
  return { type: 'cadrans', d: [{ n: 'module', min: 1, max: 9, v: 1 }, { n: k_, min: 0, max: 23, v: k === 0 ? 1 : 0 }], ok: [r, K], live: v => `argument : ${pi(v[1], 12)}`, q: `On résout ${z_}<sup>${nb}</sup> = ${Zt(cible)}. Donne le module des solutions et le plus petit argument positif ou nul (${k_}π/12).`,
    aide: `|${z_}|<sup>${nb}</sup> = module du second membre ; ${nb} · arg ${z_} = son argument + 2<i>m</i>π.`, expl: `Module ${r}. Arguments : (${pi(k, 12)} + 2<i>m</i>π)/${nb}. Le plus petit positif ou nul est ${pi(K, 12)}.`,
    verif: () => { return eg(puiss(polaire(r, K * PI_ / 12), nb).map(v => v / R), cible.map(v => v / R)) && K >= 0 && K < 24 / nb; } }; },
() => { const nb = ent(3, 12);
  const L = mel([[`La somme des racines vaut 0`, true], [`Elles forment un polygone régulier inscrit dans le cercle de rayon 1`, true], [`Si ω est une racine, son conjugué en est une aussi`, true], [`Le produit de deux racines est encore une racine`, true], [`Elles sont toutes réelles`, false], [`−1 est l'une de ces racines`, nb % 2 === 0], [`La somme des racines vaut 1`, false], [`Il y en a ${nb + 1} distinctes`, false]]).slice(0, 4);
  if (L.every(e => e[1]) || L.every(e => !e[1])) return s5[5]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: L.map(e => ({ l: e[0], ok: e[1] ? 0 : 1 })), q: `On considère les ${nb} racines ${nb}-ièmes de l'unité (solutions de ${z_}<sup>${nb}</sup> = 1). Vrai ou faux ?`,
    aide: `Représente-les : ce sont les sommets d'un polygone régulier avec un sommet en 1.`, expl: `Vraies : ${L.filter(e => e[1]).map(e => e[0]).join(' ; ') || 'aucune'}.`,
    verif: () => { const P = [...Array(nb).keys()].map(j => polaire(1, 2 * PI_ * j / nb)), s = P.reduce(add, [0, 0]); return eg(s, [0, 0]) && P.some(p => eg(p, [-1, 0])) === (nb % 2 === 0) && P.every(p => eg(puiss(p, nb), [1, 0])); } }; },
() => { const nb = ent(3, 9), w = un(['8', '−1', i_, '1 + ' + i_, '−27', '16' + i_, '32', '−4']);
  return { type: 'ordre', lignes: [`Écrire ${w} sous forme trigonométrique : <i>r</i>, θ`, `Poser ${z_} = ρ(cos φ + ${i_} sin φ) et appliquer Moivre`, `Identifier : ρ<sup>${nb}</sup> = <i>r</i> et ${nb}φ = θ + 2<i>k</i>π`, `Obtenir ρ et φ pour <i>k</i> de 0 à ${nb - 1}`, `Écrire les ${nb} solutions`], q: `Ordonne la recherche des solutions de ${z_}<sup>${nb}</sup> = ${w}.`,
    aide: `On met d'abord le second membre sous forme trigonométrique.`, expl: `Il y a exactement ${nb} solutions, pour <i>k</i> = 0 à ${nb - 1}.`, verif: () => { const P = [...Array(nb).keys()].map(j => polaire(1, 2 * PI_ * j / nb)); return new Set(P.map(p => p.map(v => v.toFixed(5)).join())).size === nb; } }; },
() => { const L = mel([3, 4, 5, 6, 8]).slice(0, 4), nom = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 8: 'un octogone régulier' }, w = L.map(() => un(['1', '−1', i_, `−${i_}`, '64', '−64']));
  return { type: 'paires', L: L.map((k, j) => `Solutions de ${z_}<sup>${k}</sup> = ${w[j]}`), R: L.map(k => `${nom[k]}`), q: `Associe chaque équation au polygone dessiné par ses solutions.`, aide: `Une équation ${z_}<sup><i>n</i></sup> = <i>w</i> a <i>n</i> solutions.`,
    expl: L.map(k => `degré ${k} : ${nom[k]}`).join(' ; ') + '.', verif: () => new Set(L).size === 4 && L.every(k => eg(puiss(polaire(1, 2 * PI_ / k), k), [1, 0])) }; },
() => { const k = ent(2, 9), r = ent(2, 4), p = ent(2, 4), t = un([2, 3, 4, 6]);
  return { type: 'nombre', avant: `${k_} =`, ok: [((p * t + 11) % 24) - 11, 1], q: `${z_} = ${cis(r, ang(t))}. L'argument principal de ${z_}<sup>${p}</sup> s'écrit ${k_}π/12. Que vaut ${k_} ?`,
    aide: `Moivre : l'argument est multiplié par l'exposant. Puis ramène dans ]−π ; π].`, expl: `${p} · ${pi(t, 12)} = ${pi(p * t, 12)}, ${princ(p * t) === p * t ? `déjà dans ]−π ; π]` : `soit ${pi(princ(p * t), 12)}`}.`, verif: () => { const w = puiss(polaire(r, t * PI_ / 12), p); return proche(Math.atan2(w[1], w[0]), princ(p * t) * PI_ / 12) || proche(Math.abs(Math.atan2(w[1], w[0])), PI_); } }; },
() => { const cas = ent(0, 3), [c, sn] = un([['cos θ', 'sin θ'], ['cos α', 'sin α'], ['cos β', 'sin β']]), a = c.slice(4), C = `cos ${a}`, S = `sin ${a}`;
  const Q = [[`cos 2${a}`, `cos² ${a} − sin² ${a}`, [`cos² ${a} + sin² ${a}`, `2 ${S} ${C}`, `2 cos² ${a}`]], [`sin 2${a}`, `2 ${S} ${C}`, [`cos² ${a} − sin² ${a}`, `2 ${S}`, `sin² ${a} + cos² ${a}`]], [`cos 3${a}`, `cos³ ${a} − 3 ${C} sin² ${a}`, [`cos³ ${a} + 3 ${C} sin² ${a}`, `cos³ ${a} − sin³ ${a}`, `3 cos² ${a} ${S} − sin³ ${a}`]], [`sin 3${a}`, `3 cos² ${a} ${S} − sin³ ${a}`, [`3 cos² ${a} ${S} + sin³ ${a}`, `cos³ ${a} − 3 ${C} sin² ${a}`, `sin³ ${a} − cos³ ${a}`]]][cas];
  return { ...choix(Q[1], Q[2]), q: `En développant (${C} + ${i_} ${S})<sup>${cas < 2 ? 2 : 3}</sup> et avec la formule de Moivre, on obtient ${Q[0]} =`,
    aide: `Développe la puissance, remplace ${i_}² par −1, puis sépare partie réelle et partie imaginaire.`, expl: `${Q[0]} = ${Q[1]}.`,
    verif: () => [.3, 1.1, 2.5].every(t => { const w = puiss([Math.cos(t), Math.sin(t)], cas < 2 ? 2 : 3), v = cas % 2 ? w[1] : w[0], f = [Math.cos(t) ** 2 - Math.sin(t) ** 2, 2 * Math.sin(t) * Math.cos(t), Math.cos(t) ** 3 - 3 * Math.cos(t) * Math.sin(t) ** 2, 3 * Math.cos(t) ** 2 * Math.sin(t) - Math.sin(t) ** 3][cas]; return proche(v, f); }) }; }
];

/* ---------- 6. Complexes et géométrie ---------- */
const s6 = [
() => { const w = [ent(-2, 2), ent(-2, 2)], d = nz(-3, 3), M = add(w, d), q = un([['+90°', [0, 1]], ['−90°', [0, -1]], ['180°', [-1, 0]]]), R = add(w, mul(q[1], d));
  return { type: 'cadrans', d: [{ n: 'partie réelle', min: -6, max: 6, v: R[0] ? 0 : 1, axe: 'x' }, { n: 'partie imaginaire', min: -6, max: 6, v: R[1] ? 0 : 1, axe: 'y' }], ok: R, g: { points: [w, M], noms: [[w[0], w[1], 'Ω'], [M[0], M[1], 'M']] }, draw: (v, fin) => ({ points: fin ? [w, M, R] : [w, M], noms: [[w[0], w[1], 'Ω'], [M[0], M[1], 'M']], viseur: v }),
    q: `Place l'image de <i>M</i> (${Zt(M)}) par la rotation de centre Ω (${Zt(w)}) et d'angle ${q[0]}.`, aide: `${z_}′ − ω = <i>e</i><sup><i>i</i>α</sup> (${z_} − ω) : tourne le vecteur ΩM.`, expl: `${z_}′ = ${Zt(w)} + ${Zc(...q[1])} · ${Zc(...d)} = ${Zt(R)}.`, verif: () => proche(mod(sub(R, w)), mod(d)) && eg(sub(R, w), mul(d, q[1])) }; },
() => { const w = nz(-3, 3), k = un([2, 3, -1, -2]), M = nz(-4, 4), R = add(w, mul([k, 0], sub(M, w))), bon = Zt(R);
  if (eg(M, w)) return s6[1]();
  return { ...choix(bon, distincts(bon, mel([Zt(mul([k, 0], M)), Zt(add(M, mul([k, 0], sub(M, w)))), Zt(add(mul([k, 0], M), w)), Zt(sub(w, mul([k, 0], sub(M, w)))), Zt(add(R, [1, -1]))]), 3)), q: `Quelle est l'affixe de l'image de ${Zt(M)} par l'homothétie de centre ω = ${Zt(w)} et de rapport ${n(k)} ?`,
    aide: `${z_}′ − ω = <i>k</i> (${z_} − ω).`, expl: `${z_}′ = ${Zt(w)}${sg(k)} · ${Zc(...sub(M, w))} = ${bon}.`, verif: () => eg(div(sub(R, w), sub(M, w)), [k, 0]) }; },
() => { const b = nz(-4, 4), k = ent(2, 5), E = [[`${z_}′ = ${z_}${plus(...b)}`, 'translation'], [`${z_}′ = ${i_}${z_} + ${Zc(...b)}`, 'rotation d’un quart de tour'], [`${z_}′ = ${k}${z_} + ${Zc(...b)}`, 'homothétie'], [`${z_}′ = ${zb} + ${Zc(...b)}`, 'n’est pas une similitude directe'], [`${z_}′ = (1 + ${i_})${z_} + ${Zc(...b)}`, `similitude de rapport ${rac(2)} et d’angle π/4`], [`${z_}′ = −${z_} + ${Zc(...b)}`, 'symétrie centrale']], L = mel(E).slice(0, 4);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `Identifie chaque transformation.`, aide: `${z_}′ = <i>a</i>${z_} + <i>b</i> : rapport |<i>a</i>|, angle arg <i>a</i>.`, expl: L.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => new Set(L.map(e => e[1])).size === 4 && proche(mod([1, 1]), Math.SQRT2) && proche(Math.atan2(1, 1), PI_ / 4) }; },
() => { const w = [ent(-4, 4), ent(-4, 4)], a = un([[0, 1], [0, -1], [2, 0], [-1, 0], [1, 1], [1, -1]]), b = sub(w, mul(a, w));
  return { type: 'cadrans', d: [{ n: 'partie réelle', min: -5, max: 5, v: w[0] ? 0 : 1 }, { n: 'partie imaginaire', min: -5, max: 5, v: w[1] ? 0 : 1 }], ok: w, q: `Quel est le point fixe (le centre) de la transformation ${z_}′ = ${a[0] === 0 && a[1] === 1 ? i_ : a[0] === 0 && a[1] === -1 ? '−' + i_ : a[0] === -1 && !a[1] ? '−' : Zc(...a)}${z_}${plus(...b)} ?`,
    aide: `Un point fixe vérifie ω = <i>a</i>ω + <i>b</i>.`, expl: `ω = <i>b</i>/(1 − <i>a</i>) = ${Zt(w)}.`, verif: () => eg(div(b, sub([1, 0], a)), w) }; },
() => { const cas = ent(0, 3), A = [ent(-3, 3), ent(-3, 3)], u = nz(-3, 3), Q = [['rectangle et isocèle en <i>A</i>', [0, un([1, -1])]], ['équilatéral', null], ['rectangle en <i>A</i> non isocèle', [0, un([2, 3, -2, -3])]], ['aplati (points alignés)', [un([2, 3, -1, -2]), 0]]][cas];
  const txt = cas === 1 ? `<i>e</i><sup><i>i</i>π/3</sup>` : Zt(Q[1]);
  return { ...choix(Q[0], distincts(Q[0], ['rectangle et isocèle en <i>A</i>', 'équilatéral', 'rectangle en <i>A</i> non isocèle', 'aplati (points alignés)'], 3)), q: `<i>A</i>, <i>B</i>, <i>C</i> d'affixes <i>a</i>, <i>b</i>, <i>c</i> (<i>a</i> = ${Zt(A)}, <i>b</i> = ${Zt(add(A, u))}) vérifient ${fr('<i>c</i> − <i>a</i>', '<i>b</i> − <i>a</i>')} = ${txt}. Le triangle <i>ABC</i> est…`,
    aide: `|<i>q</i>| = <i>AC</i>/<i>AB</i> et arg <i>q</i> est l'angle en <i>A</i>.`, expl: cas === 1 ? `<i>AC</i> = <i>AB</i> et angle de 60° : équilatéral.` : `<i>q</i> = ${txt} : ${Q[0]}.`,
    verif: () => { const qq = cas === 1 ? polaire(1, PI_ / 3) : Q[1], B = add(A, u), C = add(A, mul(qq, u)), l = [mod(sub(B, A)), mod(sub(C, A)), mod(sub(C, B))], ali = proche(Math.abs(qq[1]), 0), rect = proche(l[0] ** 2 + l[1] ** 2, l[2] ** 2), iso = proche(l[0], l[1]); return Q[0] === (ali ? 'aplati (points alignés)' : rect ? (iso ? 'rectangle et isocèle en <i>A</i>' : 'rectangle en <i>A</i> non isocèle') : (iso && proche(l[0], l[2]) ? 'équilatéral' : '')); } }; },
() => { const A = [ent(-4, 4), ent(-4, 4)], u = nz(-4, 4), B = add(A, u), D = add(A, mul([0, 1], u)), C = add(B, mul([0, 1], u)), I = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], quoi = un([['partie réelle de <i>c</i>', C[0]], ['partie imaginaire de <i>c</i>', C[1]], ['partie réelle de <i>d</i>', D[0]], ['partie imaginaire de <i>d</i>', D[1]]]);
  return { type: 'nombre', avant: '=', ok: [quoi[1], 1], q: `<i>ABCD</i> est un carré parcouru dans le sens trigonométrique, avec <i>a</i> = ${Zt(A)} et <i>b</i> = ${Zt(B)}. Quelle est la ${quoi[0]} ?`,
    aide: `<i>D</i> est l'image de <i>B</i> par la rotation de centre <i>A</i> et d'angle 90°.`, expl: `<i>d</i> = <i>a</i> + ${i_}(<i>b</i> − <i>a</i>) = ${Zt(D)} et <i>c</i> = <i>b</i> + (<i>d</i> − <i>a</i>) = ${Zt(C)}.`, verif: () => { const l = [mod(sub(B, A)), mod(sub(C, B)), mod(sub(D, C)), mod(sub(A, D))]; return l.every(v => proche(v, l[0])) && proche(mod(sub(C, A)), mod(sub(D, B))) && proche(2 * I[0], B[0] + D[0]) && sub(B, A)[0] * sub(D, A)[1] - sub(B, A)[1] * sub(D, A)[0] > 0; } }; },
() => { const A = [ent(-2, 2), ent(-2, 2)], u = nz(-3, 3), B = add(A, u), L = mel([['alignés', [un([2, 3, -1, -2]), 0]], ['AB ⊥ AC', [0, un([1, 2, -1, -2])]], ['ni l’un ni l’autre', [sauf(-3, 3, 0), sauf(-3, 3, 0)]]]).map(([k, q]) => ({ k, C: add(A, mul(q, u)) })), T = ['alignés', 'AB ⊥ AC', 'ni l’un ni l’autre'];
  return { type: 'bascule', opts: T, rows: L.map(e => ({ l: `<i>c</i> = ${Zt(e.C)}`, ok: T.indexOf(e.k) })), q: `<i>a</i> = ${Zt(A)}, <i>b</i> = ${Zt(B)}. Pour chaque <i>c</i>, que peut-on dire de <i>A</i>, <i>B</i>, <i>C</i> ?`,
    aide: `Étudie <i>q</i> = (<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>) : réel ? imaginaire pur ?`, expl: L.map(e => `${Zt(e.C)} : <i>q</i> = ${Zt(div(sub(e.C, A), u).map(v => Math.round(v * 1e6) / 1e6))}`).join(' ; ') + '.',
    verif: () => L.every(e => { const v = sub(e.C, A), cr = u[0] * v[1] - u[1] * v[0], d = u[0] * v[0] + u[1] * v[1]; return e.k === (cr === 0 ? 'alignés' : d === 0 ? 'AB ⊥ AC' : 'ni l’un ni l’autre'); }) }; },
() => { const w = nz(-5, 5), al = un(['π/3', 'π/4', 'π/6', 'π/2', '2π/3', '−π/4', '−π/3']);
  return { type: 'ordre', lignes: [`Soustraire le centre : ${z_} − ω = ${z_} − ${Zc(...w)}`, `Multiplier par <i>e</i><sup><i>i</i>α</sup> avec α = ${al}`, `Ajouter le centre ω = ${Zt(w)}`, `On obtient l'affixe ${z_}′ de l'image`], q: `Ordonne les étapes de la rotation de centre ω = ${Zt(w)} et d'angle ${al}.`,
    aide: `On ramène le centre à l'origine, on tourne, puis on revient.`, expl: `${z_}′ = ω + <i>e</i><sup><i>i</i>α</sup>(${z_} − ω).`, verif: () => { const M = [2, 7], r = polaire(1, .7), R = add(w, mul(r, sub(M, w))); return proche(mod(sub(R, w)), mod(sub(M, w))); } }; },
() => { const k = ent(2, 5);
  const L = [...mel([[`Si <i>q</i> est un réel, les points sont alignés`, true], [`Si <i>q</i> = ±${i_}, <i>ABC</i> est rectangle isocèle en <i>A</i>`, true], [`Si |<i>q</i>| = 1, alors <i>AB</i> = <i>AC</i>`, true], [`Si <i>q</i> = ${k}${i_}, l'angle en <i>A</i> est droit`, true]]).slice(0, 2), ...mel([[`Si <i>q</i> = ${k}, <i>A</i> est le milieu de [<i>BC</i>]`, false], [`Si |<i>q</i>| = 1, le triangle est toujours équilatéral`, false], [`Si <i>q</i> est imaginaire pur, les points sont alignés`, false], [`Si <i>q</i> = ${k}${i_}, <i>AB</i> = ${k} <i>AC</i>`, false]]).slice(0, 2)];
  return { ...multi(L), q: `On pose <i>q</i> = ${fr('<i>c</i> − <i>a</i>', '<i>b</i> − <i>a</i>')} (trois points distincts). Coche ce qui est vrai.`, aide: `|<i>q</i>| = <i>AC</i>/<i>AB</i> et arg <i>q</i> est l'angle orienté entre <i>AB</i> et <i>AC</i>.`,
    expl: `Vraies : ${L.filter(e => e[1]).map(e => e[0]).join(' ; ')}.`, verif: () => { const A = [0, 0], B = [1, 0], C = [k, 0], D = [0, k]; return !eg(A, [(B[0] + C[0]) / 2, 0]) && proche(mod(D), k * mod(B)) && L.filter(e => e[1]).length === 2; } }; },
() => { const A = [ent(-3, 3), ent(-3, 3)], u = [un([1, 2]) * un([1, -1]), sauf(-3, 3, 0)], k = un([2, 3, -1, -2]), B = add(A, u), C = add(A, [k * u[0], k * u[1]]);
  return { type: 'nombre', avant: `${m_} =`, ok: [C[1], 1], q: `<i>a</i> = ${Zt(A)}, <i>b</i> = ${Zt(B)} et <i>c</i> = ${C[0] ? n(C[0]) + ' + ' : ''}${m_}${i_}. Pour quel réel ${m_} les trois points sont-ils alignés ?`,
    aide: `(<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>) doit être réel.`, expl: `<i>b</i> − <i>a</i> = ${Zt(u)} et <i>c</i> − <i>a</i> = ${k === -1 ? '−' : n(k)}(<i>b</i> − <i>a</i>) d'après la partie réelle, donc ${m_} = ${n(C[1])}.`, verif: () => proche(div(sub(C, A), sub(B, A))[1], 0) }; }
];

const SECTEURS = [
  { nom: 'La Barque', but: 'Forme algébrique', q: s1, idees: ['produit', 'quotient', 'puissances de i', 'somme de puissances', 'réel', 'imaginaire pur', 'conjugué', 'méthode', 'équation', 'nature'],
    recit: `Moussaillon ! Moi, c'est Boussole. Les pirates d'une île qui n'existe pas sur les cartes réelles ont caché leur butin parmi les nombres imaginaires. Commence par apprendre leur langue.`,
    memo: `${i_}² = −1. Conjugué de <i>a</i> + <i>bi</i> : <i>a</i> − <i>bi</i>.<br>Quotient : multiplier numérateur et dénominateur par le conjugué du dénominateur.`, fin: `Tu rames entre réels et imaginaires. La rose des vents devient un plan.` },
  { nom: 'La Rose des vents', but: 'Le plan de Gauss', q: s2, idees: ['symétries', 'module', 'cercle', 'médiatrice', 'transformations', 'extremum', 'disque', 'propriétés', 'encadrement', 'méthode'],
    recit: `Chaque nombre est désormais un point de la carte. Sa distance à l'origine, c'est son module.`,
    memo: `|<i>a</i> + <i>bi</i>| = ${rac('<i>a</i>² + <i>b</i>²')}.<br>|${z_} − <i>c</i>| = <i>r</i> : cercle. |${z_} − <i>a</i>| = |${z_} − <i>b</i>| : médiatrice.`, fin: `La carte imaginaire n'a plus de secret. Le palmier cache des racines.` },
  { nom: 'Le Palmier', but: 'Racines et équations', q: s3, idees: ['racine carrée', 'discriminant négatif', 'autre solution', 'cubique', 'construire', 'méthode', 'vrai ou faux', 'carrés', 'coefficients', 'paramètre'],
    recit: `Sous le palmier, des racines s'enfoncent dans l'imaginaire. Là-bas, toute équation du second degré a ses solutions.`,
    memo: `Δ &lt; 0 (coefficients réels) : deux solutions conjuguées.<br>Coefficients complexes : δ² = Δ, puis (−<i>b</i> ± δ)/(2<i>a</i>).`, fin: `Aucune équation ne te résiste. Le pont de corde tourne sur lui-même.` },
  { nom: 'Le Pont de corde', but: 'Forme trigonométrique', q: s4, idees: ['forme', 'arguments', 'produit et quotient', 'module', 'signe', 'partie réelle', 'à 2π près', 'méthode', 'symétries', 'lecture'],
    recit: `Sur ce pont, on ne se déplace plus en coordonnées : on donne une longueur et un angle.`,
    memo: `${z_} = <i>r</i>(cos θ + ${i_} sin θ) = <i>re</i><sup><i>i</i>θ</sup>, argument principal dans ]−π ; π].<br>Produit : modules multipliés, arguments additionnés.`, fin: `Les angles t'obéissent. La grotte aux échos répète chaque tour.` },
  { nom: 'La Grotte', but: 'Moivre et racines', q: s5, idees: ['puissance', 'exposant minimal', 'racines cubiques', 'polygone', 'résolution', 'unité', 'méthode', 'polygones', 'argument', 'identités'],
    recit: `La grotte renvoie chaque son plusieurs fois : les racines n-ièmes forment un polygone régulier autour de toi.`,
    memo: `Moivre : (<i>re</i><sup><i>i</i>θ</sup>)<sup><i>n</i></sup> = <i>r</i><sup><i>n</i></sup><i>e</i><sup><i>in</i>θ</sup>.<br>Un complexe non nul a <i>n</i> racines <i>n</i>-ièmes, arguments (θ + 2<i>k</i>π)/<i>n</i>.`, fin: `Les échos se rangent en étoile. Au centre, le coffre.` },
  { nom: 'Le Coffre', but: 'Complexes et géométrie', q: s6, idees: ['rotation', 'homothétie', 'identification', 'point fixe', 'triangle', 'carré', 'alignement', 'méthode', 'quotient', 'alignement paramétré'], boss: true,
    recit: `Le coffre a une serrure tournante : il faut tourner, agrandir et aligner des points comme un capitaine géomètre.`,
    memo: `Rotation : ${z_}′ − ω = <i>e</i><sup><i>i</i>α</sup>(${z_} − ω).<br><i>q</i> = (<i>c</i> − <i>a</i>)/(<i>b</i> − <i>a</i>) : réel ⇔ alignés ; imaginaire pur ⇔ angle droit.`, fin: `La serrure claque : le butin imaginaire devient bien réel. Tu es le meilleur pirate des complexes !` }
];
const API = { code: '6SUAA7', titre: "L'Île imaginaire", sujet: 'Nombres complexes, 6e (6 périodes)', accroche: `Sur une île qu'aucune carte réelle ne montre, le butin est caché parmi les nombres complexes. Tourne, agrandis, résous : Boussole t'ouvre la voie.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
