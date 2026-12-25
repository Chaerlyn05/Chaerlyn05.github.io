// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Typing effect (respects prefers-reduced-motion)
const lines = [
  'AI Engineering Enthusiast',
  'Learning in public, one commit at a time',
  'Open to learn & collaborate'
];

const typingEl = document.getElementById('typing-text');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typingEl && !prefersReducedMotion) {
  let lineIndex = 0;
  let charIndex = lines[0].length;
  let isDeleting = true;

  function tick() {
    const current = lines[lineIndex];
    if (isDeleting) {
      charIndex -= 1;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        lineIndex = (lineIndex + 1) % lines.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 35);
    } else {
      charIndex += 1;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        isDeleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 60);
    }
  }

  setTimeout(tick, 2000);
}

// Thin Blood Moon scroll progress bar
const progressBar = document.getElementById('scroll-progress');
if (progressBar) {
  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
    progressBar.style.width = `${Math.min(Math.max(pct, 0), 100)}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}
