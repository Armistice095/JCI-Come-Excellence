/* Page Past Présidents, générée depuis PASTS_DATA (js/data/bureau-data.js) */
(function () {
  var esc = JCI.esc, vignette = JCI.vignette;
  document.querySelectorAll("[data-mandat]").forEach(function (el) { el.textContent = MANDAT[el.dataset.mandat]; });
  document.querySelector("[data-count]").textContent = PASTS_DATA.length;
  // Du plus récent au plus ancien ; la dernière rangée se centre toute seule
  document.querySelector("[data-pasts]").innerHTML = PASTS_DATA.slice().sort(function (a, b) { return b.annee - a.annee; }).map(function (p) {
    return '<li class="w-[calc(50%-0.625rem)] text-center sm:w-[calc(33.333%-0.834rem)] lg:w-[calc(20%-1rem)]">' + vignette(p, "aspect-[4/5]") +
      '<p class="mt-4 font-display text-2xl font-bold leading-none text-jci">' + p.annee + "</p>" +
      '<p class="mt-2 font-display text-lg font-bold leading-snug text-encre">' + esc(p.prenom) + " " + esc(p.nom) + "</p>" +
      '<p class="mt-1 text-sm leading-snug">« ' + esc(p.theme) + " »</p></li>";
  }).join("");
})();
