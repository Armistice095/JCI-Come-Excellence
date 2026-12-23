/* Bandeau défilant des logos partenaires. Boucle en CSS, pause au survol,
   immobile si l'utilisateur préfère moins d'animations (voir css/input.css). */
function renderPartnersMarquee(id, partenaires) {
  var el = document.getElementById(id);
  if (!el || !partenaires.length) return;
  var A = function (p) { return (window.__A && window.__A[p]) || p; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var carte = function (p, copie) {
    return '<li class="flex h-24 w-48 shrink-0 items-center justify-center border-r border-jci/10 bg-white px-6"' + (copie ? ' aria-hidden="true"' : "") + ">" +
      '<img src="' + A(p.logo) + '" alt="' + (copie ? "" : esc(p.nom)) + '" title="' + esc(p.nom) + '" loading="lazy" class="max-h-14 max-w-full object-contain" ' +
      "onerror=\"this.outerHTML='<span class=&quot;text-center font-display text-sm font-bold text-jci&quot;>" + esc(p.nom).replace(/'/g, "&#39;") + "</span>'\">" + "</li>";
  };
  el.innerHTML = '<ul class="marquee flex w-max border-y border-jci/10">' +
    partenaires.map(function (p) { return carte(p, false); }).join("") +
    partenaires.map(function (p) { return carte(p, true); }).join("") + "</ul>";
}
