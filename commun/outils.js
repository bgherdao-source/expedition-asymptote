/* Outils partagés par toutes les banques de questions : hasard, écriture des nombres, des fractions, des polynômes et des intervalles. */
(function (racine) {
'use strict';
const ent = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const un = l => l[ent(0, l.length - 1)];
const mel = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = ent(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
const sauf = (a, b, ...non) => { let v; do v = ent(a, b); while (non.includes(v)); return v; };
const pgcd = (a, b) => b ? pgcd(b, a % b) : Math.abs(a);
const X = '<i>x</i>', F = '<i>f</i>', FX = '<i>f</i>\u200a(<i>x</i>)', PI = '+∞', MI = '−∞';

/* nombres : virgule décimale et vrai signe moins */
const n = v => String(Math.round(v * 1e6) / 1e6).replace('-', '−').replace('.', ',');
const sg = v => (v < 0 ? ' − ' : ' + ') + n(Math.abs(v));
const par = v => v < 0 ? `(${n(v)})` : n(v);
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const rat = (a, b) => { if (b < 0) { a = -a; b = -b; } const g = pgcd(a, b); a /= g; b /= g; return b === 1 ? n(a) : (a < 0 ? '−' : '') + fr(n(Math.abs(a)), n(b)); };
const rac = a => `<span class="rac">√<span>${a}</span></span>`;
const pt = (x, y) => `(${n(x)} ; ${n(y)})`;

/* polynômes : coefficients du plus haut degré au plus bas */
const P = (c, v = X) => {
  let s = ''; const d = c.length - 1;
  c.forEach((k, i) => { if (!k) return; const e = d - i, m = Math.abs(k);
    s += s ? (k < 0 ? ' − ' : ' + ') : (k < 0 ? '−' : '');
    s += (m !== 1 || !e ? n(m) : '') + (e ? v + (e > 1 ? `<sup>${e}</sup>` : '') : ''); });
  return s || '0'; };
const val = (c, x) => c.reduce((s, k) => s * x + k, 0);
const coef = a => a === 1 ? '' : a === -1 ? '−' : n(a);
const fac = a => a ? `(${X}${sg(-a)})` : X;
const canon = (a, p, h) => `${coef(a)}${p ? fac(p) : X}<sup>2</sup>${h ? sg(h) : ''}`;
const facto = (a, u, v) => { const [s, t] = u === 0 || v !== 0 ? [u, v] : [v, u]; return s === t ? coef(a) + fac(s) + '<sup>2</sup>' : coef(a) + fac(s) + fac(t); };

/* ensembles : etat = [intervalle, point, intervalle, point, ..., intervalle], chaque case vraie si elle fait partie de l'ensemble */
const ensemble = (pts, etat) => {
  if (etat.every(e => e)) return 'ℝ'; if (!etat.some(e => e)) return '∅';
  const m = []; let i = 0;
  while (i < etat.length) { if (!etat[i]) { i++; continue; } let j = i; while (etat[j + 1]) j++;
    if (i === j && i % 2) m.push(`{${n(pts[(i - 1) / 2])}}`);
    else { const g = i % 2 ? `[${n(pts[(i - 1) / 2])}` : i ? `]${n(pts[i / 2 - 1])}` : `]${MI}`, d = j % 2 ? `${n(pts[(j - 1) / 2])}]` : j < etat.length - 1 ? `${n(pts[j / 2])}[` : `${PI}[`; m.push(`${g} ; ${d}`); }
    i = j + 1; }
  return m.join(' ∪ '); };

const bloc = h => `<div class="formule">${h}</div>`;
const choix = (bon, faux) => { const o = mel([bon, ...faux]); return { type: 'choix', opts: o, ok: o.indexOf(bon) }; };
const multi = l => { l = mel(l); return { type: 'multi', opts: l.map(e => e[0]), ok: l.map(e => e[1]) }; };
/* petit tableau de valeurs */
const valeurs = (lx, xs, lf, ys) => `<table class="val-t"><tr><th>${lx}</th>${xs.map(x => `<td>${n(x)}</td>`).join('')}</tr><tr><th>${lf}</th>${ys.map(y => `<td>${n(y)}</td>`).join('')}</tr></table>`;
/* petit graphique dans un bouton : f sur [-v ; v] */
const vignette = (f, v = 5) => { let d = '', leve = true; for (let i = 0; i <= 120; i++) { const x = -v + 2 * v * i / 120, y = f(x); if (Math.abs(y) > v + 1.5) { leve = true; continue; } d += `${leve ? 'M' : 'L'}${(50 + x * 50 / v).toFixed(1)} ${(50 - y * 50 / v).toFixed(1)}`; leve = false; }
  const g = Array.from({ length: 2 * v - 1 }, (_, i) => { const p = (i + 1) * 50 / v; return `M${p} 0V100M0 ${p}H100`; }).join('');
  return `<svg class="vignette" viewBox="0 0 100 100" role="img" aria-label="Graphique"><path class="q" d="${g}"/><path class="ax" d="M0 50H100M50 0V100"/><path class="cb" d="${d}"/><text x="${50 + 50 / v}" y="61">1</text><text x="42" y="${53 - 50 / v}">1</text></svg>`; };

/* choisit nb questions d'une étape : idées toutes différentes, questions les moins vues d'abord, manières de répondre variées */
/* empreinte d'une question : deux questions au même énoncé, aux mêmes nombres et aux mêmes propositions ont la même */
const empreinte = q => { const l = v => typeof v === 'string' ? v : JSON.stringify(v), t = [q.q, ...String(q.expl).split(/[ ;.]+/).sort(), ...(q.opts || []).map(l).sort(), ...(q.rows || []).map(r => r.l).sort(), ...(q.L || []).map(l).sort(), ...(q.lignes || []).map(l)].join('|'); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
/* fabrique une question jamais montrée (deja : empreintes des questions vues), ou null si toutes les versions ont été vues */
const neuve = (g, deja) => { for (let t = 0; t < 200; t++) { const q = g(), e = empreinte(q); if (!deja.includes(e)) return { q, e }; } return null; };
const tirage = (s, vus, nb, deja = []) => {
  for (const strict of [true, false]) { let mieux = null, note = Infinity;
    for (let t = 0; t < 40; t++) { const L = []; for (const k of mel([...s.q.keys()]).sort((a, b) => (vus[a] || 0) - (vus[b] || 0) + (Math.random() - .5) * .9)) if (L.length < nb && !(strict && L.some(x => s.idees[x.k] === s.idees[k]))) { const x = neuve(s.q[k], deja); if (x) L.push({ k, ...x }); }
      if (L.length < nb) continue; L.sort((a, b) => a.k - b.k); if (t % 2) L.sort(() => Math.random() - .5);
      const u = L.map(x => x.q.type), v = L.reduce((x, y) => x + (vus[y.k] || 0), 0) * 3 + (u.length - new Set(u).size) * 4 + (new Set(u).size < 3 ? 40 : 0) + u.filter((x, i) => i && x === u[i - 1]).length * 9; if (v < note) { note = v; mieux = L; } }
    if (mieux) return mieux; }
  deja.length = 0; return tirage(s, vus, nb, deja); }; // des centaines de questions, toutes vues : on repart à zéro

/* écritures supplémentaires */
const ind = (a, b) => `<i>${a}</i><sub>${b}</sub>`;                         // u indice n
const exp = (a, b) => `${a}<sup>${b}</sup>`;
const vec = a => `<span class="vec">${a}</span>`;                            // flèche au-dessus
const col = (...l) => `<span class="col">${l.map(v => `<span>${typeof v === 'number' ? n(v) : v}</span>`).join('')}</span>`; // composantes en colonne
const pi = (a, b = 1) => { if (!a) return '0'; if (b < 0) { a = -a; b = -b; } const g = pgcd(a, b); a /= g; b /= g; const h = (Math.abs(a) === 1 ? '' : n(Math.abs(a))) + 'π'; return (a < 0 ? '−' : '') + (b === 1 ? h : fr(h, n(b))); }; // aπ/b
const simple = v => { let k = 1; for (let i = 2; i * i <= v; i++) while (v % (i * i) === 0) { v /= i * i; k *= i; } return [k, v]; }; // √v = k√r
const racs = v => { const [k, r] = simple(v); return r === 1 ? n(k) : (k === 1 ? '' : n(k)) + rac(r); };
const fact = k => k < 2 ? 1 : k * fact(k - 1), comb = (a, b) => b < 0 || b > a ? 0 : Math.round(fact(a) / fact(b) / fact(a - b));
const arr = (v, d = 2) => Math.round(v * 10 ** d + 1e-9 * Math.sign(v)) / 10 ** d; // arrondi à d décimales
const distincts = (bon, faux, nb = 3) => { const v = new Set([bon]), l = []; faux.forEach(f => { if (!v.has(f) && l.length < nb) { v.add(f); l.push(f); } }); return l; }; // écarte les distracteurs répétés

const API = { ind, exp, vec, col, pi, simple, racs, fact, comb, arr, distincts, tirage, neuve, empreinte, ent, un, mel, sauf, pgcd, X, F, FX, PI, MI, n, sg, par, fr, rat, rac, pt, P, val, coef, fac, canon, facto, ensemble, bloc, choix, multi, valeurs, vignette };
if (typeof module !== 'undefined') module.exports = API; else racine.OUTILS = API;
})(this);
