/* Questions de l'Expédition Asymptote (5GUAA3). Chaque fonction de SECTEURS[i].q fabrique une question avec des nombres au hasard.
   Types : choix, multi, bascule, nombre, paires, ordre, cadrans. `verif` ne sert qu'au contrôle automatique (test.js). */
(function (racine) {
'use strict';
const ent = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const un = l => l[ent(0, l.length - 1)];
const mel = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = ent(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const sauf = (a, b, ...non) => { let v; do v = ent(a, b); while (non.includes(v)); return v; };
const pgcd = (a, b) => b ? pgcd(b, a % b) : Math.abs(a);
const X = '<i>x</i>', F = '<i>f</i>', PI = '+∞', MI = '−∞';
const n = v => String(v).replace('-', '−').replace('.', ',');
const sg = v => (v < 0 ? ' − ' : ' + ') + n(Math.abs(v));
const par = v => v < 0 ? `(${n(v)})` : n(v);
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const rat = (a, b) => { if (b < 0) { a = -a; b = -b; } const g = pgcd(a, b); a /= g; b /= g; return b === 1 ? n(a) : (a < 0 ? '−' : '') + fr(n(Math.abs(a)), n(b)); };
const P = (c, v = X) => { // coefficients du plus haut degré au plus bas
  let s = ''; const d = c.length - 1;
  c.forEach((k, i) => { if (!k) return; const e = d - i, m = Math.abs(k);
    s += s ? (k < 0 ? ' − ' : ' + ') : (k < 0 ? '−' : '');
    s += (m !== 1 || !e ? n(m) : '') + (e ? v + (e > 1 ? `<sup>${e}</sup>` : '') : ''); });
  return s || '0'; };
const val = (c, x) => c.reduce((s, k) => s * x + k, 0);
const fac = a => a ? `(${X}${sg(-a)})` : X;
const lim = (a, e, cote = '') => `<span class="lim"><span>lim</span><span>${X}→${typeof a === 'number' ? n(a) : a}${cote ? `<sup>${cote}</sup>` : ''}</span></span> ${e}`;
const fx = `${F}(${X})`;
const bloc = h => `<div class="formule">${h}</div>`;
const ch = (bon, faux) => { const o = mel([bon, ...faux]); return { type: 'choix', opts: o, ok: o.indexOf(bon) }; };
const mul = l => { l = mel(l); return { type: 'multi', opts: l.map(e => e[0]), ok: l.map(e => e[1]) }; };
const signe = v => v > 0 ? PI : MI;
const trin = (a, b) => [1, -a - b, a * b];

/* ---------- Secteur 1 : lire une limite ---------- */
/* un trajet abimé en a : on arrive en u à gauche et en w à droite, f(a) = h */
const casse = (a, u, w, h, m1, m2) => ({ morceaux: [{ f: x => u + m1 * (x - a), de: -9, a }, { f: x => w + m2 * (x - a), de: a, a: 9 }], trous: [...new Set([u, w])].filter(y => y !== h).map(y => [a, y]), points: [[a, h]] });
const s1 = [
() => { const a = ent(-2, 2), u = ent(-3, 3), cas = ent(0, 2), w = cas === 0 ? sauf(-3, 3, u) : u, h = cas === 0 ? un([u, w]) : cas === 1 ? sauf(-3, 3, u) : sauf(-3, 3, u, -u), N = "n'existe pas";
  const o = [...new Set([u, w, h])].sort((x, y) => x - y).map(n).concat(N), g = casse(a, u, w, h, un([-1, 1, .5]), un([-1, 1, -.5])), R = v => o.indexOf(n(v));
  return { type: 'bascule', opts: o, g, rows: [{ l: lim(a, fx, '−'), ok: R(u) }, { l: lim(a, fx, '+'), ok: R(w) }, { l: lim(a, fx), ok: u === w ? R(u) : o.length - 1 }, { l: `${F}(${n(a)})`, ok: R(h) }],
    q: `Le trajet est abimé en ${X} = ${n(a)}. Ne confonds pas les trois limites et l'image.`,
    aide: `Le rond plein donne ${F}(${n(a)}). Pour les limites, on regarde seulement de quelle hauteur la courbe s'<b>approche</b>, de chaque côté.`,
    expl: `À gauche on s'approche de ${n(u)}, à droite de ${n(w)} : ${u === w ? `la limite est ${n(u)}` : `la limite en ${n(a)} n'existe pas`}. L'image est ${F}(${n(a)}) = ${n(h)} : elle ne change rien aux limites.`,
    ctrl: () => Math.abs(g.morceaux[0].f(a - 1e-9) - u) < 1e-6 && Math.abs(g.morceaux[1].f(a + 1e-9) - w) < 1e-6 && (u !== w || h !== u) }; },
() => { const a = ent(-2, 2), u = ent(-3, 3), cas = ent(0, 2), w = cas === 2 ? sauf(-3, 3, u) : u, h = cas === 0 ? u : cas === 1 ? sauf(-3, 3, u) : w, L = [`Oui, son raisonnement est juste`, `Non : la limite existe, mais elle vaut ${n(cas === 1 ? u : h === 3 ? 2 : h + 1)}`, `Non : cette limite n'existe pas`, `Le résultat est juste, mais le raisonnement est faux`], ok = cas === 0 ? 3 : cas === 1 ? 1 : 2;
  return { type: 'choix', fixe: true, opts: L, ok, g: casse(a, u, w, h, un([-1, .5]), un([1, -.5])), q: `Un équipier affirme : « ${F}(${n(a)}) = ${n(h)}, <b>donc</b> ${lim(a, fx)} = ${n(h)}. » Es-tu d'accord ?`,
    aide: `L'image en ${n(a)} ne permet jamais de conclure. Compare les hauteurs dont la courbe s'approche à gauche et à droite.`,
    expl: `${cas === 2 ? `À gauche on s'approche de ${n(u)}, à droite de ${n(w)} : pas de limite.` : `Des deux côtés, on s'approche de ${n(u)} : la limite est ${n(u)}.`} L'image ${F}(${n(a)}) n'intervient pas dans une limite.`,
    ctrl: () => (u !== w) === (ok === 2) && (u === w && u !== h) === (ok === 1) }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-4, 4, 0, a), s = un([-1, 1]), H = v => x => v[1] + v[2] / (x - v[0]), but = [a, b, s];
  return { type: 'cadrans', d: [{ n: '<i>a</i>', min: -5, max: 5, v: 0, axe: 'x' }, { n: '<i>b</i>', min: -5, max: 5, v: 0, axe: 'y' }, { n: '<i>k</i>', min: -1, max: 1, v: 0 }], ok: but, draw: v => ({ f: H(v), poles: [v[0]], av: [v[0]], ah: [v[1]] }),
    q: `Fabrique la courbe qui respecte ces deux messages.${bloc(`${lim(a, fx, '+')} = ${signe(s)} &nbsp; ${lim(MI, fx)} = ${n(b)}`)}<small>${fx} = <i>b</i> + ${fr('<i>k</i>', `${X} − <i>a</i>`)}</small>`,
    aide: `Le premier message place la droite verticale et dit si la courbe monte ou descend juste à sa droite. Le second donne la hauteur de la droite horizontale.`,
    expl: `Asymptote verticale ${X} = ${n(a)}, asymptote horizontale <i>y</i> = ${n(b)}. À droite de ${n(a)}, la courbe ${s > 0 ? 'monte' : 'descend'} : <i>k</i> = ${n(s)}.`,
    ctrl: () => Math.sign(H(but)(a + 1e-6)) === s && Math.abs(H(but)(-1e7) - b) < 1e-5 }; },
() => { const a = sauf(-3, 3, 0), b = sauf(-3, 3, 0, a, -a), k = un([-3, -2, 2, 3]), pair = Math.random() < .5, f = pair ? x => b + k / (x - a) ** 2 : x => b + k / (x - a), G = pair ? k : -k, y = '<i>y</i>';
  return { ...mul([[`${lim(PI, fx)} = ${n(b)}`, true], [`${lim(a, fx)} = ${signe(k)}`, pair], [`${lim(a, fx, '−')} = ${signe(G)}`, true], [`${y} = ${n(a)} est une asymptote`, false], [`${F}(${n(a)}) = ${n(b)}`, false]]), g: { f, poles: [a] },
    q: `Inspection complète du radar. Coche <b>tout</b> ce qui est vrai.`, aide: `Examine quatre choses : loin à gauche, loin à droite, juste à gauche de ${n(a)}, juste à droite de ${n(a)}. Une limite en ${n(a)} exige le même résultat des deux côtés.`,
    expl: `Loin, la courbe s'approche de ${n(b)}. À gauche de ${n(a)} : ${signe(G)} ; à droite : ${signe(k)}. ${pair ? `Même résultat, donc la limite en ${n(a)} est ${signe(k)}` : `Résultats différents, donc pas de limite en ${n(a)}`}. ${F}(${n(a)}) n'existe pas.`,
    ctrl: () => Math.sign(f(a - 1e-5)) === Math.sign(G) && Math.sign(f(a + 1e-5)) === Math.sign(k) && Math.abs(f(1e7) - b) < 1e-5 }; },
() => { const a = ent(1, 6), L = sauf(-5, 7, a, 0), h = sauf(-5, 7, L, 0), m = un([-3, -2, 2, 3]), r = v => n(Math.round(v * 1000) / 1000), xs = [-.1, -.01, .01, .1], y = d => L + m * d + d * d, T = l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`;
  return { type: 'nombre', ok: [L, 1], avant: 'limite =', q: `Radar en panne : il reste ce tableau de mesures. Quelle est la limite de ${fx} quand ${X} s'approche de ${n(a)} ?<table class="mesures">${T([X, ...xs.slice(0, 2).map(d => r(a + d)), n(a), ...xs.slice(2).map(d => r(a + d))])}${T([fx, ...xs.slice(0, 2).map(d => r(y(d))), n(h), ...xs.slice(2).map(d => r(y(d)))])}</table>`,
    aide: `Regarde les colonnes juste avant et juste après ${n(a)}. De quel entier les images s'approchent-elles ?`, expl: `Les images ${r(y(-.01))} et ${r(y(.01))} encadrent ${n(L)} : la limite est ${n(L)}. La mesure ${F}(${n(a)}) = ${n(h)} n'y change rien.`,
    ctrl: () => Math.round(y(1e-4)) === L && Math.round(y(-1e-4)) === L && h !== L && (y(-.01) - L) * (y(.01) - L) < 0 }; },
() => { const a = sauf(-5, 5, 0), s = un([-1, 1]), L = [[`Loin à droite, la courbe se colle à la hauteur ${n(a)}`, `${lim(PI, fx)} = ${n(a)}`], [`Loin à gauche, la courbe se colle à la hauteur ${n(a)}`, `${lim(MI, fx)} = ${n(a)}`], [`Juste à droite de ${n(a)}, la courbe ${s > 0 ? 'monte' : 'descend'} sans fin`, `${lim(a, fx, '+')} = ${signe(s)}`], [`Juste à gauche de ${n(a)}, la courbe ${s > 0 ? 'monte' : 'descend'} sans fin`, `${lim(a, fx, '−')} = ${signe(s)}`]];
  return { type: 'paires', q: `Quatre messages presque identiques ! Relie chaque phrase à son écriture.`, L: L.map(e => e[0]), R: L.map(e => e[1]),
    aide: `Sous « lim », on lit où va <b>${X}</b>. Après le signe =, on lit où va <b>${fx}</b>.`, expl: `Une hauteur dont on s'approche loin s'écrit après « = ». Une abscisse dont on s'approche s'écrit sous « lim ».`, ctrl: () => true }; },
() => { const a = ent(-4, 1), b = a + ent(2, 4), dedans = Math.random() < .5, c = a - ent(1, 3), rows = mel([{ l: `${X} = ${n(b)}`, ok: 0 }, { l: `${X} = ${n(c)}`, ok: 1 }, { l: `${X} = ${n(a)}`, ok: 0 }]);
  return { type: 'bascule', opts: ['oui', 'non'], rows, q: `Le domaine de ${F} est${bloc(`${dedans ? '[' : ']'}${n(a)} ; ${n(b)}[ ∪ ]${n(b)} ; ${PI}[`)}Peut-on chercher la limite de ${F} quand ${X} s'approche de ce nombre ?`,
    aide: `Il faut pouvoir s'approcher du nombre autant qu'on veut <b>en restant dans le domaine</b>. Le nombre lui-même peut être exclu.`,
    expl: `On peut s'approcher de ${n(a)} (par la droite) et de ${n(b)} (des deux côtés) : ces nombres sont <b>adhérents</b> au domaine. Autour de ${n(c)}, il n'y a aucun point du domaine.`,
    ctrl: () => rows.every(r => { const v = +r.l.split('= ')[1].replace('−', '-'), dom = x => x > a && x !== b; return (dom(v + 1e-6) || dom(v - 1e-6)) === (r.ok === 0); }) }; },
() => { const a = sauf(-3, 3, 0), b = ent(-2, 2), g1 = un([-1, 1]), d1 = un([-1, 1]), k = 2 * d1, f = g1 === d1 ? x => b + k / (x - a) ** 2 : x => b + k / (x - a), T = (u, v) => `${lim(a, fx, '−')} = ${signe(u)}<br>${lim(a, fx, '+')} = ${signe(v)}`;
  return { ...ch(T(g1, d1), [T(-g1, d1), T(g1, -d1), T(-g1, -d1)]), g: { f, poles: [a] }, q: `Trou noir en vue ! Quel rapport faut-il envoyer à la base ?`,
    aide: `Suis la courbe vers ${X} = ${n(a)}, une fois en venant de la gauche, une fois en venant de la droite.`, expl: `À gauche, la courbe ${g1 > 0 ? 'monte' : 'descend'} sans fin ; à droite, elle ${d1 > 0 ? 'monte' : 'descend'} sans fin. Donc AV ≡ ${X} = ${n(a)}.`,
    ctrl: () => Math.sign(f(a - 1e-4)) === g1 && Math.sign(f(a + 1e-4)) === d1 }; },
() => { const a = sauf(-4, 5, 0), dedans = mel([1, .5, .1, 2, .01]).slice(0, un([1, 2, 3])), J = (g, d) => `]${n(g)} ; ${n(d)}[`;
  const dehors = mel([[a, a + 1], [a - 1, a], [a - 2, a + 1], [a - 1, a + 3], [a + 2, a + 4], [-a - 1, -a + 1]]).slice(0, 5 - dedans.length), L = [...dedans.map(r => [a - r, a + r, true]), ...dehors.map(([g, d]) => [g, d, false])];
  return { ...mul(L.map(e => [J(e[0], e[1]), e[2]])), q: `Le radar doit balayer un <b>voisinage</b> de ${n(a)}. Coche tous les intervalles qui en sont un.`,
    aide: `Un voisinage de ${n(a)} est un intervalle <b>centré</b> en ${n(a)}, aussi petit ou grand qu'on veut.`,
    expl: `Un voisinage de ${n(a)} s'écrit ]${n(a)} − <i>r</i> ; ${n(a)} + <i>r</i>[ avec <i>r</i> &gt; 0 : son milieu doit être ${n(a)}.`,
    ctrl: () => L.every(([g, d, ok]) => (Math.abs((g + d) / 2 - a) < 1e-9 && g < a) === ok) }; },
() => { const a = ent(-3, 3), u = ent(-4, 4), w = sauf(-4, 4, u), h = un([u, w, sauf(-4, 4, u, w)]), gauche = Math.random() < .5, L = gauche ? u : w, m1 = un([-1, 1, .5]), m2 = un([-1, 1, -.5]), g = casse(a, u, w, h, m1, m2);
  return { type: 'cadrans', d: [{ n: 'x', min: -6, max: 6, v: 5, axe: 'x' }, { n: 'y', min: -6, max: 6, v: 5, axe: 'y' }], ok: [a, L], draw: v => ({ ...g, viseur: v }),
    q: `La courbe est rompue en ${X} = ${n(a)}. Place le viseur sur le point d'abscisse ${n(a)} et d'ordonnée ${lim(a, fx, gauche ? '−' : '+')}`,
    aide: `Suis la courbe en venant de la <b>${gauche ? 'gauche' : 'droite'}</b> : de quelle hauteur s'approche-t-elle ? Le rond plein n'est pas forcément concerné.`,
    expl: `Par la ${gauche ? 'gauche' : 'droite'}, les images s'approchent de ${n(L)} : le point visé est (${n(a)} ; ${n(L)}). De l'autre côté, on s'approche de ${n(gauche ? w : u)}, et ${F}(${n(a)}) = ${n(h)}.`,
    ctrl: () => Math.abs(g.morceaux[gauche ? 0 : 1].f(a + (gauche ? -1 : 1) * 1e-9) - L) < 1e-6 }; }
];

/* ---------- Secteur 2 : asymptotes verticales ---------- */
const s2 = [
() => { const a = sauf(-5, 5, 0), b = sauf(-5, 5, 0, a, -a), c = sauf(-6, 6, 0, a, b, -a, -b);
  return { ...mul([[n(a), true], [n(b), true], [n(-a), false], [n(-b), false], [n(c), false]]),
    q: `Quelles valeurs de ${X} sont <b>interdites</b> pour cette fonction ?${bloc(`${fx} = ${fr(P([1, -c]), P(trin(a, b)))}`)}`,
    aide: `Une valeur est interdite si elle annule le <b>dénominateur</b>. Cherche deux nombres de somme ${n(a + b)} et de produit ${n(a * b)}.`,
    expl: `${P(trin(a, b))} = ${fac(a)}${fac(b)}. Le dénominateur s'annule en ${n(a)} et en ${n(b)}.`, verif: { zeros: trin(a, b) } }; },
() => { const a = sauf(-4, 4, 0), m = un([2, 3, -2]), k = un([3, 4, 5, 6]), f = x => k / (m * (x - a));
  return { type: 'cadrans', d: [{ n: 'x', min: -6, max: 6, v: 0, axe: 'x' }], ok: [a], draw: (v, fin) => ({ mur: v[0], ...(fin ? { f, poles: [a] } : {}) }),
    q: `Le trou noir est invisible ! Place la barrière sur l'<b>asymptote verticale</b> de${bloc(`${fx} = ${fr(k, P([m, -m * a]))}`)}`,
    aide: `Résous ${P([m, -m * a])} = 0.`, expl: `${P([m, -m * a])} = 0 donne ${X} = ${n(a)}, et le numérateur vaut ${k} ≠ 0 : AV ≡ ${X} = ${n(a)}.`, verif: { f, a, infini: true } }; },
() => { const a = sauf(-4, 4, 0), c = sauf(-5, 5, 0, a), inv = Math.random() < .5, N = a - c, s = inv ? -1 : 1, G = -N * s, D = N * s, f = x => (x - c) / (s * (x - a));
  const den = inv ? `${n(a)} − ${X}` : P([1, -a]);
  return { type: 'bascule', opts: [MI, PI], rows: [{ l: lim(a, fx, '−'), ok: +(G > 0) }, { l: lim(a, fx, '+'), ok: +(D > 0) }],
    q: `Calcule les deux limites pour savoir de quel côté le trou noir aspire vers le haut.${bloc(`${fx} = ${fr(P([1, -c]), den)}`)}`,
    aide: `En ${n(a)}, le numérateur vaut ${n(N)}. Teste le <b>signe</b> du dénominateur pour ${X} un peu plus petit, puis un peu plus grand que ${n(a)}.`,
    expl: `Le numérateur tend vers ${n(N)}. À gauche le dénominateur est ${inv ? 'positif' : 'négatif'}, à droite il est ${inv ? 'négatif' : 'positif'} : on obtient ${signe(G)} à gauche et ${signe(D)} à droite.`, verif: { f, a, cotes: [G, D] } }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-4, 4, 0, a), c = sauf(-5, 5, 0, a, b), f = x => (x - a) * (x - c) / ((x - a) * (x - b));
  return { type: 'bascule', opts: ['trou', 'AV', 'zéro'], rows: mel([{ l: `${X} = ${n(a)}`, ok: 0 }, { l: `${X} = ${n(b)}`, ok: 1 }, { l: `${X} = ${n(c)}`, ok: 2 }]),
    q: `Trou dans la courbe, asymptote verticale ou simple zéro ? Classe chaque valeur.${bloc(`${fx} = ${fr(fac(a) + fac(c), fac(a) + fac(b))}`)}`,
    aide: `Un facteur présent en haut <b>et</b> en bas se simplifie : la limite devient un nombre réel.`,
    expl: `${fac(a)} se simplifie : trou en ${n(a)}. Il reste ${fr(P([1, -c]), P([1, -b]))} : AV ≡ ${X} = ${n(b)}, et la fonction s'annule en ${n(c)}.`, verif: { f, a, L: (a - c) / (a - b), aussi: b } }; },
() => { const a = ent(1, 5), c = sauf(-6, 6, 0, a, -a);
  return { ...ch(fr(P([1, -c]), P([1, -a])), [fr(P([1, -c]), P([1, a])), fr(P([1, -c]), P([1, 0, a * a])), fr(P([1, 0, -a * a]), P([1, -a]))]),
    q: `Une seule de ces fonctions a pour asymptote verticale${bloc(`AV ≡ ${X} = ${n(a)}`)}Laquelle ?`,
    aide: `Annuler le dénominateur ne suffit pas : si le numérateur s'annule aussi, il faut simplifier d'abord.`,
    expl: `${fr(P([1, 0, -a * a]), P([1, -a]))} se simplifie en ${P([1, a])} : c'est un trou. ${P([1, 0, a * a])} ne s'annule jamais. ${P([1, a])} s'annule en ${n(-a)}.` }; },
() => { const m = un([2, 3, 4, 5]), k = sauf(-9, 9, ...[-10, -5, 0, 5].concat([...Array(19)].map((_, i) => i - 9).filter(v => v % m === 0))), c = ent(1, 6);
  return { type: 'nombre', ok: [k, m], avant: `AV ≡ ${X} =`, q: `Donne l'équation exacte de l'asymptote verticale (une fraction s'écrit avec /).${bloc(`${fx} = ${fr(P([1, 0, c]), P([m, -k]))}`)}`,
    aide: `Résous ${P([m, -k])} = 0. Le numérateur ${P([1, 0, c])} est toujours positif.`, expl: `${P([m, -k])} = 0 donne ${X} = ${rat(k, m)}, et le numérateur ne s'annule pas.`, verif: { f: x => (x * x + c) / (m * x - k), a: k / m, infini: true } }; },
() => { const a = sauf(-4, 4, 0), k = un([1, 2, 3]), s = un([-1, 1]), pair = Math.random() < .5, f = x => s * k / (pair ? (x - a) ** 2 : x - a);
  const T = (t, p, c) => fr(n(t * k), p ? `${fac(c)}<sup>2</sup>` : P([1, -c]));
  return { ...ch(T(s, pair, a), mel([T(-s, pair, a), T(s, !pair, a), T(-s, !pair, a), T(s, pair, -a)]).slice(0, 3)), g: { f, poles: [a] },
    q: `Quelle formule a dessiné ce trou noir sur le radar ?`, aide: `Repère d'abord l'abscisse de l'asymptote verticale. Regarde ensuite si la courbe part dans le même sens des deux côtés : un carré ne change jamais de signe.`,
    expl: `AV ≡ ${X} = ${n(a)}. ${pair ? 'Même sens des deux côtés : le dénominateur est un carré' : 'Sens opposés : le dénominateur change de signe'}. La formule est ${T(s, pair, a)}.`,
    ctrl: () => Math.sign(f(a + .1)) === s && Math.sign(f(a - .1)) === (pair ? s : -s) }; },
() => { const cas = ent(0, 4), a = sauf(-5, 5, 0), b = sauf(-5, 5, 0, a, -a), c = sauf(-7, 7, 0, a, b, -a), k = ent(1, 9);
  const [N, D] = [[[1, -c], [1, 0, k]], [[1, -a], trin(a, b)], [[1, -c], trin(a, b)], [[1, -a], trin(a, a)], [[1, -a], [1, 0, -a * a, 0]]][cas], nb = [0, 1, 2, 1, 2][cas], f = x => val(N, x) / val(D, x);
  const raison = [`${P(D)} ne s'annule jamais.`, `${fac(a)} se simplifie : il reste une seule valeur interdite qui donne une AV, ${n(b)}.`, `Le dénominateur s'annule en ${n(a)} et en ${n(b)}, le numérateur en aucune des deux.`, `Après simplification, il reste ${fr(1, P([1, -a]))} : une AV.`, `${P(D)} = ${X}${fac(a)}${fac(-a)} et ${fac(a)} se simplifie : AV en 0 et en ${n(-a)}.`][cas];
  return { type: 'nombre', ok: [nb, 1], avant: 'nombre d\'AV =', q: `Combien d'<b>asymptotes verticales</b> la courbe de cette fonction possède-t-elle ?${bloc(`${fx} = ${fr(P(N), P(D))}`)}`,
    aide: `Factorise le dénominateur, puis vérifie pour chaque zéro s'il se simplifie complètement avec le numérateur.`, expl: raison,
    ctrl: () => { let m = 0; for (let t = -12; t <= 12; t++) if (Math.abs(f(t + 1e-7)) > 1e4) m++; return m === nb; } }; },
() => { const a = sauf(-5, 5, 0), k = ent(1, 6), inv = Math.random() < .5, den = inv ? `${n(a)} − ${X}` : P([1, -a]), s = inv ? -1 : 1;
  const l = [[k, 1], [-k, 1], [k, 2], [-k, 2]], T = (g, d) => `gauche : ${signe(g)} ; droite : ${signe(d)}`, f = ([t, e]) => x => t / (e === 2 ? (x - a) ** 2 : s * (x - a));
  return { type: 'paires', q: `Quatre trous noirs en ${X} = ${n(a)}. Relie chaque fonction à son comportement des deux côtés.`, L: l.map(([t, e]) => fr(n(t), e === 2 ? `${fac(a)}<sup>2</sup>` : den)), R: l.map(([t, e]) => e === 2 ? T(t, t) : T(-t * s, t * s)),
    aide: `Cherche le signe du dénominateur juste avant et juste après ${n(a)}, puis applique la règle des signes avec le numérateur.`,
    expl: `Un carré reste positif : même résultat des deux côtés. ${den} est ${inv ? 'positif' : 'négatif'} à gauche de ${n(a)} et ${inv ? 'négatif' : 'positif'} à droite.`,
    ctrl: () => l.every((e, i) => T(f(e)(a - 1e-4), f(e)(a + 1e-4)) === (e[1] === 2 ? T(e[0], e[0]) : T(-e[0] * s, e[0] * s))) }; },
() => { const a = sauf(-5, 5, 0), c = sauf(-6, 6, 0, a), inv = Math.random() < .5, carre = Math.random() < .5, lo = Math.min(a, c), hi = Math.max(a, c), f = x => (inv ? c - x : x - c) / (carre ? (x - a) ** 2 : x - a);
  const pts = [lo - 1, (lo + hi) / 2, hi + 1], lib = [`${X} &lt; ${n(lo)}`, `${n(lo)} &lt; ${X} &lt; ${n(hi)}`, `${X} &gt; ${n(hi)}`];
  return { type: 'bascule', opts: ['positif', 'négatif'], rows: pts.map((x, i) => ({ l: lib[i], ok: f(x) > 0 ? 0 : 1 })),
    q: `Avant d'approcher du trou noir, dresse le tableau de signes : quel est le signe de ${fx} sur chaque zone ?${bloc(`${fx} = ${fr(inv ? `${n(c)} − ${X}` : P([1, -c]), carre ? `${fac(a)}<sup>2</sup>` : P([1, -a]))}`)}`,
    aide: `Les seules valeurs où le signe peut changer sont ${n(c)} et ${n(a)}. Un carré est toujours positif.`,
    expl: `On étudie le signe du numérateur (nul en ${n(c)}) et du dénominateur (nul en ${n(a)}), puis on applique la règle des signes : ${pts.map(x => f(x) > 0 ? '+' : '−').join(' ; ')}.`,
    ctrl: () => pts.every(x => { const N = inv ? c - x : x - c, D = carre ? 1 : x - a; return (N * D > 0) === (f(x) > 0); }) }; }
];

/* ---------- Secteur 3 : limites à l'infini ---------- */
const s3 = [
() => { const a = sauf(-6, 6, 0), d = un([2, 3, 4, 5]), b = sauf(-7, 7, 0), c = ent(1, 9);
  return { type: 'nombre', ok: [a, d], avant: 'limite =', q: `Que devient le signal très loin dans l'espace ?${bloc(lim(PI, fr(P([a, b, 0]), P([d, 0, c]))))}`,
    aide: `À l'infini, seuls les termes de <b>plus haut degré</b> comptent : garde ${P([a, 0, 0])} et ${P([d, 0, 0])}.`,
    expl: `Même degré en haut et en bas : ${fr(P([a, 0, 0]), P([d, 0, 0]))} = ${rat(a, d)}.`, verif: { f: x => (a * x * x + b * x) / (d * x * x + c), a: Infinity, L: a / d } }; },
() => { const a = ent(2, 6), b = ent(1, 7), d = un([2, 3]), c = ent(1, 9), q = ent(2, 5);
  const l = [[fr(P([a, b]), P([1, 0, c])), '0'], [fr(P([q * d, -b]), P([d, c])), n(q)], [fr(P([a, 0, c]), P([1, b])), PI], [fr(P([-a, 0, 0, c]), P([1, b])), MI]];
  return { type: 'paires', q: `Relie chaque fonction à sa limite en ${PI}.`, L: l.map(e => e[0]), R: l.map(e => e[1]),
    aide: `Compare les degrés. Plus grand en bas : 0. Égaux : rapport des coefficients. Plus grand en haut : infini, avec un signe à trouver.`,
    expl: `Garde les termes de plus haut degré : ${fr(P([a, 0]), P([1, 0, 0]))} → 0 ; ${fr(P([q * d, 0]), P([d, 0]))} = ${q} ; ${P([a, 0])} → ${PI} ; ${P([-a, 0, 0])} → ${MI}.`,
    verif: { fs: [[x => (a * x + b) / (x * x + c), 0], [x => (q * d * x - b) / (d * x + c), q], [x => (a * x * x + c) / (x + b), Infinity], [x => (-a * x ** 3 + c) / (x + b), -Infinity]] } }; },
() => { const d = un([2, 3, 4]), a = sauf(-5, 5, 0), s = un([-1, -1, 1]), c = [a, ...Array.from({ length: d }, () => ent(-6, 6))]; if (!c[d]) c[d] = 4; const L = a * (s < 0 && d % 2 ? -1 : 1);
  return { ...ch(signe(L), [signe(-L), '0', n(a)]), q: `Vers où file ce signal ?${bloc(lim(s > 0 ? PI : MI, d ? `(${P(c)})` : ''))}`,
    aide: `Un polynôme se comporte comme son terme de plus haut degré : ici ${P([a, ...Array(d).fill(0)])}. Attention au signe d'une puissance ${d % 2 ? 'impaire' : 'paire'}.`,
    expl: `On garde ${P([a, ...Array(d).fill(0)])}. Pour ${X} → ${s > 0 ? PI : MI}, ${X}<sup>${d}</sup> → ${s < 0 && d % 2 ? MI : PI}, multiplié par ${par(a)} : ${signe(L)}.`, verif: { f: x => val(c, x), a: s * Infinity, L: L * Infinity, dit: o => o } }; },
() => { const h = sauf(-4, 4, 0), m = un([1, 2, 3]), c = un([-2, -1, 1, 2]), b = sauf(-6, 6, 0, -h * c * m), f = x => (h * m * x + b) / (m * x - m * c);
  return { type: 'cadrans', d: [{ n: 'y', min: -6, max: 6, v: 0, axe: 'y' }], ok: [h], draw: (v, fin) => ({ horizon: v[0], ...(fin ? { f, poles: [c] } : {}) }),
    q: `Règle l'horizon du radar sur l'<b>asymptote horizontale</b> de${bloc(`${fx} = ${fr(P([h * m, b]), P([m, -m * c]))}`)}`,
    aide: `Les degrés sont égaux : divise les coefficients de ${X}.`, expl: `${lim('±∞', fx)} = ${rat(h * m, m)}, donc AH ≡ <i>y</i> = ${n(h)}.`, verif: { f, a: Infinity, L: h } }; },
() => { const a = ent(2, 7), b = sauf(-6, 6, 0), c = ent(1, 8), d = un([2, 3, 4]);
  const l = mel([[fr(P([a, b]), P([1, 0, c])), 0], [fr(P([a, 0, b]), P([d, 1, c])), 1], [fr(P([1, 0, b]), P([d, c])), 2]]);
  return { type: 'bascule', opts: [`<i>y</i> = 0`, `autre AH`, `pas d'AH`], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Quelles trajectoires ont un horizon ? Classe chaque fonction.`,
    aide: `Compare le degré du numérateur et celui du dénominateur.`, expl: `Degré plus grand en bas : AH ≡ <i>y</i> = 0. Degrés égaux : AH ≡ <i>y</i> = rapport des coefficients (ici ${rat(a, d)}). Degré plus grand en haut : pas d'AH.` }; },
() => { const L = ent(18, 24), d = ent(2, 5), c = ent(3, 9), b = ent(5, 40), f = t => (L * d * t + b) / (d * t + c), T = '<i>t</i>';
  return { type: 'nombre', ok: [L, 1], avant: 'taux =', apres: '%', q: `La serre du vaisseau produit de l'oxygène. Après ${T} heures, son taux (en %) est${bloc(`<i>O</i>(${T}) = ${fr(P([L * d, b], T), P([d, c], T))}`)}Vers quel taux se stabilise-t-il à long terme ?`,
    aide: `« À long terme » : ${T} → ${PI}. Garde les termes de plus haut degré.`, expl: `${fr(P([L * d, 0], T), P([d, 0], T))} = ${L} : le taux s'approche de ${L} %.`, verif: { f, a: Infinity, L } }; },
() => { const k = ent(2, 6), m = sauf(-5, 5, 0), b = ent(1, 8), c = sauf(-9, 9, 0), s = un([PI, MI]), f = x => k / (x + b) * (m * x + c);
  return { type: 'nombre', ok: [k * m, 1], avant: 'limite =', q: `Deux signaux se multiplient : l'un s'éteint, l'autre explose. Que vaut la limite ?${bloc(lim(s, `${fr(k, P([1, b]))} · (${P([m, c])})`))}`,
    aide: `C'est une forme 0 · ∞ : effectue le produit pour obtenir une seule fraction.`, expl: `Le produit vaut ${fr(P([k * m, k * c]), P([1, b]))}, dont la limite est celle de ${fr(P([k * m, 0]), P([1, 0]))} = ${n(k * m)}.`,
    ctrl: () => Math.abs(f(s === PI ? 1e7 : -1e7) - k * m) < 1e-3 }; },
() => { const m = un([1, 2, 3, -1, -2]), a = sauf(-6, 6, 0), s = un([PI, MI]), f = x => m * x * x / (x + a) - m * x, mx = P([m, 0]);
  return { type: 'nombre', ok: [-a * m, 1], avant: 'limite =', q: `Deux signaux géants se soustraient. Que reste-t-il très loin ?${bloc(lim(s, `(${fr(P([m, 0, 0]), P([1, a]))}${m < 0 ? ' + ' : ' − '}${P([Math.abs(m), 0])})`))}`,
    aide: `« ∞ − ∞ » ne vaut pas forcément 0. Réduis au même dénominateur avant de chercher la limite.`,
    expl: `${fr(P([m, 0, 0]) + (m < 0 ? ' + ' : ' − ') + P([Math.abs(m), 0]) + fac(-a), P([1, a]))} = ${fr(P([-a * m, 0]), P([1, a]))}, qui tend vers ${n(-a * m)}.`,
    ctrl: () => Math.abs(f(s === PI ? 1e6 : -1e6) + a * m) < 1e-2 }; },
() => { const v = ent(1, 3), a = sauf(-5, 5, 0), c = ent(2, 4), d = ent(1, 9), b = ent(1, 9), s = un([1, -1]), S = s > 0 ? PI : MI, bon = signe(a * s), q = v === 1 ? fr(P([a, 0, 0, 0]), n(d)) : fr(P([a, 0, 0, 0]), P([c, 0, 0]));
  const l3 = v === 1 ? `Le signe de cette expression pour ${X} → ${S} est celui de ${par(a)} fois celui de ${X}<sup>3</sup>` : v === 2 ? `Je simplifie par ${X}<sup>2</sup> : il reste ${rat(a, c)}` : `Je simplifie par ${X}<sup>2</sup> : il reste ${fr(P([a, 0]), n(c))}`;
  const l4 = v === 1 ? `La limite vaut ${signe(a * s)}` : v === 2 ? `La limite vaut ${rat(a, c)}` : `La limite vaut ${signe(-a * s)}`;
  const L = [`Je vois une forme ${fr('∞', '∞')}`, `Je garde les termes de plus haut degré : ${q}`, l3, l4].map((t, i) => `<b>${i + 1}.</b> ${t}`), ok = [0, 1, 2, 3][v];
  return { type: 'choix', fixe: true, opts: L, ok, q: `Le robot LIM-1 a calculé cette limite et s'est trompé. Quelle est la ligne de sa <b>première</b> erreur ?${bloc(lim(S, fr(P([a, 0, b, 0]), P([c, 0, d]))))}`,
    aide: `Vérifie : quel est le terme de plus haut degré de chaque polynôme ? Que donne ${X}<sup>3</sup> divisé par ${X}<sup>2</sup> ? Quel est le signe à la fin ?`,
    expl: [`Au dénominateur, le terme de plus haut degré est ${P([c, 0, 0])}, pas ${n(d)}.`, `${X}<sup>3</sup> divisé par ${X}<sup>2</sup> donne ${X} : il reste ${fr(P([a, 0]), n(c))}.`, `${fr(P([a, 0]), n(c))} pour ${X} → ${S} donne ${bon}.`][v - 1] + ` La bonne limite est ${bon}.`,
    ctrl: () => { const y = (a * (s * 1e6) ** 3 + b * s * 1e6) / (c * 1e12 + d); return (y > 0 ? PI : MI) === bon && Math.abs(y) > 1e4; } }; },
() => { const L = ent(2, 6), b = ent(1, 7), c = ent(1, 7), d = un([2, 3]);
  const oui = mel([[fr(P([L, b]), P([1, c])), x => (L * x + b) / (x + c)], [fr(P([L * d, -b]), P([d, c])), x => (L * d * x - b) / (d * x + c)], [fr(P([L, 0, b]), P([1, 1, c])), x => (L * x * x + b) / (x * x + x + c)], [`${L} + ${fr(b, P([1, c]))}`, x => L + b / (x + c)]]).slice(0, un([1, 2, 3]));
  const non = mel([[fr(P([L, 0, b]), P([1, c])), x => (L * x * x + b) / (x + c)], [fr(P([L, b]), P([1, 0, c])), x => (L * x + b) / (x * x + c)], [fr(P([1, L]), P([1, c])), x => (x + L) / (x + c)], [fr(P([L, b]), P([d, c])), x => (L * x + b) / (d * x + c)], [`${fr(b, P([1, c]))}`, x => b / (x + c)]]).slice(0, 5 - oui.length), l = [...oui, ...non];
  return { ...mul(l.map((e, i) => [e[0], i < oui.length])), q: `Hypatie émet à la fréquence ${L}. Coche <b>toutes</b> les fonctions qui vérifient${bloc(lim(PI, `${fx} = ${L}`))}`,
    aide: `Compare les degrés, puis, s'ils sont égaux, divise les coefficients dominants.`, expl: `Il faut des degrés égaux avec un rapport des coefficients dominants égal à ${L} (ou une constante ${L} plus un terme qui tend vers 0).`,
    ctrl: () => l.every((e, i) => (Math.abs(e[1](1e7) - L) < 1e-3) === (i < oui.length)) }; }
];

/* ---------- Secteur 4 : lever 0/0 ---------- */
const s4 = [
() => { const a = ent(2, 5), b = ent(1, 6), F0 = fr(0, 0);
  return { type: 'paires', q: `Diagnostic ! Remplace ${X} par la valeur indiquée et relie chaque limite à la forme obtenue.`,
    L: [lim(a, fr(P([1, 0, -a * a]), P([1, -a]))), lim(a, fr(P([1, b]), P([1, -a]))), lim(a, fr(P([1, -a]), P([1, b]))), lim(PI, fr(P([1, 0, b]), P([1, -a])))],
    R: [`${F0} : à simplifier`, `${fr(a + b, 0)} : limite infinie`, `${fr(0, a + b)} : limite 0`, `${fr('∞', '∞')} : comparer les degrés`],
    aide: `Calcule séparément le numérateur et le dénominateur.`, expl: `Seules les formes ${F0} et ${fr('∞', '∞')} sont indéterminées ici : elles demandent un calcul de plus.` }; },
() => { const a = sauf(-7, 7, 0), b = sauf(-7, 7, 0, a, -a);
  return { ...ch(fac(a) + fac(b), [fac(-a) + fac(-b), fac(a) + fac(-b), fac(-a) + fac(b)]), q: `Pour réparer la faille, il faut factoriser. Quelle est la bonne clé ?${bloc(P(trin(a, b)))}`,
    aide: `Cherche deux nombres de somme ${n(a + b)} et de produit ${n(a * b)}.`, expl: `${par(a)} + ${par(b)} = ${n(a + b)} et ${par(a)} · ${par(b)} = ${n(a * b)}.` }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-6, 6, 0, a);
  return { type: 'ordre', q: `Remets les étapes de réparation dans l'ordre.${bloc(lim(a, fr(P(trin(a, b)), P([1, -a]))))}`,
    lignes: [`Je remplace ${X} par ${n(a)} : ${fr(0, 0)}, forme indéterminée`, `Je factorise : ${fr(fac(a) + fac(b), fac(a))}`, `Je simplifie : il reste ${P([1, -b])}`, `Je remplace encore ${X} par ${n(a)} : la limite vaut ${n(a - b)}`],
    aide: `On commence toujours par remplacer ${X}, pour savoir si la forme est indéterminée.`, expl: `Remplacer, factoriser, simplifier, remplacer : c'est la méthode pour lever ${fr(0, 0)}.`, verif: { f: x => val(trin(a, b), x) / (x - a), a, L: a - b } }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-5, 5, 0, a, -a);
  return { type: 'nombre', ok: [2 * a, a - b], avant: 'limite =', q: `Calcule la limite (une fraction s'écrit avec /).${bloc(lim(a, fr(P([1, 0, -a * a]), P(trin(a, b)))))}`,
    aide: `Factorise en haut (différence de deux carrés) et en bas. Le facteur ${fac(a)} se simplifie.`,
    expl: `${fr(fac(a) + fac(-a), fac(a) + fac(b))} = ${fr(P([1, a]), P([1, -b]))}, qui tend vers ${fr(n(2 * a), n(a - b))}${pgcd(2 * a, a - b) > 1 || a < b ? ' = ' + rat(2 * a, a - b) : ''}.`, verif: { f: x => (x * x - a * a) / val(trin(a, b), x), a, L: 2 * a / (a - b) } }; },
() => { let a, b; do { a = sauf(-4, 4, 0); b = sauf(-5, 5, 0, a); } while (Math.abs(a - b) > 5); const f = x => x - b;
  return { type: 'cadrans', d: [{ n: 'x', min: -6, max: 6, v: 0, axe: 'x' }, { n: 'y', min: -6, max: 6, v: 0, axe: 'y' }], ok: [a, a - b],
    draw: (v, fin) => ({ viseur: v, ...(fin ? { f, trous: [[a, a - b]] } : {}) }), q: `Une faille se cache dans la courbe. Place le viseur sur le <b>trou</b>.${bloc(`${fx} = ${fr(P(trin(a, b)), P([1, -a]))}`)}`,
    aide: `L'abscisse du trou annule le dénominateur. Sa hauteur est la limite en ce point.`, expl: `${fx} = ${P([1, -b])} si ${X} ≠ ${n(a)} : la courbe est une droite trouée en (${n(a)} ; ${n(a - b)}).`, verif: { f: x => val(trin(a, b), x) / (x - a), a, L: a - b } }; },
() => { const a = ent(2, 7), v = ent(0, 2), D = P([1, -a]);
  const L = [[`En remplaçant : ${fr(0, 0)}`], [`${P([1, 0, -a * a])} = ${fac(a)}${fac(v === 0 ? a : -a)}`], [`Je simplifie par ${fac(a)} : il reste ${v === 2 ? P([1, a]) : P([1, -a])}`], [`La limite vaut 0`]].map((e, i) => `<b>${i + 1}.</b> ${e[0]}`);
  return { type: 'choix', opts: L, ok: v + 1, fixe: true, q: `Le robot LIM-1 s'est trompé. À quelle ligne se trouve sa <b>première</b> erreur ?${bloc(lim(a, fr(P([1, 0, -a * a]), D)))}`,
    aide: `Vérifie chaque ligne à partir de la précédente. Rappel : <i>a</i><sup>2</sup> − <i>b</i><sup>2</sup> = (<i>a</i> − <i>b</i>)(<i>a</i> + <i>b</i>).`,
    expl: [`${P([1, 0, -a * a])} = ${fac(a)}${fac(-a)}, et non ${fac(a)}<sup>2</sup>.`, `Après simplification, il reste l'autre facteur : ${P([1, a])}.`, `En remplaçant ${X} par ${a} dans ${P([1, a])}, on trouve ${2 * a}.`][v] + ` La bonne limite est ${2 * a}.` }; },
() => { const a = sauf(-6, 6, 0), v = ent(0, 2);
  const [N, D, num, den, res] = [[[1, 0, 0, -(a ** 3)], [1, -a], 3 * a * a, 1, `${fac(a)}(${P([1, a, a * a])})`], [[1, 0, -a * a, 0], [1, -a], 2 * a * a, 1, `${X}${fac(a)}${fac(-a)}`], [[1, -a, 0, 0], [1, 0, -a * a], a, 2, `${X}<sup>2</sup>${fac(a)}`]][v];
  return { type: 'nombre', ok: [num, den], avant: 'limite =', q: `La faille est de degré 3. Calcule la limite (une fraction s'écrit avec /).${bloc(lim(a, fr(P(N), P(D))))}`,
    aide: `Forme ${fr(0, 0)} : le facteur ${fac(a)} se trouve en haut et en bas.${v === 0 ? ` Rappel : <i>a</i><sup>3</sup> − <i>b</i><sup>3</sup> = (<i>a</i> − <i>b</i>)(<i>a</i><sup>2</sup> + <i>ab</i> + <i>b</i><sup>2</sup>).` : ` Commence par la mise en évidence.`}`,
    expl: `Le numérateur vaut ${res}. Après simplification par ${fac(a)}, on remplace ${X} par ${n(a)} : ${rat(num, den)}.`,
    ctrl: () => Math.abs(val(N, a + 1e-6) / val(D, a + 1e-6) - num / den) < 1e-3 }; },
() => { const a = sauf(-4, 4, 0), c = sauf(-5, 5, 0, a), m = un([2, 3]), e = sauf(-7, 7, 0, m * a), N = [m, -e - m * a, a * e], num = m * a - e, den = a - c;
  return { type: 'nombre', ok: [num, den], avant: 'limite =', q: `Les deux étages de la fraction sont fissurés. Calcule la limite (une fraction s'écrit avec /).${bloc(lim(a, fr(P(N), P(trin(a, c)))))}`,
    aide: `Les deux trinômes s'annulent en ${n(a)} : chacun contient le facteur ${fac(a)}. Attention au coefficient ${m} en haut.`,
    expl: `${fr(`${fac(a)}(${P([m, -e])})`, fac(a) + fac(c))} = ${fr(P([m, -e]), P([1, -c]))}, qui vaut ${rat(num, den)} en ${n(a)}.`,
    ctrl: () => Math.abs(val(N, a + 1e-6) / val(trin(a, c), a + 1e-6) - num / den) < 1e-3 }; },
() => { const a = sauf(-5, 5, 0), k = ent(1, 6), f = x => k / (x - a) - 2 * a * k / (x * x - a * a);
  return { ...ch(rat(k, 2 * a), ['0', PI, rat(k, a)]), q: `Deux fractions explosent en même temps. Que vaut la limite ?${bloc(lim(a, `(${fr(k, P([1, -a]))}${a < 0 ? ' + ' : ' − '}${fr(2 * Math.abs(a) * k, P([1, 0, -a * a]))})`))}`,
    aide: `« ∞ − ∞ » est indéterminé. Réduis au même dénominateur : ${P([1, 0, -a * a])} = ${fac(a)}${fac(-a)}.`,
    expl: `${fr((k === 1 ? '' : k) + fac(-a) + (a < 0 ? ' + ' : ' − ') + 2 * Math.abs(a) * k, fac(a) + fac(-a))} = ${fr(k, P([1, a]))}, qui tend vers ${rat(k, 2 * a)}.`,
    ctrl: () => Math.abs(f(a + 1e-5) - k / (2 * a)) < 1e-3 }; },
() => { const a = sauf(-6, 6, 0), T = [[fr(P(trin(a, a)), P([1, -a])), 0, x => (x - a)], [fr(P([1, -a]), P(trin(a, a))), 2, x => 1 / (x - a)], [fr(P([1, 0, -a * a]), P([1, -a])), 1, x => x + a], [fr(P([1, 0, -a * a]), P(trin(a, a))), 2, x => (x + a) / (x - a)], [fr(P(trin(a, a)), P([1, 0, -a * a])), 0, x => (x - a) / (x + a)]];
  let L; do L = mel(T).slice(0, 3); while (new Set(L.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['0', 'réel non nul', 'pas de réel'], rows: L.map(e => ({ l: lim(a, e[0]), ok: e[1] })), q: `Trois failles de la forme ${fr(0, 0)}. Après réparation, que trouve-t-on ?`,
    aide: `Factorise, simplifie une seule fois chaque facteur commun, puis regarde s'il reste un ${fac(a)} en haut ou en bas.`,
    expl: `S'il reste ${fac(a)} seulement en haut, la limite est 0. S'il reste seulement en bas, il n'y a pas de limite réelle. S'il disparait, on trouve un réel non nul.`,
    ctrl: () => L.every(([, k, f]) => { const y = Math.abs(f(a + 1e-6)); return (y < 1e-3 ? 0 : y > 1e4 ? 2 : 1) === k; }) }; }
];

/* ---------- Secteur 5 : asymptotes obliques ---------- */
const obl = (m, p, r, a) => [m, p - m * a, r - p * a]; // (mx+p)(x-a)+r
const s5 = [
() => { const a = ent(1, 5), b = ent(1, 7), c = ent(1, 5), m = ent(2, 4), non = mel([[fr(P([m, b]), P([1, -a])), false], [fr(P([b + 1, 0]), P([1, 0, c])), false], [fr(P([1, 0, 0, b]), P([1, -a * 2])), a * a * a * 8 + b === 0]]).slice(0, 2);
  return { ...mul([[fr(P([m, 0, b]), P([1, a])), true], [fr(P([1, 0, 0, 1]), P([1, 0, c + 1])), true], ...non]), q: `Quelles routes sont <b>obliques</b> ? Sélectionne toutes les fonctions qui ont une asymptote oblique.`,
    aide: `Il y a une AO quand le degré du numérateur dépasse celui du dénominateur d'<b>exactement 1</b> (et que la division ne tombe pas juste).`, expl: `Écart de degré égal à 1 : AO. Écart nul ou négatif : AH. Écart de 2 : ni AH ni AO.` }; },
() => { const m = un([1, 1, 2, 3]), a = sauf(-3, 3, 0), p = sauf(-4, 4, 0), r = sauf(-5, 5, 0), c = obl(m, p, r, a);
  return { type: 'cadrans', d: [{ n: 'm', min: -4, max: 4, v: 0 }, { n: 'p', min: -6, max: 6, v: 0 }, { n: 'r', min: -6, max: 6, v: 0 }], ok: [m, p, r],
    live: v => `Ton réglage donne : ${P(obl(v[0], v[1], v[2], a))}`,
    q: `Programme la <b>division euclidienne</b> de ${P(c)} par ${P([1, -a])}.${bloc(`${P(c)} = ${fac(a)}(<i>m</i>${X} + <i>p</i>) + <i>r</i>`)}`,
    aide: `Commence par <i>m</i> : ${P([m, 0, 0])} divisé par ${X}. Ensuite cherche <i>p</i> avec le terme en ${X}, puis le reste <i>r</i>.`,
    expl: `Quotient ${P([m, p])}, reste ${n(r)} : ${fr(P(c), P([1, -a]))} = ${P([m, p])}${r < 0 ? ' − ' : ' + '}${fr(Math.abs(r), P([1, -a]))}. Donc AO ≡ <i>y</i> = ${P([m, p])}.`, verif: { f: x => val(c, x) - (x - a) * (m * x + p), a: 1.7, L: r } }; },
() => { const m = un([1, -1, 2, -2]), a = ent(-1, 1), p = ent(-3, 3), r = un([1, 2, -1, -2]), f = x => m * x + p + r / (x - a);
  return { type: 'cadrans', d: [{ n: 'm', min: -4, max: 4, v: 0 }, { n: 'p', min: -6, max: 6, v: 0 }], ok: [m, p], draw: v => ({ f, poles: [a], route: v }),
    q: `Trace la route de fuite : règle la droite <i>y</i> = <i>m</i>${X} + <i>p</i> pour qu'elle soit l'<b>asymptote oblique</b> de la courbe.`,
    aide: `Regarde les bords du radar : la droite doit s'y coller à la courbe. <i>m</i> est la pente, <i>p</i> la hauteur en ${X} = 0.`,
    expl: `Loin du centre, la courbe suit la droite <i>y</i> = ${P([m, p])} : c'est l'AO.`, verif: { f: x => f(x) - m * x - p, a: Infinity, L: 0 } }; },
() => { const m = ent(2, 4), a = ent(1, 4), p = sauf(-4, 4, 0), r = ent(1, 4), h = sauf(2, 6, m), b = ent(1, 7);
  return { type: 'paires', q: `Relie chaque trajectoire à son comportement à l'infini.`, L: [fr(P(obl(m, p, r, a)), P([1, -a])), fr(P([h, b]), P([1, a])), fr(P([b, 1]), P([1, 0, h])), fr(P([1, 0, 0, b]), P([1, a + b]))],
    R: [`AO ≡ <i>y</i> = ${P([m, p])}`, `AH ≡ <i>y</i> = ${h}`, `AH ≡ <i>y</i> = 0`, `ni AH ni AO`], aide: `Compare d'abord les degrés. Un écart d'une unité en faveur du numérateur annonce une AO.`,
    expl: `Écart de degré : +1 → AO ; 0 → AH (rapport des coefficients) ; −1 → AH ≡ <i>y</i> = 0 ; +2 → aucune des deux.`, verif: { f: x => val(obl(m, p, r, a), x) / (x - a) - m * x - p, a: Infinity, L: 0 } }; },
() => { const m = un([1, 2, -1, 3]), p = sauf(-5, 5, 0), r = sauf(-6, 6, 0), a = sauf(-4, 4, 0);
  return { type: 'bascule', opts: ['au-dessus', 'en dessous'], rows: [{ l: `${X} → ${PI}`, ok: +(r < 0) }, { l: `${X} → ${MI}`, ok: +(r > 0) }],
    q: `Le vaisseau suit la courbe de${bloc(`${fx} = ${P([m, p])}${r < 0 ? ' − ' : ' + '}${fr(Math.abs(r), P([1, -a]))}`)}Est-il au-dessus ou en dessous de l'asymptote oblique ?`,
    aide: `Regarde le signe de ${fx} − (${P([m, p])}), c'est-à-dire de ${r < 0 ? '−' : ''}${fr(Math.abs(r), P([1, -a]))}, pour ${X} très grand, puis très petit (négatif).`,
    expl: `L'écart est ${r < 0 ? '−' : ''}${fr(Math.abs(r), P([1, -a]))} : ${r > 0 ? 'positif en +∞ (au-dessus), négatif en −∞ (en dessous)' : 'négatif en +∞ (en dessous), positif en −∞ (au-dessus)'}.`, verif: { ecart: x => r / (x - a) } }; },
() => { const m = ent(2, 5), a = ent(1, 3), p = sauf(-6, 6, 0), r = un([-4, -3, -2, 2, 3, 4]), c = obl(m, p, r, a);
  return { type: 'nombre', ok: [1000 * m + p, 1], avant: `${F}(1000) ≈`, q: `Panne de calculatrice ! Utilise l'asymptote oblique pour estimer ${F}(1000) à l'unité près.${bloc(`${fx} = ${fr(P(c), P([1, -a]))}`)}`,
    aide: `Trouve l'AO par division euclidienne, puis remplace ${X} par 1000 dans son équation.`, expl: `${fx} = ${P([m, p])}${r < 0 ? ' − ' : ' + '}${fr(Math.abs(r), P([1, -a]))}. En 1000, la fraction est presque nulle : ${F}(1000) ≈ ${m} · 1000${sg(p)} = ${1000 * m + p}.`, verif: { proche: [val(c, 1000) / (1000 - a), 1000 * m + p] } }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-6, 6, 0, a, -a), c = sauf(-6, 6, 0, -a * (a + b)), D = q => `<i>y</i> = ${P([1, q])}`;
  return { ...ch(D(a + b), [D(b), D(b - a), `<i>y</i> = ${X}`]), q: `Quelle est l'équation de l'asymptote oblique de cette route ?${bloc(`${fx} = ${fr(P([1, b, c]), P([1, -a]))}`)}`,
    aide: `Ne garder que les termes de plus haut degré donne la pente, mais pas la hauteur. Fais la division euclidienne complète.`,
    expl: `${fx} = ${P([1, a + b])}${c + a * (a + b) < 0 ? ' − ' : ' + '}${fr(Math.abs(c + a * (a + b)), P([1, -a]))} : AO ≡ ${D(a + b)}.`,
    ctrl: () => Math.abs((1e12 + b * 1e6 + c) / (1e6 - a) - (1e6 + a + b)) < 1e-2 }; },
() => { const m = un([1, 2, -1, -2, 3]), p = sauf(-5, 5, 0), c = sauf(-7, 7, 0), k = ent(1, 6), f = x => m * x + p + (x - c) / (x * x + k);
  return { type: 'nombre', ok: [c, 1], avant: `${X} =`, q: `La trajectoire d'Hypatie traverse sa route oblique. En quelle abscisse ?${bloc(`${fx} = ${P([m, p])} + ${fr(P([1, -c]), P([1, 0, k]))}`)}`,
    aide: `Quelle est l'asymptote oblique ? La courbe la coupe quand l'écart entre les deux est nul.`,
    expl: `L'AO est <i>y</i> = ${P([m, p])}. L'écart ${fr(P([1, -c]), P([1, 0, k]))} est nul quand ${X} = ${n(c)}.`, ctrl: () => Math.abs(f(c) - (m * c + p)) < 1e-9 }; },
() => { const m = ent(2, 4), a = sauf(-4, 4, 0), p = sauf(-5, 5, 0, -m * a), r = sauf(-6, 6, 0), c = obl(m, p, r, a), mx = P([m, 0]);
  return { type: 'ordre', q: `Remets la division euclidienne dans l'ordre, jusqu'à l'asymptote oblique.${bloc(`${fr(P(c), P([1, -a]))}`)}`,
    lignes: [`Premier terme du quotient : ${P([m, 0, 0])} divisé par ${X} donne ${mx}`, `Je soustrais ${mx}${fac(a)} : il reste ${P([p, r - p * a])}`, `Terme suivant du quotient : ${n(p)}`, `Je soustrais ${n(p)} · ${fac(a)} : le reste vaut ${n(r)}`, `AO ≡ <i>y</i> = ${P([m, p])}`],
    aide: `On traite le terme de plus haut degré d'abord, on soustrait, puis on recommence avec ce qui reste.`, expl: `${P(c)} = ${fac(a)}(${P([m, p])})${sg(r)}.`,
    ctrl: () => [-2, .5, 3].every(x => Math.abs(val(c, x) - ((x - a) * (m * x + p) + r)) < 1e-9) }; },
() => { const m = un([1, 2, -1, -2]), p = sauf(-4, 4, 0), r = sauf(-5, 5, 0), a = sauf(-4, 4, 0), va = Math.random() < .6, ob = Math.random() < .6, li = Math.random() < .5, f = x => m * x + p + r / (x - a);
  const L = [[`AV ≡ ${X} = ${n(va ? a : -a)}`, va], [`AO ≡ <i>y</i> = ${P(ob ? [m, p] : [m, 0])}`, ob], [`La courbe coupe son asymptote oblique`, false], [`${lim(PI, fx)} = ${signe(li ? m : -m)}`, li], [`La courbe est au-dessus de l'AO quand ${X} → ${PI}`, r > 0]];
  if (!L.some(e => e[1])) L[1] = [`AO ≡ <i>y</i> = ${P([m, p])}`, true];
  return { ...mul(L), q: `Inspection de la route. Coche tout ce qui est vrai.${bloc(`${fx} = ${P([m, p])}${r < 0 ? ' − ' : ' + '}${fr(Math.abs(r), P([1, -a]))}`)}`,
    aide: `L'écart entre la courbe et la droite <i>y</i> = ${P([m, p])} est la fraction. Peut-il être nul ? Quel est son signe très loin à droite ?`,
    expl: `AV ≡ ${X} = ${n(a)}, AO ≡ <i>y</i> = ${P([m, p])}. L'écart n'est jamais nul et il est ${r > 0 ? 'positif' : 'négatif'} en ${PI}. La limite en ${PI} est ${signe(m)}.`,
    ctrl: () => (f(1e6) - m * 1e6 - p > 0) === (r > 0) && (f(1e6) > 0) === (m > 0) && Math.abs(f(a + 1e-7)) > 1e4 }; }
];

/* ---------- Secteur 6 : la Singularité ---------- */
const s6 = [
() => { const a = sauf(-3, 3, 0), b = sauf(-3, 3, 0), k = sauf(-4, 4, 0), H = (x, v) => v[1] + v[2] / (x - v[0]), but = [a, b, k];
  return { type: 'cadrans', d: [{ n: 'a', min: -5, max: 5, v: 0 }, { n: 'b', min: -5, max: 5, v: 0 }, { n: 'k', min: -5, max: 5, v: 1 }], ok: but,
    draw: v => ({ fantome: { f: x => H(x, but), poles: [a] }, f: x => H(x, v), poles: [v[0]], av: [v[0]], ah: [v[1]] }),
    q: `La Singularité a effacé la formule. Règle <i>a</i>, <i>b</i> et <i>k</i> pour que ta courbe recouvre la courbe en pointillés.${bloc(`${fx} = <i>b</i> + ${fr('<i>k</i>', `${X} − <i>a</i>`)}`)}`,
    aide: `<i>a</i> donne l'asymptote verticale et <i>b</i> l'asymptote horizontale. Règle <i>k</i> en dernier : son signe décide de quel côté la courbe monte.`,
    expl: `AV ≡ ${X} = ${n(a)}, AH ≡ <i>y</i> = ${n(b)} et <i>k</i> = ${n(k)}.`, verif: { f: x => H(x, but), a, infini: true } }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-5, 5, 0, a, -a);
  return { type: 'nombre', ok: [-a - b, 1], avant: '<i>m</i> =', q: `Pour quelle valeur de <i>m</i> cette limite est-elle un <b>nombre réel</b> ?${bloc(lim(a, fr(`${X}<sup>2</sup> + <i>m</i>${X}${sg(a * b)}`, P([1, -a]))))}`,
    aide: `Le dénominateur tend vers 0. Pour éviter l'infini, le numérateur doit aussi s'annuler en ${n(a)}.`, expl: `${a * a} + ${par(a)}<i>m</i>${sg(a * b)} = 0 donne <i>m</i> = ${n(-a - b)}. La limite vaut alors ${n(a - b)}.`, verif: { f: x => val(trin(a, b), x) / (x - a), a, L: a - b } }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-4, 4, 0, a), m = ent(2, 4), c = sauf(-3, 3, 0, a, b), ob = Math.random() < .5; // ob : N de degré 3
  const N = ob ? [1, -a, c === 0 ? 1 : Math.abs(c), -a * Math.abs(c)] : [m, -m * (a + c), m * a * c], f = x => val(N, x) / val(trin(a, b), x);
  return { type: 'bascule', opts: ['trou', 'AV', 'AH', 'AO'], rows: [...mel([{ l: `en ${X} = ${n(a)}`, ok: 0 }, { l: `en ${X} = ${n(b)}`, ok: 1 }]), { l: `à l'infini`, ok: ob ? 3 : 2 }],
    q: `Dresse la carte d'identité de cette fonction.${bloc(`${fx} = ${fr(P(N), P(trin(a, b)))}`)}`,
    aide: `Factorise le dénominateur : il s'annule en ${n(a)} et en ${n(b)}. Laquelle de ces valeurs annule aussi le numérateur ? Ensuite compare les degrés.`,
    expl: `En ${n(a)}, haut et bas s'annulent : trou. En ${n(b)}, seul le bas s'annule : AV. À l'infini, ${ob ? 'le degré du haut dépasse de 1 celui du bas : AO' : `les degrés sont égaux : AH ≡ <i>y</i> = ${m}`}.`,
    verif: { f, a, L: ob ? (a * a + Math.abs(c)) / (a - b) : m * (a - c) / (a - b), aussi: b } }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-4, 4, 0, 1), k = ent(1, 5), s = un([1, -1]), N = [b, -a * b + s * k];
  return { ...ch(fr(P(N), P([1, -a])), [fr(P([b, -a * b - s * k]), P([1, -a])), fr(P([b, a * b + s * k]), P([1, a])), fr(P([b, s * k + 6]), P([1, 0, -a * a]))]),
    q: `Retrouve la fonction à partir de ces trois indices.${bloc(`AV ≡ ${X} = ${n(a)} &nbsp; AH ≡ <i>y</i> = ${n(b)}<br>${lim(a, fx, '+')} = ${signe(s)}`)}`,
    aide: `Élimine d'abord celles qui n'ont pas la bonne AV ou la bonne AH. Pour les autres, calcule le signe du numérateur en ${n(a)}.`,
    expl: `En ${n(a)}, le numérateur ${P(N)} vaut ${n(s * k)}. À droite de ${n(a)}, le dénominateur est positif : la limite est ${signe(s)}.`, verif: { f: x => val(N, x) / (x - a), a, d: 1, L: s * Infinity } }; },
() => { const a = ent(-2, 2), m = un([1, -1, 2, -2]), p = ent(-3, 3), r = un([1, 2, -2, 3]), H = (x, v) => v[1] * x + v[2] + r / (x - v[0]), but = [a, m, p];
  return { type: 'cadrans', d: [{ n: 'a', min: -5, max: 5, v: 0 }, { n: 'm', min: -3, max: 3, v: 0 }, { n: 'p', min: -5, max: 5, v: 0 }], ok: but,
    draw: v => ({ fantome: { f: x => H(x, but), poles: [a] }, f: x => H(x, v), poles: [v[0]], av: [v[0]], ao: [v[1], v[2]] }),
    q: `Dernière courbe à reconstruire, avec une route oblique.${bloc(`${fx} = <i>m</i>${X} + <i>p</i>${r < 0 ? ' − ' : ' + '}${fr(Math.abs(r), `${X} − <i>a</i>`)}`)}`,
    aide: `Place d'abord l'AV avec <i>a</i>. Règle ensuite la pente <i>m</i>, puis la hauteur <i>p</i> de l'AO.`, expl: `AV ≡ ${X} = ${n(a)} et AO ≡ <i>y</i> = ${P([m, p])}.`, verif: { f: x => H(x, but) - m * x - p, a: Infinity, L: 0 } }; },
() => { const a = sauf(-3, 3, 0), b = sauf(-3, 3, 0), t = 2, m = t * b, q = t * a; const c = [1, 5, 7].find(v => v + m * a !== 0);
  return { type: 'cadrans', d: [{ n: 'm', min: -8, max: 8, v: 0 }, { n: 'n', min: -8, max: 8, v: 0 }], ok: [m, q],
    q: `Verrou à deux cadrans : trouve <i>m</i> et <i>n</i> pour que AV ≡ ${X} = ${n(a)} et AH ≡ <i>y</i> = ${n(b)}.${bloc(`${fx} = ${fr(`<i>m</i>${X} + ${c}`, `2${X} − <i>n</i>`)}`)}`,
    aide: `AH : le rapport des coefficients de ${X} est ${fr('<i>m</i>', 2)}. AV : le dénominateur s'annule en ${n(a)}.`, expl: `${fr('<i>m</i>', 2)} = ${n(b)} donne <i>m</i> = ${n(m)} ; 2 · ${par(a)} − <i>n</i> = 0 donne <i>n</i> = ${n(q)}.`, verif: { f: x => (m * x + c) / (2 * x - q), a: Infinity, L: b, aussi: a } }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-4, 4, 0, a), c = sauf(-5, 5, 0, a, b), D = (a - c) / (a - b), f = x => (x - c) / val(trin(a, b), x);
  return { type: 'bascule', opts: [MI, PI], rows: [{ l: lim(a, fx, '−'), ok: +(D < 0) }, { l: lim(a, fx, '+'), ok: +(D > 0) }],
    q: `Dernier virage au bord du trou noir en ${X} = ${n(a)} !${bloc(`${fx} = ${fr(P([1, -c]), P(trin(a, b)))}`)}`,
    aide: `Factorise : ${P(trin(a, b))} = ${fac(a)}${fac(b)}. En ${n(a)}, seul ${fac(a)} change de signe.`,
    expl: `Près de ${n(a)}, ${fr(P([1, -c]), P([1, -b]))} vaut environ ${rat(a - c, a - b)}, qui est ${D > 0 ? 'positif' : 'négatif'}. On divise par ${fac(a)}, négatif à gauche et positif à droite : ${signe(-D)} puis ${signe(D)}.`, verif: { f, a, cotes: [-D, D] } }; },
() => { const a = sauf(-4, 4, 0), b = sauf(-4, 4, 0, a, -a), c = sauf(-5, 5, 0, a, b), m = un([2, 3, -2]), N = [m, -m * (a + c), m * a * c], D = trin(a, b), f = x => val(N, x) / val(D, x), L = rat(m * (a - c), a - b);
  const V = mel([true, false, un([true, false]), un([true, false])]);
  const l = [[`AV ≡ ${X} = ${n(V[0] ? b : a)}`, V[0]], [`Trou en (${n(a)} ; ${V[1] ? L : n(0)})`, V[1]], [`AH ≡ <i>y</i> = ${V[2] ? n(m) : 0}`, V[2]], [`${F}(${n(V[3] ? c : b)}) = 0`, V[3]], [`${F} a une asymptote oblique`, false]];
  return { ...mul(l), q: `La Singularité montre sa formule. Coche tout ce qui est vrai.${bloc(`${fx} = ${fr(P(N), P(D))}`)}`,
    aide: `Factorise le haut et le bas avant de répondre. Ne confonds pas trou, asymptote verticale et zéro.`,
    expl: `${fx} = ${fr(`${m < 0 ? '−' : ''}${Math.abs(m)}${fac(a)}${fac(c)}`, fac(a) + fac(b))} : trou en (${n(a)} ; ${L}), AV ≡ ${X} = ${n(b)}, AH ≡ <i>y</i> = ${n(m)}, zéro en ${n(c)}.`,
    ctrl: () => Math.abs(f(a + 1e-6) - m * (a - c) / (a - b)) < 1e-3 && Math.abs(f(1e7) - m) < 1e-3 && f(c) === 0 && Math.abs(f(b + 1e-7)) > 1e4 }; },
() => { const a = sauf(-4, 4, 0), b = un([2, 3, -2, -3]), c = sauf(-5, 5, 0, a), d = sauf(-5, 5, 0, a, c), av = `AV ≡ ${X} = ${n(a)}`, trou = `trou en ${X} = ${n(a)}`, num = a * b === -1 ? 2 : 1;
  const l = [[fr(P([b, num]), P([1, -a])), `${av}, AH ≡ <i>y</i> = ${n(b)}`, x => (b * x + num) / (x - a)], [fr(P([b, -b * (a + c), b * a * c]), P(trin(a, d))), `${trou}, AH ≡ <i>y</i> = ${n(b)}`, x => b * (x - a) * (x - c) / val(trin(a, d), x)], [fr(P([1, 0, 1]), P([1, -a])), `${av}, AO ≡ <i>y</i> = ${P([1, a])}`, x => (x * x + 1) / (x - a)], [fr(P([1, 0, -a * a]), P([1, -a])), `${trou}, ni AH ni AO : une droite trouée`, x => (x * x - a * a) / (x - a)]];
  return { type: 'paires', q: `Quatre échos de la Singularité. Relie chaque fonction à sa carte d'identité.`, L: l.map(e => e[0]), R: l.map(e => e[1]),
    aide: `Pour chacune : le numérateur s'annule-t-il en ${n(a)} ? Puis compare les degrés.`, expl: `Un facteur ${fac(a)} simplifiable donne un trou. Degrés égaux : AH. Degré du haut supérieur d'une unité : AO, sauf si la division tombe juste (on obtient alors une droite).`,
    ctrl: () => l.every((e, i) => (Math.abs(e[2](a + 1e-7)) > 1e4) === (i % 2 === 0)) && Math.abs(l[0][2](1e7) - b) < 1e-3 && Math.abs(l[1][2](1e7) - b) < 1e-3 && Math.abs(l[2][2](1e6) - 1e6 - a) < 1e-2 }; },
() => { const m = sauf(-4, 4, 0), k = sauf(-5, 5, 0), c = sauf(-6, 6, 0), s = ent(1, 5), N = [m, k, m * s - k * c], D = [1, 0, s], f = x => val(N, x) / val(D, x);
  return { type: 'nombre', ok: [c, 1], avant: `${X} =`, q: `Une courbe peut traverser son horizon ! En quelle abscisse coupe-t-elle son asymptote horizontale ?${bloc(`${fx} = ${fr(P(N), P(D))}`)}`,
    aide: `Trouve d'abord l'équation de l'AH, puis résous ${fx} = cette valeur.`, expl: `AH ≡ <i>y</i> = ${n(m)}. ${P(N)} = ${m === 1 ? '' : m === -1 ? '−' : n(m)}(${P(D)}) donne ${P([k, -k * c])} = 0, donc ${X} = ${n(c)}.`,
    ctrl: () => Math.abs(f(c) - m) < 1e-9 && Math.abs(f(1e7) - m) < 1e-3 }; }
];

const SECTEURS = [
  { nom: "Le Poste d'observation", but: 'Lire une limite', q: s1, idees: ['saut', 'saut', 'fabriquer', 'infini', 'tableau', 'écriture', 'adhérent', 'infini', 'voisinage', 'viser'], recit: `Capitaine, ici LIM-1, le robot de bord du <i>Zénon</i>. La sonde Hypatie ne répond plus. Son dernier message vient du bord de la carte. Avant de partir, apprenons à lire le radar.`,
    memo: `${lim('<i>a</i>', fx, '−')} : on s'approche de <i>a</i> par la <b>gauche</b>. ${lim('<i>a</i>', fx, '+')} : par la <b>droite</b>. Si les deux donnent le même nombre, c'est la limite en <i>a</i>.`, fin: `Radar maitrisé. J'ai retrouvé la trace d'Hypatie : elle a traversé un champ de trous noirs.` },
  { nom: 'Le Champ des trous noirs', but: 'Asymptotes verticales', q: s2, idees: ['interdites', 'barrière', 'côtés', 'classer', 'repérer', 'fraction', 'graphique', 'compter', 'comportement', 'signes'], recit: `Chaque trou noir est une asymptote verticale : on peut s'en approcher autant qu'on veut, jamais le traverser. Repérons-les avant d'y tomber.`,
    memo: `Cherche les valeurs qui annulent le <b>dénominateur</b>. Si le numérateur ne s'annule pas en <i>a</i> : AV ≡ ${X} = <i>a</i>. S'il s'annule aussi, il faut simplifier.`, fin: `Aucun trou noir ne nous a eus. Devant nous, il n'y a plus que l'horizon.` },
  { nom: "L'Horizon", but: "Limites à l'infini", q: s3, idees: ['rapport', 'degrés', 'polynôme', 'horizon', 'classer', 'modèle', 'produit', 'différence', 'erreur', 'choisir'], recit: `L'espace est vide à perte de vue. Hypatie a visé l'infini. Pour la suivre, il faut savoir ce que devient une fonction très, très loin.`,
    memo: `À l'infini, garde les termes de <b>plus haut degré</b>. Limite réelle <i>b</i> : AH ≡ <i>y</i> = <i>b</i>.`, fin: `Cap tenu. Mais le radar affiche ${fr(0, 0)}… Je n'aime pas ça.` },
  { nom: 'La Faille 0/0', but: 'Lever une indétermination', q: s4, idees: ['formes', 'factoriser', 'étapes', 'calcul', 'trou', 'erreur', 'cube', 'trinômes', 'réduire', 'bilan'], recit: `L'espace est déchiré. Mes calculs donnent ${fr(0, 0)} : ce n'est ni 0, ni 1, ni l'infini. Il faut réparer la faille pour passer.`,
    memo: `Forme ${fr(0, 0)} en <i>a</i> : factorise haut et bas par (${X} − <i>a</i>), simplifie, puis remplace ${X} par <i>a</i>.`, fin: `Faille refermée. Hypatie est passée ici, puis elle est partie… en diagonale.` },
  { nom: 'La Route oblique', but: 'Asymptotes obliques', q: s5, idees: ['reconnaitre', 'division', 'route', 'comportement', 'position', 'estimer', 'équation', 'croisement', 'étapes', 'portrait'], recit: `La trace d'Hypatie ne suit plus l'horizon : elle monte tout droit, en biais. C'est une asymptote oblique. La division euclidienne nous donnera sa route.`,
    memo: `Si le degré du haut dépasse de 1 celui du bas, divise : ${fx} = <i>m</i>${X} + <i>p</i> + ${fr('reste', 'dénominateur')}. Alors AO ≡ <i>y</i> = <i>m</i>${X} + <i>p</i>.`, fin: `Je capte Hypatie ! Elle est retenue par quelque chose d'énorme.` },
  { nom: 'La Singularité', but: 'Tout combiner', q: s6, idees: ['fabriquer', 'paramètre', 'identité', 'indices', 'oblique', 'verrou', 'limites', 'vrai', 'fiches', 'horizon'], boss: true, recit: `Voilà la Singularité. Elle efface les formules et ne laisse que leur comportement. Il faudra tout utiliser pour libérer Hypatie. Prêt, capitaine ?`,
    memo: `Domaine, factorisation, trous et AV, comportement à l'infini, AH ou AO : c'est la carte d'identité d'une fonction.`, fin: `Hypatie est libre ! Son message : «&nbsp;On peut s'approcher de l'infini autant qu'on veut. Merci d'avoir fait le chemin.&nbsp;» Mission accomplie, capitaine.` }
];
const API = { SECTEURS, melange: mel, entier: ent, nombre: n, rat };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
