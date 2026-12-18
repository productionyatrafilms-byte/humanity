// practice.js — How can we practice Humanity?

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
const PAGE_DATA = window.APP_DATA.practice;
const SLIDES    = PAGE_DATA.slides;

let currentSlide = 0;
let activeSlot   = 0;

// ── DOM refs ─────────────────────────────────────────────
const videoEls  = [
    document.getElementById("practice-video"),
    document.getElementById("practice-video-b")
];
const textEls   = [
    document.getElementById("slide-text"),
    document.getElementById("slide-text-b")
];
const titleText  = document.getElementById("title-card-text");
const watchBtn   = document.getElementById("watch-video-btn");
const dots       = document.querySelectorAll(".slide-dot");
const navCircles = document.querySelectorAll(".nav-circle");

// ── Nav label update ──────────────────────────────────────
function updateNavLabels(lk) {
    var nav    = window.APP_DATA.nav;
    var labels = document.querySelectorAll(".pages .page .text");
    var keys   = ["whatis", "result", "practice"];
    labels.forEach(function (el, i) {
        if (keys[i]) el.textContent = nav[keys[i]][lk];
    });
}

// ── Pranam arrow: only on the last slide ──────────────────
function updatePranamArrow() {
    var arrow = document.getElementById("pranam-arrow");
    var isLast = currentSlide === SLIDES.length - 1;
    if (arrow) arrow.classList.toggle("show", isLast);
    document.body.classList.toggle("practice-last", isLast);
}

// ── Watch Video button ────────────────────────────────────
watchBtn.addEventListener("click", function () {
    var slide = SLIDES[currentSlide];
    sessionStorage.setItem("watchVideoSrc",  slide.watchVideoSrc || slide.video);
    sessionStorage.setItem("watchVideoFrom", "practice.html");
    sessionStorage.setItem("returnSlide", String(currentSlide));   // come back to this slide after closing the video
    SiteSound.nav("videopage.html", "topic");
});

// ── Heading on its own line ───────────────────────────────
// "Spend time: Visit ..." -> "Spend time:" / "Visit ..." (text after the first colon starts on the next line)
function setSlideText(el, text) {
    el.textContent = "";
    var m = /^([^:]{1,80}?)\s*:\s*-?\s*([\s\S]+)$/.exec(text || "");
    if (!m) { el.textContent = text || ""; return; }
    el.appendChild(document.createTextNode(m[1] + ":"));
    el.appendChild(document.createElement("br"));
    el.appendChild(document.createTextNode(m[2]));
}

// ── Language helper ───────────────────────────────────────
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

    // Prepare incoming slot off-screen
    inVid.preload = "auto";
    inVid.style.objectFit = slide.fit || "cover";
    inVid.src = slide.video;
    inVid.load();
    setSlideText(inTxt, getSlideText(slide));

    inVid.style.transition = "none";
    inTxt.style.transition = "none";
    inVid.style.transform  = "translateX(" + startX + ")";
    inTxt.style.transform  = "translateX(" + startX + ")";

    // Force reflow so transition kicks in
    void inVid.offsetWidth;
    void inTxt.offsetWidth;

    // Slide both in and out simultaneously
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
    updatePranamArrow();
    activeSlot   = inSlot;

    if (slide.watchVideo) {
        watchBtn.classList.remove("hidden");
    } else {
        watchBtn.classList.add("hidden");
    }

    dots.forEach(function (d, i) {
        d.classList.toggle("active", i === idx);
    });

    navCircles.forEach(function (c, i) {
        c.classList.toggle("active", i === idx);
    });

    setTimeout(function () {
        outVid.style.transition = "none";
        outTxt.style.transition = "none";
        outVid.pause();
    }, 450);
}

function prevSlide() { goToSlide(currentSlide - 1, -1); }
function nextSlide() {
    if (currentSlide >= SLIDES.length - 1) {
        SiteSound.nav("pranam.html", "swiper");
    } else {
        goToSlide(currentSlide + 1, 1);
    }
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
    setSlideText(textEls[activeSlot], SLIDES[currentSlide][lk]);
    titleText.innerHTML = PAGE_DATA.titleCard[lk].replace(/\n/g, "<br>");
    updateNavLabels(lk);
    document.getElementById("pranam-arrow-text").textContent = window.APP_DATA.pranam.title[lk];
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
    videoEls[0].style.objectFit = slide.fit || "cover";
    videoEls[0].src = slide.video;
    videoEls[0].play().catch(function () {});
    videoEls[0].style.transform = "translateX(0)";
    setSlideText(textEls[0], getSlideText(slide));
    textEls[0].style.transform = "translateX(0)";

    videoEls[1].style.transform = "translateX(100%)";
    textEls[1].style.transform  = "translateX(100%)";

    if (slide.watchVideo) watchBtn.classList.remove("hidden");
    else watchBtn.classList.add("hidden");
    dots.forEach(function (d, i) { d.classList.toggle("active", i === startIdx); });
    navCircles.forEach(function (c, i) { c.classList.toggle("active", i === startIdx); });
    updatePranamArrow();
})();
