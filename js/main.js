// Point d'entrée JavaScript (chargé avec type="module", donc différé automatiquement).
// Chaque fonctionnalité vit dans son propre module ; les modules de page ne sont
// chargés (import dynamique) que si la page contient l'élément correspondant.
import { initTheme } from './modules/theme.js';
import { initNav } from './modules/nav.js';

initTheme();
initNav();

const pages = [
  ['[data-home]', () => import('./modules/home.js').then((m) => m.initHome)],
  ['[data-menu]', () => import('./modules/menu-list.js').then((m) => m.initMenuList)],
  ['[data-dish-page]', () => import('./modules/dish-detail.js').then((m) => m.initDishDetail)],
  ['[data-events]', () => import('./modules/events-list.js').then((m) => m.initEventsList)],
  ['[data-team]', () => import('./modules/team.js').then((m) => m.initTeam)],
  ['[data-booking-form]', () => import('./modules/form.js').then((m) => m.initForm)],
  ['[data-lookup-form]', () => import('./modules/booking-lookup.js').then((m) => m.initBookingLookup)],
];

for (const [selector, load] of pages) {
  const root = document.querySelector(selector);
  if (root) load().then((init) => init(root));
}

// Année du pied de page
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
