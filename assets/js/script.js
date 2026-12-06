document.documentElement.classList.add('js');

const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('#navigation');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);

const closeMenu = () => {
  navList.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
};

navToggle.addEventListener('click', () => {
  const isOpen = navList.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navList.classList.contains('open')) {
    closeMenu();
    navToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-nav')) closeMenu();
});
window.matchMedia('(min-width: 741px)').addEventListener('change', closeMenu);

const updateActiveLink = () => {
  const scrollPosition = window.scrollY + 150;
  let activeId = sections[0].id;
  sections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) activeId = section.id;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
    activeId = sections[sections.length - 1].id;
  }
  navLinks.forEach((link) => {
    const active = link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
let scrollQueued = false;
window.addEventListener('scroll', () => {
  if (scrollQueued) return;
  scrollQueued = true;
  window.requestAnimationFrame(() => {
    updateActiveLink();
    scrollQueued = false;
  });
}, { passive: true });
window.addEventListener('resize', updateActiveLink);
window.addEventListener('load', updateActiveLink);
updateActiveLink();
document.querySelector('[data-js="year"]').textContent = new Date().getFullYear();
