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
const s1 = [
() => { const a = sauf(-3, 3, 0), b = sauf(-3, 3, 0, a), k = un([-3, -2, 2, 3]), d = un([-1, 1]), f = x => b + k / (x - a);
  return { ...ch(signe(k * d), [signe(-k * d), n(b), n(a)]), g: { f, poles: [a], av: [a], ah: [b] },
    q: `Le radar montre le graphique de ${F}. Que vaut cette limite ?${bloc(lim(a, fx, d > 0 ? '+' : '−'))}`,
    aide: `Le petit <b>${d > 0 ? '+' : '−'}</b> veut dire : on s'approche de ${n(a)} par la <b>${d > 0 ? 'droite' : 'gauche'}</b>. Suis la courbe de ce côté : monte-t-elle ou descend-elle ?`,
    expl: `Quand ${X} s'approche de ${n(a)} par la ${d > 0 ? 'droite' : 'gauche'}, la courbe ${k * d > 0 ? 'monte' : 'descend'} sans fin : la limite est ${signe(k * d)}.`, verif: { f, a, d, L: k * d * Infinity, dit: o => o } }; },
() => { const a = ent(-2, 2), u = ent(-3, 3), v = sauf(-3, 3, u), m1 = un([-1, 1, .5]), m2 = un([-1, 1, -.5]), egal = Math.random() < .35;
  const w = egal ? u : v, h = egal ? v : un([u, v]);
  const g = { morceaux: [{ f: x => u + m1 * (x - a), de: -9, a }, { f: x => w + m2 * (x - a), de: a, a: 9 }], trous: egal ? [[a, u]] : [[a, h === u ? v : u]], points: [[a, h]] };
  const N = "n'existe pas", o = [...new Set([u, v])].sort((x, y) => x - y).map(n).concat(N);
  return { type: 'bascule', opts: o, g,
    rows: [{ l: lim(a, fx, '−'), ok: o.indexOf(n(u)) }, { l: lim(a, fx, '+'), ok: o.indexOf(n(w)) }, { l: lim(a, fx), ok: egal ? o.indexOf(n(u)) : o.length - 1 }],
    q: `Le trajet est abimé en ${X} = ${n(a)}. Lis les trois limites sur le radar.`,
    aide: `Un rond vide n'appartient pas à la courbe, mais on peut s'en <b>approcher</b>. La limite en ${n(a)} existe seulement si la gauche et la droite donnent le même nombre.`,
    expl: `À gauche on arrive à la hauteur ${n(u)}, à droite à la hauteur ${n(w)}. ${egal ? `Les deux sont égales : la limite est ${n(u)}, même si ${F}(${n(a)}) = ${n(h)}.` : `Elles sont différentes : la limite en ${n(a)} n'existe pas.`}`, verif: { u, w } }; },
() => { const a = sauf(-3, 3, 0), par2 = Math.random() < .5, m = un([-1, 1]), y0 = ent(-3, 3), f = par2 ? x => y0 + m * .5 * ((x - a) * (x - a + 2)) : x => y0 + m * (x - a);
  return { type: 'cadrans', d: [{ n: 'x', min: -6, max: 6, v: 0, axe: 'x' }, { n: 'y', min: -6, max: 6, v: 0, axe: 'y' }], ok: [a, y0],
    draw: v => ({ f, trous: [[a, y0]], viseur: v }),
    q: `Une balise émet depuis le <b>trou</b> de la courbe. Place le viseur sur le point dont on s'approche dans${bloc(lim(a, fx))}`,
    aide: `Touche le rond vide sur le radar, ou règle les cadrans. Il se trouve à ${X} = ${n(a)}.`,
    expl: `Le trou est au point (${n(a)} ; ${n(y0)}), donc ${lim(a, fx)} = ${n(y0)}. Pourtant ${F}(${n(a)}) n'existe pas !`, verif: { f, a, L: y0 } }; },
() => { const b = sauf(-3, 3, 0), a = sauf(-2, 2, 0, b), k = un([-3, -2, 2, 3]), cl = Math.random() < .5, s = un([1, -1]);
  const f = cl ? x => b + k / (x * x + 1) : x => b + k / (x - a);
  return { ...ch(n(b), [signe(s), signe(-s), '0']), g: { f, poles: cl ? [] : [a] },
    q: `Regarde très loin vers la ${s > 0 ? 'droite' : 'gauche'}. Que vaut cette limite ?${bloc(lim(s > 0 ? PI : MI, fx))}`,
    aide: `Suis la courbe jusqu'au bord ${s > 0 ? 'droit' : 'gauche'} du radar. De quelle <b>hauteur</b> s'approche-t-elle ?`,
    expl: `La courbe se colle à la hauteur ${n(b)} : la limite est ${n(b)} et la droite ${'<i>y</i>'} = ${n(b)} est une asymptote horizontale.`, verif: { f, a: s * Infinity, L: b, dit: o => o } }; },
() => { const a = sauf(-5, 5, 0), b = sauf(-5, 5, 0, a);
  return { type: 'paires', q: `Traduis les messages de la sonde : relie chaque phrase à son écriture.`,
    L: [`${X} s'approche de ${n(a)} par la droite et ${fx} devient aussi grand qu'on veut`, `${X} s'approche de ${n(a)} par la gauche et ${fx} descend sans fin`, `${X} devient aussi grand qu'on veut et ${fx} s'approche de ${n(a)}`, `${X} s'approche de ${n(a)} et ${fx} s'approche de ${n(b)}`],
    R: [lim(a, fx, '+') + ' = ' + PI, lim(a, fx, '−') + ' = ' + MI, lim(PI, fx) + ' = ' + n(a), lim(a, fx) + ' = ' + n(b)],
    aide: `Sous « lim », on lit ce que fait <b>${X}</b>. Après le signe =, on lit ce que fait <b>${fx}</b>.`,
    expl: `Sous « lim » : le comportement de ${X}. Après « = » : le comportement de ${fx}.` }; },
() => { const a = ent(-3, 3), k = un([-3, -2, 2, 3]), c = Math.random() < .5, b = ent(-2, 2), f = c ? x => b + k / (x - a) ** 2 : x => b + k / (x - a), G = c ? k : -k;
  return { type: 'bascule', opts: [MI, PI], g: { f, poles: [a] }, rows: [{ l: lim(a, fx, '−'), ok: +(G > 0) }, { l: lim(a, fx, '+'), ok: +(k > 0) }],
    q: `Trou noir en vue ! Que devient l'altitude du vaisseau de chaque côté ?`,
    aide: `Pose ton doigt sur la courbe à gauche de ${n(a)} et avance vers ${n(a)}. Recommence depuis la droite.`,
    expl: `À gauche, la courbe ${G > 0 ? 'monte' : 'descend'} sans fin ; à droite, elle ${k > 0 ? 'monte' : 'descend'} sans fin. Donc AV ≡ ${X} = ${n(a)}.`, verif: { f, a, cotes: [G, k] } }; }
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
    aide: `Résous ${P([m, -k])} = 0. Le numérateur ${P([1, 0, c])} est toujours positif.`, expl: `${P([m, -k])} = 0 donne ${X} = ${rat(k, m)}, et le numérateur ne s'annule pas.`, verif: { f: x => (x * x + c) / (m * x - k), a: k / m, infini: true } }; }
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
    aide: `« À long terme » : ${T} → ${PI}. Garde les termes de plus haut degré.`, expl: `${fr(P([L * d, 0], T), P([d, 0], T))} = ${L} : le taux s'approche de ${L} %.`, verif: { f, a: Infinity, L } }; }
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
    expl: [`${P([1, 0, -a * a])} = ${fac(a)}${fac(-a)}, et non ${fac(a)}<sup>2</sup>.`, `Après simplification, il reste l'autre facteur : ${P([1, a])}.`, `En remplaçant ${X} par ${a} dans ${P([1, a])}, on trouve ${2 * a}.`][v] + ` La bonne limite est ${2 * a}.` }; }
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
    aide: `Trouve l'AO par division euclidienne, puis remplace ${X} par 1000 dans son équation.`, expl: `${fx} = ${P([m, p])}${r < 0 ? ' − ' : ' + '}${fr(Math.abs(r), P([1, -a]))}. En 1000, la fraction est presque nulle : ${F}(1000) ≈ ${m} · 1000${sg(p)} = ${1000 * m + p}.`, verif: { proche: [val(c, 1000) / (1000 - a), 1000 * m + p] } }; }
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
    expl: `Près de ${n(a)}, ${fr(P([1, -c]), P([1, -b]))} vaut environ ${rat(a - c, a - b)}, qui est ${D > 0 ? 'positif' : 'négatif'}. On divise par ${fac(a)}, négatif à gauche et positif à droite : ${signe(-D)} puis ${signe(D)}.`, verif: { f, a, cotes: [-D, D] } }; }
];

const SECTEURS = [
  { nom: "Le Poste d'observation", but: 'Lire une limite', q: s1, recit: `Capitaine, ici LIM-1, le robot de bord du <i>Zénon</i>. La sonde Hypatie ne répond plus. Son dernier message vient du bord de la carte. Avant de partir, apprenons à lire le radar.`,
    memo: `${lim('<i>a</i>', fx, '−')} : on s'approche de <i>a</i> par la <b>gauche</b>. ${lim('<i>a</i>', fx, '+')} : par la <b>droite</b>. Si les deux donnent le même nombre, c'est la limite en <i>a</i>.`, fin: `Radar maitrisé. J'ai retrouvé la trace d'Hypatie : elle a traversé un champ de trous noirs.` },
  { nom: 'Le Champ des trous noirs', but: 'Asymptotes verticales', q: s2, recit: `Chaque trou noir est une asymptote verticale : on peut s'en approcher autant qu'on veut, jamais le traverser. Repérons-les avant d'y tomber.`,
    memo: `Cherche les valeurs qui annulent le <b>dénominateur</b>. Si le numérateur ne s'annule pas en <i>a</i> : AV ≡ ${X} = <i>a</i>. S'il s'annule aussi, il faut simplifier.`, fin: `Aucun trou noir ne nous a eus. Devant nous, il n'y a plus que l'horizon.` },
  { nom: "L'Horizon", but: "Limites à l'infini", q: s3, recit: `L'espace est vide à perte de vue. Hypatie a visé l'infini. Pour la suivre, il faut savoir ce que devient une fonction très, très loin.`,
    memo: `À l'infini, garde les termes de <b>plus haut degré</b>. Limite réelle <i>b</i> : AH ≡ <i>y</i> = <i>b</i>.`, fin: `Cap tenu. Mais le radar affiche ${fr(0, 0)}… Je n'aime pas ça.` },
  { nom: 'La Faille 0/0', but: 'Lever une indétermination', q: s4, recit: `L'espace est déchiré. Mes calculs donnent ${fr(0, 0)} : ce n'est ni 0, ni 1, ni l'infini. Il faut réparer la faille pour passer.`,
    memo: `Forme ${fr(0, 0)} en <i>a</i> : factorise haut et bas par (${X} − <i>a</i>), simplifie, puis remplace ${X} par <i>a</i>.`, fin: `Faille refermée. Hypatie est passée ici, puis elle est partie… en diagonale.` },
  { nom: 'La Route oblique', but: 'Asymptotes obliques', q: s5, recit: `La trace d'Hypatie ne suit plus l'horizon : elle monte tout droit, en biais. C'est une asymptote oblique. La division euclidienne nous donnera sa route.`,
    memo: `Si le degré du haut dépasse de 1 celui du bas, divise : ${fx} = <i>m</i>${X} + <i>p</i> + ${fr('reste', 'dénominateur')}. Alors AO ≡ <i>y</i> = <i>m</i>${X} + <i>p</i>.`, fin: `Je capte Hypatie ! Elle est retenue par quelque chose d'énorme.` },
  { nom: 'La Singularité', but: 'Tout combiner', q: s6, boss: true, recit: `Voilà la Singularité. Elle efface les formules et ne laisse que leur comportement. Il faudra tout utiliser pour libérer Hypatie. Prêt, capitaine ?`,
    memo: `Domaine, factorisation, trous et AV, comportement à l'infini, AH ou AO : c'est la carte d'identité d'une fonction.`, fin: `Hypatie est libre ! Son message : «&nbsp;On peut s'approcher de l'infini autant qu'on veut. Merci d'avoir fait le chemin.&nbsp;» Mission accomplie, capitaine.` }
];
const API = { SECTEURS, melange: mel, entier: ent, nombre: n, rat };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
