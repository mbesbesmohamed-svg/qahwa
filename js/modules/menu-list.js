// Page Menu : génère les cartes depuis data/menu.json et gère les filtres par catégorie.
// Sans JS, les cartes écrites en HTML restent affichées (toutes catégories).
import { loadJSON, CATEGORIES } from './data.js';
import { dishGridHTML, announce, loadErrorHTML } from './render.js';

export async function initMenuList(root) {
  const grid = root.querySelector('[data-menu-grid]');
  const bar = root.querySelector('[data-menu-filters]');
  const count = root.querySelector('[data-menu-count]');

  let dishes;
  try {
    dishes = await loadJSON('menu');
  } catch {
    grid.insertAdjacentHTML('beforebegin', loadErrorHTML());
    return;
  }

  grid.innerHTML = dishGridHTML(dishes, { level: 2 });

  const filters = [['tous', 'Tous'], ...Object.entries(CATEGORIES)];
  bar.innerHTML = filters
    .map(([key, label]) => `<li><button class="filter-bar__button" type="button" data-filter="${key}" aria-pressed="${key === 'tous'}">${label}</button></li>`)
    .join('');
  bar.hidden = false;

  const apply = (key, { speak = true } = {}) => {
    let shown = 0;
    grid.querySelectorAll(':scope > li').forEach((li) => {
      const match = key === 'tous' || li.firstElementChild.dataset.categorie === key;
      li.hidden = !match;
      if (match) shown += 1;
    });
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === key)));
    const text = `${shown} plat${shown > 1 ? 's' : ''} affiché${shown > 1 ? 's' : ''}`;
    count.textContent = key === 'tous' ? `${text} sur ${dishes.length}` : `${text} · ${CATEGORIES[key]}`;
    if (speak) announce(text);
    // L'URL garde le filtre (#douceurs) : lien partageable, retour arrière cohérent
    history.replaceState(null, '', key === 'tous' ? location.pathname : `#${key}`);
  };

  bar.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (button) apply(button.dataset.filter);
  });

  const initial = location.hash.slice(1);
  apply(CATEGORIES[initial] ? initial : 'tous', { speak: false });
}
