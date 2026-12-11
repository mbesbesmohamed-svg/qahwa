// Menu mobile : bouton « Menu » qui ouvre/ferme la liste des liens.
// Sans JS, le bouton n'existe pas et la liste reste visible (voir site-header.css).
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';

export function initNav() {
  const nav = document.querySelector('.nav');
  const list = document.getElementById('nav-list');
  const host = document.querySelector('.site-header__actions');
  if (!nav || !list || !host) return;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'nav__toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'nav-list');
  toggle.innerHTML = `${ICON}<span>Menu</span>`;
  host.append(toggle);
  nav.classList.add('nav--js');

  const setOpen = (open) => {
    nav.classList.toggle('nav--open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  // Échap ferme le menu et rend le focus au bouton
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('nav--open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Clic en dehors : on referme
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });
}
