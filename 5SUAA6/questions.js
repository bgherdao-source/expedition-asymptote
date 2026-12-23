/* 5SUAA6 : géométrie vectorielle (6 périodes). verif() refait le calcul par un autre chemin (utilisé par Jeux/tester.js). */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, n, sg, par, fr, rat, rac, racs, bloc, choix, multi, col, vec, distincts, pgcd } = O;
const S2 = '<sup>2</sup>', k_ = '<i>k</i>', a_ = '<i>a</i>', b_ = '<i>b</i>', m_ = '<i>m</i>', PS = ' · ';
const proche = (a, b) => Math.abs(a - b) < 1e-6;
const pl = v => v ? sg(v) : '';
const som = l => { let s = ''; l.forEach(([k, v]) => { if (!k) return; const m = Math.abs(k); s += s ? (k < 0 ? ' − ' : ' + ') : (k < 0 ? '−' : ''); s += (m === 1 && v ? '' : n(m)) + v; }); return s || '0'; };
const P3 = p => `(${p.map(n).join(' ; ')})`;
const plus = (u, v) => u.map((c, i) => c + v[i]), moins = (u, v) => u.map((c, i) => c - v[i]), fois = (k, u) => u.map(c => k * c);
const AB = (A, B) => moins(B, A);
const sc = (u, v) => u.reduce((s, c, i) => s + c * v[i], 0);
const croix = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
const det3 = (u, v, w) => sc(u, croix(v, w));
const nul = u => u.every(c => !c);
const t3 = (a = -4, b = 4) => [ent(a, b), ent(a, b), ent(a, b)];
const vrai3 = (a = -3, b = 3) => { let v; do v = t3(a, b); while (nul(v)); return v; };
const libres = () => { let u, v; do { u = vrai3(); v = vrai3(); } while (nul(croix(u, v))); return [u, v]; };
/* sommets du cube d'arête 1 */
const C = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const CU = s => AB(C[s[0]], C[s[1]]);
const cube = o => FIG.solide('cube', o);
const V = s => vec(s);
const egal = (u, v) => u.every((c, i) => proche(c, v[i]));

/* ---------- 1. Vecteurs et combinaisons ---------- */
const s1 = [
() => { let p, q, r, s; do { [p, q] = mel(Object.keys(C)); [r, s] = mel(Object.keys(C)); } while (p === r || q === s || egal(plus(CU(p + q), CU(r + s)), [0, 0, 0]));
  const signe = un([1, -1]), res = plus(CU(p + q), fois(signe, CU(r + s))); const tous = []; for (const a of 'ABCDEFGH') for (const b of 'ABCDEFGH') if (a !== b) tous.push(a + b);
  const bons = tous.filter(t => egal(CU(t), res)); if (!bons.length || egal(res, [0, 0, 0])) return s1[0](); const bon = un(bons), faux = mel(tous.filter(t => !egal(CU(t), res))).slice(0, 3);
  return { ...choix(V(bon), faux.map(V)), q: `Dans ce cube, à quel vecteur est égal ${V(p + q)} ${signe > 0 ? '+' : '−'} ${V(r + s)} ?${cube()}`,
    aide: `Remplace chaque vecteur par un vecteur égal mieux placé, pour les mettre bout à bout.`, expl: `Avec la base (${V('AB')}, ${V('AD')}, ${V('AE')}), la somme a pour composantes ${P3(res)}, comme ${V(bon)}.`,
    verif: () => { const tot = [0, 1, 2].map(i => C[q][i] - C[p][i] + signe * (C[s][i] - C[r][i])); return tot.every((c, i) => c === C[bon[1]][i] - C[bon[0]][i]) && faux.every(f => tot.some((c, i) => c !== C[f[1]][i] - C[f[0]][i])); } }; },
() => { const paires = ['BC', 'CD', 'BF', 'DH', 'FG', 'GH', 'CG', 'EG', 'BG', 'DG', 'AG', 'CE', 'BH', 'EF', 'EH'], [s, t] = mel(paires).slice(0, 2), qui = un([0, 1]);
  const M = [0, 1, 2].map(i => (C[s[0]][i] + C[s[1]][i]) / 2), orig = un(['A', 'A', 'B', 'D']), u = AB(C[orig], M); const bases = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  if (nul(u)) return s1[1]();
  return { type: 'cadrans', d: ['<i>x</i>', '<i>y</i>', '<i>z</i>'].map((nom, i) => ({ n: nom, vals: [-1, -.5, 0, .5, 1], v: u[i] === 0 ? .5 : 0 })), ok: u, q: `<i>M</i> est le milieu de [<i>${s}</i>]. Écris ${V(orig + 'M')} = <i>x</i> ${V('AB')} + <i>y</i> ${V('AD')} + <i>z</i> ${V('AE')}.${cube({ pts: { M: [s[0], s[1], .5] } })}`,
    aide: orig === s[0] ? `<i>M</i> est à mi-chemin : ${V(orig + 'M')} = ½ ${V(s)}. Décompose ensuite ${V(s)} dans la base.` : `Passe par une extrémité de [<i>${s}</i>] : ${V(orig + 'M')} = ${V(orig + s[0])} + ½ ${V(s[0] + s[1])}.`, expl: `${V(orig + 'M')} = ${som(u.map((c, i) => [c, ' ' + V(['AB', 'AD', 'AE'][i])]))}.`,
    verif: () => u.every((c, i) => c === (AB(C[orig], C[s[0]])[i] + AB(C[orig], C[s[1]])[i]) / 2) }; },
() => { const [i, j] = mel([1, 2, 3, 4]).slice(0, 2), k = ent(1, 3), l = ent(1, 3), h = fr(k, k + 1 + i - 1), al = k / (k + i), be = l / (l + j);
  const M = `${V('AM')} = ${rat(k, k + i)} ${V('AB')}`, N = `${V('AN')} = ${rat(l, l + j)} ${V('AC')}`, f = (a, b) => `${a < 0 ? '−' : ''}${rat(Math.round(Math.abs(a) * (k + i) * (l + j)), (k + i) * (l + j))} ${V(b)}`;
  const exp2 = (a, b) => `${a < 0 ? '−' : ''}${rat(...(Math.abs(a) === al ? [k, k + i] : [l, l + j]))} ${V('AB')}`;
  const eq = (x, y) => `${x < 0 ? '−' : ''}${Math.abs(x) === al ? rat(k, k + i) : rat(l, l + j)} ${V('AB')} ${y < 0 ? '−' : '+'} ${Math.abs(y) === al ? rat(k, k + i) : rat(l, l + j)} ${V('AC')}`;
  const bon = eq(-al, be), faux = distincts(bon, [eq(al, -be), eq(al, be), eq(-be, al), eq(-al, -be)], 3);
  const autre = `${rat(l, l + j)} ${V('AC')} − ${rat(k, k + i)} ${V('AB')}`;
  return { ...multi([[bon, true], [autre, true], ...faux.slice(0, 2).map(f => [f, false])]), q: `Dans un triangle <i>ABC</i>, ${M} et ${N}. Coche toutes les écritures correctes de ${V('MN')}.`,
    aide: `Passe par <i>A</i> : ${V('MN')} = ${V('MA')} + ${V('AN')}.`, expl: `${V('MN')} = ${V('AN')} − ${V('AM')} = ${bon}.`,
    verif: () => { const B = [7, 1], Cc = [2, 9], Mm = fois(al, B), Nn = fois(be, Cc); return egal(AB(Mm, Nn), plus(fois(-al, B), fois(be, Cc))); } }; },
() => { const p = ent(1, 7), q = sauf(1, 7, p), signe = un([1, 1, -1]), Q = signe * q, g = pgcd(Q, p + Q) || 1;
  return { type: 'nombre', avant: `${k_} =`, ok: p + Q < 0 ? [-Q / g, -(p + Q) / g] : [Q / g, (p + Q) / g], q: `Le point <i>M</i> vérifie ${som([[p, V('MA')], [Q, V('MB')]])} = ${V('0')}. Trouve ${k_} tel que ${V('AM')} = ${k_} ${V('AB')}.`,
    aide: `Écris ${V('MB')} = ${V('MA')} + ${V('AB')}, puis isole ${V('AM')}.`, expl: `${n(p + Q)} ${V('MA')}${sg(Q)} ${V('AB')} = ${V('0')}, donc ${V('AM')} = ${rat(Q, p + Q)} ${V('AB')}.`,
    verif: () => { const k = Q / (p + Q); return proche(p * (0 - k) + Q * (1 - k), 0); } }; },
() => { const [A, B, Cc] = mel(['A', 'B', 'C', 'P', 'Q', 'R', 'S']).slice(0, 3), I = 'I', G = 'G', M = 'M';
  const L = [[`${V(M + A)} + ${V(M + B)} = 2 ${V(M + I)}`, true], [`${V(M + A)} + ${V(M + B)} + ${V(M + Cc)} = 3 ${V(M + G)}`, true], [`${V(A + G)} = ${fr(2, 3)} ${V(A + 'J')}`, false], [`${V(Cc + G)} = ${fr(2, 3)} ${V(Cc + I)}`, true], [`${V(G + A)} + ${V(G + B)} = ${V(Cc + G)}`, true], [`${V(Cc + G)} = 2 ${V(G + I)}`, true], [`${V(M + A)} + ${V(M + B)} = ${V(M + I)}`, false], [`${V(I + G)} = ${fr(1, 2)} ${V(I + Cc)}`, false], [`${V(G + I)} = ${fr(1, 3)} ${V(Cc + I)} + ${V(Cc + G)}`, false], [`${V(A + B)} = 2 ${V(I + A)}`, false], [`${V(M + G)} = ${fr(1, 2)} (${V(M + A)} + ${V(M + B)})`, false]];
  L[2] = [`${V(A + G)} = ${fr(2, 3)} ${V(A + B)} + ${fr(1, 3)} ${V(A + Cc)}`, false];
  const l = mel([...mel(L.filter(e => e[1])).slice(0, 2), ...mel(L.filter(e => !e[1])).slice(0, 2)]), pos = l.map(e => L.indexOf(e));
  return { ...multi(l), q: `Dans le triangle <i>${A}${B}${Cc}</i>, <i>I</i> est le milieu de [<i>${A}${B}</i>], <i>G</i> le centre de gravité et <i>M</i> un point quelconque. Coche les égalités vraies.`,
    aide: `Rappelle-toi que ${V(G + A)} + ${V(G + B)} + ${V(G + Cc)} = ${V('0')} et que ${V(Cc + G)} = ${fr(2, 3)} ${V(Cc + I)}.`, expl: `Vraies : ${l.filter(e => e[1]).map(e => e[0]).join(' ; ')}.`,
    verif: () => { const a = [0, 0], b = [6, 0], c = [3, 9], m = [11, 4], i = [3, 0], g = [3, 3], S = plus, m_a = AB(m, a), m_b = AB(m, b), c_ = AB(m, c);
      const t = [egal(S(m_a, m_b), fois(2, AB(m, i))), egal(S(S(m_a, m_b), c_), fois(3, AB(m, g))), egal(AB(a, g), S(fois(2 / 3, AB(a, b)), fois(1 / 3, AB(a, c)))), egal(AB(c, g), fois(2 / 3, AB(c, i))), egal(S(AB(g, a), AB(g, b)), AB(c, g)), egal(AB(c, g), fois(2, AB(g, i))), egal(S(m_a, m_b), AB(m, i)), egal(AB(i, g), fois(.5, AB(i, c))), egal(AB(g, i), S(fois(1 / 3, AB(c, i)), AB(c, g))), egal(AB(a, b), fois(2, AB(i, a))), egal(AB(m, g), fois(.5, S(m_a, m_b)))];
      return l.every((e, x) => t[pos[x]] === e[1]); } }; },
() => { const [A, B, Cc, I, J] = un([['A', 'B', 'C', 'I', 'J'], ['R', 'S', 'T', 'M', 'N'], ['P', 'Q', 'R', 'K', 'L'], ['D', 'E', 'F', 'G', 'H'], ['K', 'L', 'M', 'P', 'Q'], ['E', 'F', 'G', 'I', 'J']]);
  return { type: 'ordre', lignes: [`Par Chasles : ${V(I + J)} = ${V(I + A)} + ${V(A + J)}`, `Milieux : ${V(I + J)} = ${fr(1, 2)} ${V(B + A)} + ${fr(1, 2)} ${V(A + Cc)}`, `En évidence : ${V(I + J)} = ${fr(1, 2)} (${V(B + A)} + ${V(A + Cc)})`, `Chasles encore : ${V(I + J)} = ${fr(1, 2)} ${V(B + Cc)}`, `Conclusion : <i>${I}${J}</i> ∥ <i>${B}${Cc}</i> et |<i>${I}${J}</i>| = ½ |<i>${B}${Cc}</i>|`], q: `Dans le triangle <i>${A}${B}${Cc}</i>, <i>${I}</i> et <i>${J}</i> sont les milieux de [<i>${A}${B}</i>] et [<i>${A}${Cc}</i>]. Ordonne la démonstration.`,
    aide: `On décompose d'abord, puis on utilise l'hypothèse sur les milieux, et on recompose.`, expl: `${V(I + J)} = ½ ${V(B + Cc)} : les vecteurs sont colinéaires.`, verif: () => { const a = [2, 7, 1], b = [8, 1, 3], c = [0, 3, 9], i = fois(.5, plus(a, b)), j = fois(.5, plus(a, c)); return egal(AB(i, j), fois(.5, AB(b, c))); } }; },
() => { const eg = [['AB', 'HG'], ['AD', 'FG'], ['AE', 'CG'], ['AC', 'EG'], ['BD', 'FH'], ['AF', 'DG'], ['BE', 'CH']], diff = [['AB', 'GH'], ['AG', 'EC'], ['AF', 'GD'], ['BD', 'HF'], ['AH', 'GB'], ['AC', 'GE'], ['AG', 'BH'], ['BE', 'HC']];
  const L = mel([un(eg), un(diff), ...mel([...eg, ...diff]).slice(0, 4)]).filter((v, i, l) => l.indexOf(v) === i).slice(0, 4);
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: L.map(p => ({ l: `${V(p[0])} = ${V(p[1])}`, ok: eg.includes(p) ? 0 : 1 })), q: `Vrai ou faux dans le cube ?${cube()}`,
    aide: `Même direction, même sens, même longueur : les trois à la fois.`, expl: `Vraies : ${L.filter(p => eg.includes(p)).map(p => `${V(p[0])} = ${V(p[1])}`).join(' ; ')}.`, verif: () => L.every(p => egal(CU(p[0]), CU(p[1])) === eg.includes(p)) }; },
() => { const P = [['<i>ABCD</i> est un parallélogramme', `${V('AB')} = ${V('DC')}`], ['<i>I</i> est le milieu de [<i>AB</i>]', `${V('IA')} + ${V('IB')} = ${V('0')}`], ['<i>A</i>, <i>B</i>, <i>C</i> sont alignés', `${V('AC')} = ${k_} ${V('AB')}`], ['<i>G</i> est le centre de gravité de <i>ABC</i>', `${V('GA')} + ${V('GB')} + ${V('GC')} = ${V('0')}`], ['<i>ABCD</i> est un trapèze de bases [<i>AB</i>] et [<i>CD</i>]', `${V('CD')} = ${k_} ${V('AB')}, ${k_} ≠ 0`], ['<i>D</i> est dans le plan <i>ABC</i>', `${V('AD')} = ${a_} ${V('AB')} + ${b_} ${V('AC')}`], ['<i>AB</i> et <i>CD</i> sont orthogonales', `${V('AB')}${PS}${V('CD')} = 0`], ['<i>ABC</i> est rectangle en <i>A</i>', `${V('AB')}${PS}${V('AC')} = 0`]], L = mel(P).slice(0, 4);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `Traduis en vecteurs (${V('AB')} est non nul).`, aide: `Demande-toi quel outil décrit un parallélisme, un milieu, une coplanarité ou une orthogonalité.`,
    expl: L.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => new Set(L.map(e => e[1])).size === 4 && L.every(e => P.some(f => f[0] === e[0] && f[1] === e[1])) }; },
() => { const [a, b] = un([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [2, 3], [3, 2], [2, -1], [-1, 3]]), c = -(a + b), [A, Bb, Cc] = mel(['A', 'B', 'C', 'P', 'Q']).slice(0, 3);
  const nom = som([[a, V('M' + A)], [b, V('M' + Bb)], [c, V('M' + Cc)]]);
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: -6, max: 6, v: 0 }, { n: '<i>y</i>', min: -6, max: 6, v: 0 }], ok: [a, b], q: `Le vecteur ${nom} ne dépend pas du point <i>M</i>. Écris-le sous la forme <i>x</i> ${V(Cc + A)} + <i>y</i> ${V(Cc + Bb)}.`,
    aide: `Écris ${V('M' + A)} = ${V('M' + Cc)} + ${V(Cc + A)}, et de même pour ${V('M' + Bb)}.`, expl: `Les ${V('M' + Cc)} se compensent. Il reste ${som([[a, V(Cc + A)], [b, V(Cc + Bb)]])}.`,
    verif: () => [[3, 1, 2], [-4, 5, 0]].every(M => { const p = { A: [1, 0, 0], B: [0, 2, 0], C: [0, 0, 5], P: [2, 2, 1], Q: [-1, 3, 4] }; return egal(plus(plus(fois(a, AB(M, p[A])), fois(b, AB(M, p[Bb]))), fois(c, AB(M, p[Cc]))), plus(fois(a, AB(p[Cc], p[A])), fois(b, AB(p[Cc], p[Bb])))); }) }; },
() => { const cas = ent(0, 3), k = un([2, 3, 4, 5]), l = [[`${V('AB')} = ${V('DC')}`, 'un parallélogramme (éventuellement particulier)'], [`${V('AB')} = ${k} ${V('DC')}`, 'un trapèze qui n’est pas un parallélogramme'], [`${V('AB')} = ${fr(1, k)} ${V('DC')}`, 'un trapèze qui n’est pas un parallélogramme'], [`${V('AC')} = ${V('AB')} + ${V('AD')}`, 'un parallélogramme (éventuellement particulier)']][cas], bon = l[1];
  return { ...choix(bon, ['un parallélogramme (éventuellement particulier)', 'un trapèze qui n’est pas un parallélogramme', 'un quadrilatère croisé', 'forcément un rectangle'].filter(t => t !== bon).slice(0, 3)), q: `<i>A</i>, <i>B</i>, <i>C</i>, <i>D</i> ne sont pas alignés et ${l[0]}. Alors <i>ABCD</i> est…`,
    aide: `Regarde si les vecteurs sont égaux ou seulement colinéaires, et quel est le signe du coefficient.`, expl: cas === 3 ? `${V('AC')} − ${V('AB')} = ${V('BC')} = ${V('AD')} : c'est un parallélogramme.` : cas === 0 ? `Deux côtés opposés égaux comme vecteurs : parallélogramme.` : `Les côtés [<i>AB</i>] et [<i>DC</i>] sont parallèles, de même sens, mais de longueurs différentes.`,
    verif: () => { const A = [0, 0], B = [6, 0], D = [1, 3]; const Cc = cas === 0 ? plus(D, AB(A, B)) : cas === 3 ? plus(B, D) : plus(D, fois(cas === 1 ? 1 / k : k, AB(A, B))); const par2 = egal(AB(B, Cc), AB(A, D)); return par2 === bon.startsWith('un parallélogramme'); } }; }
];

/* ---------- 2. Dépendance et base ---------- */
const s2 = [
() => { const u = [un([1, 2, 3]) * un([-1, 1]), sauf(-4, 4, 0), sauf(-4, 4, 0)], k = un([2, 3, -2, -3]), v = fois(k, u);
  return { type: 'cadrans', d: [{ n: a_, min: -12, max: 12, v: 0 }, { n: b_, min: -12, max: 12, v: 0 }], ok: [v[1], v[2]], q: `Pour quelles valeurs de ${a_} et ${b_} les vecteurs ${col(...u)} et ${col(n(v[0]), a_, b_)} sont-ils colinéaires ?`,
    aide: `Cherche le réel ${k_} qui fait passer du premier au second grâce à la première composante.`, expl: `${k_} = ${n(k)}, donc ${a_} = ${n(v[1])} et ${b_} = ${n(v[2])}.`, verif: () => nul(croix(u, [v[0], v[1], v[2]])) }; },
() => { const L = [true, false, un([true, false])].map(dep => { for (;;) { const [u, v] = libres(), a = sauf(-2, 2, 0), b = sauf(-2, 2, 0), w = plus(fois(a, u), fois(b, v)); if (!dep) w[ent(0, 2)] += un([-2, -1, 1, 2]); if (!nul(w) && (det3(u, v, w) === 0) === dep) return { u, v, w, dep }; } });
  return { type: 'bascule', opts: ['dépendants', 'indépendants'], rows: mel(L).map(e => ({ l: `${P3(e.u)}, ${P3(e.v)}, ${P3(e.w)}`, ok: e.dep ? 0 : 1 })), q: `Ces trois vecteurs sont-ils linéairement dépendants ?`,
    aide: `Cherche ${a_} et ${b_} tels que le 3ᵉ soit ${a_} fois le 1ᵉʳ plus ${b_} fois le 2ᵉ : deux équations pour les trouver, la troisième pour vérifier.`, expl: L.map(e => `${P3(e.w)} ${e.dep ? 'est' : "n'est pas"} une combinaison de ${P3(e.u)} et ${P3(e.v)}`).join(' ; ') + '.',
    verif: () => L.every(({ u, v, w, dep }) => { const M = [[u[0], v[0], w[0]], [u[1], v[1], w[1]], [u[2], v[2], w[2]]].map(l => l.slice()); let r = 0; for (let c = 0; c < 3; c++) { const p = M.findIndex((l, i) => i >= r && Math.abs(l[c]) > 1e-9); if (p < 0) continue; [M[r], M[p]] = [M[p], M[r]]; for (let i = r + 1; i < 3; i++) { const f = M[i][c] / M[r][c]; M[i] = M[i].map((x, j) => x - f * M[r][j]); } r++; } return (r < 3) === dep; }) }; },
() => { const a = sauf(-3, 3, 0), b = sauf(-3, 3, 0), u = [1, 0, ent(-3, 3)], v = [0, 1, sauf(-3, 3, 0)], w = plus(fois(a, u), fois(b, v));
  return { type: 'nombre', avant: `${m_} =`, ok: [w[2], 1], q: `Pour quelle valeur de ${m_} les vecteurs ${col(...u)}, ${col(...v)} et ${col(n(w[0]), n(w[1]), m_)} sont-ils linéairement dépendants ?`,
    aide: `Les deux premières composantes imposent les coefficients de la combinaison.`, expl: `Le 3ᵉ vecteur doit être ${n(a)} fois le 1ᵉʳ ${b < 0 ? 'moins' : 'plus'} ${n(Math.abs(b))} fois le 2ᵉ : ${m_} = ${par(a)} · ${par(u[2])} + ${par(b)} · ${par(v[2])} = ${n(w[2])}.`, verif: () => det3(u, v, w) === 0 && det3(u, v, [w[0], w[1], w[2] + 1]) !== 0 }; },
() => { let u, v; do { [u, v] = libres(); } while (u[0] * v[1] === u[1] * v[0]); const a = sauf(-3, 3, 0), b = sauf(-3, 3, 0), w = plus(fois(a, u), fois(b, v));
  return { type: 'cadrans', d: [{ n: a_, min: -5, max: 5, v: 0 }, { n: b_, min: -5, max: 5, v: 0 }], ok: [a, b], q: `Décompose ${V('w')} = ${col(...w)} sous la forme ${a_} ${V('u')} + ${b_} ${V('v')}, avec ${V('u')} = ${col(...u)} et ${V('v')} = ${col(...v)}.`,
    aide: `Écris un système avec les deux premières composantes, puis contrôle avec la troisième.`, expl: `${V('w')} = ${som([[a, V('u')], [b, V('v')]])}.`, verif: () => { const d = u[0] * v[1] - u[1] * v[0]; return proche((w[0] * v[1] - w[1] * v[0]) / d, a) && proche((u[0] * w[1] - u[1] * w[0]) / d, b) && a * u[2] + b * v[2] === w[2]; } }; },
() => { const oui = [['AB', 'AD', 'AE'], ['AB', 'AC', 'AF'], ['AC', 'AF', 'AH'], ['AG', 'AB', 'AD'], ['EG', 'BF', 'AB'], ['BD', 'BE', 'BC']], non = [['AB', 'AC', 'AD'], ['AB', 'CD', 'AE'], ['AB', 'EF', 'HG'], ['AC', 'EG', 'BD'], ['AE', 'AC', 'AG'], ['AD', 'BF', 'AH'], ['AB', 'DC', 'BG']];
  const L = mel([...mel(oui).slice(0, 2), ...mel(non).slice(0, 2)]), est = t => oui.includes(t);
  return { ...multi(L.map(t => [`(${t.map(V).join(', ')})`, est(t)])), q: `Coche les triplets qui forment une base de l'espace.${cube()}`,
    aide: `Trois vecteurs forment une base s'ils ne sont pas parallèles à un même plan.`, expl: `Bases : ${L.filter(est).map(t => `(${t.map(V).join(', ')})`).join(' et ')}.`, verif: () => L.every(t => (det3(...t.map(CU)) !== 0) === est(t)) }; },
() => { const A = t3(-3, 3), [u, v] = libres(), B = plus(A, u), Cc = plus(A, v), D = plus(A, plus(fois(un([1, 2, -1]), u), fois(un([1, -1, 2]), v))), nrm = croix(u, v), F = []; let t = 0; while (F.length < 3 && t++ < 200) { const Q = D.slice(); Q[ent(0, 2)] += un([-3, -2, -1, 1, 2, 3]); if (sc(nrm, AB(A, Q)) && !F.some(f => egal(f, Q))) F.push(Q); }
  if (F.length < 3 || [B, Cc].some(p => egal(p, D)) || egal(A, D)) return s2[5]();
  return { ...choix(P3(D), F.map(P3)), q: `Lequel de ces points appartient au plan <i>ABC</i>, avec <i>A</i>${P3(A)}, <i>B</i>${P3(B)} et <i>C</i>${P3(Cc)} ?`,
    aide: `<i>D</i> est dans le plan si ${V('AD')} est une combinaison de ${V('AB')} et ${V('AC')}.`, expl: `${V('AD')} = ${P3(AB(A, D))} est une combinaison de ${P3(u)} et ${P3(v)} pour ${P3(D)} seulement.`, verif: () => det3(u, v, AB(A, D)) === 0 && F.every(f => det3(u, v, AB(A, f)) !== 0) }; },
() => { const [u, v, w] = un([['u', 'v', 'w'], ['r', 's', 't'], ['e', 'f', 'g'], ['p', 'q', 'r'], ['d', 'e', 'h'], ['a', 'b', 'c'], ['i', 'j', 'k']]);
  return { type: 'ordre', lignes: [`Poser ${V(w)} = ${a_} ${V(u)} + ${b_} ${V(v)}`, `Écrire un système de trois équations en ${a_} et ${b_}`, `Résoudre deux des équations`, `Remplacer ${a_} et ${b_} dans la troisième`, `Conclure selon que l'égalité est vraie ou fausse`], q: `${V(u)} et ${V(v)} ne sont pas colinéaires. Comment savoir si (${V(u)}, ${V(v)}, ${V(w)}) est une base ? Ordonne la méthode.`,
    aide: `On commence par supposer une dépendance, puis on la met à l'épreuve.`, expl: `Si la 3ᵉ équation est vérifiée, les vecteurs sont dépendants ; sinon ils forment une base.`, verif: () => { const x = [1, 0, 2], y = [0, 1, 3], z = plus(x, y); return det3(x, y, z) === 0 && det3(x, y, [z[0], z[1], z[2] + 1]) !== 0; } }; },
() => { const k = sauf(2, 6, 0), l = sauf(2, 6, k), [u, v, w] = un([['u', 'v', 'w'], ['a', 'b', 'c'], ['r', 's', 't']]);
  const vr = [[`${V(u)}, ${V(v)} et ${k} ${V(u)} − ${l} ${V(v)} sont toujours dépendants`, true], [`Si ${V(w)} = ${V('0')}, alors (${V(u)}, ${V(v)}, ${V(w)}) n'est pas une base`, true], [`Si ${V(u)} et ${V(v)} sont colinéaires, (${V(u)}, ${V(v)}, ${V(w)}) sont dépendants`, true]], fa = [[`Trois vecteurs deux à deux non colinéaires sont indépendants`, false], [`Trois vecteurs dépendants sont forcément deux à deux colinéaires`, false], [`Si (${V(u)}, ${V(v)}, ${V(w)}) est une base, (${V(u)}, ${V(v)}, ${V(u)} + ${V(v)}) en est une aussi`, false], [`Deux vecteurs non colinéaires suffisent pour former une base de l'espace`, false]];
  const L = [...mel(vr).slice(0, 2), ...mel(fa).slice(0, 2)];
  return { ...multi(L), q: `Coche les affirmations <b>toujours</b> vraies (dans l'espace).`, aide: `Cherche un contre-exemple : par exemple ${P3([1, 0, 0])}, ${P3([0, 1, 0])} et leur somme.`,
    expl: `Vraies : ${L.filter(e => e[1]).map(e => e[0]).join(' ; ')}. Contre-exemple classique : ${P3([1, 0, 0])}, ${P3([0, 1, 0])}, ${P3([1, 1, 0])}.`,
    verif: () => { const x = [1, 0, 0], y = [0, 1, 0], z = plus(x, y); return det3(x, y, plus(fois(k, x), fois(-l, y))) === 0 && det3(x, y, z) === 0 && !nul(croix(x, z)) && !nul(croix(y, z)) && L.filter(e => e[1]).length === 2; } }; },
() => { const u = [1, 2, ent(-2, 2)], a = sauf(1, 4, 0), v = [sauf(2, 4, 0), 1, ent(-2, 2)], w = plus(u, fois(a, v)), prenom = un(['Nora', 'Sacha', 'Milo', 'Inès', 'Loïc', 'Zoé']);
  const bon = `Faux : ${V('w')} = ${V('u')} + ${a === 1 ? '' : a + ' '}${V('v')}, ils sont dépendants.`;
  return { ...choix(bon, [`Vrai : si aucun n'est multiple d'un autre, ils sont indépendants.`, `Vrai : aucune composante des trois vecteurs ne les rend proportionnels.`, `Faux : ${V('w')} est un multiple de ${V('u')}.`]), q: `${V('u')} = ${col(...u)}, ${V('v')} = ${col(...v)}, ${V('w')} = ${col(...w)}. ${prenom} affirme : « ils sont deux à deux non colinéaires, donc indépendants ». Qu'en penses-tu ?`,
    aide: `Essaie d'additionner ${V('u')} et un multiple de ${V('v')}.`, expl: `${V('w')} = ${V('u')} + ${a === 1 ? '' : a + ' '}${V('v')}. La non-colinéarité deux à deux ne suffit pas.`, verif: () => det3(u, v, w) === 0 && !nul(croix(u, v)) && !nul(croix(u, w)) && !nul(croix(v, w)) }; },
() => { const x = sauf(-3, 3, 0), y = sauf(-3, 3, 0), z = sauf(-3, 3, 0), e1 = [1, 1, 0], e2 = [0, 1, 1], e3 = [1, 0, 1], w = plus(plus(fois(x, e1), fois(y, e2)), fois(z, e3)), qui = ent(0, 2), noms = ['<i>x</i>', '<i>y</i>', '<i>z</i>'];
  return { type: 'nombre', avant: `${noms[qui]} =`, ok: [[x, y, z][qui], 1], q: `Dans la base ${V('e')}₁ ${P3(e1)}, ${V('e')}₂ ${P3(e2)}, ${V('e')}₃ ${P3(e3)}, on écrit ${P3(w)} = <i>x</i> ${V('e')}₁ + <i>y</i> ${V('e')}₂ + <i>z</i> ${V('e')}₃. Que vaut ${noms[qui]} ?`,
    aide: `Écris les trois équations, puis additionne-les toutes pour obtenir <i>x</i> + <i>y</i> + <i>z</i>.`, expl: `<i>x</i> + <i>z</i> = ${n(w[0])}, <i>x</i> + <i>y</i> = ${n(w[1])}, <i>y</i> + <i>z</i> = ${n(w[2])} : <i>x</i> = ${n(x)}, <i>y</i> = ${n(y)}, <i>z</i> = ${n(z)}.`,
    verif: () => { const s = (w[0] + w[1] + w[2]) / 2; return [s - w[2], s - w[0], s - w[1]][qui] === [x, y, z][qui]; } }; }
];

/* ---------- 3. Coordonnées dans l'espace ---------- */
const s3 = [
() => { const A = t3(-3, 3), [u, v] = libres(), B = plus(A, u), Cc = plus(B, v), D = plus(A, v);
  return { type: 'cadrans', d: ['<i>x</i>', '<i>y</i>', '<i>z</i>'].map((nom, i) => ({ n: nom, min: -9, max: 9, v: D[i] === 0 ? 1 : 0 })), ok: D, q: `<i>ABCD</i> est un parallélogramme avec <i>A</i>${P3(A)}, <i>B</i>${P3(B)} et <i>C</i>${P3(Cc)}. Trouve <i>D</i>.`,
    aide: `${V('AD')} = ${V('BC')}.`, expl: `${V('BC')} = ${P3(v)}, donc <i>D</i>${P3(D)}.`, verif: () => egal(fois(.5, plus(A, Cc)), fois(.5, plus(B, D))) }; },
() => { const A = t3(-3, 3), u = [sauf(-2, 2, 0), sauf(-3, 3, 0), sauf(-3, 3, 0)], k = un([2, 3, -1, -2]), B = plus(A, u), Cc = plus(A, fois(k, u)), i = ent(1, 2), pos = [0, 1, 2].map(j => j === i ? m_ : n(Cc[j]));
  return { type: 'nombre', avant: `${m_} =`, ok: [Cc[i], 1], q: `<i>A</i>${P3(A)}, <i>B</i>${P3(B)} et <i>C</i>(${pos.join(' ; ')}) sont alignés. Que vaut ${m_} ?`,
    aide: `Cherche le réel ${k_} tel que ${V('AC')} = ${k_} ${V('AB')}.`, expl: `${V('AB')} = ${P3(u)} et la première composante donne ${k_} = ${n(k)}. Donc ${m_} = ${n(A[i])} + ${par(k)} · ${par(u[i])} = ${n(Cc[i])}.`, verif: () => nul(croix(AB(A, B), AB(A, Cc))) }; },
() => { const a = un([2, 4, 6]), [X, Y] = un([['A', 'G'], ['B', 'H'], ['C', 'E'], ['D', 'F'], ['B', 'G'], ['C', 'H'], ['E', 'G'], ['F', 'H'], ['A', 'F'], ['D', 'G']]), t = un([.5, .5, .25, .75]), M = [0, 1, 2].map(i => a * (C[X][i] + t * (C[Y][i] - C[X][i])));
  return { type: 'cadrans', d: ['<i>x</i>', '<i>y</i>', '<i>z</i>'].map((nom, i) => ({ n: nom, min: 0, max: 6, pas: .5, v: M[i] === 0 ? 1 : 0 })), ok: M, q: `Le cube a une arête de ${a}. Dans le repère d'origine <i>A</i>, avec les axes <i>AB</i>, <i>AD</i>, <i>AE</i> (unité 1), donne les coordonnées de <i>M</i> tel que ${V(X + 'M')} = ${rat(t * 4, 4)} ${V(X + Y)}.${cube({ seg: [[X, Y, 'alerte', true]] })}`,
    aide: `Cherche d'abord les coordonnées de <i>${X}</i> et <i>${Y}</i>, puis <i>M</i> = <i>${X}</i> + coefficient · ${V(X + Y)}.`, expl: `<i>${X}</i>${P3(fois(a, C[X]))}, <i>${Y}</i>${P3(fois(a, C[Y]))}, donc <i>M</i>${P3(M)}.`, verif: () => egal(M, plus(fois(a * (1 - t), C[X]), fois(a * t, C[Y]))) }; },
() => { const A = t3(-4, 4), u = fois(un([1, 2]), vrai3()), k = un([2, 3]), v = fois(k + 1, u), B = plus(A, v), M = plus(A, fois(k, u)), r = rat(k, k + 1);
  return { ...choix(P3(M), distincts(P3(M), [P3(plus(A, u)), P3(plus(B, fois(k, u))), P3(fois(k / (k + 1), B)), P3(moins(M, u)), P3(plus(M, [1, 0, -1]))], 3)), q: `<i>A</i>${P3(A)} et <i>B</i>${P3(B)}. Où est le point <i>M</i> tel que ${V('AM')} = ${r} ${V('AB')} ?`,
    aide: `On part de <i>A</i> et on avance d'une fraction du vecteur ${V('AB')}.`, expl: `${V('AB')} = ${P3(v)}, ${r} ${V('AB')} = ${P3(fois(k, u))}, donc <i>M</i>${P3(M)}.`, verif: () => egal(M, fois(1 / (k + 1), plus(A, fois(k, B)))) }; },
() => { const G = t3(-3, 3), A = t3(-4, 4), B = t3(-4, 4), Cc = moins(moins(fois(3, G), A), B);
  const i = ent(0, 2), nom = ['abscisse', 'ordonnée', 'cote'][i];
  return { type: 'nombre', avant: `${nom} de <i>C</i> :`, ok: [Cc[i], 1], q: `<i>G</i>${P3(G)} est le centre de gravité du triangle <i>ABC</i>, avec <i>A</i>${P3(A)} et <i>B</i>${P3(B)}. Quelle est ${i === 2 ? 'la cote' : 'l\'' + nom} de <i>C</i> ?`,
    aide: `Les coordonnées de <i>G</i> sont les moyennes de celles de <i>A</i>, <i>B</i>, <i>C</i>. Inverse la formule.`, expl: `<i>C</i> = 3<i>G</i> − <i>A</i> − <i>B</i> = ${P3(Cc)}.`, verif: () => [0, 1, 2].every(i => (A[i] - G[i]) + (B[i] - G[i]) + (Cc[i] - G[i]) === 0) }; },
() => { const k = un([2, 3, 4, -1, -2]), I = [sauf(-4, 4, 0), sauf(-4, 4, 0), 0], u = [sauf(-2, 2, 0), sauf(-2, 2, 0), sauf(-2, 2, 0)], A = plus(I, u), B = plus(I, fois(k === -1 ? -1 : k, u));
  if (egal(A, B) || nul(AB(A, B))) return s3[5]();
  return { ...choix(P3(I), distincts(P3(I), [P3([A[0], A[1], 0]), P3([B[0], B[1], 0]), P3(plus(I, [1, -1, 0])), P3([I[1], I[0], 0]), P3(moins(I, u))], 3)), q: `En quel point la droite <i>AB</i> perce-t-elle le plan <i>Oxy</i>, avec <i>A</i>${P3(A)} et <i>B</i>${P3(B)} ?`,
    aide: `Un point de la droite s'écrit <i>A</i> + ${k_} ${V('AB')}. Sur <i>Oxy</i>, la troisième coordonnée est nulle.`, expl: `On annule la cote : <i>A</i> + ${k_} ${V('AB')} donne ${P3(I)}.`, verif: () => { const d = AB(A, B), t = -A[2] / d[2]; return egal(plus(A, fois(t, d)), I); } }; },
() => { const A = t3(-3, 3), u = vrai3(-2, 2), B = plus(A, u), k = mel([2, 3, -1, -2, 4]), on = [plus(A, fois(k[0], u)), plus(A, fois(k[1], u))], hors = []; while (hors.length < 2) { const q = plus(A, fois(k[2 + hors.length], u)); q[ent(0, 2)] += un([-1, 1]); if (!nul(croix(u, AB(A, q))) && !hors.some(h => egal(h, q))) hors.push(q); }
  return { ...multi([...on.map(p => [P3(p), true]), ...hors.map(p => [P3(p), false])]), q: `Coche les points alignés avec <i>A</i>${P3(A)} et <i>B</i>${P3(B)}.`,
    aide: `${V('AM')} doit être un multiple de ${V('AB')} = ${P3(u)}, avec le même facteur sur les trois composantes.`, expl: `Alignés : ${on.map(P3).join(' et ')}.`, verif: () => on.every(p => nul(croix(u, AB(A, p)))) && hors.every(p => !nul(croix(u, AB(A, p)))) }; },
() => { const cas = ent(0, 3), A = t3(-3, 3), a = ent(1, 3), b = sauf(1, 3, a), h = ent(1, 3); let u, v, D, Cc;
  u = [a, b, 0]; v = cas === 0 ? [-b, a, h] : cas === 1 ? [0, 0, h] : [b, a, h]; const B = plus(A, u); if (cas === 1) v = [-b, a, 0]; D = plus(A, v); Cc = plus(B, v); let bon = cas === 0 ? 'un rectangle non carré' : cas === 1 ? 'un carré' : 'un parallélogramme non rectangle';
  if (cas === 3) { Cc = plus(D, fois(2, u)); bon = 'un trapèze non parallélogramme'; }
  const l = w => sc(w, w), d = AB(A, D), r = sc(u, d) === 0;
  if (cas === 0 && l(u) === l(d)) return s3[7]();
  return { ...choix(bon, ['un rectangle non carré', 'un carré', 'un parallélogramme non rectangle', 'un trapèze non parallélogramme'].filter(x => x !== bon)), q: `<i>A</i>${P3(A)}, <i>B</i>${P3(B)}, <i>C</i>${P3(Cc)}, <i>D</i>${P3(D)}. Le quadrilatère <i>ABCD</i> est…`,
    aide: `Compare ${V('AB')} et ${V('DC')}, puis calcule ${V('AB')}${PS}${V('AD')} et les longueurs.`, expl: `${V('AB')} = ${P3(u)}, ${V('DC')} = ${P3(AB(D, Cc))}, ${V('AB')}${PS}${V('AD')} = ${n(sc(u, d))}, |<i>AB</i>|² = ${l(u)}, |<i>AD</i>|² = ${l(d)}.`,
    verif: () => { const p = egal(AB(A, B), AB(D, Cc)), dr = sc(AB(A, B), AB(A, D)) === 0, lg = l(AB(A, B)) === l(AB(A, D)); return bon === (!p ? 'un trapèze non parallélogramme' : dr ? (lg ? 'un carré' : 'un rectangle non carré') : 'un parallélogramme non rectangle') && nul(croix(AB(A, B), AB(D, Cc))); } }; },
() => { const A = t3(-3, 3), [u, v] = libres(), B = plus(A, u), Cc = plus(A, v), D = plus(A, plus(u, fois(2, v)));
  return { type: 'ordre', lignes: [`Calculer ${V('AB')} = ${P3(u)}, ${V('AC')} = ${P3(v)}, ${V('AD')} = ${P3(AB(A, D))}`, `Poser ${V('AD')} = ${a_} ${V('AB')} + ${b_} ${V('AC')}`, `Trouver ${a_} et ${b_} avec deux des trois composantes`, `Vérifier la troisième composante`, `Conclure : les quatre points sont dans un même plan`], q: `On montre que <i>A</i>${P3(A)}, <i>B</i>${P3(B)}, <i>C</i>${P3(Cc)}, <i>D</i>${P3(D)} sont dans un même plan. Ordonne la preuve.`,
    aide: `On a besoin des vecteurs avant de pouvoir écrire une combinaison.`, expl: `Ici ${V('AD')} = ${V('AB')} + 2 ${V('AC')}.`, verif: () => det3(u, v, AB(A, D)) === 0 }; },
() => { const A = [sauf(-5, 5, 0), sauf(-5, 5, 0), sauf(-5, 5, 0)], o = A.map(v => v); const L = mel([['à l’origine', [-1, -1, -1]], ['au plan <i>Oxy</i>', [1, 1, -1]], ['au plan <i>Oxz</i>', [1, -1, 1]], ['au plan <i>Oyz</i>', [-1, 1, 1]], ['à l’axe <i>Oz</i>', [-1, -1, 1]], ['à l’axe <i>Ox</i>', [1, -1, -1]]]).slice(0, 4), img = e => A.map((v, i) => v * e[1][i]);
  return { type: 'paires', L: L.map(e => `Symétrique par rapport ${e[0]}`), R: L.map(e => P3(img(e))), q: `Associe chaque symétrique du point <i>A</i>${P3(A)}.`, aide: `On change le signe des coordonnées qui ne sont pas « dans » l'élément de symétrie.`,
    expl: L.map(e => `${e[0]} : ${P3(img(e))}`).join(' ; '), verif: () => new Set(L.map(e => P3(img(e)))).size === 4 && L.every(e => { const q = img(e), M = fois(.5, plus(A, q)); return e[1].every((s, i) => s === 1 ? M[i] === A[i] : M[i] === 0); }) }; }
];

/* ---------- 4. Produit scalaire ---------- */
const cosd = { 60: .5, 90: 0, 120: -.5 };
const s4 = [
() => { const a = 2 * ent(1, 4), b = 2 * ent(1, 4), th = un([60, 120]), k = ent(1, 3), uv = a * b * cosd[th], r = a * a - k * b * b + (1 - k) * uv;
  return { type: 'nombre', avant: '=', ok: [r, 1], q: `|${V('u')}| = ${a}, |${V('v')}| = ${b} et leur angle vaut ${th}°. Calcule (${V('u')} + ${V('v')})${PS}(${V('u')} − ${k === 1 ? '' : k + ' '}${V('v')}).`,
    aide: `Distribue comme avec des nombres, puis calcule ${V('u')}${PS}${V('v')} avec le cosinus.`, expl: `${V('u')}${PS}${V('v')} = ${n(uv)} ; |${V('u')}|² ${k === 1 ? '' : `+ (1 − ${k}) ${V('u')}${PS}${V('v')} `}− ${k === 1 ? '' : k + ' '}|${V('v')}|² = ${n(r)}.`,
    verif: () => { const t = th * Math.PI / 180, u = [a, 0], v = [b * Math.cos(t), b * Math.sin(t)]; return proche(sc(plus(u, v), moins(u, fois(k, v))), r); } }; },
() => { const a = ent(2, 7), P = [['AB', 'AG'], ['AC', 'AG'], ['AB', 'EG'], ['AG', 'BD'], ['AF', 'AH'], ['AC', 'BD'], ['AB', 'GH'], ['AC', 'EG'], ['AF', 'CD'], ['AG', 'AG'], ['BD', 'BD'], ['AH', 'DE']], L = []; for (const p of mel(P)) { const v = sc(CU(p[0]), CU(p[1])) * a * a; if (L.length < 4 && !L.some(e => e.v === v)) L.push({ p, v }); }
  return { type: 'paires', L: L.map(e => `${V(e.p[0])}${PS}${V(e.p[1])}`), R: L.map(e => n(e.v)), q: `Le cube a une arête de ${a}. Associe chaque produit scalaire à sa valeur.${cube()}`,
    aide: `Projette un vecteur sur l'autre, ou décompose dans la base (${V('AB')}, ${V('AD')}, ${V('AE')}).`, expl: L.map(e => `${V(e.p[0])}${PS}${V(e.p[1])} = ${n(e.v)}`).join(' ; '), verif: () => L.every(e => sc(fois(a, CU(e.p[0])), fois(a, CU(e.p[1]))) === e.v) }; },
() => { const u = [sauf(-3, 3, 0), sauf(-3, 3, 0), sauf(-3, 3, 0)], k = sauf(-6, 6, 0), bons = [], faux = []; let t = 0;
  while ((bons.length < 2 || faux.length < 2) && t++ < 600) { const v = t3(-4, 4), p = sc(u, v); if (p === k && bons.length < 2 && !bons.some(w => egal(w, v))) bons.push(v); if (p !== k && Math.abs(p - k) < 5 && faux.length < 2 && !faux.some(w => egal(w, v))) faux.push(v); }
  if (bons.length < 2) return s4[2]();
  return { ...multi([...bons.map(v => [P3(v), true]), ...faux.map(v => [P3(v), false])]), q: `Repère orthonormé, ${V('u')} ${P3(u)}. Coche les vecteurs ${V('v')} tels que ${V('u')}${PS}${V('v')} = ${n(k)}.`,
    aide: `Produit des composantes de même rang, puis somme.`, expl: [...bons, ...faux].map(v => `${P3(v)} : ${n(sc(u, v))}`).join(' ; ') + '.', verif: () => bons.every(v => u[0] * v[0] + u[1] * v[1] + u[2] * v[2] === k) && faux.every(v => u[0] * v[0] + u[1] * v[1] + u[2] * v[2] !== k) }; },
() => { const L = []; const P = [['AB', 'BF'], ['AB', 'AC'], ['AB', 'CD'], ['AD', 'CG'], ['AC', 'BD'], ['AG', 'AE'], ['AF', 'BC'], ['AH', 'CB'], ['AF', 'FH'], ['AC', 'CF'], ['EG', 'AD'], ['BH', 'BA'], ['EG', 'BA'], ['AE', 'BD']], sg_ = p => Math.sign(sc(CU(p[0]), CU(p[1])));
  for (const s of [0, un([1, -1]), un([1, 0, -1]), un([1, -1])]) { const c = mel(P).find(p => sg_(p) === s && !L.includes(p)); if (c) L.push(c); }
  return { type: 'bascule', opts: ['positif', 'nul', 'négatif'], rows: mel(L).map(p => ({ l: `${V(p[0])}${PS}${V(p[1])}`, ok: [2, 1, 0][sg_(p) + 1] })), q: `Quel est le signe de chaque produit scalaire dans le cube ?${cube()}`,
    aide: `Compare les directions : angle aigu, droit ou obtus, quand les vecteurs partent d'un même point.`, expl: L.map(p => `${V(p[0])}${PS}${V(p[1])} : ${['négatif', 'nul', 'positif'][sg_(p) + 1]}`).join(' ; ') + '.', verif: () => L.every(p => { const u = CU(p[0]), v = CU(p[1]), d = (sc(plus(u, v), plus(u, v)) - sc(u, u) - sc(v, v)) / 2; return Math.sign(d) === sg_(p); }) }; },
() => { const a = ent(2, 6), b = ent(2, 6), m = ent(Math.abs(a - b) + 1, a + b - 1), g = pgcd(m * m - a * a - b * b, 2);
  return { type: 'nombre', avant: `${V('u')}${PS}${V('v')} =`, ok: [(m * m - a * a - b * b) / g, 2 / g], q: `|${V('u')}| = ${a}, |${V('v')}| = ${b} et |${V('u')} + ${V('v')}| = ${m}. Sans aucune coordonnée, calcule ${V('u')}${PS}${V('v')}.`,
    aide: `Développe |${V('u')} + ${V('v')}|² comme un carré d'une somme.`, expl: `${m * m} = ${a * a} + 2 ${V('u')}${PS}${V('v')} + ${b * b}, donc ${V('u')}${PS}${V('v')} = ${rat(m * m - a * a - b * b, 2)}.`,
    verif: () => { const x = (m * m - a * a - b * b) / (2 * a), y = Math.sqrt(b * b - x * x); return proche(Math.hypot(a + x, y), m); } }; },
() => { const L = [...mel([[`${V('u')}${PS}${V('v')} = ${V('v')}${PS}${V('u')}`, true], [`${V('u')}${PS}${V('u')} = |${V('u')}|²`, true], [`(${V('u')} − ${V('v')})${PS}(${V('u')} + ${V('v')}) = |${V('u')}|² − |${V('v')}|²`, true], [`(3 ${V('u')})${PS}(2 ${V('v')}) = 6 ${V('u')}${PS}${V('v')}`, true]]).slice(0, 2), ...mel([[`Si ${V('u')}${PS}${V('v')} = ${V('u')}${PS}${V('w')}, alors ${V('v')} = ${V('w')}`, false], [`Si ${V('u')}${PS}${V('v')} = 0, l'un des deux vecteurs est nul`, false], [`|${V('u')}${PS}${V('v')}| = |${V('u')}| |${V('v')}| pour tous les vecteurs`, false], [`(${V('u')}${PS}${V('v')}) ${V('w')} = ${V('u')} (${V('v')}${PS}${V('w')})`, false], [`|${V('u')} + ${V('v')}| = |${V('u')}| + |${V('v')}| pour tous les vecteurs`, false]]).slice(0, 2)], x = 3;
  return { ...multi(L), q: `Coche les égalités ou implications toujours vraies (vecteurs de l'espace).`, aide: `Pour réfuter, essaie deux vecteurs perpendiculaires, ou opposés.`,
    expl: `Vraies : ${L.filter(e => e[1]).map(e => e[0]).join(' ; ')}. Avec des vecteurs perpendiculaires, on contredit les autres.`,
    verif: () => { const u = [x, 0, 0], v = [0, 1, 0], w = [0, 0, 1]; return sc(u, v) === sc(u, w) && !egal(v, w) && sc(u, v) === 0 && !nul(u) && !nul(v) && L.filter(e => e[1]).length === 2; } }; },
() => { const h = ent(1, 6), ab = ent(3, 8), ac = sauf(-3, 8, 0), th = ent(2, 4), r = ab * ac;
  const fig = FIG.plan({ fen: [-4, 9, -2, 5], w: 300, axes: false, el: [{ t: 'vec', a: [0, 0], b: [ab, 0] }, { t: 'vec', a: [0, 0], b: [ac, th], c: 'alerte' }, { t: 'seg', a: [ac, th], b: [ac, 0], c: 'doux', tir: true }, ...[['A', 0, 0, 'bg'], ['B', ab, 0, 'bd'], ['C', ac, th, 'hd'], ['H', ac, 0, 'bd']].map(p => ({ t: 'point', x: p[1], y: p[2], nom: p[0], pos: p[3] }))] });
  return { type: 'nombre', avant: `${V('AB')}${PS}${V('AC')} =`, ok: [r, 1], q: `<i>H</i> est la projection de <i>C</i> sur la droite <i>AB</i>. Sur le quadrillage (un carreau vaut 1), calcule ${V('AB')}${PS}${V('AC')}.${fig}`,
    aide: `On a ${V('AB')}${PS}${V('AC')} = ${V('AB')}${PS}${V('AH')} : fais attention au sens de ${V('AH')}.`, expl: `${V('AB')}${PS}${V('AC')} = ${ac < 0 ? '−' : ''} |<i>AB</i>| · |<i>AH</i>| = ${n(ab)} · ${par(ac)} = ${n(r)}.`, verif: () => sc([ab, 0], [ac, th]) === r }; },
() => { const [u, v] = un([['u', 'v'], ['a', 'b'], ['r', 's'], ['p', 'q'], ['e', 'f'], ['m', 'n']]);
  return { type: 'ordre', lignes: [`|${V(u)} + ${V(v)}|² = (${V(u)} + ${V(v)})${PS}(${V(u)} + ${V(v)})`, `= ${V(u)}${PS}${V(u)} + ${V(u)}${PS}${V(v)} + ${V(v)}${PS}${V(u)} + ${V(v)}${PS}${V(v)}`, `= |${V(u)}|² + 2 ${V(u)}${PS}${V(v)} + |${V(v)}|²`, `Donc ${V(u)}${PS}${V(v)} = ½ (|${V(u)} + ${V(v)}|² − |${V(u)}|² − |${V(v)}|²)`], q: `Établis une formule qui donne ${V(u)}${PS}${V(v)} avec des longueurs seulement. Ordonne.`,
    aide: `Une norme au carré est le produit scalaire du vecteur par lui-même.`, expl: `Distributivité, puis commutativité, puis on isole ${V(u)}${PS}${V(v)}.`, verif: () => { const a = [1, 4, -2], b = [3, -1, 5]; return sc(a, b) === (sc(plus(a, b), plus(a, b)) - sc(a, a) - sc(b, b)) / 2; } }; },
() => { const [u, v, w] = un([['u', 'v', 'w'], ['a', 'b', 'c'], ['r', 's', 't'], ['p', 'q', 'm'], ['d', 'e', 'f'], ['g', 'h', 'i'], ['i', 'j', 'k']]), k = ent(1, 3), U = [k, 0, 0], W = [1, k, 0], Vv = [1, 0, 0], bon = `${V(u)} est orthogonal à ${V(v)} − ${V(w)} (ou l'un est nul)`;
  return { ...choix(bon, [`${V(v)} = ${V(w)}`, `${V(u)} est orthogonal à ${V(v)} et à ${V(w)}`, `${V(u)} est colinéaire à ${V(v)} − ${V(w)}`]), q: `On sait que ${V(u)}${PS}${V(v)} = ${V(u)}${PS}${V(w)}. Que peut-on <b>toujours</b> conclure ?`,
    aide: `Passe tout dans un même membre et mets ${V(u)} en évidence.`, expl: `${V(u)}${PS}(${V(v)} − ${V(w)}) = 0. On ne peut pas « simplifier » par ${V(u)}.`, verif: () => sc(U, Vv) === sc(U, W) && !egal(Vv, W) && sc(U, moins(Vv, W)) === 0 && sc(U, Vv) !== 0 }; },
() => { const a = ent(2, 6), b = ent(2, 6), th = un([60, 120]), uv = a * b * cosd[th], k = ent(2, 4), r = k * a * a + uv;
  return { ...choix(n(r), distincts(n(r), [n(k * a * a + a * b), n(k * a * a - uv), n(k * a + uv), n(k * a * a), n(k * a * a + 2 * uv)], 3)), q: `<i>ABC</i> a |<i>AB</i>| = ${a}, |<i>AC</i>| = ${b} et ${'<i>Â</i>'} = ${th}°. Que vaut ${V('AB')}${PS}(${k} ${V('AB')} + ${V('AC')}) ?`,
    aide: `Distribue, puis utilise ${V('AB')}${PS}${V('AB')} = |<i>AB</i>|².`, expl: `${k} · ${a * a} + ${a} · ${b} · cos ${th}° = ${n(r)}.`, verif: () => { const t = th * Math.PI / 180, B = [a, 0], Cc = [b * Math.cos(t), b * Math.sin(t)]; return proche(sc(B, plus(fois(k, B), Cc)), r); } }; }
];

/* ---------- 5. Orthogonalité, angles, longueurs ---------- */
const carres = [[[1, 2, 2], 3], [[2, 3, 6], 7], [[1, 4, 8], 9], [[2, 6, 9], 11], [[4, 4, 7], 9], [[2, 10, 11], 15]];
const lg = (a, c) => c === 1 ? n(a) : (a === 1 ? '' : n(a)) + rac(c);
const s5 = [
() => { const u = [sauf(-4, 4, 0), sauf(-4, 4, 0), 1], a = sauf(-5, 5, 0), b = sauf(-5, 5, 0), m = -(u[0] * a + u[1] * b);
  return { type: 'nombre', avant: `${m_} =`, ok: [m, 1], q: `Pour quel ${m_} les vecteurs ${col(...u)} et ${col(n(a), n(b), m_)} sont-ils orthogonaux (repère orthonormé) ?`,
    aide: `Orthogonalité : le produit scalaire est nul.`, expl: `${par(u[0])} · ${par(a)} + ${par(u[1])} · ${par(b)} + ${m_} = 0, donc ${m_} = ${n(m)}.`, verif: () => sc(u, [a, b, m]) === 0 }; },
() => { const p = sauf(-5, 5, 0), q = sauf(-5, 5, 0, p), s = p + q, pr = p * q;
  return { type: 'cadrans', libre: true, d: [{ n: `${m_}₁`, min: -6, max: 6, v: 0 }, { n: `${m_}₂`, min: -6, max: 6, v: 0 }], ok: [p, q], q: `Trouve les deux valeurs de ${m_} qui rendent ${V('u')} = (${m_} ; ${n(-s)} ; ${n(pr)}) et ${V('v')} = (${m_} ; ${m_} ; 1) orthogonaux (repère orthonormé).`,
    aide: `Le produit scalaire donne une équation du second degré en ${m_}.`, expl: `${m_}²${s ? ' ' + (s > 0 ? '−' : '+') + ' ' + (Math.abs(s) === 1 ? '' : Math.abs(s)) + m_ : ''}${sg(pr)} = 0 : ${m_} = ${n(p)} ou ${m_} = ${n(q)}.`, verif: () => [p, q].every(m => sc([m, -s, pr], [m, m, 1]) === 0) }; },
() => { const ang = un([60, 120, 90, 60, 120]), k = ent(1, 3), l = ent(1, 3), perm = mel([0, 1, 2]), sig = [un([1, -1]), un([1, -1]), un([1, -1])];
  const base = ang === 90 ? [[1, 1, 0], [1, -1, 0]] : ang === 60 ? [[1, 1, 0], [0, 1, 1]] : [[1, 1, 0], [0, -1, 1]], f = (w, c) => perm.map((p, i) => c * sig[i] * w[p]), u = f(base[0], k), v = f(base[1], l);
  return { ...choix(ang + '°', distincts(ang + '°', mel(['30°', '45°', '60°', '90°', '120°', '135°']), 3)), q: `Quel est l'angle entre ${V('u')} ${P3(u)} et ${V('v')} ${P3(v)} (repère orthonormé) ?`,
    aide: `cos <i>θ</i> = ${V('u')}${PS}${V('v')} divisé par |${V('u')}| · |${V('v')}|.`, expl: `${V('u')}${PS}${V('v')} = ${n(sc(u, v))}, |${V('u')}| = ${k === 1 ? '' : k}${rac(2)}, |${V('v')}| = ${l === 1 ? '' : l}${rac(2)} ; cos <i>θ</i> = ${rat(sc(u, v), 2 * k * l)}.`,
    verif: () => proche(Math.acos(sc(u, v) / Math.sqrt(sc(u, u) * sc(v, v))) * 180 / Math.PI, ang) }; },
() => { const [w, L] = un(carres), d = mel(w.map(c => c * un([-1, 1]))), A = t3(-4, 4), B = plus(A, d);
  return { type: 'nombre', avant: '|<i>AB</i>| =', ok: [L, 1], q: `Dans un repère orthonormé, quelle est la longueur |<i>AB</i>| avec <i>A</i>${P3(A)} et <i>B</i>${P3(B)} ?`,
    aide: `Calcule d'abord ${V('AB')}, puis la somme des carrés de ses composantes.`, expl: `${V('AB')} = ${P3(d)} ; |<i>AB</i>| = ${rac(sc(d, d))} = ${L}.`, verif: () => proche(Math.hypot(...AB(A, B)), L) }; },
() => { const cas = ent(0, 3), A = t3(-2, 2), a = ent(1, 3); let u, v, bon;
  if (cas === 0) { u = [a, a, 0]; v = [a, 0, a]; bon = 'équilatéral'; } else if (cas === 1) { const b = sauf(1, 3, a); u = [2 * a, 0, 0]; v = [a, a + b, b]; bon = 'isocèle non équilatéral, non rectangle'; } else if (cas === 2) { u = [2 * a, a, 0]; v = [-a, 2 * a, sauf(-4, 4, 0)]; bon = 'rectangle, non isocèle'; } else { u = [a, 2 * a, 2 * a]; v = [2 * a, a, -2 * a]; bon = 'rectangle et isocèle'; }
  const pm = mel([0, 1, 2]), B = plus(A, pm.map(i => u[i])), Cc = plus(A, pm.map(i => v[i])), l = [sc(AB(A, B), AB(A, B)), sc(AB(A, Cc), AB(A, Cc)), sc(AB(B, Cc), AB(B, Cc))];
  return { ...choix(bon, distincts(bon, mel(['équilatéral', 'isocèle non équilatéral, non rectangle', 'rectangle, non isocèle', 'rectangle et isocèle']), 3)), q: `Le triangle <i>ABC</i>, avec <i>A</i>${P3(A)}, <i>B</i>${P3(B)}, <i>C</i>${P3(Cc)}, est…`,
    aide: `Compare les carrés des trois côtés, puis teste Pythagore.`, expl: `Carrés des côtés : ${l.join(', ')} : ${bon}.`,
    verif: () => { const s = l.slice().sort((x, y) => x - y), eq = s[0] === s[2], iso = s[0] === s[1] || s[1] === s[2], r = s[0] + s[1] === s[2]; return bon === (eq ? 'équilatéral' : r ? (iso ? 'rectangle et isocèle' : 'rectangle, non isocèle') : 'isocèle non équilatéral, non rectangle'); } }; },
() => { const a = ent(1, 9), P = [['AB', 'AG', 1, 3], ['AB', 'AC', 1, 2], ['AC', 'AG', 2, 3], ['AG', 'AE', 1, 3], ['AF', 'AG', 2, 3], ['AH', 'AD', 1, 2]], [s, t, num, den] = un(P), bon = rat(1, 1).length ? (num === 1 && den === 3 ? fr(1, rac(3)) : num === 1 ? fr(rac(2), 2) : fr(rac(2), rac(3))) : '';
  return { ...choix(bon, distincts(bon, [fr(1, rac(3)), fr(rac(2), 2), fr(rac(2), rac(3)), fr(1, 2), fr(1, 3)], 3)), q: `Dans un cube d'arête ${a}, que vaut le cosinus de l'angle entre ${V(s)} et ${V(t)} ?${cube()}`,
    aide: `cos <i>θ</i> = produit scalaire divisé par le produit des longueurs.`, expl: `${V(s)}${PS}${V(t)} = ${sc(CU(s), CU(t)) * a * a} ; les longueurs sont ${lg(a, sc(CU(s), CU(s)))} et ${lg(a, sc(CU(t), CU(t)))}. Donc cos <i>θ</i> = ${bon}.`,
    verif: () => proche(sc(CU(s), CU(t)) / Math.sqrt(sc(CU(s), CU(s)) * sc(CU(t), CU(t))), Math.sqrt(num / den)) }; },
() => { const u = [sauf(-3, 3, 0), sauf(-3, 3, 0), sauf(-3, 3, 0)], o = [], non = []; let t = 0; while (o.length < 2 && t++ < 100) { const v = [ent(-4, 4), ent(-4, 4), 0]; const z = -(u[0] * v[0] + u[1] * v[1]) / u[2]; v[2] = z; if (Number.isInteger(z) && !nul(v) && !o.some(w => egal(w, v))) o.push(v); }
  t = 0; while (non.length < 2 && t++ < 100) { const v = vrai3(-4, 4); if (sc(u, v) && !non.some(w => egal(w, v))) non.push(v); }
  if (o.length < 2) return s5[6]();
  return { ...multi([...o.map(v => [P3(v), true]), ...non.map(v => [P3(v), false])]), q: `Coche les vecteurs orthogonaux à ${V('u')} ${P3(u)} (repère orthonormé).`, aide: `Calcule chaque produit scalaire.`,
    expl: [...o, ...non].map(v => `${P3(v)} : ${n(sc(u, v))}`).join(' ; ') + '.', verif: () => o.every(v => sc(u, v) === 0) && non.every(v => sc(u, v) !== 0) }; },
() => { const I = t3(-3, 3), [w, R] = un(carres), d = mel(w.map(c => c * un([-1, 1]))), A = moins(I, d), B = plus(I, d);
  return { type: 'nombre', avant: 'rayon =', ok: [R, 1], q: `Les points <i>M</i> tels que ${V('MA')}${PS}${V('MB')} = 0, avec <i>A</i>${P3(A)} et <i>B</i>${P3(B)}, forment une sphère. Quel est son rayon ?`,
    aide: `<i>M</i> voit [<i>AB</i>] sous un angle droit. Le centre est le milieu de [<i>AB</i>].`, expl: `${V('MA')}${PS}${V('MB')} = |<i>MI</i>|² − ¼ |<i>AB</i>|², donc rayon = ½ |<i>AB</i>| = ${R}.`, verif: () => { const M = plus(I, [R, 0, 0]); return sc(AB(M, A), AB(M, B)) === 0 && proche(Math.hypot(...AB(A, B)), 2 * R); } }; },
() => { const L = []; const A = t3(-2, 2); let B, Cc; do { B = plus(A, vrai3(-3, 3)); Cc = plus(A, vrai3(-3, 3)); } while (nul(croix(AB(A, B), AB(A, Cc))));
  const s = [sc(AB(A, B), AB(A, Cc)), sc(AB(B, A), AB(B, Cc)), sc(AB(Cc, A), AB(Cc, B))], cl = x => x > 0 ? 0 : x === 0 ? 1 : 2;
  return { type: 'bascule', opts: ['aigu', 'droit', 'obtus'], rows: ['A', 'B', 'C'].map((nm, i) => ({ l: `Angle en <i>${nm}</i>`, ok: cl(s[i]) })), q: `Quelle est la nature de chaque angle du triangle <i>ABC</i>, avec <i>A</i>${P3(A)}, <i>B</i>${P3(B)}, <i>C</i>${P3(Cc)} ?`,
    aide: `Le signe du produit scalaire des deux vecteurs partant du sommet donne la réponse.`, expl: `En <i>A</i> : ${n(s[0])} ; en <i>B</i> : ${n(s[1])} ; en <i>C</i> : ${n(s[2])}.`, verif: () => { const l = [sc(AB(B, Cc), AB(B, Cc)), sc(AB(A, Cc), AB(A, Cc)), sc(AB(A, B), AB(A, B))]; return [0, 1, 2].every(i => cl(l[(i + 1) % 3] + l[(i + 2) % 3] - l[i]) === cl(s[i])); } }; },
() => { const x = sauf(-5, 5, 0), a = sauf(-3, 3, 0), dy = sauf(-4, 4, 0), dz = sauf(-4, 4, 0), h = ent(1, 3) * un([-1, 1]); const A = [x + a, dy, dz], B = [x - a, dz, dy];
  return { type: 'cadrans', d: [{ n: '<i>x</i>', min: -6, max: 6, v: x === 6 ? 0 : 6 }], ok: [x], q: `Quel point <i>M</i>(<i>x</i> ; 0 ; 0) de l'axe <i>Ox</i> est à égale distance de <i>A</i>${P3(A)} et <i>B</i>${P3(B)} ?`,
    aide: `Écris |<i>MA</i>|² = |<i>MB</i>|² : les termes en <i>x</i>² se simplifient.`, expl: `(<i>x</i>${pl(-A[0])})² + ${dy * dy + dz * dz} = (<i>x</i>${pl(-B[0])})² + ${dy * dy + dz * dz}, d'où <i>x</i> = ${n(x)}.`, verif: () => sc(AB([x, 0, 0], A), AB([x, 0, 0], A)) === sc(AB([x, 0, 0], B), AB([x, 0, 0], B)) && A[0] !== B[0] }; }
];

/* ---------- 6. Al-Kashi et démonstrations ---------- */
const s6 = [
() => { const b = ent(2, 8), c = ent(2, 8), th = un([60, 120]), s = b * b + c * c + (th === 60 ? -b * c : b * c), bon = racs(s);
  return { ...choix(bon, distincts(bon, [racs(b * b + c * c), racs(Math.abs(s + (th === 60 ? 2 : -2) * b * c) || 1), racs(Math.max(1, b * b + c * c + (th === 60 ? -2 : 2) * b * c)), n(b + c), racs(s + 3)], 3)), q: `Dans <i>ABC</i> : |<i>AB</i>| = ${c}, |<i>AC</i>| = ${b} et ${'<i>Â</i>'} = ${th}°. Que vaut |<i>BC</i>| ?`,
    aide: `Al-Kashi : <i>a</i>² = <i>b</i>² + <i>c</i>² − 2<i>bc</i> cos <i>Â</i>. Attention au signe du cosinus.`, expl: `<i>a</i>² = ${b * b} + ${c * c} ${th === 60 ? '−' : '+'} ${b * c} = ${s}, donc |<i>BC</i>| = ${bon}.`, verif: () => { const t = th * Math.PI / 180; return proche(Math.hypot(b * Math.cos(t) - c, b * Math.sin(t)) ** 2, s); } }; },
() => { let a, b, c; do { a = ent(2, 9); b = ent(2, 9); c = ent(2, 9); } while (a >= b + c || b >= a + c || c >= a + b); const num = b * b + c * c - a * a, g = pgcd(num, 2 * b * c);
  return { type: 'nombre', avant: `cos ${'<i>Â</i>'} =`, ok: [num / g, 2 * b * c / g], q: `Dans <i>ABC</i> : |<i>BC</i>| = ${a}, |<i>CA</i>| = ${b}, |<i>AB</i>| = ${c}. Calcule cos <i>Â</i> (fraction exacte).`,
    aide: `Isole le cosinus dans la relation d'Al-Kashi. Le côté <i>a</i> est en face de <i>A</i>.`, expl: `cos <i>Â</i> = ${fr(`${b * b} + ${c * c} − ${a * a}`, `2 · ${b} · ${c}`)} = ${rat(num, 2 * b * c)}.`, verif: () => { const x = num / (2 * c), y = Math.sqrt(b * b - x * x); return proche(Math.hypot(x - c, y), a); } }; },
() => { const [A, B, Cc] = un([['A', 'B', 'C'], ['P', 'Q', 'R'], ['K', 'L', 'M'], ['D', 'E', 'F'], ['R', 'S', 'T'], ['M', 'N', 'P']]);
  return { type: 'ordre', lignes: [`|<i>${B}${Cc}</i>|² = |${V(B + A)} + ${V(A + Cc)}|²`, `= |${V(A + Cc)} − ${V(A + B)}|²`, `= |${V(A + Cc)}|² + |${V(A + B)}|² − 2 ${V(A + B)}${PS}${V(A + Cc)}`, `= |<i>${A}${Cc}</i>|² + |<i>${A}${B}</i>|² − 2 |<i>${A}${B}</i>| |<i>${A}${Cc}</i>| cos <i>${A}̂</i>`], q: `Démontre Al-Kashi dans le triangle <i>${A}${B}${Cc}</i>. Ordonne les lignes.`,
    aide: `On part du côté opposé à <i>${A}</i>, qu'on décompose en passant par <i>${A}</i>.`, expl: `Chasles, puis le carré d'une différence, puis la définition du produit scalaire.`, verif: () => { const b = [5, 1, 2], c = [-1, 4, 3]; return sc(moins(c, b), moins(c, b)) === sc(c, c) + sc(b, b) - 2 * sc(b, c); } }; },
() => { const p = ent(2, 9), q = sauf(2, 9, p), cas = ent(0, 1), [A, B, Cc, D] = un([['A', 'B', 'C', 'D'], ['K', 'L', 'M', 'N'], ['P', 'Q', 'R', 'S'], ['E', 'F', 'G', 'H'], ['R', 'S', 'T', 'U']]), AB_ = V(A + B), AD_ = V(A + D);
  const lst = [`|<i>${A}${B}</i>| = |<i>${A}${D}</i>| (losange)`, `<i>${A}̂</i> = 90° (rectangle)`, `${AB_} = ${AD_}`, `${AB_}${PS}${AD_} = |<i>${A}${B}</i>|²`], bon = lst[cas];
  return { ...choix(bon, lst.filter(x => x !== bon)), q: `<i>${A}${B}${Cc}${D}</i> est un parallélogramme. Ses diagonales ${cas ? 'ont la même longueur' : 'sont perpendiculaires'} si et seulement si…`,
    aide: `Écris les diagonales ${V(A + Cc)} = ${AB_} + ${AD_} et ${V(B + D)} = ${AD_} − ${AB_}, puis ${cas ? 'compare leurs normes au carré' : 'multiplie-les scalairement'}.`,
    expl: cas ? `|${V(A + Cc)}|² − |${V(B + D)}|² = 4 ${AB_}${PS}${AD_} : nul si et seulement si l'angle est droit.` : `${V(A + Cc)}${PS}${V(B + D)} = |<i>${A}${D}</i>|² − |<i>${A}${B}</i>|² : nul si et seulement si les côtés ont la même longueur.`,
    verif: () => { const test = (u, v) => cas ? sc(plus(u, v), plus(u, v)) === sc(moins(v, u), moins(v, u)) : sc(plus(u, v), moins(v, u)) === 0; return cas ? test([p, 0], [0, q]) && !test([p, 0], [1, q]) : test([p, 0], [0, p]) && test([5, 0], [3, 4]) && !test([p, 0], [0, q]); } }; },
() => { const m = ent(2, 6), h = ent(1, 6), c = un([1, 2, 3]), B = [-c, 0], Cc = [c, 0], A = [m * (c > 0 ? 1 : 1) - 2, h]; const AB2 = sc(AB(A, B), AB(A, B)), AC2 = sc(AB(A, Cc), AB(A, Cc)), AM2 = sc(A, A);
  return { type: 'cadrans', d: [{ n: '|<i>AM</i>|²', min: 0, max: 60, v: 0 }], ok: [AM2], q: `Théorème de la médiane : <i>M</i> est le milieu de [<i>BC</i>], |<i>AB</i>|² = ${AB2}, |<i>AC</i>|² = ${AC2} et |<i>BC</i>| = ${2 * c}. Que vaut |<i>AM</i>|² ?`,
    aide: `Écris ${V('AB')} = ${V('AM')} + ${V('MB')} et ${V('AC')} = ${V('AM')} − ${V('MB')}, puis additionne les carrés.`, expl: `|<i>AB</i>|² + |<i>AC</i>|² = 2|<i>AM</i>|² + ${fr('|<i>BC</i>|²', 2)} : ${AB2} + ${AC2} = 2|<i>AM</i>|² + ${2 * c * c}, donc |<i>AM</i>|² = ${AM2}.`, verif: () => AB2 + AC2 === 2 * AM2 + 2 * c * c }; },
() => { const h = ent(1, 6), r = ent(h + 1, h + 7), k = r * r - h * h;
  return { type: 'cadrans', d: [{ n: '|<i>MI</i>|', min: 1, max: 15, v: 1 }], ok: [r], q: `<i>I</i> est le milieu de [<i>AB</i>] avec |<i>AB</i>| = ${2 * h}. À quelle distance de <i>I</i> sont les points <i>M</i> tels que ${V('MA')}${PS}${V('MB')} = ${k} ?`,
    aide: `Écris ${V('MA')} = ${V('MI')} + ${V('IA')} et ${V('MB')} = ${V('MI')} − ${V('IA')}.`, expl: `${V('MA')}${PS}${V('MB')} = |<i>MI</i>|² − ${h * h}, donc |<i>MI</i>|² = ${k} + ${h * h} = ${r * r}.`, verif: () => sc(AB([0, r], [-h, 0]), AB([0, r], [h, 0])) === k }; },
() => { const P = [[`${V('AB')} = ${V('DC')}`, 'un parallélogramme'], [`${V('AB')} = ${V('DC')} et ${V('AB')}${PS}${V('AD')} = 0`, 'un rectangle (au moins)'], [`${V('AB')} = ${V('DC')} et ${V('AC')}${PS}${V('BD')} = 0`, 'un losange (au moins)'], [`${V('AB')} = ${V('DC')}, ${V('AB')}${PS}${V('AD')} = 0 et ${V('AC')}${PS}${V('BD')} = 0`, 'un carré'], [`${V('AB')} = 3 ${V('DC')}`, 'un trapèze non parallélogramme']], L = mel(P).slice(0, 4), x = un(['', ' (points distincts)', ' non alignés']);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `<i>A</i>, <i>B</i>, <i>C</i>, <i>D</i>${x}. Associe chaque condition à la nature de <i>ABCD</i>.`, aide: `Une égalité de vecteurs donne le parallélogramme ; les produits scalaires nuls précisent sa forme.`,
    expl: L.map(e => `${e[0]} → ${e[1]}`).join(' ; '), verif: () => { const t = (b, d) => { const c = plus(d, b); return [sc(b, d) === 0, sc(c, moins(d, b)) === 0]; }; return t([3, 0], [0, 5])[0] && !t([3, 0], [0, 5])[1] && t([5, 0], [3, 4])[1] && !t([5, 0], [3, 4])[0] && t([2, 0], [0, 2]).every(Boolean) && new Set(L.map(e => e[1])).size === 4; } }; },
() => { const d1 = ent(5, 12), d2 = ent(5, 12), te = un([40, 50, 70, 80, 100, 110, 130]), d = Math.sqrt(d1 * d1 + d2 * d2 - 2 * d1 * d2 * Math.cos(te * Math.PI / 180)), r = Math.round(d * 10);
  return { type: 'nombre', avant: 'distance ≈', apres: 'km', ok: [r, 10], tol: .05, q: `Deux barques partent du même ponton, en ligne droite, dans des directions formant un angle de ${te}°. L'une a parcouru ${d1} km, l'autre ${d2} km. Quelle distance les sépare ? (calculatrice permise, au dixième)`,
    aide: `C'est un triangle dont tu connais deux côtés et l'angle compris.`, expl: `<i>d</i>² = ${d1 * d1} + ${d2 * d2} − 2 · ${d1} · ${d2} · cos ${te}°, donc <i>d</i> ≈ ${n(r / 10)} km.`, verif: () => { const t = te * Math.PI / 180; return Math.abs(Math.hypot(d2 * Math.cos(t) - d1, d2 * Math.sin(t)) - r / 10) <= .0501; } }; },
() => { let a, b, c; do { a = ent(3, 9); b = ent(3, 9); c = ent(3, 9); } while (a >= b + c || b >= a + c || c >= a + b || a * a === b * b + c * c); const prenom = un(['Nora', 'Sacha', 'Milo', 'Inès', 'Loïc', 'Zoé']), num = b * b + c * c - a * a;
  const l = [`${a}² = ${b}² + ${c}² − 2 · ${b} · ${c} · cos <i>Â</i>`, `${a * a} = ${b * b + c * c} − ${2 * b * c} cos <i>Â</i>`, `${2 * b * c} cos <i>Â</i> = ${n(a * a - b * b - c * c)}`, `cos <i>Â</i> = ${rat(-num, 2 * b * c)}`];
  return { ...choix('Ligne 3', ['Ligne 1', 'Ligne 2', 'Ligne 4']), q: `Dans <i>ABC</i>, |<i>BC</i>| = ${a}, |<i>CA</i>| = ${b}, |<i>AB</i>| = ${c}. ${prenom} cherche <i>Â</i>. Quelle est la première ligne fausse ?${bloc(l.map((x, i) => `L${i + 1} : ${x}`).join('<br>'))}`,
    aide: `Vérifie chaque passage : que devient un terme quand il change de membre ?`, expl: `De L2 on tire ${2 * b * c} cos <i>Â</i> = ${b * b + c * c} − ${a * a} = ${n(num)}. L3 a le mauvais signe.`, verif: () => num !== -num && a * a === b * b + c * c - num }; },
() => { const L = [0, 1, 2].map(k => { for (;;) { const a = ent(3, 12), b = ent(3, 12), c = ent(3, 12); if (a >= b + c || b >= a + c || c >= a + b) continue; const d = a * a - b * b - c * c, cl = d < 0 ? 0 : d === 0 ? 1 : 2; if (k === 1) { const [x, y, z] = un([[5, 3, 4], [10, 6, 8], [13, 5, 12], [5, 4, 3]]); return { a: x, b: y, c: z, cl: 1 }; } if (cl === (k === 0 ? 0 : 2)) return { a, b, c, cl }; } });
  return { type: 'bascule', opts: ['aigu', 'droit', 'obtus'], rows: mel(L).map(e => ({ l: `<i>a</i> = ${e.a}, <i>b</i> = ${e.b}, <i>c</i> = ${e.c}`, ok: e.cl })), q: `<i>a</i> = |<i>BC</i>|, <i>b</i> = |<i>CA</i>|, <i>c</i> = |<i>AB</i>|. Sans calculatrice, quelle est la nature de l'angle <i>Â</i> ?`,
    aide: `Compare <i>a</i>² avec <i>b</i>² + <i>c</i>² : le signe de cos <i>Â</i> en découle.`, expl: L.map(e => `${e.a * e.a} et ${e.b * e.b + e.c * e.c}`).join(' ; ') + ` (<i>a</i>² et <i>b</i>² + <i>c</i>²).`, verif: () => L.every(e => { const x = (e.b * e.b + e.c * e.c - e.a * e.a) / (2 * e.b * e.c); return (proche(x, 0) ? 1 : x > 0 ? 0 : 2) === e.cl; }) }; }
];

const SECTEURS = [
  { nom: 'La Barque', but: 'Vecteurs et combinaisons', q: s1, idees: ['cube', 'base du cube', 'triangle', 'barycentre', 'centre de gravité', 'démonstration', 'égalités', 'traduction', 'indépendant de M', 'quadrilatère'],
    recit: `Bienvenue à bord ! Moi, c'est Boussole. L'amirale Saphir a semé son trésor sur sept îles, et sa carte est écrite en flèches. Pour ramer, il faut savoir les combiner.`,
    memo: `Chasles : ${V('AB')} + ${V('BC')} = ${V('AC')}.<br><i>I</i> milieu de [<i>AB</i>] : ${V('MA')} + ${V('MB')} = 2 ${V('MI')}.<br><i>G</i> centre de gravité : ${V('GA')} + ${V('GB')} + ${V('GC')} = ${V('0')}.`, fin: `Tu manœuvres les flèches sans chavirer. La rose des vents t'attend.` },
  { nom: 'La Rose des vents', but: 'Dépendance et base', q: s2, idees: ['colinéarité', 'dépendance', 'paramètre', 'décomposition', 'base du cube', 'coplanarité', 'méthode', 'contre-exemples', 'erreur', 'coordonnées en base'],
    recit: `La rose des vents donne trois directions. Sont-elles vraiment indépendantes ? Une seule erreur et on tourne en rond.`,
    memo: `${V('u')} et ${V('v')} colinéaires : ${V('u')} = ${k_} ${V('v')}.<br>Trois vecteurs dépendants : l'un est combinaison des deux autres.<br>Base de l'espace : trois vecteurs indépendants.`, fin: `Tu as trois caps fiables. Allons graver les coordonnées sur le palmier.` },
  { nom: 'Le Palmier', but: "Coordonnées dans l'espace", q: s3, idees: ['parallélogramme', 'alignement', 'cube', 'point de division', 'gravité', 'intersection', 'alignés', 'quadrilatère', 'coplanarité', 'symétries'],
    recit: `Du haut du palmier, on voit l'île en trois dimensions : longueur, largeur, hauteur. Chaque cachette a trois coordonnées.`,
    memo: `${V('AB')} = <i>B</i> − <i>A</i> (composante par composante).<br>Milieu : moyenne des coordonnées. Centre de gravité : moyenne des trois sommets.<br>Alignés : ${V('AC')} = ${k_} ${V('AB')}.`, fin: `Toutes les cachettes sont repérées. Attention au pont, il faut mesurer des angles.` },
  { nom: 'Le Pont de corde', but: 'Produit scalaire', q: s4, idees: ['distributivité', 'cube', 'analytique', 'signe', 'longueur de somme', 'règles', 'projection', 'preuve', 'erreur', 'triangle'],
    recit: `Sur le pont, chaque corde tire avec une force et un angle. Le produit scalaire mesure ce que les efforts ont en commun.`,
    memo: `${V('u')}${PS}${V('v')} = |${V('u')}| |${V('v')}| cos <i>θ</i> = <i>xx′</i> + <i>yy′</i> + <i>zz′</i>.<br>|${V('u')} + ${V('v')}|² = |${V('u')}|² + 2 ${V('u')}${PS}${V('v')} + |${V('v')}|².<br>Orthogonaux : ${V('u')}${PS}${V('v')} = 0.`, fin: `Le pont tient bon. La grotte s'enfonce dans le noir.` },
  { nom: 'La Grotte', but: 'Angles et orthogonalité', q: s5, idees: ['orthogonalité', 'second degré', 'angle', 'longueur', 'nature', 'cube', 'repérage', 'sphère', 'angles du triangle', 'équidistance'],
    recit: `Dans la grotte, seuls les angles droits ouvrent les portes de pierre. Calcule juste, ou reste dans le noir.`,
    memo: `|${V('u')}| = ${rac('<i>x</i>² + <i>y</i>² + <i>z</i>²')}.<br>cos <i>θ</i> = ${fr(`${V('u')}${PS}${V('v')}`, `|${V('u')}| |${V('v')}|`)} (repère orthonormé).<br>Sphère de diamètre [<i>AB</i>] : ${V('MA')}${PS}${V('MB')} = 0.`, fin: `La dernière porte s'ouvre : au fond brille le coffre de l'amirale.` },
  { nom: 'Le Coffre', but: 'Al-Kashi et preuves', q: s6, idees: ['côté', 'angle', 'démonstration', 'diagonales', 'médiane', 'lieu', 'quadrilatères', 'barques', 'erreur', 'nature'], boss: true,
    recit: `Le coffre a une serrure à démonstrations : il ne s'ouvre qu'à ceux qui justifient. C'est le moment de prouver que tu es un vrai pirate des maths.`,
    memo: `Al-Kashi : <i>a</i>² = <i>b</i>² + <i>c</i>² − 2<i>bc</i> cos <i>Â</i>.<br>Une preuve vectorielle : traduire, calculer, réinterpréter.`, fin: `Le coffre s'ouvre en grinçant sur l'or de l'amirale Saphir. Tu es désormais capitaine des vecteurs !` }
];
const API = { code: '5SUAA6', titre: "L'Or de l'amirale", sujet: 'Géométrie vectorielle, 5e (6 périodes)', accroche: `L'amirale Saphir a dispersé son or sur sept îles et codé sa carte en vecteurs. Rame, mesure les angles, prouve tes caps.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
