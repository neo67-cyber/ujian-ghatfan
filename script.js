/* ---------------------------
   Elements
   --------------------------- */
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const revealEls = document.querySelectorAll('.reveal');

/* ---------------------------
   THEME: restore from localStorage OR prefer-color-scheme
   --------------------------- */
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
} else if (savedTheme === 'light') {
  body.classList.remove('dark-mode');
  themeToggle.textContent = '🌙';
} else {
  // no saved pref -> follow system pref
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (prefersDark) {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
  } else {
    themeToggle.textContent = '🌙';
  }
}

/* Toggle handler */
themeToggle.addEventListener('click', () => {
  const isDark = body.classList.toggle('dark-mode');
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ---------------------------
   LOADER: hide after page loaded
   --------------------------- */
window.addEventListener('load', () => {
  // give a little time so the loader is visible (adjustable)
  setTimeout(() => {
    loader.classList.add('hidden');
    // trigger reveal on items already in view after loader hides
    revealOnScroll();
  }, 450);
});

/* ---------------------------
   NAVBAR: add class when scrolling down
   --------------------------- */
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

/* ---------------------------
   REVEAL ON SCROLL using IntersectionObserver
   --------------------------- */
function revealOnScroll() {
  const opts = { root: null, rootMargin: '0px 0px -80px 0px', threshold: 0.12 };
  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, opts);

  revealEls.forEach(el => io.observe(el));
}

// run immediately in case page is already loaded
if (document.readyState === 'complete') revealOnScroll();