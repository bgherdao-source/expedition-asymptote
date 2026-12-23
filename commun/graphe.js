/* Graphiques sur canvas. Une scène est un objet :
   fen [x0,x1,y0,y1] (défaut -6..6), pas [px,py], f (courbe principale), poles, courbes [{f,de,a,c,tir,l}], av, ah, droites [[m,p]], points, trous,
   noms [[x,y,texte]], bandes [[a,b]] (portions de l'axe Ox en évidence), cible [x,y], viseur [x,y], fantome {f}, sol (vrai : hachures sous l'axe Ox),
   axePi (vrai : l'unité de l'axe Ox est π, écrire f en conséquence : f = u => sin(u·π)), aires [{f, g, a, b, c}] (entre f et g, g = 0 par défaut), segments [[[x,y],[x,y],couleur,pointillé]], vecteurs (idem), cercles [[x,y,r,couleur]] */
window.GRAPHE = (function () {
'use strict';
const { n } = window.OUTILS;
function dessine(cv, sc, C) {
  const T = cv.clientWidth || 340, r = Math.min(devicePixelRatio || 1, 3), c = cv.getContext('2d'); cv.width = cv.height = T * r; c.setTransform(r, 0, 0, r, 0, 0);
  const [x0, x1, y0, y1] = sc.fen || [-6, 6, -6, 6], [dx, dy] = sc.pas || [1, 1], px = x => (x - x0) / (x1 - x0) * T, py = y => T - (y - y0) / (y1 - y0) * T;
  const trait = (pts, coul, l, tir) => { c.save(); c.strokeStyle = coul; c.lineWidth = l; c.lineJoin = 'round'; c.setLineDash(tir || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(px(x), py(y)) : c.moveTo(px(x), py(y))); c.stroke(); c.restore(); };
  c.clearRect(0, 0, T, T);
  const xs = [], ys = []; for (let x = Math.ceil(x0 / dx) * dx; x <= x1 + 1e-9; x += dx) xs.push(Math.round(x * 1e6) / 1e6); for (let y = Math.ceil(y0 / dy) * dy; y <= y1 + 1e-9; y += dy) ys.push(Math.round(y * 1e6) / 1e6);
  xs.forEach(x => trait([[x, y0], [x, y1]], C.grille, 1)); ys.forEach(y => trait([[x0, y], [x1, y]], C.grille, 1));
  const PIT = v => { for (const d of [1, 2, 3, 4, 6, 12]) { const a = Math.round(v * d); if (Math.abs(v * d - a) < 1e-6) return `${a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : Math.abs(a)}π${d > 1 ? '/' + d : ''}`; } return n(v); };
  if (sc.sol) { c.fillStyle = C.grille; c.fillRect(0, py(0), T, T - py(0)); }
  trait([[x0, 0], [x1, 0]], C.axe, 1.6); trait([[0, y0], [0, y1]], C.axe, 1.6);
  (sc.bandes || []).forEach(([a, b]) => trait([[Math.max(a, x0), 0], [Math.min(b, x1), 0]], C.bien, 6));
  c.fillStyle = C.doux; c.font = '11px system-ui'; c.textAlign = 'center'; c.textBaseline = 'top'; xs.forEach(x => { if (x && x > x0 && x < x1) c.fillText(sc.axePi ? PIT(x) : n(x), px(x), Math.min(T - 14, Math.max(2, py(0) + 5))); });
  c.textAlign = 'right'; c.textBaseline = 'middle'; ys.forEach(y => { if (y && y > y0 && y < y1) c.fillText(n(y), Math.max(px(0) - 5, 16), py(y)); });
  (sc.av || []).forEach(a => trait([[a, y0], [a, y1]], C.alerte, 2, [7, 5])); (sc.ah || []).forEach(b => trait([[x0, b], [x1, b]], C.bien, 2, [7, 5]));
  (sc.droites || []).forEach(([m, p]) => trait([[x0, m * x0 + p], [x1, m * x1 + p]], C.bien, 2.4));
  const E = y1 - y0, courbe = (f, poles, de, a, coul, l, tir) => { const b = [Math.max(de, x0), ...(poles || []).filter(p => p > x0 && p < x1).sort((u, v) => u - v), Math.min(a, x1)], e = (x1 - x0) * 1e-4;
    for (let k = 0; k < b.length - 1; k++) { const pts = [], N = 240, u = b[k] + (k ? e : 0), v = b[k + 1] - (k < b.length - 2 ? e : 0); for (let i = 0; i <= N; i++) { const x = u + (v - u) * i / N, y = f(x); if (isFinite(y)) pts.push([x, Math.max(y0 - 4 * E, Math.min(y1 + 4 * E, y))]); } trait(pts, coul, l, tir); } };
  (sc.aires || []).forEach(e => { const g = e.g || (() => 0), N = 120; c.save(); c.globalAlpha = .38; c.fillStyle = C[e.c] || C.bien; c.beginPath(); for (let i = 0; i <= N; i++) { const x = e.a + (e.b - e.a) * i / N; c.lineTo(px(x), py(e.f(x))); } for (let i = N; i >= 0; i--) { const x = e.a + (e.b - e.a) * i / N; c.lineTo(px(x), py(g(x))); } c.fill(); c.restore(); });
  (sc.cercles || []).forEach(([x, y, q, k]) => { c.beginPath(); c.ellipse(px(x), py(y), q * T / (x1 - x0), q * T / (y1 - y0), 0, 0, 7); c.strokeStyle = C[k] || C.vif; c.lineWidth = 2.6; c.stroke(); });
  (sc.segments || []).forEach(([a, b, k, tir]) => trait([a, b], C[k] || C.bien, 2.6, tir ? [6, 5] : null));
  (sc.vecteurs || []).forEach(([a, b, k]) => { trait([a, b], C[k] || C.bien, 2.6); const X = px(b[0]), Y = py(b[1]), w = Math.atan2(Y - py(a[1]), X - px(a[0])); c.fillStyle = C[k] || C.bien; c.beginPath(); c.moveTo(X, Y); c.lineTo(X - 12 * Math.cos(w - .42), Y - 12 * Math.sin(w - .42)); c.lineTo(X - 12 * Math.cos(w + .42), Y - 12 * Math.sin(w + .42)); c.fill(); });
  if (sc.fantome) courbe(sc.fantome.f, sc.fantome.poles, x0, x1, C.texte, 3, [3, 6]);
  (sc.courbes || []).forEach(k => courbe(k.f, k.poles, k.de ?? x0, k.a ?? x1, C[k.c] || C.vif, k.l || 2.8, k.tir));
  if (sc.f) courbe(sc.f, sc.poles, sc.de ?? x0, sc.a ?? x1, C.vif, 2.8);
  const rond = (x, y, plein) => { c.beginPath(); c.arc(px(x), py(y), 5.5, 0, 7); c.fillStyle = plein ? C.vif : C.fond; c.fill(); c.strokeStyle = C.vif; c.lineWidth = 2.5; c.stroke(); };
  (sc.trous || []).forEach(p => rond(...p, false)); (sc.points || []).forEach(p => rond(...p, true));
  c.font = 'italic 15px "Cambria Math",Cambria,serif'; c.fillStyle = C.texte; c.textAlign = 'left'; c.textBaseline = 'bottom'; (sc.noms || []).forEach(([x, y, t]) => c.fillText(t, Math.min(px(x) + 8, T - 14 * t.length), Math.max(20, py(y) - 6)));
  if (sc.cible) { const [x, y] = sc.cible; [13, 8, 3].forEach((q, i) => { c.beginPath(); c.arc(px(x), py(y), q, 0, 7); c.fillStyle = i % 2 ? C.fond : C.alerte; c.fill(); }); }
  if (sc.viseur) { const [x, y] = sc.viseur; c.strokeStyle = C.bien; c.lineWidth = 2.5; c.beginPath(); c.arc(px(x), py(y), 12, 0, 7); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(px(x) + a * 9, py(y) + b * 9); c.lineTo(px(x) + a * 19, py(y) + b * 19); } c.stroke(); }
  return { c, px, py, T, fen: [x0, x1, y0, y1], inverse: (u, v) => [x0 + u * (x1 - x0), y1 - v * (y1 - y0)] };
}
return { dessine };
})();
