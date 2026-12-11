// Formulaire de réservation : créneaux réels (data/disponibilites.json), lien avec les
// événements (data/evenements.json), validation accessible, confirmation côté client.
// Sans JS : validation HTML native + liste d'heures fixe (8 h – 21 h).
import {
  loadJSON, todayISO, formatDateLong, formatDayMonth, formatTime, formatPrice, esc, EVENT_TYPES,
} from './data.js';
import { announce } from './render.js';

const MESSAGE_MAX = 300;
const PERSONS_MAX = 8;
const SEATS_PER_TABLE = 4;
const STORAGE_KEY = 'qahwa-reservations';
const PHONE = /^\+216\s?\d{2}\s?\d{3}\s?\d{3}$/;

export async function initForm(form) {
  form.noValidate = true; // on prend la main sur les messages (en français, annoncés)

  const $ = (sel) => form.querySelector(sel);
  const el = {
    nom: $('#nom'), email: $('#email'), telephone: $('#telephone'), date: $('#date'),
    heure: $('#heure'), personnes: $('#personnes'), evenement: $('#evenement'),
    message: $('#message'), accord: $('#accord'),
  };
  const motifs = [...form.querySelectorAll('input[name="motif"]')];
  const motifGroup = $('#motif');
  const eventWrap = $('[data-event-field]');
  const dateHint = $('#date-aide');
  const personsHint = $('#personnes-aide');
  const counter = $('#message-compteur');
  const summary = document.querySelector('[data-form-summary]');
  const success = document.querySelector('[data-form-success]');
  const eventNotice = document.querySelector('[data-event-notice]');

  let dispo = null;
  let events = [];
  try {
    [dispo, events] = await Promise.all([loadJSON('disponibilites'), loadJSON('evenements')]);
  } catch {
    // Sans données : le formulaire reste utilisable avec la liste d'heures écrite en HTML.
  }

  const today = todayISO();
  const minDate = dispo && dispo.periode.debut > today ? dispo.periode.debut : today;
  const maxDate = dispo?.periode.fin ?? '';
  el.date.min = minDate;
  if (maxDate) el.date.max = maxDate;
  if (dispo) {
    dateHint.textContent = maxDate >= minDate
      ? `Réservations en ligne du ${formatDateLong(minDate)} au ${formatDateLong(maxDate)}.`
      : 'Les réservations en ligne sont fermées pour le moment.';
  }

  const days = new Map((dispo?.jours ?? []).map((j) => [j.date, j]));
  const eventsById = new Map(events.map((e) => [e.id, e]));
  const bookable = events.filter((e) => e.date >= minDate && (!maxDate || e.date <= maxDate));

  // ---------- Liste des événements (affichée si motif = Événement) ----------
  el.evenement.innerHTML = '<option value="">Choisir un événement</option>' + bookable.map((e) => {
    const full = e.complet || e.places_restantes === 0;
    return `<option value="${esc(e.id)}"${full ? ' disabled' : ''}>${esc(formatDayMonth(e.date))}, ${formatTime(e.heure)} — ${esc(e.titre)}${full ? ' (complet)' : ''}</option>`;
  }).join('');

  const motif = () => motifs.find((r) => r.checked)?.value ?? '';
  const selectedEvent = () => (motif() === 'Événement' ? eventsById.get(el.evenement.value) : undefined);
  const personsMax = () => {
    const ev = selectedEvent();
    return ev ? Math.min(PERSONS_MAX, ev.places_restantes) : PERSONS_MAX;
  };
  const tablesNeeded = () => Math.max(1, Math.ceil((Number(el.personnes.value) || 1) / SEATS_PER_TABLE));
  const slotOf = (date, heure) => days.get(date)?.creneaux.find((c) => c.heure === heure);

  // ---------- Heures : uniquement les créneaux du jour choisi ----------
  function fillHours() {
    if (!dispo) return;
    const current = el.heure.value;
    const day = days.get(el.date.value);
    const ev = selectedEvent();
    let options = '';
    if (!el.date.value) {
      options = '<option value="">Choisissez d\'abord une date</option>';
    } else if (!day) {
      options = '<option value="">Aucun créneau ce jour-là</option>';
    } else {
      const need = tablesNeeded();
      options = '<option value="">Choisir une heure</option>' + day.creneaux.map((c) => {
        // Pour un événement, la place est comptée sur l'événement (salle de l'étage), pas sur les tables.
        const isEventSlot = ev && ev.date === day.date && ev.heure === c.heure;
        const enough = isEventSlot || c.tables_libres >= need;
        let label = formatTime(c.heure);
        if (isEventSlot) label += ' — début de l\'événement';
        else if (c.complet) label += ' — complet';
        else if (!enough) label += ` — ${c.tables_libres} table${c.tables_libres > 1 ? 's' : ''}, pas assez`;
        else label += ` — ${c.tables_libres} table${c.tables_libres > 1 ? 's' : ''} libre${c.tables_libres > 1 ? 's' : ''}`;
        return `<option value="${c.heure}"${enough ? '' : ' disabled'}>${label}</option>`;
      }).join('');
    }
    el.heure.innerHTML = options;
    const keep = [...el.heure.options].find((o) => o.value === current && !o.disabled);
    el.heure.value = keep ? current : '';
  }

  function updatePersons() {
    const max = personsMax();
    el.personnes.max = String(max);
    const ev = selectedEvent();
    personsHint.textContent = ev
      ? `Il reste ${ev.places_restantes} place${ev.places_restantes > 1 ? 's' : ''} pour cet événement (${max} maximum par réservation).`
      : `De 1 à ${PERSONS_MAX} personnes. Au-delà, appelez-nous.`;
  }

  function showEventNotice(ev) {
    if (!eventNotice) return;
    if (!ev) { eventNotice.hidden = true; return; }
    eventNotice.innerHTML = `
      <h2>Réservation pour un événement</h2>
      <p><strong>${esc(ev.titre)}</strong></p>
      <p>${esc(EVENT_TYPES[ev.type])} · ${esc(formatDateLong(ev.date))} à ${formatTime(ev.heure)} · ${esc(ev.duree)} · ${formatPrice(ev.prix)}</p>
      <p>Il reste ${ev.places_restantes} place${ev.places_restantes > 1 ? 's' : ''} sur ${ev.places}.</p>`;
    eventNotice.hidden = false;
  }

  function onMotifChange() {
    const isEvent = motif() === 'Événement';
    eventWrap.hidden = !isEvent;
    el.evenement.required = isEvent;
    if (!isEvent) { el.evenement.value = ''; showEventNotice(null); }
    updatePersons();
    fillHours();
  }

  function onEventChange() {
    const ev = selectedEvent();
    if (ev) {
      el.date.value = ev.date;
      fillHours();
      el.heure.value = ev.heure;
    }
    showEventNotice(ev);
    updatePersons();
  }

  // ---------- Règles de validation (messages en français) ----------
  const rules = {
    nom: () => (el.nom.value.trim().length < 2 ? 'Indiquez votre nom complet (2 caractères minimum).' : ''),
    email: () => {
      if (!el.email.value.trim()) return 'Indiquez votre adresse e-mail.';
      return el.email.validity.typeMismatch ? 'Adresse e-mail invalide (exemple : mariem@exemple.tn).' : '';
    },
    telephone: () => (el.telephone.value.trim() && !PHONE.test(el.telephone.value.trim())
      ? 'Format attendu : +216 XX XXX XXX.' : ''),
    date: () => {
      const v = el.date.value;
      if (!v) return 'Choisissez une date.';
      if (v < today) return 'La date ne peut pas être dans le passé.';
      if (v < minDate) return `Les réservations en ligne commencent le ${formatDayMonth(minDate)}.`;
      if (maxDate && v > maxDate) return `Les réservations en ligne s'arrêtent le ${formatDateLong(maxDate)}.`;
      return '';
    },
    heure: () => {
      if (!el.heure.value) return 'Choisissez une heure.';
      const ev = selectedEvent();
      if (ev && (ev.date !== el.date.value || ev.heure !== el.heure.value)) {
        return `L'événement choisi a lieu le ${formatDayMonth(ev.date)} à ${formatTime(ev.heure)}.`;
      }
      const slot = slotOf(el.date.value, el.heure.value);
      if (slot && !ev && slot.tables_libres < tablesNeeded()) return 'Ce créneau est complet, choisissez-en un autre.';
      return '';
    },
    personnes: () => {
      const n = Number(el.personnes.value);
      const max = personsMax();
      if (!el.personnes.value) return 'Indiquez le nombre de personnes.';
      if (!Number.isInteger(n) || n < 1 || n > max) {
        return selectedEvent() ? `Il reste ${max} place${max > 1 ? 's' : ''} pour cet événement.` : `Entre 1 et ${PERSONS_MAX} personnes.`;
      }
      return '';
    },
    motif: () => (motif() ? '' : 'Choisissez le motif de votre venue.'),
    evenement: () => {
      if (motif() !== 'Événement') return '';
      const ev = eventsById.get(el.evenement.value);
      if (!ev) return 'Choisissez l\'événement.';
      return ev.complet ? 'Cet événement est complet.' : '';
    },
    message: () => (el.message.value.length > MESSAGE_MAX ? `${MESSAGE_MAX} caractères maximum.` : ''),
    accord: () => (el.accord.checked ? '' : 'Cochez la case pour envoyer votre demande.'),
  };

  const fieldOf = (name) => (name === 'motif' ? motifGroup : el[name]);

  function setError(name, message) {
    const field = fieldOf(name);
    const error = document.getElementById(`${name}-erreur`);
    error.textContent = message;
    field.closest('.form-field')?.classList.toggle('form-field--invalid', Boolean(message));
    if (name === 'motif') motifs.forEach((r) => r.toggleAttribute('aria-invalid', Boolean(message)));
    else if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  const check = (name) => { const m = rules[name](); setError(name, m); return m; };

  // Validation au fil de la saisie :
  // - en quittant un champ REMPLI, on signale une erreur de format (e-mail, téléphone…) ;
  // - un champ vide n'est signalé qu'à l'envoi (pas d'erreur dès qu'on traverse le formulaire) ;
  // - une fois signalé, le champ est revérifié à chaque frappe : l'erreur disparaît dès que c'est corrigé.
  Object.keys(rules).forEach((name) => {
    if (name === 'motif') return;
    const field = el[name];
    field.addEventListener('blur', () => {
      const filled = field.type === 'checkbox' ? field.checked : field.value.trim() !== '';
      if (filled || field.dataset.touched) { field.dataset.touched = 'true'; check(name); }
    });
    field.addEventListener('input', () => { if (field.dataset.touched) check(name); });
    field.addEventListener('change', () => { if (field.dataset.touched) check(name); });
  });

  el.date.addEventListener('change', () => { fillHours(); if (el.heure.dataset.touched) check('heure'); });
  el.personnes.addEventListener('input', fillHours);
  el.evenement.addEventListener('change', () => { onEventChange(); check('evenement'); });
  motifs.forEach((r) => r.addEventListener('change', () => { onMotifChange(); check('motif'); }));

  // Compteur du message
  let lastStep = null;
  const updateCounter = () => {
    const left = MESSAGE_MAX - el.message.value.length;
    counter.textContent = `${left} caractère${left > 1 ? 's' : ''} restant${left > 1 ? 's' : ''}`;
    const step = left <= 0 ? 0 : left <= 20 ? 20 : left <= 50 ? 50 : null;
    if (step !== null && step !== lastStep) announce(counter.textContent);
    lastStep = step;
  };
  el.message.maxLength = MESSAGE_MAX;
  el.message.addEventListener('input', updateCounter);

  // ---------- Envoi ----------
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    Object.values(el).forEach((f) => { f.dataset.touched = 'true'; });
    const errors = Object.keys(rules).map((name) => [name, check(name)]).filter(([, m]) => m);

    if (errors.length) {
      summary.innerHTML = `
        <h2>${errors.length} erreur${errors.length > 1 ? 's' : ''} à corriger</h2>
        <ul>${errors.map(([name, m]) => `<li><a href="#${name === 'motif' ? 'motif-cafe' : name}">${esc(m)}</a></li>`).join('')}</ul>`;
      summary.hidden = false;
      summary.focus();
      return;
    }
    summary.hidden = true;

    const data = {
      reference: `QHW-${String(Math.floor(Math.random() * 1e8)).padStart(8, '0')}`,
      nom: el.nom.value.trim(),
      email: el.email.value.trim().toLowerCase(),
      telephone: el.telephone.value.trim(),
      date: el.date.value,
      heure: el.heure.value,
      personnes: Number(el.personnes.value),
      motif: motif(),
      evenement: selectedEvent()?.id ?? null,
      statut: 'en attente',
      message: el.message.value.trim(),
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved, data]));
    } catch { /* stockage indisponible : la confirmation reste affichée */ }

    const prenom = data.nom.split(/\s+/)[0];
    const sentence = `Merci ${prenom} ! Votre demande pour ${data.personnes} personne${data.personnes > 1 ? 's' : ''} le ${formatDayMonth(data.date)} à ${formatTime(data.heure)} a bien été enregistrée.`;
    const ev = selectedEvent();
    success.innerHTML = `
      <h2>Demande envoyée</h2>
      <p>${esc(sentence)}</p>
      <dl class="notice__list">
        <dt>Référence</dt><dd><strong>${data.reference}</strong></dd>
        <dt>Date</dt><dd>${esc(formatDateLong(data.date))} à ${formatTime(data.heure)}</dd>
        <dt>Motif</dt><dd>${esc(ev ? `${data.motif} : ${ev.titre}` : data.motif)}</dd>
        <dt>Statut</dt><dd><span class="badge badge--warning">En attente</span></dd>
      </dl>
      <p>Nous vous confirmons par e-mail à ${esc(data.email)}. Gardez votre référence pour retrouver la demande ci-contre.</p>
      <p class="text-muted">Démonstration : aucune donnée n'est envoyée, la demande est gardée dans ce navigateur.</p>`;
    success.hidden = false;
    success.focus();
    announce(sentence);

    form.reset();
    Object.values(el).forEach((f) => { delete f.dataset.touched; });
    onMotifChange();
    updateCounter();
  });

  form.addEventListener('reset', () => {
    setTimeout(() => {
      Object.keys(rules).forEach((name) => setError(name, ''));
      summary.hidden = true;
      onMotifChange();
      updateCounter();
    });
  });

  // ---------- Arrivée depuis la page Événements : ?evenement=id ----------
  const fromUrl = new URLSearchParams(location.search).get('evenement');
  if (fromUrl) {
    const ev = eventsById.get(fromUrl);
    if (ev && !ev.complet && ev.places_restantes > 0 && ev.date >= minDate) {
      motifs.find((r) => r.value === 'Événement').checked = true;
      onMotifChange();
      el.evenement.value = ev.id;
      onEventChange();
    } else if (eventNotice) {
      eventNotice.classList.add('notice--error');
      eventNotice.innerHTML = `<h2>Événement indisponible</h2><p>${ev ? `${esc(ev.titre)} : complet ou déjà passé.` : 'Cet événement n\'existe pas.'} Choisissez un autre créneau ou <a href="evenements.html">un autre événement</a>.</p>`;
      eventNotice.hidden = false;
    }
  } else {
    onMotifChange();
  }
  updatePersons();
  updateCounter();
}
