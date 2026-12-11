# Rapport de présentation — Qahwa

Site vitrine d'un café-librairie fictif de la médina de Tunis. HTML, CSS et JavaScript natifs, sans framework
ni backend. Les captures ci-dessous sont dans `docs/captures/` (mobile 390 px, desktop 1280 px,
thème clair et sombre, date du site figée au 10/12/2026).

> À compléter par le groupe : une phrase par membre sur ce qu'il a réalisé et présentera à l'oral.

## 1. Accueil — `index.html`
| Mobile clair | Mobile sombre | Desktop clair | Desktop sombre |
|---|---|---|---|
| ![](captures/accueil-mobile-clair.jpg) | ![](captures/accueil-mobile-sombre.jpg) | ![](captures/accueil-desktop-clair.jpg) | ![](captures/accueil-desktop-sombre.jpg) |

- Bannière avec accroche et deux appels à l'action (menu, réservation).
- **Nos spécialités** : les 3 plats marqués `"vedette": true` dans `data/menu.json`.
- **Prochains événements** : les 3 premiers événements à venir, avec badge de places restantes et bouton « Réserver ».
- « Un lieu pour lire », avis clients, horaires / adresse / accès.
- En-tête collant, bouton thème clair/sombre (mémorisé), menu mobile repliable :

![Menu mobile ouvert](captures/etat-menu-mobile-ouvert.jpg)

## 2. Menu — `menu.html` (page grille, 12 cartes)
| Mobile clair | Mobile sombre | Desktop clair | Desktop sombre |
|---|---|---|---|
| ![](captures/menu-mobile-clair.jpg) | ![](captures/menu-mobile-sombre.jpg) | ![](captures/menu-desktop-clair.jpg) | ![](captures/menu-desktop-sombre.jpg) |

- Cartes générées depuis `data/menu.json` ; sans JavaScript, les mêmes 12 cartes sont présentes en HTML.
- Filtres par catégorie (`aria-pressed`), nombre de plats annoncé aux lecteurs d'écran, filtre gardé dans l'URL (`#douceurs`) :

![Filtre Douceurs](captures/etat-menu-filtre-douceurs.jpg)

- Toute la carte est cliquable (lien étiré) avec un seul arrêt de tabulation ; élévation au survol / focus.
- Grille 1 → 2-3 → 4 colonnes ; la carte change de disposition selon la largeur de sa colonne (container query).

## 3. Détail d'un plat — `plat.html?id=makroudh`
| Mobile clair | Mobile sombre | Desktop clair | Desktop sombre |
|---|---|---|---|
| ![](captures/plat-mobile-clair.jpg) | ![](captures/plat-mobile-sombre.jpg) | ![](captures/plat-desktop-clair.jpg) | ![](captures/plat-desktop-sombre.jpg) |

- Lecture de `?id=` dans l'URL, titre de l'onglet mis à jour, fil d'Ariane.
- Prix, catégorie, badges, description détaillée, **allergènes**, « Vous aimerez aussi » (même catégorie).
- Id inconnu → message « Plat introuvable » et retour au menu.

## 4. Événements — `evenements.html`
| Mobile clair | Mobile sombre | Desktop clair | Desktop sombre |
|---|---|---|---|
| ![](captures/evenements-mobile-clair.jpg) | ![](captures/evenements-mobile-sombre.jpg) | ![](captures/evenements-desktop-clair.jpg) | ![](captures/evenements-desktop-sombre.jpg) |

- 21 événements (lectures le mardi, rencontres le jeudi, ateliers le samedi) du 15/12/2026 au 30/01/2027.
- Dates dans `<time datetime>`, filtres par type, badges « Complet », « Plus que N places », « N places libres ».
- « Réserver » ouvre le formulaire pré-rempli ; bouton désactivé si l'événement est complet ou passé.

## 5. Réservation — `reservation.html` (page formulaire)
| Mobile clair | Mobile sombre | Desktop clair | Desktop sombre |
|---|---|---|---|
| ![](captures/reservation-mobile-clair.jpg) | ![](captures/reservation-mobile-sombre.jpg) | ![](captures/reservation-desktop-clair.jpg) | ![](captures/reservation-desktop-sombre.jpg) |

- 9 champs (nom, e-mail, téléphone +216, personnes, motif, événement, date, heure, message 300 caractères, accord).
- Le menu « Heure » ne propose que les créneaux libres du jour (`data/disponibilites.json`) ; le dimanche 10 h – 19 h.
- Motif « Événement » : choix de l'événement, date et heure remplies, nombre de personnes limité aux places restantes.
- Erreurs : messages en français sous chaque champ (`aria-describedby`, `aria-invalid`) et résumé focalisé avec liens :

![Formulaire en erreur](captures/etat-formulaire-erreurs.jpg)

- Envoi valide : confirmation annoncée (aria-live) avec une référence QHW-… (aucune donnée envoyée) :

![Confirmation](captures/etat-formulaire-confirmation.jpg)

- « Ma réservation » : retrouver une demande avec sa référence et son e-mail (ex. QHW-20261201 / mariem.ayadi@exemple.tn) :

![Ma réservation](captures/etat-ma-reservation.jpg)

## 6. À propos — `a-propos.html`
| Mobile clair | Mobile sombre | Desktop clair | Desktop sombre |
|---|---|---|---|
| ![](captures/a-propos-mobile-clair.jpg) | ![](captures/a-propos-mobile-sombre.jpg) | ![](captures/a-propos-desktop-clair.jpg) | ![](captures/a-propos-desktop-sombre.jpg) |

- Histoire du lieu, équipe (`data/equipe.json`), valeurs, plan d'accès avec description textuelle complète (`alt`).

## 7. Sans JavaScript
![Menu sans JavaScript](captures/etat-sans-javascript-menu.jpg)

Tout le contenu essentiel reste affiché : navigation visible, 12 cartes du menu, 21 événements, équipe,
formulaire avec validation HTML native. Le thème suit alors celui du système.

## 8. Contrôles réalisés
| Contrôle | Résultat |
|---|---|
| Validateur HTML W3C (6 pages) | 0 erreur, 0 avertissement |
| Validateur CSS W3C (23 fichiers) | 0 erreur, sauf `container-type` et `@container` dans `card.css`, pas encore reconnus par le validateur alors qu'ils sont standard (CSS Containment 3) et supportés par tous les navigateurs récents |
| Axe (WCAG 2.2 AA + bonnes pratiques) | 0 violation : 6 pages × 2 thèmes × 2 largeurs + formulaire en erreur + menu ouvert |
| Clavier (Tab / Maj+Tab / Entrée / Échap) | tous les éléments atteignables, focus visible, jamais masqué par l'en-tête |
| Contrastes des tokens | tous ≥ 4.5:1 (texte) et ≥ 3:1 (interface) dans les 2 thèmes (voir cahier des charges §7) |
| Sans JavaScript | contenu et navigation disponibles |
