(function () {
'use strict';
const { SECTEURS, melange, nombre } = window.JEU;
const ADRESSE = 'https://bgherdao-source.github.io/expedition-asymptote/';
const app = document.getElementById('app'), calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const bt = (h, c, f) => { const b = el('button', c, h); b.type = 'button'; b.onclick = f; return b; };
const prof = /[?&]prof\b/.test(location.search);

/* ---------- sauvegarde sur l'appareil ---------- */
const NQ = 5, SEUIL = 3, CLE = 'expedition-asymptote', vide = () => ({ etoiles: [0, 0, 0, 0, 0, 0], stats: SECTEURS.map(() => [0, 0]), vus: SECTEURS.map(() => []), deja: SECTEURS.map(() => []), cristaux: 0, coques: [0], coque: 0, son: true, record: 0 });
let S = vide();
try { const s = JSON.parse(localStorage.getItem(CLE)); if (s && Array.isArray(s.etoiles) && s.etoiles.length === 6) S = Object.assign(S, s); } catch (e) { /* navigation privée */ }
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* rien */ } };
const ouvert = i => prof || i === 0 || S.etoiles[i - 1] > 0;

/* ---------- son ---------- */
let ac;
const notes = (l, type = 'triangle') => { if (!S.son) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); l.forEach(([f, t, d]) => { const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + t;
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.12, t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + d); }); } catch (e) { /* pas de son */ } };
const son = { ok: () => notes([[523, 0, .15], [784, .1, .25]]), non: () => notes([[196, 0, .25], [147, .14, .3]], 'sawtooth'), fin: () => notes([[523, 0, .2], [659, .15, .2], [784, .3, .2], [1047, .45, .5]]), clic: () => notes([[660, 0, .05]]) };

/* ---------- dessins ---------- */
const COQUES = [['Zénon', 0, '#eef3ea', '#ff7a63'], ['Achille', 100, '#f4b740', '#eef3ea'], ['Tortue', 200, '#7ddcb0', '#f4b740'], ['Flèche', 350, '#ff7a63', '#f4b740'], ['Infini', 500, '#9cc9f5', '#ff7a63']];
const FORMES = ['M4 14 L22 6 Q38 8 46 16 Q38 24 22 26 L4 18Z', 'M2 6 L24 9 Q40 10 47 16 Q40 22 24 23 L2 26 L10 16Z', 'M6 16 Q8 3 26 4 Q42 6 46 16 Q42 26 26 28 Q8 29 6 16Z', 'M2 3 L47 16 L2 29 L13 16Z', 'M4 16 Q4 5 14 5 Q22 5 26 12 Q32 6 40 8 Q47 11 47 16 Q47 21 40 24 Q32 26 26 20 Q22 27 14 27 Q4 27 4 16Z'];
const vaisseau = (k = S.coque) => `<svg viewBox="0 0 50 32" aria-hidden="true"><path d="M4 16 L-4 12 L-1 16 L-4 20Z" fill="${COQUES[k][3]}"/><path d="${FORMES[k]}" fill="${COQUES[k][2]}"/><circle cx="33" cy="16" r="4" fill="#0a1a20"/></svg>`;
const ROBOT = `<svg viewBox="0 0 64 70" aria-hidden="true"><path d="M32 4v10" stroke="#a9bfbd" stroke-width="3"/><circle cx="32" cy="5" r="4" fill="#ff7a63"/><rect x="6" y="14" width="52" height="38" rx="12" fill="#eef3ea"/><rect x="13" y="22" width="38" height="20" rx="8" fill="#0a1a20"/><circle cx="24" cy="32" r="4" fill="#7ddcb0"/><circle cx="40" cy="32" r="4" fill="#7ddcb0"/><path d="M18 56h28l5 12H13z" fill="#a9bfbd"/></svg>`;
const ASTRES = [
 '<circle cx="30" cy="30" r="22" fill="#7ddcb0"/><path d="M9 24q20 9 43 0M10 37q20 8 41 0" stroke="#3b8f70" stroke-width="4" fill="none"/>',
 '<ellipse cx="30" cy="30" rx="30" ry="9" fill="none" stroke="#ff7a63" stroke-width="4" transform="rotate(-18 30 30)"/><circle cx="30" cy="30" r="16" fill="#02080a" stroke="#ff7a63" stroke-width="2"/>',
 '<path d="M8 30a22 22 0 0 1 44 0z" fill="#f4b740"/><path d="M0 30h60M8 37h44M16 44h28" stroke="#f4b740" stroke-width="3"/>',
 '<path d="M30 8a22 22 0 0 0-6 43l4-12-6-8 9-9z" fill="#9cc9f5"/><path d="M36 9a22 22 0 0 1-3 43l3-13-6-7 9-9z" fill="#6ba2d6"/>',
 '<circle cx="30" cy="30" r="20" fill="#e59a7f"/><path d="M4 52L56 8" stroke="#eef3ea" stroke-width="3" stroke-dasharray="7 5"/>',
 '<circle cx="30" cy="30" r="27" fill="none" stroke="#f4b740" stroke-width="2" stroke-dasharray="3 6"/><circle cx="30" cy="30" r="20" fill="none" stroke="#ff7a63" stroke-width="5"/><circle cx="30" cy="30" r="12" fill="#02080a"/><path d="M22 30c0-6 7-6 8 0s8 6 8 0-7-6-8 0-8 6-8 0" stroke="#eef3ea" stroke-width="2" fill="none"/>'];

/* ---------- ciel étoilé ---------- */
const ciel = document.getElementById('ciel');
const etoiles = Array.from({ length: 130 }, () => [Math.random(), Math.random(), Math.random() ** 3 * 1.5 + .4]);
const peintCiel = () => { const r = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight, c = ciel.getContext('2d'); ciel.width = w * r; ciel.height = h * r; c.scale(r, r);
  etoiles.forEach(([x, y, t]) => { c.globalAlpha = .25 + t / 3; c.fillStyle = '#eef3ea'; c.beginPath(); c.arc(x * w, y * h, t, 0, 7); c.fill(); }); };
addEventListener('resize', peintCiel); peintCiel();

/* ---------- radar (graphique) ---------- */
const V = 6; // la fenêtre va de -6 à 6
function radar(cv, sc, vais) {
  const T = cv.clientWidth || 340, r = Math.min(devicePixelRatio || 1, 3), c = cv.getContext('2d'); cv.width = cv.height = T * r; c.setTransform(r, 0, 0, r, 0, 0);
  const u = T / (2 * V), px = x => T / 2 + x * u, py = y => T / 2 - y * u;
  c.clearRect(0, 0, T, T); c.lineWidth = 1; c.strokeStyle = '#1c3d47';
  for (let i = -V + 1; i < V; i++) { c.beginPath(); c.moveTo(px(i), 0); c.lineTo(px(i), T); c.moveTo(0, py(i)); c.lineTo(T, py(i)); c.stroke(); }
  c.strokeStyle = '#7f9b9e'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, py(0)); c.lineTo(T, py(0)); c.moveTo(px(0), 0); c.lineTo(px(0), T); c.stroke();
  c.fillStyle = '#a9bfbd'; c.font = '11px system-ui'; c.textAlign = 'center'; c.textBaseline = 'top';
  for (let i = -V + 1; i < V; i++) if (i) { c.fillText(nombre(i), px(i), py(0) + 4); }
  c.textAlign = 'right'; c.textBaseline = 'middle'; for (let i = -V + 1; i < V; i++) if (i) c.fillText(nombre(i), px(0) - 5, py(i));
  const droite = (x0, y0, x1, y1, coul, tir = [7, 5], l = 2) => { c.save(); c.strokeStyle = coul; c.lineWidth = l; c.setLineDash(tir); c.beginPath(); c.moveTo(px(x0), py(y0)); c.lineTo(px(x1), py(y1)); c.stroke(); c.restore(); };
  (sc.av || []).forEach(a => droite(a, -V, a, V, '#ff7a63')); (sc.ah || []).forEach(b => droite(-V, b, V, b, '#7ddcb0'));
  if (sc.ao) droite(-V, -V * sc.ao[0] + sc.ao[1], V, V * sc.ao[0] + sc.ao[1], '#7ddcb0');
  const courbe = (f, poles, de, a, coul, l, tir) => { c.save(); c.strokeStyle = coul; c.lineWidth = l; c.lineJoin = 'round'; c.setLineDash(tir || []); 
    const b = [Math.max(de, -V), ...(poles || []).filter(p => p > -V && p < V).sort((x, y) => x - y), Math.min(a, V)];
    for (let k = 0; k < b.length - 1; k++) { c.beginPath(); let trace = false; const N = 260; for (let i = 0; i <= N; i++) { let x = b[k] + (b[k + 1] - b[k]) * i / N; if (i === 0 && k) x += 1e-3; if (i === N && k < b.length - 2) x -= 1e-3;
      const y = Math.max(-60, Math.min(60, f(x))); trace ? c.lineTo(px(x), py(y)) : c.moveTo(px(x), py(y)); trace = true; } c.stroke(); } c.restore(); };
  if (sc.fantome) courbe(sc.fantome.f, sc.fantome.poles, -V, V, '#eef3ea', 3, [3, 6]);
  if (sc.f) courbe(sc.f, sc.poles, -V, V, '#f4b740', 2.8);
  (sc.morceaux || []).forEach(m => courbe(m.f, [], m.de, m.a, '#f4b740', 2.8));
  if (sc.mur !== undefined) droite(sc.mur, -V, sc.mur, V, '#ff7a63', [], 4);
  if (sc.horizon !== undefined) droite(-V, sc.horizon, V, sc.horizon, '#7ddcb0', [], 4);
  if (sc.route) droite(-V, -V * sc.route[0] + sc.route[1], V, V * sc.route[0] + sc.route[1], '#7ddcb0', [], 3);
  (sc.trous || []).forEach(([x, y]) => { c.beginPath(); c.arc(px(x), py(y), 5.5, 0, 7); c.fillStyle = '#0d2229'; c.fill(); c.strokeStyle = '#f4b740'; c.lineWidth = 2.5; c.stroke(); });
  (sc.points || []).forEach(([x, y]) => { c.beginPath(); c.arc(px(x), py(y), 5.5, 0, 7); c.fillStyle = '#f4b740'; c.fill(); });
  if (sc.viseur) { const [x, y] = sc.viseur; c.strokeStyle = '#7ddcb0'; c.lineWidth = 2.5; c.beginPath(); c.arc(px(x), py(y), 12, 0, 7); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(px(x) + a * 9, py(y) + b * 9); c.lineTo(px(x) + a * 19, py(y) + b * 19); } c.stroke(); }
  if (vais) { c.save(); c.translate(px(vais[0]), py(vais[1])); c.rotate(vais[2]); c.scale(.62, .62); c.translate(-25, -16); c.fillStyle = COQUES[S.coque][3]; c.fill(new Path2D('M4 16L-8 10L-3 16L-8 22Z')); c.fillStyle = COQUES[S.coque][2]; c.fill(new Path2D(FORMES[S.coque])); c.restore(); }
}
function vol(cv, sc) { // après une bonne réponse, le vaisseau suit la courbe
  const seg = sc.f ? [[sc.f, sc.poles || []]] : null; if (!seg || calme) return radar(cv, sc);
  const [f, poles] = seg[0], saut = x => poles.some(p => Math.abs(p - x) < .02), t0 = performance.now();
  const pas = t => { if (!cv.isConnected) return; const k = Math.min(1, (t - t0) / 1900), x = -V + 2 * V * k; if (k >= 1) return radar(cv, sc);
    const y = f(x), d = (f(x + .01) - y) / .01; radar(cv, sc, Math.abs(y) < V + 1 && !saut(x) ? [x, y, -Math.atan(d)] : null); requestAnimationFrame(pas); };
  requestAnimationFrame(pas);
}

/* ---------- pages ---------- */
let touches = null, auRetaille = null;
addEventListener('keydown', e => { if (touches && !e.ctrlKey && !e.metaKey && !e.altKey) touches(e); });
addEventListener('resize', () => auRetaille && auRetaille());
const page = (...n) => { touches = auRetaille = null; document.body.classList.toggle('en-defi', n[0].className === 'hud'); app.replaceChildren(...n); scrollTo(0, 0); const h = app.querySelector('h1,h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
const robot = t => el('div', 'robot', ROBOT + `<p>${t}</p>`);
const boite = (...n) => { const p = el('section', 'page'); p.append(...n); return p; };
const rangee = (...n) => { const r = el('div', 'rangee'); r.append(...n); return r; };

/* retour vers la page de tous les jeux */
const tous = () => [bt('← Tous les jeux', 'lien', () => { location.href = '../index.html'; })];
function accueil() {
  const a = el('section', 'accueil', `<div style="width:120px">${vaisseau()}</div><h1>Expédition <span>Asymptote</span></h1><p>La sonde Hypatie s'est perdue au bord de l'infini. Pars à sa recherche avec tes limites et tes asymptotes.</p>`);
  const debut = S.etoiles.every(e => !e);
  a.append(rangee(bt(debut ? "Commencer l'expédition" : "Reprendre l'expédition", 'fort', carte), bt('Inviter par QR code', '', partage), ...tous()));
  a.append(el('p', '', `<small>Pas de compte : ta progression reste sur cet appareil. Version 8.</small>`)); page(a);
}
function partage() {
  const i = el('img', 'qr'); i.src = 'qr.svg'; i.alt = 'QR code du jeu'; const l = el('p', '', `<a href="${ADRESSE}" style="color:var(--ambre);word-break:break-all">${ADRESSE.replace('https://', '')}</a>`);
  page(boite(el('h2', '', 'Embarque un équipier'), el('p', '', "Scanne ce code avec l'appareil photo d'un téléphone."), i, l, rangee(bt('Retour', 'fort', accueil))));
}
const etoile = n => '★'.repeat(n) + '☆'.repeat(3 - n);
function carte() {
  const large = matchMedia('(min-width:760px)').matches;
  // la route est elle-même une courbe qui s'approche d'une asymptote
  const W = large ? 900 : 360, H = large ? 440 : 560, pos = SECTEURS.map((_, i) => { if (large) { const x = 80 + i * 148; return [x, 52 + 15000 / (x - 20) + (i ? 0 : 20)]; } const y = 510 - i * 92; return [312 - 9300 / (560 - y - 12), y]; });
  pos.forEach(p => { p[0] = Math.max(44, p[0]); p[1] = Math.min(H - 110 * large - 30, p[1]); });
  const c = el('div', 'carte'), fait = S.etoiles.filter(e => e).length, d = pts => pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('');
  const lisse = pts => { let s = `M${pts[0]}`; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], e = pts[i + 1], f = pts[Math.min(pts.length - 1, i + 2)]; s += `C${b[0] + (e[0] - a[0]) / 6} ${b[1] + (e[1] - a[1]) / 6} ${e[0] - (f[0] - b[0]) / 6} ${e[1] - (f[1] - b[1]) / 6} ${e[0]} ${e[1]}`; } return s; };
  c.innerHTML = `<svg class="fond" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path d="${large ? `M0 28H${W}` : `M336 0V${H}`}" stroke="#ff7a63" stroke-width="1.5" stroke-dasharray="7 6"/><text ${large ? `x="6" y="19"` : `x="328" y="548" text-anchor="end"`} fill="#ff7a63" font-size="13">Bord de la carte</text><path d="${lisse(pos)}" fill="none" stroke="#31545e" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>${fait ? `<path d="${lisse(pos.slice(0, Math.min(6, fait + 1)))}" fill="none" stroke="#f4b740" stroke-width="3"/>` : ''}</svg>`;
  SECTEURS.forEach((s, i) => { const o = ouvert(i), b = bt(`<svg viewBox="0 0 60 60" aria-hidden="true">${ASTRES[i]}</svg><span class="nom">${s.nom}<small>${s.but}</small><span class="et" aria-label="${S.etoiles[i]} étoile(s) sur 3">${o ? etoile(S.etoiles[i]) : '🔒'}</span></span>`, 'planete' + (!large && pos[i][0] > 180 ? ' g' : '') + (o && !S.etoiles[i] ? ' cible' : ''), () => briefing(i));
    b.disabled = !o; b.style.left = pos[i][0] / W * 100 + '%'; b.style.top = pos[i][1] / H * 100 + '%'; c.append(b); });
  const t = el('div', 'entete'); t.append(el('h2', '', 'Carte de navigation'), el('span', 'solde', `${S.cristaux} cristaux`));
  const p = prochain(), va = el('div', 'rangee'); va.append(bt(p < 0 ? 'Tous les niveaux sont franchis : réviser' : `Jouer le niveau ${p + 1} : ${SECTEURS[p].nom} →`, 'fort', p < 0 ? revision : () => briefing(p)));
  const lib = bt(ouvert(1) ? 'Révision mélangée' : 'Révision (dès le niveau 2)', '', revision); lib.disabled = !ouvert(1);
  const b = el('div', 'barre'); b.append(lib, bt('Hangar', '', hangar), bt('Journal de bord', '', journal), bt(S.son ? 'Son : oui' : 'Son : non', '', e => { S.son = !S.son; garde(); e.target.textContent = S.son ? 'Son : oui' : 'Son : non'; son.clic(); }));
  const f = el('nav', 'fil'); f.setAttribute('aria-label', 'Retour'); f.append(...tous());
  page(...(f.children.length ? [f] : []), t, c, va, b); let l = large; auRetaille = () => { if (matchMedia('(min-width:760px)').matches !== l) carte(); };
}
function briefing(i) {
  const s = SECTEURS[i], m = el('div', 'memo', `<h3>À retenir</h3>${s.memo}`);
  page(boite(el('h2', '', s.nom), robot(s.recit), m, el('p', '', `<small>${NQ} questions. ` + (S.etoiles[i] ? 'Les questions changent à chaque partie.' : `Réponds aux ${NQ} : il faut au moins ${SEUIL} bonnes réponses pour ${i < SECTEURS.length - 1 ? 'ouvrir le niveau suivant' : 'terminer le jeu'}.`) + '</small>'), rangee(bt(s.boss ? 'Affronter la Singularité' : 'Décoller', 'fort', () => mission(i)), bt('Retour à la carte', 'lien', carte))));
}
function hangar() {
  const g = el('div', 'hangar'); COQUES.forEach((q, k) => { const a = S.coques.includes(k), b = bt(`${vaisseau(k)}<b>${q[0]}</b><small>${a ? (S.coque === k ? 'En service' : 'Choisir') : q[1] + ' cristaux'}</small>`, '', () => { if (!a) { S.cristaux -= q[1]; S.coques.push(k); son.fin(); } else son.clic(); S.coque = k; garde(); hangar(); });
    b.disabled = !a && S.cristaux < q[1]; b.setAttribute('aria-pressed', S.coque === k); g.append(b); });
  page(boite(el('h2', '', 'Hangar'), el('p', '', `Tu as ${S.cristaux} cristaux. Une bonne réponse du premier coup en rapporte 10.`), g, rangee(bt('Retour à la carte', 'fort', carte))));
}
function journal() {
  const t = el('table', '', `<tr><th>Secteur</th><th>Étoiles</th><th>Du premier coup</th></tr>` + SECTEURS.map((s, i) => { const [a, b] = S.stats[i]; return `<tr><td>${s.but}</td><td>${S.etoiles[i]} / 3</td><td>${b ? `${a} / ${b} (${Math.round(100 * a / b)} %)` : '–'}</td></tr>`; }).join(''));
  const faible = S.stats.map(([a, b], i) => [b ? a / b : 2, i]).sort((x, y) => x[0] - y[0])[0], j = new Date();
  const p = el('p', '', faible[0] < .75 ? `Conseil de LIM-1 : retravaille « ${SECTEURS[faible[1]].but} ».` : S.stats.some(s => s[1]) ? 'Beau parcours. Continue !' : 'Aucun vol enregistré pour le moment.');
  const bilan = el('div', 'memo bilan'); if (S.stats.some(s => s[1])) bilan.innerHTML = `<h3>Ton code de bilan</h3><b class="code">${CODE.ecrire(S.etoiles, S.stats)}</b><small>Recopie-le à côté de ton nom et donne-le à ton professeur. Il contient seulement tes étoiles, tes pourcentages et ton nombre de questions.</small>`; else bilan.hidden = true;
  let sur = false; const raz = bt('Tout effacer', 'lien', () => { if (!sur) { sur = true; raz.textContent = 'Confirmer : effacer ma progression'; return; } S = vide(); garde(); accueil(); });
  page(boite(el('h2', '', 'Journal de bord'), el('p', '', `Résultats au ${j.toLocaleDateString('fr-BE')}.`), t, p, bilan, rangee(bt('Retour à la carte', 'fort', carte), raz)));
}

/* ---------- mission ---------- */
/* Règle (valable pour tous les jeux) : une série de NQ questions, à faire jusqu'au bout. SEUIL bonnes réponses au moins ouvrent le niveau suivant ; sinon, nouvelle série avec d'autres questions. Une question montrée ne revient jamais. */
const montre = (i, k, e) => { S.deja[i].push(e); S.vus[i][k] = (S.vus[i][k] || 0) + 1; garde(); };
const note = (i, r) => { S.stats[i][1]++; if (r === 2) S.stats[i][0]++; S.cristaux += r * 5; garde(); return ''; };
const empreinte = q => { const t = [q.q, ...String(q.expl).split(/[ ;.]+/).sort(), ...(q.opts || []).slice().sort(), ...(q.rows || []).map(r => r.l).sort(), ...(q.L || []).slice().sort(), ...(q.lignes || [])].join('|'); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const neuve = (g, deja) => { for (let t = 0; t < 200; t++) { const q = g(), e = empreinte(q); if (!deja.includes(e)) return { q, e }; } return null; };
function tirer(i) { // NQ questions d'idées différentes, les modèles les moins vus d'abord
  const s = SECTEURS[i], idee = k => s.idees ? s.idees[k] : k, ordre = melange([...s.q.keys()]).sort((a, b) => (S.vus[i][a] || 0) - (S.vus[i][b] || 0));
  for (const strict of [true, false]) { const l = []; for (const k of ordre) if (l.length < NQ && !(strict && l.some(x => idee(x.k) === idee(k)))) { const x = neuve(s.q[k], S.deja[i]); if (x) l.push({ k, ...x }); } if (l.length === NQ) return melange(l); }
  S.deja[i] = []; return tirer(i); // des centaines de questions, toutes vues : on repart à zéro
}
function mission(i) {
  const liste = tirer(i), res = [];
  const suite = () => {
    if (res.length === NQ) return res.filter(r => r).length >= SEUIL ? victoire(i, res) : presque(i, res);
    const { q, k, e } = liste[res.length]; montre(i, k, e);
    defi(q, { part: res.length / NQ, res, nb: NQ, mot: SECTEURS[i].boss ? `Singularité stable à ${Math.round(100 - 100 * res.length / NQ)} %` : '', quitter: carte, suite, fini: r => { res.push(r); return note(i, r); } });
  }; suite();
}
const score = b => `<b>${b} bonne${b > 1 ? 's' : ''} réponse${b > 1 ? 's' : ''} sur ${NQ}</b>`;
function presque(i, res) {
  page(boite(el('h2', '', 'Presque !'), robot(`Tu as ${score(res.filter(r => r).length)}. ` + (S.etoiles[i] ? 'Le niveau suivant reste ouvert.' : `Il en faut au moins ${SEUIL} pour ${i < SECTEURS.length - 1 ? `ouvrir le niveau « ${SECTEURS[i + 1].nom} »` : 'terminer le jeu'}. Relis le rappel, puis essaie une nouvelle série : les questions seront différentes.`)),
    el('div', 'memo', `<h3>À retenir</h3>${SECTEURS[i].memo}`), rangee(bt(`Nouvelle série de ${NQ} questions`, 'fort', () => mission(i)), bt('Retour à la carte', 'lien', carte))));
}
function victoire(i, res) {
  const taux = res.filter(r => r === 2).length / NQ, gain = res.reduce((s, r) => s + r * 5, 0);
  const e = taux >= .8 ? 3 : taux >= .6 ? 2 : 1; S.etoiles[i] = Math.max(S.etoiles[i], e); garde(); son.fin();
  const et = el('div', 'etoiles', '<b>★</b>'.repeat(e) + '★'.repeat(3 - e)); et.setAttribute('role', 'img'); et.setAttribute('aria-label', `${e} étoile${e > 1 ? 's' : ''} sur 3`);
  const fin = i === 5; page(boite(el('h2', '', fin ? 'Hypatie est sauvée !' : 'Secteur franchi'), et, robot(SECTEURS[i].fin), el('p', '', `${score(res.filter(r => r).length)}. ${gain} cristaux gagnés.` + (e < 3 ? ` Pour 3 étoiles : ${Math.ceil(.8 * NQ)} réponses du premier coup sur ${NQ}, sans indice.` : '')),
    rangee(bt(fin ? 'Voir mon journal de bord' : 'Niveau suivant →', 'fort', fin ? journal : () => briefing(i + 1)), bt('Rejouer avec d\'autres questions', 'lien', () => mission(i)), bt('Retour à la carte', 'lien', carte))));
}
/* Révision mélangée : NQ questions prises dans tous les niveaux ouverts, d'idées différentes. Dès le niveau 2 : avec un seul niveau, elle répèterait le niveau 1. */
const prochain = () => SECTEURS.findIndex((_, i) => ouvert(i) && !S.etoiles[i]);
function revision() {
  const vu = e => S.vus[e.i][e.k] || 0, rang = {}, res = []; let gain = 0;
  const liste = melange(SECTEURS.flatMap((s, i) => ouvert(i) ? s.q.map((_, k) => ({ i, k, cle: i + ' ' + (s.idees ? s.idees[k] : k) })) : [])).sort((a, b) => vu(a) - vu(b))
    .filter((e, r, l) => l.findIndex(x => x.cle === e.cle) === r).map(e => ({ ...e, r: rang[e.i] = (rang[e.i] || 0) + 1 })).sort((a, b) => a.r - b.r).map(e => ({ ...e, ...neuve(SECTEURS[e.i].q[e.k], S.deja[e.i]) })).filter(e => e.q).slice(0, NQ);
  const versSuite = () => { const p = prochain(); return p < 0 ? null : () => briefing(p); };
  const suite = () => {
    if (res.length === liste.length) { const p = versSuite(), b = res.filter(r => r).length; son.fin();
      return page(boite(el('h2', '', 'Révision terminée'), robot(`<b>${b}</b> bonne${b > 1 ? 's' : ''} réponse${b > 1 ? 's' : ''} sur ${NQ}, et ${gain} cristaux de plus.`), rangee(...(p ? [bt('Niveau suivant →', 'fort', p)] : []), bt('Réviser encore', p ? 'lien' : 'fort', revision), bt('Retour à la carte', 'lien', carte)))); }
    const { i, k, q, e } = liste[res.length]; montre(i, k, e);
    defi(q, { part: res.length / NQ, res, nb: NQ, mot: `Révision : ${SECTEURS[i].nom}`, quitter: carte, suite, fini: r => { gain += r * 5; res.push(r); return note(i, r); } });
  }; suite();
}

/* ---------- un défi ---------- */
function defi(q, ctx) {
  let essai = 0, clos = false, aide = false;
  const hud = el('div', 'hud'), quit = bt('✕', '', () => { if (clos || quit.dataset.sur) return ctx.quitter(); quit.dataset.sur = 1; dire('indice', 'Abandonner la mission ?', 'Appuie encore une fois sur ✕ pour revenir à la carte. La série sera à recommencer.'); }); quit.setAttribute('aria-label', 'Quitter la mission');
  const piste = el('div', 'piste', `<div class="fait"></div>${vaisseau()}`), avance = p => { piste.children[0].style.width = p * 100 + '%'; piste.children[1].style.left = p * 100 + '%'; }; avance(ctx.part);
  const bou = el('div', 'boucliers'); bou.setAttribute('role', 'img');
  const peintR = () => { bou.innerHTML = Array.from({ length: ctx.nb }, (_, k) => `<b class="pion ${ctx.res[k] === undefined ? (k === ctx.res.length && !clos ? 'ici' : '') : ctx.res[k] ? 'bon' : 'rate'}"></b>`).join(''); bou.setAttribute('aria-label', `Question ${Math.min(ctx.res.length + 1, ctx.nb)} sur ${ctx.nb}`); }; peintR();
  hud.append(quit, piste, bou);
  const graph = q.g || q.draw, zone = el('div', 'defi' + (graph ? ' duo' : '') + (q.type === 'cadrans' ? ' reglage' : '')), enonce = el('div', 'enonce', (ctx.mot ? `<small class="solde">${ctx.mot}</small>` : '') + `<div>${q.q}</div>`), corps = el('div');
  let cv = null, scene = () => q.g; if (graph) { cv = el('canvas', 'radar'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Graphique, de −6 à 6 sur chaque axe'); zone.append(cv); }
  zone.append(enonce, corps);
  const act = el('div', 'action'), ret = el('div'); ret.setAttribute('aria-live', 'polite');
  const val = bt('Valider', 'fort', () => clos ? ctx.suite() : verifier()), ind = bt('Indice', '', () => { aide = true; ind.disabled = true; dire('indice', 'Indice', q.aide); });
  act.append(ret, rangee(ind, val)); page(hud, zone, act);
  const dire = (c, t, h) => { ret.className = 'retour ' + c; ret.innerHTML = `<h3>${t}</h3><p>${h}</p>`; };
  const pret = b => { if (!clos) val.disabled = !b; };
  const J = JOUEURS[q.type](q, corps, { pret, cv, redessine: s => { scene = () => s; radar(cv, s); }, clos: () => clos });
  if (cv && q.g) radar(cv, q.g); auRetaille = () => cv && radar(cv, scene());
  touches = e => { if (e.key === 'Enter') { if (document.activeElement && document.activeElement.tagName === 'BUTTON' && document.activeElement !== val) return; e.preventDefault(); if (!val.disabled) val.click(); } else if (!clos && J.touche) J.touche(e); };
  function verifier() {
    if (val.disabled) return; const r = J.juste();
    if (r || essai) {
      clos = true; J.montre(); ind.remove(); val.disabled = false; val.textContent = 'Continuer'; corps.querySelectorAll('button').forEach(b => b.disabled = true);
      const pts = r ? (essai || aide ? 1 : 2) : 0, mot = ctx.fini(pts), ajout = mot ? ` <b class="suite">${mot}</b>` : ''; peintR();
      if (r) { son.ok(); dire('ok', pts === 2 ? melange(['Exact !', 'Bien vu !', 'Cap parfait !', 'Trajectoire idéale !'])[0] : 'Rattrapé !', q.expl + ajout); } else { son.non(); dire('non', 'Pas cette fois', q.expl + ajout); }
      if (cv) { const s = q.draw ? q.draw(r && J.v ? J.v() : q.ok, true) : q.g; scene = () => s; r ? vol(cv, s) : radar(cv, s); }
      val.focus({ preventScroll: true });
    } else { essai = 1; son.non(); J.rate && J.rate(); dire('indice', 'Pas encore. Encore un essai !', q.aide); ind.disabled = true; }
  }
}
const presse = (b, v) => b.setAttribute('aria-pressed', v);
const JOUEURS = {
  choix(q, z, o) { let c = -1; const large = q.fixe || q.opts.some(t => t.length > 260), g = el('div', 'options' + (large ? ' large' : '')); const B = q.opts.map((t, i) => { const b = bt(t, 'opt', () => { c = i; B.forEach((x, k) => presse(x, k === i)); son.clic(); o.pret(true); }); presse(b, false); g.append(b); return b; }); z.append(g); o.pret(false);
    return { juste: () => c === q.ok, montre: () => { B[q.ok].classList.add('juste'); if (c !== q.ok) B[c].classList.add('faux'); }, rate: () => { B[c].classList.add('faux'); B[c].disabled = true; presse(B[c], false); c = -1; o.pret(false); }, touche: e => { const k = +e.key - 1; if (B[k] && !B[k].disabled) B[k].click(); } }; },
  multi(q, z, o) { const s = new Set(), g = el('div', 'options'); const B = q.opts.map((t, i) => { const b = bt(t, 'opt', () => { s.has(i) ? s.delete(i) : s.add(i); presse(b, s.has(i)); son.clic(); o.pret(s.size > 0); }); presse(b, false); g.append(b); return b; }); z.append(el('p', '', '<small>Plusieurs réponses possibles.</small>'), g); o.pret(false);
    return { juste: () => q.ok.every((v, i) => v === s.has(i)), montre: () => B.forEach((b, i) => { if (q.ok[i]) b.classList.add('juste'); else if (s.has(i)) b.classList.add('faux'); }), touche: e => { const b = B[+e.key - 1]; if (b) b.click(); } }; },
  bascule(q, z, o) { const v = q.rows.map(() => -1), L = q.rows.map((r, i) => { const l = el('div', 'ligne', `<span class="ligne-l">${r.l}</span>`), s = el('div', 'seg'); q.opts.forEach((t, k) => { const b = bt(t, 'opt', () => { v[i] = k; [...s.children].forEach((x, j) => presse(x, j === k)); l.classList.remove('faux'); son.clic(); o.pret(!v.includes(-1)); }); presse(b, false); s.append(b); }); l.append(s); z.append(l); return l; }); o.pret(false);
    return { juste: () => q.rows.every((r, i) => r.ok === v[i]), rate: () => q.rows.forEach((r, i) => { if (q.opts.length > 2 && r.ok !== v[i]) L[i].classList.add('faux'); }), montre: () => q.rows.forEach((r, i) => { L[i].classList.remove('faux'); const b = L[i].querySelectorAll('button'); b[r.ok].classList.add('juste'); if (v[i] !== r.ok) b[v[i]].classList.add('faux'); }) }; },
  nombre(q, z, o) { let t = ''; const lit = s => { const m = /^([−-]?)(\d+(?:,\d+)?)(?:\/([−-]?)(\d+))?$/.exec(s); if (!m) return NaN; return (m[1] ? -1 : 1) * m[2].replace(',', '.') / (m[4] ? (m[3] ? -1 : 1) * m[4] : 1); };
    const s = el('div', 'saisie', `<span>${q.avant}</span><span class="ecran" aria-live="polite"></span><span>${q.apres || ''}</span>`), e = s.children[1], k = el('div', 'clavier'), maj = () => { e.textContent = t || '\u00a0'; o.pret(isFinite(lit(t))); };
    const tape = c => { if (c === '⌫') t = t.slice(0, -1); else if (t.length < 9) t += c; maj(); };
    '789⌫456−123/0,'.split('').forEach(c => { const b = bt(c, '', () => { tape(c); son.clic(); }); if (c === '⌫') b.setAttribute('aria-label', 'Effacer'); k.append(b); }); z.append(s, k); maj();
    return { juste: () => Math.abs(lit(t) - q.ok[0] / q.ok[1]) < 1e-9, montre() { e.classList.add(this.juste() ? 'juste' : 'faux'); }, rate: () => { t = ''; maj(); }, touche: ev => { const c = { '-': '−', '.': ',', Backspace: '⌫' }[ev.key] || ev.key; if ('0123456789−,/⌫'.includes(c) && c.length === 1) { ev.preventDefault(); tape(c); } } }; },
  paires(q, z, o) { const n = q.L.length, od = melange([...Array(n).keys()]), og = melange([...Array(n).keys()]), lien = Array(n).fill(-1); let sel = null; const g = el('div', 'paires'), G = [], D = [];
    const maj = () => { G.forEach((b, i) => { const num = lien[i] >= 0 ? og.indexOf(i) + 1 : 0; b.querySelector('b.n')?.remove(); if (num) b.append(el('b', 'n', num)); presse(b, sel && sel[0] === 0 && sel[1] === i); }); D.forEach((b, j) => { const i = lien.indexOf(j); b.querySelector('b.n')?.remove(); if (i >= 0) b.append(el('b', 'n', og.indexOf(i) + 1)); presse(b, sel && sel[0] === 1 && sel[1] === j); }); o.pret(!lien.includes(-1)); };
    const clic = (c, i) => { son.clic(); if (!sel || sel[0] === c) { sel = sel && sel[1] === i ? null : [c, i]; if (sel) { if (c === 0) lien[i] = -1; else { const k = lien.indexOf(i); if (k >= 0) lien[k] = -1; } } } else { const l = c === 0 ? i : sel[1], r = c === 0 ? sel[1] : i, k = lien.indexOf(r); if (k >= 0) lien[k] = -1; lien[l] = r; sel = null; } maj(); };
    for (let k = 0; k < n; k++) { const i = og[k], j = od[k]; G[i] = bt(q.L[i], 'opt', () => clic(0, i)); D[j] = bt(q.R[j], 'opt', () => clic(1, j)); g.append(G[i], D[j]); } z.append(el('p', '', '<small>Touche une case à gauche, puis sa partenaire à droite.</small>'), g); maj();
    return { juste: () => lien.every((r, i) => r === i), rate: () => { lien.forEach((r, i) => { if (r !== i) lien[i] = -1; }); sel = null; maj(); }, montre: () => { const f = lien.map((r, i) => r === i); lien.forEach((_, i) => lien[i] = i); sel = null; maj(); G.forEach((b, i) => { b.classList.add(f[i] ? 'juste' : 'faux'); D[i].classList.add(f[i] ? 'juste' : 'faux'); }); } }; },
  ordre(q, z, o) { const od = melange([...q.lignes.keys()]), s = [], g = el('div', 'ordre'), B = []; const maj = () => { B.forEach((b, i) => { b.querySelector('b.n')?.remove(); const k = s.indexOf(i); if (k >= 0) b.append(el('b', 'n', k + 1)); presse(b, k >= 0); }); o.pret(s.length === B.length); };
    od.forEach(i => { B[i] = bt(q.lignes[i], 'opt', () => { const k = s.indexOf(i); k >= 0 ? s.splice(k) : s.push(i); son.clic(); maj(); }); g.append(B[i]); }); z.append(el('p', '', "<small>Touche les étapes dans l'ordre, de la première à la dernière.</small>"), g); maj();
    return { juste: () => s.every((v, i) => v === i), rate: () => { let k = 0; while (s[k] === k) k++; s.splice(k); maj(); }, montre: () => { const f = s.map((v, i) => v === i); s.splice(0, 9, ...q.lignes.keys()); maj(); B.forEach((b, i) => { b.classList.add(f[i] ? 'juste' : 'faux'); g.append(b); }); } }; },
  cadrans(q, z, o) { const v = q.d.map(c => c.v), E = [], dir = q.live ? el('p', 'direct') : null; const maj = () => { E.forEach((e, i) => e.textContent = nombre(v[i])); if (dir) dir.innerHTML = q.live(v); if (q.draw) o.redessine(q.draw(v, false)); }, regle = (i, x) => { v[i] = Math.max(q.d[i].min, Math.min(q.d[i].max, x)); };
    if (dir) z.append(dir);
    q.d.forEach((c, i) => { const l = el('div', 'cadran', `<i>${c.n}</i>`), m = bt('−', '', () => { regle(i, v[i] - 1); son.clic(); maj(); }), p = bt('+', '', () => { regle(i, v[i] + 1); son.clic(); maj(); }), e = el('div', 'val'); m.setAttribute('aria-label', `Diminuer ${c.n}`); p.setAttribute('aria-label', `Augmenter ${c.n}`); e.setAttribute('aria-live', 'polite'); E.push(e); l.append(m, e, p); z.append(l); });
    const ax = q.d.map((c, i) => [c.axe, i]).filter(a => a[0]); if (ax.length && o.cv) { o.cv.classList.add('tactile'); const pose = e => { if (o.clos()) return; const b = o.cv.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width * 2 - 1) * 6, y = (1 - (e.clientY - b.top) / b.height * 2) * 6; ax.forEach(([a, i]) => regle(i, Math.round(a === 'x' ? x : y))); maj(); };
      o.cv.onpointerdown = e => { o.cv.setPointerCapture(e.pointerId); pose(e); }; o.cv.onpointermove = e => { if (e.buttons || e.pointerType === 'touch') pose(e); }; }
    maj(); o.pret(true); return { v: () => v, juste: () => v.every((x, i) => x === q.ok[i]), montre: () => { const f = v.map((x, i) => x === q.ok[i]); E.forEach((e, i) => { e.textContent = nombre(q.ok[i]); e.classList.add(f[i] ? 'juste' : 'faux'); }); if (dir) dir.innerHTML = q.live(q.ok); } }; }
};
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__test = { defi, SECTEURS, etat: () => S, carte };
accueil();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
