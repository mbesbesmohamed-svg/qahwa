// À propos : cartes de l'équipe depuis data/equipe.json
import { loadJSON, esc } from './data.js';

const initials = (name) => name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase();

export async function initTeam(root) {
  try {
    const team = await loadJSON('equipe');
    root.innerHTML = team.map((p) => `
      <li>
        <article class="team-card">
          <span class="team-card__avatar" aria-hidden="true">${esc(initials(p.nom))}</span>
          <h3 class="team-card__name">${esc(p.nom)}</h3>
          <p class="team-card__role">${esc(p.role)}</p>
          <p class="team-card__bio">${esc(p.bio)}</p>
        </article>
      </li>`).join('');
  } catch {
    // Les cartes écrites en HTML restent affichées.
  }
}
