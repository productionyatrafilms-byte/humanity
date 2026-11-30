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
        SiteSound.nav(document.referrer, "pop");
    } else {
        window.history.back();
    }
}

function goHome() {
    // no sound on the Home button of this page
    window.location.href = "index.html";
}

// ── Language switch ──────────────────────────────────────
function val(selectedLang) {
    sessionStorage.setItem("lang", selectedLang);

    var en = document.getElementById("en");
    var hi = document.getElementById("hi");
    var gu = document.getElementById("gu");
    if (en) {
        en.checked = (selectedLang === "English");
        hi.checked = (selectedLang === "Hindi");
        gu.checked = (selectedLang === "Gujrati");
    }

    var lk = window.getLangKey(selectedLang);
    var d = window.APP_DATA.pranam;
    document.getElementById("pranam-title").textContent     = d.title[lk];
    document.getElementById("pranam-home-text").textContent = d.home[lk];
}

// ── Init lang ────────────────────────────────────────────
(function () {
    val(sessionStorage.getItem("lang") || "English");
})();
