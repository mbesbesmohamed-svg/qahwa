// Page Événements : génère la liste depuis data/evenements.json + filtres par type.
import { loadJSON, EVENT_TYPES, todayISO } from './data.js';
import { eventItemHTML, announce, loadErrorHTML } from './render.js';

export async function initEventsList(root) {
  const list = root.querySelector('[data-events-list]');
  const bar = root.querySelector('[data-events-filters]');
  const count = root.querySelector('[data-events-count]');

  let events;
  try {
    events = await loadJSON('evenements');
  } catch {
    list.insertAdjacentHTML('beforebegin', loadErrorHTML());
    return;
  }

  const today = todayISO();
  // Les événements à venir d'abord, les passés à la fin
  const upcoming = events.filter((e) => e.date >= today);
  const past = events.filter((e) => e.date < today);
  const ordered = [...upcoming, ...past];

  list.innerHTML = ordered.map((e) => `<li>${eventItemHTML(e, { level: 2, today })}</li>`).join('');

  const filters = [['tous', 'Tous'], ...Object.entries(EVENT_TYPES)];
  bar.innerHTML = filters
    .map(([key, label]) => `<li><button class="filter-bar__button" type="button" data-filter="${key}" aria-pressed="${key === 'tous'}">${label}${key === 'tous' ? '' : 's'}</button></li>`)
    .join('')
    .replace("Rencontre d'auteurs", "Rencontres d'auteurs");
  bar.hidden = false;

  const apply = (key, { speak = true } = {}) => {
    let shown = 0;
    list.querySelectorAll(':scope > li').forEach((li) => {
      const match = key === 'tous' || li.firstElementChild.dataset.type === key;
      li.hidden = !match;
      if (match) shown += 1;
    });
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === key)));
    const text = `${shown} événement${shown > 1 ? 's' : ''} affiché${shown > 1 ? 's' : ''}`;
    count.textContent = upcoming.length ? text : `${text} · programme terminé`;
    if (speak) announce(text);
  };

  bar.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (button) apply(button.dataset.filter);
  });
  apply('tous', { speak: false });
}
