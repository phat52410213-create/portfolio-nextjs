const pageId = document.body.dataset.page || 'home';
const topNav = document.querySelector('.top-nav');
const navToggle = document.querySelector('.nav-toggle');
const contactForm = document.querySelector('#contactForm');

document.body.classList.add('ready');

document.querySelectorAll(`[data-page="${pageId}"]`).forEach((link) => {
  link.classList.add('is-active');
});

navToggle?.addEventListener('click', () => {
  const isOpen = topNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('a[href$=".html"], a[href="index.html"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const url = new URL(link.href);
    if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
    event.preventDefault();
    document.body.classList.add('leaving');
    window.setTimeout(() => {
      window.location.href = link.href;
    }, 180);
  });
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = contactForm.querySelector('.form-status');
  const formData = new FormData(contactForm);
  const name = String(formData.get('name')).trim();
  status.textContent = `Cảm ơn ${name}, thông tin liên hệ đã được ghi nhận.`;
  contactForm.reset();
});
