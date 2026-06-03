const pages = [...document.querySelectorAll('[data-page]')];
const sideLinks = [...document.querySelectorAll('.side-link')];
const topLinks = [...document.querySelectorAll('.top-nav a')];
const topNav = document.querySelector('.top-nav');
const navToggle = document.querySelector('.nav-toggle');
const contactForm = document.querySelector('#contactForm');
const validPages = new Set(pages.map((page) => page.id));

function showPage(pageId) {
  const nextPage = validPages.has(pageId) ? pageId : 'home';

  pages.forEach((page) => page.classList.toggle('is-visible', page.id === nextPage));
  [...sideLinks, ...topLinks].forEach((link) => {
    const target = link.getAttribute('href').replace('#', '');
    link.classList.toggle('is-active', target === nextPage);
  });

  document.title = nextPage === 'home'
    ? 'Tô Thịnh Phát | Portfolio'
    : `${document.querySelector(`#${nextPage} h2`)?.textContent ?? 'Portfolio'} | Tô Thịnh Phát`;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleHashChange() {
  showPage(window.location.hash.replace('#', '') || 'home');
}

navToggle.addEventListener('click', () => {
  const isOpen = topNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('click', (event) => {
  if (event.target.closest('.top-nav a') && topNav.classList.contains('is-open')) {
    topNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = contactForm.querySelector('.form-status');
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  status.textContent = `Cảm ơn ${name}, thông tin liên hệ đã được ghi nhận.`;
  contactForm.reset();
});

window.addEventListener('hashchange', handleHashChange);
handleHashChange();
