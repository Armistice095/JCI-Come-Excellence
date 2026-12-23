/* Comportements communs au design v2 : menu mobile, lien actif, réseaux, année */
(function () {
  var btn = document.querySelector("[data-menu-btn]"), menu = document.getElementById("menu-mobile");
  if (btn && menu) btn.addEventListener("click", function () {
    var open = menu.classList.toggle("hidden") === false;
    btn.setAttribute("aria-expanded", String(open));
  });
  var actif = document.body.getAttribute("data-nav");
  if (actif) document.querySelectorAll('a[data-nav="' + actif + '"]').forEach(function (a) {
    a.setAttribute("aria-current", "page"); a.classList.add("text-jci", "font-semibold");
    var g = a.closest("[data-group]"), b = g && g.querySelector("[data-group-btn]");
    if (b) b.classList.add("text-jci", "font-semibold");
  });
  // Sous-menus : ouverts au survol et au clavier (CSS), état annoncé aux lecteurs d'écran ici
  document.querySelectorAll("[data-group]").forEach(function (g) {
    var b = g.querySelector("[data-group-btn]"), set = function (o) { b.setAttribute("aria-expanded", String(o)); };
    g.addEventListener("mouseenter", function () { set(true); });
    g.addEventListener("mouseleave", function () { set(false); });
    g.addEventListener("focusin", function () { set(true); });
    g.addEventListener("focusout", function (e) { if (!g.contains(e.relatedTarget)) set(false); });
    g.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); b.blur(); } });
  });
  if (typeof MANDAT !== "undefined") {
    var noms = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", youtube: "YouTube", tiktok: "TikTok", x: "X", whatsapp: "WhatsApp" };
    document.querySelectorAll("[data-reseaux]").forEach(function (el) {
      el.innerHTML = Object.keys(noms).filter(function (k) { return MANDAT.reseaux[k]; }).map(function (k) {
        return '<a class="hover:text-white" rel="noopener" href="' + MANDAT.reseaux[k] + '">' + noms[k] + "</a>";
      }).join("");
    });
    document.querySelectorAll("[data-annee]").forEach(function (el) { el.textContent = MANDAT.annee; });
  }
})();
