/* 5SUAA3 : asymptotes, limites et continuité (6 périodes). verif() refait le calcul par un autre chemin. */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const { ent, un, mel, sauf, X, FX, F, PI, MI, n, sg, par, fr, rat, rac, pt, P, val, fac, ensemble, bloc, choix, multi, valeurs, vignette, distincts, arr, comb } = O;
const S2 = '<sup>2</sup>', S3 = '<sup>3</sup>', Y = '<i>y</i>', A = '<i>a</i>', EP = '<i>ε</i>', DE = '<i>δ</i>';
const lim = (a, e, cote = '') => `lim<sub>${X}→${typeof a === 'number' ? n(a) : a}${cote}</sub> ${e}`;
const proche = (u, v, t = 1e-4) => Math.abs(u - v) < t;
const fini = y => isFinite(y) && !isNaN(y);
const dec = a => a ? `(${X}${sg(-a)})` : X;
const moins = a => a ? `${X}${sg(-a)}` : X;
const inf = s => s > 0 ? PI : MI;
const signeInf = y => y > 1e3 ? PI : y < -1e3 ? MI : '?';
/* a est-il adhérent à l'ensemble défini par le test d ? */
const adh = (d, a) => [0, 1e-3, -1e-3, 1e-6, -1e-6].some(h => d(a + h)) && (d(a) || d(a + 1e-6) || d(a - 1e-6));
const deux = (a, b) => { const u = ent(a, b); return [u, sauf(u + 2, b + 6)]; };

/* ---------- 1. Domaine et points adhérents ---------- */
/* fonctions dont le domaine a des bords en u < v */
const FORMES = [
  (u, v) => ({ h: fr(rac(moins(u)), moins(v)), d: x => x >= u && x !== v, adh: [false, true, true, true, true], bords: [v] }),
  (u, v) => ({ h: fr(1, rac(`(${moins(u)})(${n(v)} − ${X})`)), d: x => (x - u) * (v - x) > 0, adh: [false, true, true, true, false], bords: [u, v] }),
  (u, v) => ({ h: `${fr(1, rac(moins(u)))} + ${rac(`${n(v)} − ${X}`)}`, d: x => x > u && x <= v, adh: [false, true, true, true, false], bords: [u] }),
  (u, v) => ({ h: rac(`(${moins(u)})(${moins(v)})`), d: x => (x - u) * (x - v) >= 0, adh: [true, true, false, true, true], bords: [] }),
  (u, v) => ({ h: fr(1, rac(`(${moins(u)})(${moins(v)})`)), d: x => (x - u) * (x - v) > 0, adh: [true, true, false, true, true], bords: [u, v] }),
  (u, v) => ({ h: fr(moins(u + 1), `(${moins(u)})(${moins(v)})`), d: x => x !== u && x !== v, adh: [true, true, true, true, true], bords: [u, v] }),
  (u, v) => ({ h: fr(rac(`${n(v)} − ${X}`), moins(u)), d: x => x <= v && x !== u, adh: [true, true, true, true, false], bords: [u] }),
  (u, v) => ({ h: fr(rac(`${n(v)} − ${X}`), rac(moins(u))), d: x => x > u && x <= v, adh: [false, true, true, true, false], bords: [u] })
];
const s1 = [
() => { const [u, v] = deux(-7, 0), f = un(FORMES)(u, v);
  return { type: 'zones', pts: [u, v], ok: f.adh, q: `Colorie l'ensemble des réels <b>adhérents au domaine</b> de${bloc(`${FX} = ${f.h}`)}`,
    aide: `Cherche d'abord le domaine. Puis ajoute les réels situés « au bord » : tout voisinage contient des points du domaine.`,
    expl: `Adhérence du domaine : ${ensemble([u, v], f.adh)}.`, verif: () => [u - 1, u, (u + v) / 2, v, v + 1].every((x, i) => f.adh[i] === adh(f.d, x)) }; },
() => { const [u, v] = deux(-6, 0), f = un(FORMES)(u, v), R = ['dans le domaine', 'adhérent seulement', 'non adhérent'];
  const cls = x => f.d(x) ? 0 : adh(f.d, x) ? 1 : 2, xs = mel([u, v, u - ent(1, 3), v + ent(1, 3), Math.floor((u + v) / 2)]).slice(0, 4).sort((a, b) => a - b);
  if (new Set(xs.map(cls)).size < 2 || !xs.includes(u)) return s1[1]();
  return { type: 'bascule', opts: R, rows: xs.map(x => ({ l: `${X} = ${n(x)}`, ok: cls(x) })), q: `Classe chaque réel par rapport au domaine de${bloc(`${FX} = ${f.h}`)}« Adhérent seulement » : adhérent au domaine sans lui appartenir.`,
    aide: `Teste d'abord si ${F}(${X}) existe. Sinon, demande-toi si on peut s'en approcher autant qu'on veut en restant dans le domaine.`,
    expl: xs.map(x => `${n(x)} : ${R[cls(x)]}`).join(' ; ') + '.', verif: () => xs.every(x => cls(x) === (fini(x) && f.d(x) ? 0 : f.d(x + 1e-7) || f.d(x - 1e-7) ? 1 : 2)) }; },
() => { const u = ent(-7, -1), v = u + ent(2, 4), w = v + ent(2, 4), z = w + ent(1, 3), c = ent(0, 2);
  const D = [`]${n(u)} ; ${n(v)}[ ∪ ]${n(v)} ; ${n(w)}] ∪ {${n(z)}}`, `[${n(u)} ; ${n(v)}[ ∪ {${n(w)}} ∪ ]${n(z)} ; ${PI}[`, `]${MI} ; ${n(u)}[ ∪ {${n(v)}} ∪ ]${n(w)} ; ${n(z)}[`][c];
  const bon = [`[${n(u)} ; ${n(w)}] ∪ {${n(z)}}`, `[${n(u)} ; ${n(v)}] ∪ {${n(w)}} ∪ [${n(z)} ; ${PI}[`, `]${MI} ; ${n(u)}] ∪ {${n(v)}} ∪ [${n(w)} ; ${n(z)}]`][c];
  const faux = [[`[${n(u)} ; ${n(w)}]`, `[${n(u)} ; ${n(v)}[ ∪ ]${n(v)} ; ${n(w)}] ∪ {${n(z)}}`, `[${n(u)} ; ${n(z)}]`], [`[${n(u)} ; ${n(v)}] ∪ [${n(z)} ; ${PI}[`, `[${n(u)} ; ${n(v)}[ ∪ {${n(w)}} ∪ [${n(z)} ; ${PI}[`, `[${n(u)} ; ${PI}[`], [`]${MI} ; ${n(u)}] ∪ [${n(w)} ; ${n(z)}]`, `]${MI} ; ${n(u)}[ ∪ {${n(v)}} ∪ ]${n(w)} ; ${n(z)}[`, `]${MI} ; ${n(z)}]`]][c];
  return { ...choix(bon, faux), q: `Soit <i>D</i> = ${D}. Quelle est l'<b>adhérence</b> de <i>D</i> (l'ensemble des réels adhérents à <i>D</i>) ?`,
    aide: `Tout point de <i>D</i> est adhérent à <i>D</i>, même isolé. Ajoute ensuite les extrémités manquantes des intervalles.`,
    expl: `On ferme les intervalles et on garde les points isolés : ${bon}.`, verif: () => { const d = [x => (x > u && x < v) || (x > v && x <= w) || x === z, x => (x >= u && x < v) || x === w || x > z, x => x < u || x === v || (x > w && x < z)][c], g = [x => (x >= u && x <= w) || x === z, x => (x >= u && x <= v) || x === w || x >= z, x => x <= u || x === v || (x >= w && x <= z)][c]; for (let x = u - 2; x <= z + 2; x += .5) if (adh(d, x) !== g(x)) return false; return true; } }; },
() => { const a = ent(1, 9), s = un([1, -1]), c = ent(0, 1), k = s * a, h = c ? rac(`${X}${S2}(${moins(k)})`) : rac(`(${moins(-a)})${S2}(${moins(a)})`), p = c ? 0 : -a, q = c ? k : a;
  const D = `{${n(p)}} ∪ [${n(q)} ; ${PI}[`;
  if (c && k < 0) return s1[3]();
  const V = [[`dom ${F} = ${D}`, true], [`dom ${F} = [${n(q)} ; ${PI}[`, false], [`${n(p)} est adhérent à dom ${F}`, true], [`chercher ${lim(p, FX)} a un sens`, false], [`${F}(${n(p)}) = 0`, true], [`${n(p)} est un point isolé du domaine`, true], [`${n((p + q) / 2)} est adhérent à dom ${F}`, false], [`chercher ${lim(q, FX)} a un sens`, true]];
  let l; do l = mel(V).slice(0, 5); while (l.filter(e => e[1]).length < 2 || l.every(e => e[1]));
  return { ...multi(l), q: `Attention au piège.${bloc(`${FX} = ${h}`)}Coche tout ce qui est vrai.`,
    aide: `Sous la racine, un carré est toujours positif ou nul : il peut annuler le radicande à lui seul.`,
    expl: `dom ${F} = ${D}. Le point ${n(p)} est isolé : aucun autre point du domaine n'en est proche, la limite n'y a pas de sens.`,
    verif: () => { const d = x => (c ? x * x * (x - k) : (x + a) ** 2 * (x - a)) >= 0; return d(p) && !d(p + 1e-3) && !d(p - 1e-3) && d(q + 1e-3); } }; },
() => { const u = ent(2, 9), c = ent(0, 2), m = ent(1, u - 1), p = sauf(-8, 8, 0);
  const h = [rac(`${moins(p)}`), rac(`${X}${S2} − ${u * u}`), rac(`(${moins(p)})(${moins(p + 2 * u)})`)][c], x0 = [p - ent(1, 9), m * un([1, -1]), p + u + un([1, -1]) * (u - m)][c], r = [p - x0, u - Math.abs(x0), Math.min(x0 - p, p + 2 * u - x0)][c];
  return { type: 'nombre', avant: '<i>r</i> =', ok: [r, 1], q: `${FX} = ${h}. Quel est le <b>plus grand</b> rayon <i>r</i> tel que le voisinage ]${n(x0)} − <i>r</i> ; ${n(x0)} + <i>r</i>[ ne contienne aucun point du domaine ?`,
    aide: `Cherche le domaine, puis la distance entre ${n(x0)} et le point du domaine le plus proche.`,
    expl: `${n(x0)} n'est pas adhérent au domaine. La distance au domaine vaut ${n(r)}.`,
    verif: () => { const d = [x => x >= p, x => x * x >= u * u, x => (x - p) * (x - p - 2 * u) >= 0][c]; for (let i = 0; i < 500; i++) { const x = x0 - r + 2 * r * (i + .5) / 500; if (d(x)) return false; } return d(x0 - r) || d(x0 + r); } }; },
() => { const m = ent(2, 9), c = ent(0, 3), z = sauf(1 - m, m - 1);
  const h = [fr(1, rac(`${m * m} − ${X}${S2}`)), fr(rac(`${m * m} − ${X}${S2}`), moins(z)), fr(1, `${z ? `(${moins(z)})` : X}${rac(`${m * m} − ${X}${S2}`)}`), fr(moins(z), `${X}${S2} − ${m * m}`)][c];
  const ans = [2, 1, 3, 2][c], d = [x => m * m - x * x > 0, x => m * m - x * x >= 0 && x !== z, x => m * m - x * x > 0 && x !== z, x => x * x !== m * m][c];
  return { type: 'nombre', ok: [ans, 1], avant: 'nombre :', q: `${FX} = ${h}. Combien de réels sont adhérents au domaine <b>sans lui appartenir</b> ?`,
    aide: `Détermine le domaine, puis liste les « trous » et les bords manquants.`, expl: `Ce sont ${[`les deux bornes −${m} et ${m}`, `le seul réel ${n(z)}`, `−${m}, ${n(z)} et ${m}`, `les deux réels −${m} et ${m}`][c]} : ${ans}.`,
    verif: () => [-m, m, z].filter(x => !d(x) && (d(x + 1e-6) || d(x - 1e-6))).length === ans }; },
() => { const p = un([2, 3, 4, 5]), c = sauf(-4, 4, 0), r = ent(1, 4), q = -p * c, e = p * r;
  return { type: 'cadrans', d: [{ n: 'centre', min: -6, max: 6, v: 0 }, { n: 'rayon', min: 0, max: 6, v: 0 }], ok: [c, r], live: v => `]${n(v[0] - v[1])} ; ${n(v[0] + v[1])}[`,
    q: `L'ensemble des réels tels que |${p}${X}${sg(q)}| &lt; ${e} est un voisinage d'un réel. Règle son centre et son rayon.`,
    aide: `Mets ${p} en évidence dans la valeur absolue : |${X} − ${A}| est la distance entre ${X} et ${A}.`, expl: `${p}|${moins(c)}| &lt; ${e} ⇔ |${moins(c)}| &lt; ${r} : centre ${n(c)}, rayon ${r}.`,
    verif: () => [c - r + .01, c, c + r - .01].every(x => Math.abs(p * x + q) < e) && [c - r - .01, c + r + .01].every(x => Math.abs(p * x + q) > e) }; },
() => { const L = mel([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]).slice(0, 4), [a, b, c, d] = L;
  const S = [[fr(1, `(${moins(a)})(${moins(b)})`), [a, b]], [fr(rac(moins(c)), moins(d)), d > c ? [d] : []], [fr(1, rac(moins(c))), [c]], [rac(moins(a)), []], [fr(moins(d), `(${moins(d)})(${moins(c)})`), [c, d]], [fr(1, rac(`(${moins(a)})${S2}`)), [a]]];
  const sol = l => l.length ? `{${[...l].sort((x, y) => x - y).map(n).join(' ; ')}}` : '∅';
  let l; do l = mel(S).slice(0, 3); while (new Set(l.map(e => sol(e[1]))).size < 3);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => sol(e[1])), q: `Relie chaque expression à l'ensemble des réels <b>adhérents à son domaine sans lui appartenir</b>.`,
    aide: `Ni la simplification, ni la forme de l'expression ne changent le domaine : on le cherche sur l'expression donnée.`, expl: l.map(e => `${e[0]} : ${sol(e[1])}`).join(' ; ') + '.',
    verif: () => new Set(l.map(e => sol(e[1]))).size === 3 }; },
() => { const V = [[`Tout point du domaine est adhérent au domaine`, 1], [`Tout réel adhérent au domaine appartient au domaine`, 0], [`Un réel hors du domaine peut lui être adhérent`, 1], [`Si ${A} est adhérent à <i>D</i>, alors tout voisinage de ${A} contient une infinité de points de <i>D</i>`, 0], [`Si ${A} n'est pas adhérent à <i>D</i>, il existe un voisinage de ${A} sans aucun point de <i>D</i>`, 1], [`Si <i>D</i> = ]0 ; 1[, alors 0 et 1 sont adhérents à <i>D</i>`, 1], [`Aucun entier n'est adhérent à ℝ \\ ℤ`, 0], [`Tout réel est adhérent à l'ensemble des rationnels ℚ`, 1], [`Si <i>D</i> = {1/<i>n</i> : <i>n</i> ∈ ℕ<sub>0</sub>}, alors 0 est adhérent à <i>D</i>`, 1], [`Si <i>D</i> = ℕ, alors 0,5 est adhérent à <i>D</i>`, 0], [`Si <i>D</i> = ℝ<sub>0</sub>, l'adhérence de <i>D</i> est ℝ`, 1], [`Si ${A} ∈ <i>D</i>, on peut toujours chercher la limite de ${F} en ${A}`, 0]];
  let l; do l = mel(V).slice(0, 3); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['faux', 'vrai'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Vrai ou faux ? Une seule exception suffit pour rendre une phrase fausse.`,
    aide: `Reviens à la définition : ∀<i>r</i> &gt; 0, ∃${X} ∈ <i>D</i> : |${X} − ${A}| &lt; <i>r</i>. Teste sur un point isolé ou sur une borne.`,
    expl: `Un point isolé est adhérent mais son voisinage ne contient que lui ; une borne exclue est adhérente sans appartenir à l'ensemble.`, verif: () => l.length === 3 && l.every(e => V.includes(e)) }; },
() => { const k = ent(2, 7), c = ent(0, 3), t = ent(2, 5);
  const fg = [`${F}(${X}) = ${rac(X)} et <i>g</i>(${X}) = ${k * k} − ${X}${S2}`, `${F}(${X}) = ${fr(1, rac(X))} et <i>g</i>(${X}) = ${X}${S2} − ${k * k}`, `${F}(${X}) = ${fr(1, moins(t))} et <i>g</i>(${X}) = ${rac(moins(k))}`, `${F}(${X}) = ${rac(moins(t))} et <i>g</i>(${X}) = ${fr(1, X)}`][c];
  const bon = [`[−${k} ; ${k}]`, `]${MI} ; −${k}] ∪ [${k} ; ${PI}[`, `[${k} ; ${PI}[`, `[0 ; ${rat(1, t)}]`][c];
  const faux = [[`]−${k} ; ${k}[`, `[0 ; ${k}]`, `ℝ`], [`]${MI} ; −${k}[ ∪ ]${k} ; ${PI}[`, `[${k} ; ${PI}[`, `ℝ`], [`]${k} ; ${PI}[`, `[${k} ; ${n(k + t * t)}[ ∪ ]${n(k + t * t)} ; ${PI}[`, `[0 ; ${PI}[`], [`]0 ; ${rat(1, t)}]`, `[${n(t)} ; ${PI}[`, `[${rat(1, t)} ; ${PI}[`]][c];
  return { ...choix(bon, faux), q: `${fg}. Quelle est l'<b>adhérence</b> du domaine de ${F} ∘ <i>g</i> ?`,
    aide: `dom(${F} ∘ <i>g</i>) : les ${X} de dom <i>g</i> tels que <i>g</i>(${X}) ∈ dom ${F}. Ferme ensuite l'ensemble.`, expl: `L'adhérence est ${bon}.`,
    verif: () => { const d = [x => k * k - x * x >= 0, x => x * x - k * k > 0, x => x >= k && Math.sqrt(x - k) !== t, x => x !== 0 && 1 / x >= t][c]; const tests = [[-k, 0, k], [-k, k], [k, k + t * t], [0, 1 / t]][c]; return tests.every(x => adh(d, x) || (c === 3 && x === 0)); } }; }
];

/* ---------- 2. Définitions et lecture de limites ---------- */
/* fonction affine par morceaux : u + p(x−a) avant a, w + q(x−a) après */
const saut = () => { const a = ent(-2, 2), u = ent(-3, 3), w = sauf(-3, 3, u), h = un([u, w, sauf(-3, 3, u, w)]), p = un([-1, 1, .5]), q = un([-1, 1, -.5]);
  return { a, u, w, h, f: x => x < a ? u + p * (x - a) : x > a ? w + q * (x - a) : h, g: { courbes: [{ f: x => u + p * (x - a), a }, { f: x => w + q * (x - a), de: a }], trous: [u, w].filter(y => y !== h).map(y => [a, y]), points: [[a, h]] } }; };
const s2 = [
() => { const S = saut(), { a, u, w, f } = S, c = ent(0, 3), k = ent(1, 4);
  const T = [[`${lim(0, `${F}(${n(a)} − ${X}${S2})`)}`, u, x => f(a - x * x), 0], [`${lim(0, `${F}(${n(a)} + ${X}${S2})`)}`, w, x => f(a + x * x), 0], [lim(a, `${F}(${n(2 * a)} − ${X})`, '⁻'), w, x => f(2 * a - x), a - 1e-7], [`${lim(0, `${F}(${a ? n(a) + ' − ' : '−'}${X})`, '⁺')} + ${k} ${F}(${n(a)})`, u + k * S.h, x => f(a - x) + k * f(a), 1e-7]][c];
  return { type: 'nombre', avant: 'valeur :', ok: [T[1], 1], g: S.g, q: `Voici le graphique de ${F}. Calcule${bloc(T[0])}`,
    aide: `Pose <i>X</i> = ce qui est entre parenthèses. De quel côté <i>X</i> s'approche-t-il de ${n(a)} ?`,
    expl: c === 0 ? `${n(a)} − ${X}${S2} tend vers ${n(a)} par valeurs inférieures : limite à gauche de ${F}, soit ${n(u)}.` : c === 1 ? `${n(a)} + ${X}${S2} tend vers ${n(a)} par valeurs supérieures : ${n(w)}.` : c === 2 ? `Si ${X} → ${n(a)}⁻, alors ${n(2 * a)} − ${X} → ${n(a)}⁺ : la limite vaut ${n(w)}.` : `${n(a)} − ${X} → ${n(a)}⁻ donne ${n(u)}, puis on ajoute ${k} · ${par(S.h)} : ${n(T[1])}.`,
    verif: () => proche(c < 2 ? T[2](1e-4) : T[2](T[3]), T[1], 1e-3) }; },
() => { const m = un([2, 4, 5, -2, -4, -5, 10]), b = sauf(-9, 9, 0), a = sauf(-5, 5, 0), e = un([1, 2, 3, 4, 5, 6]), K = un([10, 100]), l = m * a + b;
  return { type: 'nombre', avant: `${DE} =`, ok: [e, K * Math.abs(m)], q: `Dans la preuve que ${lim(a, `(${P([m, b])})`)} = ${n(l)}, quel est le <b>plus grand</b> ${DE} qui convient pour ${EP} = ${n(e / K)} ?`,
    aide: `Il faut |${F}(${X}) − (${n(l)})| &lt; ${EP} dès que |${moins(a)}| &lt; ${DE}. Factorise le membre de gauche.`,
    expl: `|${P([m, b])} − (${n(l)})| = ${Math.abs(m)} |${moins(a)}| &lt; ${n(e / K)} ⇔ |${moins(a)}| &lt; ${n(e / K / Math.abs(m))}.`,
    verif: () => { const d = e / K / Math.abs(m); return Math.abs(m * (a + .999 * d) + b - l) < e / K && Math.abs(m * (a + 1.001 * d) + b - l) > e / K; } }; },
() => { const m = un([2, 3, 4, 5, 7]), b = sauf(-9, 9, 0), a = sauf(-6, 6, 0), l = m * a + b;
  return { type: 'ordre', lignes: [`Soit ${EP} &gt; 0 quelconque`, `On choisit ${DE} = ${fr(EP, m)}`, `Soit ${X} tel que 0 &lt; |${moins(a)}| &lt; ${DE}`, `Alors |(${P([m, b])}) − (${n(l)})| = ${m}|${moins(a)}|`, `et ${m}|${moins(a)}| &lt; ${m}${DE} = ${EP}`], q: `Remets dans l'ordre la démonstration de ${lim(a, `(${P([m, b])})`)} = ${n(l)}.`,
    aide: `L'ordre suit les quantificateurs : ∀${EP}, ∃${DE}, ∀${X}.`, expl: `On se donne ${EP}, on construit ${DE}, on prend un ${X} assez proche, puis on majore.`, verif: () => proche(m * a + b, l) }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-9, 9, 0, a), c = ent(0, 3), H = [`${lim(a, FX)} = ${n(b)}`, `${lim(a, FX)} = ${PI}`, `${lim(PI, FX)} = ${n(b)}`, `${F} est continue en ${n(a)}`][c];
  const E = [[`∀${EP}&gt;0, ∃${DE}&gt;0 : 0&lt;|${moins(a)}|&lt;${DE} ⇒ |${FX}${sg(-b)}|&lt;${EP}`, `∃${DE}&gt;0, ∀${EP}&gt;0 : 0&lt;|${moins(a)}|&lt;${DE} ⇒ |${FX}${sg(-b)}|&lt;${EP}`, `∀${DE}&gt;0, ∃${EP}&gt;0 : 0&lt;|${moins(a)}|&lt;${DE} ⇒ |${FX}${sg(-b)}|&lt;${EP}`, `∀${EP}&gt;0, ∃${DE}&gt;0 : |${FX}${sg(-b)}|&lt;${EP} ⇒ |${moins(a)}|&lt;${DE}`],
    [`∀<i>M</i>&gt;0, ∃${DE}&gt;0 : 0&lt;|${moins(a)}|&lt;${DE} ⇒ ${FX}&gt;<i>M</i>`, `∃<i>M</i>&gt;0, ∀${DE}&gt;0 : 0&lt;|${moins(a)}|&lt;${DE} ⇒ ${FX}&gt;<i>M</i>`, `∀${DE}&gt;0, ∃<i>M</i>&gt;0 : 0&lt;|${moins(a)}|&lt;${DE} ⇒ ${FX}&gt;<i>M</i>`, `∀<i>M</i>&gt;0, ∃${DE}&gt;0 : ${FX}&gt;<i>M</i> ⇒ 0&lt;|${moins(a)}|&lt;${DE}`],
    [`∀${EP}&gt;0, ∃<i>M</i>&gt;0 : ${X}&gt;<i>M</i> ⇒ |${FX}${sg(-b)}|&lt;${EP}`, `∃<i>M</i>&gt;0, ∀${EP}&gt;0 : ${X}&gt;<i>M</i> ⇒ |${FX}${sg(-b)}|&lt;${EP}`, `∀<i>M</i>&gt;0, ∃${EP}&gt;0 : ${X}&gt;<i>M</i> ⇒ |${FX}${sg(-b)}|&lt;${EP}`, `∀${EP}&gt;0, ∃<i>M</i>&gt;0 : |${FX}${sg(-b)}|&lt;${EP} ⇒ ${X}&gt;<i>M</i>`],
    [`∀${EP}&gt;0, ∃${DE}&gt;0 : |${moins(a)}|&lt;${DE} ⇒ |${FX} − ${F}(${n(a)})|&lt;${EP}`, `∃${DE}&gt;0, ∀${EP}&gt;0 : |${moins(a)}|&lt;${DE} ⇒ |${FX} − ${F}(${n(a)})|&lt;${EP}`, `∀${DE}&gt;0, ∃${EP}&gt;0 : |${moins(a)}|&lt;${DE} ⇒ |${FX} − ${F}(${n(a)})|&lt;${EP}`, `∀${EP}&gt;0, ∃${DE}&gt;0 : |${FX} − ${F}(${n(a)})|&lt;${EP} ⇒ |${moins(a)}|&lt;${DE}`]][c];
  return { ...choix(E[0], E.slice(1)), q: `Quelle phrase (avec ${X} dans dom ${F}) traduit <b>${H}</b> ?`,
    aide: `On impose d'abord la précision voulue à l'arrivée ; ensuite seulement on cherche jusqu'où il faut aller au départ. Quelle est l'hypothèse de l'implication ?`,
    expl: `La précision à l'arrivée est donnée en premier, et la condition sur ${X} entraine la conclusion sur ${FX}.`, verif: () => E[0].startsWith('∀') && new Set(E).size === 4 }; },
() => { const m = un([2, 3, 4, 5]), a = ent(1, 7), b = ent(1, 9), l = m * a + b, k = ent(0, 3);
  const L = [`On veut |(${m}${X} + ${b}) − ${k === 0 ? n(l + b) : l}| &lt; ${EP}`, `⇔ |${m}${X} − ${k === 1 ? m + a : m * a}| &lt; ${EP}`, `⇔ ${m}|${X} − ${a}| &lt; ${EP}`, `On prend ${DE} = ${k === 3 ? m + EP : fr(EP, m)}`];
  if (k === 0) L[1] = `⇔ |${m}${X} − ${n(l)}| &lt; ${EP}`; if (k === 2) L[2] = `⇔ |${m}${X}| − ${m * a} &lt; ${EP}`;
  return { type: 'choix', opts: L, ok: k, q: `Un équipage veut prouver ${lim(a, `(${m}${X} + ${b})`)} = ${l}. Une ligne contient la <b>première</b> erreur. Laquelle ?`,
    aide: `Vérifie : la bonne limite, la soustraction, la propriété |<i>kx</i>| = |<i>k</i>|·|<i>x</i>|, puis le choix de ${DE}.`,
    expl: [`La limite vaut ${l} : on étudie |(${m}${X} + ${b}) − ${l}|.`, `${b} − ${l} = −${m * a}.`, `On met ${m} en évidence : |${m}(${X} − ${a})| = ${m}|${X} − ${a}| ; on ne sépare pas la valeur absolue d'une différence.`, `${m}|${X} − ${a}| &lt; ${EP} donne ${DE} = ${fr(EP, m)}.`][k], verif: () => m * a + b === l && L.length === 4 }; },
() => { const a = sauf(-3, 3, 0), b = sauf(-3, 3, 0), v = sauf(-6, 6, 0), c = -a * v, f = (A_, B_, C_) => x => (B_ * x + C_) / (x - A_);
  if (b * a + c === 0) return s2[5]();
  return { type: 'cadrans', d: [{ n: '<i>p</i>', min: -4, max: 4, v: 0 }, { n: '<i>q</i>', min: -4, max: 4, v: 0 }, { n: '<i>r</i>', min: -18, max: 18, v: 0 }], ok: [a, b, c], live: w => `${FX} = ${fr(P([w[1], w[2]]), moins(w[0]))}`, draw: w => ({ f: f(...w), poles: [w[0]], av: [w[0]], ah: [w[1]] }),
    q: `Capteurs : ${F} n'est pas définie en ${n(a)}, ${lim(PI, FX)} = ${n(b)} et ${F}(0) = ${n(v)}. Règle ${FX} = ${fr('<i>qx</i> + <i>r</i>', `${X} − <i>p</i>`)}.`,
    aide: `<i>p</i> vient du domaine, <i>q</i> de la limite à l'infini, puis <i>r</i> de l'image de 0.`, expl: `<i>p</i> = ${n(a)}, <i>q</i> = ${n(b)}, et ${fr('<i>r</i>', n(-a))} = ${n(v)} donne <i>r</i> = ${n(c)}.`,
    verif: () => proche(f(a, b, c)(1e8), b) && proche(f(a, b, c)(0), v) && !fini(f(a, b, c)(a)) }; },
() => { const a = sauf(-6, 6, 0), l = sauf(-7, 7, 0);
  const V = [[`${A} est adhérent à dom ${F}`, true], [`${F}(${A}) = ${n(l)}`, false], [`${A} appartient à dom ${F}`, false], [`${lim(A, FX, '⁻')} = ${n(l)} (si on peut approcher ${A} par la gauche)`, true], [`sur un voisinage de ${A} (${A} exclu), ${FX} ${l > 0 ? '&gt; 0' : '&lt; 0'}`, true], [`${lim(A, `|${FX}|`)} = ${Math.abs(l)}`, true], [`${lim(A, `[${FX}]${S2}`)} = ${l * l}`, true], [`${F} est continue en ${A}`, false], [`la droite ${X} = ${A} est asymptote verticale`, false], [`${F} ne prend jamais la valeur ${n(l)} près de ${A}`, false]];
  let t; do t = mel(V).slice(0, 5); while (t.filter(e => e[1]).length < 2 || t.every(e => e[1]));
  return { ...multi(t), q: `On sait seulement que ${lim(A, FX)} = ${n(l)}, avec ${A} = ${n(a)}. Qu'est-ce qui est <b>forcément</b> vrai ?`,
    aide: `Une limite ignore complètement ce qui se passe au point lui-même. Imagine une fonction avec un trou, ou avec un point déplacé.`,
    expl: `La limite décrit le voisinage de ${n(a)}, pas le point. Elle impose l'adhérence, les limites latérales, le signe local et la limite de |${F}| et ${F}².`, verif: () => V.length === 10 && l !== 0 }; },
() => { const a = un([-2, -1, 1, 2]), M = [[x => 1 / (x - a) ** 2, `${lim(a, FX)} = ${PI}`], [x => -1 / (x - a) ** 2, `${lim(a, FX)} = ${MI}`], [x => 1 / (x - a), `${lim(a, FX, '⁻')} = ${MI} et ${lim(a, FX, '⁺')} = ${PI}`], [x => -1 / (x - a), `${lim(a, FX, '⁻')} = ${PI} et ${lim(a, FX, '⁺')} = ${MI}`], [x => (x < a ? -2 : 2), `${lim(a, FX, '⁻')} = −2 et ${lim(a, FX, '⁺')} = 2`], [x => (x === a ? NaN : x - a), `${lim(a, FX)} = 0`]];
  const l = mel(M).slice(0, 3);
  return { type: 'paires', L: l.map(e => e[1]), R: l.map(e => vignette(x => { const y = e[0](x); return isNaN(y) ? 99 : y; })), q: `Relie chaque relevé de limites au graphique correspondant (la verticale critique est ${X} = ${n(a)}).`,
    aide: `Regarde séparément la branche de gauche et celle de droite près de ${n(a)}.`, expl: `Montée vers ${PI} ou plongeon vers ${MI}, de chaque côté : c'est ce que disent les limites latérales.`,
    verif: () => new Set(l.map(e => [a - .001, a + .001].map(x => Math.round(e[0](x) * 10)).join())).size === 3 }; },
() => { const m = un([2, -2, 1, -1, .5]), a = ent(-2, 2), l = ent(-2, 2), e = un([1, 2]), d = e / Math.abs(m), f = x => l + m * (x - a), ok = [false, false, true, true, true, false, false];
  if (Math.abs(a) + d > 5.5) return s2[8]();
  return { type: 'zones', pts: [a - d, a, a + d], ok: [false, false, true, true, true, false, false], g: { f, ah: [l - e, l + e] }, fin: { f, ah: [l - e, l + e], bandes: [[a - d, a + d]], points: [[a, l]] },
    q: `Pour ${lim(a, FX)} = ${n(l)} et ${EP} = ${e}, colorie les ${X} tels que |${FX}${l ? sg(-l) : ''}| &lt; ${e}. Les droites en pointillé marquent la bande.`,
    aide: `La courbe doit rester strictement entre les deux horizontales. Lis les abscisses d'entrée et de sortie.`, expl: `La courbe est dans la bande pour ${X} ∈ ]${n(a - d)} ; ${n(a + d)}[.`,
    verif: () => [a - d - .1, a - d, a - d / 2, a, a + d / 2, a + d, a + d + .1].every((x, i) => ok[i] === (Math.abs(f(x) - l) < e - 1e-9)) }; },
() => { const V = [[`Si ${F} et <i>g</i> n'ont pas de limite en ${A}, alors ${F} + <i>g</i> n'en a pas non plus`, 0], [`Si ${F} a une limite réelle en ${A} et <i>g</i> n'en a pas, alors ${F} + <i>g</i> n'en a pas`, 1], [`Si |${F}| a une limite en ${A}, alors ${F} aussi`, 0], [`Si ${lim(A, `|${FX}|`)} = 0, alors ${lim(A, FX)} = 0`, 1], [`Si ${FX} &gt; 0 près de ${A} et ${F} a une limite ℓ, alors ℓ &gt; 0`, 0], [`Si ${FX} &gt; 0 près de ${A} et ${F} a une limite ℓ, alors ℓ ≥ 0`, 1], [`Une limite, si elle existe, est unique`, 1], [`Si ${lim(A, FX)} = ${PI} et ${lim(A, '<i>g</i>(' + X + ')')} = ${PI}, alors ${lim(A, `(${FX} − <i>g</i>(${X}))`)} = 0`, 0], [`Si ${lim(A, FX)} = 0 et <i>g</i> est bornée, alors ${lim(A, FX + ' <i>g</i>(' + X + ')')} = 0`, 1], [`Si ${lim(A, FX)} = 0, alors ${lim(A, fr(1, FX))} = ${PI}`, 0]];
  let t; do t = mel(V).slice(0, 3); while (new Set(t.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['faux', 'vrai'], rows: t.map(e => ({ l: e[0], ok: e[1] })), q: `Toujours vrai, ou existe-t-il un contre-exemple ?`,
    aide: `Cherche des contre-exemples avec ${fr(1, X)}, ${fr('|<i>x</i>|', X)} ou des fonctions qui se compensent.`, expl: `Une phrase est fausse dès qu'un seul exemple la contredit ; ${fr('|<i>x</i>|', X)} et son opposée en donnent beaucoup.`, verif: () => t.every(e => V.includes(e)) }; }
];

/* ---------- 3. Calculer des limites ---------- */
const s3 = [
() => { const r = ent(2, 8), k = ent(1, 5), x0 = sauf(-6, 9, 0), c = r * r - k * x0, renv = Math.random() < .4, racine = rac(P([k, c])), f = x => renv ? (x - x0) / (Math.sqrt(k * x + c) - r) : (Math.sqrt(k * x + c) - r) / (x - x0), ok = renv ? [2 * r, k] : [k, 2 * r];
  return { type: 'nombre', avant: 'limite =', ok, q: `Calcule${bloc(lim(x0, renv ? fr(moins(x0), `${racine} − ${r}`) : fr(`${racine} − ${r}`, moins(x0))))}`,
    aide: `Forme « 0/0 » : multiplie numérateur et dénominateur par le binôme conjugué ${racine} + ${r}.`,
    expl: `Après conjugué et simplification par ${dec(x0)}, on obtient ${renv ? fr(`${racine} + ${r}`, k) : fr(k, `${racine} + ${r}`)}, qui tend vers ${rat(...ok)}.`, verif: () => proche(f(x0 + 1e-6), ok[0] / ok[1]) }; },
() => { const m = un([1, 1, 2, 3]), p = sauf(-12, 12, 0), q = ent(-5, 9), neg = Math.random() < .5, ok = [neg ? -p : p, 2 * m], f = x => Math.sqrt(m * m * x * x + p * x + q) + (neg ? m * x : -m * x);
  const bon = rat(...ok);
  return { ...choix(bon, distincts(bon, mel([rat(-ok[0], ok[1]), rat(p, 1), rat(p, m), '0', PI, rat(2 * ok[0], ok[1])]), 3)), q: `Calcule${bloc(lim(neg ? MI : PI, `(${rac(P([m * m, p, q]))} ${neg ? '+' : '−'} ${m > 1 ? m : ''}${X})`))}`,
    aide: neg ? `Forme « ∞ − ∞ » : conjugué, puis ${rac(`${X}${S2}`)} = −${X} quand ${X} &lt; 0.` : `Forme « ∞ − ∞ » : multiplie et divise par le conjugué, puis mets ${X} en évidence.`,
    expl: `Le conjugué donne ${fr(P([p, q]), `${rac(P([m * m, p, q]))} ${neg ? '−' : '+'} ${m > 1 ? m : ''}${X}`)}, qui tend vers ${rat(...ok)}.`, verif: () => proche(f(neg ? -1e5 : 1e5), ok[0] / ok[1], 2e-2) }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-6, 6, 0, a, -a), c = ent(0, 1);
  const N = c ? [1, 0, 0, -a * a * a] : [1, -a - b, a * b], D = c ? [1, 0, -a * a] : [1, 0, -a * a], ok = c ? [3 * a, 2] : [a - b, 2 * a];
  const bon = rat(...ok);
  return { ...choix(bon, distincts(bon, mel([rat(-ok[0], ok[1]), '0', '1', c ? rat(3 * a * a, 1) : rat(a + b, 2 * a), rat(2 * ok[0], ok[1]), PI]), 3)), q: `Calcule${bloc(lim(a, fr(P(N), P(D))))}`, aide: `Numérateur et dénominateur s'annulent en ${n(a)} : mets ${dec(a)} en évidence dans les deux.`,
    expl: `On simplifie par ${dec(a)} : ${c ? fr(P([1, a, a * a]), P([1, a])) : fr(P([1, -b]), P([1, a]))} → ${rat(...ok)}.`, verif: () => proche(val(N, a + 1e-6) / val(D, a + 1e-6), ok[0] / ok[1]) }; },
() => { const m = ent(2, 7), k = sauf(2, 9, m);
  const T = [[fr(`sin ${m}${X}`, `sin ${k}${X}`), [m, k], x => Math.sin(m * x) / Math.sin(k * x)], [fr(`tan ${m}${X}`, `${k}${X}`), [m, k], x => Math.tan(m * x) / (k * x)], [fr(`1 − cos ${m}${X}`, `${X}${S2}`), [m * m, 2], x => (1 - Math.cos(m * x)) / x / x], [fr(`sin<sup>2</sup> ${m}${X}`, `${k}${X}${S2}`), [m * m, k], x => Math.sin(m * x) ** 2 / (k * x * x)], [fr(`${k}${X} + sin ${m}${X}`, `${X}`), [k + m, 1], x => (k * x + Math.sin(m * x)) / x], [fr(`1 − cos ${m}${X}`, `${X}`), [0, 1], x => (1 - Math.cos(m * x)) / x]];
  let l; do l = mel(T).slice(0, 3); while (new Set(l.map(e => rat(...e[1]))).size < 3);
  return { type: 'paires', L: l.map(e => lim(0, e[0])), R: l.map(e => rat(...e[1])), q: `Relie chaque limite trigonométrique à sa valeur.`, aide: `Fais apparaitre ${fr('sin <i>X</i>', '<i>X</i>')}, qui tend vers 1 quand <i>X</i> → 0. Pour 1 − cos, multiplie par le conjugué 1 + cos.`,
    expl: l.map(e => `${e[0]} → ${rat(...e[1])}`).join(' ; ') + '.', verif: () => l.every(e => proche(e[2](1e-4), e[1][0] / e[1][1], 2e-2)) }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-6, 6, 0, a), s = un([1, -1]), R = [PI, MI, 'pas de limite'];
  const l = [[fr(n(s), `(${moins(a)})${S2}`), x => s / (x - a) ** 2], [fr(moins(b), `(${moins(a)})${S2}`), x => (x - b) / (x - a) ** 2], [fr(n(s), moins(a)), x => s / (x - a)], [fr(moins(b), moins(a)), x => (x - b) / (x - a)], [fr(n(-s), `(${moins(a)})${S2}`), x => -s / (x - a) ** 2], [fr(moins(b), `(${moins(a)})${S3}`), x => (x - b) / (x - a) ** 3], [fr(`${n(a)} − ${X}`, `(${moins(a)})${S3}`), x => (a - x) / (x - a) ** 3]];
  const q = mel(l).slice(0, 3), cl = f => { const g = f(a - 1e-4), d = f(a + 1e-4); return Math.sign(g) !== Math.sign(d) ? 2 : d > 0 ? 0 : 1; };
  if (new Set(q.map(e => cl(e[1]))).size < 2) return s3[4]();
  return { type: 'bascule', opts: R, rows: q.map(e => ({ l: lim(a, e[0]), ok: cl(e[1]) })), q: `Numérateur non nul, dénominateur nul : quel est le comportement en ${X} = ${n(a)} ?`,
    aide: `Étudie le signe du numérateur en ${n(a)}, puis celui du dénominateur à gauche et à droite.`, expl: `Un dénominateur au carré garde le même signe des deux côtés ; au degré 1 ou 3, il change de signe.`,
    verif: () => q.every(e => { const g = e[1](a - 1e-5), d = e[1](a + 1e-5); return Math.abs(g) > 1e3 && Math.abs(d) > 1e3; }) }; },
() => { const p = ent(2, 7), q = sauf(2, 9, p), k = ent(2, 6);
  const L = [[lim(PI, fr(rac(`${p * p}${X}${S2} + 1`), `${k}${X}`)), rat(p, k), x => Math.sqrt(p * p * x * x + 1) / (k * x), 1e6, p / k], [lim(MI, fr(rac(`${p * p}${X}${S2} + 1`), `${k}${X}`)), rat(-p, k), x => Math.sqrt(p * p * x * x + 1) / (k * x), -1e6, -p / k], [lim(PI, fr(P([q, 0, -1]), P([k, 1, 0]))), rat(q, k), x => (q * x * x - 1) / (k * x * x + x), 1e6, q / k], [lim(MI, fr(P([q, 1]), P([1, 0, k]))), '0', x => (q * x + 1) / (x * x + k), -1e7, 0], [lim(MI, fr(P([1, 0, -q]), P([p, 1]))), MI, x => (x * x - q) / (p * x + 1), -1e7], [lim(PI, fr(P([1, 0, -q]), P([p, 1]))), PI, x => (x * x - q) / (p * x + 1), 1e7], [lim(PI, `(${P([-p, q, 0, k])})`), MI, x => -p * x ** 3 + q * x * x + k, 1e6]];
  let l; do l = mel(L).slice(0, 4); while (new Set(l.map(e => e[1])).size < 4);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => e[1]), q: `Relie chaque limite à son résultat.`, aide: `Mets en évidence le terme de plus haut degré. Attention : ${rac(`${X}${S2}`)} = |${X}|.`,
    expl: `À l'infini, seuls les termes dominants comptent ; sous la racine, on sort |${X}| = −${X} en ${MI}.`,
    verif: () => l.every(e => { const y = e[2](e[3]); return e[1] === PI ? y > 1e3 : e[1] === MI ? y < -1e3 : Math.abs(y - e[4]) < 1e-4; }) }; },
() => { const p = 2 * ent(1, 7), k = ent(0, 3), r = rac(P([1, p, 0]));
  const L = [`= lim ${fr(k === 0 ? P([2, p, 0]) : P([p, 0]), `${r} − ${X}`)}`, `${r} = ${k === 1 ? '' : '−'}${X}${rac(`1 + ${fr(p, X)}`)} (car ${X} &lt; 0)`, `= lim ${fr(P([p, 0]), k === 2 ? `−${X}(${rac(`1 + ${fr(p, X)}`)} − 1)` : `−${X}(${rac(`1 + ${fr(p, X)}`)} + 1)`)}`, `= ${k === 3 ? fr(p, 2) + ' = ' + n(p / 2) : fr(p, '−2') + ' = ' + n(-p / 2)}`];
  return { type: 'choix', opts: L, ok: k, q: `Calcul de ${lim(MI, `(${r} + ${X})`)} par le conjugué. À quelle ligne apparait la <b>première</b> erreur ?`,
    aide: `Surveille le numérateur après le conjugué, puis le signe de ${X} quand on sort de la racine.`,
    expl: [`(<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) = <i>a</i>${S2} − <i>b</i>${S2} = ${P([p, 0])}.`, `Pour ${X} &lt; 0, ${rac(`${X}${S2}`)} = −${X}.`, `En mettant −${X} en évidence dans ${r} − ${X}, on obtient un <b>+</b> 1.`, `Le dénominateur vaut −${X}(1 + 1) : le signe − reste, la limite est ${n(-p / 2)}.`][k], verif: () => proche(Math.sqrt(1e10 - p * 1e5) - 1e5, -p / 2, 1e-2) }; },
() => { const k = sauf(-7, 7, 0), m = ent(2, 7), t = un(['sin', 'cos']), c = ent(0, 1), f = x => c ? (k * x + Math[t](x)) / (m * x - Math.sin(x)) : k / m + Math[t](x * x) / x, ok = [k, m];
  return { type: 'nombre', avant: 'limite =', ok, q: `Calcule${bloc(lim(PI, c ? fr(`${n(k)}${X} + ${t} ${X}`, `${m}${X} − sin ${X}`) : `(${rat(k, m)} + ${fr(`${t}(${X}${S2})`, X)})`))}`,
    aide: `${t} n'a pas de limite à l'infini, mais reste entre −1 et 1. Encadre ${fr(`${t} <i>u</i>`, X)} et utilise le théorème de l'étau.`,
    expl: `Par l'étau, ${fr(`${t} <i>u</i>`, X)} → 0. Il reste ${rat(k, m)}.`, verif: () => proche(f(1e6), k / m, 1e-3) }; },
() => { const x0 = sauf(-4, 4, 0), L = sauf(-6, 6, 0), a = L - 2 * x0, b = x0 * x0 - L * x0;
  return { type: 'cadrans', d: [{ n: A, min: -16, max: 16, v: 0 }, { n: '<i>b</i>', min: -40, max: 40, v: 0 }], ok: [a, b], live: w => `numérateur : ${P([1, w[0], w[1]])}`,
    q: `Trouve ${A} et <i>b</i> pour que${bloc(`${lim(x0, fr(`${X}${S2} + <i>ax</i> + <i>b</i>`, moins(x0)))} = ${n(L)}`)}`,
    aide: `Le dénominateur tend vers 0 : pour avoir une limite réelle, le numérateur doit s'annuler en ${n(x0)}. Il se factorise alors.`,
    expl: `Le numérateur vaut (${moins(x0)})(${moins(x0 - L)}), car le second facteur doit valoir ${n(L)} en ${n(x0)} : ${A} = ${n(a)}, <i>b</i> = ${n(b)}.`,
    verif: () => x0 * x0 + a * x0 + b === 0 && proche(((x0 + 1e-6) ** 2 + a * (x0 + 1e-6) + b) / 1e-6, L) }; },
() => { const r = ent(2, 7), x0 = sauf(-8, 8, 0), c = r * r - x0, s = rac(moins(-c));
  return { type: 'ordre', lignes: [`Forme « 0/0 » en ${n(x0)}`, `${fr(`(${s} − ${r})(${s} + ${r})`, `(${moins(x0)})(${s} + ${r})`)}`, `${fr(moins(x0), `(${moins(x0)})(${s} + ${r})`)}`, `${fr(1, `${s} + ${r}`)} pour ${X} ≠ ${n(x0)}`, `la limite vaut ${rat(1, 2 * r)}`], q: `Remets dans l'ordre le calcul de ${lim(x0, fr(`${s} − ${r}`, moins(x0)))}.`,
    aide: `On identifie la forme, on transforme, on simplifie, puis on remplace.`, expl: `Le conjugué fait apparaitre le facteur ${dec(x0)}, qu'on simplifie avant de remplacer.`, verif: () => proche((Math.sqrt(x0 + 1e-6 + c) - r) / 1e-6, 1 / (2 * r)) }; }
];

/* ---------- 4. Asymptotes ---------- */
const s4 = [
() => { const m = un([-2, -1, 1, 2, 3]), p = sauf(-5, 5, 0), d = sauf(-4, 4, 0), k = sauf(-6, 6, 0), N = [m, p - m * d, k - p * d], f = x => m * x + p + k / (x - d);
  return { type: 'cadrans', d: [{ n: '<i>m</i>', min: -4, max: 4, v: 0 }, { n: '<i>p</i>', min: -8, max: 8, v: 0 }], ok: [m, p], live: w => `${Y} = ${P([w[0], w[1]])}`,
    q: `Règle l'asymptote oblique ${Y} = <i>mx</i> + <i>p</i> de${bloc(`${FX} = ${fr(P(N), moins(d))}`)}`, aide: `Divise le numérateur par ${dec(d)} (Horner), ou utilise les formules de Cauchy.`,
    expl: `${FX} = ${P([m, p])} ${k < 0 ? '−' : '+'} ${fr(Math.abs(k), moins(d))} : AO ≡ ${Y} = ${P([m, p])}.`, verif: () => proche(f(1e7) - (m * 1e7 + p), 0) && proche(val(N, d + 2) / 2, f(d + 2)) }; },
() => { const m = un([1, 2, 3]), h = sauf(-3, 3, 0), q = ent(1, 9), b = 2 * m * h, neg = Math.random() < .5, f = x => Math.sqrt(m * m * x * x + b * x + q), ok = neg ? [-m, -h] : [m, h];
  return { type: 'cadrans', d: [{ n: '<i>m</i>', min: -4, max: 4, v: 0 }, { n: '<i>p</i>', min: -5, max: 5, v: 0 }], ok, live: w => `${Y} = ${P([w[0], w[1]])}`,
    q: `${FX} = ${rac(P([m * m, b, q]))}. Règle l'asymptote oblique ${Y} = <i>mx</i> + <i>p</i> en <b>${neg ? MI : PI}</b>.`,
    aide: `Formules de Cauchy : <i>m</i> = lim ${fr(FX, X)}, puis <i>p</i> = lim (${FX} − <i>mx</i>). En ${MI}, ${rac(`${X}${S2}`)} = −${X}.`,
    expl: `<i>m</i> = ${n(ok[0])} et <i>p</i> = ${n(ok[1])} : AO ≡ ${Y} = ${P(ok)}.`, verif: () => { const x = neg ? -1e5 : 1e5; return proche(f(x) - (ok[0] * x + ok[1]), 0, 1e-2); } }; },
() => { const d = sauf(-5, 5, 0), m = un([1, 2, -1, 3]), p = sauf(-8, 8, 0), c = ent(-9, 9), k = p - m * d, f = x => (m * x * x + k * x + c) / (x - d);
  if (m * d * d + k * d + c === 0) return s4[2]();
  return { type: 'nombre', avant: '<i>k</i> =', ok: [k, 1], q: `Pour quelle valeur de <i>k</i> la fonction${bloc(`${FX} = ${fr(`${P([m, 0, 0])} + <i>kx</i>${c ? sg(c) : ''}`, moins(d))}`)}a-t-elle l'asymptote oblique ${Y} = ${P([m, p])} ?`,
    aide: `La pente est déjà ${n(m)}. Exprime <i>p</i> = lim (${FX} ${m < 0 ? '+' : '−'} ${P([Math.abs(m), 0])}) en fonction de <i>k</i>.`, expl: `${FX} ${m < 0 ? '+' : '−'} ${P([Math.abs(m), 0])} → <i>k</i> ${m * d < 0 ? '−' : '+'} ${Math.abs(m * d)} = ${n(p)}, donc <i>k</i> = ${n(k)}.`, verif: () => proche(f(1e7) - m * 1e7, p) }; },
() => { const a = sauf(-4, 4, 0), k = un([1, -1, 2, -2]), m = un([1, -1, 2]), p = ent(-3, 3), b = sauf(-4, 4, a), c = un([0, 1]);
  const r = (k < 0 ? '− ' : '+ ') + (c ? fr(moins(b), `${X}${S2} + 1`) : fr(Math.abs(k), moins(a))), pos = [k < 0, false, k > 0], u = c ? b : a;
  return { type: 'zones', pts: [u], ok: pos, q: `${FX} = ${P([m, p])} ${r}. Colorie les ${X} pour lesquels le graphique est <b>au-dessus</b> de son asymptote oblique.`,
    aide: `Étudie le signe de l'écart ${FX} − (${P([m, p])}).`, expl: `L'écart est positif sur ${ensemble([u], pos)}.`,
    verif: () => [u - 1, u, u + 1].every((x, i) => { const e = c ? Math.sign(k) * (x - b) / (x * x + 1) : k / (x - a); return pos[i] === (fini(e) && e > 0); }) }; },
() => { const u = sauf(-5, 5, 0), v = sauf(-5, 5, 0, u, -u), m = un([1, 2, 3]), N = [m, -m * (u + v), m * u * v], D = [1, -u - v, u * v], w = sauf(-5, 5, 0, u, v);
  const c = ent(0, 1), NN = c ? [m, -m * (u + w), m * u * w] : [m, 0, -m * u * u], DD = c ? D : [1, -u - v, u * v], z = c ? w : -u;
  if (z === v) return s4[4]();
  const V = [[`${X} = ${n(v)} est une asymptote verticale`, true], [`${X} = ${n(u)} est une asymptote verticale`, false], [`${Y} = ${m} est une asymptote horizontale`, true], [`${Y} = 1 est une asymptote horizontale`, m === 1], [`il y a un « trou » en ${X} = ${n(u)}`, true], [`le graphique a une asymptote oblique`, false], [`${X} = ${n(z)} est une asymptote verticale`, false], [`${lim(u, FX)} = ${rat(m * (u - z), u - v)}`, true]];
  const W = V.filter((e, i) => m > 1 || i !== 3); let t; do t = mel(W).slice(0, 5); while (t.filter(e => e[1]).length < 2 || t.every(e => e[1]));
  return { ...multi(t), q: `Coche tout ce qui est vrai.${bloc(`${FX} = ${fr(P(NN), P(DD))}`)}`, aide: `Factorise en haut et en bas avant de conclure. Un zéro commun ne donne pas forcément une asymptote.`,
    expl: `${FX} = ${fr(`${m > 1 ? m : ''}(${moins(u)})(${moins(z)})`, `(${moins(u)})(${moins(v)})`)} : trou en ${n(u)}, AV ${X} = ${n(v)}, AH ${Y} = ${m}.`,
    verif: () => val(NN, u) === 0 && val(DD, u) === 0 && val(DD, v) === 0 && val(NN, v) !== 0 && proche(val(NN, 1e7) / val(DD, 1e7), m, 1e-3) }; },
() => { const a = sauf(-5, 5, 0), k = sauf(2, 6, Math.abs(a));
  const L = [[fr(`${k}${X} + 1`, moins(a)), `${X} = ${n(a)} et ${Y} = ${k}`, x => (k * x + 1) / (x - a), a, [0, k]], [fr(P([1, 0, k]), moins(a)), `${X} = ${n(a)} et ${Y} = ${P([1, a])}`, x => (x * x + k) / (x - a), a, [1, a]], [fr(k, `(${moins(a)})${S2}`), `${X} = ${n(a)} et ${Y} = 0`, x => k / (x - a) ** 2, a, [0, 0]], [fr(`${k}${X}${S2}`, `${X}${S2} + 1`), `${Y} = ${k} seulement`, x => k * x * x / (x * x + 1), null, [0, k]], [`${X} + ${fr(k, X)}`, `${X} = 0 et ${Y} = ${X}`, x => x + k / x, 0, [1, 0]], [fr(k, `${X}${S2} − ${a * a}`), `${X} = ${n(-Math.abs(a))}, ${X} = ${Math.abs(a)} et ${Y} = 0`, x => k / (x * x - a * a), a, [0, 0]]];
  const l = mel(L).slice(0, 4);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => e[1]), q: `Relie chaque fonction à la liste complète de ses asymptotes.`, aide: `Compare les degrés pour l'infini, puis regarde les zéros du dénominateur (et s'ils annulent aussi le numérateur).`,
    expl: l.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => new Set(l.map(e => e[1])).size === 4 && l.every(([, , f, v, d]) => (v === null || Math.abs(f(v + 1e-7)) > 1e4) && Math.abs(f(1e6) - d[0] * 1e6 - d[1]) < 1e-3) }; },
() => { const p = sauf(-6, 6, 0), q = ent(-8, 9), r = ent(1, 9), m = un([1, 1, 2]), f = x => (m * x * x + p * x + q) / (x * x + r), x0 = [m * r - q, p];
  if (m * r === q) return s4[6]();
  return { type: 'nombre', avant: `${X} =`, ok: x0, q: `En quelle abscisse le graphique de ${F} <b>coupe</b>-t-il son asymptote horizontale ?${bloc(`${FX} = ${fr(P([m, p, q]), P([1, 0, r]))}`)}`,
    aide: `Trouve d'abord l'asymptote horizontale, puis résous ${FX} = sa hauteur.`, expl: `AH : ${Y} = ${m}. L'équation ${P([m, p, q])} = ${P([m, 0, m * r])} donne ${X} = ${rat(...x0)}.`, verif: () => proche(f(x0[0] / x0[1]), m) }; },
() => { const V = [[`Une courbe peut couper son asymptote horizontale`, 1], [`Une courbe peut couper une asymptote verticale ${X} = ${A} en plusieurs points`, 0], [`Une fonction peut avoir deux asymptotes horizontales différentes`, 1], [`D'un même côté, on peut avoir à la fois une AH et une AO`, 0], [`Une fraction rationnelle a une AV en tout zéro de son dénominateur`, 0], [`Si deg numérateur = deg dénominateur + 1, une fraction rationnelle a une AO, ou est une droite (hors de certains points)`, 1], [`Un polynôme de degré 2 possède une asymptote oblique`, 0], [`Une courbe peut couper son asymptote oblique une infinité de fois`, 1], [`Si ${lim(PI, fr(FX, X))} = 2, alors ${F} a forcément une AO en ${PI}`, 0], [`Si ${lim(PI, `(${FX} − 2${X})`)} = 3, alors ${Y} = 2${X} + 3 est AO en ${PI}`, 1], [`Une fonction continue sur ℝ n'a pas d'asymptote verticale`, 1]];
  let t; do t = mel(V).slice(0, 3); while (new Set(t.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['faux', 'vrai'], rows: t.map(e => ({ l: e[0], ok: e[1] })), q: `Mythe ou réalité ? Juge chaque affirmation.`, aide: `Pense à ${fr(X, `${X}${S2} + 1`)}, à ${fr(`sin ${X}<sup>2</sup>`, X)}, à ${X} + ln… ou à ${X} + sin ${X}.`.replace(', à <i>x</i> + ln…', ''),
    expl: `Une asymptote décrit un comportement « au loin » : rien n'interdit de la couper (sauf une AV). Pour une AO, les <b>deux</b> limites de Cauchy doivent être réelles.`, verif: () => t.every(e => V.includes(e)) }; },
() => { const m = un([1, -1]), p = sauf(-2, 2, 0), d = un([-2, -1, 1, 2]), k = un([-3, -2, 2, 3]), f = x => m * x + p + k / (x - d), e = (mm, pp, dd, kk) => `${P([mm, pp])} ${kk < 0 ? '−' : '+'} ${fr(Math.abs(kk), moins(dd))}`, bon = e(m, p, d, k);
  return { ...choix(bon, distincts(bon, mel([e(m, p, -d, k), e(m, p, d, -k), e(-m, p, d, k), e(m, -p, d, k)]), 3)), g: { f, poles: [d], av: [d], droites: [[m, p]], fen: [-8, 8, -8, 8] }, q: `Le radar montre une trajectoire et ses asymptotes. Quelle est son équation ?`,
    aide: `Lis l'AV, puis la pente et l'ordonnée à l'origine de l'AO. Enfin, la position de la courbe par rapport à l'AO donne un signe.`, expl: `AV ${X} = ${n(d)}, AO ${Y} = ${P([m, p])}, et la courbe est ${k > 0 ? 'au-dessus' : 'en dessous'} à droite : ${FX} = ${bon}.`, verif: () => Math.sign(f(d + 3) - (m * (d + 3) + p)) === Math.sign(k) }; },
() => { const m = un([1, 2, 3]), p = sauf(-6, 6, 0), d = sauf(-9, 9, 0), k = ent(2, 25), N = un([100, 1000]), x = d + N, f = x => m * x + p + k / (x - d);
  const bon = n(k / N);
  return { ...choix(bon, distincts(bon, [n(k), n(-k / N), n(k / (N + d)), n(k / N / 10), n(N / k > 1 ? k * 10 / N : k / 10)], 3)), q: `${FX} = ${P([m, p])} + ${fr(k, moins(d))}. On remplace ${F}(${x}) par la valeur donnée par l'asymptote oblique. Que vaut ${F}(${x}) moins cette valeur approchée ?`,
    aide: `L'écart entre la courbe et l'asymptote est exactement le terme qui tend vers 0.`, expl: `${F}(${x}) − (${m} · ${x} ${p < 0 ? '−' : '+'} ${Math.abs(p)}) = ${fr(k, N)} = ${n(k / N)}.`, verif: () => proche(f(x) - (m * x + p), k / N, 1e-9) }; }
];

/* ---------- 5. Continuité ---------- */
const s5 = [
() => { const a = sauf(-4, 4, 0), k = sauf(-5, 5, 0), b = ent(-6, 6), c = ent(0, 2);
  const g = [k * a + b, k * a * a + b, a * a + k * a][c], e = g - a * a;
  const G = [`<i>kx</i>${b ? sg(b) : ''}`, `<i>kx</i>${S2}${b ? sg(b) : ''}`, `${X}${S2} + <i>kx</i>`][c], D = c === 2 ? `${n(g)}` : `${X}${S2}${e ? sg(e) : ''}`;
  return { type: 'nombre', avant: '<i>k</i> =', ok: [k, 1], q: `Pour quelle valeur de <i>k</i> la fonction est-elle <b>continue en ${n(a)}</b> ?${bloc(`${FX} = ${G} si ${X} &lt; ${n(a)} ;<br>${FX} = ${D} si ${X} ≥ ${n(a)}`)}`,
    aide: `Calcule la limite à gauche et l'image (qui est aussi la limite à droite), puis égale-les.`, expl: `À gauche : ${['<i>k</i> · ' + par(a) + (b ? sg(b) : ''), '<i>k</i> · ' + n(a * a) + (b ? sg(b) : ''), n(a * a) + ' + <i>k</i> · ' + par(a)][c]} ; à droite : ${n(g)}. Donc <i>k</i> = ${n(k)}.`,
    verif: () => proche([k * (a - 1e-9) + b, k * (a - 1e-9) ** 2 + b, (a - 1e-9) ** 2 + k * (a - 1e-9)][c], c === 2 ? g : a * a + e) }; },
() => { const u = ent(-3, 0), v = u + ent(1, 3), a = sauf(-3, 3, 0), b = sauf(-4, 4, 0), c1 = a * u + b, c2 = a * v + b;
  if (Math.abs(c1) > 11 || Math.abs(c2) > 11) return s5[1]();
  return { type: 'cadrans', d: [{ n: A, min: -5, max: 5, v: 0 }, { n: '<i>b</i>', min: -8, max: 8, v: 0 }], ok: [a, b],
    draw: w => ({ courbes: [{ f: () => c1, a: u }, { f: x => w[0] * x + w[1], de: u, a: v }, { f: () => c2, de: v }], fen: [-6, 6, -12, 12], pas: [1, 2] }),
    q: `Règle ${A} et <i>b</i> pour que ${F} soit continue sur ℝ.${bloc(`${FX} = ${n(c1)} si ${X} ≤ ${n(u)} ;<br>${FX} = <i>ax</i> + <i>b</i> si ${n(u)} &lt; ${X} &lt; ${n(v)} ;<br>${FX} = ${n(c2)} si ${X} ≥ ${n(v)}`)}`,
    aide: `Il y a deux raccords : écris une équation pour chacun, puis résous le système.`, expl: `${A}·${par(u)} + <i>b</i> = ${n(c1)} et ${A}·${par(v)} + <i>b</i> = ${n(c2)} : ${A} = ${n(a)}, <i>b</i> = ${n(b)}.`,
    verif: () => proche((c2 - c1) / (v - u), a) && c1 - a * u === b && Math.abs(c1) <= 12 && Math.abs(c2) <= 12 }; },
() => { const x0 = sauf(-5, 5, 0), q = sauf(-6, 6, 0, x0, -x0), r = ent(2, 6), c = ent(0, 2);
  const T = [[fr(P([1, -x0 - q, x0 * q]), moins(x0)), [x0 - q, 1], x => (x - x0) * (x - q) / (x - x0)], [fr(`${rac(P([1, r * r - x0]))} − ${r}`, moins(x0)), [1, 2 * r], x => (Math.sqrt(x + r * r - x0) - r) / (x - x0)], [fr(`sin(${r}(${moins(x0)}))`, moins(x0)), [r, 1], x => Math.sin(r * (x - x0)) / (x - x0)]][c];
  return { type: 'nombre', avant: `<i>f̃</i>(${n(x0)}) =`, ok: T[1], q: `${FX} = ${T[0]} n'est pas définie en ${n(x0)}. Quelle valeur faut-il lui donner pour la <b>prolonger par continuité</b> ?`,
    aide: `La valeur du prolongement est la limite de ${F} en ${n(x0)}.`, expl: `${lim(x0, FX)} = ${rat(...T[1])}.`, verif: () => proche(T[2](x0 + 1e-6), T[1][0] / T[1][1]) }; },
() => { const u = sauf(-4, 0, 0), v = ent(1, 4), R = ['continue', 'prolongeable', 'ni l\'un ni l\'autre'];
  const T = [[fr(`${X}${S2} − ${u * u}`, moins(u)), u, 1, x => (x * x - u * u) / (x - u)], [fr(1, moins(u)), u, 2, x => 1 / (x - u)], [fr(`|${moins(u)}|`, moins(u)), u, 2, x => Math.abs(x - u) / (x - u)], [fr(`sin(${moins(v)})`, moins(v)), v, 1, x => Math.sin(x - v) / (x - v)], [`|${moins(v)}|`, v, 0, x => Math.abs(x - v)], [rac(moins(v)), v, 0, x => x < v ? NaN : Math.sqrt(x - v)], [fr(`(${moins(v)})${S2}`, `|${moins(v)}|`), v, 1, x => (x - v) ** 2 / Math.abs(x - v)], [fr(moins(v), `(${moins(v)})${S2}`), v, 2, x => (x - v) / (x - v) ** 2], [fr(moins(v), `${X}${S2} + 1`), v, 0, x => (x - v) / (x * x + 1)], [`(${moins(u)}) sin ${fr(1, moins(u))}`, u, 1, x => (x - u) * Math.sin(1 / (x - u))], [`sin ${fr(1, moins(u))}`, u, 2, x => Math.sin(1 / (x - u))]];
  const cl = e => { const [, x0, , f] = e, g = f(x0 - 1e-8), d = f(x0 + 1e-8), lg = isNaN(g) ? d : g, reel = Math.abs(lg - d) < 1e-3 && Math.abs(d) < 1e3; return !reel ? 2 : fini(f(x0)) ? 0 : 1; };
  let l; do l = mel(T).slice(0, 3); while (new Set(l.map(e => e[2])).size < 2);
  return { type: 'bascule', opts: R, rows: l.map(e => ({ l: `${e[0]} en ${n(e[1])}`, ok: e[2] })), q: `Au point indiqué, la fonction est-elle continue, prolongeable par continuité (non définie mais limite réelle), ou ni l'un ni l'autre ?`,
    aide: `Regarde d'abord si le point est dans le domaine, puis calcule la limite (des deux côtés si possible).`, expl: `Continue : définie et limite égale à l'image. Prolongeable : non définie, mais limite réelle. Sinon : saut, limite infinie ou pas de limite.`, verif: () => l.every(e => cl(e) === e[2]) }; },
() => { const [u, v] = deux(-6, 0), c = ent(0, 3), h = [fr(rac(moins(u)), moins(v)), fr(1, rac(`(${moins(u)})(${n(v)} − ${X})`)), rac(`(${moins(u)})(${moins(v)})`), fr(rac(`${n(v)} − ${X}`), moins(u))][c];
  const ok = [[false, true, true, false, true], [false, false, true, false, false], [true, true, false, true, true], [true, false, true, true, false]][c], d = [x => x >= u && x !== v, x => (x - u) * (v - x) > 0, x => (x - u) * (x - v) >= 0, x => x <= v && x !== u][c];
  return { type: 'zones', pts: [u, v], ok, q: `Colorie le <b>domaine de continuité</b> de${bloc(`${FX} = ${h}`)}`, aide: `Racines et quotients de fonctions continues sont continus partout où ils sont définis (du bon côté à une borne).`,
    expl: `${F} est continue sur ${ensemble([u, v], ok)}.`, verif: () => [u - 1, u, (u + v) / 2, v, v + 1].every((x, i) => ok[i] === d(x)) }; },
() => { const a = un([1.5, 2, 2.5, 3]), b = un([1, 2, 3, 4]), h = ent(1, 8), c = ent(0, 2), E = t => Math.floor(t);
  const f = [t => a * (E(t) + 1) + b, t => E(t) + b * t, t => (t - h) * E(t)][c];
  const q = [`Le prix d'un amarrage est <i>P</i>(<i>t</i>) = ${n(a)}·(E(<i>t</i>) + 1) + ${b} (E : partie entière, <i>t</i> en heures)`, `<i>P</i>(<i>t</i>) = E(<i>t</i>) + ${b}<i>t</i> (E : partie entière)`, `<i>P</i>(<i>t</i>) = (<i>t</i> − ${h})·E(<i>t</i>) (E : partie entière)`][c];
  const t0 = c === 2 ? h : h, l = f(t0 - 1e-9), r = f(t0), bon = proche(l, r, 1e-6) ? `continue en ${t0}` : `continue à droite en ${t0}, pas à gauche`;
  const L = [`continue en ${t0}`, `continue à droite en ${t0}, pas à gauche`, `continue à gauche en ${t0}, pas à droite`, `ni à gauche ni à droite en ${t0}`];
  return { ...choix(bon, L.filter(x => x !== bon)), q: `${q}. Comment est <i>P</i> en <i>t</i> = ${t0} ?`,
    aide: `Calcule <i>P</i>(${t0}), la limite à gauche (E vaut ${t0 - 1} juste avant) et la limite à droite (E vaut ${t0} juste après).`,
    expl: `Limite à gauche : ${n(arr(l, 3))} ; image et limite à droite : ${n(arr(r, 3))}. <i>P</i> est ${bon}.`, verif: () => proche(f(t0 + 1e-9), f(t0), 1e-5) && proche(f(t0 - 1e-9), f(t0), 1e-5) === (bon === L[0]) }; },
() => { const a = sauf(-5, 5, 0);
  const L = [[fr(`${X}${S2} − ${a * a}`, moins(a)), 'trou qu\'on peut boucher'], [fr(`|${moins(a)}|`, moins(a)), 'saut fini'], [fr(1, `(${moins(a)})${S2}`), `${PI} des deux côtés`], [fr(1, moins(a)), `${MI} puis ${PI}`], [fr(n(-1), moins(a)), `${PI} puis ${MI}`], [fr(n(-1), `(${moins(a)})${S2}`), `${MI} des deux côtés`], [`sin ${fr(1, moins(a))}`, 'oscille sans limite']];
  const l = mel(L).slice(0, 4);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => e[1]), q: `Que se passe-t-il en ${X} = ${n(a)} ? Relie chaque fonction à son accident.`, aide: `Étudie le signe à gauche et à droite de ${n(a)}.`,
    expl: l.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => new Set(l.map(e => e[1])).size === 4 }; },
() => { const a = sauf(-6, 6, 0), k = ent(1, 7), c = ent(0, 2), si = (p, q) => `${p} si ${X} ≥ ${n(a)}, ${q} si ${X} &lt; ${n(a)}`;
  const enon = [`si |${F}| est continue en ${n(a)}, alors ${F} est continue en ${n(a)}`, `si ${F}${S2} est continue en ${n(a)}, alors ${F} est continue en ${n(a)}`, `si ${F} admet des limites à gauche et à droite en ${n(a)}, alors ${F} est continue en ${n(a)}`][c];
  const bon = c === 2 ? si(n(k), n(k + 2)) : si(n(k), n(-k)), faux = c === 2 ? [si(moins(a - k), `${n(k)}`), si(P([1, k]), P([1, k])), `${FX} = |${moins(a)}|`] : [si(n(k), `${n(k)}`), si(moins(a), `${n(a)} − ${X}`), si(moins(a), moins(a))];
  return { ...choix(bon, faux), q: `« ${enon.replace(/^si /, 'Si ')} ». Quelle fonction (définie sur ℝ) est un <b>contre-exemple</b> ?`,
    aide: `Un contre-exemple vérifie l'hypothèse mais pas la conclusion.`, expl: `Pour ${bon} : ${c === 2 ? 'les deux limites latérales existent' : `|${F}| et ${F}${S2} sont constantes`}, mais ${F} fait un saut en ${n(a)}.`,
    verif: () => c === 2 ? k !== k + 2 : Math.abs(k) === Math.abs(-k) && k !== -k }; },
() => { const a = ent(2, 6), b = ent(1, 9), g = a * a + b, c = rat(g - 1, a);
  return { type: 'ordre', lignes: [`Chaque morceau est un polynôme : seul le raccord en ${a} pose question`, `À gauche : limite ${g} ; à droite : ${F}(${a}) = limite = ${a}<i>k</i> + 1`, `Continuité en ${a} : ${a}<i>k</i> + 1 = ${g}`, `D'où <i>k</i> = ${c}`, `Avec ce <i>k</i>, ${F} est continue sur ℝ`], q: `Remets la résolution dans l'ordre : rendre ${F} continue sur ℝ, avec ${FX} = ${X}${S2} + ${b} si ${X} &lt; ${a} et <i>kx</i> + 1 si ${X} ≥ ${a}.`,
    aide: `On repère où un problème peut se poser, on calcule de chaque côté, puis on impose l'égalité.`, expl: `Raccord en ${a} : ${a}<i>k</i> + 1 = ${g}, donc <i>k</i> = ${c}.`, verif: () => proche(a * (g - 1) / a + 1, a * a + b) }; },
() => { const a = ent(-3, 3), u = ent(-3, 3), w = sauf(-3, 3, u), h = w, b = a + ent(2, 3), v = sauf(-3, 3, w);
  const g = { courbes: [{ f: () => u, a }, { f: () => w, de: a }], trous: [[a, u], [b, w]], points: [[a, h], [b, v]] };
  const V = [[`${F} est continue à droite en ${n(a)}`, true], [`${F} est continue à gauche en ${n(a)}`, false], [`${F} est continue en ${n(b)}`, false], [`${lim(b, FX)} = ${n(w)}`, true], [`${lim(b, FX)} = ${n(v)}`, false], [`on peut rendre ${F} continue en ${n(b)} en changeant une seule image`, true], [`on peut rendre ${F} continue en ${n(a)} en changeant une seule image`, false], [`${F} est continue sur ]${n(a)} ; ${n(b)}[`, true], [`${lim(a, FX)} existe`, false]];
  let t; do t = mel(V).slice(0, 5); while (t.filter(e => e[1]).length < 2 || t.every(e => e[1]));
  return { ...multi(t), g, q: `Voici le graphique de ${F}. Coche tout ce qui est vrai.`, aide: `En chaque point : image (rond plein), limite à gauche, limite à droite.`,
    expl: `En ${n(a)} : saut, ${F}(${n(a)}) = ${n(w)} (continuité à droite seulement). En ${n(b)} : limite ${n(w)} mais image ${n(v)}.`, verif: () => h === w && v !== w && u !== w && b > a }; }
];

/* ---------- 6. Théorème des valeurs intermédiaires ---------- */
const cub = () => { let p, q, r, P_; do { p = ent(1, 5); q = ent(1, 14); r = ent(-3, 3); P_ = [1, 0, p, -q]; } while ([0, 1, 2, 3].some(x => val(P_, x) === 0) || val(P_, 3) < 0); const g = [0, 1, 2].find(x => val(P_, x) < 0 && val(P_, x + 1) > 0); return { c: P_, g, p, q }; };
const s6 = [
() => { const { c, g } = cub(), I = x => `]${x} ; ${x + 1}[`, bon = I(g);
  return { ...choix(bon, mel([-2, -1, 0, 1, 2, 3].filter(x => x !== g)).slice(0, 3).map(x => `]${n(x)} ; ${n(x + 1)}[`)), q: `Dans quel intervalle le théorème des valeurs intermédiaires garantit-il une solution de${bloc(`${P(c)} = 0`)}`,
    aide: `Calcule le polynôme aux bornes et cherche un changement de signe.`, expl: `Le polynôme est continu, avec <i>P</i>(${g}) = ${n(val(c, g))} et <i>P</i>(${g + 1}) = ${n(val(c, g + 1))}.`, verif: () => val(c, g) * val(c, g + 1) < 0 }; },
() => { const { c, g, p } = cub();
  return { type: 'ordre', lignes: [`${F}(${X}) = ${P(c)} est continue sur [${g} ; ${g + 1}], car c'est un polynôme`, `${F}(${g}) = ${n(val(c, g))} &lt; 0 et ${F}(${g + 1}) = ${n(val(c, g + 1))} &gt; 0`, `D'après le T.V.I., il existe <i>c</i> ∈ ]${g} ; ${g + 1}[ tel que ${F}(<i>c</i>) = 0`, `De plus ${F} est strictement croissante (somme de ${X}${S3}, de ${p > 1 ? p : ''}${X} et d'une constante)`, `La solution <i>c</i> est donc unique`], q: `Remets la démonstration « il existe une <b>unique</b> solution » dans l'ordre : hypothèses, théorème, puis unicité.`,
    aide: `On vérifie toutes les hypothèses avant de conclure l'existence ; l'unicité vient ensuite.`, expl: `Continuité, changement de signe, T.V.I. (existence), monotonie stricte (unicité).`, verif: () => val(c, g) < 0 && val(c, g + 1) > 0 }; },
() => { const { c, g } = cub(), et = ent(2, 3); let a = g, b = g + 1; const hist = []; for (let i = 0; i < et; i++) { const m = (a + b) / 2; hist.push(`<i>f</i>(${n(m)}) ${val(c, m) > 0 ? '&gt;' : '&lt;'} 0`); if (val(c, m) > 0) b = m; else a = m; }
  if (val(c, a) === 0 || val(c, b) === 0) return s6[2]();
  return { type: 'nombre', avant: 'borne gauche =', ok: [Math.round(a * 8), 8], q: `${FX} = ${P(c)} a un zéro dans [${g} ; ${g + 1}]. Effectue <b>${et} étapes</b> de dichotomie. Quelle est la borne <b>gauche</b> de l'intervalle obtenu ? (Calculatrice permise.)`,
    aide: `À chaque étape, calcule l'image du milieu et garde la moitié où le signe change.`, expl: `${hist.join(', ')} : le zéro est dans [${n(a)} ; ${n(b)}].`, verif: () => val(c, a) < 0 && val(c, b) > 0 && proche(b - a, 1 / 2 ** et) && Math.round(a * 8) === a * 8 }; },
() => { const w = un([1, 2, 3, 4, 5, 8, 10]), k = ent(1, 4), e = 10 ** -k; let N = 0; while (w / 2 ** N >= e) N++; const a = ent(-4, 6);
  return { ...choix(n(N), [n(N - 1), n(N + 1), n(w * 10 ** k)].filter((v, i, l) => v !== n(N) && l.indexOf(v) === i).concat(n(N + 2)).slice(0, 3)), q: `On part de l'intervalle [${n(a)} ; ${n(a + w)}]. Combien d'étapes de dichotomie faut-il <b>au minimum</b> pour obtenir un intervalle d'amplitude <b>strictement inférieure à ${n(e)}</b> ? (Calculatrice permise.)`,
    aide: `Après <i>n</i> étapes, l'amplitude vaut ${fr(w, '2<sup><i>n</i></sup>')}.`, expl: `Il faut 2<sup><i>n</i></sup> &gt; ${n(w * 10 ** k)} : <i>n</i> = ${N}.`, verif: () => 2 ** N > w * 10 ** k && 2 ** (N - 1) <= w * 10 ** k }; },
() => { const xs = [-3, -1, 0, 2, 5, 7], ys = xs.map(() => sauf(-9, 9, 0)); let nb = 0; for (let i = 1; i < ys.length; i++) if (ys[i - 1] * ys[i] < 0) nb++; if (!nb) return s6[4](); const k = un([0, 0, ent(1, 4)]);
  let m = 0; for (let i = 1; i < ys.length; i++) if ((ys[i - 1] - k) * (ys[i] - k) < 0) m++; if (ys.includes(k) || !m) return s6[4]();
  return { type: 'nombre', avant: 'au moins', apres: 'solutions', ok: [m, 1], q: `${F} est <b>continue</b> sur [−3 ; 7].${valeurs(X, xs, FX, ys)}Combien de solutions l'équation ${FX} = ${n(k)} a-t-elle <b>au minimum</b> ?`,
    aide: `Compte les intervalles consécutifs où ${FX}${k ? ` − ${k}` : ''} change de signe.`, expl: `${FX}${k ? ` − ${k}` : ''} change de signe ${m} fois : le T.V.I. garantit au moins ${m} solution(s).`.replace('(s)', m > 1 ? 's' : ''), verif: () => ys.map(y => Math.sign(y - k)).filter((s, i, l) => i && s !== l[i - 1]).length === m }; },
() => { const a = ent(1, 5), k = ent(1, 7);
  const L = [[`${F}(${X}) = ${fr(1, moins(a))} sur [${a - 1} ; ${a + 1}], avec ${F}(${a - 1}) = −1 et ${F}(${a + 1}) = 1`, 0], [`${F} polynôme, ${F}(0) = −${k} et ${F}(${a}) = ${k}`, 1], [`${F} continue sur [0 ; ${a}], ${F}(0) = ${k} et ${F}(${a}) = ${k + 3}`, 0], [`${F} continue sur ]0 ; ${a}], ${lim(0, FX, '⁺')} = −${k} et ${F}(${a}) = ${k}`, 1], [`${F} croissante sur [0 ; ${a}] mais avec un saut, ${F}(0) = −${k} et ${F}(${a}) = ${k}`, 0], [`${F}(${X}) = cos ${X} − ${X} sur [0 ; 2]`, 1], [`${F}(${X}) = ${X}${S2} + ${k} sur [−${a} ; ${a}]`, 0], [`${F}(${X}) = ${X}${S3} + ${X} − ${k} sur [0 ; ${k}]`, k > 0 ? 1 : 0], [`${F}(${X}) = tan ${X} sur [1 ; 2]`, 0]];
  let l; do l = mel(L).slice(0, 3); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['non', 'oui'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Le T.V.I. permet-il d'<b>affirmer</b> que ${FX} = 0 a une solution dans l'intervalle ?`,
    aide: `Deux hypothèses : continuité sur l'intervalle, et 0 entre les valeurs aux bornes (ou les limites).`, expl: `Il faut la continuité <b>et</b> un changement de signe ; une discontinuité ou des images de même signe empêchent de conclure.`, verif: () => Math.cos(0) > 0 && Math.cos(2) - 2 < 0 && Math.tan(1) > 0 && Math.tan(2) < 0 }; },
() => { const a = ent(-3, 1), b = a + ent(2, 4), m = un([1, 2]), p = ent(-4, 4), f = x => x ** 3 + m * x + p, u = f(a), v = f(b);
  return { type: 'zones', pts: [u, v], ok: [false, true, true, true, false], q: `${FX} = ${P([1, 0, m, p])} est continue et strictement croissante sur [${n(a)} ; ${n(b)}]. Colorie les réels <i>k</i> pour lesquels l'équation ${FX} = <i>k</i> a une solution dans cet intervalle.`,
    aide: `Calcule ${F}(${n(a)}) et ${F}(${n(b)}) : quelles valeurs la fonction prend-elle ?`, expl: `${F} prend exactement les valeurs de [${n(u)} ; ${n(v)}].`, verif: () => u < v && [u - 1, u, (u + v) / 2, v, v + 1].every((k, i) => [false, true, true, true, false][i] === (k >= f(a) && k <= f(b))) }; },
() => { const L = [], c = mel([2, 3, 5, 6, 7, 10, 11]).slice(0, 3), k = ent(1, 3);
  const T = [[`${X}${S3} = ${k * k * k + ent(1, 3 * k * k)}`, k], [`${X}${S2} = ${(k + 1) ** 2 + ent(1, 2 * k)} (${X} &gt; 0)`, k + 1], [`cos ${X} = ${X}`, 0], [`${X}${S3} + ${X} = ${n((k + 2) ** 3 + k + 3)}`, k + 2], [`2<sup>${X}</sup> = ${2 ** (k + 3) + ent(1, 7)}`, k + 3], [`${X}${S3} − ${X}${S2} = −${ent(3, 11)}`, -2]];
  const l = mel(T).slice(0, 3); if (new Set(l.map(e => e[1])).size < 3) return s6[7]();
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => `]${n(e[1])} ; ${n(e[1] + 1)}[`), q: `Chaque équation a une solution dans l'un de ces intervalles. Relie-les grâce au T.V.I.`, aide: `Ramène chaque équation à ${FX} = 0 et cherche le changement de signe.`,
    expl: `Dans chaque intervalle indiqué, la différence des deux membres change de signe.`,
    verif: () => l.every(([e, g]) => { const nb = e.replace(/−/g, '-').match(/= (-?\d+)/); const v = nb ? +nb[1] : 0; const f = e.startsWith('cos') ? x => Math.cos(x) - x : e.startsWith('2<') ? x => 2 ** x - v : e.includes('<sup>3</sup> +') ? x => x ** 3 + x - v : e.includes('<sup>3</sup> -') || e.includes('<sup>3</sup> −') ? x => x ** 3 - x * x - v : e.includes('<sup>3</sup>') ? x => x ** 3 - v : x => x * x - v; return f(g) * f(g + 1) < 0; }) }; },
() => { const a = ent(1, 6), k = ent(2, 7), c = ent(0, 1);
  const V = [[`dom ${F} = ℝ \\ {${a}}`, true], [`${F} est continue sur son domaine`, true], [`${F} change de signe entre ${a - 1} et ${a + 1}`, true], [`le T.V.I. garantit un zéro dans ]${a - 1} ; ${a + 1}[`, false], [`${F} a un zéro dans ]${a - 1} ; ${a + 1}[`, false], [`la droite ${X} = ${a} est asymptote verticale`, true], [`${lim(PI, FX)} = 0`, true], [`${F} est prolongeable par continuité en ${a}`, false], [`le graphique coupe l'axe des ${X}`, false], [`${F}(${a + 1}) = ${k}`, true]];
  let t; do t = mel(V).slice(0, 5); while (t.filter(e => e[1]).length < 2 || t.every(e => e[1]));
  return { ...multi(t), q: `Piège classique : ${FX} = ${fr(k, moins(a))}. Coche tout ce qui est vrai.`, aide: `Une hypothèse du T.V.I. est-elle vérifiée sur tout l'intervalle ? L'intervalle contient-il un trou ?`,
    expl: `${F} change de signe sans s'annuler : elle n'est pas définie (donc pas continue) sur tout l'intervalle.`, verif: () => k / (a - 1 - a) < 0 && k / (a + 1 - a) === k }; },
() => { const t = ent(1, 6), m = ent(1, 3), g2 = ent(2, 5), g = m * g2, T = t * (m + 1), D = g * t;
  return { type: 'cadrans', d: [{ n: '<i>c</i> (h)', min: 0, max: 24, v: 0 }, { n: 'distance', min: 0, max: 90, v: 0 }], ok: [t, D],
    q: `Deux sondes partent au même instant. La première quitte la base : <i>d</i>(<i>t</i>) = ${g}<i>t</i>. La seconde y revient : <i>e</i>(<i>t</i>) = ${g2}(${T} − <i>t</i>). La fonction <i>d</i> − <i>e</i> est continue et change de signe sur [0 ; ${T}] : elles se croisent. Trouve l'instant <i>c</i> et la distance à la base.`,
    aide: `Résous <i>d</i>(<i>t</i>) = <i>e</i>(<i>t</i>), puis calcule <i>d</i>(<i>c</i>).`, expl: `${g}<i>c</i> = ${g2}(${T} − <i>c</i>) donne <i>c</i> = ${t} h, et <i>d</i>(<i>c</i>) = ${D}.`, verif: () => g * t === g2 * (T - t) && g * t === D && D <= 90 }; }
];

const SECTEURS = [
  { nom: 'La Rampe', but: 'Points adhérents', q: s1, idees: ['adhérence', 'classer', 'ensemble', 'point isolé', 'rayon', 'compter', 'voisinage', 'relier', 'vrai-faux', 'composée'],
    recit: `Bip ! Epsilon, robot de bord. Avant le décollage, je cartographie le domaine de chaque signal : où il existe, et jusqu'où on peut s'en approcher.`,
    memo: `${A} est <b>adhérent</b> à <i>D</i> si tout voisinage de ${A} contient un point de <i>D</i>.<br>Une limite en ${A} n'a de sens que si ${A} est adhérent à <i>D</i> privé de ${A}.<br>|${X} − ${A}| &lt; <i>r</i> ⇔ ${X} ∈ ]${A} − <i>r</i> ; ${A} + <i>r</i>[.`, fin: `Carte établie. Les bords du domaine sont repérés : cap sur la Lune.` },
  { nom: 'La Lune', but: 'Définir une limite', q: s2, idees: ['composition', 'delta', 'preuve', 'quantificateurs', 'erreur', 'asymptotes', 'nécessaire', 'graphiques', 'bande', 'contre-exemple'],
    recit: `Sur la Lune, les approximations ne suffisent pas. Pour prouver qu'un signal tend vers une valeur, il me faut le contrat en ${EP} et ${DE}.`,
    memo: `${lim(A, FX)} = ℓ : ∀${EP}&gt;0, ∃${DE}&gt;0, ∀${X}∈dom ${F} : 0&lt;|${X} − ${A}|&lt;${DE} ⇒ |${FX} − ℓ|&lt;${EP}.<br>La limite existe si les limites à gauche et à droite sont égales.`, fin: `Le contrat est signé. Les instruments exigent maintenant des calculs exacts.` },
  { nom: 'Le Satellite', but: 'Calculer les limites', q: s3, idees: ['conjugué', 'infini-infini', 'factoriser', 'trigonométrie', 'zéro au dénominateur', 'termes dominants', 'erreur', 'étau', 'paramètres', 'étapes'],
    recit: `Le satellite renvoie des formes indéterminées : 0/0, ∞ − ∞. Il faut transformer avant de conclure.`,
    memo: `0/0 : factoriser ou multiplier par le conjugué.<br>À l'infini : termes de plus haut degré ; ${rac(`${X}${S2}`)} = |${X}|.<br>${fr(`sin ${X}`, X)} → 1 en 0. Étau : encadré par deux fonctions de même limite.`, fin: `Toutes les indéterminations sont levées. Je peux tracer les routes de long cours.` },
  { nom: "L'Anneau", but: 'Asymptotes', q: s4, idees: ['oblique', 'Cauchy', 'paramètre', 'position', 'bilan', 'relier', 'intersection', 'vrai-faux', 'graphique', 'approximation'],
    recit: `Autour de la planète, les débris suivent des routes qui se rapprochent d'un anneau sans s'y confondre. Trouve ces droites guides.`,
    memo: `AV ${X} = ${A} : limite infinie en ${A}.<br>AH ${Y} = <i>b</i> : limite <i>b</i> à l'infini.<br>AO ${Y} = <i>mx</i> + <i>p</i> : <i>m</i> = lim ${fr(FX, X)} ≠ 0 et <i>p</i> = lim (${FX} − <i>mx</i>).`, fin: `Les couloirs de navigation sont tracés. Devant nous, une zone où le signal se rompt…` },
  { nom: 'Le Trou noir', but: 'Continuité', q: s5, idees: ['paramètre', 'deux raccords', 'prolongement', 'classer', 'domaine', 'partie entière', 'accidents', 'contre-exemple', 'démarche', 'graphique'],
    recit: `Près du trou noir, certains signaux sautent, d'autres ont un trou minuscule qu'on peut réparer. À moi de faire la différence, à toi de calculer.`,
    memo: `${F} continue en ${A} : ${A} ∈ dom ${F} et ${lim(A, FX)} = ${F}(${A}).<br>Si ${A} ∉ dom ${F} et la limite est réelle, on prolonge par continuité.<br>Les fonctions usuelles sont continues sur leur domaine.`, fin: `Coque intacte, signaux raccordés. Une dernière galaxie à explorer.` },
  { nom: 'La Galaxie', but: 'Valeurs intermédiaires', q: s6, idees: ['intervalle', 'preuve', 'dichotomie', 'étapes', 'tableau', 'hypothèses', 'valeurs prises', 'localiser', 'piège', 'croisement'], boss: true,
    recit: `Au cœur de la galaxie, des balises sont cachées quelque part entre deux relevés. Le théorème des valeurs intermédiaires garantit qu'elles existent ; la dichotomie les coince.`,
    memo: `T.V.I. : si ${F} est continue sur [<i>a</i> ; <i>b</i>] et <i>k</i> entre ${F}(<i>a</i>) et ${F}(<i>b</i>), il existe <i>c</i> ∈ [<i>a</i> ; <i>b</i>] tel que ${F}(<i>c</i>) = <i>k</i>.<br>Stricte monotonie : solution unique.`, fin: `Toutes les balises sont retrouvées. Epsilon rentre à la base, les soutes pleines de démonstrations.` }
];
const API = { code: '5SUAA3', titre: 'Aux confins de la limite', sujet: 'Asymptotes, limites et continuité, 5e (6 périodes)', accroche: `Epsilon explore les bords de l'univers des fonctions. Là où une valeur manque, où une courbe file à l'infini, il faut des arguments solides.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
