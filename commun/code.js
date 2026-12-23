/* Code de bilan (12 caractères) : numéro du jeu, étoiles, réussite du premier coup par dizaines de %, nombre de questions, clé de contrôle.
   Aucun nom, aucune date, aucun identifiant. */
const CODE = (() => {
  const A = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', CLE = 1021n, cle = v => (v * 7n + 77n) % CLE;
  const UAA = ['4UAA1', '4UAA2', '4UAA3', '4UAA4', '4UAA5', '4UAA6', '5BUAA1', '5BUAA2', '5BUAA3', '5GUAA1', '5GUAA2', '5GUAA3', '5GUAA4', '5GUAA5', '5SUAA1', '5SUAA2', '5SUAA3', '5SUAA4', '5SUAA5', '5SUAA6', '5SUAA7',
    '6BUAA1', '6BUAA2', '6BUAA3', '6GUAA1', '6GUAA2', '6GUAA3', '6GUAA4', '6GUAA5', '6SUAA1', '6SUAA2', '6SUAA3', '6SUAA4', '6SUAA5', '6SUAA6', '6SUAA7']; // ordre à ne jamais changer
  return { UAA,
    ecrire(uaa, etoiles, stats) {
      let v = BigInt(UAA.indexOf(uaa)) * 128n + BigInt(Math.min(127, stats.reduce((s, e) => s + e[1], 0)));
      for (let i = 0; i < 6; i++) { const [a, b] = stats[i]; v = v * 64n + BigInt(etoiles[i] * 16 + (b ? Math.round(10 * a / b) : 15)); }
      v = v * 1024n + cle(v); let s = ''; for (let i = 0; i < 12; i++) { s = A[Number(v % 32n)] + s; v /= 32n; }
      return s.replace(/(.{4})(?=.)/g, '$1-');
    },
    lire(texte) { // null si le code est mal recopié
      const s = texte.toUpperCase().replace(/[\s\-−–]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
      if (s.length !== 12 || [...s].some(c => !A.includes(c))) return null;
      let v = 0n; for (const c of s) v = v * 32n + BigInt(A.indexOf(c));
      if (cle(v / 1024n) !== v % 1024n) return null; v /= 1024n;
      const etoiles = [], taux = []; for (let i = 0; i < 6; i++) { const k = Number(v % 64n); v /= 64n; const t = k % 16; if (t > 10 && t !== 15) return null; etoiles.unshift(k >> 4); taux.unshift(t === 15 ? null : t * 10); }
      const uaa = UAA[Number(v / 128n)]; if (!uaa) return null;
      return { uaa, etoiles, taux, questions: Number(v % 128n), code: s.replace(/(.{4})(?=.)/g, '$1-') };
    }
  };
})();
if (typeof module !== 'undefined') module.exports = CODE;
