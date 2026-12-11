# Modules JS (tous écrits)

| Module | Rôle | Points d'accessibilité |
|---|---|---|
| `data.js` | `fetch` des JSON avec cache, libellés, formats prix/date/heure | — |
| `render.js` | gabarits partagés : carte, événement, `<picture>` ; `announce()` | texte masqué pour les lecteurs d'écran, zone aria-live |
| `theme.js` | bouton clair/sombre, `localStorage`, `data-theme` sur `<html>` | `aria-pressed`, libellé « Thème sombre » |
| `nav.js` | menu mobile | `aria-expanded`, `aria-controls`, Échap, focus rendu au bouton |
| `home.js` | spécialités + prochains événements | — |
| `menu-list.js` | grille depuis `data/menu.json` + filtres | `aria-pressed`, annonce « N plats affichés » |
| `dish-detail.js` | lit `?id=` (`URLSearchParams`) | `<title>` mis à jour, message si id inconnu |
| `events-list.js` | liste + filtres par type | annonce du nombre d'événements |
| `team.js` | cartes de l'équipe | — |
| `form.js` | créneaux, lien événement, validation (Constraint Validation + règles maison) | `aria-invalid`, `aria-describedby`, résumé focalisé, aria-live |
| `booking-lookup.js` | « Ma réservation » | résultat focalisé |

Règle : sans JS, le contenu essentiel reste accessible (cartes, événements, équipe écrits en HTML).
