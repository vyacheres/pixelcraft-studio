/* дз форма */
import { startSettings } from "./settings.js";
import { animUspeh } from "./anim.js";
var KEY = "contactForm";
var KEY_DRAFT = "contactDraft";
function startContactForm() {
    startSettings();
    var formaEl = document.querySelector("#contact-form");
    if (formaEl == null) {
        return;
    }
    var forma = formaEl;
    var poleImyaEl = document.querySelector("#name");
    var polePochtaEl = document.querySelector("#email");
    var poleTemaEl = document.querySelector("#topic");
    var poleTextEl = document.querySelector("#message");
    var galochkaEl = document.querySelector("#agree");
    var zelenoeEl = document.querySelector("#form-success");
    if (poleImyaEl == null ||
        polePochtaEl == null ||
        poleTemaEl == null ||
        poleTextEl == null ||
        galochkaEl == null ||
        zelenoeEl == null) {
        return;
    }
    var poleImya = poleImyaEl;
    var polePochta = polePochtaEl;
    var poleTema = poleTemaEl;
    var poleText = poleTextEl;
    var galochka = galochkaEl;
    var zelenoe = zelenoeEl;
    podstavitIzPamyati(poleImya, polePochta, poleTema, poleText, galochka);
    podstavitChernovik(poleImya, polePochta, poleTema, poleText);
    forma.addEventListener("submit", function proverkaIOtpravka(sobytie) {
        sobytie.preventDefault();
        ubratOshibki(forma);
        zelenoe.classList.remove("is-visible");
        zelenoe.textContent = "";
        var vseOk = true;
        var imya = poleImya.value;
        while (imya.length && imya.charAt(0) == " ") {
            imya = imya.substring(1);
        }
        while (imya.length && imya.charAt(imya.length - 1) == " ") {
            imya = imya.substring(0, imya.length - 1);
        }
        if (imya.length < 2) {
            oshibkaPodPolem("name", "Введите имя (минимум 2 символа)");
            vseOk = false;
        }
        var pochta = polePochta.value;
        pochta = pochta.replace(/^\s+/, "");
        pochta = pochta.replace(/\s+$/, "");
        var estSobaka = false;
        var k = 0;
        while (k < pochta.length) {
            if (pochta.charAt(k) == "@") {
                estSobaka = true;
                break;
            }
            k = k + 1;
        }
        if (estSobaka == false || pochta.length < 3) {
            oshibkaPodPolem("email", "Введите корректный email");
            vseOk = false;
        }
        if (poleTema.value == "") {
            oshibkaPodPolem("topic", "Выберите тему сообщения");
            vseOk = false;
        }
        var soobschenie = poleText.value.replace(/^\s+|\s+$/g, "");
        if (soobschenie.length < 10) {
            oshibkaPodPolem("message", "Сообщение должно быть не короче 10 символов");
            vseOk = false;
        }
        if (galochka.checked != true) {
            oshibkaPodPolem("agree", "Нужно согласие на обработку персональных данных");
            vseOk = false;
        }
        if (vseOk != true) {
            return;
        }
        var paket = {
            name: imya,
            email: pochta,
            topic: poleTema.value,
            message: soobschenie,
            agree: true
        };
        localStorage.setItem(KEY, JSON.stringify(paket));
        localStorage.removeItem(KEY_DRAFT);
        forma.reset();
        ubratOshibki(forma);
        zelenoe.textContent = "Заявка отправлена!";
        zelenoe.classList.add("is-visible");
        animUspeh(zelenoe);
    });
    // пока печатает — черновик
    forma.addEventListener("input", function () {
        var draft = {
            name: poleImya.value,
            email: polePochta.value,
            topic: poleTema.value,
            message: poleText.value
        };
        localStorage.setItem(KEY_DRAFT, JSON.stringify(draft));
    });
}
function oshibkaPodPolem(idPolya, tekst) {
    var pole = document.querySelector("#" + idPolya);
    var podpis = document.querySelector("#error-" + idPolya);
    if (pole) {
        pole.classList.add("is-invalid");
    }
    if (podpis) {
        podpis.textContent = tekst;
        podpis.classList.add("is-visible");
    }
    if (idPolya == "agree") {
        var kvadrat = document.querySelector(".custom-checkbox-box");
        if (kvadrat) {
            kvadrat.classList.add("is-invalid-box");
        }
    }
}
function ubratOshibki(forma) {
    var spisok = forma.querySelectorAll(".is-invalid");
    var i = 0;
    while (i < spisok.length) {
        spisok[i].classList.remove("is-invalid");
        i++;
    }
    var msgs = forma.querySelectorAll(".field-error");
    var nomer = 0;
    while (nomer < msgs.length) {
        msgs[nomer].textContent = "";
        msgs[nomer].classList.remove("is-visible");
        nomer++;
    }
    var kvadrat = document.querySelector(".custom-checkbox-box");
    if (kvadrat) {
        kvadrat.classList.remove("is-invalid-box");
    }
}
function podstavitIzPamyati(poleImya, polePochta, poleTema, poleText, galochka) {
    var syroy = localStorage.getItem(KEY);
    if (syroy == null || syroy == "") {
        return;
    }
    var dannye;
    try {
        dannye = JSON.parse(syroy);
    }
    catch (osh) {
        return;
    }
    if (dannye.name)
        poleImya.value = dannye.name;
    if (dannye.email)
        polePochta.value = dannye.email;
    if (dannye.topic)
        poleTema.value = dannye.topic;
    if (dannye.message)
        poleText.value = dannye.message;
    if (dannye.agree)
        galochka.checked = true;
}
function podstavitChernovik(poleImya, polePochta, poleTema, poleText) {
    var syroy = localStorage.getItem(KEY_DRAFT);
    if (!syroy)
        return;
    try {
        var d = JSON.parse(syroy);
        if (d.name)
            poleImya.value = d.name;
        if (d.email)
            polePochta.value = d.email;
        if (d.topic)
            poleTema.value = d.topic;
        if (d.message)
            poleText.value = d.message;
    }
    catch (e) {
        return;
    }
}
if (document.readyState == "loading") {
    document.addEventListener("DOMContentLoaded", function () {
        startContactForm();
    });
}
else {
    startContactForm();
}
