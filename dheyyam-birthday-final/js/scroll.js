/* ── SCROLL REVEAL ── */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // animate once
    }
  });
}, { threshold: 0.15 });

// Apply reveal class to animatable elements
const revealSelectors = [
  '.love-card',
  '.memory',
  '.letter-wrap',
  '.gallery-intro',
  '.closing-glow',
  '.closing-sub',
  '.closing-hearts'
];

document.querySelectorAll(revealSelectors.join(', ')).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});
