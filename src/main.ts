import { zagruzitJson, pokazatOshibkuBloka } from "./load-json.js";
import { renderCards, renderFilterButtons } from "./render.js";
import { getCategories, filterByCategory, type FilterCategory } from "./filters.js";
import { animKartochki, animZagolovok } from "./anim.js";
import { startSettings } from "./settings.js";
import type { ImmutableProject, Project } from "./types.js";

var vseProekty: ImmutableProject[] = [];
var tekushiyFiltr: FilterCategory = "all";

var blokFiltry = document.querySelector<HTMLElement>("#portfolio-filters");
var blokKartochki = document.querySelector<HTMLElement>("#projects-container");

async function zagruzit(): Promise<void> {
    if (blokKartochki == null) {
        return;
    }

    try {
        var spisok = await zagruzitJson<Project[]>("data/portfolio.json");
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
    } catch (e) {
        console.log("не загрузилось", e);
        if (blokFiltry) blokFiltry.innerHTML = "";
        pokazatOshibkuBloka(
            blokKartochki,
            "Не удалось загрузить портфолио. Проверьте сервер и json.",
            function (): void {
                zagruzit();
            }
        );
    }
}

function pereRisovat(): void {
    if (blokFiltry == null || blokKartochki == null) {
        return;
    }
    var kategorii = getCategories(vseProekty);
    renderFilterButtons(blokFiltry, kategorii, tekushiyFiltr, smenitFiltr);

    var vidimo = filterByCategory(vseProekty, tekushiyFiltr);
    renderCards(blokKartochki, vidimo);
    animKartochki("#projects-container .project-card");
}

function smenitFiltr(kat: FilterCategory): void {
    tekushiyFiltr = kat;
    pereRisovat();
}

startSettings();
animZagolovok(document.querySelector<HTMLElement>(".portfolio-title"));
zagruzit();
