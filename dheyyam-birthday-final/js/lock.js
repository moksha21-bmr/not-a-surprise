/* ── LOCK SCREEN ── */

const PASSWORD    = '2005';
const lockScreen  = document.getElementById('lock-screen');
const mainEl      = document.getElementById('main');
const pwInput     = document.getElementById('pw-input');
const pwBtn       = document.getElementById('pw-btn');
const pwError     = document.getElementById('pw-error');

function tryUnlock() {
  if (pwInput.value.trim() === PASSWORD) {
    lockScreen.classList.add('unlocked');
    setTimeout(() => { lockScreen.style.display = 'none'; }, 900);
    mainEl.classList.add('visible');
    window.spawnConfetti && window.spawnConfetti();
  } else {
    pwError.classList.add('show');
    pwInput.value = '';
    setTimeout(() => pwError.classList.remove('show'), 2500);
  }
}

pwBtn.addEventListener('click', tryUnlock);
pwInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') tryUnlock();
});
