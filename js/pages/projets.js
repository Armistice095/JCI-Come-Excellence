/* Page Projets : programme de l'année (par axe) + projets déjà réalisés.
   Les deux utilisent la même carte. Tout vient de js/data/projets-data.js.
   Photo d'un projet : déposer assets/images/projets/<id>.jpg — elle remplace
   automatiquement la vignette colorée. */
(function () {
  var A = function (p) { return (window.__A && window.__A[p]) || p; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var AXE = {
    entreprendre: { texte: "text-orange", filet: "border-orange" },
    perenniser: { texte: "text-jci", filet: "border-jci" },
    souvrir: { texte: "text-ciel", filet: "border-ciel" }
  };
  var BADGE = { "À venir": "bg-orange/10 text-[#B4480F]", "Terminé": "bg-jci/10 text-jci" };
  var badge = function (s) { return '<span class="inline-block rounded-full px-3 py-1 text-xs font-semibold ' + (BADGE[s] || BADGE["Terminé"]) + '">' + esc(s) + "</span>"; };
  var parId = function (id) { return PROJETS_DATA.filter(function (p) { return p.id === id; })[0]; };
  var LARGEUR = "w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]";

  document.querySelectorAll("[data-mandat]").forEach(function (el) { el.textContent = MANDAT.annee; });
  document.querySelectorAll("[data-chiffre]").forEach(function (el) { el.textContent = MANDAT.chiffres[el.dataset.chiffre]; });

  // Vignette affichée tant qu'il n'y a pas de photo : date en grand + journée repère
  function vignette(p, c) {
    var d = p.dateISO || "", gros, petit;
    if (d.length === 10) { gros = parseInt(d.slice(8), 10); petit = MOIS[parseInt(d.slice(5, 7), 10) - 1]; }
    else if (d.length === 7) { gros = MOIS[parseInt(d.slice(5, 7), 10) - 1]; petit = d.slice(0, 4); }
    else { gros = d || "—"; petit = "toute l'année"; }
    return '<div class="absolute inset-0 flex flex-col justify-between p-5"><p class="max-w-[85%] text-sm font-semibold leading-snug text-encre">' + esc(p.repere || p.categorie) + "</p>" +
      '<p class="font-display font-extrabold leading-none ' + c.texte + '"><span class="text-6xl">' + gros + '</span> <span class="text-2xl">' + petit + "</span></p></div>";
  }

  function carte(p) {
    var avenir = p.annee >= MANDAT.annee, c = AXE[p.axe] || { texte: "text-jci", filet: "border-jci" }, prec = p.precedent && parId(p.precedent);
    var detail = avenir
      ? '<details class="mt-3"><summary class="cursor-pointer text-sm font-semibold text-jci underline underline-offset-4">Voir le détail</summary><div class="mt-3 space-y-3 text-sm leading-relaxed"><p>' + esc(p.descriptionLongue) + "</p>" +
        (p.cibles ? '<p><span class="font-semibold text-encre">Public visé : </span>' + p.cibles.map(esc).join(", ") + ".</p>" : "") +
        (prec ? '<p>Nouvelle édition. <a class="font-semibold text-jci underline underline-offset-4" href="#' + prec.id + '">Voir l\'édition ' + prec.annee + "</a></p>" : "") + "</div></details>" : "";
    return '<article id="' + p.id + '" class="scroll-mt-24 ' + LARGEUR + '"><div class="tuile aspect-[4/3]' + (avenir ? " border-b-4 " + c.filet : "") + '">' + (avenir ? vignette(p, c) : "") +
      '<img src="' + A(p.image) + '" alt="" loading="lazy" onerror="this.remove()"></div>' +
      '<p class="mt-4 flex flex-wrap items-center gap-3 text-sm"><span class="font-display text-lg font-bold text-jci">' + esc(avenir ? p.date : p.annee) + "</span>" + badge(p.statut) + "</p>" +
      '<h3 class="mt-2 font-display text-xl font-bold leading-snug text-encre">' + esc(p.titre) + "</h3>" +
      (p.sousTitre ? '<p class="mt-1 text-encre">' + esc(p.sousTitre) + "</p>" : "") +
      '<p class="mt-2 leading-relaxed">' + esc(p.description) + "</p>" + detail + "</article>";
  }

  var conteneur = function (liste) { return '<div class="mt-8 flex flex-wrap gap-x-8 gap-y-12">' + liste.map(carte).join("") + "</div>"; };

  var prog = PROJETS_DATA.filter(function (p) { return p.annee >= MANDAT.annee; });
  document.querySelector("[data-programme]").innerHTML = MANDAT.axes.map(function (a) {
    var liste = prog.filter(function (p) { return p.axe === a.id; }).sort(function (x, y) { return x.dateISO < y.dateISO ? -1 : 1; });
    if (!liste.length) return "";
    return '<section id="' + a.id + '" class="scroll-mt-24"><div class="border-t-4 ' + AXE[a.id].filet + ' pt-6"><h2 class="titre-section">' + esc(a.titre) + '</h2><p class="mt-3 max-w-2xl text-lg leading-relaxed">' + esc(a.description) + "</p></div>" + conteneur(liste) + "</section>";
  }).join("");

  document.querySelector("[data-archives]").outerHTML = '<div data-archives>' + conteneur(PROJETS_DATA.filter(function (p) { return p.annee < MANDAT.annee; })) + "</div>";
})();
