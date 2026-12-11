// Gabarits HTML réutilisés par plusieurs pages (accueil, menu, détail, événements).
// Les mêmes gabarits = les mêmes cartes partout.
import {
  BADGES, CATEGORIES, EVENT_TYPES, esc, formatPrice, formatTime,
  formatWeekday, formatMonth, parseDate, todayISO,
} from './data.js';

/** Tailles d'affichage des cartes (sizes) : 1 colonne en mobile, 2 en tablette, 3-4 en desktop */
export const CARD_SIZES = '(width >= 75rem) 18rem, (width >= 48rem) 45vw, 92vw';

/**
 * Image responsive : AVIF puis WebP puis JPG, chacun en 400/800/1200 px.
 * Le navigateur choisit le premier format qu'il connaît et la largeur adaptée à « sizes ».
 */
export function pictureHTML(base, { alt = '', sizes, className = '', pictureClass = '', lazy = true, width = 800, height = 600 }) {
  const set = (ext) => [400, 800, 1200].map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');
  return `<picture${pictureClass ? ` class="${pictureClass}"` : ''}>
    <source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">
    <source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">
    <img class="${className}" src="${base}-800.jpg" srcset="${set('jpg')}" sizes="${sizes}" alt="${esc(alt)}" width="${width}" height="${height}"${lazy ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">
  </picture>`;
}

export function badgesHTML(badges = []) {
  if (!badges.length) return '';
  const items = badges
    .map((b) => `<li><span class="badge badge--${esc(b)}">${esc(BADGES[b] ?? b)}</span></li>`)
    .join('');
  return `<ul class="card__badges" aria-label="Étiquettes">${items}</ul>`;
}

/** Carte d'un plat. level = niveau du titre (h2 sur la page Menu, h3 dans une section). */
export function dishCardHTML(dish, { level = 2, featured = false } = {}) {
  const h = `h${level}`;
  return `
<article class="card${featured ? ' card--featured' : ''}" data-categorie="${esc(dish.categorie)}">
  ${pictureHTML(`assets/images/menu/${esc(dish.image)}`, { sizes: CARD_SIZES, className: 'card__media', pictureClass: 'card__picture' })}
  <div class="card__body">
    <div class="card__top">
      <${h} class="card__title"><a href="plat.html?id=${encodeURIComponent(dish.id)}">${esc(dish.nom)}</a></${h}>
      <p class="card__price">${formatPrice(dish.prix)}</p>
    </div>
    <p class="card__text">${esc(dish.description)}</p>
    <p class="visually-hidden">Catégorie : ${esc(CATEGORIES[dish.categorie])}</p>
    ${badgesHTML(dish.badges)}
  </div>
</article>`;
}

export function dishGridHTML(dishes, options) {
  return dishes.map((d) => `<li>${dishCardHTML(d, options)}</li>`).join('');
}

/** État d'un événement : passé, complet, presque complet, ouvert. */
export function eventState(ev, today = todayISO()) {
  if (ev.date < today) return { key: 'passe', label: 'Passé', badge: 'neutral', open: false };
  if (ev.complet || ev.places_restantes === 0) return { key: 'complet', label: 'Complet', badge: 'complet', open: false };
  if (ev.places_restantes <= 3) {
    const label = ev.places_restantes === 1 ? "Plus qu'une place" : `Plus que ${ev.places_restantes} places`;
    return { key: 'presque', label, badge: 'warning', open: true };
  }
  return { key: 'ouvert', label: `${ev.places_restantes} places libres`, badge: 'success', open: true };
}

/** Un événement (liste de l'accueil et page Événements). */
export function eventItemHTML(ev, { level = 2, today = todayISO() } = {}) {
  const h = `h${level}`;
  const state = eventState(ev, today);
  const action = state.open
    ? `<a class="button button--primary button--small" href="reservation.html?evenement=${encodeURIComponent(ev.id)}">Réserver<span class="visually-hidden"> : ${esc(ev.titre)}</span></a>`
    : `<button class="button button--primary button--small" type="button" disabled>${state.key === 'passe' ? 'Terminé' : 'Complet'}<span class="visually-hidden"> : ${esc(ev.titre)}</span></button>`;
  return `
<article class="event-item${state.open ? '' : ' event-item--complet'}" data-type="${esc(ev.type)}">
  <time class="event-item__date" datetime="${esc(ev.date)}T${esc(ev.heure)}">
    <span class="event-item__weekday">${esc(formatWeekday(ev.date))}</span>
    <span class="event-item__day">${parseDate(ev.date).getDate()}</span>
    <span class="event-item__month">${esc(formatMonth(ev.date))}</span>
  </time>
  <div class="event-item__body">
    <p class="event-item__type">${esc(EVENT_TYPES[ev.type] ?? ev.type)} · ${esc(ev.recurrence)}</p>
    <${h} class="event-item__title">${esc(ev.titre)}</${h}>
    <p class="event-item__meta">
      <span>${formatTime(ev.heure)} · ${esc(ev.duree)}</span>
      <span>Avec ${esc(ev.animateur)}</span>
      <span>${formatPrice(ev.prix)}</span>
      <span>${ev.places} places</span>
    </p>
    <p class="event-item__text">${esc(ev.description)}</p>
  </div>
  <div class="event-item__actions">
    <span class="badge badge--${state.badge}">${esc(state.label)}</span>
    ${action}
  </div>
</article>`;
}

/** Annonce un message aux lecteurs d'écran (zone aria-live #annonces). */
export function announce(message) {
  const zone = document.getElementById('annonces');
  if (!zone) return;
  zone.textContent = '';
  // Petit délai : certains lecteurs d'écran ignorent un texte identique remplacé trop vite.
  setTimeout(() => { zone.textContent = message; }, 100);
}

/** Message affiché si un fichier JSON ne peut pas être chargé (ex. ouverture en file://). */
export function loadErrorHTML() {
  return `<p class="notice notice--error" role="alert">Les données n'ont pas pu être chargées.
  Ouvrez le site avec un serveur local (voir le README) plutôt qu'en double-cliquant sur le fichier.</p>`;
}
