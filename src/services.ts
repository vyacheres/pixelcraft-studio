/* услуги в таблице */

import { zagruzitJson, pokazatOshibkuBloka } from "./load-json.js";
import { startSettings } from "./settings.js";
import { animKartochki } from "./anim.js";
import type { Service, ServiceUpdate, SortMode } from "./types.js";

var spisokUslug: Service[] = [];
var sortMode: SortMode = "name";

function startServices(): void {
    startSettings();

    var formaEl = document.querySelector<HTMLFormElement>("#add-service-form");
    var tabl = document.querySelector<HTMLTableElement>("#services-table");
    var teloEl = document.querySelector<HTMLTableSectionElement>("#services-tbody");
    var sortBox = document.querySelector<HTMLElement>("#services-sort");
    var wrapErr = document.querySelector<HTMLElement>("#services-status");

    if (formaEl == null || teloEl == null) {
        return;
    }

    var formaDobavit: HTMLFormElement = formaEl;
    var teloTablicy: HTMLTableSectionElement = teloEl;

    var poleNazvEl = document.querySelector<HTMLInputElement>("#service-title");
    var poleCenaEl = document.querySelector<HTMLInputElement>("#service-price");
    var poleSrokEl = document.querySelector<HTMLInputElement>("#service-term");

    if (poleNazvEl == null || poleCenaEl == null || poleSrokEl == null) {
        return;
    }

    var poleNazv: HTMLInputElement = poleNazvEl;
    var poleCena: HTMLInputElement = poleCenaEl;
    var poleSrok: HTMLInputElement = poleSrokEl;

    async function zagruzitUslugi(): Promise<void> {
        try {
            if (wrapErr) wrapErr.innerHTML = "";
            // json иногда кривой — собираем по кускам
            var syroe = await zagruzitJson<ServiceUpdate[]>("data/services.json");
            spisokUslug = [];
            var i = 0;
            while (i < syroe.length) {
                var kusok = syroe[i];
                if (kusok && kusok.title) {
                    spisokUslug.push({
                        id: kusok.id ? kusok.id : "s-" + String(i + 1),
                        title: kusok.title,
                        price: kusok.price != null ? kusok.price : 0,
                        term: kusok.term ? kusok.term : ""
                    });
                }
                i++;
            }
            otrisovatTablicu();
            animKartochki("#services-tbody tr");
        } catch (e) {
            console.log("услуги не загрузились", e);
            var kuda = wrapErr ? wrapErr : teloTablicy;
            pokazatOshibkuBloka(kuda, "Не удалось загрузить услуги", function (): void {
                zagruzitUslugi();
            });
        }
    }

    function otrisovatTablicu(): void {
        var sorted = sortUslugi(spisokUslug, sortMode);
        teloTablicy.innerHTML = "";
        var i = 0;
        while (i < sorted.length) {
            dobavitStroku(teloTablicy, sorted[i]);
            i++;
        }
    }

    if (sortBox) {
        sortBox.addEventListener("click", function (sob: MouseEvent): void {
            var t = sob.target as HTMLElement;
            var btn = t.closest<HTMLButtonElement>("[data-sort]");
            if (!btn) return;
            var mode = btn.getAttribute("data-sort");
            if (mode == "name" || mode == "price") {
                sortMode = mode;
                otrisovatTablicu();
                animKartochki("#services-tbody tr");
            }
        });
    }

    formaDobavit.addEventListener("submit", function (sob: SubmitEvent): void {
        sob.preventDefault();

        var nazvanie = trimStr(poleNazv.value);
        var stoimost = trimStr(poleCena.value);
        var srok = trimStr(poleSrok.value);

        if (nazvanie.length == 0 || stoimost.length == 0 || srok.length == 0) {
            window.alert("Заполните все поля");
            return;
        }

        var usluga: Service = {
            id: "u-" + String(Date.now()),
            title: nazvanie,
            price: Number(stoimost),
            term: srok
        };
        if (!(usluga.price > 0)) {
            usluga.price = 0;
        }

        spisokUslug.push(usluga);
        otrisovatTablicu();
        formaDobavit.reset();
    });

    teloTablicy.addEventListener("click", function (sob: MouseEvent): void {
        var el = sob.target as HTMLElement;
        var knopka = el.closest<HTMLButtonElement>(".delete-service-btn");
        if (!knopka) return;

        var stroka = knopka.closest<HTMLTableRowElement>("tr");
        if (!stroka) return;
        var id = stroka.dataset.serviceId;
        if (id) {
            var next: Service[] = [];
            var k = 0;
            while (k < spisokUslug.length) {
                if (spisokUslug[k].id != id) next.push(spisokUslug[k]);
                k++;
            }
            spisokUslug = next;
        }
        otrisovatTablicu();
    });

    if (tabl) {
        tabl.classList.add("services-table");
    }

    zagruzitUslugi();
}

function sortUslugi(list: Service[], mode: SortMode): Service[] {
    var copy = list.slice(0);
    if (mode == "price") {
        copy.sort(function (a: Service, b: Service): number {
            return a.price - b.price;
        });
    } else {
        copy.sort(function (a: Service, b: Service): number {
            if (a.title < b.title) return -1;
            if (a.title > b.title) return 1;
            return 0;
        });
    }
    return copy;
}

function dobavitStroku(telo: HTMLTableSectionElement, usluga: Service): HTMLTableRowElement {
    var novaya = document.createElement("tr");
    novaya.dataset.serviceId = usluga.id;

    var c1 = document.createElement("td");
    var c2 = document.createElement("td");
    var c3 = document.createElement("td");
    var c4 = document.createElement("td");

    c1.appendChild(document.createTextNode(usluga.title));
    c2.appendChild(document.createTextNode(String(usluga.price) + " ₽"));
    c3.appendChild(document.createTextNode(usluga.term));

    var knopka = document.createElement("button");
    knopka.setAttribute("type", "button");
    knopka.className = "delete-service-btn";
    knopka.appendChild(document.createTextNode("Удалить"));
    c4.appendChild(knopka);

    novaya.appendChild(c1);
    novaya.appendChild(c2);
    novaya.appendChild(c3);
    novaya.appendChild(c4);

    telo.appendChild(novaya);
    return novaya;
}

function trimStr(s: string): string {
    var a = 0;
    var b = s.length - 1;
    while (a <= b && s.charAt(a) == " ") a++;
    while (b >= a && s.charAt(b) == " ") b--;
    if (a > b) return "";
    return s.substring(a, b + 1);
}

if (document.readyState == "loading") {
    document.addEventListener("DOMContentLoaded", function (): void {
        startServices();
    });
} else {
    startServices();
}
