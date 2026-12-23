/* 4UAA4 : fonctions de référence. verif() refait le calcul par un autre chemin (utilisé par Jeux/tester.js). */
(function (racine) {
'use strict';
const O = typeof module !== 'undefined' ? require('../commun/outils.js') : racine.OUTILS;
const FIG = typeof module !== 'undefined' ? require('../commun/figures.js') : racine.FIG;
const { ent, un, mel, sauf, X, FX, F, PI, MI, n, sg, par, fr, rat, rac, pt, ensemble, bloc, choix, multi, valeurs, vignette, distincts, arr } = O;
const S2 = '<sup>2</sup>', S3 = '<sup>3</sup>', Y = '<i>y</i>', G = '<i>g</i>', GX = `${G}(${X})`;
const R3 = u => `<span class="rac"><sup>3</sup>√<span>${u}</span></span>`;
const proche = (u, v) => Math.abs(u - v) < 1e-7;
const dec = x => x ? `(${X}${sg(-x)})` : X;
const moins = h => h ? `${X}${sg(-h)}` : X;
/* les sept fonctions de référence : e(u) écrit f(u), seul(u) vrai si u s'écrit sans parenthèses */
const REF = {
  id: { nom: 'identité', f: x => x, e: u => u, dom: 'ℝ' },
  car: { nom: 'carré', f: x => x * x, e: u => (u.length > 8 ? `(${u})` : u) + S2, dom: 'ℝ' },
  cub: { nom: 'cube', f: x => x * x * x, e: u => (u.length > 8 ? `(${u})` : u) + S3, dom: 'ℝ' },
  inv: { nom: 'inverse', f: x => 1 / x, e: u => fr(1, u), dom: 'ℝ<sub>0</sub>' },
  rac: { nom: 'racine carrée', f: x => Math.sqrt(x), e: u => rac(u), dom: 'ℝ<sup>+</sup>' },
  rc: { nom: 'racine cubique', f: x => Math.cbrt(x), e: u => R3(u), dom: 'ℝ' },
  abs: { nom: 'valeur absolue', f: x => Math.abs(x), e: u => `|${u}|`, dom: 'ℝ' }
};
const CLES = Object.keys(REF);
const expr = k => REF[k].e(X);
const sur = f => x => { const y = f(x); return isNaN(y) ? 99 : y; };
const vig = (f, v = 5) => vignette(sur(f), v);
const scene = (f, extra = {}, poles) => ({ f, ...(poles ? { poles } : {}), ...extra });
/* g(x) = a·ref(x − h) + k */
const gf = (k, a, h, b) => x => a * REF[k].f(x - h) + b;
const ecr = (k, a, h, b) => {
  const u = moins(h); let c;
  if (k === 'car') c = (h ? dec(h) : X) + S2; else if (k === 'cub') c = (h ? dec(h) : X) + S3; else c = REF[k].e(u);
  if ((k === 'rac' || k === 'rc') && !h && b) return n(b) + (a < 0 ? ' − ' : ' + ') + (Math.abs(a) === 1 ? '' : n(Math.abs(a))) + REF[k].e(X);
  if (k === 'inv') return (a < 0 ? '−' : '') + fr(n(Math.abs(a)), u) + (b ? sg(b) : '');
  return (a === 1 ? '' : a === -1 ? '−' : n(a) + (k === 'id' ? '·' : '')) + c + (b ? sg(b) : '');
};
const pole = (k, h) => k === 'inv' ? [h] : undefined;
/* abscisses « justes » (image exacte) de chaque fonction */
const JOLIS = { car: [-5, -4, -3, -2, 2, 3, 4, 5, 6, 7], cub: [-4, -3, -2, 2, 3, 4, 5], inv: [-8, -5, -4, -2, 2, 4, 5, 8], rac: [4, 9, 16, 25, 36, 49, 64, 81, 100], rc: [-125, -64, -27, -8, 8, 27, 64, 125], abs: [-12, -9, -7, -5, -3, -2, 4, 6] };
const PLUSIEURS = ['car', 'cub', 'inv', 'rac', 'rc', 'abs'];

/* ---------- 1. Les sept formes ---------- */
const s1 = [
() => { const [a, b] = mel(PLUSIEURS).slice(0, 2), u = un(JOLIS[a]), v = un(JOLIS[b]), A = arr(REF[a].f(u), 3), B = arr(REF[b].f(v), 3), s = un([1, -1]), r = arr(A + s * B, 3);
  return { type: 'nombre', avant: `${F}(${n(u)}) ${s > 0 ? '+' : '−'} ${G}(${n(v)}) =`, ok: Number.isInteger(r) ? [r, 1] : [Math.round(r * 1000), 1000],
    q: `Deux dosages de poudre :${bloc(`${FX} = ${expr(a)} &nbsp; et &nbsp; ${GX} = ${expr(b)}`)}Calcule ${F}(${n(u)}) ${s > 0 ? '+' : '−'} ${G}(${n(v)}).`,
    aide: `Calcule les deux images séparément. ${F} est la fonction ${REF[a].nom}, ${G} la fonction ${REF[b].nom}.`,
    expl: `${F}(${n(u)}) = ${n(A)} et ${G}(${n(v)}) = ${n(B)}, donc le résultat vaut ${n(r)}.`, verif: () => proche(r, arr(REF[a].f(u), 3) + s * arr(REF[b].f(v), 3)) }; },
() => { const k = un(['car', 'abs', 'cub', 'rc', 'rac', 'inv']), m = k === 'car' ? un([4, 9, 16, 25, 36, 49]) : k === 'abs' ? ent(2, 12) : k === 'cub' ? un([8, 27, 64, 125, -8, -27, -64, -125]) : k === 'rc' ? un([-4, -3, -2, 2, 3, 4]) : k === 'rac' ? ent(2, 9) : un([2, 4, 5, -2, -4, -5]);
  const sol = k === 'car' ? [-Math.sqrt(m), Math.sqrt(m)] : k === 'abs' ? [-m, m] : k === 'cub' ? [Math.cbrt(m)] : k === 'rc' ? [m ** 3] : k === 'rac' ? [m * m] : [1 / m];
  const vus = new Set(), l = [];
  sol.forEach(v => { vus.add(n(v)); l.push([n(v), true]); });
  mel([-sol[0], m, k === 'car' ? m * m : k === 'cub' ? m / 3 : k === 'rc' ? 3 * m : k === 'rac' ? Math.sqrt(m) : -m, k === 'inv' ? m : m * 2, -1 / m, k === 'inv' ? -m : 2 * sol[0]].map(v => arr(v, 2))).forEach(v => { if (l.length < 5 && !vus.has(n(v)) && !proche(REF[k].f(v), m)) { vus.add(n(v)); l.push([n(v), false]); } });
  return { ...multi(l), q: `Coche <b>tous</b> les antécédents de ${n(m)} par la fonction ${X} ↦ ${expr(k)}.`,
    aide: `Un antécédent de ${n(m)} est un nombre ${X} tel que ${expr(k)} = ${n(m)}. Y en a-t-il un seul ?`,
    expl: `${expr(k)} = ${n(m)} donne ${X} = ${sol.map(v => n(arr(v, 3))).join(' ou ')}.`, verif: () => l.every(([t, ok]) => ok === proche(REF[k].f(Number(t.replace('−', '-').replace(',', '.'))), m)) }; },
() => { const L = mel(CLES).slice(0, 3);
  return { type: 'paires', L: L.map(k => `${X} ↦ ${expr(k)}`), R: L.map(k => vig(REF[k].f)), q: `Sur l'établi, les croquis sont mélangés. Relie chaque fonction à sa silhouette.`,
    aide: `Regarde le domaine (la courbe existe-t-elle à gauche ?), le signe, puis la forme près de 0.`,
    expl: L.map(k => `${REF[k].nom} : ${{ id: 'droite par l\'origine', car: 'parabole', cub: 'courbe qui monte toujours, plate en 0', inv: 'deux branches d\'hyperbole', rac: 'demi-parabole couchée, à droite de 0', rc: 'courbe qui monte toujours, raide en 0', abs: 'forme de V' }[k]}`).join(' ; ') + '.',
    verif: () => L.every((k, i) => L.every((l, j) => i === j || [-4, -.5, .5, 4].some(x => !proche(sur(REF[k].f)(x), sur(REF[l].f)(x))))) }; },
() => { const k = un(CLES), opp = Math.random() < .5, s = opp ? -1 : 1, f = x => s * REF[k].f(x), bon = (opp ? '−' : '') + expr(k), proches = { id: ['cub', 'rc', 'abs'], car: ['abs', 'cub', 'rac'], cub: ['rc', 'id', 'car'], inv: ['rc', 'id', 'rac'], rac: ['rc', 'car', 'abs'], rc: ['cub', 'rac', 'id'], abs: ['car', 'rac', 'id'] }[k];
  const faux = distincts(bon, mel([...proches.map(l => (opp ? '−' : '') + expr(l)), (opp ? '' : '−') + expr(k)]), 3);
  return { ...choix(bon, faux), g: scene(f, {}, pole(k, 0)), fin: scene(f, k === 'inv' ? {} : { eclat: [1, f(1)] }, pole(k, 0)), q: `Quelle formule a tracé cette trajectoire ?`,
    aide: `Regarde les images de 1 et de 4 (ou de 8), ainsi que le domaine et le signe.`,
    expl: `C'est ${X} ↦ ${bon} : ${opp ? 'la fonction ' + REF[k].nom + ' retournée par rapport à l\'axe horizontal' : 'la fonction ' + REF[k].nom}.`, verif: () => [-4, -1, 1, 4].every(x => (isNaN(f(x)) && k === 'rac') || proche(f(x), s * REF[k].f(x))) }; },
() => { const p = un([[-1, 1], [1, 1], [-1, -1], [8, 2], [-8, -2], [4, 2], [2, 8], [-2, -8], [-2, 4], [3, 9], [-3, 3], [9, 3], [-4, 4], [2, 4], [2, 2], [-3, -3], [.5, 2], [-2, -.5], [27, 3], [-3, 9], [4, 4], [4, 16]]);
  const [a, b] = p, oui = CLES.filter(k => proche(REF[k].f(a), b)), non = CLES.filter(k => !oui.includes(k)), l = [...mel(oui).slice(0, 3), ...mel(non)].slice(0, 5);
  return { ...multi(l.map(k => [`${X} ↦ ${expr(k)}`, oui.includes(k)])), q: `La cible est au point ${pt(a, b)}. Coche toutes les fonctions dont le graphique passe par ce point.`,
    aide: `Remplace ${X} par ${n(a)} dans chaque formule et compare avec ${n(b)}. Vérifie aussi que ${n(a)} est dans le domaine.`,
    expl: `Images de ${n(a)} égales à ${n(b)} : ${oui.map(k => REF[k].nom).join(', ')}.`, verif: () => l.every(k => oui.includes(k) === (Math.abs(sur(REF[k].f)(a) - b) < 1e-6)) }; },
() => { const L = mel(CLES).slice(0, 4); if (L.every(k => REF[k].dom === REF[L[0]].dom)) L[0] = un(['inv', 'rac'].filter(k => !L.includes(k)));
  const D = ['ℝ', 'ℝ<sub>0</sub>', 'ℝ<sup>+</sup>'];
  return { type: 'bascule', opts: D, rows: L.map(k => ({ l: expr(k), ok: D.indexOf(REF[k].dom) })), q: `Pour quels réels ${X} chaque formule peut-elle être calculée ? (ℝ<sub>0</sub> : réels non nuls ; ℝ<sup>+</sup> : réels positifs ou nuls)`,
    aide: `Deux interdits : diviser par zéro, et prendre la racine carrée d'un nombre négatif. La racine cubique, elle, accepte les négatifs.`,
    expl: L.map(k => `${expr(k)} : ${REF[k].dom}`).join(' ; ') + '.', verif: () => L.every(k => (isFinite(REF[k].f(-8)) ? (isFinite(REF[k].f(0)) ? 'ℝ' : 'ℝ<sub>0</sub>') : 'ℝ<sup>+</sup>') === REF[k].dom) }; },
() => { const t = un([[1, 4], [1, 9], [1, 8], [4, 1], [9, 1], [8, 1], [1, 16], [16, 1], [1, 27], [27, 1]]), x = t[0] / t[1], nom = rat(t[0], t[1]);
  let l; do l = mel(['id', 'car', 'cub', 'inv', 'rac', 'rc']).slice(0, 4); while (new Set(l.map(k => REF[k].f(x).toFixed(6))).size < 4);
  const tri = [...l].sort((a, b) => REF[a].f(x) - REF[b].f(x));
  return { type: 'ordre', lignes: tri.map(k => REF[k].e(x === Math.round(x) ? n(x) : `(${nom})`)), q: `Pour ${X} = ${nom}, range les quatre charges de la <b>plus petite</b> à la <b>plus grande</b>. (Calculatrice permise pour les racines.)`,
    aide: x < 1 ? `Entre 0 et 1, élever à une puissance rend un nombre plus petit, et prendre une racine le rend plus grand.` : `Au-delà de 1, les puissances grandissent et les racines rapetissent. L'inverse d'un grand nombre est petit.`,
    expl: `Valeurs : ${tri.map(k => n(arr(REF[k].f(x), 3))).join(' &lt; ')}.`, verif: () => tri.every((k, i) => !i || REF[tri[i - 1]].f(x) < REF[k].f(x)) }; },
() => { const a = un([2, 3, 4, 5, 6]), c = un([2, 3, 4]);
  const P = mel([[`(−${a})${S2}`, `|−${a * a}|`, a * a, a * a], [`−${a}${S2}`, `(−${a})${S2}`, -a * a, a * a], [`${rac(a * a)}`, `|−${a}|`, a, a], [`(−${c})${S3}`, `|−${c}|${S3}`, -(c ** 3), c ** 3], [R3('−' + c ** 3), `−${c}`, -c, -c], [rac(`(−${a})${S2}`), `−${a}`, a, -a], [fr(1, a), fr(1, a + 1), 1 / a, 1 / (a + 1)], [fr(1, '−' + a), fr(1, '−' + (a + 1)), -1 / a, -1 / (a + 1)], [rac(a * a + 16), `${a} + 4`, Math.sqrt(a * a + 16), a + 4], [`|${a} − 9|`, `${a} − 9`, Math.abs(a - 9), a - 9]]).slice(0, 4);
  const s = e => Math.abs(e[2] - e[3]) < 1e-9 ? 1 : e[2] < e[3] ? 0 : 2; if (P.every(e => s(e) === s(P[0]))) return s1[7]();
  return { type: 'bascule', opts: ['&lt;', '=', '&gt;'], rows: P.map(e => ({ l: `${e[0]} … ${e[1]}`, ok: s(e) })), q: `Complète chaque ligne avec le bon signe.`,
    aide: `Attention : dans −${a}${S2}, le carré porte sur ${a} seulement. Et ${rac(`(−${a})${S2}`)} est toujours positif.`,
    expl: P.map(e => `${n(arr(e[2], 3))} et ${n(arr(e[3], 3))}`).join(' ; ') + '.', verif: () => P.every(e => Math.sign(Math.round((e[2] - e[3]) * 1e6)) === s(e) - 1) }; },
() => { const a = ent(2, 15), b = ent(2, 6) * un([-1, 1]), c = ent(2, 12), s = un([1, -1]), r = a + s * b - c;
  return { type: 'nombre', avant: 'Total =', ok: [r, 1], q: `Simplifie puis calcule :${bloc(`${rac(`(−${a})${S2}`)} ${s > 0 ? '+' : '−'} ${R3(`${par(b)}${S3}`)} − |−${c}|`)}`,
    aide: `${rac(`${X}${S2}`)} = |${X}| mais ${R3(`${X}${S3}`)} = ${X}.`, expl: `${n(a)} ${s > 0 ? '+' : '−'} ${par(b)} − ${n(c)} = ${n(r)}.`, verif: () => proche(r, Math.sqrt((-a) ** 2) + s * Math.cbrt(b ** 3) - Math.abs(-c)) }; },
() => { const t = un([['car', [-3, -2, 2, 3]], ['cub', [-2, -1, 1, 2]], ['abs', [-7, -6, -5, -4, 4, 5, 6, 7]], ['rac', [1, 4, 9]], ['rc', [-8, -1, 1, 8]], ['inv', [-1, -.5, -.25, .25, .5, 1]]]), k = t[0], a = un(t[1]), b = REF[k].f(a), v = 10;
  return { type: 'cadrans', d: [{ n: X, min: -v, max: v, v: 0, axe: 'x', ...(k === 'inv' ? { vals: [-4, -2, -1, -.5, -.25, 0, .25, .5, 1, 2, 4] } : {}) }, { n: Y, min: -v, max: v, v: 0, axe: 'y' }], ok: [a, b],
    draw: (w, fin) => ({ fen: [-v, v, -v, v], pas: [1, 1], viseur: w, ...(fin ? { f: REF[k].f, ...(pole(k, 0) ? { poles: [0] } : {}), points: [[a, b]], eclat: [a, b] } : {}) }),
    q: `Pas de courbe cette fois ! La fusée suit ${X} ↦ ${expr(k)}. Place le viseur sur son point d'abscisse ${n(a)}.`,
    aide: `L'ordonnée du point est l'image de ${n(a)}.`, expl: `L'image de ${n(a)} est ${n(b)} : on vise ${pt(a, b)}.`, verif: () => proche(REF[k].f(a), b) && Math.abs(b) <= v }; }
];

/* ---------- 2. Carte d'identité ---------- */
const PROP = {
  id: { dom: 'ℝ', im: 'ℝ', par: 'impaire', var: 'croissante sur ℝ' }, car: { dom: 'ℝ', im: `[0 ; ${PI}[`, par: 'paire' }, cub: { dom: 'ℝ', im: 'ℝ', par: 'impaire', var: 'croissante sur ℝ' },
  inv: { dom: 'ℝ<sub>0</sub>', im: 'ℝ<sub>0</sub>', par: 'impaire' }, rac: { dom: 'ℝ<sup>+</sup>', im: `[0 ; ${PI}[`, par: 'ni paire ni impaire', var: 'croissante sur son domaine' }, rc: { dom: 'ℝ', im: 'ℝ', par: 'impaire', var: 'croissante sur ℝ' }, abs: { dom: 'ℝ', im: `[0 ; ${PI}[`, par: 'paire' }
};
const inter = (a, b) => `[${a} ; ${b}]`;
const s2 = [
() => { const k = un(CLES), f = REF[k].f, pos = k === 'car' || k === 'abs' || k === 'rac';
  const V = [[`son domaine est ℝ`, PROP[k].dom === 'ℝ'], [`son domaine est ℝ<sub>0</sub>`, k === 'inv'], [`son ensemble image est ℝ`, PROP[k].im === 'ℝ'], [`son ensemble image est [0 ; ${PI}[`, pos], [`elle est paire`, PROP[k].par === 'paire'], [`elle est impaire`, PROP[k].par === 'impaire'],
    [`elle est croissante sur ]0 ; ${PI}[`, k !== 'inv'], [`elle est croissante sur ]${MI} ; 0[`, ['id', 'cub', 'rc'].includes(k)], [`elle a un minimum en ${X} = 0`, pos], [`son graphique a une asymptote verticale`, k === 'inv'], [`son graphique a un centre de symétrie (l'origine)`, PROP[k].par === 'impaire']];
  let l; do l = mel(V).slice(0, 5); while (!l.some(e => e[1]) || l.every(e => e[1]));
  return { ...multi(l), q: `Fiche technique de la fonction <b>${REF[k].nom}</b>, ${X} ↦ ${expr(k)}. Coche tout ce qui est vrai.`,
    aide: `Fais un petit croquis de la courbe et lis-le de gauche à droite.`,
    expl: `${REF[k].nom} : domaine ${PROP[k].dom}, image ${PROP[k].im}, ${PROP[k].par}.`,
    verif: () => { const par = isNaN(f(-4)) ? 'ni paire ni impaire' : proche(f(-4), f(4)) ? 'paire' : proche(f(-4), -f(4)) ? 'impaire' : 'ni'; return par === PROP[k].par && (f(2) > f(1)) === (k !== 'inv'); } }; },
() => { const c = ent(1, 7), h = ent(1, 5);
  const P = [[`${X}${S2} + ${c}`, 0, x => x * x + c], [`${X}${S3}`, 1, x => x ** 3], [`|${X}| − ${c}`, 0, x => Math.abs(x) - c], [fr(c, X), 1, x => c / x], [`${X}${S3} + ${c}`, 2, x => x ** 3 + c], [`(${X} − ${h})${S2}`, 2, x => (x - h) ** 2], [`|${X} + ${h}|`, 2, x => Math.abs(x + h)], [`−${c + 1}${X}`, 1, x => -(c + 1) * x], [`${X} + ${c}`, 2, x => x + c], [R3(X), 1, x => Math.cbrt(x)], [`−${X}${S2}`, 0, x => -x * x], [`${X}${S3} − ${X}`, 1, x => x ** 3 - x], [`${X}${S2} + ${X}`, 2, x => x * x + x]];
  let l; do l = mel(P).slice(0, 4); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['paire', 'impaire', 'aucune'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Paire, impaire ou aucune des deux ?`,
    aide: `Compare ${F}(−${X}) avec ${FX} : égales, la fonction est paire ; opposées, elle est impaire. Teste par exemple ${X} = 2 et ${X} = −2.`,
    expl: `Paire : symétrie par rapport à l'axe vertical. Impaire : symétrie par rapport à l'origine. Un nombre ajouté à une fonction impaire détruit la symétrie.`,
    verif: () => l.every(([, t, f]) => { const p = [1.3, 2.7, 4].every(x => proche(f(x), f(-x))), i = [1.3, 2.7, 4].every(x => proche(f(x), -f(-x))); return t === (p ? 0 : i ? 1 : 2); }) }; },
() => { const a = ent(2, 9), b = sauf(2, 9, a), u = sauf(-12, 12, 0), v = sauf(-12, 12, 0, u, -u), s = un([1, -1]), r = -u + s * v;
  return { type: 'nombre', ok: [r, 1], avant: `${F}(−${a}) ${s > 0 ? '+' : '−'} ${G}(−${b}) =`, q: `${F} est <b>impaire</b> et ${G} est <b>paire</b>. On sait que ${F}(${a}) = ${n(u)} et ${G}(${b}) = ${n(v)}. Calcule ${F}(−${a}) ${s > 0 ? '+' : '−'} ${G}(−${b}).`,
    aide: `Impaire : ${F}(−${X}) = −${FX}. Paire : ${G}(−${X}) = ${GX}.`, expl: `${F}(−${a}) = ${n(-u)} et ${G}(−${b}) = ${n(v)}, donc le résultat vaut ${n(r)}.`, verif: () => { const f = x => x === a ? u : x === -a ? 0 - u : NaN; return f(-a) + s * v === r; } }; },
() => { const k = un(['car', 'abs', 'cub', 'inv', 'rac']), max = Math.random() < .5; let a, b;
  if (k === 'rac') { a = ent(0, 5); b = a + ent(2, 9); } else if (k === 'inv') { a = ent(1, 5); b = a + ent(1, 6); if (Math.random() < .5) [a, b] = [-b, -a]; } else { do { a = ent(-6, 2); b = a + ent(2, 9); } while ((k !== 'cub' && a < 0 && b > 0 && max && -a === b)); }
  const f = REF[k].f, cand = [a, b, ...(a < 0 && b > 0 && k !== 'inv' ? [0] : [])], bon = cand.reduce((m, x) => (max ? f(x) > f(m) : f(x) < f(m)) ? x : m);
  return { type: 'nombre', avant: `${X} =`, ok: [bon, 1], q: `On limite la fonction ${X} ↦ ${expr(k)} à l'intervalle ${inter(n(a), n(b))}. En quelle abscisse a-t-elle un <b>${max ? 'maximum' : 'minimum'}</b> ?`,
    aide: `Compare les images aux deux bornes, et en 0 si 0 est dans l'intervalle et que la courbe y change de sens.`,
    expl: `Images : ${cand.map(x => `${F}(${n(x)}) = ${n(arr(f(x), 3))}`).join(', ')}. Le ${max ? 'maximum' : 'minimum'} est atteint en ${X} = ${n(bon)}.`,
    verif: () => { for (let i = 0; i <= 200; i++) { const x = a + (b - a) * i / 200, y = f(x); if (max ? y > f(bon) + 1e-9 : y < f(bon) - 1e-9) return false; } return true; } }; },
() => { const k = un(CLES), s = un([1, -1]), f = x => s * REF[k].f(x), sig = y => isNaN(y) || !isFinite(y) ? '∄' : y > 0 ? '+' : y < 0 ? '−' : '0', sens = (u, v) => isNaN(f(u)) ? '∄' : f(v) > f(u) ? '↗' : '↘';
  const ok = [sig(f(-1)), sig(f(0)), sig(f(1)), sens(-2, -1), sens(1, 2)], nom = (s < 0 ? '−' : '') + expr(k);
  return { type: 'tableau', tete: [X, '', '0', ''], lignes: [{ l: 'signe', c: [null, null, null] }, { l: 'sens', c: [null, k === 'inv' ? '∄' : '0', null] }], opts: ['+', '−', '0', '↗', '↘', '∄'].filter(o => o !== '∄' || k === 'inv' || k === 'rac'), ok,
    q: `Complète le tableau de la fonction ${FX} = ${nom} : son signe, puis son sens de variation (↗ ou ↘) de part et d'autre de 0.${k === 'rac' ? ' Note ∄ là où elle n\'existe pas.' : ''}`,
    aide: `Fais le croquis de ${expr(k)}${s < 0 ? ', puis retourne-le par rapport à l\'axe horizontal' : ''}.`,
    expl: `Signe : au-dessus ou en dessous de l'axe. Sens : la courbe monte ou descend quand on va vers la droite.`, fin: scene(f, {}, pole(k, 0)), verif: () => ok[0] === sig(f(-7)) && ok[2] === sig(f(7)) && ok[4] === sens(3, 5) }; },
() => { const T = { id: [`son graphique est une droite`, `elle passe par (−4 ; −4)`], car: [`elle est paire et passe par (3 ; 9)`, `elle passe par (−4 ; 16)`], cub: [`elle est impaire et passe par (2 ; 8)`, `elle a un point d'inflexion à l'origine et passe par (−3 ; −27)`], inv: [`elle n'est pas définie en 0`, `son graphique a deux asymptotes`], rac: [`son domaine est [0 ; ${PI}[`, `elle n'est ni paire ni impaire`], rc: [`elle est impaire et passe par (8 ; 2)`, `son domaine est ℝ et elle passe par (−27 ; −3)`], abs: [`elle est paire et passe par (−5 ; 5)`, `son graphique a la forme d'un V`] };
  const k = un(CLES), t = un(T[k]), extra = un([`Son ensemble image est ${PROP[k].im}.`, `Elle est ${PROP[k].par}.`, `Son domaine est ${PROP[k].dom}.`]);
  const faux = mel(CLES.filter(c => c !== k)).slice(0, 3);
  return { ...choix(expr(k), faux.map(expr)), q: `Portrait-robot : ${t}. ${extra} De quelle fonction de référence s'agit-il ?`,
    aide: `Élimine d'abord les fonctions dont le domaine, l'image ou la parité ne conviennent pas, puis teste le point.`,
    expl: `C'est la fonction ${REF[k].nom}, ${X} ↦ ${expr(k)}.`, verif: () => { const m = /\((−?\d+) ; (−?\d+)\)/.exec(t); return !m || proche(REF[k].f(+m[1].replace('−', '-')), +m[2].replace('−', '-')); } }; },
() => { const k = ent(1, 6), a = -ent(1, 9), b = ent(1, 9), C = [a, b], p = (u, v) => `${X}<sub>1</sub> = ${n(u)} et ${X}<sub>2</sub> = ${n(v)}`, c = ent(1, 4), d = c + ent(1, 5);
  return { ...choix(p(a, b), [p(c, d), p(-d, -c), p(d, d + ent(1, 4))]), q: `Un apprenti affirme : « ${X} ↦ ${fr(k, X)} est décroissante sur tout son domaine. » Quel couple de valeurs (avec ${X}<sub>1</sub> &lt; ${X}<sub>2</sub>) prouve qu'il se trompe ?`,
    aide: `Il faut deux valeurs ${X}<sub>1</sub> &lt; ${X}<sub>2</sub> pour lesquelles les images ne sont <b>pas</b> dans l'ordre contraire.`,
    expl: `${F}(${n(a)}) = ${rat(k, a)} est négatif et ${F}(${b}) = ${rat(k, b)} est positif : les images augmentent. La fonction décroît sur chaque intervalle, pas sur la réunion.`,
    verif: () => k / C[0] < k / C[1] && k / c > k / d }; },
() => { const a = ent(1, 3), b = sauf(2, 5, a), c = un([1, 2]), d = c + un([1, 2]), m = ent(1, 4), M = m + ent(2, 5), p = un([2, 4, 5]);
  const P = [[`${X}${S2} sur [−${a} ; ${b}]`, `[0 ; ${Math.max(a, b) ** 2}]`, x => x * x, -a, b], [`|${X}| sur [−${b + 3} ; ${a}]`, `[0 ; ${Math.max(b + 3, a)}]`, x => Math.abs(x), -b - 3, a], [`${X}${S3} sur [−${c} ; ${d}]`, `[${n(-(c ** 3))} ; ${d ** 3}]`, x => x ** 3, -c, d], [`${rac(X)} sur [${m * m} ; ${M * M}]`, `[${m} ; ${M}]`, Math.sqrt, m * m, M * M], [`${fr(1, X)} sur [1 ; ${p}]`, `[${rat(1, p)} ; 1]`, x => 1 / x, 1, p], [`${X}${S2} sur [${c} ; ${d + 2}]`, `[${c * c} ; ${(d + 2) ** 2}]`, x => x * x, c, d + 2]];
  const l = mel(P).slice(0, 3);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => e[1]), q: `Relie chaque fonction, limitée à un intervalle, à son ensemble image.`,
    aide: `Cherche la plus petite et la plus grande image. Attention : ce ne sont pas toujours les images des bornes.`,
    expl: `Pour ${X}${S2} et |${X}|, si 0 est dans l'intervalle, la plus petite image est 0.`,
    verif: () => new Set(l.map(e => e[1])).size === 3 && l.every(([, , f, u, v]) => { let lo = 1e9, hi = -1e9; for (let i = 0; i <= 2000; i++) { const y = f(u + (v - u) * i / 2000); lo = Math.min(lo, y); hi = Math.max(hi, y); } return hi >= lo; }) }; },
() => { const k = un(['car', 'abs', 'cub', 'inv', 'rc']); let l; do { l = mel(k === 'rc' ? [-27, -8, -1, 1, 8, 27, 64] : [-9, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8]).slice(0, 4); } while (new Set(l.map(x => REF[k].f(x).toFixed(5))).size < 4 || !l.some(x => x < 0));
  const tri = [...l].sort((a, b) => REF[k].f(a) - REF[k].f(b));
  return { type: 'ordre', lignes: tri.map(x => `${F}(${n(x)})`), q: `${FX} = ${expr(k)}. Sans calculatrice, range les quatre images de la <b>plus petite</b> à la <b>plus grande</b>.`,
    aide: { car: `Plus un nombre est loin de 0, plus son carré est grand.`, abs: `|${X}| est la distance à 0.`, cub: `La fonction cube est croissante sur ℝ.`, inv: `Les images des négatifs sont négatives. Sur chaque côté de 0, la fonction décroît.`, rc: `La racine cubique est croissante sur ℝ.` }[k],
    expl: `Dans l'ordre : ${tri.map(x => `${F}(${n(x)})${k === 'inv' ? ' = ' + rat(1, x) : ''}`).join(', ')}.`, verif: () => tri.every((x, i) => !i || REF[k].f(tri[i - 1]) < REF[k].f(x)) }; },
() => { const k = un(['id', 'car', 'cub', 'inv', 'rac', 'rc', 'abs']), s = un([1, -1]), t = un(['>', '<', '≥', '≤']), f = x => s * REF[k].f(x), c = y => isNaN(y) || !isFinite(y) ? false : t === '>' ? y > 0 : t === '<' ? y < 0 : t === '≥' ? y >= 0 : y <= 0, ok = [c(f(-1)), c(f(0)), c(f(1))];
  return { type: 'zones', pts: [0], ok, g: scene(f, {}, pole(k, 0)), fin: scene(f, {}, pole(k, 0)), q: `Voici ${FX} = ${(s < 0 ? '−' : '') + expr(k)}. Colorie les réels ${X} tels que <b>${FX} ${{ '>': '&gt;', '<': '&lt;', '≥': '≥', '≤': '≤' }[t]} 0</b>.`,
    aide: `Regarde les parties de la courbe par rapport à l'axe horizontal, puis traite à part ${X} = 0.`,
    expl: `Solution : ${ensemble([0], ok)}.`, verif: () => ok[0] === c(f(-50)) && ok[2] === c(f(50)) && ok[1] === c(f(0)) }; }
];

/* ---------- 3. Translations et symétries ---------- */
const FAM = ['car', 'abs', 'rac', 'cub', 'inv', 'rc'];
const hk = () => [sauf(-4, 4, 0), sauf(-3, 3, 0)];
const POINT = { car: 'sommet', abs: 'point anguleux', rac: 'point de départ', cub: 'centre de symétrie', rc: 'centre de symétrie', inv: 'centre de symétrie' };
const s3 = [
() => { const k = un(FAM), [h, b] = hk(), a = un([1, -1]), f = gf(k, a, h, b);
  return { ...choix(ecr(k, a, h, b), distincts(ecr(k, a, h, b), mel([ecr(k, a, -h, b), ecr(k, a, h, -b), ecr(k, a, b, h), ecr(k, -a, h, b), ecr(k, a, -h, -b)]), 3)), g: scene(f, {}, pole(k, h)), fin: scene(f, { ...(k === 'inv' ? { av: [h], ah: [b] } : { points: [[h, b]], eclat: [h, b] }) }, pole(k, h)),
    q: `La courbe de ${X} ↦ ${a < 0 ? '−' : ''}${expr(k)} a été déplacée. Quelle est la formule de la nouvelle trajectoire ?`,
    aide: `Repère le nouveau ${POINT[k]}. Un déplacement vers la droite de 2 s'écrit avec ${X} − 2.`,
    expl: `Le ${POINT[k]} est passé de (0 ; 0) à ${pt(h, b)} : ${GX} = ${ecr(k, a, h, b)}.`, verif: () => [h + 1, h + 4].every(x => proche(f(x) - b, a * REF[k].f(x - h))) }; },
() => { const k = un(['car', 'abs', 'rac', 'cub', 'inv', 'rc']), [h, b] = hk();
  return { type: 'cadrans', d: [{ n: '<i>h</i>', min: -5, max: 5, v: 0 }, { n: '<i>k</i>', min: -5, max: 5, v: 0 }], ok: [h, b], live: v => `${GX} = ${ecr(k, 1, v[0], v[1])}`,
    draw: (v, fin) => ({ fantome: fin ? null : { f: gf(k, 1, h, b), ...(k === 'inv' ? { poles: [h] } : {}) }, f: gf(k, 1, v[0], v[1]), ...(k === 'inv' ? { poles: [v[0]] } : {}), ...(fin && k !== 'inv' ? { points: [[h, b]], eclat: [h, b] } : {}) }),
    q: `Règle <i>h</i> et <i>k</i> dans ${GX} = ${F}(${X} − <i>h</i>) + <i>k</i>, avec ${FX} = ${expr(k)}, pour recouvrir la trajectoire en pointillé.`,
    aide: `Cherche où est parti le ${POINT[k]} de la courbe de départ.`, expl: `<i>h</i> = ${n(h)} (horizontalement) et <i>k</i> = ${n(b)} (verticalement).`, verif: () => proche(gf(k, 1, h, b)(h + 1), REF[k].f(1) + b) }; },
() => { const a = ent(-4, 4), b = sauf(-4, 4, 0), [h, v] = hk(), c = ent(0, 3);
  const N = [`${F}(${moins(h)})${sg(v)}`, `−${F}(${X})`, `${F}(−${X})`, `−${F}(${moins(h)})`][c], B = [[a + h, b + v], [a, -b], [-a, b], [a + h, -b]][c];
  if (Math.abs(B[0]) > 8 || Math.abs(B[1]) > 8 || (B[0] === a && B[1] === b) || (!B[0] && !B[1])) return s3[2]();
  return { type: 'cadrans', d: [{ n: X, min: -8, max: 8, v: 0, axe: 'x' }, { n: Y, min: -8, max: 8, v: 0, axe: 'y' }], ok: B, draw: (w, fin) => ({ fen: [-8, 8, -8, 8], points: [[a, b], ...(fin ? [B] : [])], noms: [[a, b, 'P']], viseur: w }),
    q: `Le point <i>P</i>${pt(a, b)} est sur le graphique de ${F}. Place le viseur sur le point qui lui correspond sur le graphique de ${GX} = ${N}.`,
    aide: c === 0 ? `Toute la courbe glisse : ${F}(${moins(h)}) la déplace horizontalement et ${sg(v).trim()} la déplace verticalement.` : c === 1 ? `Un signe − devant ${F} change le signe des ordonnées.` : c === 2 ? `Remplacer ${X} par −${X} change le signe des abscisses.` : `Fais d'abord glisser horizontalement, puis change le signe de l'ordonnée.`,
    expl: `Le point devient ${pt(...B)}.`, verif: () => { const f = x => x === a ? b : NaN, g = [x => f(x - h) + v, x => -f(x), x => f(-x), x => -f(x - h)][c]; return proche(g(B[0]), B[1]); } }; },
() => { const L = [['droite', `${F}(${X} − `, [1, 0]], ['gauche', `${F}(${X} + `, [-1, 0]], ['haut', `${F}(${X}) + `, [0, 1]], ['bas', `${F}(${X}) − `, [0, -1]]], vals = mel([1, 2, 3, 4, 5, 6, 7]), l = mel(L).slice(0, 4);
  const T = (e, i) => e[1] + vals[i] + (e[1].endsWith(`(${X} − `) || e[1].endsWith(`(${X} + `) ? ')' : '');
  return { type: 'bascule', opts: ['droite', 'gauche', 'haut', 'bas'], rows: l.map((e, i) => ({ l: T(e, i), ok: L.indexOf(e) })).map(r => ({ l: r.l, ok: ['droite', 'gauche', 'haut', 'bas'].indexOf(L[r.ok][0]) })), q: `Dans quel sens le graphique de ${F} se déplace-t-il pour donner chacune de ces courbes ?`,
    aide: `Dans la parenthèse, cherche la valeur de ${X} qui « annule » le nombre ajouté.`, expl: `${F}(${X} − <i>h</i>) : vers la droite de <i>h</i> si <i>h</i> &gt; 0. ${FX} + <i>k</i> : vers le haut si <i>k</i> &gt; 0.`,
    verif: () => l.every(e => { const [u, v] = e[2], g = x => (x - u) ** 2 + v; return g(u) === v && ['droite', 'gauche', 'haut', 'bas'][u ? (u > 0 ? 0 : 1) : (v > 0 ? 2 : 3)] === e[0]; }) }; },
() => { const k = un(['car', 'abs', 'rac', 'rc', 'cub']), h = un([1, 2, 3]), L = mel([[1, h, 0], [1, -h, 0], [1, 0, h], [1, 0, -h], [-1, 0, 0]]).slice(0, 3);
  return { type: 'paires', L: L.map(([a, u, v]) => ecr(k, a, u, v)), R: L.map(([a, u, v]) => vig(gf(k, a, u, v), 4)), q: `Trois fois la même forme, mais déplacée. Relie chaque formule à son graphique.`,
    aide: `Suis le ${POINT[k]} : où se trouve-t-il dans chaque cas ?`, expl: `${X} − ${h} : vers la droite. ${X} + ${h} : vers la gauche. Nombre ajouté après : haut ou bas. Signe − devant : symétrie d'axe Ox.`,
    verif: () => new Set(L.map(([a, u, v]) => [-2, 0, 3, 5].map(x => String(gf(k, a, u, v)(x))).join())).size === 3 }; },
() => { const [h, b] = [sauf(-5, 5, 0), sauf(-5, 5, 0)]; if (Math.abs(h) === Math.abs(b)) return s3[5](); const L = mel(['car', 'abs', 'rac', 'cub', 'rc']).slice(0, 3), a = un([1, -1]), Q = mel([[h, b], [-h, b], [b, h], [h, -b]]).slice(0, 3);
  return { type: 'paires', L: L.map((k, i) => ecr(k, a, ...Q[i])), R: Q.map(p => pt(...p)), q: `Relie chaque formule à son point remarquable.`,
    aide: `Pour chaque formule, cherche la valeur de ${X} qui annule ce qui est « sous la fonction », puis calcule son image.`, expl: L.map((k, i) => `${ecr(k, a, ...Q[i])} : ${pt(...Q[i])}`).join(' ; ') + '.', verif: () => L.every((k, i) => proche(gf(k, a, ...Q[i])(Q[i][0]), Q[i][1])) && new Set(Q.map(String)).size === 3 }; },
() => { const k = un(['car', 'abs', 'rac']), [h, b] = hk(), a = un([1, -1]), f = gf(k, a, h, b), up = a > 0;
  const V = [[`le domaine de ${G} est ${k === 'rac' ? `[${n(h)} ; ${PI}[` : 'ℝ'}`, true], [`le domaine de ${G} est ${k === 'rac' ? `[${n(-h)} ; ${PI}[` : `ℝ \\ {${n(h)}}`}`, false], [`l'ensemble image est ${up ? `[${n(b)} ; ${PI}[` : `]${MI} ; ${n(b)}]`}`, true], [`l'ensemble image est ${up ? `[${n(-b)} ; ${PI}[` : `]${MI} ; ${n(-b)}]`}`, false],
    [`${G} a un ${up ? 'minimum' : 'maximum'} en ${X} = ${n(h)}`, true], [`${G} a un ${up ? 'maximum' : 'minimum'} en ${X} = ${n(h)}`, false], [`${G} a un ${up ? 'minimum' : 'maximum'} en ${X} = ${n(-h)}`, false], k === 'rac' ? [`${G} est ${up ? 'croissante' : 'décroissante'} sur son domaine`, true] : [`le graphique a pour axe de symétrie ${X} = ${n(h)}`, true]];
  let l; do l = mel(V).slice(0, 5); while (!l.some(e => e[1]) || l.every(e => e[1]));
  return { ...multi(l), q: `Coche tout ce qui est vrai pour${bloc(`${GX} = ${ecr(k, a, h, b)}`)}`, aide: `Dessine la courbe de départ, puis déplace son ${POINT[k]}.`,
    expl: `${POINT[k]} ${pt(h, b)}, courbe ${up ? 'au-dessus' : 'en dessous'} de ce point.`, fin: scene(f, { points: [[h, b]], eclat: [h, b] }), verif: () => proche(f(h), b) && (up ? f(h + 2) > b : f(h + 2) < b) }; },
() => { const h = ent(-4, 1), b = ent(-3, 2), m = ent(4, 7), c = h + m * m, f = gf('rac', 1, h, b), r = m + b;
  return { type: 'nombre', avant: `${G}(${n(c)}) =`, ok: [r, 1], g: scene(f, { fen: [-6, 8, -5, 6], points: [[h, b], [h + 4, b + 2]] }), fin: scene(f, { fen: [-6, 8, -5, 6], points: [[h, b], [h + 4, b + 2]], eclat: [h, b] }),
    q: `Cette courbe vient de ${X} ↦ ${rac(X)} par des translations. La fusée continue hors de l'écran : que vaut ${G}(${n(c)}) ?`,
    aide: `Lis le point de départ, écris ${GX} = ${rac(`${X} − <i>h</i>`)} + <i>k</i>, puis calcule.`, expl: `${GX} = ${ecr('rac', 1, h, b)}, donc ${G}(${n(c)}) = ${rac(n(c - h))}${b ? sg(b) : ''} = ${n(r)}.`, verif: () => proche(f(c), r) && proche(f(h + 4), b + 2) }; },
() => { const k = un(['car', 'abs', 'rac', 'cub']), v = ent(1, 5), h = ent(1, 4), c = ent(0, 3), dir = un(['droite', 'gauche']), H = dir === 'droite' ? h : -h;
  const S = [`une symétrie d'axe <i>Ox</i>, puis une translation de ${v} vers le haut`, `une translation de ${v} vers le haut, puis une symétrie d'axe <i>Ox</i>`, `une translation de ${h} vers la ${dir}, puis une symétrie d'axe <i>Ox</i>`, `une translation de ${h} vers la ${dir}, puis de ${v} vers le bas`][c];
  const R = [ecr(k, -1, 0, v), ecr(k, -1, 0, -v), ecr(k, -1, H, 0), ecr(k, 1, H, -v)][c];
  const autres = c < 2 ? [ecr(k, -1, 0, v), ecr(k, -1, 0, -v), ecr(k, 1, 0, -v), ecr(k, -1, v, 0)] : [ecr(k, -1, H, 0), ecr(k, -1, -H, 0), ecr(k, 1, H, -v), ecr(k, 1, -H, -v), ecr(k, 1, H, v)];
  return { ...choix(R, distincts(R, mel(autres), 3)), q: `On part de ${FX} = ${expr(k)}. On applique ${S}. Quelle est la formule obtenue ?`,
    aide: `Applique les transformations une à une, dans l'ordre : la symétrie d'axe <i>Ox</i> change le signe de <b>tout</b> ce qui est déjà écrit.`, expl: `On obtient ${R}.`,
    verif: () => { const f = REF[k].f, g = [x => -f(x) + v, x => -(f(x) + v), x => -f(x - H), x => f(x - H) - v][c], g2 = [gf(k, -1, 0, v), gf(k, -1, 0, -v), gf(k, -1, H, 0), gf(k, 1, H, -v)][c]; return [6, 9].every(x => proche(g(x), g2(x))); } }; },
() => { const k = un(['rac', 'rac', 'inv']), h = sauf(-7, 7, 0), b = sauf(-5, 5, 0), s = k === 'rac' && Math.random() < .5 ? -1 : 1;
  const g = k === 'inv' ? `${fr(1, moins(h))}${sg(b)}` : s > 0 ? `${rac(moins(h))}${sg(b)}` : `${rac(`${n(h)} − ${X}`)}${sg(b)}`;
  const ok = k === 'inv' ? [true, false, true] : s > 0 ? [false, true, true] : [true, true, false];
  return { type: 'zones', pts: [h], ok, q: `Colorie le <b>domaine</b> de la fonction.${bloc(`${GX} = ${g}`)}`, aide: k === 'inv' ? `Quelle valeur de ${X} annule le dénominateur ?` : `Ce qui est sous la racine carrée doit être positif ou nul.`,
    expl: `dom ${G} = ${ensemble([h], ok)}.`, verif: () => [h - 1, h, h + 1].every((x, i) => ok[i] === isFinite(k === 'inv' ? 1 / (x - h) : Math.sqrt(s * (x - h)))) }; }
];

/* ---------- 4. Affinités et formules ---------- */
const s4 = [
() => { const k = un(['car', 'abs', 'rac']), a = un([-2, -1, -.5, .5, 2]), h = sauf(-3, 3, 0), b = ent(-3, 3);
  return { type: 'cadrans', d: [{ n: '<i>a</i>', vals: [-2, -1, -.5, .5, 1, 2], v: 1 }, { n: '<i>h</i>', min: -5, max: 5, v: 0 }, { n: '<i>k</i>', min: -5, max: 5, v: b ? 0 : 1 }], ok: [a, h, b], live: v => `${GX} = ${ecr(k, ...v)}`,
    draw: (v, fin) => ({ fantome: fin ? null : { f: sur(gf(k, a, h, b)) }, f: gf(k, ...[k, ...v].slice(1)), ...(fin ? { points: [[h, b]], eclat: [h, b] } : {}) }),
    q: `Règle ${GX} = <i>a</i> ${F}(${X} − <i>h</i>) + <i>k</i>, avec ${FX} = ${expr(k)}, pour recouvrir la trajectoire en pointillé.`,
    aide: `Place le ${POINT[k]} avec <i>h</i> et <i>k</i>. Puis avance de 1 (ou de 4) et regarde de combien la courbe monte ou descend.`, expl: `${POINT[k]} ${pt(h, b)} et <i>a</i> = ${n(a)} : ${GX} = ${ecr(k, a, h, b)}.`, verif: () => proche(gf(k, a, h, b)(h + 1) - b, a) }; },
() => { const m = un([2, 3, 4]), a = m * sauf(-3, 3, 0), b = m * sauf(-3, 3, 0), c = ent(0, 3);
  const N = [`${m}${F}(${X})`, `${F}(${m}${X})`, `${F}(${X})/${m}`, `${F}(${fr(X, m)})`][c], B = [[a, m * b], [a / m, b], [a, b / m], [m * a, b]][c];
  const bon = pt(B[0], B[1]);
  if (Math.abs(B[0]) <= 36 && Math.abs(B[1]) <= 36 && Number.isInteger(B[0]) && Number.isInteger(B[1])) return { type: 'cadrans', libre: true, d: [{ n: X, min: -36, max: 36, v: 0 }, { n: '<i>y</i>', min: -36, max: 36, v: 0 }], ok: B,
    q: `Le point ${pt(a, b)} est sur le graphique de ${F}. Règle les coordonnées du point qui lui correspond sur le graphique de ${GX} = ${N}.`, aide: c === 1 || c === 3 ? `Cherche pour quelle valeur de ${X} on retrouve ${F}(${n(a)}).` : `Calcule ${G}(${n(a)}) à partir de ${F}(${n(a)}) = ${n(b)}.`,
    expl: `${G}(${n(B[0])}) = ${n(B[1])} : le point est ${bon}.`, verif: () => { const f = x => Math.abs(x - a) < 1e-9 ? b : NaN, g = [x => m * f(x), x => f(m * x), x => f(x) / m, x => f(x / m)][c]; return proche(g(B[0]), B[1]); } };
  const C = [[a, m * b], [a / m, b], [a, b / m], [m * a, b], [m * a, m * b], [a, b + m]].map(p => pt(arr(p[0], 3), arr(p[1], 3)));
  return { ...choix(bon, distincts(bon, mel(C), 3)), q: `Le point ${pt(a, b)} est sur le graphique de ${F}. Quel point est alors sur le graphique de ${GX} = ${N} ?`,
    aide: c === 1 || c === 3 ? `Cherche pour quelle valeur de ${X} on retrouve ${F}(${n(a)}).` : `Calcule ${G}(${n(a)}) à partir de ${F}(${n(a)}) = ${n(b)}.`,
    expl: `${G}(${n(B[0])}) = ${n(B[1])} : le point est ${bon}.`, verif: () => { const f = x => Math.abs(x - a) < 1e-9 ? b : NaN, g = [x => m * f(x), x => f(m * x), x => f(x) / m, x => f(x / m)][c]; return proche(g(B[0]), B[1]); } }; },
() => { const k = un(['car', 'abs', 'rac', 'cub', 'inv']), a = sauf(-4, 4, 0), h = sauf(-4, 4, 0), b = ent(-5, 5), d = k === 'rac' ? un([1, 4, 9]) : k === 'inv' ? un([1, -1, 2, -2]) : un([1, 2, -1, -2]), x0 = h + (k === 'inv' && Math.abs(d) === 2 ? d / 2 : d), y0 = gf(k, a, h, b)(x0);
  return { type: 'nombre', avant: '<i>a</i> =', ok: [a, 1], q: `Une trajectoire a pour formule${bloc(`${GX} = <i>a</i> ${k === 'car' ? dec(h) + S2 : k === 'cub' ? dec(h) + S3 : k === 'inv' ? '· ' + fr(1, moins(h)) : REF[k].e(moins(h))}${b ? sg(b) : ''}`)}Elle passe par ${pt(x0, arr(y0, 3))}. Que vaut <i>a</i> ?`,
    aide: `Remplace ${X} par ${n(x0)} et ${GX} par ${n(arr(y0, 3))}, puis isole <i>a</i>.`, expl: `${n(arr(y0, 3))} = <i>a</i> · ${par(arr(REF[k].f(x0 - h), 3))}${b ? sg(b) : ''}, donc <i>a</i> = ${n(a)}.`, verif: () => proche((y0 - b) / REF[k].f(x0 - h), a) }; },
() => { const k = un(['car', 'abs', 'rac']), a = un([-2, -.5, .5, 2]), h = sauf(-3, 3, 0), b = ent(-3, 3), f = gf(k, a, h, b);
  return { ...choix(ecr(k, a, h, b), distincts(ecr(k, a, h, b), mel([ecr(k, -a, h, b), ecr(k, 1 / a, h, b), ecr(k, a, -h, b), ecr(k, Math.sign(a), h, b), ecr(k, a, h, -b)]), 3)), g: scene(f, {}), fin: scene(f, { points: [[h, b]], eclat: [h, b] }),
    q: `Quelle formule correspond à cette trajectoire ?`, aide: `Lis le ${POINT[k]}, puis avance de 1 unité (ou de 4) : la variation donne le coefficient.`,
    expl: `${POINT[k]} ${pt(h, b)} ; en avançant de 1, on ${a > 0 ? 'monte' : 'descend'} de ${n(Math.abs(a))} : ${GX} = ${ecr(k, a, h, b)}.`, verif: () => proche(f(h + 4) - f(h), a * REF[k].f(4)) }; },
() => { const m = un([2, 3, 4, 5]), O_ = [`ordonnées × ${m}`, `ordonnées ÷ ${m}`, `abscisses × ${m}`, `abscisses ÷ ${m}`];
  const l = mel([[`${m} ${FX}`, 0], [`${fr(1, m)} ${FX}`, 1], [`${F}(${fr(X, m)})`, 2], [`${F}(${m}${X})`, 3], [`${fr(FX, m)}`, 1]]).slice(0, 3);
  return { type: 'bascule', opts: O_, rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Qu'arrive-t-il aux points du graphique de ${F} pour obtenir chacune de ces courbes ?`,
    aide: `Ce qui est <b>dehors</b> agit sur les ordonnées. Ce qui est <b>dans</b> la parenthèse agit sur les abscisses, à l'envers.`, expl: `${m}${FX} : ordonnées × ${m}. ${F}(${m}${X}) : abscisses ÷ ${m}.`,
    verif: () => { const f = x => x === 12 * 5 ? 60 : NaN; return f(m * (60 / m)) === 60 && l.length === 3; } }; },
() => { const m = un([2, 3, 4, 5]), q = m * m;
  const V = [[`(${m}${X})${S2} = ${q}${X}${S2}`, true], [`(${m}${X})${S2} = ${m}${X}${S2}`, false], [`${rac(q + X)} = ${m}${rac(X)}`, true], [`${rac(q + X)} = ${q}${rac(X)}`, false], [`|−${m}${X}| = ${m}|${X}|`, true], [`|−${m}${X}| = −${m}|${X}|`, false], [`(${m}${X})${S3} = ${m ** 3}${X}${S3}`, true], [`(${m}${X})${S3} = ${m}${X}${S3}`, false], [`(−${X})${S2} = ${X}${S2}`, true], [`(−${X})${S3} = ${X}${S3}`, false], [`${rac(X + ' + ' + q)} = ${rac(X)} + ${m}`, false], [`${fr(1, m + X)} = ${fr(1, m)} · ${fr(1, X)}`, true], [`${fr(1, m + X)} = ${m} · ${fr(1, X)}`, false]];
  let l; do l = mel(V).slice(0, 5); while (l.filter(e => e[1]).length < 2 || l.every(e => e[1]));
  return { ...multi(l), q: `Un artificier simplifie ses formules (pour les ${X} permis). Coche les égalités <b>toujours vraies</b>.`, aide: `Teste avec une valeur, par exemple ${X} = 1 ou ${X} = 4.`,
    expl: `Une puissance ou une racine s'applique à chaque facteur d'un produit, mais pas à une somme.`, verif: () => (m * 2) ** 2 === q * 4 && Math.sqrt(q * 4) === m * 2 && Math.sqrt(4 + q) !== 2 + m }; },
() => { const h = sauf(-5, 5, 0), b = sauf(-5, 5, 0, h, -h), a = un([2, 3, -2]);
  const P = [['car', `sommet ${pt(h, b)}`], ['rac', `point de départ ${pt(h, b)}`], ['inv', `asymptotes ${X} = ${n(h)} et ${Y} = ${n(b)}`], ['cub', `point d'inflexion ${pt(h, b)}`], ['abs', `point anguleux en ${pt(h, b)}`]];
  const l = mel(P).slice(0, 4);
  return { type: 'paires', L: l.map(e => ecr(e[0], a, h, b)), R: l.map(e => e[1]), q: `Relie chaque formule à sa caractéristique graphique.`, aide: `Reconnais d'abord la famille : parabole, demi-parabole, hyperbole, courbe en S ou V.`,
    expl: `Carré : sommet. Racine carrée : point de départ. Inverse : deux asymptotes. Cube : inflexion. Valeur absolue : pointe.`, verif: () => new Set(l.map(e => e[0])).size === 4 }; },
() => { const h = sauf(-3, 3, 0), b = sauf(-3, 3, 0), a = un([-4, -3, -2, 2, 3, 4]), f = x => a / (x - h) + b;
  return { type: 'nombre', avant: '<i>a</i> =', ok: [a, 1], g: { f, poles: [h], fen: [-8, 8, -8, 8], av: [h], ah: [b], points: [[h + 1, b + a]] }, q: `La trajectoire est une hyperbole ${GX} = ${fr('<i>a</i>', `${X} − <i>h</i>`)} + <i>k</i>. Ses asymptotes sont en pointillé. Trouve <i>a</i>.`,
    aide: `Lis <i>h</i> et <i>k</i> sur les asymptotes, puis remplace avec les coordonnées du point marqué.`, expl: `<i>h</i> = ${n(h)}, <i>k</i> = ${n(b)}. Le point ${pt(h + 1, b + a)} donne ${n(b + a)} = <i>a</i>${sg(b)}, donc <i>a</i> = ${n(a)}.`,
    verif: () => proche(f(h + 1), b + a) && Math.abs(b + a) <= 8 }; },
() => { const k = un(['car', 'abs', 'inv']), a = sauf(-3, 3, 0), h = sauf(-5, 5, 0), b = sauf(-4, 4, 0), f = gf(k, a, h, b), sens = x => f(x + .1) > f(x) ? '↗' : '↘';
  const mid = k === 'inv' ? '∄' : a > 0 ? 'min' : 'max', ok = [sens(h - 2), mid, sens(h + 2)];
  return { type: 'tableau', tete: [X, '', n(h), ''], lignes: [{ l: GX, c: [null, null, null] }], opts: ['↗', '↘', 'min', 'max', '∄'], ok, q: `Complète le tableau de variations de${bloc(`${GX} = ${ecr(k, a, h, b)}`)}`,
    aide: `Pars de la courbe de ${expr(k)}. Un coefficient négatif la retourne.`, expl: `${k === 'inv' ? `La fonction n'est pas définie en ${n(h)}. ` : `Il y a un ${mid === 'min' ? 'minimum' : 'maximum'} en ${X} = ${n(h)}. `}<i>a</i> = ${n(a)} ${a > 0 ? '&gt; 0' : '&lt; 0'}.`, fin: scene(f, {}, pole(k, h)), verif: () => sens(h - 6) === ok[0] && sens(h + 6) === ok[2] }; },
() => { const k = un(['car', 'abs', 'rac']), m = un([2, 3, 4, 5]), h = ent(1, 6), b = ent(1, 6), sym = Math.random() < .5, sh = un([1, -1]), sb = un([1, -1]), e = ent(0, 3);
  const vrai = [sym ? `symétrie d'axe <i>Ox</i>` : `aucune symétrie`, `ordonnées × ${m}`, `translation de ${h} vers la ${sh > 0 ? 'droite' : 'gauche'}`, `translation de ${b} vers le ${sb > 0 ? 'haut' : 'bas'}`];
  const faux = [sym ? `aucune symétrie` : `symétrie d'axe <i>Ox</i>`, `ordonnées ÷ ${m}`, `translation de ${h} vers la ${sh > 0 ? 'gauche' : 'droite'}`, `translation de ${b} vers le ${sb > 0 ? 'bas' : 'haut'}`];
  const L = vrai.map((v, i) => `${['Symétrie', 'Étirement', 'Glissement horizontal', 'Glissement vertical'][i]} : ${i === e ? faux[i] : v}`);
  return { type: 'choix', opts: L, ok: e, q: `Fiche d'un apprenti pour passer de ${X} ↦ ${expr(k)} à${bloc(`${GX} = ${ecr(k, (sym ? -1 : 1) * m, sh * h, sb * b)}`)}Quelle ligne est <b>fausse</b> ?`,
    aide: `Compare chaque ligne avec un élément de la formule : le signe devant, le coefficient, ce qui est avec ${X}, le terme ajouté.`, expl: `La bonne ligne est : ${vrai[e]}.`,
    verif: () => { const g = gf(k, (sym ? -1 : 1) * m, sh * h, sb * b); return proche(g(sh * h + 1), (sym ? -m : m) + sb * b) && L[e].endsWith(faux[e]); } }; }
];

/* ---------- 5. Équations et zéros ---------- */
const sol = l => l.length ? `{${[...l].sort((a, b) => a - b).map(n).join(' ; ')}}` : '∅';
const s5 = [
() => { const h = sauf(-6, 6, 0), c = ent(2, 7), a = un([2, 3, 4, -2]), k = -a * c * c, bons = [h - c, h + c];
  const faux = mel([...new Set([-h - c, -h + c, h - c * c, h + c * c, c, -c])].filter(v => !bons.includes(v))).slice(0, 3);
  return { ...multi([...bons.map(v => [n(v), true]), ...faux.map(v => [n(v), false])]), q: `Coche tous les <b>zéros</b> de${bloc(`${GX} = ${ecr('car', a, h, k)}`)}`, aide: `Isole d'abord le carré, sans développer. Un nombre positif a deux racines carrées.`,
    expl: `${dec(h)}${S2} = ${c * c}, donc ${moins(h)} = ±${c} : ${X} = ${n(h - c)} ou ${X} = ${n(h + c)}.`, verif: () => bons.every(v => gf('car', a, h, k)(v) === 0) && faux.every(v => gf('car', a, h, k)(v) !== 0) }; },
() => { const h = sauf(-5, 5, 0), c = ent(1, 5), a = un([1, 2, 3, -1, -2]), b = ent(-6, 6), r = a * c + b;
  return { type: 'cadrans', libre: true, d: [{ n: `${X}<sub>1</sub>`, min: -10, max: 10, v: 0 }, { n: `${X}<sub>2</sub>`, min: -10, max: 10, v: 0 }], ok: [h - c, h + c], live: v => `${G}(${n(v[0])}) = ${n(a * Math.abs(v[0] - h) + b)} et ${G}(${n(v[1])}) = ${n(a * Math.abs(v[1] - h) + b)}`,
    q: `Trouve les deux solutions de${bloc(`${ecr('abs', a, h, b)} = ${n(r)}`)}`, aide: `Isole la valeur absolue. |<i>u</i>| = <i>c</i> (avec <i>c</i> &gt; 0) donne <i>u</i> = <i>c</i> ou <i>u</i> = −<i>c</i>.`,
    expl: `|${moins(h)}| = ${c}, donc ${X} = ${n(h - c)} ou ${X} = ${n(h + c)}.`, verif: () => [h - c, h + c].every(x => a * Math.abs(x - h) + b === r) }; },
() => { const h = sauf(-9, 9, 0), m = ent(2, 7), a = un([1, 2, 3, -1, -2]), b = sauf(-8, 8, 0), r = a * m + b, x = h + m * m;
  return { type: 'nombre', avant: `${X} =`, ok: [x, 1], q: `Résous :${bloc(`${ecr('rac', a, h, b)} = ${n(r)}`)}`, aide: `Isole d'abord la racine carrée, puis élève au carré les deux membres.`,
    expl: `${rac(moins(h))} = ${m}, donc ${moins(h)} = ${m * m} et ${X} = ${n(x)}.`, verif: () => proche(gf('rac', a, h, b)(x), r) }; },
() => { const h = sauf(-5, 5, 0), b = sauf(-4, 4, 0), q = un([2, 3, 4, 5, -2, -4]), a = sauf(-12, 12, 0), r = b + q; const x = arr(h + a / q, 6); if (!Number.isInteger(a * 100 / q)) return s5[3]();
  return { type: 'nombre', avant: `${X} =`, ok: [h * q + a, q], q: `Résous (une fraction est acceptée) :${bloc(`${ecr('inv', a, h, b)} = ${n(r)}`)}`, aide: `Isole la fraction, puis utilise : ${fr('<i>a</i>', '<i>u</i>')} = <i>c</i> ⇔ <i>u</i> = ${fr('<i>a</i>', '<i>c</i>')}.`,
    expl: `${fr(n(a), moins(h))} = ${n(q)}, donc ${moins(h)} = ${rat(a, q)} et ${X} = ${rat(h * q + a, q)}.`, verif: () => proche(a / (x - h) + b, r) }; },
() => { const h = sauf(-6, 6, 0), m = sauf(-4, 4, 0), t = un(['cub', 'rc']), a = un([1, 2, -1]), b = sauf(-7, 7, 0);
  const x = t === 'cub' ? h + m : h + m ** 3, r = a * m ** (t === 'cub' ? 3 : 1) + b;
  return { type: 'nombre', avant: `${X} =`, ok: [x, 1], q: `Résous :${bloc(`${ecr(t, a, h, b)} = ${n(r)}`)}`, aide: t === 'cub' ? `Isole le cube. Tout réel a une seule racine cubique, même s'il est négatif.` : `Isole la racine cubique, puis élève les deux membres au cube.`,
    expl: t === 'cub' ? `${dec(h)}${S3} = ${n(m ** 3)}, donc ${moins(h)} = ${n(m)} et ${X} = ${n(x)}.` : `${R3(moins(h))} = ${n(m)}, donc ${moins(h)} = ${n(m ** 3)} et ${X} = ${n(x)}.`, verif: () => proche(gf(t, a, h, b)(x), r) }; },
() => { const h = sauf(-5, 5, 0), c = ent(1, 8);
  const P = [[`${dec(h)}${S2} = ${c}`, 2], [`${dec(h)}${S2} = −${c}`, 0], [`|${moins(h)}| = 0`, 1], [`|${moins(h)}| = −${c}`, 0], [`|${moins(h)}| = ${c}`, 2], [`${rac(moins(h))} = −${c}`, 0], [`${rac(moins(h))} = ${c}`, 1], [`${dec(h)}${S3} = −${c}`, 1], [`${fr(1, moins(h))} = 0`, 0], [`${R3(moins(h))} = −${c}`, 1], [`${dec(h)}${S2} + ${c} = 0`, 0], [`${dec(h)}${S2} − ${c} = 0`, 2]];
  let l; do l = mel(P).slice(0, 4); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['0', '1', '2'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Sans résoudre, combien de solutions réelles a chaque équation ?`, aide: `Imagine la courbe de la fonction et une droite horizontale à la hauteur du second membre.`,
    expl: `Un carré, une valeur absolue ou une racine carrée ne sont jamais négatifs. L'inverse n'est jamais nul. Cube et racine cubique prennent chaque valeur une seule fois.`,
    verif: () => new Set(l.map(e => e[0])).size === 4 }; },
() => { const h = sauf(-9, 9, 0), m = ent(2, 6), a = un([2, 3, 4, 5]), b = sauf(-9, 9, 0), r = a * m + b;
  return { type: 'ordre', lignes: [`${ecr('rac', a, h, b)} = ${n(r)}`, `${a}${rac(moins(h))} = ${n(a * m)}`, `${rac(moins(h))} = ${m}`, `${moins(h)} = ${m * m}`, `S = {${n(h + m * m)}}`], q: `Remets la résolution dans l'ordre.`, aide: `On enlève les opérations autour de ${X} une par une, en commençant par la dernière effectuée.`,
    expl: `On annule ${sg(b).trim()}, puis le facteur ${a}, puis la racine carrée, puis ${sg(-h).trim()}.`, verif: () => proche(a * Math.sqrt(m * m) + b, r) }; },
() => { const h = sauf(-6, 6, 0), c = ent(2, 5), a = un([2, 3, 4]), b = -a * c * c, k = ent(1, 3);
  const L = [`${a}${dec(h)}${S2} = ${n(-b)}`, `${dec(h)}${S2} = ${n(k === 1 ? -b - a : -b / a)}`, ``, ``];
  const v = k === 1 ? -b - a : c * c;
  if (k === 1) { L[2] = `${moins(h)} = ±${rac(v)}`; L[3] = `S = {${n(h)} ± ${rac(v)}}`; }
  else { L[2] = k === 2 ? `${moins(h)} = ${c}` : `${moins(h)} = ±${c}`; L[3] = k === 2 ? `S = {${n(h + c)}}` : `S = {${n(-h - c)} ; ${n(-h + c)}}`; }
  return { type: 'choix', opts: L, ok: k, q: `Un apprenti cherche les zéros de ${ecr('car', a, h, b)}. À quelle ligne apparait sa <b>première</b> erreur ?`,
    aide: `Refais toi-même chaque passage : division, racines, puis isolement de ${X}.`, expl: k === 1 ? `On <b>divise</b> les deux membres par ${a} : ${dec(h)}${S2} = ${c * c}.` : k === 2 ? `Il oublie la solution négative : ${moins(h)} = ±${c}.` : `On ajoute ${n(h)} aux deux membres : ${X} = ${n(h - c)} ou ${n(h + c)}.`,
    verif: () => gf('car', a, h, b)(h + c) === 0 && gf('car', a, h, b)(h - c) === 0 && (k !== 3 || [-h - c, -h + c].some(x => gf('car', a, h, b)(x) !== 0)) && (k !== 1 || v !== c * c) }; },
() => { const h = sauf(-7, 7, 0), c = ent(1, 6), s = un(['≤', '&lt;', '≥', '&gt;']), ded = s === '≤' || s === '&lt;', inc = s === '≤' || s === '≥', ok = [!ded, inc, ded, inc, !ded];
  return { type: 'zones', pts: [h - c, h + c], ok, q: `Colorie les réels qui vérifient${bloc(`|${moins(h)}| ${s} ${c}`)}`, aide: `|${moins(h)}| est la distance entre ${X} et ${n(h)}.`,
    expl: `On garde les réels dont la distance à ${n(h)} est ${ded ? (inc ? 'au plus' : 'inférieure à') : (inc ? 'au moins' : 'supérieure à')} ${c}${inc ? '' : ' (bornes exclues)'} : ${ensemble([h - c, h + c], ok)}.`,
    verif: () => [h - c - 1, h - c, h, h + c, h + c + 1].every((x, i) => ok[i] === (s === '≤' ? Math.abs(x - h) <= c : s === '&lt;' ? Math.abs(x - h) < c : s === '≥' ? Math.abs(x - h) >= c : Math.abs(x - h) > c)) }; },
() => { const h = sauf(-5, 5, 0), c = ent(2, 4);
  const P = [[`${dec(h)}${S2} = ${c * c}`, [h - c, h + c], x => (x - h) ** 2 - c * c], [`${dec(h)}${S3} = ${c ** 3}`, [h + c], x => (x - h) ** 3 - c ** 3], [`${rac(moins(h))} = ${c}`, [h + c * c], x => Math.sqrt(x - h) - c], [`|${moins(h)}| = −${c}`, [], x => Math.abs(x - h) + c], [`${fr(c, moins(h))} = 1`, [h + c], x => c / (x - h) - 1], [`|${moins(-h)}| = ${c}`, [-h - c, -h + c], x => Math.abs(x + h) - c], [`${R3(moins(h))} = ${c}`, [h + c ** 3], x => Math.cbrt(x - h) - c]];
  let l; do l = mel(P).slice(0, 3); while (new Set(l.map(e => sol(e[1]))).size < 3);
  return { type: 'paires', L: l.map(e => e[0]), R: l.map(e => `S = ${sol(e[1])}`), q: `Relie chaque équation à son ensemble de solutions.`, aide: `Applique l'opération réciproque : racines carrées, racine cubique, carré, cube…`,
    expl: l.map(e => `${e[0]} : S = ${sol(e[1])}`).join(' ; ') + '.', verif: () => l.every(([, s, f]) => s.every(x => Math.abs(f(x)) < 1e-9)) }; }
];

/* ---------- 6. Modéliser ---------- */
const NOMS = ['Mèche', 'Aya', 'Noah', 'Lina', 'Sacha', 'Yanis', 'Elise', 'Malik'];
const s6 = [
() => { const P = un([120, 180, 240, 360, 480, 600]), d = un([4, 5, 6, 8, 10, 12].filter(v => P % v === 0)), m = un([2, 3, 4].filter(v => P % (d + v) === 0).concat(0));
  if (!m) return s6[0](); const a = P / d, b = P / (d + m);
  return { type: 'nombre', apres: '€', ok: [a - b, 1], q: `Le spectacle coute ${P} €, partagés à parts égales entre <i>n</i> organisateurs. Au départ ils sont ${d}, puis ${m} autres les rejoignent. De combien la part de chacun <b>diminue</b>-t-elle ?`,
    aide: `La part est <i>p</i>(<i>n</i>) = ${fr(P, '<i>n</i>')}. Calcule-la avant et après.`, expl: `<i>p</i>(${d}) − <i>p</i>(${d + m}) = ${a} − ${b} = ${a - b} €.`, verif: () => (a - b) * d * (d + m) === P * m }; },
() => { const t = ent(2, 6), H = 5 * t * t, p = un(NOMS), c = un([1, 4]), H2 = H * c, t2 = t * (c === 4 ? 2 : 1);
  return { type: 'nombre', apres: 's', ok: [t2, 1], q: `${p} lâche un lest depuis une nacelle. La distance de chute (en m) après <i>t</i> secondes est <i>d</i>(<i>t</i>) = 5<i>t</i>${S2}. ${c === 1 ? `La nacelle est à ${H2} m du sol.` : `La nacelle est à ${H2} m du sol, soit 4 fois plus haut que la précédente (${H} m).`} Après combien de temps le lest touche-t-il le sol ?`,
    aide: `Résous 5<i>t</i>${S2} = ${H2}, avec <i>t</i> positif.`, expl: `<i>t</i>${S2} = ${H2 / 5}, donc <i>t</i> = ${t2} s. La solution négative n'a pas de sens ici.`, verif: () => 5 * t2 * t2 === H2 }; },
() => { const P = [[`la part de chacun quand <i>n</i> amis partagent une facture`, 1], [`le côté d'une bâche carrée selon son aire`, 2], [`l'aire d'un disque de lumière selon son rayon`, 0], [`la masse d'une boule pleine de poudre compactée selon son rayon`, 3], [`la durée d'un trajet de 60 km selon la vitesse`, 1], [`la distance de chute d'un objet selon le temps`, 0], [`le volume d'une caisse cubique selon son arête`, 3], [`le rayon d'une cible ronde selon son aire`, 2], [`le nombre de fusées par caisse quand on répartit 200 fusées dans <i>n</i> caisses`, 1], [`l'aire d'une bâche carrée selon son côté`, 0]];
  let l; do l = mel(P).slice(0, 3); while (new Set(l.map(e => e[1])).size < 2);
  return { type: 'bascule', opts: ['carré', 'inverse', 'racine', 'cube'], rows: l.map(e => ({ l: e[0], ok: e[1] })), q: `Quelle famille de fonctions (à un facteur près) modélise chaque situation ? (« racine » : racine carrée)`,
    aide: `Imagine qu'on double la première grandeur : l'autre est-elle divisée par 2, multipliée par 4, par 8 ?`, expl: `Aire → carré ; volume et masse → cube ; partage et vitesse → inverse ; côté ou rayon à partir d'une aire → racine carrée.`,
    verif: () => l.every(e => e[1] >= 0 && e[1] <= 3) }; },
() => { const h = 5 * ent(3, 8), c = un([2, 3, 4, 5]), ok = [false, true, true, true, false];
  return { type: 'zones', pts: [h - c, h + c], ok, q: `Le tir doit partir à 22 h ${h}. Il est accepté si l'écart |<i>t</i> − ${h}| (en minutes après 22 h) est de ${c} minutes au plus. Colorie les instants <i>t</i> acceptés.`,
    aide: `L'écart est la distance entre <i>t</i> et ${h}.`, expl: `|<i>t</i> − ${h}| ≤ ${c} : <i>t</i> ∈ [${h - c} ; ${h + c}].`, verif: () => [h - c - 1, h - c, h, h + c, h + c + 1].every((t, i) => ok[i] === (Math.abs(t - h) <= c)) }; },
() => { const h = sauf(-3, 3, 0), a = un([-2, -1, -.5]), b = ent(2, 5), f = x => a * Math.abs(x - h) + b;
  return { type: 'cadrans', d: [{ n: '<i>a</i>', vals: [-2, -1, -.5, .5, 1, 2], v: 1 }, { n: '<i>h</i>', min: -5, max: 5, v: 0 }, { n: '<i>k</i>', min: -5, max: 6, v: 0 }], ok: [a, h, b], live: v => `${Y} = ${ecr('abs', ...v)}`,
    draw: (v, fin) => ({ points: [[h, b], [h - 2, f(h - 2)], [h + 2, f(h + 2)]], f: x => v[0] * Math.abs(x - v[1]) + v[2], ...(fin ? { eclat: [h, b] } : {}) }),
    q: `Un faisceau laser monte, touche un miroir en ${pt(h, b)}, puis redescend. Il forme un V renversé qui passe par les points marqués. Règle sa formule ${Y} = <i>a</i>|${X} − <i>h</i>| + <i>k</i>.`,
    aide: `Le sommet du V donne <i>h</i> et <i>k</i>. La pente des deux branches donne <i>a</i>.`, expl: `Sommet ${pt(h, b)}, et on descend de ${n(-2 * a)} en avançant de 2 : <i>a</i> = ${n(a)}.`, verif: () => proche(f(h + 2), b + 2 * a) && proche(f(h - 2), f(h + 2)) }; },
() => { const m = un([2, 3, 4, 10]), k = un(['cube', 'carré']), c = k === 'cube' ? m ** 3 : m * m, mot = m === 2 ? 'double' : m === 3 ? 'triple' : `multiplie par ${m}`;
  const Q = k === 'cube' ? un([[`la masse d'une bombe sphérique pleine`, 'le rayon'], [`le volume d'une caisse cubique`, `l'arête`], [`la quantité de poudre d'une boule pleine`, 'le diamètre']]) : un([[`l'aire éclairée par un bouquet en forme de disque`, 'le rayon'], [`l'aire d'une bâche carrée`, 'le côté'], [`la surface de papier d'une coque sphérique`, 'le rayon']]);
  return { ...choix(`× ${c}`, distincts(`× ${c}`, mel([`× ${m}`, `× ${k === 'cube' ? m * m : m ** 3}`, `× ${3 * m}`, `× ${2 * m}`, `+ ${c}`]), 3)), q: `On ${mot} ${Q[1]}. Par combien est multiplié${Q[0].startsWith('le ') ? '' : 'e'} ${Q[0]} ?`,
    aide: `Cette grandeur est proportionnelle au ${k} de la longueur. Remplace la longueur <i>r</i> par ${m}<i>r</i>.`, expl: `(${m}<i>r</i>)${k === 'cube' ? S3 : S2} = ${c}<i>r</i>${k === 'cube' ? S3 : S2} : la grandeur est multipliée par ${c}.`, verif: () => ((7 * m) ** (k === 'cube' ? 3 : 2)) / (7 ** (k === 'cube' ? 3 : 2)) === c }; },
() => { const r = ent(2, 6), k = un([2, 3, 5, 8]), M = k * r ** 3, inv = Math.random() < .5;
  return { type: 'nombre', avant: inv ? '<i>r</i> =' : '<i>m</i> =', apres: inv ? 'cm' : 'g', ok: [inv ? r : M, 1], q: inv ? `La masse (en g) d'une étoile de poudre de rayon <i>r</i> (en cm) est <i>m</i> = ${k}<i>r</i>${S3}. Quel rayon faut-il pour une masse de ${n(M)} g ?` : `La masse (en g) d'une étoile de poudre de rayon <i>r</i> est <i>m</i> = <i>c</i> <i>r</i>${S3}. Avec un rayon de 1 cm, elle pèse ${k} g. Combien pèse-t-elle avec un rayon de ${r} cm ?`,
    aide: inv ? `Isole <i>r</i>${S3}, puis prends la racine cubique.` : `Trouve d'abord <i>c</i> avec la première donnée.`, expl: inv ? `<i>r</i>${S3} = ${r ** 3}, donc <i>r</i> = ${r} cm.` : `<i>c</i> = ${k}, donc <i>m</i> = ${k} · ${r ** 3} = ${n(M)} g.`, verif: () => proche(Math.cbrt(M / k), r) }; },
() => { const D = un([120, 180, 240, 360]), v = un([40, 60]), t = D / v;
  const V = [[`la durée est <i>t</i>(<i>v</i>) = ${fr(D, '<i>v</i>')}`, true], [`à ${v} km/h, le trajet dure ${n(t)} h`, true], [`si la vitesse double, la durée est divisée par 2`, true], [`si la vitesse augmente de 10 km/h, la durée diminue toujours du même temps`, false], [`la fonction <i>t</i> est décroissante sur ]0 ; ${PI}[`, true], [`à ${2 * v} km/h, le trajet dure ${n(2 * t)} h`, false], [`à partir d'une certaine vitesse, la durée vaut exactement 0 h`, false], [`le graphique de <i>t</i> est une droite`, false]];
  let l; do l = mel(V).slice(0, 5); while (l.filter(e => e[1]).length < 2 || l.every(e => e[1]));
  return { ...multi(l), q: `Le camion des artificiers parcourt ${D} km à la vitesse moyenne <i>v</i> (en km/h). Coche tout ce qui est vrai.`, aide: `Durée = distance divisée par vitesse. Teste avec deux ou trois vitesses.`,
    expl: `<i>t</i> = ${fr(D, '<i>v</i>')} : c'est la fonction inverse multipliée par ${D}. Elle diminue, de moins en moins vite, sans jamais valoir 0.`, verif: () => D / v === t && D / (2 * v) === t / 2 && D / 40 - D / 50 !== D / 50 - D / 60 }; },
() => { const m = un([3, 4, 5, 6]), N = m * un([10, 12, 15, 20]), c = un([4, 5, 6]), d = sauf(2, 9, c), R = ent(2, 7);
  const P = [[`partager ${N} fusées entre <i>x</i> équipes`, fr(N, X)], [`côté d'une bâche carrée d'aire <i>x</i> m${S2}`, rac(X)], [`aire d'un carré de côté <i>x</i>, plus une bordure fixe de ${c} m${S2}`, `${X}${S2} + ${c}`], [`écart entre l'heure d'arrivée <i>x</i> et l'heure prévue, ${d} h`, `|${X} − ${d}|`], [`volume d'un cube d'arête <i>x</i>`, `${X}${S3}`], [`arête d'un cube de volume <i>x</i>`, R3(X)], [`prix de <i>x</i> fusées à ${R} € pièce`, `${R}${X}`]];
  const l = mel(P).slice(0, 4);
  return { type: 'paires', L: l.map(e => e[0].replace(/<i>x<\/i>/g, X)), R: l.map(e => e[1]), q: `Relie chaque situation à la formule qui la modélise.`, aide: `Teste chaque formule avec un nombre simple.`,
    expl: l.map(e => `${e[0]} : ${e[1]}`).join(' ; ') + '.', verif: () => new Set(l.map(e => e[1])).size === 4 }; },
() => { const s = ent(3, 12), b = un([2, 3, 4, 5]), a = un([2, 3, 4]), A = a * s * s + b;
  return { type: 'ordre', lignes: [`Aire : <i>A</i>(<i>c</i>) = ${a}<i>c</i>${S2} + ${b}`, `${a}<i>c</i>${S2} + ${b} = ${A}`, `<i>c</i>${S2} = ${s * s}`, `<i>c</i> = ${s} ou <i>c</i> = −${s}`, `Un côté est positif : <i>c</i> = ${s} m`], q: `On assemble ${a} bâches carrées de côté <i>c</i> et une bande de ${b} m${S2}, pour une aire totale de ${A} m${S2}. Remets la démarche dans l'ordre.`,
    aide: `On modélise d'abord, on résout ensuite, et on termine en interprétant.`, expl: `Modèle, équation, résolution, puis rejet de la solution qui n'a pas de sens.`, verif: () => a * s * s + b === A }; }
];

const SECTEURS = [
  { nom: "L'Établi", but: 'Les sept fonctions', q: s1, idees: ['images', 'antécédents', 'silhouettes', 'reconnaître', 'point', 'domaine', 'ordre', 'comparer', 'simplifier', 'viser'],
    recit: `Mèche te reçoit à l'atelier. Cette année, la ville ne veut pas un simple feu d'artifice : elle veut un <b>dessin</b> dans le ciel. Il se compose à partir de sept silhouettes, les fonctions de référence.`,
    memo: `Les sept formes : ${X}, ${X}${S2}, ${X}${S3}, ${fr(1, X)}, ${rac(X)}, ${R3(X)}, |${X}|.<br>${rac(X)} demande ${X} ≥ 0 ; ${fr(1, X)} demande ${X} ≠ 0.<br>${rac(`${X}${S2}`)} = |${X}| et ${R3(`${X}${S3}`)} = ${X}.`, fin: `Les sept silhouettes sont rangées sur l'établi. Reste à connaitre le caractère de chacune.` },
  { nom: 'La Rampe', but: 'Leurs propriétés', q: s2, idees: ['fiche', 'parité', 'parité', 'extremum', 'tableau', 'portrait', 'contre-exemple', 'image', 'comparer', 'signe'],
    recit: `Avant de charger la rampe, Mèche remplit une fiche par silhouette : où elle existe, si elle monte ou descend, si elle est symétrique. Une erreur, et le dessin part de travers.`,
    memo: `Paire : ${F}(−${X}) = ${FX}. Impaire : ${F}(−${X}) = −${FX}.<br>${fr(1, X)} décroit sur ]${MI} ; 0[ et sur ]0 ; ${PI}[, pas sur tout son domaine.<br>${X}${S2}, |${X}| et ${rac(X)} ont un minimum en ${X} = 0.`, fin: `Les sept fiches sont complètes. Maintenant, on déplace les formes au bon endroit du ciel.` },
  { nom: 'La Cible', but: 'Déplacer et retourner', q: s3, idees: ['reconnaître', 'régler', 'point', 'sens', 'graphiques', 'point clé', 'propriétés', 'lecture', 'enchaînement', 'domaine'],
    recit: `Le dessin du ciel a des emplacements précis. Il faut faire glisser et retourner les silhouettes jusqu'à leur cible, sans les déformer.`,
    memo: `${FX} + <i>k</i> : glissement vertical. ${F}(${X} − <i>h</i>) : glissement de <i>h</i> vers la droite.<br>−${FX} : symétrie d'axe <i>Ox</i>. ${F}(−${X}) : symétrie d'axe <i>Oy</i>.`, fin: `Chaque silhouette est à sa place. Certaines sont pourtant trop petites : il va falloir les étirer.` },
  { nom: 'Les Cordons', but: 'Étirer et écrire', q: s4, idees: ['régler', 'point', 'trouver a', 'graphique', 'affinités', 'égalités', 'familles', 'hyperbole', 'variations', 'erreur'],
    recit: `Des cordons tendus entre les mâts permettent d'étirer les formes. Mèche note chaque réglage dans une formule unique, pour le recommencer à la seconde près.`,
    memo: `<i>a</i> ${F}(${X} − <i>h</i>) + <i>k</i> : le point (0 ; 0) va en (<i>h</i> ; <i>k</i>).<br>|<i>a</i>| étire verticalement ; si <i>a</i> &lt; 0, la courbe est retournée.<br>${F}(<i>m</i>${X}) : les abscisses sont divisées par <i>m</i>.`, fin: `Les formules sont écrites. Il faut maintenant calculer où chaque trainée coupe la ligne d'horizon.` },
  { nom: 'La Console', but: 'Équations et zéros', q: s5, idees: ['zéros', 'valeur absolue', 'racine', 'inverse', 'cube', 'nombre de solutions', 'étapes', 'erreur', 'inéquation', 'relier'],
    recit: `À la console, Mèche veut savoir quand chaque trainée atteint une hauteur donnée. Il faut « déshabiller » ${X}, une opération après l'autre.`,
    memo: `On annule d'abord le terme ajouté, puis le facteur, puis on applique la réciproque.<br><i>u</i>${S2} = <i>c</i> ou |<i>u</i>| = <i>c</i> (<i>c</i> &gt; 0) : deux solutions.<br>${rac('<i>u</i>')} = <i>c</i> n'a pas de solution si <i>c</i> &lt; 0.`, fin: `Tous les instants sont programmés. Il ne reste que les imprévus de la soirée.` },
  { nom: 'Le Bouquet', but: 'Modéliser', q: s6, idees: ['partage', 'chute', 'familles', 'écart', 'laser', 'proportions', 'masse', 'trajet', 'formules', 'démarche'], boss: true,
    recit: `La foule attend. Facture, horaires, poudre, laser : chaque imprévu cache une des sept fonctions. Reconnais-la, et le dessin apparaitra en entier.`,
    memo: `Nomme les variables, choisis la famille (carré, inverse, racine…), écris la formule, résous, puis vérifie que la réponse a du sens.`, fin: `Le ciel s'allume : la silhouette de la ville entière se dessine, forme après forme. Mèche ronronne.` }
];
const API = { code: '4UAA4', titre: 'Les Sept Silhouettes', sujet: 'Fonctions de référence, 4e secondaire', accroche: `La ville veut un dessin de feu dans le ciel. Sept formes de base suffisent, à condition de savoir les reconnaitre, les déplacer et les étirer.`, SECTEURS };
if (typeof module !== 'undefined') module.exports = API; else racine.JEU = API;
})(this);
