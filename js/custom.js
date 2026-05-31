// custom.js — shared language radio-button init
// Text content is handled by each page's own JS using APP_DATA.
// val() is defined in each page's own JS and called from there.

(function () {
    var savedLang = sessionStorage.getItem("lang") || "English";
    var en = document.getElementById("en");
    var hi = document.getElementById("hi");
    var gu = document.getElementById("gu");
    if (en) {
        en.checked = (savedLang === "English");
        hi.checked = (savedLang === "Hindi");
        gu.checked = (savedLang === "Gujrati");
    }
})();
