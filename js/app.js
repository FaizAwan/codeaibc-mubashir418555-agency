/* Simple utility for scroll‑reveal */
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 100) {
      el.classList.add('revealed');
    }
  });
}

/* Loader handling */
document.addEventListener('DOMContentLoaded', () => {
  // Add loading class to body for background effect
  document.body.classList.add('loading');

  // Ensure loader is visible at start
  const loader = document.getElementById('loader');
  if (loader) loader.setAttribute('aria-hidden', 'false');

  // Minimum visible time so animation is seen
  const minTime = 900; // ms
  const start = performance.now();

  // Simulate loading (replace with real async tasks if any)
  const loadPromise = new Promise(resolve => {
    // If you have real assets to load, hook them here.
    // For demo we just wait a short time.
    setTimeout(resolve, 500);
  });

  loadPromise.then(() => {
    const elapsed = performance.now() - start;
    const remaining = minTime - elapsed;
    const hide = () => {
      if (loader) loader.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('loading');
    };
    if (remaining > 0) setTimeout(hide, remaining);
    else hide();
  });

  // Safety timeout in case something hangs
  setTimeout(() => {
    if (loader && loader.getAttribute('aria-hidden') !== 'true') {
      loader.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('loading');
    }
  }, 4000);
});

/* Scroll reveal init */
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);