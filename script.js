// Mark the page so the scroll-reveal CSS only applies when JavaScript is running
document.documentElement.classList.add('js');

// ---------- Mobile menu ----------
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

function closeMenu() {
  mainNav.classList.remove('open');
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close the menu after tapping a link
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

// ---------- Header shadow after scrolling ----------
const header = document.querySelector('.site-header');
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Highlight the nav link of the section in view ----------
const navLinks = document.querySelectorAll('.nav-link');
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
sections.forEach((section) => sectionObserver.observe(section));

// ---------- Skill bars ----------
function fillBars(root) {
  root.querySelectorAll('.bar-fill').forEach((bar) => {
    bar.style.width = bar.dataset.level + '%';
  });
}

// ---------- Number counters ----------
function runCounter(el) {
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ---------- Reveal on scroll (also triggers bars and counters) ----------
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      fillBars(entry.target);
      entry.target.querySelectorAll('.count').forEach(runCounter);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.2 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();
