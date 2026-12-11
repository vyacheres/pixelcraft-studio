import { zagruzitJson, pokazatOshibkuBloka } from "./load-json.js";
import { renderCards, renderFilterButtons } from "./render.js";
import { getCategories, filterByCategory } from "./filters.js";
import { animKartochki, animZagolovok } from "./anim.js";
import { startSettings } from "./settings.js";
var vseProekty = [];
var tekushiyFiltr = "all";
var blokFiltry = document.querySelector("#portfolio-filters");
var blokKartochki = document.querySelector("#projects-container");
async function zagruzit() {
    if (blokKartochki == null) {
        return;
    }
    try {
        var spisok = await zagruzitJson("data/portfolio.json");
        if (!spisok || spisok.length < 1) {
            throw new Error("empty");
        }
        vseProekty = [];
        var i = 0;
        while (i < spisok.length) {
            vseProekty.push(spisok[i]);
            i++;
        }
        tekushiyFiltr = "all";
        pereRisovat();
        animKartochki("#projects-container .project-card");
    }
    catch (e) {
        console.log("не загрузилось", e);
        if (blokFiltry)
            blokFiltry.innerHTML = "";
        pokazatOshibkuBloka(blokKartochki, "Не удалось загрузить портфолио. Проверьте сервер и json.", function () {
            zagruzit();
        });
    }
}
function pereRisovat() {
    if (blokFiltry == null || blokKartochki == null) {
        return;
    }
    var kategorii = getCategories(vseProekty);
    renderFilterButtons(blokFiltry, kategorii, tekushiyFiltr, smenitFiltr);
    var vidimo = filterByCategory(vseProekty, tekushiyFiltr);
    renderCards(blokKartochki, vidimo);
    animKartochki("#projects-container .project-card");
}
function smenitFiltr(kat) {
    tekushiyFiltr = kat;
    pereRisovat();
}
startSettings();
animZagolovok(document.querySelector(".portfolio-title"));
zagruzit();
