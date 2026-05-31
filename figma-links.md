# Figma Frame Links & Reading Instructions — HTML + CSS + JS

---

## How to Read Each Frame

For every frame listed below, read ALL of the following from Figma MCP local server using get_nodes or get_file_nodes:

- Layout & spacing — exact `left`, `top`, `width`, `height` in px (used as inline `style` inside `#canvas`)
- Layer names — use as class names, image filenames (`assets/images/[layer-name].png`), and `alt` attributes
- Layer hierarchy — parent > child order must match HTML DOM structure
- Colors & gradients — exact hex/rgba → use as inline `style="color:#hex"` or CSS variables in `:root`
- Typography — font family, size (px), weight, letter spacing, line height → inline `style="font-family:...; font-size:Npx; ..."`
- Images — read layer name → map to `assets/images/[layer-name].png` in `assets/images/`
- Prototypes & interactions — every click/tap/hover → wire as `onclick="window.location.href='page.html'"` or `onclick="toggleState()"`
- Navigation targets — which frame maps to which `.html` file
- Animations & transitions — type (dissolve → `fadeInScale`, slide → Swiper transition) → implement as `@keyframes` in `<style>` or `.css` file
- Overlays — render as absolutely positioned `<div>` with conditional visibility (`display:none` / `display:block` toggled by JS)
- Scroll behavior — `#canvas` has `overflow: hidden`; if inner scroll needed use `overflow-y: auto` on a child `<div>`
- Component states — implement as JS variables toggled by `onclick` handlers, reflected via CSS classes
- Variants — map each variant to a class; switch with JS `classList.toggle()` or `classList.replace()`
- Auto layout — use CSS `flex`/`grid` **only inside `#canvas` children that are themselves auto-layout containers**
- Constraints — handled by the `#canvas` `transform: scale(${scale})` pattern; no extra media queries needed

---

## Frame Index

---

## [home].html → Route: `index.html`

| Frame  | Node ID  | Figma Link                                                                           |
| ------ | -------- | ------------------------------------------------------------------------------------ |
| Frame2 | node-id= | [https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=5-31&m=dev]    |
| Frame5 | node-id= | [https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=25-6822&m=dev] |

### Frame Analysis — Home

**Frame 1** — Splash/curtain screen.

**Frame 2** — Main menu:

- `bg` → `assets/images/bg.png`
- Navigation buttons → `onclick="window.location.href='[page].html'"`
- `titlebar` group — dark rounded-bottom bar

---

## [practice].html → Route: `practice.html`

| Frame   | Node ID  | Figma Link                                                                           |
| ------- | -------- | ------------------------------------------------------------------------------------ |
| Frame11 | node-id= | [https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=95-7321&m=dev] |
| Frame23 | node-id= | [https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=95-7374&m=dev] |
| Frame13 | node-id= | [https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=95-7428&m=dev] |
| Frame14 | node-id= | [https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=95-7481&m=dev] |
| Frame15 | node-id= | [https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=95-7534&m=dev] |
| Frame16 | node-id= | [https://www.figma.com/design/KA09ocpucCajhjOgvQQ11C/Humanity?node-id=95-7589&m=dev] |

### Frame Analysis — [Page]

**Frame 3** — Slide 1:

- Full-canvas video bg → `assets/videos/[name].mp4`
- Title badge → `assets/images/titleshape.png`
- Bottom bar with subtitle text
- Next button `onclick` → advance Swiper or `window.location.href`
- Home button `onclick` → `window.location.href='index.html'`

**Frame 4** — Slide 2:

- Full-canvas video bg → `assets/videos/[name].mp4`
- Same title badge and home button
- Back button `onclick` → go to previous slide or `history.back()`

---

## Synced Sliders

| Page        | Main Swiper selector | Synced Swiper selector | Effect | Sync method                                   |
| ----------- | -------------------- | ---------------------- | ------ | --------------------------------------------- |
| [page].html | `.main-swiper`       | `.thumb-swiper`        | fade   | Swiper `controller` module — `control` option |

```js
// [page].js
const mainSwiper = new Swiper(".main-swiper", { modules: [Swiper.Controller] });
const thumbSwiper = new Swiper(".thumb-swiper", {
  modules: [Swiper.Controller],
  effect: "fade",
});

mainSwiper.controller.control = thumbSwiper;
thumbSwiper.controller.control = mainSwiper;
```

---

## Prototype & Interaction Map

> Fill this after reading Figma.

| Page        | Layer Name   | Interaction  | Target Page / Action          | Animation        |
| ----------- | ------------ | ------------ | ----------------------------- | ---------------- |
| [page].html | [layer-name] | onclick      | window.location.href='x.html' | [type, duration] |
| [page].html | [layer-name] | onmouseenter | —                             | [type, duration] |

---

## Overlay Map

> Fill when a frame opens as an overlay on top of another.

| Page        | Trigger Layer | Overlay Element ID | Position              | Close on backdrop |
| ----------- | ------------- | ------------------ | --------------------- | ----------------- |
| [page].html | [layer-name]  | #overlay-name      | center / top / bottom | yes / no          |

```js
// Show overlay
document.getElementById("trigger").onclick = function () {
  document.getElementById("overlay-name").style.display = "block";
};
// Close on backdrop
document.getElementById("overlay-name").onclick = function (e) {
  if (e.target === this) this.style.display = "none";
};
```

---

## Image Map

> Fill after reading all frames via Figma MCP.

| Page        | Layer Name   | Image Path                   | Notes           |
| ----------- | ------------ | ---------------------------- | --------------- |
| [page].html | [layer-name] | assets/images/[filename].png | missing / found |
