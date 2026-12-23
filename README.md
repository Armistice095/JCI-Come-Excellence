# Site JCI Comé Excellence

Site statique (HTML, Tailwind CSS, JavaScript simple). Aucun framework.

## Ouvrir le site
Double-cliquez sur `index.html` : la page est complète et fonctionne sans serveur. Les menus dont la page n'existe pas encore mènent à une page « arrive bientôt » (fichiers marqués `<!-- stub`, à remplacer par les vraies pages).

## Commandes
| Commande | Rôle |
|---|---|
| `npm install` | installe Tailwind (une seule fois) |
| `npm run dev` | recompile le CSS à chaque modification |
| `npm run css` | recompile le CSS une fois (à faire après avoir ajouté des classes) |
| `npm run sync` | recopie l'en-tête et le pied de page (`partials/`) dans toutes les pages |
| `npm run build` | CSS + partials + dossier `dist/` + sitemap |
| `npm run deploy` | build puis publication Cloudflare |

## Où modifier quoi
- **Chaque année** : `js/data/mandat.js` (thème, présidente, chiffres, axes, valeurs, réseaux sociaux), `bureau-data.js` (comité), `projets-data.js`, `calendrier-data.js`.
- **En-tête / pied de page** : `partials/header.html` et `partials/footer.html`, puis `npm run sync`.
- **Couleurs et polices** : `tailwind.config.js` (tirées du logo de l'organisation, elles ne changent pas d'une année à l'autre).
- **Photos de l'équipe** : `assets/images/equipe-2027/`.

## Dossier `_ancien/`
Ancien site conservé pour référence pendant la refonte (non publié). Voir `_ancien/NOTES-logique-metier.md` pour les formulaires EmailJS à reprendre.
