if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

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
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);
reveals.forEach((el) => revealObserver.observe(el));

// Nav adapts to light/dark sections
const nav = document.querySelector('.nav');
const lightSections = document.querySelectorAll('.block-light');
let ticking = false;

function updateNav() {
  let onLight = false;
  for (let i = 0; i < lightSections.length; i++) {
    const rect = lightSections[i].getBoundingClientRect();
    if (rect.top <= 48 && rect.bottom >= 48) { onLight = true; break; }
  }
  nav.classList.toggle('nav-light', onLight);
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => { updateNav(); ticking = false; });
    ticking = true;
  }
}, { passive: true });
updateNav();

// Hero character cascade
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroHeadline = document.querySelector('.hero-headline');

if (heroHeadline && !prefersReduced) {
  const html = heroHeadline.innerHTML;
  const wrapped = html.replace(/(<br\s*\/?>)|([^\s<])/g, (match, br, char) => {
    if (br) return br;
    return `<span class="char">${char}</span>`;
  });
  heroHeadline.innerHTML = wrapped;
  heroHeadline.style.cssText = 'opacity:1;transform:none';

  const chars = heroHeadline.querySelectorAll('.char');
  chars.forEach((c, i) => {
    c.style.cssText = `display:inline-block;opacity:0;transform:translate3d(0,30px,0);transition:opacity .4s ${i * 0.025}s,transform .4s cubic-bezier(.16,1,.3,1) ${i * 0.025}s`;
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      chars.forEach((c) => { c.style.opacity = '1'; c.style.transform = 'translate3d(0,0,0)'; });
    });
  });
}

// 3D tilt on cards (desktop only)
if (!prefersReduced && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translate3d(0,-4px,0)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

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
