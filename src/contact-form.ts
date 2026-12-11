/* дз форма */

import type { FeedbackDraft, FeedbackForm } from "./types.js";
import { startSettings } from "./settings.js";
import { animUspeh } from "./anim.js";

var KEY = "contactForm";
var KEY_DRAFT = "contactDraft";

function startContactForm(): void {
    startSettings();

    var formaEl = document.querySelector<HTMLFormElement>("#contact-form");
    if (formaEl == null) {
        return;
    }
    var forma: HTMLFormElement = formaEl;

    var poleImyaEl = document.querySelector<HTMLInputElement>("#name");
    var polePochtaEl = document.querySelector<HTMLInputElement>("#email");
    var poleTemaEl = document.querySelector<HTMLSelectElement>("#topic");
    var poleTextEl = document.querySelector<HTMLTextAreaElement>("#message");
    var galochkaEl = document.querySelector<HTMLInputElement>("#agree");
    var zelenoeEl = document.querySelector<HTMLElement>("#form-success");

    if (
        poleImyaEl == null ||
        polePochtaEl == null ||
        poleTemaEl == null ||
        poleTextEl == null ||
        galochkaEl == null ||
        zelenoeEl == null
    ) {
        return;
    }

    var poleImya: HTMLInputElement = poleImyaEl;
    var polePochta: HTMLInputElement = polePochtaEl;
    var poleTema: HTMLSelectElement = poleTemaEl;
    var poleText: HTMLTextAreaElement = poleTextEl;
    var galochka: HTMLInputElement = galochkaEl;
    var zelenoe: HTMLElement = zelenoeEl;

    podstavitIzPamyati(poleImya, polePochta, poleTema, poleText, galochka);
    podstavitChernovik(poleImya, polePochta, poleTema, poleText);

    forma.addEventListener("submit", function proverkaIOtpravka(sobytie: SubmitEvent): void {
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

        var paket: FeedbackForm = {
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
    forma.addEventListener("input", function (): void {
        var draft: FeedbackDraft = {
            name: poleImya.value,
            email: polePochta.value,
            topic: poleTema.value,
            message: poleText.value
        };
        localStorage.setItem(KEY_DRAFT, JSON.stringify(draft));
    });
}

function oshibkaPodPolem(idPolya: string, tekst: string): void {
    var pole = document.querySelector<HTMLElement>("#" + idPolya);
    var podpis = document.querySelector<HTMLElement>("#error-" + idPolya);

    if (pole) {
        pole.classList.add("is-invalid");
    }
    if (podpis) {
        podpis.textContent = tekst;
        podpis.classList.add("is-visible");
    }
    if (idPolya == "agree") {
        var kvadrat = document.querySelector<HTMLElement>(".custom-checkbox-box");
        if (kvadrat) {
            kvadrat.classList.add("is-invalid-box");
        }
    }
}

function ubratOshibki(forma: HTMLFormElement): void {
    var spisok = forma.querySelectorAll<HTMLElement>(".is-invalid");
    var i = 0;
    while (i < spisok.length) {
        spisok[i].classList.remove("is-invalid");
        i++;
    }

    var msgs = forma.querySelectorAll<HTMLElement>(".field-error");
    var nomer = 0;
    while (nomer < msgs.length) {
        msgs[nomer].textContent = "";
        msgs[nomer].classList.remove("is-visible");
        nomer++;
    }

    var kvadrat = document.querySelector<HTMLElement>(".custom-checkbox-box");
    if (kvadrat) {
        kvadrat.classList.remove("is-invalid-box");
    }
}

function podstavitIzPamyati(
    poleImya: HTMLInputElement,
    polePochta: HTMLInputElement,
    poleTema: HTMLSelectElement,
    poleText: HTMLTextAreaElement,
    galochka: HTMLInputElement
): void {
    var syroy = localStorage.getItem(KEY);
    if (syroy == null || syroy == "") {
        return;
    }

    var dannye: Partial<FeedbackForm>;
    try {
        dannye = JSON.parse(syroy) as Partial<FeedbackForm>;
    } catch (osh) {
        return;
    }

    if (dannye.name) poleImya.value = dannye.name;
    if (dannye.email) polePochta.value = dannye.email;
    if (dannye.topic) poleTema.value = dannye.topic;
    if (dannye.message) poleText.value = dannye.message;
    if (dannye.agree) galochka.checked = true;
}

function podstavitChernovik(
    poleImya: HTMLInputElement,
    polePochta: HTMLInputElement,
    poleTema: HTMLSelectElement,
    poleText: HTMLTextAreaElement
): void {
    var syroy = localStorage.getItem(KEY_DRAFT);
    if (!syroy) return;

    try {
        var d = JSON.parse(syroy) as FeedbackDraft;
        if (d.name) poleImya.value = d.name;
        if (d.email) polePochta.value = d.email;
        if (d.topic) poleTema.value = d.topic;
        if (d.message) poleText.value = d.message;
    } catch (e) {
        return;
    }
}

if (document.readyState == "loading") {
    document.addEventListener("DOMContentLoaded", function (): void {
        startContactForm();
    });
} else {
    startContactForm();
}
