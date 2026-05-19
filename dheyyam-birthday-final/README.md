# 🌸 Happy Birthday Dheyyam — Birthday Surprise Website

A personal birthday surprise website built with pure HTML, CSS & JavaScript.
No frameworks. No build tools. Just open `index.html` in a browser.

---

## 📁 Project Structure

```
dheyyam-birthday/
├── index.html
├── README.md
├── css/
│   ├── reset.css
│   ├── variables.css       ← all colors, fonts, spacing
│   ├── lock.css            ← password screen
│   ├── layout.css          ← shared layout
│   ├── hero.css
│   ├── cards.css
│   ├── timeline.css
│   ├── letter.css
│   ├── gallery.css         ← 9:16 slideshow + lightbox
│   ├── closing.css
│   └── animations.css
├── js/
│   ├── lock.js             ← password: 2005
│   ├── petals.js           ← floating petals
│   ├── confetti.js         ← confetti on unlock
│   ├── gallery.js          ← slideshow + download logic
│   └── scroll.js           ← scroll reveal
└── assets/
    └── images/             ← ⬅ PUT YOUR 9 PHOTOS HERE
```

---

## 🖼️ How to Add Your 9 Photos

### Step 1 — Name your photos
Rename your 9 edited images to:
```
photo1.jpg
photo2.jpg
photo3.jpg
photo4.jpg
photo5.jpg
photo6.jpg
photo7.jpg
photo8.jpg
photo9.jpg
```
(You can use .jpg / .jpeg / .png / .webp — just update the extension in gallery.js)

### Step 2 — Drop them in
Copy all 9 files into:
```
assets/images/
```

### Step 3 — Done ✅
Open `index.html` in Chrome. The gallery loads automatically.
No drag & drop needed. No code changes needed.

---

## 🖼️ Using different filenames?
If your images have different names (e.g. `tejaswini1.jpg`), edit the top of `js/gallery.js`:

```js
const PRELOADED_PHOTOS = [
  { url: 'assets/images/tejaswini1.jpg', name: 'tejaswini1.jpg' },
  { url: 'assets/images/tejaswini2.jpg', name: 'tejaswini2.jpg' },
  // ... and so on
];
```

---

## 📐 Image ratio
The gallery is built for **9:16 portrait** images.
The slideshow frame is exactly 9:16. Images use `object-fit: contain`
so every pixel of every photo is always visible — zero cropping.

---

## 🔐 Password
The unlock password is: **2005** (her birth year)

To change it, open `js/lock.js` and edit:
```js
const PASSWORD = '2005';
```

---

## 🚀 How to Share Online (Free)

### tiiny.host (recommended — 30 seconds)
1. Select all files inside the `dheyyam-birthday/` folder
2. Zip them
3. Go to https://tiiny.host → upload the zip
4. Get a link → send it to her at midnight on May 22nd 🌸

### Netlify Drop
1. Go to https://app.netlify.com/drop
2. Drag the entire `dheyyam-birthday/` folder into the browser
3. Instant live URL

---

## ✨ Features
- 🔐 Password-protected unlock with confetti burst
- 🌸 Animated floating petals background
- 💌 Hero, love cards, memories timeline, letter sections
- 📸 9:16 portrait gallery — zero cropping, all pixels visible
- ▶️ Auto-playing slideshow (4.5s per photo)
- 🖼️ Fullscreen lightbox with keyboard navigation (←→ Esc)
- 👆 Swipe support on mobile
- ⬇️ Download single photo or all photos
- 📱 Fully responsive on all screen sizes

---

Made with 💕 for Dheyyam — 22 · 05 · 2005
