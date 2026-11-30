// data-loader.js — helpers for the language keys; the text itself is in js/data.js (window.APP_DATA)

(function () {
    // the text lives in js/data.js (window.APP_DATA); nothing is fetched
    if (!window.APP_DATA) {
        console.error("data-loader: js/data.js was not loaded before data-loader.js");
        window.APP_DATA = {};
    }

    // The font follows the language: <body data-lang="en|hi|gu"> (see the --font rules in css/style.css)
    function setLangAttr(lang) {
        if (document.body) {
            document.body.setAttribute("data-lang", lang === "Hindi" ? "hi" : lang === "Gujrati" ? "gu" : "en");
        }
    }
    setLangAttr(sessionStorage.getItem("lang") || "English");
    document.addEventListener("click", function (e) {
        var label = e.target.closest && e.target.closest("#language label");
        var input = label && label.querySelector("input");
        if (input) setLangAttr(input.value);
    }, true);

    // Helper: map language name → JSON key
    window.getLangKey = function (lang) {
        if (lang === "Hindi")   return "hi";
        if (lang === "Gujrati") return "gj";
        return "en";
    };

    // Helper: get current language key from sessionStorage
    window.currentLangKey = function () {
        return window.getLangKey(sessionStorage.getItem("lang") || "English");
    };
})();
