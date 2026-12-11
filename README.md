<<<<<<< HEAD
# Qahwa ☕ — café-librairie (projet fictif)

Site vitrine d'un café-librairie fictif à Tunis : menu, événements (lectures, ateliers), réservation.
HTML5 + CSS3 + JavaScript natif (ES modules). **Aucun framework, aucun backend.**

> ⚠️ Le squelette puis les pages, composants, JavaScript et données ont été **générés avec Claude**
> (voir `docs/RAPPORT_IA.md`, entrées 1 à 5). Le groupe doit relire, comprendre, tester et pouvoir expliquer chaque fichier.

## Lancer le site

Les ES modules et `fetch()` ne marchent pas en `file://`. Utiliser un petit serveur local :
- VS Code → extension **Live Server** → « Open with Live Server », ou
- `python -m http.server 8000` puis ouvrir http://localhost:8000

## Arborescence

```
qahwa/
├── index.html            Accueil
├── menu.html             Grille du menu (≥ 6 cartes, données de data/menu.json)
├── plat.html             Détail d'un plat (plat.html?id=...)
├── evenements.html       Événements (lectures, ateliers)
├── reservation.html      Formulaire de réservation
├── a-propos.html         Histoire, équipe, accès
├── _modele.html          Modèle de page à copier (ne pas lier dans le menu)
├── css/
│   ├── main.css          Point d'entrée : imports dans les couches
│   ├── layers.css        Ordre des @layer
│   ├── tokens/           Niveau 1 = primitives, niveau 2 = sémantiques
│   ├── base/             reset + styles des éléments HTML
│   ├── layout/           conteneur, grilles, en-tête, pied de page
│   ├── components/       un fichier par composant BEM
│   └── utilities/        classes utilitaires (visually-hidden…)
├── js/
│   ├── main.js           Point d'entrée (type="module")
│   └── modules/          data, render, theme, nav, home, menu-list, dish-detail, events-list, team, form, booking-lookup
├── data/                 menu, evenements, disponibilites, reservations-exemples, equipe (JSON fictifs)
├── assets/               images AVIF/WebP/JPG (3 tailles), sources SVG, favicon
└── docs/                 cahier des charges, rapport IA, checklist, maquettes
```

## Conventions

- **BEM** : `.card`, `.card__title`, `.card--featured`. Un bloc = un fichier dans `css/components/`.
- **Nesting CSS** natif : `&__title`, `&--featured`, `&:hover`, `@media` imbriqués.
- **Tokens** : les composants n'utilisent **que** les tokens sémantiques (`--color-surface`), jamais les primitives (`--brown-700`).
- **Couches** : `reset, tokens, base, layout, components, utilities` (ordre déclaré une fois dans `css/layers.css`).
- **Mobile-first** : styles de base = mobile, puis `@media (width >= 48rem)` et `(width >= 75rem)`.
- **Sans JS** : chaque page doit rester lisible et navigable si JavaScript est désactivé.

## Git — règles du groupe (détail : `docs/GIT.md`)

- `main` est protégée : on n'y pousse jamais directement.
- Une branche par tâche : `feat/menu-grille`, `fix/contraste-bouton`, `docs/cahier-charges`.
- Pull request + relecture par **un autre membre** avant fusion.
- Commits petits et clairs : `feat(menu): grille de cartes responsive`.
- Chacun commite **avec son propre compte**, régulièrement.

## Répartition (à adapter)

| Membre | Pages | Composants / JS | Docs |
|---|---|---|---|
| A | index, a-propos | header + nav, `nav.js` (menu mobile) | cahier des charges |
| B | menu, plat | card, badge, `menu-list.js` (JSON) | rapport de présentation |
| C | reservation | form-field, button, `form.js` (validation + aria-live) | rapport IA |
| D | evenements | event-item, footer, `theme.js` (clair/sombre) | checklist a11y + W3C |
=======
# qahwa
>>>>>>> 2a498b25f0327145a19677c10da5718dc4163456
