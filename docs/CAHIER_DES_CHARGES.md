# Cahier des charges — Qahwa

> Les noms des membres et le planning réel (section 11) sont à compléter par le groupe.

## 1. Idée
Qahwa est un café-librairie **fictif** situé dans la médina de Tunis : on y boit un café, on y lit,
on y assiste à des lectures, des rencontres d'auteurs et des ateliers. Le site vitrine présente le lieu,
son menu et son programme, et permet de demander une réservation (table ou place à un événement).

## 2. Public cible
| Public | Besoins | Usage principal |
|---|---|---|
| Étudiants et jeunes actifs (18-35 ans) | lieu calme pour lire ou travailler, Wi-Fi, prises, prix | **mobile** (en déplacement), parfois ordinateur |
| Touristes visitant la médina | horaires, accès, spécialités tunisiennes, ambiance | **mobile**, souvent en 4G, parfois lecteur d'écran ou zoom |
| Habitués, lecteurs | programme des lectures et ateliers, places restantes | mobile et ordinateur |

Besoins d'accessibilité retenus : navigation complète au clavier, lecteurs d'écran (NVDA, VoiceOver),
zoom jusqu'à 200 %, préférence « mouvement réduit », thème sombre (lecture le soir), contrastes AA.

## 3. Objectifs
| Objectif | Indicateur mesurable (cible) |
|---|---|
| Donner envie de venir | 3 spécialités et 3 prochains événements visibles dès l'accueil |
| Informer | horaires + adresse accessibles en ≤ 1 clic depuis toutes les pages (pied de page) |
| Permettre une demande de réservation | formulaire rempli en < 2 minutes ; erreurs annoncées et corrigeables au clavier |
| Être accessible | 0 violation Axe (WCAG 2.2 AA), contrastes ≥ 4.5:1 dans les 2 thèmes |
| Être léger | images de carte ≤ 10 Ko (AVIF), aucun framework, 0 erreur W3C HTML |

## 4. Arborescence
```
Accueil (index.html)
├── Menu (menu.html) ──> Détail d'un plat (plat.html?id=…)
├── Événements (evenements.html) ──> Réserver (reservation.html?evenement=…)
├── Réserver (reservation.html)
└── À propos (a-propos.html)
```
Navigation commune (en-tête) + pied de page commun (adresse, horaires, liens) sur toutes les pages.
`_modele.html` sert de gabarit pour créer une page (non liée dans le menu).

## 5. Périmètre fonctionnel
| Fonctionnalité | Retenue | Page | Sans JavaScript |
|---|---|---|---|
| Menu mobile (bouton « Menu », Échap, aria-expanded) | ✅ | toutes | liste des liens visible |
| Mode clair / sombre mémorisé | ✅ | toutes | suit le thème du système |
| Grille du menu (12 cartes) générée depuis `data/menu.json` | ✅ | menu | 12 cartes écrites en HTML |
| Filtres par catégorie + annonce « N plats affichés » (aria-live) | ✅ | menu | toutes les cartes visibles |
| Détail d'un plat (prix, description, allergènes, « Vous aimerez aussi ») | ✅ | plat | message + lien vers le menu |
| Liste des 21 événements, filtres par type, badges Complet / Plus que N places | ✅ | événements | 21 événements en HTML |
| Formulaire de réservation : créneaux libres réels, lien avec l'événement, validation accessible | ✅ | réservation | validation HTML native |
| « Ma réservation » (référence + e-mail) | ✅ | réservation | — (nécessite JS) |
| Paiement en ligne, compte client, envoi réel d'e-mail | ❌ hors périmètre (pas de backend) | — | — |

Données (aucun backend) : `data/menu.json` (12 plats), `data/evenements.json` (21 événements du 15/12/2026
au 30/01/2027), `data/disponibilites.json` (créneaux de 30 min du 14/12/2026 au 31/01/2027, 12 tables),
`data/reservations-exemples.json` (10 réservations), `data/equipe.json` (4 personnes).
Règles de cohérence : une réservation « Événement » pointe vers l'id d'un événement et a la même date et heure ;
un événement complet ne peut pas être réservé ; un créneau à 0 table est grisé ; ≤ 8 personnes par réservation.

## 6. Architecture

### 6.1 Dossiers
```
qahwa/
├── *.html                  6 pages + _modele.html
├── css/
│   ├── main.css            point d'entrée : @import de chaque fichier dans sa couche
│   ├── layers.css          ordre des couches (@layer …;)
│   ├── tokens/             primitives.css (niveau 1) · semantic.css (niveau 2, clair + sombre)
│   ├── base/               reset.css · base.css (éléments HTML, focus, reduced-motion)
│   ├── layout/             container.css · page.css (page-head, layout-aside, stack)
│   ├── components/         un fichier par bloc BEM (14 fichiers)
│   └── utilities/          visually-hidden, skip-link, hidden
├── js/
│   ├── main.js             point d'entrée (type="module"), charge les modules de la page
│   └── modules/            data · render · theme · nav · home · menu-list · dish-detail
│                           · events-list · team · form · booking-lookup
├── data/                   JSON fictifs
├── assets/
│   ├── images/             AVIF/WebP/JPG en 400/800/1200 px ; sources/ = SVG d'origine
│   └── icons/              favicon.svg
└── docs/                   cahier des charges, rapports, checklist, maquettes/, captures/
```

### 6.2 CSS en couches
`@layer reset, tokens, base, layout, components, utilities;` (déclaré une fois dans `layers.css`).
Une couche placée plus loin gagne **toujours**, quelle que soit la spécificité :
- `reset` en premier : il doit pouvoir être écrasé par tout le reste ;
- `tokens` ne contient que des variables ;
- `base` stylise les balises (h1, a, :focus-visible) sans classe ;
- `layout` place les grands blocs ; `components` stylise les blocs BEM ;
- `utilities` en dernier : `.visually-hidden` ou `[hidden]` doivent gagner sur un composant.

### 6.3 Design tokens sur 2 niveaux
| Niveau 1 — primitive (ce qu'elle EST) | Valeur | Niveau 2 — sémantique (son RÔLE) clair → sombre |
|---|---|---|
| `--brown-50` | #faf6f1 | `--color-bg` (clair) · `--color-text` (sombre) |
| `--brown-100` | #f0e6da | `--color-surface-alt` (clair) |
| `--brown-200` | #e2d2bf | `--color-border` (clair) · `--color-text-muted` (sombre) |
| `--brown-300` | #c9a98a | `--color-primary` (sombre) · `--color-hero-button` |
| `--brown-500` | #8b5e3c | `--color-primary` (clair) |
| `--brown-700` | #5a3a22 | `--color-text-muted`, `--color-link` (clair) · `--color-border` (sombre) |
| `--brown-800` | #3d2717 | `--color-surface` (sombre) · `--color-hero-from` (clair) |
| `--brown-850` | #34210f | `--color-surface-alt` (sombre) |
| `--brown-900` | #2b1b10 | `--color-text` (clair) · `--color-bg` (sombre) |
| `--olive-500` / `--olive-300` | #59672b / #b5c27a | `--color-accent`, `--color-focus`, `--color-vegan` |
| `--red-600` / `--red-300` | #b3261e / #f2b8b5 | `--color-error` |
| `--amber-700` / `--amber-200` | #8a4b00 / #f6d28b | `--color-warning` |
| `--green-700` / `--green-200` | #2f6b2f / #b9dfb0 | `--color-success` |
| `--space-1` … `--space-6` | 0.25 → 4 rem | marges et espacements |
| `--font-size-200` … `--font-size-700` | `clamp()` | tailles de texte fluides |

Règle : les composants n'utilisent **que** les tokens sémantiques (vérifié : aucune primitive hors de `tokens/`).
Le mode sombre ne modifie que `semantic.css` (via `prefers-color-scheme` et `[data-theme="dark"]`).

### 6.4 Composants BEM (14)
`site-header` + `nav` · `theme-toggle` · `button` · `hero` · `section` (+ `split`, `feature-list`) · `card` ·
`badge` · `filter-bar` · `event-item` · `form` / `form-field` / `notice` · `team-card` / `quote` · `info-card` ·
`dish` / `breadcrumb` · `site-footer`. Détail : `css/components/LISTE_COMPOSANTS.md`.

### 6.5 Modules JavaScript (ES modules natifs)
| Module | Rôle |
|---|---|
| `main.js` | initialise thème + nav ; importe dynamiquement le module de la page (`[data-menu]`, `[data-booking-form]`…) |
| `data.js` | `fetch` des JSON (cache), libellés, formats (prix « 3,500 DT », dates FR, heures « 18 h 30 ») |
| `render.js` | gabarits partagés (carte, événement, `<picture>`), `announce()` vers la zone aria-live |
| `theme.js` | bouton clair/sombre, `aria-pressed`, `localStorage`, suit le système par défaut |
| `nav.js` | menu mobile : `aria-expanded`, `aria-controls`, Échap rend le focus au bouton |
| `home.js` / `team.js` | spécialités, prochains événements, équipe |
| `menu-list.js` / `events-list.js` | grilles + filtres (`aria-pressed`), annonce du nombre de résultats |
| `dish-detail.js` | lit `?id=` (`URLSearchParams`), met à jour `<title>`, gère l'id inconnu |
| `form.js` | créneaux du jour, lien événement, validation (aria-invalid, aria-describedby, résumé focalisé, aria-live) |
| `booking-lookup.js` | retrouve une réservation (JSON + `localStorage`) |

## 7. Charte graphique
- **Ambiance** : café torréfié, crème, olivier ; coins arrondis, ombres douces.
- **Polices (2)** : *Playfair Display* 700 (titres), *Inter* 400/500/600 (texte), via Google Fonts.
- **Icônes** : SVG en ligne, dessinées au trait (style Lucide, licence ISC), `aria-hidden="true"`.
- **Illustrations** : dessins vectoriels maison (`assets/images/sources/`), exportés en AVIF/WebP/JPG.
- **Contrastes mesurés** (formule WCAG, sur les tokens) :

| Texte / élément | Fond | Clair | Sombre | Seuil |
|---|---|---|---|---|
| `--color-text` | `--color-bg` | 15.4:1 ✅ | 15.4:1 ✅ | 4.5:1 |
| `--color-text` | `--color-surface` | 16.6:1 ✅ | 13.0:1 ✅ | 4.5:1 |
| `--color-text-muted` | `--color-bg` | 9.5:1 ✅ | 11.2:1 ✅ | 4.5:1 |
| `--color-text-muted` | `--color-surface` | 10.2:1 ✅ | 9.5:1 ✅ | 4.5:1 |
| `--color-text-muted` | `--color-surface-alt` | 8.3:1 ✅ | 10.4:1 ✅ | 4.5:1 |
| `--color-link` | `--color-bg` | 9.5:1 ✅ | 7.5:1 ✅ | 4.5:1 |
| `--color-on-primary` | `--color-primary` | 5.6:1 ✅ | 7.5:1 ✅ | 4.5:1 |
| `--color-primary-hover` | `--color-surface` | 10.2:1 ✅ | 9.5:1 ✅ | 4.5:1 |
| `--color-accent` | `--color-surface` | 6.2:1 ✅ | 7.3:1 ✅ | 4.5:1 |
| `--color-accent` | `--color-surface-alt` | 5.0:1 ✅ | 8.0:1 ✅ | 4.5:1 |
| `--color-accent` | `--color-bg` | 5.7:1 ✅ | 8.7:1 ✅ | 4.5:1 |
| `--color-error` | `--color-surface` | 6.5:1 ✅ | 8.2:1 ✅ | 4.5:1 |
| `--color-error` | `--color-bg` | 6.1:1 ✅ | 9.7:1 ✅ | 4.5:1 |
| `--color-warning` | `--color-surface` | 6.8:1 ✅ | 9.7:1 ✅ | 4.5:1 |
| `--color-success` | `--color-surface` | 6.4:1 ✅ | 9.5:1 ✅ | 4.5:1 |
| `--color-vegan` | `--color-surface` | 6.2:1 ✅ | 7.3:1 ✅ | 4.5:1 |
| `--color-new` | `--color-surface` | 10.2:1 ✅ | 6.3:1 ✅ | 4.5:1 |
| `--color-focus` (bordure de champ / focus) | `--color-bg` | 5.7:1 ✅ | 8.7:1 ✅ | 3:1 |
| `--color-text-muted` (bordure de champ / focus) | `--color-bg` | 9.5:1 ✅ | 11.2:1 ✅ | 3:1 |
| `--color-on-hero` | `--color-hero-from` | 13.0:1 ✅ | 17.4:1 ✅ | 4.5:1 |
| `--color-on-hero` | `--color-hero-to` | 5.2:1 ✅ | 13.0:1 ✅ | 4.5:1 |
| `--color-hero-accent` | `--color-hero-from` | 6.3:1 ✅ | 8.5:1 ✅ | 4.5:1 |
| `--color-on-hero-button` | `--color-hero-button` | 7.5:1 ✅ | 7.5:1 ✅ | 4.5:1 |

Vérification complémentaire : Axe DevTools (axe-core 4.14.1) → **0 violation** sur les 6 pages, mobile et desktop,
thème clair et sombre, formulaire en erreur et menu mobile ouvert.

## 8. Maquettes et zoning
- **Zoning** mobile (390 px) et desktop (1280 px) de chaque page : `docs/maquettes/zoning-<page>-<mobile|desktop>.svg`.
- **Maquettes** (rendu final) mobile et desktop, clair et sombre : `docs/captures/` (voir le rapport de présentation).

| Page | Zoning mobile | Zoning desktop |
|---|---|---|
| Accueil | ![](maquettes/zoning-accueil-mobile.svg) | ![](maquettes/zoning-accueil-desktop.svg) |
| Menu | ![](maquettes/zoning-menu-mobile.svg) | ![](maquettes/zoning-menu-desktop.svg) |
| Détail | ![](maquettes/zoning-plat-mobile.svg) | ![](maquettes/zoning-plat-desktop.svg) |
| Événements | ![](maquettes/zoning-evenements-mobile.svg) | ![](maquettes/zoning-evenements-desktop.svg) |
| Réservation | ![](maquettes/zoning-reservation-mobile.svg) | ![](maquettes/zoning-reservation-desktop.svg) |
| À propos | ![](maquettes/zoning-a-propos-mobile.svg) | ![](maquettes/zoning-a-propos-desktop.svg) |

> Note honnête : ces zonings ont été produits à partir du site construit. Si le groupe a réalisé des croquis
> ou une maquette Figma AVANT de coder, les ajouter ici (ils comptent davantage pour la démarche).

## 9. Mises en page responsive (mobile-first)
| Largeur | Grille du menu | Navigation | Réservation | Pied de page |
|---|---|---|---|---|
| < 48rem (mobile) | 1 colonne | bouton « Menu » (liste repliée) | 1 colonne | 1 colonne |
| 48–75rem (tablette) | 2-3 colonnes (`auto-fill, minmax(16rem, 1fr)`) | liens visibles | formulaire en 2 colonnes | 3 colonnes |
| ≥ 75rem (desktop) | 4 colonnes | liens visibles | formulaire + colonne latérale | 3 colonnes |

Techniques : **Grid** (grilles, formulaire, pied de page, détail), **Flexbox** (en-tête, nav, filtres, badges,
boutons), unités fluides (`clamp()` pour les tailles de texte, `min(100% - …, 72rem)` pour le conteneur,
`%`, `rem`, `vw` dans `sizes`), **container query** : `.card` passe en disposition horizontale
(image à gauche) quand SA colonne fait ≥ 30rem (`container-type: inline-size` sur chaque `li`).

## 10. Médias et performance
- `<picture>` : AVIF puis WebP puis JPG, chacun en 400/800/1200 px (`srcset` + `sizes`) ; 4 à 11 Ko par image en AVIF.
- `loading="lazy"` sur toutes les images sous la ligne de flottaison ; l'image du détail (en haut) en `fetchpriority="high"`.
- `width` / `height` sur chaque `<img>` + `height: auto` → pas de saut de mise en page.
- JavaScript chargé en `type="module"` (différé) ; les modules de page sont importés seulement si la page en a besoin.

## 11. Planning (15 jours) et répartition — à adapter
| Jours | Étape | Responsable |
|---|---|---|
| J1–J2 | idée, cahier des charges, zoning, charte | tous |
| J3–J4 | tokens, couches, reset/base, en-tête, bouton | A |
| J5–J8 | pages et composants (voir README : A index/à propos, B menu/plat, C réservation, D événements) | A, B, C, D |
| J9–J10 | JavaScript : nav/thème (A, D), listes (B, D), formulaire (C) | A–D |
| J11–J12 | images optimisées, responsive, container query | B, D |
| J13 | tests : W3C, Axe, clavier, contrastes, sans JS | C, D |
| J14 | captures, rapport de présentation, rapport IA | tous |
| J15 | relecture, répétition de l'oral | tous |
