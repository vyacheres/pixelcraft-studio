/* тема и язык */

import { sohranitTemu, sohranitYazyk, vzyatTemu, vzyatYazyk } from "./cookies.js";
import type { LangName, ThemeName } from "./types.js";

var slovar: Record<LangName, Record<string, string>> = {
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

export function primenitTemu(tema: ThemeName): void {
    document.documentElement.setAttribute("data-theme", tema);
    sohranitTemu(tema);
}

export function primenitYazyk(lang: LangName): void {
    sohranitYazyk(lang);
    var nodes = document.querySelectorAll<HTMLElement>("[data-i18n]");
    var i = 0;
    while (i < nodes.length) {
        var key = nodes[i].getAttribute("data-i18n");
        if (key && slovar[lang][key]) {
            nodes[i].textContent = slovar[lang][key];
        }
        i++;
    }
    var btnLang = document.querySelector<HTMLElement>("#btn-lang");
    if (btnLang) {
        btnLang.textContent = slovar[lang]["btn.lang"];
    }
}

export function startSettings(): void {
    var tema = vzyatTemu();
    var lang = vzyatYazyk();
    primenitTemu(tema);
    primenitYazyk(lang);

    var btnTema = document.querySelector<HTMLButtonElement>("#btn-theme");
    var btnLang = document.querySelector<HTMLButtonElement>("#btn-lang");

    if (btnTema != null) {
        var temaKnopka: HTMLButtonElement = btnTema;
        temaKnopka.addEventListener("click", function (): void {
            var nextTema: ThemeName =
                document.documentElement.getAttribute("data-theme") == "light"
                    ? "dark"
                    : "light";
            primenitTemu(nextTema);
            dernutAnimKnopku(temaKnopka);
        });
    }

    if (btnLang != null) {
        var langKnopka: HTMLButtonElement = btnLang;
        langKnopka.addEventListener("click", function (): void {
            var next: LangName = vzyatYazyk() == "ru" ? "en" : "ru";
            primenitYazyk(next);
            dernutAnimKnopku(langKnopka);
        });
    }
}

function dernutAnimKnopku(el: HTMLElement): void {
    var w: any = window;
    if (typeof w.anime != "function") return;
    w.anime({
        targets: el,
        scale: [1, 1.08, 1],
        duration: 280,
        easing: "easeOutQuad"
    });
}
