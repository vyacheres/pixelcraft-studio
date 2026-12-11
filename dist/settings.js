/* тема и язык */
import { sohranitTemu, sohranitYazyk, vzyatTemu, vzyatYazyk } from "./cookies.js";
var slovar = {
    ru: {
        "nav.home": "Главная",
        "nav.portfolio": "Портфолио",
        "nav.services": "Услуги",
        "nav.blog": "Блог",
        "nav.contacts": "Контакты",
        "btn.theme": "Тема",
        "btn.lang": "EN",
        "sort.name": "По названию",
        "sort.price": "По цене",
        "blog.title": "Блог"
    },
    en: {
        "nav.home": "Home",
        "nav.portfolio": "Portfolio",
        "nav.services": "Services",
        "nav.blog": "Blog",
        "nav.contacts": "Contacts",
        "btn.theme": "Theme",
        "btn.lang": "RU",
        "sort.name": "By name",
        "sort.price": "By price",
        "blog.title": "Blog"
    }
};
export function primenitTemu(tema) {
    document.documentElement.setAttribute("data-theme", tema);
    sohranitTemu(tema);
}
export function primenitYazyk(lang) {
    sohranitYazyk(lang);
    var nodes = document.querySelectorAll("[data-i18n]");
    var i = 0;
    while (i < nodes.length) {
        var key = nodes[i].getAttribute("data-i18n");
        if (key && slovar[lang][key]) {
            nodes[i].textContent = slovar[lang][key];
        }
        i++;
    }
    var btnLang = document.querySelector("#btn-lang");
    if (btnLang) {
        btnLang.textContent = slovar[lang]["btn.lang"];
    }
}
export function startSettings() {
    var tema = vzyatTemu();
    var lang = vzyatYazyk();
    primenitTemu(tema);
    primenitYazyk(lang);
    var btnTema = document.querySelector("#btn-theme");
    var btnLang = document.querySelector("#btn-lang");
    if (btnTema != null) {
        var temaKnopka = btnTema;
        temaKnopka.addEventListener("click", function () {
            var nextTema = document.documentElement.getAttribute("data-theme") == "light"
                ? "dark"
                : "light";
            primenitTemu(nextTema);
            dernutAnimKnopku(temaKnopka);
        });
    }
    if (btnLang != null) {
        var langKnopka = btnLang;
        langKnopka.addEventListener("click", function () {
            var next = vzyatYazyk() == "ru" ? "en" : "ru";
            primenitYazyk(next);
            dernutAnimKnopku(langKnopka);
        });
    }
}
function dernutAnimKnopku(el) {
    var w = window;
    if (typeof w.anime != "function")
        return;
    w.anime({
        targets: el,
        scale: [1, 1.08, 1],
        duration: 280,
        easing: "easeOutQuad"
    });
}
