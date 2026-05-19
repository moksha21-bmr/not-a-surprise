/* ── PHOTO GALLERY ── */

/* ==========================================================
   PRELOADED PHOTOS
   ──────────────────────────────────────────────────────────
   1. Put all 9 edited images into:  assets/images/
   2. Rename them exactly as listed below (photo1.jpg … photo9.jpg)
      OR change the filenames here to match your actual filenames.
   3. That's it — the gallery loads automatically. No upload needed.
   ========================================================== */
const PRELOADED_PHOTOS = [
  { url: 'assets/images/photo1.jpg', name: 'photo1.jpg' },
  { url: 'assets/images/photo2.jpg', name: 'photo2.jpg' },
  { url: 'assets/images/photo3.jpg', name: 'photo3.jpg' },
  { url: 'assets/images/photo4.jpg', name: 'photo4.jpg' },
  { url: 'assets/images/photo5.jpg', name: 'photo5.jpg' },
  { url: 'assets/images/photo6.jpg', name: 'photo6.jpg' },
  { url: 'assets/images/photo7.jpg', name: 'photo7.jpg' },
  { url: 'assets/images/photo8.jpg', name: 'photo8.jpg' },
  { url: 'assets/images/photo9.jpg', name: 'photo9.jpg' },
];

/* ==========================================================
   DOM REFS
   ========================================================== */
const uploadZone    = document.getElementById('upload-zone');
const fileInput     = document.getElementById('photo-file-input');
const slideshowWrap = document.getElementById('slideshow-wrap');
const stage         = document.getElementById('slideshow-stage');
const dotsEl        = document.getElementById('slide-dots');
const thumbStrip    = document.getElementById('thumb-strip');
const counterEl     = document.getElementById('slide-counter');
const autoBar       = document.getElementById('autoplay-bar');
const lightbox      = document.getElementById('lightbox');
const lbImg         = document.getElementById('lb-img');
const lbDownload    = document.getElementById('lb-download');
const uploadBtn     = document.getElementById('photo-upload-btn');

/* ==========================================================
   STATE
   ========================================================== */
let photos    = [];
let current   = 0;
let autoTimer = null;
const AUTOPLAY_MS = 4500; // ms per slide

/* ==========================================================
   STARTUP
   If PRELOADED_PHOTOS has entries → skip upload zone entirely.
   Otherwise show drag-and-drop as fallback.
   ========================================================== */
if (PRELOADED_PHOTOS.length > 0) {
  photos = [...PRELOADED_PHOTOS];
  uploadZone.style.display = 'none';
  initGallery();
} else {
  /* Fallback: drag & drop */
  uploadBtn.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => loadFiles([...fileInput.files]));

  uploadZone.addEventListener('dragover', e => {
    e.preventDefault();
    uploadZone.classList.add('drag-over');
  });
  uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('drag-over');
  });
  uploadZone.addEventListener('drop', e => {
    e.preventDefault();
    uploadZone.classList.remove('drag-over');
    loadFiles([...e.dataTransfer.files]);
  });
}

/* ==========================================================
   FILE LOADING  (drag & drop fallback only)
   ========================================================== */
function loadFiles(files) {
  const imgFiles = files.filter(f => f.type.startsWith('image/'));
  if (!imgFiles.length) return;

  let loaded = 0;
  const newPhotos = [];

  imgFiles.forEach(f => {
    const reader  = new FileReader();
    reader.onload = ev => {
      newPhotos.push({ url: ev.target.result, name: f.name });
      if (++loaded === imgFiles.length) {
        photos = [...photos, ...newPhotos];
        initGallery();
      }
    };
    reader.readAsDataURL(f);
  });
}

/* ==========================================================
   BUILD GALLERY
   ========================================================== */
function initGallery() {
  uploadZone.style.display = 'none';
  slideshowWrap.classList.add('active');

  /* Clear previous renders */
  stage.querySelectorAll('.slide-img').forEach(el => el.remove());
  dotsEl.innerHTML     = '';
  thumbStrip.innerHTML = '';

  photos.forEach((photo, i) => {

    /* ── Slide image ──────────────────────────────────────
       object-fit: contain  → ZERO cropping guaranteed.
       Because stage ratio === image ratio (both 9:16),
       contain fills the frame 100% with no letterbox bars.
    ──────────────────────────────────────────────────── */
    const img            = document.createElement('img');
    img.className        = 'slide-img';
    img.src              = photo.url;
    img.alt              = `Birthday photo ${i + 1}`;
    img.draggable        = false;
    img.style.objectFit  = 'contain';
    img.style.objectPosition = 'center center';
    img.addEventListener('click', () => openLightbox(i));
    stage.insertBefore(img, stage.querySelector('.slide-nav.prev'));

    /* ── Dot ─────────────────────────────────────────── */
    const dot = document.createElement('button');
    dot.className = 'dot';
    dot.setAttribute('aria-label', `Go to photo ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);

    /* ── Thumbnail ───────────────────────────────────── */
    const th             = document.createElement('img');
    th.className         = 'thumb';
    th.src               = photo.url;
    th.alt               = `Thumbnail ${i + 1}`;
    th.draggable         = false;
    th.style.objectFit   = 'contain';
    th.style.objectPosition = 'center center';
    th.addEventListener('click', () => goTo(i));
    thumbStrip.appendChild(th);
  });

  current = 0;
  showSlide(0);
  startAutoPlay();
}

/* ==========================================================
   SHOW SLIDE
   ========================================================== */
function showSlide(idx) {
  const slides = [...stage.querySelectorAll('.slide-img')];
  const thumbs = [...thumbStrip.querySelectorAll('.thumb')];
  const dots   = [...dotsEl.querySelectorAll('.dot')];

  slides.forEach((s, i) => {
    s.classList.remove('active', 'exit-left', 'exit-right');
    if (i === idx) s.classList.add('active');
  });

  thumbs.forEach((t, i) => t.classList.toggle('active', i === idx));
  dots.forEach((d, i)   => d.classList.toggle('active', i === idx));

  counterEl.textContent = `${idx + 1} / ${photos.length}`;

  /* Reset autoplay progress bar */
  autoBar.classList.remove('running');
  void autoBar.offsetWidth; /* force reflow so transition restarts */
  autoBar.classList.add('running');
}

/* ==========================================================
   NAVIGATION
   ========================================================== */
function goTo(idx) {
  current = ((idx % photos.length) + photos.length) % photos.length;
  showSlide(current);
  resetAutoPlay();
}

document.getElementById('slide-prev').addEventListener('click', e => {
  e.stopPropagation();
  goTo(current - 1);
});

document.getElementById('slide-next').addEventListener('click', e => {
  e.stopPropagation();
  goTo(current + 1);
});

/* ── Touch / swipe ── */
let touchStartX = 0;

stage.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

stage.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) dx < 0 ? goTo(current + 1) : goTo(current - 1);
});

/* ── Keyboard (when lightbox closed) ── */
document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft')  goTo(current - 1);
});

/* ==========================================================
   AUTOPLAY
   ========================================================== */
function startAutoPlay() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => goTo(current + 1), AUTOPLAY_MS);
}

function resetAutoPlay() {
  clearInterval(autoTimer);
  startAutoPlay();
}

/* ==========================================================
   DOWNLOADS
   ========================================================== */
document.getElementById('dl-current').addEventListener('click', () => {
  if (!photos.length) return;
  triggerDownload(
    photos[current].url,
    photos[current].name || `dheyyam_photo_${current + 1}.jpg`
  );
});

document.getElementById('dl-all').addEventListener('click', () => {
  photos.forEach((p, i) => {
    setTimeout(() => {
      triggerDownload(p.url, p.name || `dheyyam_photo_${i + 1}.jpg`);
    }, i * 400);
  });
});

function triggerDownload(url, filename) {
  const a    = document.createElement('a');
  a.href     = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/* ==========================================================
   LIGHTBOX
   Full 9:16 portrait view — no cropping, no bars.
   ========================================================== */
function openLightbox(idx) {
  const photo         = photos[idx];
  lbImg.src           = photo.url;
  lbDownload.href     = photo.url;
  lbDownload.download = photo.name || `dheyyam_photo_${idx + 1}.jpg`;

  lightbox.classList.add('open');
  requestAnimationFrame(() => lightbox.classList.add('visible'));
}

function closeLightbox() {
  lightbox.classList.remove('visible');
  setTimeout(() => lightbox.classList.remove('open'), 400);
}

document.getElementById('lb-close').addEventListener('click', closeLightbox);

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowRight')  goTo(current + 1);
  if (e.key === 'ArrowLeft')   goTo(current - 1);
});
