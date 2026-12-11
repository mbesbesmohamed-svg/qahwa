// Chargement des données JSON et mises en forme partagées par toutes les pages.
// Un seul endroit pour les libellés et les formats → affichage cohérent partout.

const cache = new Map();

/** fetch() d'un fichier de data/, mis en cache (une seule requête par fichier). */
export function loadJSON(name) {
  if (!cache.has(name)) {
    cache.set(name, fetch(`data/${name}.json`).then((res) => {
      if (!res.ok) throw new Error(`Impossible de charger data/${name}.json (${res.status})`);
      return res.json();
    }));
  }
  return cache.get(name);
}

export const CATEGORIES = {
  'boissons-chaudes': 'Boissons chaudes',
  'boissons-fraiches': 'Boissons fraîches',
  douceurs: 'Douceurs',
  sale: 'Salé',
};

export const BADGES = { vegan: 'Vegan', nouveau: 'Nouveau' };

export const EVENT_TYPES = {
  lecture: 'Lecture',
  rencontre: "Rencontre d'auteur",
  atelier: 'Atelier',
};

/** Échappe le texte avant de l'insérer dans du HTML. */
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

/** 3.5 → « 3,500 DT » ; 0 → « Gratuit » */
export function formatPrice(value) {
  if (!value) return 'Gratuit';
  return `${value.toFixed(3).replace('.', ',')} DT`;
}

/** « 2026-12-15 » → objet Date à minuit, heure locale (évite le décalage UTC). */
export function parseDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Date du jour au format AAAA-MM-JJ (heure locale). */
export function todayISO() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

const fmtLong = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const fmtDayMonth = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' });
const fmtWeekday = new Intl.DateTimeFormat('fr-FR', { weekday: 'short' });
const fmtMonth = new Intl.DateTimeFormat('fr-FR', { month: 'short' });

/** « mardi 15 décembre 2026 » */
export const formatDateLong = (iso) => fmtLong.format(parseDate(iso));
/** « 8 janvier » */
export const formatDayMonth = (iso) => fmtDayMonth.format(parseDate(iso));
export const formatWeekday = (iso) => fmtWeekday.format(parseDate(iso));
export const formatMonth = (iso) => fmtMonth.format(parseDate(iso));

/** « 19:00 » → « 19 h » ; « 18:30 » → « 18 h 30 » */
export function formatTime(hhmm) {
  const [h, m] = hhmm.split(':');
  return m === '00' ? `${Number(h)} h` : `${Number(h)} h ${m}`;
}

/** Accord simple : plural(3, 'place') → « 3 places » */
export const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
