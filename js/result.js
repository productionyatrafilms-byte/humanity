// result.js — What is the result of Humanity?

// ── Canvas scale ─────────────────────────────────────────
const CANVAS_W = 1920;
const CANVAS_H = 1080;

(function () {
    let lastW = -1;
    function updateScale() {
        const w = window.innerWidth;
        if (w !== lastW) {
            lastW = w;
            const scale = w / CANVAS_W;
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
const PAGE_DATA = window.APP_DATA.result;
const SLIDES    = PAGE_DATA.slides;

let currentSlide = 0;
let activeSlot   = 0;

// ── DOM refs ─────────────────────────────────────────────
const videoEls  = [
    document.getElementById("result-video"),
    document.getElementById("result-video-b")
];
const textEls   = [
    document.getElementById("slide-text"),
    document.getElementById("slide-text-b")
];
const titleText = document.getElementById("title-card-text");
const watchBtn  = document.getElementById("watch-video-btn");
const dots      = document.querySelectorAll(".slide-dot");
const prevBtn   = document.getElementById("prev-btn");
const nextBtn   = document.getElementById("next-btn");

// ── Nav label update ──────────────────────────────────────
function updateNavLabels(lk) {
    var nav = window.APP_DATA.nav;
    var labels = document.querySelectorAll(".pages .page .text");
    var keys = ["whatis", "result", "practice"];
    labels.forEach(function (el, i) {
        if (keys[i]) el.textContent = nav[keys[i]][lk];
    });
}

// ── Arrow visibility helper ───────────────────────────────
function updateArrows(idx) {
    prevBtn.style.visibility = idx === 0                ? "hidden" : "visible";
    nextBtn.style.visibility = idx === SLIDES.length - 1 ? "hidden" : "visible";
}

// ── Watch Video button ────────────────────────────────────
watchBtn.addEventListener("click", function () {
    var slide = SLIDES[currentSlide];
    sessionStorage.setItem("watchVideoSrc",    "assets/images/p2/result-external.mp4");
    sessionStorage.setItem("watchVideoPoster", "assets/images/sample" + (currentSlide + 1) + ".png");
    sessionStorage.setItem("watchVideoFrom",   "result.html");
    sessionStorage.setItem("returnSlide", String(currentSlide));   // come back to this slide after closing the video
    SiteSound.nav("videopage.html", "topic");
});

// ── Language helpers ──────────────────────────────────────
function getSlideText(slide) {
    return slide[window.currentLangKey()];
}

// ── Go to slide ───────────────────────────────────────────
function goToSlide(idx, dir) {
    if (idx < 0 || idx >= SLIDES.length) return;
    if (idx === currentSlide) return;

    var direction = (dir !== undefined) ? dir : (idx > currentSlide ? 1 : -1);
    var inSlot    = 1 - activeSlot;
    var slide     = SLIDES[idx];

    var outVid = videoEls[activeSlot];
    var outTxt = textEls[activeSlot];
    var inVid  = videoEls[inSlot];
    var inTxt  = textEls[inSlot];

    var startX = direction === 1 ? "100%" : "-100%";
    var exitX  = direction === 1 ? "-100%" : "100%";
    var DUR    = "0.38s ease";

    inVid.preload = "auto";
    inVid.src = slide.video;
    inVid.load();
    inTxt.textContent = getSlideText(slide);

    inVid.style.transition = "none";
    inTxt.style.transition = "none";
    inVid.style.transform  = "translateX(" + startX + ")";
    inTxt.style.transform  = "translateX(" + startX + ")";

    void inVid.offsetWidth;
    void inTxt.offsetWidth;

    inVid.style.transition  = "transform " + DUR;
    inTxt.style.transition  = "transform " + DUR;
    outVid.style.transition = "transform " + DUR;
    outTxt.style.transition = "transform " + DUR;

    inVid.style.transform  = "translateX(0)";
    inTxt.style.transform  = "translateX(0)";
    outVid.style.transform = "translateX(" + exitX + ")";
    outTxt.style.transform = "translateX(" + exitX + ")";

    inVid.play().catch(function () {});

    // Only the active video preloads; the one sliding out goes to none
    setTimeout(function () { outVid.preload = "none"; }, 400);

    currentSlide = idx;
    activeSlot   = inSlot;

    if (slide.watchVideo) {
        watchBtn.classList.remove("hidden");
    } else {
        watchBtn.classList.add("hidden");
    }

    dots.forEach(function (d, i) {
        d.classList.toggle("active", i === idx);
    });

    updateArrows(idx);

    setTimeout(function () {
        outVid.style.transition = "none";
        outTxt.style.transition = "none";
        outVid.pause();
    }, 450);
}

function prevSlide() { goToSlide(currentSlide - 1, -1); }
function nextSlide() { goToSlide(currentSlide + 1,  1); }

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
    textEls[activeSlot].textContent = SLIDES[currentSlide][lk];
    titleText.innerHTML = PAGE_DATA.titleCard[lk].replace(/\n/g, "<br>");
    updateNavLabels(lk);
}

// ── Init ─────────────────────────────────────────────────
(function () {
    // Coming back from the Watch Video page: start on the slide we left, not slide 1
    var startIdx = parseInt(sessionStorage.getItem("returnSlide"), 10);
    sessionStorage.removeItem("returnSlide");
    if (!(startIdx >= 0 && startIdx < SLIDES.length)) startIdx = 0;
    currentSlide = startIdx;

    var savedLang = sessionStorage.getItem("lang") || "English";
    val(savedLang);

    var slide = SLIDES[startIdx];
    videoEls[0].preload = "auto";
    videoEls[0].src = slide.video;
    videoEls[0].style.transform = "translateX(0)";
    textEls[0].textContent = getSlideText(slide);
    textEls[0].style.transform = "translateX(0)";

    videoEls[1].style.transform = "translateX(100%)";
    textEls[1].style.transform  = "translateX(100%)";

    if (slide.watchVideo) watchBtn.classList.remove("hidden");
    else watchBtn.classList.add("hidden");
    dots.forEach(function (d, i) { d.classList.toggle("active", i === startIdx); });
    updateArrows(startIdx);
})();
