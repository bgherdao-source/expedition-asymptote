/* Univers « Feux d'artifice » (fonctions de référence et deuxième degré). */
(function () {
'use strict';
const COUL = ['#ffd45e', '#ff7eb6', '#66e0c4', '#8fb4ff', '#ff7a5c'];
/* chaque effet : nombre d'étincelles, force, chute, durée, dessin */
const objets = [{ nom: 'Pivoine', prix: 0 }, { nom: 'Anneau', prix: 100 }, { nom: 'Saule', prix: 200 }, { nom: 'Palmier', prix: 350 }, { nom: 'Chrysanthème', prix: 500 }];
const etincelles = (k, x, y, R, c1, c2) => {
  const l = [], ajoute = (a, v, coul, vie = 1, chute = 1) => l.push({ a, v, coul, vie, chute });
  if (k === 0) for (let i = 0; i < 64; i++) ajoute(Math.random() * 6.283, Math.sqrt(Math.random()), i % 3 ? c1 : c2, .7 + Math.random() * .3);
  if (k === 1) for (let i = 0; i < 44; i++) ajoute(i / 44 * 6.283, 1, c1); if (k === 1) for (let i = 0; i < 18; i++) ajoute(i / 18 * 6.283, .45, c2);
  if (k === 2) for (let i = 0; i < 54; i++) ajoute(Math.random() * 6.283, .35 + Math.random() * .5, '#ffd45e', 1.5, 2.6);
  if (k === 3) for (let i = 0; i < 10; i++) for (let j = 0; j < 6; j++) ajoute(i / 10 * 6.283 + .15, .5 + j * .1, j > 3 ? c2 : c1, 1.15, 1.8);
  if (k === 4) for (let i = 0; i < 100; i++) ajoute(Math.random() * 6.283, i % 2 ? 1 : .55 + Math.random() * .3, i % 2 ? c1 : c2, .9 + Math.random() * .4, .8);
  return { x, y, R, l };
};
/* dessine une gerbe à l'instant t (0 à 1) */
const gerbe = (c, g, t) => { c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  g.l.forEach(e => { const u = t * 1.5 / e.vie; if (u >= 1) return; const pos = w => { const d = g.R * e.v * (1 - Math.pow(1 - w, 3)); return [g.x + Math.cos(e.a) * d, g.y + Math.sin(e.a) * d + g.R * .42 * e.chute * w * w]; }; const [x, y] = pos(u), [x2, y2] = pos(Math.max(0, u - .09));
    c.globalAlpha = Math.pow(1 - u, 1.3); c.strokeStyle = e.coul; c.lineWidth = Math.max(1, g.R / 48); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x, y); c.stroke(); });
  if (t < .12) { c.globalAlpha = .5 * (1 - t / .12); const d = c.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.R * .7); d.addColorStop(0, '#fff6ea'); d.addColorStop(1, 'transparent'); c.fillStyle = d; c.beginPath(); c.arc(g.x, g.y, g.R * .7, 0, 7); c.fill(); }
  c.restore(); };
const deux = () => { const i = Math.floor(Math.random() * 5); return [COUL[i], COUL[(i + 1 + Math.floor(Math.random() * 4)) % 5]]; };
const toile = (cv, w, h) => { const r = Math.min(devicePixelRatio || 1, 2), c = cv.getContext('2d'); cv.width = w * r; cv.height = h * r; c.setTransform(r, 0, 0, r, 0, 0); return c; };

/* couche au-dessus de la page : gerbes ponctuelles */
let couche = null;
function gerbes(liste) { // [{x, y, R, objet, apres}]
  if (couche) couche.remove(); const cv = couche = document.createElement('canvas'); cv.id = 'fete'; document.body.append(cv); const w = innerWidth, h = innerHeight, c = toile(cv, w, h), t0 = performance.now(), L = liste.map(g => ({ t: g.apres || 0, g: etincelles(g.objet, g.x, g.y, g.R, ...deux()) }));
  const pas = t => { if (!cv.isConnected) return; c.clearRect(0, 0, w, h); let reste = false; L.forEach(e => { const u = (t - t0 - e.t) / 1700; if (u < 1) reste = true; if (u > 0 && u < 1) gerbe(c, e.g, u); }); if (reste) requestAnimationFrame(pas); else { cv.remove(); if (couche === cv) couche = null; } }; requestAnimationFrame(pas);
}
const fusee = (k = 0) => `<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 25L14 14" stroke="#b9aed6" stroke-width="2.4" stroke-linecap="round"/><path d="M10 13l8-8 7-2-2 7-8 8z" fill="${COUL[(k + 1) % 5]}"/><path d="M18 5l7-2-2 7z" fill="#ffd45e"/></svg>`;

window.UNIVERS = {
  css: { fond: '#17122e', panneau: '#231a45', panneau2: '#30255b', trait: '#57488d', texte: '#fff6ea', doux: '#bdb2da', accent: '#ff7eb6', surAccent: '#2b0719', vif: '#ffd45e', bien: '#66e0c4', alerte: '#ff7a5c', choisi: '#54285a', fondJuste: '#154843', fondFaux: '#5a2430', titre: 'Rockwell,"Rockwell Nova","Roboto Slab","Noto Serif",Georgia,serif' },
  graphe: { fond: '#231a45', grille: '#372b66', axe: '#a99cce', doux: '#bdb2da', texte: '#fff6ea', vif: '#ffd45e', bien: '#66e0c4', alerte: '#ff7a5c' },
  mots: { carte: 'Le long de la Meuse', boutique: 'Atelier des effets', journal: 'Carnet de tir', monnaie: 'étincelles', partir: 'Allumer la mèche', boss: 'Lancer le Grand Final', retour: 'Retour à la carte',
    progresBoss: p => `Grand Final : ${p} % du bouquet`, victoire: 'Étape réussie', victoireFinale: 'Quel bouquet !', bravo: ['Exact !', 'En plein ciel !', 'Tir parfait !', 'Bien vu !'], rate: 'Pas cette fois' },
  vie: '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M10 23c0-7 5-6 4-12" fill="none" stroke="#bdb2da" stroke-width="2.4" stroke-linecap="round"/><path d="M14 1c3 4 5 5 3 9-1 2-6 2-7-1-1-3 3-4 4-8z" fill="#ffd45e"/></svg>',
  mobile: fusee, objets,
  vignetteObjet: k => { const g = etincelles(k, 38, k === 2 ? 26 : 34, 30, COUL[(k + 1) % 5], COUL[(k + 2) % 5]), s = g.l.filter((_, i) => k !== 4 || i % 2 === 0).map(e => { const p = w => { const d = g.R * e.v * (1 - Math.pow(1 - w, 3)); return `${(g.x + Math.cos(e.a) * d).toFixed(1)} ${(g.y + Math.sin(e.a) * d + g.R * .42 * e.chute * w * w).toFixed(1)}`; }; return `<path d="M${p(.38)}L${p(.62)}" stroke="${e.coul}"/>`; }).join(''); return `<svg viewBox="0 0 76 76" aria-hidden="true" stroke-width="1.7" stroke-linecap="round">${s}</svg>`; },
  /* Mèche, la chatte de l'atelier, avec ses lunettes de protection */
  guide: '<svg viewBox="0 0 76 80" aria-hidden="true"><path d="M14 8l15 13h18L62 8l3 32c0 18-12 28-27 28S11 58 11 40z" fill="#f2e7d8"/><path d="M14 8l15 13-15 9zM62 8L47 21l15 9z" fill="#ff7eb6"/><path d="M8 35h60" stroke="#57488d" stroke-width="6"/><circle cx="26" cy="37" r="12" fill="#66e0c4" stroke="#57488d" stroke-width="4"/><circle cx="50" cy="37" r="12" fill="#66e0c4" stroke="#57488d" stroke-width="4"/><circle cx="27" cy="38" r="4.5" fill="#17122e"/><circle cx="51" cy="38" r="4.5" fill="#17122e"/><path d="M34 52h8l-4 4zM38 56v3m0 0c-2 3-6 3-8 1m8-1c2 3 6 3 8 1" fill="#17122e" stroke="#17122e" stroke-width="1.6" stroke-linecap="round"/><path d="M4 50l13 3M4 58l13-1M72 50l-13 3M72 58l-13-1" stroke="#bdb2da" stroke-width="1.5"/></svg>',
  lieux: [
    '<path d="M8 54V28l22-16 22 16v26z" fill="#8a5a78"/><path d="M4 30L30 10l26 20" fill="none" stroke="#ff7eb6" stroke-width="5" stroke-linejoin="round"/><path d="M24 54V38h12v16z" fill="#17122e"/><circle cx="30" cy="27" r="4" fill="#ffd45e"/>',
    '<path d="M6 54h48" stroke="#bdb2da" stroke-width="5"/><path d="M10 52l6-28 9 2-6 28zM27 52V22h9v30zM43 54l-5-28 9-2 6 28z" fill="#66e0c4"/><path d="M31 20c-3-6 3-7 0-14 6 4 6 10 2 14z" fill="#ffd45e"/>',
    '<path d="M4 46q13-52 40-4" fill="none" stroke="#ffd45e" stroke-width="3" stroke-dasharray="5 5"/><ellipse cx="44" cy="48" rx="14" ry="6" fill="#ff7a5c"/><ellipse cx="44" cy="48" rx="8" ry="3.4" fill="#fff6ea"/><ellipse cx="44" cy="48" rx="3" ry="1.4" fill="#ff7a5c"/>',
    '<path d="M5 50V26M20 50V26M40 50V26M55 50V26" stroke="#bdb2da" stroke-width="4"/><path d="M2 30h56v9H2z" fill="#fff6ea"/><path d="M8 30h8l-5 9H3zM24 30h8l-5 9h-8zM40 30h8l-5 9h-8z" fill="#ff7a5c"/><path d="M30 8l8 13H22z" fill="#ffd45e"/>',
    '<rect x="6" y="12" width="48" height="38" rx="5" fill="#57488d"/><circle cx="21" cy="28" r="9" fill="#fff6ea"/><path d="M21 28l5-6" stroke="#17122e" stroke-width="3"/><circle cx="42" cy="24" r="5" fill="#66e0c4"/><circle cx="42" cy="38" r="5" fill="#ff7eb6"/><path d="M12 43h18" stroke="#ffd45e" stroke-width="3"/>',
    '<g stroke-width="3.4" stroke-linecap="round"><path d="M30 22V4M30 34v18M24 28H6M36 28h18" stroke="#ffd45e"/><path d="M26 24L13 11M34 24l13-13M26 32L13 45M34 32l13 13" stroke="#ff7eb6"/><path d="M28 23L22 7M32 23l6-16M28 33l-6 16M32 33l6 16M25 26L9 20M35 26l16-6M25 30L9 36M35 30l16 6" stroke="#66e0c4" stroke-width="2"/></g>'],
  /* les étapes sont reliées par des bonds en forme de parabole */
  carte(large, nb, fait) {
    const W = large ? 900 : 360, H = large ? 400 : 590, pos = Array.from({ length: nb }, (_, i) => large ? [78 + i * 149, i % 2 ? 130 : 215] : [i % 2 ? 292 : 68, 548 - i * 97]);
    const bond = (a, b) => { const mx = (a[0] + b[0]) / 2; return large ? `M${a[0]} ${a[1]}Q${mx} ${Math.min(a[1], b[1]) - 88} ${b[0]} ${b[1]}` : `M${a[0]} ${a[1] - 34}Q${mx} ${b[1] + 18} ${b[0]} ${b[1] + 36}`; }; // sur téléphone, la courbe passe entre les textes
    let fond = ''; for (let i = 0; i < nb - 1; i++) fond += `<path d="${bond(pos[i], pos[i + 1])}" fill="none" stroke="${i < fait ? '#ffd45e' : '#6f5fa8'}" stroke-width="3" stroke-linecap="round" ${i < fait ? '' : 'stroke-dasharray="1 10"'}/>`;
    return { W, H, pos, fond }; },
  /* nuit sur la Meuse : ciel, citadelle, quais et reflets, avec une gerbe de temps en temps */
  decor(cv, { calme, objet }) {
    let w, h, c, fixe, actif = true, tirs = [], prochain = 0;
    const ville = () => { const y = h * .8, u = Math.max(w, 700) / 100, pts = []; const m = (x, dy) => pts.push([x * u, y - dy * u * .9]);
      m(0, 5); m(5, 6); m(9, 11); m(15, 12); m(15, 15); m(17, 15); m(17, 13); m(24, 13); m(24, 17); m(25.5, 19.5); m(27, 17); m(27, 13); m(36, 12); m(41, 7); m(47, 5); m(47, 3); [[4, 5], [3, 7], [4, 4], [2, 9], [3, 5], [5, 6], [3, 4], [2, 12], [4, 5], [3, 7], [5, 4], [4, 6], [5, 5], [6, 3]].reduce((x, [l, dy]) => { m(x, dy); if (dy > 8) m(x + l / 2, dy + 5); else if (dy > 5) m(x + l / 2, dy + 1.6); m(x + l, dy); return x + l; }, 47); return { y, pts, u }; };
    const peint = () => { w = innerWidth; h = innerHeight; fixe = document.createElement('canvas'); const f = toile(fixe, w, h), g = f.createLinearGradient(0, 0, 0, h * .8); g.addColorStop(0, '#120d27'); g.addColorStop(.6, '#2a1b4f'); g.addColorStop(1, '#6b3463'); f.fillStyle = g; f.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { f.globalAlpha = Math.random() * .6; f.fillStyle = '#fff6ea'; f.fillRect(Math.random() * w, Math.random() * h * .5, 1.4, 1.4); } f.globalAlpha = 1;
      const { y, pts, u } = ville(); f.fillStyle = '#1b1235'; f.beginPath(); f.moveTo(0, y); pts.forEach(p => f.lineTo(...p)); f.lineTo(pts.at(-1)[0], y); f.fill();
      f.fillStyle = '#ffd45e'; for (let i = 0; i < 70; i++) { const x = (48 + Math.random() * 51) * u; f.globalAlpha = .35 + Math.random() * .5; f.fillRect(x, y - (.6 + Math.random() * 2.2) * u, 2.4, 3.4); } f.globalAlpha = 1;
      const e = f.createLinearGradient(0, y, 0, h); e.addColorStop(0, '#4a2852'); e.addColorStop(1, '#17122e'); f.fillStyle = e; f.fillRect(0, y, w, h - y); f.strokeStyle = '#ffd45e'; for (let i = 0; i < 46; i++) { const x = Math.random() * w, z = y + Math.random() ** 2 * (h - y); f.globalAlpha = .1 + .2 * Math.random(); f.beginPath(); f.moveTo(x, z); f.lineTo(x + 6 + Math.random() * 26, z); f.stroke(); } f.globalAlpha = 1;
      c = toile(cv, w, h); c.drawImage(fixe, 0, 0, w, h); if (calme) { gerbe(c, etincelles(0, w * .78, h * .3, Math.min(w, h) * .2, COUL[1], COUL[0]), .3); } };
    const pas = t => { if (!actif) return; if (!document.hidden) { if (t > prochain) { const x = w * (w > 760 ? .52 + Math.random() * .42 : .15 + Math.random() * .7), y = h * (.14 + Math.random() * .3), k = Math.random() < .5 ? objet() : Math.floor(Math.random() * 5); tirs.push({ t, x, y, x0: x + (Math.random() - .5) * w * .22, g: etincelles(k, x, y, Math.min(w, h) * (.13 + Math.random() * .12), ...deux()) }); prochain = t + 1700 + Math.random() * 1800; }
        c.globalAlpha = 1; c.drawImage(fixe, 0, 0, w, h); const y0 = h * .8;
        tirs = tirs.filter(f => { const m = (t - f.t) / 1100; if (m < 1) { for (let i = 0; i < 9; i++) { const q = Math.max(0, m - i * .016), z = 1 - (1 - q) ** 2; c.globalAlpha = (1 - i / 9) * .9; c.fillStyle = '#ffd45e'; c.beginPath(); c.arc(f.x0 + (f.x - f.x0) * q, y0 + (f.y - y0) * z, 2.2 - i * .18, 0, 7); c.fill(); } c.globalAlpha = 1; return true; }
          const u = (t - f.t - 1100) / 2300; if (u >= 1) return false; gerbe(c, f.g, u); return true; }); }
      requestAnimationFrame(pas); };
    peint(); addEventListener('resize', peint); if (!calme) requestAnimationFrame(pas);
    return { pause: b => { const avant = actif; actif = !b; if (!calme && !avant && actif) { tirs = []; requestAnimationFrame(pas); } } };
  },
  /* fête plein écran : nb gerbes */
  fete({ calme, objet, nb }) { if (calme) return; const m = Math.min(innerWidth, innerHeight); gerbes(Array.from({ length: nb }, (_, i) => ({ x: innerWidth * (.15 + Math.random() * .7), y: innerHeight * (.12 + Math.random() * .35), R: m * (.16 + Math.random() * .14), objet: i % 2 ? Math.floor(Math.random() * 5) : objet, apres: i * 260 }))); },
  /* bonne réponse : la fusée suit la courbe et éclate au point scene.eclat (le sommet), sinon petite gerbe */
  succes({ cv, scene, trace, calme, objet, plein }) {
    if (calme) return; const f = scene && (scene.f || scene.courbes?.at(-1)?.f), but = scene && scene.eclat;
    if (!cv || !f || !but) { const b = document.querySelector('.retour h3').getBoundingClientRect(); return gerbes([{ x: innerWidth * .5, y: Math.max(110, b.top - 130), R: plein ? 120 : 80, objet }]); }
    const [xs, ys] = but, vue = trace(), [x0, x1, y0, y1] = vue.fen, bas = ys < f(xs + 1); let dep = xs; const e = (x1 - x0) / 200; while (dep - e > x0 && f(dep - e) > Math.max(y0, scene.sol ? 0 : y0) - 1e-9 && f(dep - e) < y1) dep -= e; if (dep === xs) dep = Math.max(x0, xs - 2);
    const t0 = performance.now(), pas = t => { if (!cv.isConnected) return; const k = Math.min(1, (t - t0) / 900), v = trace(), z = bas ? k : 1 - (1 - k) ** 1.6;
      if (k >= 1) { const b = cv.getBoundingClientRect(); return gerbes([{ x: b.left + v.px(xs), y: b.top + v.py(ys), R: plein ? 130 : 85, objet }]); }
      for (let i = 0; i < 10; i++) { const x = dep + (xs - dep) * Math.max(0, z - i * .02); v.c.globalAlpha = 1 - i / 10; v.c.fillStyle = i ? '#ff7eb6' : '#fff6ea'; v.c.beginPath(); v.c.arc(v.px(x), v.py(f(x)), i ? 4.5 - i * .35 : 6, 0, 7); v.c.fill(); } v.c.globalAlpha = 1; requestAnimationFrame(pas); };
    requestAnimationFrame(pas);
  }
};
})();
