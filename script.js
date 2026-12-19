const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

function setMenuOpen(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

toggle.addEventListener('click', () => {
  setMenuOpen(!nav.classList.contains('open'));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (nav.classList.contains('open')) {
      setMenuOpen(false);
      document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
    }
  });
});

document.querySelector('.nav-wrap').addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    toggle.focus();
  }
});

window.matchMedia('(max-width: 760px)').addEventListener('change', () => {
  setMenuOpen(false);
});

toggle.closest('.site-header').setAttribute('data-menu-ready', '');

document.getElementById('year').textContent = new Date().getFullYear();
