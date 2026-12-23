/* Fabrique d'univers : creeUnivers(t) complète un thème (couleurs, mots, personnage, lieux, objets, peinture du décor, particules) avec la carte, les fêtes et l'animation. */
(function () {
'use strict';
const TAU = 6.2832, toile = (cv, w, h) => { const r = Math.min(devicePixelRatio || 1, 2), c = cv.getContext('2d'); cv.width = w * r; cv.height = h * r; c.setTransform(r, 0, 0, r, 0, 0); return c; };
/* hasard fixe : le décor ne change pas quand on redimensionne */
const graine = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const FORMES = {
  confetti: (c, r) => c.fillRect(-r, -r * .5, 2 * r, r),
  feuille: (c, r) => { c.beginPath(); c.moveTo(-r * 1.4, 0); c.quadraticCurveTo(0, -r * 1.3, r * 1.4, 0); c.quadraticCurveTo(0, r * 1.3, -r * 1.4, 0); c.fill(); },
  bulle: (c, r) => { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.globalAlpha *= .35; c.fill(); c.globalAlpha /= .35; c.lineWidth = 1.6; c.stroke(); },
  flocon: (c, r) => { c.lineWidth = 1.8; c.beginPath(); for (let i = 0; i < 3; i++) { const a = i * TAU / 6; c.moveTo(-r * Math.cos(a), -r * Math.sin(a)); c.lineTo(r * Math.cos(a), r * Math.sin(a)); } c.stroke(); },
  etoile: (c, r) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 - TAU / 4, k = i % 2 ? r * .45 : r * 1.2; c.lineTo(k * Math.cos(a), k * Math.sin(a)); } c.fill(); },
  goutte: (c, r) => { c.beginPath(); c.moveTo(0, -r * 1.5); c.quadraticCurveTo(r * 1.2, r * .2, 0, r); c.quadraticCurveTo(-r * 1.2, r * .2, 0, -r * 1.5); c.fill(); },
  piece: (c, r) => { c.beginPath(); c.ellipse(0, 0, r, r * .8, 0, 0, TAU); c.fill(); c.lineWidth = 1.4; c.globalAlpha *= .5; c.beginPath(); c.ellipse(0, 0, r * .6, r * .45, 0, 0, TAU); c.strokeStyle = '#5a3500'; c.stroke(); },
  brique: (c, r) => { c.fillRect(-r * 1.2, -r * .7, 2.4 * r, 1.4 * r); }
};
let couche = null;
const pluie = (sources, t) => { if (couche) couche.remove(); const cv = couche = document.createElement('canvas'); cv.id = 'fete'; document.body.append(cv); const w = innerWidth, h = innerHeight, c = toile(cv, w, h), t0 = performance.now(), forme = FORMES[t.particule.forme], L = [];
  sources.forEach(s => { for (let i = 0; i < s.nb; i++) { const a = Math.random() * TAU, v = s.R * (.5 + Math.random() * 2); L.push({ x: s.x, y: s.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - s.R * 1.3, d: s.apres || 0, r: 3.5 + Math.random() * 5, tour: (Math.random() - .5) * 9, coul: t.particule.couls[i % t.particule.couls.length], vie: 1.1 + Math.random() * .8 }); } });
  const g = t.particule.chute ?? 1, pas = z => { if (!cv.isConnected) return; c.clearRect(0, 0, w, h); let reste = false; L.forEach(p => { const u = (z - t0 - p.d) / 1000; if (u < p.vie) reste = true; if (u < 0 || u >= p.vie) return; const f = (1 - Math.exp(-2.2 * u)) / 2.2; c.save(); c.translate(p.x + p.vx * f, p.y + p.vy * f + 260 * g * u * u); c.rotate(p.tour * u); c.globalAlpha = Math.min(1, 2 * (1 - u / p.vie)); c.fillStyle = c.strokeStyle = p.coul; forme(c, p.r); c.restore(); }); if (reste) requestAnimationFrame(pas); else { cv.remove(); if (couche === cv) couche = null; } }; requestAnimationFrame(pas); };
/* façons de relier deux lieux sur la carte (grand écran) */
const TRAJETS = {
  droit: (a, b) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,
  vague: (a, b) => { const d = (b[0] - a[0]) / 2; return `M${a[0]} ${a[1]}C${a[0] + d} ${a[1]} ${a[0] + d} ${b[1]} ${b[0]} ${b[1]}`; },
  bond: (a, b) => `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 80} ${b[0]} ${b[1]}`,
  marche: (a, b) => { const m = (a[0] + b[0]) / 2; return `M${a[0]} ${a[1]}H${m}V${b[1]}H${b[0]}`; }
};
window.creeUnivers = t => { const svg = (k, c = '') => `<svg viewBox="0 0 28 28" aria-hidden="true"${c}>${t.objets[k].svg}</svg>`, hauteurs = t.hauteurs || [215, 130, 215, 130, 215, 130];
  window.UNIVERS = {
    css: { surVif: '#22170a', ...t.css }, mots: { retour: 'Retour à la carte', rate: 'Pas cette fois', ...t.mots }, guide: `<svg viewBox="0 0 76 80" aria-hidden="true">${t.guide}</svg>`, lieux: t.lieux, objets: t.objets,
    graphe: { fond: t.css.panneau, grille: t.grille || t.css.trait, axe: t.css.doux, doux: t.css.doux, texte: t.css.texte, vif: t.courbe || t.css.vif, bien: t.css.bien, alerte: t.css.alerte },
    mobile: (k = 0) => svg(k), vignetteObjet: k => svg(k),
    carte(large, nb, fait) { const W = large ? 900 : 360, H = large ? 400 : 590, pos = Array.from({ length: nb }, (_, i) => large ? [78 + i * 149, hauteurs[i]] : [i % 2 ? 292 : 68, 548 - i * 97]);
      let fond = ''; for (let i = 0; i < nb - 1; i++) { const a = pos[i], b = pos[i + 1], d = large ? TRAJETS[t.trajet || 'vague'](a, b) : `M${a[0]} ${a[1] - 34}Q${(a[0] + b[0]) / 2} ${b[1] + 18} ${b[0]} ${b[1] + 36}`; fond += `<path d="${d}" fill="none" stroke="${i < fait ? t.css.vif : t.css.doux}" stroke-width="3" stroke-linecap="round" ${i < fait ? '' : `stroke-dasharray="${t.pointille || '1 10'}"`}/>`; }
      return { W, H, pos, fond }; },
    decor(cv, { calme }) { let w, h, c, fixe, actif = true, der = 0;
      const peint = () => { w = innerWidth; h = innerHeight; fixe = document.createElement('canvas'); const f = toile(fixe, w, h), g = f.createLinearGradient(0, 0, 0, h); t.ciel.forEach((k, i) => g.addColorStop(i / (t.ciel.length - 1), k)); f.fillStyle = g; f.fillRect(0, 0, w, h); t.peint(f, w, h, graine(7), Math.max(w, 620) / 100); f.globalAlpha = 1; c = toile(cv, w, h); c.drawImage(fixe, 0, 0, w, h); if (t.anime) t.anime(c, w, h, 4, Math.max(w, 620) / 100); c.globalAlpha = 1; };
      const pas = z => { if (!actif) return; if (!document.hidden && z - der > 40) { der = z; c.globalAlpha = 1; c.drawImage(fixe, 0, 0, w, h); t.anime(c, w, h, z / 1000, Math.max(w, 620) / 100); c.globalAlpha = 1; } requestAnimationFrame(pas); };
      peint(); addEventListener('resize', peint); const bouge = !calme && t.anime; if (bouge) requestAnimationFrame(pas);
      return { pause: b => { const avant = actif; actif = !b; if (bouge && !avant && actif) requestAnimationFrame(pas); } }; },
    fete({ calme, nb }) { if (calme) return; const m = Math.min(innerWidth, innerHeight); pluie(Array.from({ length: Math.min(nb, 10) }, (_, i) => ({ x: innerWidth * (.15 + Math.random() * .7), y: innerHeight * (.15 + Math.random() * .3), R: m * .32, nb: 26, apres: i * 220 })), t); },
    succes({ cv, scene, trace, calme, plein }) { if (calme) return; let x = innerWidth / 2, y; if (cv && scene && scene.eclat) { const b = cv.getBoundingClientRect(), v = trace(); x = b.left + v.px(scene.eclat[0]); y = b.top + v.py(scene.eclat[1]); } else y = Math.max(110, document.querySelector('.retour h3').getBoundingClientRect().top - 120); pluie([{ x, y, R: plein ? 150 : 100, nb: plein ? 34 : 18 }], t); }
  }; };
})();
