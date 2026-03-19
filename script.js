// ===== MOBILE NAV TOGGLE =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== SCROLL ANIMATIONS =====
const animatedEls = document.querySelectorAll('.fade-in, .slide-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

animatedEls.forEach(el => observer.observe(el));

// ===== BOOKING FORM =====
const form = document.getElementById('bookingForm');
const popup = document.getElementById('popup');
const popupClose = document.getElementById('popupClose');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Basic validation
  const inputs = form.querySelectorAll('[required]');
  let valid = true;
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#e74c3c';
      valid = false;
    } else {
      input.style.borderColor = '';
    }
  });

  if (!valid) return;

  popup.hidden = false;
  form.reset();
});

popupClose.addEventListener('click', () => {
  popup.hidden = true;
});

// Close popup on overlay click
popup.addEventListener('click', (e) => {
  if (e.target === popup) popup.hidden = true;
});

// Close popup on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !popup.hidden) popup.hidden = true;
});

// ===== SET MIN DATE FOR BOOKING =====
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}
