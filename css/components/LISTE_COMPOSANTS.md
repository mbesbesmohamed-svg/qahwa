# Composants (14 — minimum 5 demandés)

| Bloc BEM | Fichier | Éléments / modificateurs | Micro-interaction |
|---|---|---|---|
| `.site-header` + `.nav` | site-header.css | `__inner`, `__logo`, `__actions` · `nav__list`, `__link`, `__toggle`, `--js`, `--open`, `[aria-current]` | pastille au survol, ouverture animée du menu |
| `.theme-toggle` | theme-toggle.css | `[aria-pressed]` | rotation de l'icône |
| `.button` | button.css | `--primary`, `--ghost`, `--small`, `:disabled` | soulèvement au survol, retour à l'appui |
| `.hero` | hero.css | `__inner`, `__eyebrow`, `__title`, `__text`, `__actions`, `__art` | tasse qui flotte |
| `.section` (+ `.split`, `.feature-list`) | section.css | `__head`, `__title`, `__intro`, `__more`, `--alt` | — |
| `.card` (+ `.card-grid`) | card.css | `__picture`, `__media`, `__body`, `__top`, `__title`, `__price`, `__text`, `__badges`, `--featured`, `--3` | élévation au survol / focus |
| `.badge` | badge.css | `--vegan`, `--nouveau`, `--warning`, `--success`, `--complet`, `--neutral` | — |
| `.filter-bar` | filter-bar.css | `__button` (`[aria-pressed]`), `__count` | bordure au survol |
| `.event-item` (+ `.event-list`) | event-item.css | `__date`, `__day`, `__month`, `__weekday`, `__body`, `__type`, `__title`, `__meta`, `__text`, `__actions`, `--complet` | — |
| `.form` / `.form-field` / `.notice` / `.choice` | form-field.css | `__label`, `__input`, `__hint`, `__error`, `--invalid` · `__summary` · `notice--info`, `--error` | message d'erreur qui glisse |
| `.team-card` / `.quote` | team-card.css | `__avatar`, `__name`, `__role`, `__bio` | — |
| `.info-card` (+ `.info-grid`, `.hours`, `.map`) | info-card.css | — | — |
| `.dish` / `.breadcrumb` | dish.css | `__media`, `__body`, `__category`, `__price`, `__allergens` | — |
| `.site-footer` | site-footer.css | `__grid`, `__title`, `__list`, `__hours`, `__bottom` | — |

Container query : chaque cellule de `.card-grid` a `container-type: inline-size` ;
`@container (width >= 30rem)` met l'image à gauche du texte.
Toutes les animations sont neutralisées par `prefers-reduced-motion: reduce` (base.css).
