// videopage.js — Full-screen video player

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

// ── Close / go back ───────────────────────────────────────
function closePage() {
    var video = document.getElementById("main-video");
    if (video) { video.pause(); }

    var from = sessionStorage.getItem("watchVideoFrom");
    if (from) {
        SiteSound.nav(from, "pop");
    } else if (document.referrer) {
        SiteSound.nav(document.referrer, "pop");
    } else {
        window.history.back();
    }
}

// ── Load video from sessionStorage ───────────────────────
(function () {
    var src    = sessionStorage.getItem("watchVideoSrc")    || "";
    var poster = sessionStorage.getItem("watchVideoPoster") || "assets/images/sample1.png";

    var video       = document.getElementById("main-video");
    var posterImg   = document.getElementById("video-poster");

    // Always show poster first
    posterImg.src = poster;

    if (src) {
        video.preload = "auto";
        video.src = src;
        video.load();

        // Hide poster once video can play
        video.addEventListener("canplay", function () {
            posterImg.classList.add("hidden");
        });

        video.play().catch(function () {
            // Autoplay blocked — poster stays visible, user can press play via controls
        });
    } else {
        // No video queued — just show poster, hide video element
        video.style.display = "none";
    }
})();
