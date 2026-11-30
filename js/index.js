// index.js — Splash + Main Menu page logic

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

// ── --vh variable (width-gated) ──────────────────────────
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

// ── Background slide helpers ─────────────────────────────
var bgTransitioning = false;
var BG_DURATION = 750; // ms — keep in sync with CSS transition

function prepareBg(el, translateY) {
    el.style.transition = "none";
    el.style.transform  = "translateY(" + translateY + ")";
    el.style.display    = "block";
    void el.offsetWidth; // force reflow so transition fires next tick
}

function animateBg(el, translateY) {
    el.style.transition = "transform " + BG_DURATION + "ms ease-in-out";
    el.style.transform  = "translateY(" + translateY + ")";
}

// ── Frame transition ─────────────────────────────────────
function showFrame5() {
    if (bgTransitioning) return;
    bgTransitioning = true;

    var bg1 = document.getElementById("bg1");
    var bg2 = document.getElementById("bg2");

    // Slide backgrounds + show Frame 5
    prepareBg(bg2, "-100%");
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            animateBg(bg1, "100%");   // bg1 exits downward
            animateBg(bg2, "0%");     // bg2 enters from above

            document.getElementById("frame2").style.display = "none";
            document.getElementById("frame5").style.display = "block";
            document.getElementById("langSelect").style.display = "block";
            document.getElementById("back-btn").style.display  = "block";

            // Frame 5 letters fall in
            var letters = document.querySelectorAll("#frame5 .letter-wrap");
            letters.forEach(function (el) {
                el.style.opacity = "0";
                el.classList.remove("card-animate");
                void el.offsetWidth;
                el.style.animationDelay = "0s";
                el.classList.add("card-animate");
            });

            // Card shapes slide in; texts fade in after shapes land
            function triggerAnim(id, cls) {
                var el = document.getElementById(id);
                el.classList.remove("anim-slide-top", "anim-slide-left", "anim-slide-right", "anim-fade-text");
                void el.offsetWidth;
                el.classList.add(cls);
            }
            triggerAnim("ellipse26",     "anim-slide-top");
            triggerAnim("card-result",   "anim-slide-left");
            triggerAnim("card-practice", "anim-slide-right");
            triggerAnim("text-whatis",   "anim-fade-text");
            triggerAnim("text-result",   "anim-fade-text");
            triggerAnim("text-practice", "anim-fade-text");

            // Remove animation class from ellipse26 after it finishes so
            // the CSS transition can drive the hover smoothly
            setTimeout(function () {
                var oval = document.getElementById("ellipse26");
                oval.classList.remove("anim-slide-top");
                oval.style.opacity   = "1";
                oval.style.transform = "";
            }, 850); // 100ms delay + 650ms duration + 100ms buffer

            setTimeout(function () {
                bg1.style.transition = "none";
                bg1.style.transform  = "translateY(0)";
                bg1.style.display    = "none";
                bgTransitioning = false;
            }, BG_DURATION);
        });
    });
}

function showFrame2() {
    if (bgTransitioning) return;
    bgTransitioning = true;

    var bg1 = document.getElementById("bg1");
    var bg2 = document.getElementById("bg2");

    // Position bg1 just below the viewport, then slide both UP
    prepareBg(bg1, "100%");
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            animateBg(bg2, "-100%");  // bg2 exits upward
            animateBg(bg1, "0%");     // bg1 enters from below

            // Switch frames immediately
            document.getElementById("frame5").style.display = "none";
            document.getElementById("frame2").style.display = "block";
            document.getElementById("langSelect").style.display = "none";
            document.getElementById("back-btn").style.display  = "none";

            setTimeout(function () {
                // Clean up bg2
                bg2.style.transition = "none";
                bg2.style.transform  = "translateY(0)";
                bg2.style.display    = "none";
                bgTransitioning = false;
            }, BG_DURATION);
        });
    });
}

// ── Language switch ───────────────────────────────────────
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

    var lk    = window.getLangKey(selectedLang);
    var cards = window.APP_DATA.index.cards;
    var whatEl  = document.getElementById("text-whatis");
    var resEl   = document.getElementById("text-result");
    var pracEl  = document.getElementById("text-practice");
    if (whatEl)  whatEl.textContent  = cards.whatis[lk];
    if (resEl)   resEl.textContent   = cards.result[lk];
    if (pracEl)  pracEl.textContent  = cards.practice[lk];
}

// ── Init lang ─────────────────────────────────────────────
(function () {
    var savedLang = sessionStorage.getItem("lang") || "English";
    val(savedLang);
})();

// ── Navigation ───────────────────────────────────────────
document.getElementById("downarrow-btn").onclick = showFrame5;
document.getElementById("back-btn").onclick = showFrame2;
document.getElementById("card-whatis").onclick = function () {
    SiteSound.nav("define.html", "topic");
};
document.getElementById("card-result").onclick = function () {
    SiteSound.nav("result.html", "topic");
};
document.getElementById("card-practice").onclick = function () {
    SiteSound.nav("practice.html", "topic");
};
