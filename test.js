// node test.js : fabrique 3000 versions de chaque question et contrôle les réponses par calcul numérique.
const { SECTEURS } = require('./questions.js');
let err = {}, total = 0;
const txt = h => h.replace(/<sup>(\d)<\/sup>/g, '^$1').replace(/<\/span><span>/g, '|').replace(/<[^>]+>/g, '').trim();
const pres = (u, v) => Math.abs(u - v) < 1e-2 * (1 + Math.abs(v));
const limite = (f, a, d) => { if (!isFinite(a)) { const x = Math.sign(a) * 1e6, y = f(x); return Math.abs(y) > 1e5 ? Math.sign(y) * Infinity : y; }
  const y = f(a + d * 1e-6); return Math.abs(y) > 1e4 ? Math.sign(y) * Infinity : y; };
const egal = (u, v) => isFinite(v) ? pres(u, v) : u === v;
SECTEURS.forEach((s, i) => s.q.forEach((g, j) => { for (let t = 0; t < 3000; t++) { total++; let q; const nom = `${i + 1}.${j + 1}`, ko = m => { err[nom + ' ' + m] = (err[nom + ' ' + m] || 0) + 1; };
  try { q = g(); } catch (e) { ko(e.message); continue; }
  const v = q.verif || {}, tout = JSON.stringify(q) + (q.live ? q.live(q.ok) : '');
  if (/NaN|undefined|Infinity|\+ −|− −|-\d/.test([q.q, q.aide, q.expl, ...(q.opts || []), ...(q.L || []), ...(q.R || []), ...(q.lignes || []), ...(q.rows || []).map(r => r.l)].join(' ').replace(/LIM-1/g, ''))) ko('texte douteux');
  if (!q.q || !q.aide || !q.expl) ko('texte absent');
  if (q.type === 'choix') { if (new Set(q.opts.map(txt)).size !== q.opts.length) ko('options en double'); if (!(q.ok >= 0 && q.ok < q.opts.length)) ko('ok');
    if (v.dit) { const o = txt(q.opts[q.ok]), L = o === '+∞' ? Infinity : o === '−∞' ? -Infinity : +o.replace('−', '-'); if (L !== v.L) ko('réponse'); } }
  if (q.type === 'multi') { if (new Set(q.opts.map(txt)).size !== q.opts.length) ko('options en double');
    if (v.zeros) q.opts.forEach((o, k) => { const x = +txt(o).replace('−', '-'); if ((v.zeros[0] * x * x + v.zeros[1] * x + v.zeros[2] === 0) !== q.ok[k]) ko('réponse'); }); }
  if (q.type === 'bascule') { if (new Set(q.opts).size !== q.opts.length) ko('options en double'); q.rows.forEach(r => { if (!(r.ok >= 0 && r.ok < q.opts.length)) ko('ok'); });
    if (v.cotes) { [-1, 1].forEach((d, k) => { const L = limite(v.f, v.a, d); if (L !== (q.rows[k].ok ? Infinity : -Infinity)) ko('réponse'); }); }
    if (v.ecart) { if ((v.ecart(1e5) > 0) !== (q.rows[0].ok === 0) || (v.ecart(-1e5) > 0) !== (q.rows[1].ok === 0)) ko('réponse'); } }
  if (q.type === 'nombre') { if (!q.ok.every(Number.isInteger) || !q.ok[1]) ko('ok'); if ('L' in v && i !== 5 && !pres(q.ok[0] / q.ok[1], v.L)) ko('réponse'); }
  if (q.type === 'paires' && (new Set(q.R.map(txt)).size !== 4 || new Set(q.L.map(txt)).size !== 4)) ko('paires en double');
  if (q.type === 'cadrans') { q.d.forEach((c, k) => { if (q.ok[k] < c.min || q.ok[k] > c.max) ko('hors cadran'); }); if (q.d.every((c, k) => c.v === q.ok[k])) ko('déjà résolu'); if (q.draw) { q.draw(q.ok, true); } if (q.live) q.live(q.ok); }
  if (v.f && 'L' in v) for (const d of v.d ? [v.d] : [-1, 1]) if (!egal(limite(v.f, v.a, d), v.L)) ko(`limite`);
  if (v.f && v.infini && isFinite(limite(v.f, v.a, 1))) ko('pas AV');
  if ('aussi' in v && isFinite(limite(v.f, v.aussi, 1))) ko('pas AV (2)');
  if (v.fs) v.fs.forEach(([f, L]) => { if (!egal(limite(f, Infinity), L)) ko('réponse paires'); });
  if (v.proche && Math.abs(v.proche[0] - v.proche[1]) > .5) ko('estimation');
} }));
console.log(total + ' questions controlees'); console.log(Object.keys(err).length ? err : 'aucune erreur'); process.exit(Object.keys(err).length ? 1 : 0);
