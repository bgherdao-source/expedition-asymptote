/* Moteur commun des jeux. Il reçoit : window.JEU (questions d'une UAA), window.UNIVERS (décor, personnages, vocabulaire), window.OUTILS, window.GRAPHE, CODE. */
(function () {
'use strict';
const J = window.JEU, U = window.UNIVERS, G = window.GRAPHE, { mel, n, ensemble, tirage, neuve } = window.OUTILS, SECTEURS = J.SECTEURS, M = U.mots, NB = SECTEURS.length, NQ = 5, SEUIL = 3;
const app = document.getElementById('app'), calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const typo = h => String(h).replace(/ ([:;?!»…%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); // espaces insécables
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = typo(h); return e; };
const bt = (h, c, f) => { const b = el('button', c, h); b.type = 'button'; b.onclick = f; return b; };
const prof = /[?&]prof\b/.test(location.search);
Object.entries(U.css).forEach(([k, v]) => document.documentElement.style.setProperty('--' + k, v));

/* ---------- sauvegarde sur l'appareil ---------- */
const CLE = 'jeux-math-' + J.code, vide = () => ({ etoiles: SECTEURS.map(() => 0), stats: SECTEURS.map(() => [0, 0]), vus: SECTEURS.map(() => []), deja: SECTEURS.map(() => []), solde: 0, objets: [0], objet: 0, son: true, record: 0 });
let S = vide();
try { const s = JSON.parse(localStorage.getItem(CLE)); if (s && Array.isArray(s.etoiles) && s.etoiles.length === NB) S = Object.assign(S, s); } catch (e) { /* navigation privée */ }
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* rien */ } };
const ouvert = i => prof || i === 0 || S.etoiles[i - 1] > 0; // une étoile = une série réussie

/* ---------- son ---------- */
let ac;
const notes = (l, type = 'triangle') => { if (!S.son) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
  l.forEach(([f, t, d]) => { const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.12, t0 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + d); o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + d); }); } catch (e) { /* pas de son */ } };
const son = { ok: () => notes([[523, 0, .15], [784, .1, .25]]), non: () => notes([[196, 0, .25], [147, .14, .3]], 'sawtooth'), fin: () => notes([[523, 0, .2], [659, .15, .2], [784, .3, .2], [1047, .45, .5]]), clic: () => notes([[660, 0, .05]]) };

/* ---------- décor ---------- */
const decor = U.decor(document.getElementById('decor'), { calme, objet: () => S.objet });

/* ---------- pages ---------- */
let touches = null, auRetaille = null;
addEventListener('keydown', e => { if (touches && !e.ctrlKey && !e.metaKey && !e.altKey) touches(e); });
addEventListener('resize', () => auRetaille && auRetaille());
const page = (...l) => { touches = auRetaille = null; document.getElementById('fete')?.remove(); const defi = l[0].classList.contains('hud'); document.body.classList.toggle('en-defi', defi); document.body.classList.toggle('a-l-accueil', l[0].classList.contains('accueil')); decor.pause(defi); app.replaceChildren(...l); scrollTo(0, 0); const h = app.querySelector('h1,h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } };
const guide = t => el('div', 'guide', U.guide + `<p>${t}</p>`);
const boite = (...l) => { const p = el('section', 'page'); p.append(...l); return p; };
const rangee = (...l) => { const r = el('div', 'rangee'); r.append(...l); return r; };
const etoile = k => '★'.repeat(k) + '☆'.repeat(3 - k);

const autresJeux = () => { location.href = '../index.html'; };
/* lien en haut de la carte : page « Départs », avec tous les jeux */
const fil = () => { const f = el('nav', 'fil'); f.setAttribute('aria-label', 'Retour'); f.append(bt('← Tous les jeux', 'lien', autresJeux)); return f; };
function accueil() {
  const a = el('section', 'accueil', `<h1>${J.titre}</h1><p>${J.accroche}</p>`), debut = S.etoiles.every(e => !e);
  a.append(rangee(bt(debut ? 'Commencer' : 'Reprendre', 'fort', carte), bt('Tous les jeux', '', autresJeux)));
  a.append(el('p', 'petit', `${J.sujet}. Pas de compte : ta progression reste sur cet appareil. Version 8.`)); page(a);
}
function carte() {
  const mq = matchMedia('(min-width:760px)'), large = mq.matches, { W, H, pos, fond } = U.carte(large, NB, S.etoiles.filter(e => e).length), c = el('div', 'carte'); c.style.aspectRatio = `${W}/${H}`; c.innerHTML = `<svg class="fond" viewBox="0 0 ${W} ${H}" aria-hidden="true">${fond}</svg>`;
  SECTEURS.forEach((s, i) => { const o = ouvert(i), b = bt(`<svg viewBox="0 0 60 60" aria-hidden="true">${U.lieux[i]}</svg><span class="nom">${s.nom}<small>${s.but}</small><span class="et" aria-label="${S.etoiles[i]} étoile(s) sur 3">${o ? etoile(S.etoiles[i]) : 'Fermé'}</span></span>`, 'lieu' + (!large && pos[i][0] > W / 2 ? ' g' : '') + (o && !S.etoiles[i] ? ' cible' : ''), () => briefing(i));
    b.disabled = !o; b.style.left = pos[i][0] / W * 100 + '%'; b.style.top = pos[i][1] / H * 100 + '%'; c.append(b); });
  const t = el('div', 'entete'); t.append(el('h2', '', M.carte), el('span', 'solde', `${S.solde} ${M.monnaie}`));
  const p = prochain(), va = el('div', 'rangee'); va.append(bt(p < 0 ? 'Tous les niveaux sont franchis : réviser' : `Jouer le niveau ${p + 1} : ${SECTEURS[p].nom} →`, 'fort', p < 0 ? revision : () => briefing(p)));
  const lib = bt(ouvert(1) ? 'Révision mélangée' : 'Révision (dès le niveau 2)', '', revision); lib.disabled = !ouvert(1);
  const b = el('div', 'barre'); b.append(lib, bt(M.boutique, '', boutique), bt(M.journal, '', journal), bt(S.son ? 'Son : oui' : 'Son : non', '', e => { S.son = !S.son; garde(); e.target.textContent = S.son ? 'Son : oui' : 'Son : non'; son.clic(); }));
  page(fil(), t, c, va, b); auRetaille = () => { if (mq.matches !== large) carte(); };
}
function briefing(i) {
  const s = SECTEURS[i]; page(boite(el('h2', '', s.nom), guide(s.recit), el('div', 'memo', `<h3>À retenir</h3>${s.memo}`), el('p', 'petit', `${NQ} questions. ` + (S.etoiles[i] ? 'Les questions changent à chaque partie.' : `Réponds aux ${NQ} : il faut au moins ${SEUIL} bonnes réponses pour ${i < SECTEURS.length - 1 ? 'ouvrir le niveau suivant' : 'terminer le jeu'}.`)), rangee(bt(s.boss ? M.boss : M.partir, 'fort', () => mission(i)), bt(M.retour, 'lien', carte))));
}
function boutique() {
  const g = el('div', 'boutique'); U.objets.forEach((q, k) => { const a = S.objets.includes(k), b = bt(`${U.vignetteObjet(k)}<b>${q.nom}</b><small>${a ? (S.objet === k ? 'Choisi' : 'Choisir') : `${q.prix} ${M.monnaie}`}</small>`, '', () => { if (!a) { S.solde -= q.prix; S.objets.push(k); son.fin(); } else son.clic(); S.objet = k; garde(); boutique(); U.fete({ calme, objet: k, nb: 1 }); });
    b.disabled = !a && S.solde < q.prix; b.setAttribute('aria-pressed', S.objet === k); g.append(b); });
  page(boite(el('h2', '', M.boutique), el('p', '', `Tu as ${S.solde} ${M.monnaie}. Une bonne réponse du premier coup en rapporte 10.`), g, rangee(bt(M.retour, 'fort', carte))));
}
function journal() {
  const joue = S.stats.some(s => s[1]), t = el('table', '', `<tr><th>Étape</th><th>Étoiles</th><th>Du premier coup</th></tr>` + SECTEURS.map((s, i) => { const [a, b] = S.stats[i]; return `<tr><td>${s.but}</td><td>${S.etoiles[i]} / 3</td><td>${b ? `${a} / ${b} (${Math.round(100 * a / b)} %)` : '–'}</td></tr>`; }).join(''));
  const faible = S.stats.map(([a, b], i) => [b ? a / b : 2, i]).sort((x, y) => x[0] - y[0])[0];
  const p = el('p', '', faible[0] < .75 ? `Conseil : retravaille « ${SECTEURS[faible[1]].but} ».` : joue ? 'Beau parcours. Continue !' : 'Aucun résultat pour le moment.');
  const bilan = el('div', 'memo'); if (joue) bilan.innerHTML = `<h3>Ton code de bilan</h3><b class="code">${CODE.ecrire(J.code, S.etoiles, S.stats)}</b><small>Recopie-le à côté de ton nom et donne-le à ton professeur. Il contient seulement le numéro du jeu, tes étoiles, tes pourcentages et ton nombre de questions.</small>`; else bilan.hidden = true;
  let sur = false; const raz = bt('Tout effacer', 'lien', () => { if (!sur) { sur = true; raz.textContent = 'Confirmer : effacer ma progression'; return; } S = vide(); garde(); accueil(); });
  page(boite(el('h2', '', M.journal), el('p', '', `Résultats au ${new Date().toLocaleDateString('fr-BE')}.`), t, p, bilan, rangee(bt(M.retour, 'fort', carte), raz)));
}

/* ---------- parties ---------- */
/* Règle (valable pour tous les jeux) : une série de NQ questions, à faire jusqu'au bout. SEUIL bonnes réponses au moins ouvrent le niveau suivant ; sinon, nouvelle série avec d'autres questions. Une question montrée ne revient jamais. */
const montre = (i, k, e) => { S.deja[i].push(e); S.vus[i][k] = (S.vus[i][k] || 0) + 1; garde(); };
const note = (i, r) => { S.stats[i][1]++; if (r === 2) S.stats[i][0]++; S.solde += r * 5; garde(); return ''; };
function mission(i) {
  const liste = tirage(SECTEURS[i], S.vus[i], NQ, S.deja[i]), res = [];
  const suite = () => {
    if (res.length === NQ) return res.filter(r => r).length >= SEUIL ? victoire(i, res) : presque(i, res);
    const { q, k, e } = liste[res.length]; montre(i, k, e);
    defi(q, { part: res.length / NQ, res, nb: NQ, mot: SECTEURS[i].boss ? M.progresBoss(Math.round(100 * res.length / NQ)) : '', suite, fini: r => { res.push(r); return note(i, r); } });
  }; suite();
}
const score = b => `<b>${b} bonne${b > 1 ? 's' : ''} réponse${b > 1 ? 's' : ''} sur ${NQ}</b>`;
function presque(i, res) {
  page(boite(el('h2', '', 'Presque !'), guide(`Tu as ${score(res.filter(r => r).length)}. ` + (S.etoiles[i] ? 'Le niveau suivant reste ouvert.' : `Il en faut au moins ${SEUIL} pour ${i < SECTEURS.length - 1 ? `ouvrir le niveau « ${SECTEURS[i + 1].nom} »` : 'terminer le jeu'}. Relis le rappel, puis essaie une nouvelle série : les questions seront différentes.`)),
    el('div', 'memo', `<h3>À retenir</h3>${SECTEURS[i].memo}`), rangee(bt(`Nouvelle série de ${NQ} questions`, 'fort', () => mission(i)), bt('Retour à la carte', 'lien', carte))));
}
function victoire(i, res) {
  const taux = res.filter(r => r === 2).length / NQ, gain = res.reduce((s, r) => s + r * 5, 0);
  const e = taux >= .8 ? 3 : taux >= .6 ? 2 : 1, fin = i === NB - 1; S.etoiles[i] = Math.max(S.etoiles[i], e); garde(); son.fin();
  const et = el('div', 'etoiles', '<b>★</b>'.repeat(e) + '★'.repeat(3 - e)); et.setAttribute('role', 'img'); et.setAttribute('aria-label', `${e} étoile${e > 1 ? 's' : ''} sur 3`);
  page(boite(el('h2', '', fin ? M.victoireFinale : M.victoire), et, guide(SECTEURS[i].fin), el('p', '', `${score(res.filter(r => r).length)}. ${gain} ${M.monnaie} de plus.` + (e < 3 ? ` Pour 3 étoiles : ${Math.ceil(.8 * NQ)} réponses du premier coup sur ${NQ}, sans indice.` : '')),
    rangee(bt(fin ? 'Voir mes résultats' : 'Niveau suivant →', 'fort', fin ? journal : () => briefing(i + 1)), bt('Rejouer avec d\'autres questions', 'lien', () => mission(i)), bt(M.retour, 'lien', carte))));
  U.fete({ calme, objet: S.objet, nb: fin ? 14 : 2 + e });
}
/* Révision mélangée : NQ questions prises dans tous les niveaux ouverts, d'idées différentes. Dès le niveau 2 : avec un seul niveau, elle répèterait le niveau 1. */
const prochain = () => SECTEURS.findIndex((_, i) => ouvert(i) && !S.etoiles[i]);
function revision() {
  const vu = e => S.vus[e.i][e.k] || 0, rang = {}, res = []; let gain = 0;
  const liste = mel(SECTEURS.flatMap((s, i) => ouvert(i) ? s.q.map((_, k) => ({ i, k, cle: i + ' ' + (s.idees ? s.idees[k] : k) })) : [])).sort((a, b) => vu(a) - vu(b))
    .filter((e, r, l) => l.findIndex(x => x.cle === e.cle) === r).map(e => ({ ...e, r: rang[e.i] = (rang[e.i] || 0) + 1 })).sort((a, b) => a.r - b.r).map(e => ({ ...e, ...neuve(SECTEURS[e.i].q[e.k], S.deja[e.i]) })).filter(e => e.q).slice(0, NQ);
  const versSuite = () => { const p = prochain(); return p < 0 ? null : () => briefing(p); };
  const suite = () => {
    if (res.length === liste.length) { const p = versSuite(), b = res.filter(r => r).length; son.fin();
      return page(boite(el('h2', '', 'Révision terminée'), guide(`<b>${b}</b> bonne${b > 1 ? 's' : ''} réponse${b > 1 ? 's' : ''} sur ${NQ}, et ${gain} ${M.monnaie} de plus.`), rangee(...(p ? [bt('Niveau suivant →', 'fort', p)] : []), bt('Réviser encore', p ? 'lien' : 'fort', revision), bt('Retour à la carte', 'lien', carte)))); }
    const { i, k, q, e } = liste[res.length]; montre(i, k, e);
    defi(q, { part: res.length / NQ, res, nb: NQ, mot: `Révision : ${SECTEURS[i].nom}`, suite, fini: r => { gain += r * 5; res.push(r); return note(i, r); } });
  }; suite();
}

/* ---------- un défi ---------- */
function defi(q, ctx) {
  let essai = 0, clos = false, aide = false; if (window.__test) window.__test.q = q;
  const hud = el('div', 'hud'), quit = bt('✕', '', () => { if (clos || quit.dataset.sur) return carte(); quit.dataset.sur = 1; dire('indice', 'Abandonner ?', 'Appuie encore une fois sur ✕ pour revenir à la carte. La série sera à recommencer.'); }); quit.setAttribute('aria-label', "Quitter l'étape");
  const piste = el('div', 'piste', `<div class="fait" style="width:${ctx.part * 100}%"></div><span style="left:${ctx.part * 100}%">${U.mobile(S.objet)}</span>`);
  const vies = el('div', 'vies'); vies.setAttribute('role', 'img'); const peintR = () => { vies.innerHTML = Array.from({ length: ctx.nb }, (_, k) => `<b class="pion ${ctx.res[k] === undefined ? (k === ctx.res.length && !clos ? 'ici' : '') : ctx.res[k] ? 'bon' : 'raté'}"></b>`).join(''); vies.setAttribute('aria-label', `Question ${Math.min(ctx.res.length + 1, ctx.nb)} sur ${ctx.nb}`); }; peintR();
  hud.append(quit, piste, vies);
  const graph = q.g || q.draw, zone = el('div', 'defi' + (graph ? ' duo' : '') + (q.type === 'cadrans' ? ' reglage' : q.type === 'nombre' ? ' clav' : '')), enonce = el('div', 'enonce', (ctx.mot ? `<small class="solde">${ctx.mot}</small>` : '') + `<div>${q.q}</div>`), corps = el('div', 'corps');
  let cv = null, scene = () => q.g, vue = null; const trace = s => (vue = G.dessine(cv, s, U.graphe));
  if (graph) { cv = el('canvas', 'graphe'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', q.alt || 'Graphique décrit par la question'); zone.append(cv); }
  zone.append(enonce, corps);
  const act = el('div', 'action'), ret = el('div'); ret.setAttribute('aria-live', 'polite');
  const val = bt('Valider', 'fort', () => clos ? ctx.suite() : verifier()), ind = bt('Indice', '', () => { aide = true; ind.disabled = true; dire('indice', 'Indice', q.aide); });
  act.append(ret, rangee(ind, val)); page(hud, zone, act);
  const dire = (c, t, h) => { ret.className = 'retour ' + c; ret.innerHTML = typo(`<h3>${t}</h3><p>${h}</p>`); };
  const K = JOUEURS[q.type](q, corps, { pret: b => { if (!clos) val.disabled = !b; }, cv, vue: () => vue, redessine: s => { scene = () => s; trace(s); }, clos: () => clos });
  if (cv && q.g) trace(q.g); auRetaille = () => cv && trace(scene());
  touches = e => { const a = document.activeElement; if (e.key === 'Enter') { if (a && a.tagName === 'BUTTON' && a !== val) return; e.preventDefault(); if (!val.disabled) val.click(); } else if (!clos && K.touche) K.touche(e); };
  function verifier() {
    if (val.disabled) return; const r = K.juste();
    if (!r && !essai) { essai = 1; son.non(); K.rate && K.rate(); dire('indice', 'Pas encore. Encore un essai !', q.aide); ind.disabled = true; return; }
    clos = true; K.montre(); ind.remove(); val.disabled = false; val.textContent = 'Continuer'; corps.querySelectorAll('button').forEach(b => b.disabled = true);
    const pts = r ? (essai || aide ? 1 : 2) : 0, mot = ctx.fini(pts); peintR(); const ajout = mot ? ` <b class="suite">${mot}</b>` : '';
    if (r) { son.ok(); dire('ok', pts === 2 ? mel(M.bravo)[0] : 'Rattrapé !', q.expl + ajout); } else { son.non(); dire('non', M.rate, q.expl + ajout); }
    const s = cv && (q.draw ? q.draw(q.libre && r ? K.v() : q.ok, true) : q.fin || q.g); if (cv) { scene = () => s; trace(s); }
    if (r) U.succes({ cv, scene: s, trace: () => trace(s), calme, objet: S.objet, plein: pts === 2 });
    val.focus({ preventScroll: true });
  }
}

/* ---------- manières de répondre ---------- */
const presse = (b, v) => b.setAttribute('aria-pressed', v);
const pastille = (b, k) => { b.querySelector('b.n')?.remove(); if (k) b.append(el('b', 'n', k)); };
const consigne = t => el('p', 'petit', t);
const JOUEURS = {
  /* une seule bonne réponse : opts, ok (indice) */
  choix(q, z, o) { let c = -1; const long = q.opts.some(t => t.includes('val-t') || t.replace(/<svg.*?<\/svg>/g, '').replace(/<[^>]+>/g, '').length > 26), g = el('div', 'options' + (long ? ' large' : ''));
    const B = q.opts.map((t, i) => { const b = bt(t, 'opt', () => { c = i; B.forEach((x, k) => presse(x, k === i)); son.clic(); o.pret(true); }); presse(b, false); g.append(b); return b; }); z.append(g); o.pret(false);
    return { juste: () => c === q.ok, montre: () => { B[q.ok].classList.add('juste'); if (c !== q.ok) B[c].classList.add('faux'); }, rate: () => { B[c].classList.add('faux'); B[c].disabled = true; presse(B[c], false); c = -1; o.pret(false); }, touche: e => { const b = B[+e.key - 1]; if (b && !b.disabled) b.click(); } }; },
  /* plusieurs bonnes réponses : opts, ok (booléens) */
  multi(q, z, o) { const s = new Set(), long = q.opts.some(t => t.replace(/<[^>]+>/g, '').length > 26), g = el('div', 'options' + (long ? ' large' : '')); const B = q.opts.map((t, i) => { const b = bt(t, 'opt', () => { s.has(i) ? s.delete(i) : s.add(i); presse(b, s.has(i)); son.clic(); o.pret(s.size > 0); }); presse(b, false); g.append(b); return b; }); z.append(consigne('Plusieurs réponses possibles.'), g); o.pret(false);
    return { juste: () => q.ok.every((v, i) => v === s.has(i)), montre: () => B.forEach((b, i) => { if (q.ok[i]) b.classList.add('juste'); else if (s.has(i)) b.classList.add('faux'); }), touche: e => { const b = B[+e.key - 1]; if (b) b.click(); } }; },
  /* une réponse par ligne : opts, rows [{l, ok}] */
  bascule(q, z, o) { const v = q.rows.map(() => -1), L = q.rows.map((r, i) => { const l = el('div', 'ligne', `<span class="ligne-l">${r.l}</span>`), s = el('div', 'seg'); q.opts.forEach((t, k) => { const b = bt(t, 'opt', () => { v[i] = k; [...s.children].forEach((x, j) => presse(x, j === k)); l.classList.remove('faux'); son.clic(); o.pret(!v.includes(-1)); }); presse(b, false); s.append(b); }); l.append(s); z.append(l); return l; }); o.pret(false);
    return { juste: () => q.rows.every((r, i) => r.ok === v[i]), rate: () => q.rows.forEach((r, i) => { if (q.opts.length > 2 && r.ok !== v[i]) L[i].classList.add('faux'); }), montre: () => q.rows.forEach((r, i) => { L[i].classList.remove('faux'); const b = L[i].querySelectorAll('button'); b[r.ok].classList.add('juste'); if (v[i] !== r.ok) b[v[i]].classList.add('faux'); }) }; },
  /* nombre au clavier : avant, apres, ok [numérateur, dénominateur], tol */
  nombre(q, z, o) { let t = ''; const lit = s => { const m = /^(−?)(\d+(?:,\d+)?)(?:\/(−?)(\d+))?$/.exec(s); return m ? (m[1] ? -1 : 1) * m[2].replace(',', '.') / (m[4] ? (m[3] ? -1 : 1) * m[4] : 1) : NaN; };
    const s = el('div', 'saisie', `<span>${q.avant || ''}</span><span class="ecran" aria-live="polite"></span><span>${q.apres || ''}</span>`), e = s.children[1], k = el('div', 'clavier'), maj = () => { e.textContent = t || '\u00a0'; o.pret(isFinite(lit(t))); };
    const tape = c => { if (c === '⌫') t = t.slice(0, -1); else if (t.length < 9) t += c; maj(); };
    '789⌫456−123/0,'.split('').forEach(c => { const b = bt(c, '', () => { tape(c); son.clic(); }); if (c === '⌫') b.setAttribute('aria-label', 'Effacer'); k.append(b); }); z.append(s, k); maj();
    return { juste: () => Math.abs(lit(t) - q.ok[0] / q.ok[1]) <= (q.tol || 1e-9), montre() { e.classList.add(this.juste() ? 'juste' : 'faux'); }, rate: () => { t = ''; maj(); }, touche: ev => { const c = { '-': '−', '.': ',', Backspace: '⌫' }[ev.key] || ev.key; if (c.length === 1 && '0123456789−,/⌫'.includes(c)) { ev.preventDefault(); tape(c); } } }; },
  /* associations : L[i] va avec R[i] */
  paires(q, z, o) { const N = q.L.length, od = mel([...Array(N).keys()]), og = mel([...Array(N).keys()]), lien = Array(N).fill(-1); let sel = null; const g = el('div', 'paires'), A = [], D = [];
    const maj = () => { A.forEach((b, i) => { pastille(b, lien[i] >= 0 ? og.indexOf(i) + 1 : 0); presse(b, !!sel && sel[0] === 0 && sel[1] === i); }); D.forEach((b, j) => { const i = lien.indexOf(j); pastille(b, i >= 0 ? og.indexOf(i) + 1 : 0); presse(b, !!sel && sel[0] === 1 && sel[1] === j); }); o.pret(!lien.includes(-1)); };
    const clic = (c, i) => { son.clic(); if (!sel || sel[0] === c) { sel = sel && sel[1] === i ? null : [c, i]; if (sel) { if (c === 0) lien[i] = -1; else { const k = lien.indexOf(i); if (k >= 0) lien[k] = -1; } } } else { const l = c === 0 ? i : sel[1], r = c === 0 ? sel[1] : i, k = lien.indexOf(r); if (k >= 0) lien[k] = -1; lien[l] = r; sel = null; } maj(); };
    for (let k = 0; k < N; k++) { const i = og[k], j = od[k]; A[i] = bt(q.L[i], 'opt', () => clic(0, i)); D[j] = bt(q.R[j], 'opt', () => clic(1, j)); g.append(A[i], D[j]); } z.append(consigne('Touche une case à gauche, puis sa partenaire à droite.'), g); maj();
    return { juste: () => lien.every((r, i) => r === i), rate: () => { lien.forEach((r, i) => { if (r !== i) lien[i] = -1; }); sel = null; maj(); }, montre: () => { const f = lien.map((r, i) => r === i); lien.forEach((_, i) => { lien[i] = i; }); sel = null; maj(); A.forEach((b, i) => { b.classList.add(f[i] ? 'juste' : 'faux'); D[i].classList.add(f[i] ? 'juste' : 'faux'); }); } }; },
  /* étapes à ranger : lignes dans le bon ordre */
  ordre(q, z, o) { let od; do od = mel([...q.lignes.keys()]); while (od.every((v, i) => v === i)); const s = [], g = el('div', 'ordre'), B = []; const maj = () => { B.forEach((b, i) => { const k = s.indexOf(i); pastille(b, k + 1); presse(b, k >= 0); }); o.pret(s.length === B.length); };
    od.forEach(i => { B[i] = bt(q.lignes[i], 'opt', () => { const k = s.indexOf(i); k >= 0 ? s.splice(k) : s.push(i); son.clic(); maj(); }); g.append(B[i]); }); z.append(consigne("Touche les étapes dans l'ordre, de la première à la dernière."), g); maj();
    return { juste: () => s.every((v, i) => v === i), rate: () => { let k = 0; while (s[k] === k) k++; s.splice(k); maj(); }, montre: () => { const f = s.map((v, i) => v === i); s.splice(0, 99, ...q.lignes.keys()); maj(); B.forEach((b, i) => { b.classList.add(f[i] ? 'juste' : 'faux'); g.append(b); }); } }; },
  /* réglages : d [{n, min, max, v, axe} ou {n, vals, v}], ok, live(v), draw(v), libre (ordre des valeurs indifférent) */
  cadrans(q, z, o) { const v = q.d.map(c => c.v), E = [], dir = q.live ? el('div', 'direct') : null, trie = l => q.libre ? [...l].sort((a, b) => a - b) : l;
    const maj = () => { E.forEach((e, i) => { e.textContent = n(v[i]); }); if (dir) dir.innerHTML = q.live(v); if (q.draw) o.redessine(q.draw(v, false)); };
    const pas = (i, s) => { const c = q.d[i]; if (c.vals) v[i] = c.vals[Math.max(0, Math.min(c.vals.length - 1, c.vals.indexOf(v[i]) + s))]; else pose(i, v[i] + s * (c.pas || 1)); }, pose = (i, x) => { v[i] = Math.max(q.d[i].min, Math.min(q.d[i].max, x)); };
    if (dir) z.append(dir);
    q.d.forEach((c, i) => { const vite = !c.vals && (c.max - c.min) / (c.pas || 1) > 40, l = el('div', 'cadran' + (vite ? ' vite' : '') + (String(c.n).replace(/<[^>]+>/g, '').length > 3 ? ' nomme' : ''), `<i>${c.n}</i>`), m = bt('−', '', () => { pas(i, -1); son.clic(); maj(); }), p = bt('+', '', () => { pas(i, 1); son.clic(); maj(); }), e = el('div', 'val'); m.setAttribute('aria-label', `Diminuer ${c.n}`); p.setAttribute('aria-label', `Augmenter ${c.n}`); e.setAttribute('aria-live', 'polite'); E.push(e); l.append(m, e, p); if (vite) { const d = 10 * (c.pas || 1); m.before(bt('−' + n(d), 'dix', () => { pas(i, -10); son.clic(); maj(); })); p.after(bt('+' + n(d), 'dix', () => { pas(i, 10); son.clic(); maj(); })); } z.append(l); });
    const ax = q.d.map((c, i) => [c.axe, i]).filter(a => a[0]); if (ax.length && o.cv) { o.cv.classList.add('tactile'); const vise = e => { if (o.clos()) return; const b = o.cv.getBoundingClientRect(), [x, y] = o.vue().inverse((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); ax.forEach(([a, i]) => { const p = q.d[i].pas || 1; pose(i, Math.round((a === 'x' ? x : y) / p) * p); }); maj(); };
      o.cv.onpointerdown = e => { o.cv.setPointerCapture(e.pointerId); vise(e); }; o.cv.onpointermove = e => { if (e.buttons) vise(e); }; }
    maj(); o.pret(true); const bon = () => { const a = trie(v), b = trie(q.ok); return a.every((x, i) => Math.abs(x - b[i]) < 1e-9); };
    return { v: () => v, juste: bon, montre: () => { const f = bon() ? v.map(() => true) : v.map((x, i) => x === q.ok[i]), w = bon() ? v : q.ok; E.forEach((e, i) => { e.textContent = n(w[i]); e.classList.add(f[i] ? 'juste' : 'faux'); }); if (dir) dir.innerHTML = q.live(w); } }; },
  /* ensemble de solutions sur un axe : pts, ok = [intervalle, point, intervalle, ...] */
  zones(q, z, o) { const N = 2 * q.pts.length + 1, v = Array(N).fill(false), g = el('div', 'zones'), dir = el('div', 'direct'), B = []; const maj = () => { B.forEach((b, i) => presse(b, v[i])); dir.innerHTML = `Solution : ${ensemble(q.pts, v)}`; o.pret(true); };
    for (let i = 0; i < N; i++) { const p = i % 2, nom = p ? n(q.pts[(i - 1) / 2]) : '', b = bt(p ? `<span>${nom}</span>` : '', p ? 'zp' : 'zi', () => { v[i] = !v[i]; son.clic(); maj(); }); b.setAttribute('aria-label', p ? `Point ${nom}` : i === 0 ? `Avant ${n(q.pts[0])}` : i === N - 1 ? `Après ${n(q.pts.at(-1))}` : `Entre ${n(q.pts[i / 2 - 1])} et ${n(q.pts[i / 2])}`); B.push(b); g.append(b); }
    z.append(consigne('Touche les parties de l\'axe qui conviennent, puis les bornes à inclure.'), g, dir); maj();
    return { juste: () => v.every((x, i) => x === q.ok[i]), montre: () => { const f = v.map((x, i) => x === q.ok[i]); v.splice(0, N, ...q.ok); maj(); B.forEach((b, i) => b.classList.add(f[i] ? (v[i] ? 'juste' : 'neutre') : 'faux')); } }; },
  /* tableau à compléter : tete, lignes [{l, c:[texte ou null]}], opts, ok (cases vides, ligne par ligne) */
  tableau(q, z, o) { const t = el('table', 'signes'), v = [], C = []; t.append(el('tr', '', `<th>${q.tete[0]}</th>` + q.tete.slice(1).map(h => `<th>${h}</th>`).join('')));
    q.lignes.forEach(l => { const tr = el('tr', '', `<th>${l.l}</th>`); l.c.forEach((c, j) => { const td = el('td'); if (c !== null) td.innerHTML = c; else { const k = v.length; v.push(-1); const b = bt('?', 'case', () => { v[k] = (v[k] + 1) % q.opts.length; b.textContent = q.opts[v[k]]; b.classList.remove('faux'); son.clic(); o.pret(!v.includes(-1)); }); b.setAttribute('aria-label', `Case ${k + 1}`); C.push(b); td.append(b); } tr.append(td); }); t.append(tr); });
    const w = el('div', 'defile'); w.append(t); z.append(consigne(`Touche une case pour changer son contenu : ${q.opts.join(', ')}.`), w); o.pret(false);
    return { juste: () => v.every((x, i) => q.opts[x] === q.ok[i]), rate: () => C.forEach((b, i) => { if (q.opts[v[i]] !== q.ok[i]) b.classList.add('faux'); }), montre: () => C.forEach((b, i) => { const f = q.opts[v[i]] === q.ok[i]; b.classList.remove('faux'); b.textContent = q.ok[i]; b.classList.add(f ? 'juste' : 'faux'); }) }; }
};
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__test = { largeur: () => { const r = new Set(), W = document.documentElement.clientWidth; SECTEURS.forEach((s, i) => s.q.forEach((_, j) => { for (let k = 0; k < 4; k++) { window.__test.voir(i, j); app.querySelectorAll('*').forEach(e => { if (e.ownerSVGElement) return; const b = e.getBoundingClientRect(); if (b.right > W + 1 || b.left < -1) r.add(`${i + 1}.${j + 1} ${e.className || e.tagName}`); }); app.querySelectorAll('.opt,.ligne,.defile,.formule').forEach(e => { if (e.scrollWidth > e.clientWidth + 1) r.add(`${i + 1}.${j + 1} contenu`); }); } })); return [...r]; }, voir: (i, j) => defi(SECTEURS[i].q[j](), { part: .4, res: [], nb: NQ, mot: '', suite: carte, fini: () => '' }), defi, SECTEURS, etat: () => S, carte, mission, victoire, journal, boutique, briefing };
document.title = J.titre; accueil();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('../sw.js').catch(() => {});
})();
