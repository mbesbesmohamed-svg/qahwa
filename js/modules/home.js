// Accueil : 3 spécialités (vedette: true dans menu.json) + 3 prochains événements.
import { loadJSON, todayISO } from './data.js';
import { dishGridHTML, eventItemHTML } from './render.js';

export async function initHome(root) {
  const grid = root.querySelector('[data-home-dishes]');
  const list = root.querySelector('[data-home-events]');
  try {
    const [dishes, events] = await Promise.all([loadJSON('menu'), loadJSON('evenements')]);
    grid.innerHTML = dishGridHTML(dishes.filter((d) => d.vedette).slice(0, 3), { level: 3, featured: true });

    const today = todayISO();
    const upcoming = events.filter((e) => e.date >= today);
    const next = (upcoming.length ? upcoming : events.slice(-3)).slice(0, 3);
    list.innerHTML = next.map((e) => `<li>${eventItemHTML(e, { level: 3, today })}</li>`).join('');
  } catch {
    // Les versions écrites en HTML restent affichées : rien à faire.
  }
}
