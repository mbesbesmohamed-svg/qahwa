// Page Détail : lit ?id= dans l'URL et affiche le plat correspondant + « Vous aimerez aussi ».
import { loadJSON, CATEGORIES, esc, formatPrice } from './data.js';
import { badgesHTML, dishGridHTML, loadErrorHTML, pictureHTML } from './render.js';

export async function initDishDetail(root) {
  const id = new URLSearchParams(location.search).get('id');
  const target = root.querySelector('[data-dish]');
  const crumb = root.querySelector('[data-dish-crumb]');
  const related = root.querySelector('[data-related]');

  let dishes;
  try {
    dishes = await loadJSON('menu');
  } catch {
    target.innerHTML = loadErrorHTML();
    return;
  }

  const dish = dishes.find((d) => d.id === id);
  if (!dish) {
    document.title = 'Plat introuvable — Qahwa';
    crumb.textContent = 'Plat introuvable';
    target.innerHTML = `
      <div class="notice notice--error">
        <h1>Plat introuvable</h1>
        <p>Ce plat n'existe pas ou n'est plus à la carte.</p>
        <p><a class="button button--primary" href="menu.html">Retour au menu</a></p>
      </div>`;
    related.hidden = true;
    return;
  }

  document.title = `${dish.nom} — Menu — Qahwa`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', dish.description);
  crumb.textContent = dish.nom;

  const allergens = dish.allergenes.length
    ? `Allergènes : ${dish.allergenes.map(esc).join(' / ')}`
    : 'Allergènes : aucun des 14 allergènes majeurs.';

  target.innerHTML = `
    <article class="dish">
      ${pictureHTML(`assets/images/menu/${esc(dish.image)}`, { sizes: '(width >= 48rem) 36rem, 92vw', className: 'dish__media', lazy: false })}
      <div class="dish__body">
        <p class="dish__category"><a href="menu.html#${esc(dish.categorie)}">${esc(CATEGORIES[dish.categorie])}</a></p>
        <h1>${esc(dish.nom)}</h1>
        <p class="dish__price">${formatPrice(dish.prix)}</p>
        ${badgesHTML(dish.badges)}
        <p>${esc(dish.details)}</p>
        <p class="dish__allergens">${allergens}</p>
        <p><a class="button button--primary" href="reservation.html">Réserver une table</a></p>
      </div>
    </article>`;

  // « Vous aimerez aussi » : 2 autres plats de la même catégorie (complété par d'autres si besoin)
  const same = dishes.filter((d) => d.categorie === dish.categorie && d.id !== dish.id);
  const others = dishes.filter((d) => d.categorie !== dish.categorie && d.vedette);
  const picks = [...same, ...others].slice(0, 2);
  related.querySelector('[data-related-grid]').innerHTML = dishGridHTML(picks, { level: 3 });
  related.hidden = false;
}
