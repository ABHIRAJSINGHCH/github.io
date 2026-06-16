# Abhiraj Singh Chauhan — Portfolio

A single-page, single-scroll portfolio built as a **train journey**: the sky, sun/moon, and landscape silhouettes shift from dawn → morning → midday → golden hour → sunset → dusk → night as you scroll, viewed through a train-window frame. No build tools — plain HTML, CSS, and JS.

## 🚀 Deploy on GitHub Pages

1. Create a new repo on GitHub (e.g. `portfolio`).
2. Upload these files/folders to the repo root:
   ```
   index.html
   style.css
   script.js
   assets/
     profile.jpg
   ```
3. Go to **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
4. Wait ~1–2 minutes, refresh the page — your live link appears (e.g. `https://your-username.github.io/portfolio/`).

## ✏️ How to edit

### Colors & fonts
All design tokens are at the top of `style.css` in `:root { ... }` — glass-card tint, fonts, border radius.

The 7 sky gradients are defined as `.sky-0` through `.sky-6` (also in `style.css`) — edit these hex values to change the time-of-day palette. Each scene also has a matching `.cel-N` class controlling the sun/moon's color, glow, and position.

### Text content
Everything is in `index.html`, organized by scene comments:
- `SECTION 0 — HERO / DAWN`
- `SECTION 1 — ABOUT / MORNING`
- `SECTION 2 — EXPERIENCE / MIDDAY`
- `SECTION 3 — PROJECTS / GOLDEN HOUR`
- `SECTION 4 — CASE STUDIES / SUNSET`
- `SECTION 5 — GALLERY / DUSK`
- `SECTION 6 — CONTACT / ARRIVAL`

### Project & case study links
Each project/case study card has a placeholder link — search for `href="#"` and replace with your real URL (GitHub repo, live demo, Notion doc, etc).

### Media gallery
In the `GALLERY` section, replace placeholder `<div class="gallery-item gallery-placeholder">` blocks with real content:
```html
<div class="gallery-item">
  <img src="assets/your-image.jpg" alt="Description">
  <span class="gallery-cap">Caption</span>
</div>
```
For video:
```html
<div class="gallery-item">
  <video src="assets/demo.mp4" controls></video>
  <span class="gallery-cap">Demo walkthrough</span>
</div>
```
Drop files into `assets/` and reference them as `assets/filename.ext`.

### Adding more projects/case studies
Copy an existing `.project-card` or `.case-card` block (inside `glass-card`) and edit the text — no grid math needed, they stack automatically.

### Adjusting the journey timing
The scroll-to-scene mapping is automatic — each `<section class="scene" data-scene="N">` triggers sky/sun/star changes when scrolled into view. To add or remove a scene, you'd need to also adjust the `skyLayers`/`sceneSVGs` arrays in `script.js` (0–6) — ask me if you want an 8th scene added later.

## 🎨 Design notes

- **Scenery**: layered SVG silhouettes (hills, mountains, trees, city) crossfade between scenes; sun arcs across the sky and becomes the moon by night; stars fade in gradually after golden hour.
- **Glass cards**: all content sits in frosted-glass panels (`backdrop-filter: blur`) so it stays readable against any background color.
- **Train window**: a dark vignette frame stays fixed around the viewport the entire scroll, reinforcing the "watching through a window" feel.
- Respects `prefers-reduced-motion` and includes a JS fallback so content always becomes visible even if animations fail to trigger.
- Fully responsive, mobile hamburger nav below 780px.

## 🔧 Tech
No dependencies. Fonts load from Google Fonts (Fraunces, Inter, JetBrains Mono) — needs an internet connection for them to render correctly; otherwise falls back to system fonts.
