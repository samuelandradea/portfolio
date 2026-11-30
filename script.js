// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
);
reveals.forEach((el) => revealObserver.observe(el));

// Nav adapts to light/dark sections
const nav = document.querySelector('.nav');
const lightSections = document.querySelectorAll('.block-light');

function updateNav() {
  let onLight = false;
  lightSections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 48 && rect.bottom >= 48) onLight = true;
  });
  nav.classList.toggle('nav-light', onLight);
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
  toggle.classList.toggle('active');
  links.classList.toggle('open');
});

links.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    toggle.classList.remove('active');
    links.classList.remove('open');
  });
});
