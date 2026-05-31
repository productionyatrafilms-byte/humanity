// pranam.js — Pranam page

// ── Canvas scale ─────────────────────────────────────────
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
            canvas.style.transform = "scale(" + scale + ")";
        }
    }
    updateScale();
    window.addEventListener("resize", updateScale);
})();

// ── --vh variable ────────────────────────────────────────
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

// ── Navigation ───────────────────────────────────────────
function goBack() {
    if (document.referrer) {
        window.location.href = document.referrer;
    } else {
        window.history.back();
    }
}

function goHome() {
    window.location.href = "index.html";
}
