/* ── CONFETTI ── */

const CONFETTI_COLORS = [
  '#e8637a', '#f4a7b3', '#d4956a',
  '#f9c4ce', '#c2415a', '#fde8ec'
];

const confettiContainer = document.getElementById('confetti-container');

function spawnConfetti() {
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const c       = document.createElement('div');
      c.className   = 'confetti-piece';

      c.style.left             = Math.random() * 100 + 'vw';
      c.style.top              = '-20px';
      c.style.background       = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      c.style.width            = (6 + Math.random() * 8) + 'px';
      c.style.height           = (6 + Math.random() * 8) + 'px';
      c.style.borderRadius     = Math.random() > 0.5 ? '50%' : '2px';
      c.style.animationDuration= (2 + Math.random() * 3) + 's';

      confettiContainer.appendChild(c);
      setTimeout(() => c.remove(), 5000);
    }, i * 30);
  }
}

// Expose globally so lock.js can call it
window.spawnConfetti = spawnConfetti;
