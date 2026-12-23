/* 6BUAA2 : lois de probabilités, 6e (2 périodes). verif() refait le calcul par un autre chemin. */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, X, n, fr, bloc, choix, multi, arr, comb, distincts } = O;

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

/* ---------- 1. Variables aléatoires et lois ---------- */
const s1 = [
() => { const g = un([[0, 1, 5], [0, 2, 10], [-2, 3, 8], [0, 5, 20], [-1, 4, 9]]), p = loi(3), k = ent(0, 2), c = p.map((v, i) => i === k ? '?' : v);
  return { type: 'nombre', avant: 'Le « ? » vaut', ok: nb(p[k]), q: `${VX} est le gain (en €) à un stand de la foire. Une case de sa loi est effacée.${table(`<i>x</i>`, g, P('<i>X</i> = <i>x</i>'), c)}`,
    aide: `Toutes les valeurs possibles sont dans le tableau : que vaut la somme de leurs probabilités ?`,
    expl: `La somme vaut 1 : ${n(p[k])} = 1 − ${p.filter((_, i) => i !== k).map(n).join(' − ')}.`, verif: () => proche(somme(p), 1) && p[k] > 0 }; },
() => { const p = loi(5), v = [0, 1, 2, 3, 4], k = ent(1, 3), sens = un(['au moins', 'au plus', 'plus de']), cond = x => sens === 'au moins' ? x >= k : sens === 'au plus' ? x <= k : x > k, s = c => arr(somme(p.filter((_, i) => c(i))), 2), bon = s(cond);
  return { ...choix(n(bon), distincts(n(bon), [s(x => x > k), s(x => x >= k), s(x => x === k), s(x => x < k), s(x => x <= k), arr(1 - bon, 2), arr(bon + .05, 2)].map(n))),
    q: `Au tir, ${VX} est le nombre de cibles touchées. Voici sa loi. Quelle est la probabilité de toucher <b>${sens} ${k}</b> cible${k > 1 ? 's' : ''} ?${FIG.batons(v, p, { alt: 'Loi de X' })}`,
    aide: `Entoure d'abord les valeurs de ${VX} qui conviennent. La valeur ${k} en fait-elle partie ?`,
    expl: `Valeurs qui conviennent : ${v.filter(cond).join(', ')}. ${v.filter(cond).length > 1 ? `On additionne : ${v.filter(cond).map(i => n(p[i])).join(' + ')} = ${n(bon)}` : `La probabilité vaut ${n(bon)}`}.`, verif: () => proche(bon, p.reduce((a, q, i) => a + (cond(i) ? q : 0), 0)) }; },
() => { const N = un([20, 25, 40, 50, 100, 200]), a = ent(1, 3), b = ent(4, 8), L = un([[10, 2], [20, 5], [50, 5], [25, 3], [15, 4]]), cas = ent(0, 2), m = [a, b, N - a - b][cas], g = [L[0], L[1], 0][cas];
  return { type: 'nombre', avant: `${P(`<i>X</i> = ${g}`)} =`, ok: [m, N], q: `Une tombola vend ${N} billets : ${a} billet${a > 1 ? 's gagnent' : ' gagne'} ${L[0]} €, ${b} billets gagnent ${L[1]} €, les autres ne gagnent rien. ${un(PRENOMS)} prend un billet au hasard ; ${VX} est son gain (en €). Calcule ${P(`<i>X</i> = ${g}`)}.`,
    aide: `Compte les billets qui donnent exactement ${g} €, puis compare au nombre total de billets.`,
    expl: `${m} billet${m > 1 ? 's' : ''} sur ${N} : ${fr(m, N)} = ${n(m / N)}.`, verif: () => { const t = [...Array(a).fill(L[0]), ...Array(b).fill(L[1])]; while (t.length < N) t.push(0); return t.filter(x => x === g).length === m; } }; },
() => { const bon = () => loi(3), faux = () => { const p = loi(3); const i = ent(0, 2); p[i] = arr(p[i] + un([.1, .2, .05]), 2); return p; }, neg = () => { const a = un([.6, .7, .8]), b = un([.5, .6]); return mel([a, b, arr(1 - a - b, 2)]); };
  const L = mel([bon(), faux(), un([bon, neg, faux])()]), ok = p => proche(somme(p), 1) && p.every(v => v >= 0);
  return { type: 'bascule', opts: ['oui', 'non'], rows: L.map(p => ({ l: p.map(n).join(' &nbsp;|&nbsp; '), ok: ok(p) ? 0 : 1 })), q: `Chaque ligne donne les probabilités de ${VX} = 1, 2 et 3. Est-ce une loi de probabilité possible ?`,
    aide: `Deux conditions à contrôler : le signe de chaque nombre et leur somme.`,
    expl: L.map(p => ok(p) ? `${p.map(n).join(' | ')} : oui` : p.some(v => v < 0) ? `${p.map(n).join(' | ')} : non, une probabilité est négative` : `${p.map(n).join(' | ')} : non, la somme vaut ${n(somme(p))}`).join('. ') + '.', verif: () => L.every(p => ok(p) === (Math.min(...p) >= 0 && Math.round(somme(p) * 100) === 100)) }; },
() => { const A = mel([0, 1, 2, 3, 5]).slice(0, ent(2, 3)).sort((x, y) => x - y), B = mel([1, 2, 4, 10]).slice(0, 2).sort((x, y) => x - y), S = [...new Set(A.flatMap(a => B.map(b => a + b)))].sort((x, y) => x - y);
  const F = mel([...new Set([...A, ...B, S.at(-1) + 1, S[0] - 1, S.at(-1) + 3])].filter(v => !S.includes(v))).slice(0, 2), bons = mel(S).slice(0, 3);
  return { ...multi([...bons.map(v => [n(v), true]), ...F.map(v => [n(v), false])]), q: `On fait tourner deux roues. La première marque ${A.join(', ')} ; la seconde ${B.join(', ')}. ${VX} est la <b>somme</b> des deux résultats. Coche les valeurs que ${VX} peut prendre.`,
    aide: `Fais un petit tableau à double entrée : une ligne par secteur de la première roue.`,
    expl: `Sommes possibles : ${S.join(', ')}.`, verif: () => bons.every(v => A.some(a => B.includes(v - a))) && F.every(v => !A.some(a => B.includes(v - a))) }; },
() => { const D = ['le nombre de peluches gagnées en 5 essais', 'le résultat d\'un dé à 6 faces', 'le nombre de clients au guichet entre 14 h et 15 h', 'le gain (en €) à la tombola', 'le nombre de canards rouges pêchés', 'le nombre de « six » en 10 lancers', 'le numéro du secteur où la roue s\'arrête'], C = ['la durée (en min) de la file au grand huit', 'la taille (en cm) d\'un visiteur', 'la masse (en g) d\'une pomme d\'amour', 'la durée exacte d\'un tour de manège', 'la température (en °C) sous le chapiteau', 'la distance (en m) d\'un lancer d\'anneau', 'le volume (en cl) d\'un gobelet de soda rempli à la machine'];
  const nd = ent(1, 2), L = mel([...mel(D).slice(0, nd).map(t => [t, 0]), ...mel(C).slice(0, 3 - nd).map(t => [t, 1])]);
  return { type: 'bascule', opts: ['discrète', 'continue'], rows: L.map(([t, k]) => ({ l: t, ok: k })), q: `Chaque variable aléatoire est-elle discrète ou continue ?`,
    aide: `Peux-tu faire la liste des valeurs possibles une à une, ou bien tout un intervalle est-il possible ?`,
    expl: `Discrète : on peut énumérer les valeurs (souvent on compte). Continue : toutes les valeurs d'un intervalle sont possibles (souvent on mesure).`, verif: () => L.every(([t, k]) => (C.includes(t) ? 1 : 0) === k) }; },
() => { const v = [0, 1, 2, 3], p = loi(4), s = c => arr(somme(p.filter((_, i) => c(i))), 2);
  const tout = mel([['au moins 2', x => x >= 2], ['au plus 1', x => x <= 1], ['au moins 1', x => x >= 1], ['exactement 2', x => x === 2], ['au plus 2', x => x <= 2], ['plus de 2', x => x > 2]]), L = [];
  tout.forEach(([t, c]) => { if (L.length < 3 && !L.some(e => e[2] === s(c))) L.push([t, c, s(c)]); });
  if (L.length < 3) return s1[6]();
  return { type: 'paires', L: L.map(e => `${VX} : ${e[0]}`), R: L.map(e => n(e[2])), q: `Voici la loi du nombre ${VX} de ballons crevés par un joueur. Relie chaque événement à sa probabilité.${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`,
    aide: `Pour chaque phrase, écris la liste des valeurs qui conviennent avant d'additionner.`,
    expl: L.map(e => `${e[0]} : ${v.filter(e[1]).join(', ')} → ${n(e[2])}`).join(' ; ') + '.', verif: () => L.every(e => proche(e[2], p.reduce((a, q, i) => a + (e[1](i) ? q : 0), 0))) && new Set(L.map(e => e[2])).size === 3 }; },
() => { let p; do p = parts(3, 10, 1).map(v => v / 10); while (new Set(p).size < 3); const v = un([[0, 1, 2], [1, 2, 3], [0, 5, 10], [2, 4, 6]]), autres = mel([[p[1], p[2], p[0]], [p[2], p[0], p[1]], [p[0], p[2], p[1]], [p[1], p[0], p[2]], [p[2], p[1], p[0]]]).slice(0, 2);
  const dessin = q => FIG.batons(v, q, { w: 150, valeurs: true, alt: 'Diagramme ' + q.join(' ; ') });
  return { ...choix(dessin(p), autres.map(dessin)), q: `Quel diagramme représente la loi de ${VX} donnée par ce tableau ?${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`,
    aide: `Vérifie bâton par bâton : la hauteur au-dessus de chaque valeur est sa probabilité.`,
    expl: `Il faut les hauteurs ${p.map(n).join(', ')} au-dessus de ${v.join(', ')}, dans cet ordre.`, verif: () => autres.every(q => String(q) !== String(p)) }; },
() => { const N = un([20, 40, 50, 60, 100]), pa = un([.05, .1, .15, .2]), pb = un([.25, .3, .4]), a = Math.round(N * pa), b = Math.round(N * pb);
  if (!proche(a, N * pa) || !proche(b, N * pb)) return s1[8]();
  return { type: 'cadrans', d: [{ n: 'gros lots', min: 0, max: 45, v: 0 }, { n: 'petits lots', min: 0, max: 45, v: 1 }], ok: [a, b], live: v => `${v[0]} gros lots et ${v[1]} petits lots sur ${N} billets`,
    q: `Tombola veut vendre ${N} billets avec cette loi. Combien de billets de chaque sorte doit-elle préparer ?${table('lot', ['gros', 'petit', 'aucun'], 'probabilité', [pa, pb, arr(1 - pa - pb, 2)])}`,
    aide: `Une probabilité de 0,5 voudrait dire la moitié des billets. Applique la même idée à chaque lot.`,
    expl: `${n(pa)} × ${N} = ${a} gros lots ; ${n(pb)} × ${N} = ${b} petits lots.`, verif: () => proche(a / N, pa) && proche(b / N, pb) }; },
() => { const f = un([4, 6, 8, 10, 12, 20]), k = ent(2, f - 1), sens = un(['au moins', 'au plus']), m = sens === 'au moins' ? f - k + 1 : k, g = un([2, 3, 5, 10]);
  return { type: 'nombre', avant: `${P(`<i>X</i> = ${g}`)} =`, ok: [m, f], tol: .005, q: `On lance un dé équilibré à ${f} faces (numérotées de 1 à ${f}). On gagne ${g} € si le résultat est <b>${sens} ${k}</b>, sinon rien. ${VX} est le gain. Calcule ${P(`<i>X</i> = ${g}`)} (fraction, ou valeur arrondie au centième).`,
    aide: `Écris les faces qui font gagner, puis compte-les.`,
    expl: `${m} faces gagnantes sur ${f} : ${fr(m, f)}.`, verif: () => Array.from({ length: f }, (_, i) => i + 1).filter(i => sens === 'au moins' ? i >= k : i <= k).length === m }; }
];

/* ---------- 2. Espérance ---------- */
const moyenne = (v, p) => somme(v.map((x, i) => x * p[i]));
const s2 = [
() => { const v = [0, un([1, 2, 4, 5]), un([10, 20])], p = parts(3, 10, 1).map(k => k / 10), e = arr(moyenne(v, p), 2);
  return { type: 'nombre', avant: `${E} =`, apres: '€', ok: nb(e), q: `${VX} est le gain (en €) à la roue. Calcule son espérance.${table('<i>x</i>', v, P('<i>X</i> = <i>x</i>'), p)}`,
    aide: `Chaque gain compte selon sa probabilité : une multiplication par colonne, puis une somme.`,
    expl: `${E} = ${v.map((x, i) => `${x} × ${n(p[i])}`).join(' + ')} = ${n(e)} €.`, verif: () => { const t = v.flatMap((x, i) => Array(Math.round(p[i] * 10)).fill(x)); return proche(somme(t) / 10, e); } }; },
() => { const v = un([[1, 2, 3, 4], [0, 1, 2, 3], [2, 3, 4, 5], [0, 2, 4, 6]]), p = parts(4, 10, 1).map(k => k / 10), e = arr(moyenne(v, p), 2);
  return { type: 'nombre', avant: `${E} =`, ok: nb(e), q: `Voici la loi du nombre ${VX} de points obtenus au jeu d'adresse. Quelle est son espérance ?${FIG.batons(v, p, { alt: 'Loi de X' })}`,
    aide: `Lis chaque couple (valeur ; probabilité), puis multiplie et additionne.`,
    expl: `${v.map((x, i) => `${x} × ${n(p[i])}`).join(' + ')} = ${n(e)}.`, verif: () => proche(somme(v.flatMap((x, i) => Array(Math.round(p[i] * 10)).fill(x))) / 10, e) }; },
() => { const e = un([-2, -1.5, -.8, -.5, -.25, .5, 1.2]), N = un([100, 200, 500, 1000]), m = n(Math.abs(e)), sens = e < 0 ? 'perd' : 'gagne', autre = e < 0 ? 'gagne' : 'perd', qui = un(PRENOMS);
  return { ...choix(`Sur un très grand nombre de parties, on ${sens} en moyenne ${m} € par partie.`, [`À chaque partie, on ${sens} exactement ${m} €.`, `Sur un très grand nombre de parties, on ${autre} en moyenne ${m} € par partie.`, `La probabilité de ${e < 0 ? 'perdre' : 'gagner'} vaut ${m}.`]),
    q: `${qui} apprend que, pour le gain net ${VX} (en €) d'un jeu proposé ${N} fois aux visiteurs, ${E} = ${n(e)}. Comment le comprendre ?`,
    aide: `L'espérance ressemble à une moyenne en statistique, calculée sur beaucoup de parties.`,
    expl: `${E} est le gain moyen par partie à long terme. Ici il est ${e < 0 ? 'négatif' : 'positif'} : en moyenne on ${sens} ${m} €.`, verif: () => (e < 0) === (sens === 'perd') }; },
() => { const jeu = t => { const q = un([.2, .25, .5]), perte = un([1, 2, 3]), juste = perte * (1 - q) / q, g = arr(juste + t * .5, 2); return [g, perte, q]; };
  const L = mel([0, -1, 1]).slice(0, 3).map(t => jeu(t)), signe = ([g, m, q]) => Math.sign(arr(g * q - m * (1 - q), 6));
  return { type: 'bascule', opts: ['favorable', 'équitable', 'défavorable'], rows: L.map(([g, m, q]) => ({ l: `gagner ${n(g)} € (prob. ${n(q)}) ou perdre ${n(m)} €`, ok: 1 - signe([g, m, q]) })),
    q: `Juge chaque jeu du point de vue du joueur.`, aide: `Calcule ${E} : une perte compte avec un signe moins. La probabilité de perdre est le complément.`,
    expl: L.map(([g, m, q]) => `${n(g)} × ${n(q)} − ${n(m)} × ${n(1 - q)} = ${n(arr(g * q - m * (1 - q), 2))}`).join(' ; ') + '.', verif: () => L.every(([g, m, q]) => { const k = Math.round(1 / q), tot = arr(g - m * (k - 1), 6); return Math.sign(tot) === signe([g, m, q]); }) }; },
() => { const k = un([4, 5, 8, 10, 20]), lot = un([4, 5, 8, 10, 12, 15, 20, 30]), mise = un([1, 2, 3]), e = lot / k - mise;
  return { type: 'nombre', avant: `${E} =`, apres: '€', ok: nb(e), q: `Une roue a ${k} secteurs égaux. On paie ${mise} € pour jouer. Un seul secteur fait gagner : on reçoit alors ${lot} € (la mise n'est pas rendue en plus). ${VX} est le gain net. Calcule son espérance.`,
    aide: `Ce que tu reçois en moyenne, moins ce que tu paies à chaque fois.`,
    expl: `${E} = ${lot} × ${fr(1, k)} − ${mise} = ${n(e)} €.`, verif: () => proche((lot - mise - mise * (k - 1)) / k, e) }; },
() => { const k = un([4, 5, 6, 8, 10]), m = un([1, 2, 3]), lot = k * m;
  return { type: 'cadrans', d: [{ n: 'lot (€)', min: 1, max: 30, v: 1 }], ok: [lot], live: v => `${E} = ${n(v[0])} × ${fr(1, k)} − ${m}`,
    q: `La mise est de ${m} €. La roue a ${k} secteurs égaux et un seul est gagnant. Quel lot faut-il offrir pour que le jeu soit <b>équitable</b> ?`,
    aide: `Équitable signifie ${E} = 0 : en moyenne, on reçoit autant qu'on paie.`,
    expl: `${fr('lot', k)} − ${m} = 0 donne lot = ${lot} €.`, verif: () => proche(lot / k - m, 0) }; },
() => { const v = [ent(-3, -1), ent(1, 3), ent(4, 9)], p = parts(3, 10, 1).map(k => k / 10), pr = v.map((x, i) => arr(x * p[i], 2)), e = arr(somme(pr), 2);
  return { type: 'ordre', lignes: [`Écrire les valeurs : ${v.map(n).join(' ; ')}`, `Associer les probabilités : ${p.map(n).join(' ; ')}`, `Calculer les produits : ${pr.map(n).join(' ; ')}`, `Additionner : ${E} = ${n(e)}`],
    q: `Remets dans l'ordre le calcul de l'espérance du gain ${VX} à la pêche aux canards.`, aide: `Avant de multiplier, il faut savoir quoi multiplier. La somme vient à la fin.`,
    expl: `Valeurs, probabilités, produits, puis somme.`, verif: () => proche(moyenne(v, p), e) }; },
() => { const v = [0, 2, 10], L = []; while (L.length < 3) { const p = parts(3, 10, 1).map(k => k / 10), e = arr(moyenne(v, p), 2); if (!L.some(l => l[1] === e)) L.push([p, e]); }
  return { type: 'paires', L: L.map(l => `${l[0].map(n).join(' | ')}`), R: L.map(l => `${E} = ${n(l[1])}`),
    q: `Trois stands proposent les gains 0 €, 2 € et 10 €. Chaque ligne donne les probabilités de ces trois gains, dans l'ordre. Relie chaque stand à son espérance.`,
    aide: `Le gain 0 n'apporte rien : seuls les deux autres produits comptent.`,
    expl: L.map(l => `2 × ${n(l[0][1])} + 10 × ${n(l[0][2])} = ${n(l[1])}`).join(' ; ') + '.', verif: () => L.every(([p, e]) => proche(20 * p[1] + 100 * p[2], 10 * e)) && new Set(L.map(l => l[1])).size === 3 }; },
() => { const m = un([6, 8, 10, 12, 15]), d = un([1, 2]), D = d + un([2, 3]), plus = Math.random() < .5;
  const A = [m - d, m + d], B = [m - D, m + D], [J, K] = Math.random() < .5 ? [A, B] : [B, A], bon = (J === A) === plus ? 'le jeu 2' : 'le jeu 1';
  return { ...choix(plus ? (J === B ? 'le jeu 1' : 'le jeu 2') : (J === A ? 'le jeu 1' : 'le jeu 2'), [plus ? (J === B ? 'le jeu 2' : 'le jeu 1') : (J === A ? 'le jeu 2' : 'le jeu 1'), 'ils ont le même écart-type']),
    q: `Jeu 1 : on gagne ${J.join(' € ou ')} €, une chance sur deux chacun. Jeu 2 : on gagne ${K.join(' € ou ')} €, de même. Lequel a le ${plus ? 'plus <b>grand</b>' : 'plus <b>petit</b>'} écart-type ?`,
    aide: `L'écart-type mesure à quel point les gains s'éloignent de l'espérance.`,
    expl: `Les deux espérances valent ${m} €. Les écarts à la moyenne sont ${d} € dans un jeu et ${D} € dans l'autre : ils donnent directement l'écart-type.`, verif: () => { const s = L => Math.sqrt(((L[0] - m) ** 2 + (L[1] - m) ** 2) / 2); return s(B) === D && s(A) === d; } }; },
() => { const e = un([-1, 2, 3, 4.5]), s = un([.5, 1, 2, 3]), V = [[`En moyenne, à long terme, le gain vaut ${n(e)} € par partie`, true], [`La variance vaut ${n(s * s)}`, true], [`L'écart-type indique la dispersion des gains autour de ${n(e)}`, true]], F = [[`Le gain le plus probable est forcément ${n(e)} €`, false], [`La variance vaut ${n(2 * s)}${2 * s === s * s ? ' car on double σ' : ''}`, 2 * s === s * s], [`Tous les gains sont compris entre ${n(e - s)} et ${n(e + s)} €`, false], [`Si l'écart-type était 0, on ne gagnerait jamais rien`, false]];
  const l = [...mel(V).slice(0, 2), ...mel(F).slice(0, 2)];
  return { ...multi(l), q: `Pour le gain ${VX} d'un jeu : ${E} = ${n(e)} et ${SI}(<i>X</i>) = ${n(s)}. Coche ce qui est vrai.`,
    aide: `L'espérance est une moyenne, pas forcément une valeur possible. La variance et l'écart-type sont liés par un carré.`,
    expl: `${E} est le gain moyen, ${SI} mesure la dispersion et la variance vaut ${SI}² = ${n(s * s)}.`, verif: () => l.filter(x => x[1]).length >= 2 }; }
];

/* ---------- 3. Loi uniforme ---------- */
const s3 = [
() => { const f = un([8, 10, 12, 16, 20, 24]), k = ent(3, f - 2), sens = un(['supérieur ou égal à', 'strictement inférieur à', 'inférieur ou égal à']), c = i => sens[0] === 's' && sens[1] === 'u' ? i >= k : sens.startsWith('strict') ? i < k : i <= k, L = Array.from({ length: f }, (_, i) => i + 1), m = L.filter(c).length;
  return { type: 'nombre', avant: 'Probabilité =', ok: [m, f], tol: .005, q: `Une roue a ${f} secteurs égaux numérotés de 1 à ${f}. ${VX} est le numéro sorti. Quelle est la probabilité que ${VX} soit ${sens} ${k} ? (fraction, ou arrondi au centième)`,
    aide: `Loi uniforme : chaque numéro a la même probabilité. Compte les numéros qui conviennent.`,
    expl: `${m} numéros conviennent sur ${f} : ${fr(m, f)}.`, verif: () => m === (sens.startsWith('sup') ? f - k + 1 : sens.startsWith('strict') ? k - 1 : k) }; },
() => { const f = ent(4, 40), d = un(['Un dé équilibré a <i>n</i> faces numérotées de 1 à <i>n</i>', 'Une roue a <i>n</i> secteurs égaux numérotés de 1 à <i>n</i>', 'Une urne contient <i>n</i> boules numérotées de 1 à <i>n</i>, on en tire une']);
  return { type: 'cadrans', d: [{ n: '<i>n</i>', min: 2, max: 50, v: f === 2 ? 3 : 2 }], ok: [f], live: v => `numéros de 1 à ${v[0]}`, q: `${d}. ${VX} est le numéro obtenu et ${E} = ${n((f + 1) / 2)}. Retrouve <i>n</i>.`,
    aide: `Les numéros sont équiprobables : l'espérance est au « centre » de la liste 1, 2, …, <i>n</i>.`,
    expl: `${fr('<i>n</i> + 1', 2)} = ${n((f + 1) / 2)}, donc <i>n</i> = ${f}.`, verif: () => proche(somme(Array.from({ length: f }, (_, i) => i + 1)) / f, (f + 1) / 2) }; },
() => { const a = ent(0, 3), L = un([4, 5, 8, 10]), b = a + Math.min(L, 9), c = ent(a, b - 2), d = sauf(c + 1, b, a + 99);
  return { type: 'nombre', avant: `${P(`${c} ≤ <i>X</i> ≤ ${d}`)} =`, ok: [d - c, b - a], tol: .005, q: `Le temps d'attente ${VX} (en min) à la grande roue suit la loi uniforme sur [${a} ; ${b}]. Calcule la probabilité coloriée (fraction, ou arrondi au centième).${densite(a, b, c, d)}`,
    aide: `Quelle part de tout l'intervalle [${a} ; ${b}] la zone coloriée occupe-t-elle ?`,
    expl: `${fr(`${d} − ${c}`, `${b} − ${a}`)} = ${fr(d - c, b - a)}.`, verif: () => proche((d - c) * (1 / (b - a)), (d - c) / (b - a)) && d <= b && c >= a }; },
() => { const a = ent(0, 10), L = ent(4, 16), b = a + L, m = (a + b) / 2;
  return { ...choix(n(m), distincts(n(m), [(b - a) / 2, b / 2, a + b, b - a, m + 1].map(n))), q: `Un manège démarre à un moment choisi au hasard : l'attente ${VX} (en min) suit la loi uniforme sur [${a} ; ${b}]. Que vaut l'attente moyenne ${E} ?`,
    aide: `La densité est un rectangle : où est son milieu ?`,
    expl: `${E} = ${fr(`${a} + ${b}`, 2)} = ${n(m)} min.`, verif: () => proche(m - a, b - m) }; },
() => { const a = ent(0, 4), b = a + un([4, 5, 8, 10]), c = ent(a + 1, b - 1), T = mel([[`${P(`<i>X</i> = ${c}`)} = 0`, 0], [`${P(`<i>X</i> = ${c}`)} = ${fr(1, b - a)}`, 1], [`${P(`<i>X</i> &lt; ${c}`)} = ${P(`<i>X</i> ≤ ${c}`)}`, 0], [`${P(`<i>X</i> &gt; ${b}`)} = 0`, 0], [`${P(`${a} ≤ <i>X</i> ≤ ${b}`)} = 1`, 0], [`${P(`<i>X</i> ≤ ${c}`)} = ${fr(c, b)}`, a === 0 ? 0 : 1]]).slice(0, 3);
  if (T.every(t => t[1] === T[0][1])) return s3[4]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: T.map(([l, ok]) => ({ l, ok })), q: `${VX} suit la loi uniforme <b>continue</b> sur [${a} ; ${b}]. Vrai ou faux ?`,
    aide: `Une probabilité est une aire sous la densité. Que vaut l'aire d'un simple trait ?`,
    expl: `Pour une variable continue, une valeur isolée a une probabilité nulle. ${P(`<i>X</i> ≤ ${c}`)} = ${fr(`${c} − ${a}`, `${b} − ${a}`)}.`, verif: () => T.every(([l, ok]) => l.includes(`≤ ${c}</i>`) || ok === 0 || l.includes(fr(1, b - a)) || (l.includes(fr(c, b)) && !proche(c / b, (c - a) / (b - a)))) }; },
() => { const [a, b] = un([[0, 10], [2, 12], [1, 11], [0, 5], [3, 8], [2, 6], [1, 9], [4, 12]]), L = b - a, c = ent(a, a + Math.floor(L / 2)), m = ent(1, b - c), p = m / L;
  return { type: 'cadrans', d: [{ n: '<i>d</i>', min: c, max: b, v: c, axe: 'x' }], ok: [c + m], draw: v => ({ fen: [-1, 13, -1, 9], pas: [1, 1], aires: [], segments: [], f: x => x >= a && x <= b ? 5 : 0, av: [c, v[0]] }), live: v => `${P(`${c} ≤ <i>X</i> ≤ ${v[0]}`)}`,
    q: `${VX} suit la loi uniforme sur [${a} ; ${b}]. Règle <i>d</i> pour que ${P(`${c} ≤ <i>X</i> ≤ <i>d</i>`)} = ${fr(m, L)}.${densite(a, b)}`,
    aide: `L'intervalle [${a} ; ${b}] a une longueur ${L}. Quelle longueur doit avoir [${c} ; <i>d</i>] ?`,
    expl: `${fr(`<i>d</i> − ${c}`, L)} = ${fr(m, L)}, donc <i>d</i> = ${c} + ${m} = ${c + m}.`, verif: () => proche((c + m - c) / (b - a), p) && c + m <= b }; },
() => { const L = un([10, 20]), a = ent(0, 5) * 2, b = a + L, T = mel([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).map(k => { const c = a + ent(0, L - k); return [c, c + k]; }).sort((x, y) => (x[1] - x[0]) - (y[1] - y[0]));
  return { type: 'ordre', lignes: T.map(([c, d]) => P(`${c} ≤ <i>X</i> ≤ ${d}`)), q: `L'heure d'arrivée ${VX} (en min) du train fantôme suit la loi uniforme sur [${a} ; ${b}]. Classe ces probabilités, de la <b>plus petite</b> à la plus grande.`,
    aide: `Avec une loi uniforme, ce n'est pas la position de l'intervalle qui compte.`,
    expl: T.map(([c, d]) => `[${c} ; ${d}] → ${fr(d - c, L)}`).join(', ') + '.', verif: () => T[0][1] - T[0][0] < T[1][1] - T[1][0] && T[1][1] - T[1][0] < T[2][1] - T[2][0] && T.every(([c, d]) => c >= a && d <= b) }; },
() => { const T = mel([2, 4, 5, 8, 10, 20]).slice(0, 3).map(L => { const a = ent(0, 9); return [a, a + L]; });
  return { type: 'paires', L: T.map(([a, b]) => `[${a} ; ${b}]`), R: T.map(([a, b]) => `<i>h</i> = ${fr(1, b - a)}`), q: `La densité d'une loi uniforme est un rectangle de hauteur <i>h</i>. Relie chaque intervalle à la bonne hauteur.`,
    aide: `L'aire totale sous une densité vaut toujours la même chose.`,
    expl: `Aire = longueur × <i>h</i> = 1, donc <i>h</i> = ${fr(1, 'longueur')}.`, verif: () => T.every(([a, b]) => proche((b - a) * (1 / (b - a)), 1)) && new Set(T.map(([a, b]) => b - a)).size === 3 }; },
() => { const f = un([6, 8, 10, 12, 20]), oui = ['le numéro sorti à une roue aux secteurs égaux', `le résultat d'un dé équilibré à ${f} faces`, `le numéro d'un billet tiré au hasard parmi ${f * 10}`, 'l\'instant d\'arrivée, entièrement au hasard, pendant les 15 min d\'un intervalle'], non = [`la somme de deux dés à ${f} faces`, `le nombre de « pile » en ${f} lancers d'une pièce`, 'la taille des visiteurs de la foire', 'le numéro sorti à une roue dont un secteur est deux fois plus large'];
  const l = [...mel(oui).slice(0, 2).map(t => [t, true]), ...mel(non).slice(0, 2).map(t => [t, false])];
  return { ...multi(l), q: `Coche les variables qui suivent une loi <b>uniforme</b>.`, aide: `Uniforme : aucune valeur (ou zone de même longueur) n'est favorisée.`,
    expl: `Uniforme : ${l.filter(x => x[1]).map(x => x[0]).join(' ; ')}. Dans les autres cas, certaines valeurs sont plus probables.`, verif: () => l.every(([t, v]) => oui.includes(t) === v) }; },
() => { const N = un([60, 120, 180, 240, 300, 600]), f = un([4, 5, 6, 10, 12]), k = ent(1, f - 1), m = N * k / f;
  if (!Number.isInteger(m)) return s3[9]();
  return { ...choix(n(m), distincts(n(m), [N / f, N - m, N * k / 10, m + k, N / (f - k + 1), m * 2].map(v => n(Math.round(v))))), q: `Une roue équilibrée a ${f} secteurs égaux, dont ${k} rouge${k > 1 ? 's' : ''}. On la fait tourner ${N} fois. Combien de fois peut-on s'attendre à tomber sur du rouge ?`,
    aide: `Calcule d'abord la probabilité du rouge pour un tour.`,
    expl: `${fr(k, f)} × ${N} = ${m}.`, verif: () => Array.from({ length: N }, (_, i) => i % f).filter(x => x < k).length === m }; }
];

/* ---------- 4. Loi binomiale ---------- */
const pct = p => n(p);
const s4 = [
() => { const m = un([5, 8, 10, 12, 20]), k = un([3, 4, 5]), oui = [`lancer ${m} fois une pièce et compter les « face »`, `tirer ${m} fois une boule <b>avec remise</b> et compter les rouges`, `répondre au hasard à un QCM de ${m} questions et compter les bonnes réponses`, `lancer ${m} fois un dé et compter les « 6 »`], non = [`tirer ${k} boules <b>sans remise</b> d'un sac de ${m} boules et compter les rouges`, `lancer un dé jusqu'à obtenir un « 6 » et compter les lancers`, `additionner les points de ${k} dés`, `mesurer la durée de ${k} tours de manège`];
  const b = un(oui);
  return { ...choix(b, mel(non).slice(0, 3)), q: `Une seule de ces situations donne une variable qui suit une <b>loi binomiale</b>. Laquelle ?`,
    aide: `Il faut un nombre d'essais fixé, indépendants, avec la même probabilité de succès, et on compte les succès.`,
    expl: `${b} : essais identiques et indépendants, en nombre fixé, et on compte les succès.`, verif: () => oui.includes(b) }; },
() => { const m = un([4, 5, 8, 10, 15]), [t, p, q] = un([['un dé équilibré à 6 faces et on compte les « 6 »', '1/6', '5/6'], ['un dé équilibré à 4 faces et on compte les « 1 »', '1/4', '3/4'], ['un dé équilibré à 10 faces et on compte les « 7 »', '1/10', '9/10'], ['une roue à 5 secteurs égaux dont un gagnant, et on compte les victoires', '1/5', '4/5'], ['un dé à 8 faces et on compte les « 8 »', '1/8', '7/8']]);
  const bon = `<i>B</i>(${m} ; ${p})`;
  return { ...choix(bon, [`<i>B</i>(${m} ; ${q})`, `<i>B</i>(${p.split('/')[1]} ; ${fr(1, m)})`, `loi uniforme sur {0 ; … ; ${m}}`]), q: `On utilise ${m} fois de suite ${t}. ${VX} est ce nombre. Quelle est la loi de ${VX} ?`,
    aide: `Dans <i>B</i>(<i>n</i> ; <i>p</i>), <i>n</i> compte les essais et <i>p</i> est la probabilité d'un succès à un essai.`,
    expl: `<i>n</i> = ${m} essais indépendants, succès de probabilité ${p} : ${bon}.`, verif: () => bon.includes(`(${m} ; ${p})`) }; },
() => { const m = un([3, 4]), k = ent(1, m - 1), p = un([.5, .2, .3, .4, .1, .6, .8]), v = comb(m, k) * p ** k * (1 - p) ** (m - k);
  return { type: 'nombre', avant: `${P(`<i>X</i> = ${k}`)} ≈`, ok: nb(arr(v, 4)), tol: .001, q: `À la pêche aux canards, chaque essai réussit avec la probabilité ${n(p)}, indépendamment des autres. On fait ${m} essais ; ${VX} compte les réussites. Calcule ${P(`<i>X</i> = ${k}`)} (arrondi au millième, calculatrice permise). Aide : il y a ${comb(m, k)} façons de placer les réussites.`,
    aide: `Probabilité d'un chemin (réussites et échecs multipliés), puis nombre de chemins.`,
    expl: `${comb(m, k)} × ${n(p)}<sup>${k}</sup> × ${n(1 - p)}<sup>${m - k}</sup> = ${n(arr(v, 4))}.`, verif: () => proche(suites(m, p, x => x === k), v) }; },
() => { const m = ent(2, 5), p = un([.5, .1, .2, .3, .25, .4]), v = 1 - (1 - p) ** m;
  return { type: 'nombre', avant: `${P('<i>X</i> ≥ 1')} ≈`, ok: nb(arr(v, 4)), tol: .001, q: `Chaque billet à gratter gagne avec la probabilité ${n(p)}, indépendamment des autres. ${un(PRENOMS)} en achète ${m}. Quelle est la probabilité d'en avoir <b>au moins un</b> gagnant ? (arrondi au millième, calculatrice permise)`,
    aide: `Quel est le contraire de « au moins un gagnant » ? Calcule-le d'abord.`,
    expl: `1 − ${n(arr(1 - p, 2))}<sup>${m}</sup> ≈ ${n(arr(v, 3))}.`, verif: () => proche(suites(m, p, x => x >= 1), v) }; },
() => { const T = []; while (T.length < 3) { const m = un([10, 20, 30, 40, 50, 60, 80, 100]), p = un([.1, .2, .25, .3, .4, .5]), e = arr(m * p, 2); if (!T.some(t => t[2] === e)) T.push([m, p, e]); }
  return { type: 'paires', L: T.map(([m, p]) => `<i>B</i>(${m} ; ${n(p)})`), R: T.map(t => `${E} = ${n(t[2])}`), q: `Trois stands d'adresse, trois lois binomiales pour le nombre de réussites. Relie chaque loi à son espérance.`,
    aide: `Quelle part des essais réussit en moyenne ?`,
    expl: T.map(([m, p, e]) => `${m} × ${n(p)} = ${n(e)}`).join(' ; ') + '.', verif: () => T.every(([m, p, e]) => proche(e / m, p)) && new Set(T.map(t => t[2])).size === 3 }; },
() => { const m = un([4, 5, 6, 7, 8]), [p, q] = un([['0,2', '0,8'], ['0,3', '0,7'], ['0,4', '0,6'], ['0,1', '0,9']]);
  const L = mel([['aucun succès', `${q}<sup>${m}</sup>`, k => k === 0], [`${m} succès`, `${p}<sup>${m}</sup>`, k => k === m], ['au moins un succès', `1 − ${q}<sup>${m}</sup>`, k => k >= 1], ['exactement un succès', `${m} × ${p} × ${q}<sup>${m - 1}</sup>`, k => k === 1], ['au moins un échec', `1 − ${p}<sup>${m}</sup>`, k => k < m]]).slice(0, 3);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `${VX} suit la loi <i>B</i>(${m} ; ${p}). Relie chaque événement au calcul de sa probabilité.`,
    aide: `« ${p} » est la probabilité d'un succès, « ${q} » celle d'un échec.`,
    expl: L.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => { const a = +p.replace(',', '.'), b = 1 - a; return L.every(([, f, c]) => { const v = f.startsWith('1 −') ? 1 - (f.includes(q + '<') ? b : a) ** m : f.includes('×') ? m * a * b ** (m - 1) : (f.startsWith(q) ? b : a) ** m; return proche(suites(m, a, c), v); }); } }; },
() => { const m = un([4, 5, 6]), ps = [.2, .5, .8], k = ent(0, 2), dess = p => FIG.batons(Array.from({ length: m + 1 }, (_, i) => i), Array.from({ length: m + 1 }, (_, i) => arr(comb(m, i) * p ** i * (1 - p) ** (m - i), 3)), { w: 210, valeurs: false, alt: 'Loi binomiale de sommet près de ' + n(arr(m * p, 1)) });
  return { ...choix(dess(ps[k]), ps.filter((_, i) => i !== k).map(dess)), q: `Quel diagramme représente la loi <i>B</i>(${m} ; ${n(ps[k])}) ?`,
    aide: `Combien de succès attend-on en moyenne ? Les bâtons les plus hauts sont près de ce nombre.`,
    expl: `${E} = ${m} × ${n(ps[k])} = ${n(arr(m * ps[k], 1))} : les grands bâtons sont autour de cette valeur.`, verif: () => { const e = m * ps[k]; let best = 0; for (let i = 0; i <= m; i++) if (suites(m, ps[k], x => x === i) > suites(m, ps[k], x => x === best)) best = i; return Math.abs(best - e) <= 1; } }; },
() => { const [m, p] = un([[4, .5], [5, .4], [5, .5], [4, .3], [4, .6], [5, .3], [5, .6], [4, .2]]), d = Array.from({ length: m + 1 }, (_, i) => arr(comb(m, i) * p ** i * (1 - p) ** (m - i), 3)), k = ent(2, m - 1), sens = un(['au moins', 'au plus']), v = arr(somme(d.filter((_, i) => sens === 'au moins' ? i >= k : i <= k)), 3);
  return { type: 'nombre', avant: 'Probabilité ≈', ok: nb(v), tol: .003, q: `${VX} suit la loi <i>B</i>(${m} ; ${n(p)}), dont voici les valeurs arrondies. Quelle est la probabilité d'avoir <b>${sens} ${k}</b> succès ?${table('<i>k</i>', d.map((_, i) => i), P('<i>X</i> = <i>k</i>'), d)}`,
    aide: `Repère les colonnes concernées (${k} compris), puis additionne.`,
    expl: `${d.filter((_, i) => sens === 'au moins' ? i >= k : i <= k).map(n).join(' + ')} = ${n(v)}.`, verif: () => proche(suites(m, p, x => sens === 'au moins' ? x >= k : x <= k), v, .003) }; },
() => { const m = ent(6, 12), k = ent(2, m - 3), [t, c] = un([[`au moins ${k}`, x => x >= k], [`au plus ${k}`, x => x <= k], [`plus de ${k}`, x => x > k], [`moins de ${k}`, x => x < k]]);
  const l = [k - 1, k, k + 1, un([0, m])].map(v => [n(v), c(v)]).filter((e, i, a) => a.findIndex(f => f[0] === e[0]) === i);
  if (l.length < 4) l.push([n(m - 1 === k + 1 ? k + 3 : m - 1), c(m - 1 === k + 1 ? k + 3 : m - 1)]);
  return { ...multi(l), q: `On fait ${m} essais et ${VX} compte les succès. On s'intéresse à « <b>${t}</b> succès ». Coche les valeurs de ${VX} qui conviennent.`,
    aide: `La valeur ${k} elle-même convient-elle ? Relis bien les mots.`,
    expl: `Conviennent : ${l.filter(e => e[1]).map(e => e[0]).join(', ')}. « Au moins » et « au plus » incluent ${k} ; « plus de » et « moins de » l'excluent.`, verif: () => l.every(([v, ok]) => c(+v) === ok) }; },
() => { const p = un([['1/6', '5/6', 'un « 6 » au dé'], ['1/4', '3/4', 'un « 1 » au dé à 4 faces'], ['1/2', '1/2', '« pile » à la pièce'], ['1/5', '4/5', 'le secteur gagnant d\'une roue à 5 secteurs égaux'], ['1/10', '9/10', 'le billet gagnant (1 sur 10, avec remise)']]), m = un([3, 5, 8, 10, 15, 20]);
  return { type: 'ordre', lignes: [`Succès d'un essai : obtenir ${p[2]}`, `Probabilité du succès <i>p</i> = ${p[0]}`, `Il y a <i>n</i> = ${m} essais indépendants, et ${VX} compte les succès`, `${VX} suit la loi <i>B</i>(${m} ; ${p[0]})`],
    q: `On répète ${m} fois l'expérience. Remets la modélisation dans l'ordre.`, aide: `On décrit d'abord un seul essai, puis la répétition, puis on conclut.`,
    expl: `Un essai (succès, probabilité <i>p</i>), puis la répétition indépendante, puis la loi binomiale.`, verif: () => { const [h, b] = p[0].split('/').map(Number); return b > h && proche(h / b + (1 - h / b), 1) && m >= 3; } }; }
];

/* ---------- 5. Loi normale ---------- */
const CTX = () => un([['la taille (en cm) des visiteurs', 170, 8], ['la masse (en g) des pommes d\'amour', 150, 10], ['la durée (en s) d\'un tour de manège', 120, 5], ['la masse (en g) des sachets de popcorn', 80, 4], ['la durée (en min) d\'une visite de la foire', 90, 15], ['le volume (en ml) des sodas servis', 250, 6], ['la masse (en g) des barbes à papa', 40, 3], ['la longueur (en cm) d\'un lancer d\'anneau', 200, 20]]);
const s5 = [
() => { const mu = ent(4, 20) * 5, s = un([2, 5, 10]);
  return { ...choix(n(mu), distincts(n(mu), [mu + s, mu - s, mu + 2 * s, mu - 2 * s].map(n))), q: `Voici la courbe d'une loi normale, avec trois valeurs marquées. Que vaut la moyenne ${MU} ?${FIG.gauss(mu, s, null, null, { aire: false, cotes: [mu - s, mu, mu + s] })}`,
    aide: `La courbe de Gauss est symétrique. Autour de quelle abscisse ?`,
    expl: `La courbe est symétrique par rapport à <i>x</i> = ${MU} et son sommet est en <i>x</i> = ${n(mu)}.`, verif: () => (mu - s + mu + s) / 2 === mu }; },
() => { const mu = ent(3, 12) * 10, a = un([3, 4, 5]), b = a * un([2, 3]), grand = Math.random() < .5, inv = Math.random() < .5, S = inv ? [b, a] : [a, b], bon = (S[0] > S[1]) === grand ? 'la courbe 1' : 'la courbe 2';
  const d = s => FIG.plan({ fen: [-4, 4, -.02, .45 * 1], pas: [1, .1], w: 250, h: 110, axes: false, grille: false, el: [{ t: 'courbe', f: x => Math.exp(-x * x / 2 / (s / a) ** 2) * .4 * a / s }, { t: 'seg', a: [-4, 0], b: [4, 0], c: 'doux' }], alt: 'Courbe de Gauss' });
  return { ...choix(bon, [bon === 'la courbe 1' ? 'la courbe 2' : 'la courbe 1', 'elles ont le même écart-type']), q: `Deux lois normales de même moyenne ${n(mu)}, dessinées à la même échelle. Laquelle a le <b>plus ${grand ? 'grand' : 'petit'}</b> écart-type ?<br>Courbe 1 :${d(S[0])}Courbe 2 :${d(S[1])}`,
    aide: `Un grand écart-type disperse les valeurs : la courbe s'étale.`,
    expl: `La courbe large et basse a le plus grand ${SI}, la courbe étroite et haute le plus petit.`, verif: () => (bon === 'la courbe 1' ? S[0] : S[1]) === (grand ? b : a) }; },
() => { const [t, mu, s] = CTX(), k = un([1, 2, 3]), v = [68, 95, 99.7][k - 1];
  return { type: 'nombre', avant: 'Environ', apres: '%', ok: nb(v), tol: .5, q: `${t[0].toUpperCase() + t.slice(1)} suit la loi <i>N</i>(${mu} ; ${s}). Quel pourcentage des valeurs se trouve entre ${mu - k * s} et ${mu + k * s} ?${FIG.gauss(mu, s, mu - k * s, mu + k * s)}`,
    aide: `Combien d'écarts-types séparent chaque borne de la moyenne ?`,
    expl: `Les bornes sont ${MU} − ${k === 1 ? '' : k}${SI} et ${MU} + ${k === 1 ? '' : k}${SI} : environ ${n(v)} %.`, verif: () => proche(100 * (2 * aire(k) - 1), v, .5) }; },
() => { const [t, mu, s] = CTX(), N = un([200, 500, 1000, 2000, 5000]), k = un([1, 2]), v = Math.round(N * (k === 1 ? .68 : .95));
  return { type: 'nombre', avant: 'Environ', ok: [v, 1], tol: 2, q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Sur ${N} cas observés, combien environ sont entre ${mu - k * s} et ${mu + k * s} ? (utilise la règle 68 – 95 – 99,7)`,
    aide: `Trouve d'abord le pourcentage, puis prends ce pourcentage de ${N}.`,
    expl: `Entre ${MU} − ${k === 1 ? '' : k}${SI} et ${MU} + ${k === 1 ? '' : k}${SI} : ${k === 1 ? 68 : 95} % de ${N}, soit ${n(v)}.`, verif: () => Math.abs((2 * aire(k) - 1) * N - v) < .01 * N }; },
() => { const mu = ent(8, 30) * 5, s = ent(2, 6);
  return { type: 'cadrans', d: [{ n: MU, min: 30, max: 160, v: 100 === mu ? 90 : 100 }, { n: SI, min: 1, max: 12, v: s === 1 ? 2 : 1 }], ok: [mu, s], live: v => `95 % environ entre ${v[0] - 2 * v[1]} et ${v[0] + 2 * v[1]}`,
    q: `La durée (en s) d'un tour suit une loi normale. Environ 95 % des tours durent entre ${mu - 2 * s} s et ${mu + 2 * s} s, et cet intervalle est centré sur la moyenne. Règle ${MU} et ${SI}.`,
    aide: `95 % correspond à l'intervalle qui va de 2 écarts-types sous la moyenne à 2 écarts-types au-dessus.`,
    expl: `${MU} est au milieu : ${mu}. La largeur ${4 * s} vaut 4${SI}, donc ${SI} = ${s}.`, verif: () => (mu - 2 * s + mu + 2 * s) / 2 === mu && ((mu + 2 * s) - (mu - 2 * s)) / 4 === s }; },
() => { const mu = ent(5, 40) * 5, s = ent(2, 10), T = mel([[`La courbe est symétrique par rapport à <i>x</i> = ${mu}`, 0], [`L'aire totale sous la courbe vaut 1`, 0], [`${P(`<i>X</i> &gt; ${mu}`)} = 0,5`, 0], [`${P(`<i>X</i> = ${mu}`)} est la plus grande, elle vaut 0,5`, 1], [`${P(`<i>X</i> &lt; ${mu - s}`)} est plus grande que ${P(`<i>X</i> &gt; ${mu + s}`)}`, 1], [`Aucune valeur ne peut dépasser ${mu + 3 * s}`, 1], [`Le sommet de la courbe est en <i>x</i> = ${s}`, 1]]).slice(0, 3);
  if (T.every(t => t[1] === T[0][1])) return s5[5]();
  return { type: 'bascule', opts: ['vrai', 'faux'], rows: T.map(([l, ok]) => ({ l, ok })), q: `${VX} suit la loi normale <i>N</i>(${mu} ; ${s}). Vrai ou faux ?`,
    aide: `Imagine la courbe en cloche : où est son centre, que représente une aire ?`,
    expl: `La courbe est centrée en ${mu}, symétrique, d'aire totale 1. Une valeur isolée a une probabilité nulle et des valeurs au-delà de 3${SI} restent possibles (rares).`, verif: () => T.filter(t => t[1] === 0).every(t => /symétrique|totale|&gt; /.test(t[0])) }; },
() => { const [, mu, s] = CTX(), L = mel([[`entre ${mu - s} et ${mu + s}`, '68 %', 1, -1], [`entre ${mu - 2 * s} et ${mu + 2 * s}`, '95 %', 2, -2], [`plus de ${mu}`, '50 %', 9, 0], [`entre ${mu} et ${mu + s}`, '34 %', 1, 0], [`entre ${mu - 3 * s} et ${mu + 3 * s}`, '99,7 %', 3, -3], [`plus de ${mu + s}`, '16 %', 9, 1]]).slice(0, 3);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `${VX} suit la loi <i>N</i>(${mu} ; ${s}). Relie chaque intervalle à la proportion (environ) des valeurs.${FIG.gauss(mu, s, null, null, { aire: false, cotes: [mu - 2 * s, mu, mu + 2 * s] })}`,
    aide: `Exprime chaque borne avec ${MU} et ${SI}, puis pense à la symétrie.`,
    expl: L.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => L.every(([, r, b, a]) => proche(100 * (aire(Math.min(b, 6)) - aire(a)), parseFloat(r.replace(',', '.')), .6)) }; },
() => { const [t, mu, s] = CTX(), h = Math.random() < .5, k = un([1, 2]), v = k === 1 ? 16 : 2.5, b = h ? mu + k * s : mu - k * s;
  return { type: 'nombre', avant: 'Environ', apres: '%', ok: nb(v), tol: .4, q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Avec la règle 68 – 95 – 99,7, quel pourcentage des valeurs est ${h ? 'supérieur' : 'inférieur'} à ${b} ?${FIG.gauss(mu, s, h ? b : null, h ? null : b, { cotes: [mu, b] })}`,
    aide: `Enlève la partie centrale, puis partage le reste entre les deux côtés.`,
    expl: `(100 % − ${k === 1 ? 68 : 95} %) : 2 = ${n(v)} %.`, verif: () => proche(100 * (1 - aire(k)), v, .4) }; },
() => { const [t, mu, s] = CTX(), loin = () => Math.round(mu + un([-1, 1]) * ent(35, 45) / 10 * s), pres = () => Math.round(mu + un([-.8, -.5, .2, .5, .8]) * s);
  const L = mel([loin(), pres(), un([loin, pres])()]), rare = v => Math.abs(v - mu) > 3 * s;
  if (new Set(L).size < 3 || L.every(v => rare(v) === rare(L[0]))) return s5[8]();
  return { type: 'bascule', opts: ['courante', 'très rare'], rows: L.map(v => ({ l: n(v), ok: rare(v) ? 1 : 0 })), q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Chaque mesure est-elle courante ou très rare ?`,
    aide: `Presque toutes les valeurs sont à moins de 3 écarts-types de la moyenne.`,
    expl: `L'intervalle de ${mu - 3 * s} à ${mu + 3 * s} (3${SI} autour de ${mu}) contient 99,7 % des valeurs.`, verif: () => L.every(v => (v < mu - 3 * s || v > mu + 3 * s) === rare(v)) }; },
() => { const mu = ent(3, 25) * 10, s = ent(2, 15), l = mel([[`${P(`<i>X</i> &lt; ${mu - s}`)} = ${P(`<i>X</i> &gt; ${mu + s}`)}`, true], [`Environ 68 % des valeurs sont entre ${mu - s} et ${mu + s}`, true], [`La médiane vaut ${mu}`, true], [`Environ 95 % des valeurs sont entre ${mu - s} et ${mu + s}`, false], [`${P(`<i>X</i> &lt; ${mu}`)} dépend de l'écart-type`, false], [`Plus ${SI} est grand, plus la courbe est haute`, false]]).slice(0, 4);
  if (!l.some(x => x[1])) return s5[9]();
  return { ...multi(l), q: `${VX} suit la loi normale <i>N</i>(${mu} ; ${s}). Coche les affirmations exactes.`, aide: `Utilise la symétrie de la courbe autour de ${mu}.`,
    expl: `La symétrie donne des queues égales et une médiane ${mu} ; 68 % à ±${SI} ; quand ${SI} grandit, la courbe s'aplatit.`, verif: () => l.every(([t, v]) => v === (t.startsWith('La médiane') || t.startsWith('Environ 68') || t.includes('&gt;'))) }; }
];

/* ---------- 6. Table et synthèse ---------- */
const ZS = [.25, .5, .75, 1, 1.2, 1.25, 1.5, 1.75, 2, 2.5];
const NORM = () => { const [t, mu, s] = un([['la taille (en cm) des visiteurs', 170, 8], ['la masse (en g) des pommes d\'amour', 150, 8], ['la masse (en g) des sachets de popcorn', 80, 4], ['la durée (en min) d\'une visite', 90, 12], ['le volume (en ml) des sodas', 250, 8], ['la durée (en s) d\'un tour', 120, 4], ['la masse (en g) des paquets de croustillons', 200, 12]]); const z = un([.25, .5, .75, 1, 1.25, 1.5, 1.75, 2, 2.5]); return { t, mu, s, z }; };
const tab = z => extrait([...new Set([z, ...mel(ZS).slice(0, 2)])].sort((a, b) => a - b));
const s6 = [
() => { const { mu, s, t } = NORM(), Z = mel([-2, -1.5, -1, -.5, .5, 1, 1.5, 2]).slice(0, 3);
  return { type: 'paires', L: Z.map(z => `<i>x</i> = ${n(mu + z * s)}`), R: Z.map(z => `<i>z</i> = ${n(z)}`), q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Relie chaque valeur à sa valeur centrée réduite.`,
    aide: `On mesure l'écart à la moyenne, en nombre d'écarts-types.`,
    expl: Z.map(z => `${fr(`${n(mu + z * s)} − ${mu}`, s)} = ${n(z)}`).join(' ; ') + '.', verif: () => Z.every(z => proche((mu + z * s - mu) / s, z) && proche(mu + z * s - z * s, mu)) }; },
() => { const { mu, s, z, t } = NORM(), x = mu + z * s;
  return { type: 'nombre', avant: `${P(`<i>X</i> ≤ ${n(x)}`)} =`, ok: nb(Phi(z)), tol: .0005, q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Calcule ${P(`<i>X</i> ≤ ${n(x)}`)} (4 décimales).${tab(z)}`,
    aide: `Calcule <i>z</i>, puis lis ${PHI}(<i>z</i>) dans le tableau.`,
    expl: `<i>z</i> = ${n(z)}, donc la probabilité vaut ${PHI}(${n(z)}) = ${f4(Phi(z))}.`, verif: () => proche(aire(z), Phi(z), 6e-5) }; },
() => { const { mu, s, z, t } = NORM(), x = mu + z * s, v = arr(1 - Phi(z), 4);
  return { type: 'nombre', avant: `${P(`<i>X</i> &gt; ${n(x)}`)} =`, ok: nb(v), tol: .0005, q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Quelle est la probabilité de <b>dépasser</b> ${n(x)} ? (4 décimales)${tab(z)}${FIG.gauss(mu, s, x, null, { cotes: [mu, x] })}`,
    aide: `La table donne l'aire à gauche. Ici on veut l'aire à droite.`,
    expl: `<i>z</i> = ${n(z)} : 1 − ${f4(Phi(z))} = ${f4(v)}.`, verif: () => proche(1 - aire(z), v, 1e-4) }; },
() => { const z = un([.5, .75, 1, 1.25, 1.5]), cas = ent(0, 2), mu = ent(5, 20) * 10, s = un([4, 8, 12]), x = mu + z * s, y = mu - z * s;
  const F = [`${PHI}(${n(z)})`, `1 − ${PHI}(${n(z)})`, `2 ${PHI}(${n(z)}) − 1`, `${PHI}(${n(z)}) − 0,5`];
  return { ...choix(F[cas], F.filter((_, i) => i !== cas)), q: `${VX} suit la loi <i>N</i>(${mu} ; ${s}). Quelle expression donne l'aire coloriée ?${FIG.gauss(mu, s, cas === 0 ? null : cas === 1 ? x : y, cas === 1 ? null : x)}`,
    aide: `${PHI}(<i>z</i>) est l'aire à gauche de <i>z</i>. Le total vaut 1 et la courbe est symétrique.`,
    expl: `La zone coloriée ${[`est à gauche de <i>z</i> = ${n(z)}`, `est à droite de <i>z</i> = ${n(z)}`, `va de <i>z</i> = −${n(z)} à <i>z</i> = ${n(z)}`][cas]} : son aire vaut ${F[cas]}.`, verif: () => { const a = [aire(z), 1 - aire(z), aire(z) - aire(-z)][cas], v = [Phi(z), 1 - Phi(z), 2 * Phi(z) - 1][cas]; return proche(a, v, 2e-4); } }; },
() => { const { mu, s, z, t } = NORM(), x = mu + z * s;
  return { type: 'ordre', lignes: [`Nommer : ${VX} = ${t}, de loi <i>N</i>(${mu} ; ${s})`, `Écrire la probabilité cherchée : ${P(`<i>X</i> &gt; ${n(x)}`)}`, `Centrer et réduire : <i>z</i> = ${n(z)}`, `Passer à la table : 1 − ${PHI}(${n(z)})`, `Conclure : environ ${n(arr(100 * (1 - Phi(z)), 1))} %`],
    q: `Remets dans l'ordre la résolution « quelle proportion dépasse ${n(x)} ? ».`, aide: `On commence par dire de quelle variable on parle, on finit par une phrase.`,
    expl: `Modèle, probabilité, centrage-réduction, table, conclusion.`, verif: () => proche((x - mu) / s, z) }; },
() => { const mu = ent(10, 30) * 5, s = un([4, 5, 8, 10]), [p, z] = un([[90, 1.28], [95, 1.645], [97.5, 1.96], [99, 2.33], [80, .84]]), x = arr(mu + z * s, 2);
  return { ...choix(n(x), distincts(n(x), [mu - z * s, mu + z, mu + s / z, mu * p / 100, mu + 2 * z * s].map(v => n(arr(v, 2))))), q: `La masse (en g) des peluches d'un stock suit la loi <i>N</i>(${mu} ; ${s}). On cherche <i>a</i> tel que ${n(p)} % des peluches pèsent moins que <i>a</i>. La table donne ${PHI}(${n(z)}) ≈ ${n(p / 100)}. Que vaut <i>a</i> ?`,
    aide: `Lecture à l'envers : le <i>z</i> est connu, il faut revenir à la variable.`,
    expl: `<i>a</i> = ${MU} + <i>z</i>${SI} = ${mu} + ${n(z)} × ${s} = ${n(x)}.`, verif: () => proche(aire((x - mu) / s), p / 100, .0015) }; },
() => { const L = mel([['le numéro d\'un secteur d\'une roue équilibrée', 'uniforme discrète'], ['le nombre de « 6 » en 12 lancers d\'un dé', 'binomiale'], ['la masse des pommes d\'amour, qui fluctue autour d\'une moyenne', 'normale'], ['une attente, au hasard complet, entre 0 et 8 minutes', 'uniforme continue']]).slice(0, 3);
  const v = un(['samedi', 'dimanche', 'mercredi', 'vendredi', 'lundi', 'jeudi']), qui = un(PRENOMS);
  return { type: 'paires', L: L.map(e => e[0]), R: L.map(e => e[1]), q: `Ce ${v}, ${qui} observe la foire. Relie chaque grandeur à la loi qui la modélise le mieux.`,
    aide: `Compte-t-on des succès ? Les résultats sont-ils équiprobables ? La mesure forme-t-elle une cloche ?`,
    expl: L.map(e => `${e[0]} → ${e[1]}`).join(' ; ') + '.', verif: () => new Set(L.map(e => e[1])).size === 3 }; },
() => { const m = () => ({ mu: ent(10, 14), s: un([1, 2, 4]), z: un([-1, -.5, .5, 1, 1.5, 2]) });
  let a, b; do { a = m(); b = m(); } while (a.z === b.z); const na = a.mu + a.z * a.s, nb2 = b.mu + b.z * b.s, qui = un(PRENOMS);
  if (na < 0 || nb2 < 0 || na > 20 || nb2 > 20) return s6[7]();
  return { ...choix(a.z > b.z ? 'au jeu d\'adresse' : 'au quiz', [a.z > b.z ? 'au quiz' : 'au jeu d\'adresse', 'aussi bien aux deux']),
    q: `Scores sur 20 à la foire (lois normales). ${qui} obtient ${n(na)} au jeu d'adresse (moyenne ${a.mu}, écart-type ${a.s}) et ${n(nb2)} au quiz (moyenne ${b.mu}, écart-type ${b.s}). Où ce résultat est-il le meilleur <b>par rapport aux autres joueurs</b> ?`,
    aide: `Compare les valeurs centrées réduites, pas les points bruts.`,
    expl: `Adresse : <i>z</i> = ${n(a.z)} ; quiz : <i>z</i> = ${n(b.z)}. Le plus grand <i>z</i> l'emporte.`, verif: () => ((na - a.mu) / a.s > (nb2 - b.mu) / b.s) === (a.z > b.z) }; },
() => { const { mu, s, t } = NORM(), z = un([.5, 1, 1.25, 1.5, 2]), v = arr(2 * Phi(z) - 1, 4), a = mu - z * s, b = mu + z * s;
  return { type: 'nombre', avant: 'Probabilité =', ok: nb(v), tol: .0005, q: `On admet que ${t} suit la loi <i>N</i>(${mu} ; ${s}). Calcule ${P(`${n(a)} ≤ <i>X</i> ≤ ${n(b)}`)} (4 décimales).${tab(z)}`,
    aide: `Les deux bornes sont à la même distance de la moyenne : deux aires égales dépassent.`,
    expl: `2 ${PHI}(${n(z)}) − 1 = 2 × ${f4(Phi(z))} − 1 = ${f4(v)}.`, verif: () => proche(aire(z) - aire(-z), v, 2e-4) }; },
() => { const mu = ent(20, 40) * 5, s = un([4, 6, 10]), d = [ent(1, 3), -ent(1, 3), 0, un([-.5, .5])].map(k => mu + k * s), l = d.map(x => [n(x), x > mu]);
  const sens = un(['positif', 'négatif']), q = l.map(([t], i) => [t, sens === 'positif' ? d[i] > mu : d[i] < mu]);
  return { ...multi(q), q: `${VX} suit la loi <i>N</i>(${mu} ; ${s}). Coche les valeurs dont le <i>z</i> centré réduit est <b>strictement ${sens}</b>.`,
    aide: `Le signe de <i>z</i> = ${fr(`<i>x</i> − ${MU}`, SI)} dépend de la position par rapport à la moyenne.`,
    expl: `<i>z</i> est ${sens} quand <i>x</i> est ${sens === 'positif' ? 'plus grand' : 'plus petit'} que ${mu}.`, verif: () => q.every(([t, ok]) => { const z = (+t.replace(',', '.') - mu) / s; return ok === (sens === 'positif' ? z > 0 : z < 0); }) }; }
];

const SECTEURS = [
  { nom: 'Le Guichet', but: 'Lois de probabilité', q: s1, idees: ['case manquante', 'lecture', 'billets', 'loi possible', 'valeurs', 'discrète ou continue', 'événements', 'diagramme', 'préparer', 'dé'], recit: `Salut ! Moi c'est Tombola, la souris du guichet. Ce soir je tiens seule la baraque et je dois savoir ce que chaque ticket peut rapporter. Aide-moi à lire les lois.`,
    memo: `Loi de ${VX} : chaque valeur et sa probabilité.<br>Chaque probabilité est positive et leur somme vaut 1.<br>« Au moins <i>k</i> » : on additionne pour <i>k</i> et au-dessus.`, fin: `Le guichet est en ordre. Allons voir si la roue est honnête.` },
  { nom: 'La Roue', but: 'Espérance et écart-type', q: s2, idees: ['tableau', 'diagramme', 'sens', 'équitable ?', 'gain net', 'lot juste', 'méthode', 'comparer', 'dispersion', 'propriétés'], recit: `Les clients font la queue devant la roue de loterie. Si je règle mal les lots, la caisse sera vide avant minuit. Calculons ce qu'on gagne en moyenne.`,
    memo: `${E} = somme des produits valeur × probabilité.<br>Jeu équitable : ${E} = 0 pour le gain net.<br>L'écart-type ${SI} mesure la dispersion ; variance = ${SI}².`, fin: `La roue tourne sans ruiner personne. Aux dés maintenant !` },
  { nom: 'Les Dés', but: 'Loi uniforme', q: s3, idees: ['secteurs', 'moyenne', 'aire', 'centre', 'vrai ou faux', 'borne', 'classer', 'hauteur', 'reconnaître', 'effectif'], recit: `Au stand des dés, aucun numéro n'est favorisé, et au manège on attend n'importe quelle durée avec les mêmes chances. C'est la loi uniforme.`,
    memo: `Sur {1 ; … ; <i>n</i>} : chaque valeur a la probabilité ${fr(1, '<i>n</i>')}, et ${E} = ${fr('<i>n</i> + 1', 2)}.<br>Sur [<i>a</i> ; <i>b</i>] : probabilité = longueur de la zone divisée par <i>b</i> − <i>a</i>, et ${E} = ${fr('<i>a</i> + <i>b</i>', 2)}.`, fin: `Tout est équitable aux dés. La pêche aux canards nous attend.` },
  { nom: 'La Pêche', but: 'Loi binomiale', q: s4, idees: ['reconnaître', 'paramètres', 'exactement', 'au moins un', 'espérance', 'calculs', 'diagramme', 'table', 'les mots', 'modéliser'], recit: `Je remets mes canards à l'eau après chaque pêche : mêmes chances à chaque essai. On compte les réussites, et ça, c'est la loi binomiale.`,
    memo: `<i>n</i> essais indépendants, succès de probabilité <i>p</i> : ${VX} suit <i>B</i>(<i>n</i> ; <i>p</i>).<br>${P('<i>X</i> = <i>k</i>')} = C(<i>n</i> ; <i>k</i>) <i>p<sup>k</sup></i> (1 − <i>p</i>)<sup><i>n − k</i></sup>.<br>${E} = <i>np</i>. « Au moins un » : 1 − ${P('<i>X</i> = 0')}.`, fin: `Les canards sont comptés. Accroche-toi, on monte dans le grand huit.` },
  { nom: 'Le Grand Huit', but: 'Loi normale', q: s5, idees: ['moyenne', 'écart-type', 'pourcentage', 'effectif', 'réglage', 'propriétés', 'intervalles', 'queue', 'rare', 'symétrie'], recit: `Quand je note les tailles des visiteurs du grand huit, le diagramme ressemble à une cloche. Voici la célèbre loi normale.`,
    memo: `Courbe en cloche, symétrique autour de ${MU}.<br>Environ 68 % des valeurs entre ${MU} − ${SI} et ${MU} + ${SI}, 95 % à ±2${SI}, 99,7 % à ±3${SI}.`, fin: `Tu as dompté la cloche. Il reste le grand soir, sous le chapiteau.` },
  { nom: 'Le Chapiteau', but: 'Table et bilan', q: s6, idees: ['réduire', 'à gauche', 'à droite', 'aire', 'méthode', 'à l\'envers', 'choisir la loi', 'comparer', 'au centre', 'signe'], boss: true, recit: `Dernière représentation ! Sous le chapiteau, il faut sortir la table de la loi normale et ne rien mélanger. Je compte sur toi.`,
    memo: `<i>z</i> = ${fr(`<i>x</i> − ${MU}`, SI)} suit <i>N</i>(0 ; 1).<br>${PHI}(<i>z</i>) est l'aire à gauche ; à droite : 1 − ${PHI}(<i>z</i>).<br>Retour : <i>x</i> = ${MU} + <i>z</i>${SI}.`, fin: `Rideau ! La foire ferme, la caisse est juste, et tu connais toutes les lois de la baraque.` }
];

const API = { code: '6BUAA2', titre: 'La Caisse de Tombola', sujet: 'Lois de probabilités, 6e (2 périodes)', accroche: `Tombola, la souris foraine, tient la baraque ce soir. Pour ne pas vider sa caisse, elle a besoin de toi et des lois de probabilités.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
