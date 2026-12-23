/* Page d'accueil v2 : tout le contenu vient de js/data/*.js */
(function () {
  var A = function (p) { return (window.__A && window.__A[p]) || p; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var AXE = { entreprendre: "text-orange", perenniser: "text-jci", souvrir: "text-ciel" };
  var MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var $ = function (s) { return document.querySelector(s); };

  document.querySelectorAll("[data-chiffre]").forEach(function (el) { el.textContent = MANDAT.chiffres[el.dataset.chiffre]; });
  $("[data-mission]").textContent = MANDAT.mission;
  document.querySelectorAll("[data-mandat]").forEach(function (el) {
    el.textContent = el.dataset.mandat === "annee" ? MANDAT.annee :
      "Cette année, l'organisation se place sous le thème « " + MANDAT.theme + " » avec " + MANDAT.president.prenomComplet + " " + MANDAT.president.nom + " à sa tête, et prépare la fête de ses quinze ans.";
  });

  // Agenda : prochains projets planifiés (aucune date passée affichée)
  var auj = new Date().toISOString().slice(0, 10);
  var prochains = PROJETS_DATA.filter(function (p) { return p.annee === MANDAT.annee && p.dateISO && p.dateISO.length >= 7 && p.dateISO.slice(0, 10) >= auj.slice(0, p.dateISO.length > 7 ? 10 : 7); })
    .sort(function (a, b) { return a.dateISO < b.dateISO ? -1 : 1; }).slice(0, 5);
  if (!prochains.length) prochains = PROJETS_DATA.filter(function (p) { return p.annee === MANDAT.annee && p.dateISO && p.dateISO.length >= 7; }).sort(function (a, b) { return a.dateISO < b.dateISO ? -1 : 1; }).slice(0, 5);
  $("[data-agenda]").innerHTML = prochains.map(function (p) {
    var j = p.dateISO.length === 10 ? parseInt(p.dateISO.slice(8), 10) : "", m = MOIS[parseInt(p.dateISO.slice(5, 7), 10) - 1] || "2027";
    return '<li><a href="projets.html#' + p.id + '" class="grid grid-cols-[4.5rem_1fr] items-center gap-5 py-5 hover:bg-brume sm:grid-cols-[5.5rem_1fr_auto]">' +
      '<span class="text-center font-display font-bold leading-none ' + (AXE[p.axe] || "text-jci") + '"><span class="block text-4xl">' + (j || m) + '</span><span class="text-sm">' + (j ? m : "2027") + "</span></span>" +
      '<span><span class="block font-display text-xl font-bold text-encre">' + esc(p.titre) + '</span><span class="mt-1 block text-sm">' + esc(p.repere || p.categorie) + "</span></span>" +
      '<span class="hidden rounded-full border border-jci/20 px-3 py-1 text-xs font-semibold text-jci sm:block">' + esc(p.categorie) + "</span></a></li>";
  }).join("");

  $("[data-valeurs]").innerHTML = MANDAT.valeurs.map(function (v) { return '<li class="border-l-2 border-orange pl-4">' + esc(v.titre) + "</li>"; }).join("");

  $("[data-actus]").innerHTML = ACTUALITES_DATA.slice().sort(function (a, b) { return (b.dateISO || "") < (a.dateISO || "") ? -1 : 1; }).slice(0, 3).map(function (a) {
    return '<a href="actualites/' + a.id + '" class="group block"><div class="tuile aspect-[16/10] rounded-xl"><img src="' + A(a.image) + '" alt="" loading="lazy"></div>' +
      '<p class="mt-4 text-sm">' + esc(a.categorie) + " — " + esc(a.date) + '</p><h3 class="mt-1 font-display text-xl font-bold leading-snug text-encre group-hover:text-jci">' + esc(a.titre) + "</h3></a>";
  }).join("");

  renderPartnersMarquee("partners-marquee", PARTENAIRES_DATA);
})();
