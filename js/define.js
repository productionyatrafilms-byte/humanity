// define.js — What is Humanity?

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

// ── Data from JSON ────────────────────────────────────────
const PAGE_DATA = window.APP_DATA.define;
const SLIDE     = PAGE_DATA.slide;

// ── DOM refs ──────────────────────────────────────────────
const slideText   = document.getElementById("slide-text");
const titleText   = document.getElementById("title-card-text");
const watchBtn    = document.getElementById("watch-video-btn");

// ── Nav label update ──────────────────────────────────────
function updateNavLabels(lk) {
    var nav = window.APP_DATA.nav;
    var labels = document.querySelectorAll(".pages .page .text");
    var keys = ["whatis", "result", "practice"];
    labels.forEach(function (el, i) {
        if (keys[i]) el.textContent = nav[keys[i]][lk];
    });
}

// ── Language switch ───────────────────────────────────────
function val(selectedLang) {
    sessionStorage.setItem("lang", selectedLang);

    var en = document.getElementById("en");
    var hi = document.getElementById("hi");
    var gu = document.getElementById("gu");
    if (selectedLang === "English") {
        en.checked = true;  hi.checked = false; gu.checked = false;
    } else if (selectedLang === "Hindi") {
        en.checked = false; hi.checked = true;  gu.checked = false;
    } else if (selectedLang === "Gujrati") {
        en.checked = false; hi.checked = false; gu.checked = true;
    }

    var lk = window.getLangKey(selectedLang);
    slideText.textContent = SLIDE[lk];
    titleText.innerHTML   = PAGE_DATA.titleCard[lk].replace(/\n/g, "<br>");
    updateNavLabels(lk);
}

// ── Watch Video button ────────────────────────────────────
watchBtn.addEventListener("click", function () {
    sessionStorage.setItem("watchVideoSrc",    "assets/images/p1/what-external.mp4");
    sessionStorage.setItem("watchVideoPoster", "assets/images/sample1.png");
    sessionStorage.setItem("watchVideoFrom",   "define.html");
    SiteSound.nav("videopage.html", "topic");
});

// ── Init ─────────────────────────────────────────────────
(function () {
    var savedLang = sessionStorage.getItem("lang") || "English";
    val(savedLang);

    var video = document.getElementById("define-video");
    video.preload = "auto";
    video.src = SLIDE.video;
    video.load();
    video.play().catch(function () {});
})();
