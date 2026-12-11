// Bouton clair/sombre. Sans JS : le site suit le thème du système (prefers-color-scheme).
// Le choix est mémorisé dans localStorage et posé en data-theme sur <html>.
const KEY = 'qahwa-theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');

const ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
const ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

function readSaved() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

function isDark() {
  const saved = readSaved();
  return saved ? saved === 'dark' : media.matches;
}

function apply(button) {
  const dark = isDark();
  const saved = readSaved();
  if (saved) document.documentElement.dataset.theme = saved;
  else delete document.documentElement.dataset.theme;
  if (button) {
    button.setAttribute('aria-pressed', String(dark));
    button.innerHTML = (dark ? ICON_SUN : ICON_MOON) + '<span class="visually-hidden">Thème sombre</span>';
  }
}

export function initTheme() {
  const host = document.querySelector('.site-header__actions');
  if (!host) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'theme-toggle';
  button.title = 'Changer de thème (clair / sombre)';
  host.prepend(button);

  button.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch { /* navigation privée : on ignore */ }
    apply(button);
  });
  // Si l'utilisateur n'a rien choisi, on suit les changements du système.
  media.addEventListener('change', () => apply(button));
  apply(button);
}
