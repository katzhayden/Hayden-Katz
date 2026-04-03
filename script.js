// Respect reduced motion
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll reveal
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReduced) {
    reveals.forEach(r => r.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));
}

// Subtle parallax for the ring graphic on pointer move
function initParallax() {
  // Parallax removed for a formal, static presentation (finance-style)
  return;
}

// Tiny accessibility improvements for focusable buttons
function initFocusStyles() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.documentElement.classList.add('kbd-nav');
  });
}

function init() {
  initReveal();
  initParallax();
  initFocusStyles();
}

document.addEventListener('DOMContentLoaded', init);
