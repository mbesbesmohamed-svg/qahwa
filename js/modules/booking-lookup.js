// « Ma réservation » : retrouver une demande avec sa référence + son e-mail.
// Cherche dans data/reservations-exemples.json et dans les demandes faites dans ce navigateur.
import { loadJSON, esc, formatDateLong, formatTime } from './data.js';

const STATUS = {
  'confirmée': 'success',
  'en attente': 'warning',
  'annulée': 'error',
};

export function initBookingLookup(form) {
  const result = document.querySelector('[data-lookup-result]');
  const ref = form.querySelector('#ref');
  const mail = form.querySelector('#ref-email');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const reference = ref.value.trim().toUpperCase();
    const email = mail.value.trim().toLowerCase();

    let samples = [];
    let events = [];
    try {
      [samples, events] = await Promise.all([loadJSON('reservations-exemples'), loadJSON('evenements')]);
    } catch { /* on cherche quand même dans le navigateur */ }
    let local = [];
    try { local = JSON.parse(localStorage.getItem('qahwa-reservations') ?? '[]'); } catch { /* vide */ }

    const found = [...samples, ...local].find((r) => r.reference === reference && r.email.toLowerCase() === email);
    result.hidden = false;

    if (!found) {
      result.className = 'notice notice--error';
      result.innerHTML = '<h3>Aucune réservation trouvée</h3><p>Vérifiez la référence (QHW-…) et l\'adresse e-mail utilisée lors de la demande.</p>';
    } else {
      const ev = events.find((e) => e.id === found.evenement);
      const persons = `${found.personnes} personne${found.personnes > 1 ? 's' : ''}`;
      result.className = 'notice notice--info';
      result.innerHTML = `
        <h3>Réservation ${esc(found.reference)}</h3>
        <dl class="notice__list">
          <dt>Nom</dt><dd>${esc(found.nom)}</dd>
          <dt>Date</dt><dd>${esc(formatDateLong(found.date))} à ${formatTime(found.heure)}</dd>
          <dt>Personnes</dt><dd>${persons}</dd>
          <dt>Motif</dt><dd>${esc(ev ? `${found.motif} : ${ev.titre}` : found.motif)}</dd>
          <dt>Statut</dt><dd><span class="badge badge--${STATUS[found.statut] ?? 'neutral'}">${esc(found.statut[0].toUpperCase() + found.statut.slice(1))}</span></dd>
        </dl>`;
    }
    result.focus();
  });
}
