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
  { threshold: 0.1, rootMargin: '0px 0px -80px 0px' }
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

// Parallax: block-content moves slightly slower than scroll
const blocks = document.querySelectorAll('.block');
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function parallax() {
  if (prefersReduced) return;
  blocks.forEach((block) => {
    const rect = block.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < -100 || rect.top > vh + 100) return;
    const center = rect.top + rect.height / 2;
    const offset = (center - vh / 2) * 0.04;
    const content = block.querySelector('.block-content');
    if (content) content.style.transform = `translateY(${offset}px)`;
  });
}

function onScroll() {
  updateNav();
  parallax();
}

window.addEventListener('scroll', onScroll, { passive: true });
updateNav();

// Magnetic cursor effect on CTA links
document.querySelectorAll('.cta, .card-link').forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
});

// Smooth headline character split animation for hero
const heroHeadline = document.querySelector('.hero-headline');
if (heroHeadline && !prefersReduced) {
  const html = heroHeadline.innerHTML;
  const wrapped = html.replace(/(<br\s*\/?>)|([^\s<])/g, (match, br, char) => {
    if (br) return br;
    return `<span class="char">${char}</span>`;
  });
  heroHeadline.innerHTML = wrapped;
  heroHeadline.style.opacity = '1';
  heroHeadline.style.transform = 'none';
  heroHeadline.style.filter = 'none';

  const chars = heroHeadline.querySelectorAll('.char');
  chars.forEach((c, i) => {
    c.style.display = 'inline-block';
    c.style.opacity = '0';
    c.style.transform = 'translateY(40px) rotateX(40deg)';
    c.style.transition = `opacity .5s cubic-bezier(.16,1,.3,1) ${i * 0.03}s, transform .5s cubic-bezier(.16,1,.3,1) ${i * 0.03}s`;
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      chars.forEach((c) => {
        c.style.opacity = '1';
        c.style.transform = 'translateY(0) rotateX(0)';
      });
    });
  });
}

// Tilt effect on cards
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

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
