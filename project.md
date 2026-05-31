# Project Rules — HTML + CSS + JS

## 1. Project Structure

```
root/
├── [page].html             ← one file per page/route
├── [page].md               ← created by Claude per page before coding
├── project.md
├── figma-links.md
├── assets/
│   ├── css/
│   │   ├── common.css      ← global styles, @font-face, shared rules
│   │   └── [page].css      ← page-specific styles
│   ├── js/
│   │   ├── app.js          ← language switcher, --vh, shared logic
│   │   └── [page].js       ← page-specific logic (scale, Swiper, nav)
│   ├── images/             ← PNG / JPG only
│   ├── videos/             ← MP4 / WebM only
│   └── plugins/            ← Swiper.js (local copy)
└── fonts/                  ← custom font files
```

---

## 2. Base Template

Every page uses a fixed canvas + scale wrapper pattern:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Title</title>
  <link rel="stylesheet" href="assets/css/common.css" />
  <link rel="stylesheet" href="assets/css/[page].css" />
</head>
<body>
  <div class="page-wrap">

    <!-- Language switcher — never touch -->
    <div id="language">
      <label><input type="radio" name="lang" value="en" onclick="setLang('en')" checked /><span>E</span></label>
      <label><input type="radio" name="lang" value="hi" onclick="setLang('hi')" /><span>H</span></label>
      <label><input type="radio" name="lang" value="gj" onclick="setLang('gj')" /><span>G</span></label>
    </div>

    <!-- Sizing wrapper -->
    <div id="sizing-wrapper">
      <!-- Fixed canvas — all content goes here -->
      <div id="canvas">

        <!-- content here -->

      </div>
    </div>

    <!-- Home / Back button — OUTSIDE canvas, INSIDE page-wrap — never touch -->
    <img
      src="assets/images/home.png"
      alt="Home"
      class="nav-btn"
      onclick="window.location.href='index.html'"
    />

  </div>

  <script src="assets/plugins/swiper-bundle.min.js"></script>
  <script src="assets/js/app.js"></script>
  <script src="assets/js/[page].js"></script>
</body>
</html>
```

```css
/* assets/css/common.css */
html, body {
  margin: 0;
  padding: 0;
  overflow: hidden;
}

.page-wrap {
  width: 100vw;
  height: 100vh;
  height: var(--vh, 100vh);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

#sizing-wrapper {
  position: relative;
  flex-shrink: 0;
}

#canvas {
  width: 1920px;
  height: 1080px;
  transform-origin: top left;
  position: absolute;
  top: 0;
  left: 0;
  overflow: hidden;
}
```

```js
// assets/js/[page].js — canvas scale
const CANVAS_W = 1920;
const CANVAS_H = 1080;

(function () {
  let lastW = -1;

  function updateScale() {
    const w = window.innerWidth;
    if (w !== lastW) {
      lastW = w;
      const scale = Math.min(w / CANVAS_W, window.innerHeight / CANVAS_H);
      const wrapper = document.getElementById("sizing-wrapper");
      const canvas  = document.getElementById("canvas");
      wrapper.style.width  = CANVAS_W * scale + "px";
      wrapper.style.height = CANVAS_H * scale + "px";
      canvas.style.transform = `scale(${scale})`;
    }
  }

  updateScale();
  window.addEventListener("resize", updateScale);
})();
```

- All new content goes inside `#canvas` only.

---

## 3. Global Elements — Never Touch

| Element            | How it's rendered                                                                  |
| ------------------ | ---------------------------------------------------------------------------------- |
| Background Image   | `<img>` with `position: fixed; inset: 0; width: 100%; height: 100%; object-fit: cover` |
| Back / Home Button | `position: fixed` — outside `#canvas`, inside `.page-wrap` (see rules below)      |
| Language Switch    | In `app.js` only — sets `data-lang` on `<body>`; `.lang-*` visibility via CSS     |

### Back / Home Button Rules — CRITICAL

- **Always placed OUTSIDE `#canvas`** — sibling of `#sizing-wrapper` inside `.page-wrap`
- **Always `position: fixed`** — never `absolute`
- **Sized and positioned in `vw`/`vh`** — never canvas `px` units

```html
<!-- Place AFTER the closing </div> of #sizing-wrapper -->
<img
  src="assets/images/back.png"
  alt="Back"
  class="nav-btn"
  onclick="history.back()"
/>
```

```css
/* common.css */
.nav-btn {
  position: fixed;
  left: 2vw;
  top: 2.87vh;
  width: 4.95vw;
  height: 7.69vh;
  object-fit: contain;
  cursor: pointer;
  z-index: 10;
}
```

**Conversion reference** (canvas px → viewport units at 1920×1080):
| Canvas value | Viewport unit  |
|---|---|
| left: 38px   | left: 2vw      |
| top: 31px    | top: 2.87vh    |
| width: 95px  | width: 4.95vw  |
| height: 83px | height: 7.69vh |

---

## 4. Text Format — Every Visible Text Node

```html
<span class="lang-hi">हिंदी पाठ</span>
<span class="lang-gj">ગુજરાતી પાઠ</span>
<span class="lang-en">English text</span>
```

```css
/* common.css */
.lang-hi, .lang-gj, .lang-en { display: none; }
body[data-lang="hi"] .lang-hi { display: inline; }
body[data-lang="gj"] .lang-gj { display: inline; }
body[data-lang="en"] .lang-en,
body:not([data-lang])   .lang-en { display: inline; }
```

```js
// app.js
function setLang(lang) {
  document.body.setAttribute("data-lang", lang);
  localStorage.setItem("lang", lang);
}
// restore on load
(function () {
  const saved = localStorage.getItem("lang") || "en";
  setLang(saved);
  const radio = document.querySelector(`input[value="${saved}"]`);
  if (radio) radio.checked = true;
})();
```

---

## 5. Images

- Path format: `assets/images/[layer-name].png`
- Use `<img src="..." alt="..." />` inside absolutely-positioned wrapper `<div>`s
- `object-fit: contain` for icons/illustrations, `object-fit: cover` for backgrounds
- PNG or JPG only
- If missing — add placeholder `<div>` with bg color, note it, do not break layout

---

## 6. CSS Units

| Property                                              | Rule                                                                 |
| ----------------------------------------------------- | -------------------------------------------------------------------- |
| Canvas dimensions (`#canvas`)                         | Always `px` — fixed 1920×1080 coordinates from Figma                 |
| `left`, `top`, `width`, `height` on canvas children   | `px` values from Figma (inside `#canvas`)                            |
| Outside the canvas (`.page-wrap`, `.nav-btn`, etc.)   | `vw` / `vh` — no `px`                                               |
| Font sizes inside canvas                              | `px` from Figma — exact value                                        |
| Colors                                                | Hex/rgba or CSS variables in `:root`                                 |

> Inside `#canvas`, use exact Figma `px` values.  
> Outside `#canvas`, use `vw`/`vh` only — never `px`.

---

## 7. Layout

- Canvas children: `position: absolute` with exact Figma `left` / `top` / `width` / `height` in `px`
- Flexbox / grid: use **only outside** `#canvas` or for inner alignment within a self-contained component
- Never position relative to `<body>` or `<html>`

---

## 8. Swiper Slider

```html
<!-- Inside #canvas at exact Figma position -->
<div style="position:absolute; left:Xpx; top:Ypx; width:Wpx; height:Hpx;">
  <div class="swiper my-swiper" style="width:100%; height:100%;">
    <div class="swiper-wrapper">
      <div class="swiper-slide">
        <img src="assets/images/slide1.png" alt="" style="width:100%; height:100%; object-fit:cover;" />
      </div>
      <div class="swiper-slide">
        <img src="assets/images/slide2.png" alt="" style="width:100%; height:100%; object-fit:cover;" />
      </div>
    </div>
  </div>
  <img src="assets/images/prev.png" alt="Prev" class="btn-prev" />
  <img src="assets/images/next.png" alt="Next" class="btn-next" />
</div>
```

```js
// [page].js
const swiper = new Swiper(".my-swiper", {
  loop: true,
  speed: 600,
  navigation: {
    nextEl: ".btn-next",
    prevEl: ".btn-prev",
  },
});
```

- Swiper loaded from `assets/plugins/` — never CDN
- Custom prev/next buttons only — no default arrows, no pagination unless Figma shows it

---

## 9. Typography

```css
/* common.css */
@font-face {
  font-family: "MyFont";
  src: url("../../fonts/MyFont.woff2") format("woff2"),
       url("../../fonts/MyFont.ttf")   format("truetype");
  font-weight: 700;
  font-style: normal;
}
```

- Inside canvas: use inline `style="font-family:'MyFont'; font-size:Npx; font-weight:700;"` with exact Figma values

---

## 10. Navigation

```js
// Navigate to a page
document.getElementById("wakeup-btn").onclick = function () {
  window.location.href = "wakeup.html";
};

// Back button
document.getElementById("back-btn").onclick = function () {
  history.back();
};
```

- Use `window.location.href` for page transitions
- Use `history.back()` for back navigation
- Never use `<a href>` for page navigation

---

## 11. Page .md File Format

> Claude must create each page .md in this exact numbered format before writing any HTML.

```
# [page].html — Build Instructions

## Navigation
← from: [previous page or route]
→ to: [next page or route]

## Canvas
CANVAS_W = [px from Figma]
CANVAS_H = [px from Figma]

## Frame [N] Guidelines
  [N]- read frame [N] from figma mcp local server [figma link]
       for image reference use assets/images/[folder if any]/[layer-name].png

    [N].1- [layer name or area] — instruction
      [N].1.1- [sub instruction if needed]

    [N].2- on click of [Layer Name] → window.location.href = '[page].html' or history.back()

    [N].3- slider instructions (if any)
      [N].3.1- use Swiper.js from assets/plugins/; loop: true, speed: 600
      [N].3.2- slide 1 → assets/images/[name].png (node-id=[id])
      [N].3.3- slide N → assets/images/[name].png (node-id=[id])
      [N].3.4- prev/next buttons at Figma-exact positions

    [N].4- synced slider (if any)
      [N].4.1- second Swiper instance synced via controller module
      [N].4.2- effect: fade
      [N].4.3- slides mirror slider in [N].3

## State
| variable | type | initial | purpose |
|---|---|---|---|
| lang | string | "en" | active language (localStorage) |
| scale | number | 1 | canvas scale factor |
```

---

## 12. Animations

```css
/* In <style> tag inside HTML or in [page].css */
@keyframes fadeInScale {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
```

```html
<!-- Applied via inline style on the element -->
<div style="animation: fadeInScale 0.35s ease-out forwards;">...</div>
```

- Use `transform` + `opacity` only (GPU-accelerated)
- Slide transitions → Swiper `effect` option (`"fade"`, `"slide"`)

---

## 13. Scroll & Viewport Behaviour

**Rule: `overflow: hidden` on everything. No scroll containers.**

Mobile browsers auto-hide the address bar when they detect any scrollable container, causing the canvas to visually scale up.

```css
/* common.css */
html, body { overflow: hidden; margin: 0; padding: 0; }

.page-wrap {
  overflow: hidden;
  height: 100vh;
  height: var(--vh, 100vh);
}
```

```js
// app.js — set --vh, width-gated to ignore address bar show/hide
(function () {
  let lastW = -1;
  function setVh() {
    const w = window.innerWidth;
    if (w !== lastW) {
      lastW = w;
      const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      document.documentElement.style.setProperty("--vh", h + "px");
    }
  }
  setVh();
  window.addEventListener("resize", setVh);
})();
```

**Why width-only guard:**
- Address bar show/hide = height-only change → skip it
- Orientation change / window resize = width changes → recalculate

---

## 14. Common Mistakes to Avoid

- Never use `vw` / `vh` / `rem` / `em` inside `#canvas` — use `px` from Figma
- Never use `<a href>` for navigation — use `window.location.href` or `history.back()`
- Never load Swiper from a CDN — use `assets/plugins/`
- Never add layout-breaking wrappers — keep DOM flat inside `#canvas`
- Never skip `alt` attributes on `<img>` tags
