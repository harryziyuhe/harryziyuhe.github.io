const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.site-nav ul');
const navLinks = document.querySelectorAll('.site-nav a');
const sections = [...document.querySelectorAll('main > section[id]')];
const footerYear = document.querySelector('[data-js="year"]');
const abstractToggles = document.querySelectorAll('.abstract-toggle');
const placeholderPaperLinks = document.querySelectorAll('.paper-title[href="#"], .publication-link[href="#"]');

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
        setActiveLink(entry.target.dataset.navTarget || entry.target.id);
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

abstractToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const abstract = document.getElementById(toggle.getAttribute('aria-controls'));

    if (!abstract) {
      return;
    }

    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isExpanded));
    abstract.hidden = isExpanded;
  });
});

placeholderPaperLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
  });
});
