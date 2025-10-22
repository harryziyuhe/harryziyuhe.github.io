const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.site-nav ul');
const navLinks = document.querySelectorAll('.site-nav a');
const sections = [...document.querySelectorAll('main section')];
const footerYear = document.querySelector('[data-js="year"]');

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
  });
};

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  },
  {
    rootMargin: '-55% 0px -40% 0px',
    threshold: 0,
  }
);

sections.forEach((section) => observer.observe(section));

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
