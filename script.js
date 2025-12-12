function setLanguage(lang) {
    localStorage.setItem("siteLanguage", lang);

    let mk = document.querySelectorAll(".mk");
    let en = document.querySelectorAll(".en");

    if (lang === "mk") {
        mk.forEach(el => el.classList.remove("hidden"));
        en.forEach(el => el.classList.add("hidden"));
    } else {
        mk.forEach(el => el.classList.add("hidden"));
        en.forEach(el => el.classList.remove("hidden"));
    }
}

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("active");
}

function setLanguage(lang) {
    localStorage.setItem("siteLanguage", lang);

    let mk = document.querySelectorAll(".mk");
    let en = document.querySelectorAll(".en");

    if (lang === "mk") {
        mk.forEach(el => el.classList.remove("hidden"));
        en.forEach(el => el.classList.add("hidden"));
    } else {
        mk.forEach(el => el.classList.add("hidden"));
        en.forEach(el => el.classList.remove("hidden"));
    }
}

document.addEventListener("DOMContentLoaded", () => {
    let saved = localStorage.getItem("siteLanguage") || "mk";
    setLanguage(saved);
});

document.addEventListener("DOMContentLoaded", () => {
    let saved = localStorage.getItem("siteLanguage") || "mk";
    setLanguage(saved);
});
