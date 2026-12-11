# Checklist de l'énoncé (avec la preuve)

> [x] = fait et vérifié · [ ] = à faire par le groupe

## Pages
- [x] ≥ 5 pages HTML sémantiques, navigation commune — 6 pages + `_modele.html`
- [x] Page liste/grille avec ≥ 6 cartes — `menu.html`, 12 cartes
- [x] Page de détail — `plat.html?id=…`
- [x] Page avec formulaire — `reservation.html`
- [x] 0 erreur au validateur HTML W3C (chaque page) — vérifié le 2026-12-10
- [x] 0 erreur au validateur CSS W3C — sauf `@container` / `container-type`, inconnus du validateur (à expliquer à l'oral)

## Design system
- [x] Tokens sur 2 niveaux — `css/tokens/primitives.css` → `semantic.css`
- [x] Couches `@layer` — `css/layers.css` + `main.css`
- [x] Nommage BEM — `.card__title`, `.button--primary`, `.event-item--complet`…
- [x] Nesting CSS natif — `&:hover`, `&.bloc--variante`, `& svg`, `@media` imbriqués
- [x] ≥ 5 composants réutilisables — 14 (voir `css/components/LISTE_COMPOSANTS.md`)
- [x] Micro-interactions + `prefers-reduced-motion` — survol des cartes/boutons, icône du thème, erreurs animées, ouverture du menu

## Responsive
- [x] Mobile-first — styles de base mobile puis `@media (width >= 48rem)` / `(width >= 75rem)`
- [x] ≥ 3 mises en page — mobile / tablette / desktop (cahier des charges §9)
- [x] Flexbox ET Grid
- [x] Unités fluides — `clamp()`, `min()`, `%`, `rem`, `vw`
- [x] ≥ 1 container query — `.card` (`card.css`)

## Médias & performance
- [x] `srcset` + `sizes`, `<picture>` (AVIF/WebP + JPG), `loading="lazy"` (sauf image du haut)
- [x] `width`/`height` sur les images
- [x] Icônes SVG
- [x] 2 polices maximum — Playfair Display + Inter

## Accessibilité (WCAG 2.2 AA)
- [x] Tout utilisable au clavier (Tab, Maj+Tab, Entrée, Échap), ordre logique
- [x] Focus toujours visible et non masqué (2.4.7, 2.4.11) — `scroll-padding` sous l'en-tête collant
- [x] Lien d'évitement
- [x] Contrastes ≥ 4.5:1 / ≥ 3:1 dans les DEUX thèmes — tableau dans le cahier des charges
- [x] `alt` pertinents (vides pour les images décoratives des cartes, dont le titre suit)
- [x] Labels liés, erreurs annoncées (`aria-live`, `aria-describedby`, `aria-invalid`)
- [x] Cibles ≥ 24×24 px (2.5.8) — liens dans le texte exemptés par la norme
- [x] `lang="fr"`, titres hiérarchisés, un seul `h1` par page
- [x] 0 erreur dans Axe — 0 violation
- [ ] Test avec un vrai lecteur d'écran (NVDA ou VoiceOver), à noter dans le rapport

## JavaScript
- [x] ES modules natifs uniquement
- [x] Menu mobile, mode clair/sombre, renforts ARIA
- [x] Site utilisable avec JS désactivé

## Git — à faire par le groupe (voir `docs/GIT.md`)
- [ ] Dépôt public, branches, pull requests relues
- [ ] Commits de chaque membre, étalés dans le temps

## Livrables
- [x] Cahier des charges — `docs/CAHIER_DES_CHARGES.md` (reste : noms + planning réel)
- [ ] Lien GitHub
- [x] Rapport IA — `docs/RAPPORT_IA.md` (reste : sections « Validation » et « Analyse critique » à rédiger par vous)
- [x] Rapport de présentation — `docs/RAPPORT_PRESENTATION.md` (reste : une phrase par membre)
