export function initMenu() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');

  if (!nav || !toggle || !menu) return;

  let ticking = false;

  function updateNavStyle() {
    nav.classList.toggle('nav--scrolled', window.scrollY > 40);
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateNavStyle);
        ticking = true;
      }
    },
    { passive: true }
  );

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('nav__menu--open');
    toggle.classList.toggle('nav__toggle--active', isOpen);
    toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  menu.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('nav__menu--open');
      toggle.classList.remove('nav__toggle--active');
      toggle.setAttribute('aria-label', 'Abrir menú');
      document.body.style.overflow = '';
    });
  });

  updateNavStyle();
}
