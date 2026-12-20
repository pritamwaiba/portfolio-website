/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Photo fallback: show initials if image fails ---------- */
const img = document.getElementById("profile-img");
const frame = img.closest(".photo-frame");
const showInitials = () => frame.classList.add("no-img");
img.addEventListener("error", showInitials);
if (img.complete && img.naturalWidth === 0) showInitials();

/* ---------- Mobile hamburger menu ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
function toggleMenu(force) {
  const open = typeof force === "boolean" ? force : !navLinks.classList.contains("open");
  navLinks.classList.toggle("open", open);
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
}
hamburger.addEventListener("click", () => toggleMenu());
// Close menu after a link is clicked (smooth scrolling is handled by CSS scroll-behavior)
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => toggleMenu(false)));

/* ---------- Active link highlighting ---------- */
const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-link");
function setActive() {
  const y = window.scrollY + 120;
  let current = sections[0].id;
  sections.forEach(s => { if (y >= s.offsetTop) current = s.id; });
  links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", setActive, { passive: true });
setActive();

/* ---------- Typing animation ---------- */
const roles = ["Web Developer", "Designer", "BCA Student"];
const typingEl = document.getElementById("typing");
let roleIndex = 0, charIndex = 0, deleting = false;
function type() {
  const word = roles[roleIndex];
  typingEl.textContent = word.substring(0, charIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }
  else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }
  charIndex += deleting ? -1 : 1;
  setTimeout(type, delay);
}
type();

/* ---------- Scroll reveal + counters + skill bars ---------- */
function animateCount(el) {
  const target = +el.dataset.target;
  const duration = 1500;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(p * target);
    if (p < 1) requestAnimationFrame(step); else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("visible");
    el.querySelectorAll(".count").forEach(animateCount);                       // stats counters
    el.querySelectorAll(".fill").forEach(f => (f.style.width = f.dataset.width + "%")); // skill bars
    observer.unobserve(el);
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* ---------- Pricing card hover/click lift ---------- */
const cards = document.querySelectorAll(".price-card");
cards.forEach(card => {
  card.addEventListener("click", () => {
    const wasLifted = card.classList.contains("lifted");
    cards.forEach(c => c.classList.remove("lifted"));
    if (!wasLifted) card.classList.add("lifted");
  });
  card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.click(); } });
});

/* ---------- Form validation ---------- */
const form = document.getElementById("contact-form");
const successMsg = document.getElementById("success");
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRe = /^\+?[\d\s\-()]{7,16}$/;

function validateField(input) {
  const field = input.closest(".field");
  const errorEl = field.querySelector(".error");
  const value = input.value.trim();
  let msg = "";
  if (!value) msg = "This field is required.";
  else if (input.type === "email" && !emailRe.test(value)) msg = "Enter a valid email address.";
  else if (input.type === "tel" && !phoneRe.test(value)) msg = "Enter a valid phone number (7-15 digits).";
  else if (input.id === "message" && value.length < 10) msg = "Message should be at least 10 characters.";
  field.classList.toggle("invalid", !!msg);
  errorEl.textContent = msg;
  input.setAttribute("aria-invalid", !!msg);
  return !msg;
}

const inputs = form.querySelectorAll("input, select, textarea");
inputs.forEach(i => {
  i.addEventListener("blur", () => validateField(i));
  i.addEventListener("input", () => { if (i.closest(".field").classList.contains("invalid")) validateField(i); });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  successMsg.hidden = true;
  let allValid = true;
  inputs.forEach(i => { if (!validateField(i)) allValid = false; });
  if (!allValid) { form.querySelector(".invalid input, .invalid select, .invalid textarea")?.focus(); return; }
  // No backend yet: replace this with fetch() to a form service (e.g. Formspree) to receive messages.
  form.reset();
  successMsg.hidden = false;
  setTimeout(() => (successMsg.hidden = true), 6000);
});