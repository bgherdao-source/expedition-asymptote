/* Code de bilan : étoiles, réussite du premier coup (par dizaines de %) et nombre de questions. Aucun nom, aucune date, aucun identifiant. */
const CODE = (() => {
  const A = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', cle = v => (v * 5n + 77n) % 127n;
  return {
    ecrire(etoiles, stats) {
      let v = BigInt(Math.min(127, stats.reduce((s, e) => s + e[1], 0)));
      for (let i = 0; i < 6; i++) { const [a, b] = stats[i]; v = v * 64n + BigInt(etoiles[i] * 16 + (b ? Math.round(10 * a / b) : 15)); }
      v = v * 128n + cle(v); let s = ''; for (let i = 0; i < 10; i++) { s = A[Number(v % 32n)] + s; v /= 32n; }
      return s.slice(0, 5) + '-' + s.slice(5);
    },
    lire(texte) { // null si le code est mal recopié
      const s = texte.toUpperCase().replace(/[\s\-−–]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
      if (s.length !== 10 || [...s].some(c => !A.includes(c))) return null;
      let v = 0n; for (const c of s) v = v * 32n + BigInt(A.indexOf(c));
      if (cle(v / 128n) !== v % 128n) return null; v /= 128n;
      const etoiles = [], taux = []; for (let i = 0; i < 6; i++) { const k = Number(v % 64n); v /= 64n; const t = k % 16; if (t > 10 && t !== 15) return null; etoiles.unshift(k >> 4); taux.unshift(t === 15 ? null : t * 10); }
      return { etoiles, taux, questions: Number(v), code: s.slice(0, 5) + '-' + s.slice(5) };
    }
  };
})();
if (typeof module !== 'undefined') module.exports = CODE;
