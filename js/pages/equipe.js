/* Page Comité Directeur Local, générés depuis js/data/ */
(function () {
  var esc = JCI.esc, vignette = JCI.vignette;
  var $ = function (s) { return document.querySelector(s); };

  document.querySelectorAll("[data-mandat]").forEach(function (el) { el.textContent = MANDAT.annee; });

  var comite = BUREAU_DATA.filter(function (m) { return m.classe !== "president"; })
    .sort(function (a, b) { return a.niveau - b.niveau; });
  $("[data-intro]").textContent = (comite.length + 1) + " membres élus conduisent la JCI Comé Excellence cette année, sous le thème « " + MANDAT.theme + " ».";
  $("[data-comite]").innerHTML = comite.map(function (m) {
    return '<li class="w-[calc(50%-0.625rem)] text-center md:w-[calc(33.333%-0.834rem)] lg:w-[calc(25%-0.938rem)]">' + vignette(m, "aspect-[4/5]") + '<p class="mt-4 font-display text-xl font-bold leading-tight text-encre">' + esc(m.prenom) + " " + esc(m.nom) +
      '</p><p class="mt-1 text-sm">' + esc(m.role) + "</p></li>";
  }).join("");
})();
