// Mobile nav toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('nav--open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Close the mobile menu after tapping a link
nav.querySelectorAll('.nav__links a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('nav--open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Shrink / shadow the header once the user scrolls
const onScroll = () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 12);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Booking form — no backend, so we just fake a friendly result
const form = document.getElementById('bookForm');
const result = document.getElementById('bookResult');

// Default the date picker to today and prevent past dates
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;
dateInput.value = today;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const from = form.from.value;
  const to = form.to.value;
  const date = form.date.value;

  if (!from || !to) {
    result.textContent = 'Please choose both a departure and destination city.';
    result.className = 'book__result book__result--error';
    return;
  }
  if (from === to) {
    result.textContent = 'Your departure and destination need to be different cities.';
    result.className = 'book__result book__result--error';
    return;
  }

  const price = 22 + Math.floor(Math.abs(hashCity(from) - hashCity(to)) % 60);
  const pretty = new Date(date + 'T00:00:00').toLocaleDateString(undefined, {
    weekday: 'long', month: 'long', day: 'numeric',
  });
  result.textContent = `Great — ${from} → ${to} on ${pretty}. Trains from $${price}. (Demo only: booking isn't live.)`;
  result.className = 'book__result book__result--ok';
});

// Tiny deterministic "hash" just so demo prices feel route-specific
function hashCity(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return h;
}

// Reveal-on-scroll for cards and sections
const revealables = document.querySelectorAll('.card, .route, .fare, .quote, .section__title');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealables.forEach((el) => {
    el.classList.add('reveal');
    io.observe(el);
  });
}
