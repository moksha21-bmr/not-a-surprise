/* ── FLOATING PETALS ── */

const petalContainer = document.getElementById('petals');
const petalSymbols   = ['🌸', '🌷', '✿', '❀', '🌺'];

function spawnPetal() {
  const p       = document.createElement('div');
  p.className   = 'petal';
  p.textContent = petalSymbols[Math.floor(Math.random() * petalSymbols.length)];

  p.style.left             = Math.random() * 100 + 'vw';
  p.style.fontSize         = (0.8 + Math.random() * 1.2) + 'rem';
  p.style.animationDuration= (6 + Math.random() * 10) + 's';
  p.style.animationDelay   = (Math.random() * 4) + 's';
  p.style.opacity          = 0.3 + Math.random() * 0.5;

  petalContainer.appendChild(p);
  setTimeout(() => p.remove(), 20000);
}

// Initial burst
for (let i = 0; i < 5; i++) setTimeout(spawnPetal, i * 400);

// Continuous spawn
setInterval(spawnPetal, 1200);
