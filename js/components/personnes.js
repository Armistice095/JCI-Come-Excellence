/* Outils communs aux pages Équipe et Past Présidents */
var JCI = (function () {
  var A = function (p) { return (window.__A && window.__A[p]) || p; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var initiales = function (m) { return (m.prenom.replace(/[^A-Za-zÀ-ÿ ]/g, "").trim()[0] + m.nom[0]).toUpperCase(); };
  // Photo avec repli sur les initiales si le fichier est absent
  var vignette = function (m, classes) {
    return '<div class="tuile ' + classes + '"><span class="absolute inset-0 grid place-items-center bg-jci font-display text-4xl font-bold text-white/90">' + initiales(m) + "</span>" +
      '<img src="' + A(m.photo) + '" alt="' + esc(m.prenom + " " + m.nom) + '" loading="lazy" onerror="this.remove()"></div>';
  };
  return { A: A, esc: esc, vignette: vignette };
})();
