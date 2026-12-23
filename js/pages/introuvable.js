/* Page 404. Deux cas :
   - adresse inconnue : message « introuvable » ;
   - menu dont la page n'est pas encore construite : redirection depuis une page « en attente »
     (404.html?page=a-propos) avec un message « arrive bientôt ». */
(function () {
  var A_VENIR = {
    "a-propos": "À propos", "actualites": "Actualités", "adhesion": "Adhésion", "contact": "Contact",
    "partenaires": "Partenaires", "mentions-legales": "Mentions légales", "confidentialite": "Politique de confidentialité"
  };
  var page = new URLSearchParams(location.search).get("page");
  if (!page || !A_VENIR[page]) return;
  document.title = A_VENIR[page] + " — bientôt disponible — JCI Comé Excellence";
  document.querySelector("[data-titre]").textContent = "La page « " + A_VENIR[page] + " » arrive bientôt";
  document.querySelector("[data-texte]").textContent = "Nous finalisons cette page pour le nouveau site. En attendant, découvrez l'équipe et les projets de l'année.";
})();
