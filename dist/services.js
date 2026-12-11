/* услуги в таблице */
import { zagruzitJson, pokazatOshibkuBloka } from "./load-json.js";
import { startSettings } from "./settings.js";
import { animKartochki } from "./anim.js";
var spisokUslug = [];
var sortMode = "name";
function startServices() {
    startSettings();
    var formaEl = document.querySelector("#add-service-form");
    var tabl = document.querySelector("#services-table");
    var teloEl = document.querySelector("#services-tbody");
    var sortBox = document.querySelector("#services-sort");
    var wrapErr = document.querySelector("#services-status");
    if (formaEl == null || teloEl == null) {
        return;
    }
    var formaDobavit = formaEl;
    var teloTablicy = teloEl;
    var poleNazvEl = document.querySelector("#service-title");
    var poleCenaEl = document.querySelector("#service-price");
    var poleSrokEl = document.querySelector("#service-term");
    if (poleNazvEl == null || poleCenaEl == null || poleSrokEl == null) {
        return;
    }
    var poleNazv = poleNazvEl;
    var poleCena = poleCenaEl;
    var poleSrok = poleSrokEl;
    async function zagruzitUslugi() {
        try {
            if (wrapErr)
                wrapErr.innerHTML = "";
            // json иногда кривой — собираем по кускам
            var syroe = await zagruzitJson("data/services.json");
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
        }
        catch (e) {
            console.log("услуги не загрузились", e);
            var kuda = wrapErr ? wrapErr : teloTablicy;
            pokazatOshibkuBloka(kuda, "Не удалось загрузить услуги", function () {
                zagruzitUslugi();
            });
        }
    }
    function otrisovatTablicu() {
        var sorted = sortUslugi(spisokUslug, sortMode);
        teloTablicy.innerHTML = "";
        var i = 0;
        while (i < sorted.length) {
            dobavitStroku(teloTablicy, sorted[i]);
            i++;
        }
    }
    if (sortBox) {
        sortBox.addEventListener("click", function (sob) {
            var t = sob.target;
            var btn = t.closest("[data-sort]");
            if (!btn)
                return;
            var mode = btn.getAttribute("data-sort");
            if (mode == "name" || mode == "price") {
                sortMode = mode;
                otrisovatTablicu();
                animKartochki("#services-tbody tr");
            }
        });
    }
    formaDobavit.addEventListener("submit", function (sob) {
        sob.preventDefault();
        var nazvanie = trimStr(poleNazv.value);
        var stoimost = trimStr(poleCena.value);
        var srok = trimStr(poleSrok.value);
        if (nazvanie.length == 0 || stoimost.length == 0 || srok.length == 0) {
            window.alert("Заполните все поля");
            return;
        }
        var usluga = {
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
    teloTablicy.addEventListener("click", function (sob) {
        var el = sob.target;
        var knopka = el.closest(".delete-service-btn");
        if (!knopka)
            return;
        var stroka = knopka.closest("tr");
        if (!stroka)
            return;
        var id = stroka.dataset.serviceId;
        if (id) {
            var next = [];
            var k = 0;
            while (k < spisokUslug.length) {
                if (spisokUslug[k].id != id)
                    next.push(spisokUslug[k]);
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
function sortUslugi(list, mode) {
    var copy = list.slice(0);
    if (mode == "price") {
        copy.sort(function (a, b) {
            return a.price - b.price;
        });
    }
    else {
        copy.sort(function (a, b) {
            if (a.title < b.title)
                return -1;
            if (a.title > b.title)
                return 1;
            return 0;
        });
    }
    return copy;
}
function dobavitStroku(telo, usluga) {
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
function trimStr(s) {
    var a = 0;
    var b = s.length - 1;
    while (a <= b && s.charAt(a) == " ")
        a++;
    while (b >= a && s.charAt(b) == " ")
        b--;
    if (a > b)
        return "";
    return s.substring(a, b + 1);
}
if (document.readyState == "loading") {
    document.addEventListener("DOMContentLoaded", function () {
        startServices();
    });
}
else {
    startServices();
}
