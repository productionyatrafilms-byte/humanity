// data-loader.js — loads data.json synchronously so all page scripts can use window.APP_DATA immediately

(function () {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "./data.json", false); // synchronous
    xhr.send(null);
    if (xhr.status === 200 || xhr.status === 0) {
        window.APP_DATA = JSON.parse(xhr.responseText);
    } else {
        console.error("data-loader: failed to load data.json (status " + xhr.status + ")");
        window.APP_DATA = {};
    }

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
