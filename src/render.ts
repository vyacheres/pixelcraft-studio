/* карточки + фильтры */

import type {
    Category,
    CategoryColorMap,
    ImmutableProject,
    ProjectPreview
} from "./types.js";
import type { FilterCategory } from "./filters.js";

var cvetaKategoriy: CategoryColorMap = {
    "Корпоративный сайт": "#3b82f6",
    "Интернет-магазин": "#22c55e",
    "Веб-сервис": "#14b8a6",
    "Мобильное приложение (PWA)": "#a855f7"
};

export function renderCards(el: HTMLElement, list: ReadonlyArray<ImmutableProject>): void {
    // не чистим весь блок, футер прыгает
    var err = el.querySelector(".pf-error");
    if (err) err.remove();
    var load = el.querySelector(".pf-loading");
    if (load) load.remove();
    var emptyMsg = el.querySelector(".pf-empty");
    if (emptyMsg) emptyMsg.remove();

    var cards = el.querySelectorAll<HTMLElement>(".project-card");

    if (!list || list.length < 1) {
        skrytKartochki(el);
        var empty = document.createElement("p");
        empty.className = "pf-empty";
        empty.textContent = "По этому фильтру ничего нет";
        el.appendChild(empty);
        return;
    }

    var i = 0;
    while (i < list.length) {
        if (i < cards.length) {
            obnovitKartochku(cards[i], list[i]);
            cards[i].style.display = "";
        } else {
            el.appendChild(sdelatKartochku(list[i]));
        }
        i++;
    }

    while (i < cards.length) {
        cards[i].style.display = "none";
        i++;
    }
}

function skrytKartochki(el: HTMLElement): void {
    var cards = el.querySelectorAll<HTMLElement>(".project-card");
    for (var n = 0; n < cards.length; n++) {
        cards[n].style.display = "none";
    }
}

function obnovitKartochku(card: HTMLElement, item: ImmutableProject): void {
    var prev: ProjectPreview = { id: item.id, title: item.title };

    var img = card.querySelector<HTMLImageElement>("img");
    if (img) {
        if (img.getAttribute("src") != item.image) img.src = item.image;
        img.alt = prev.title;
    }
    var cat = card.querySelector<HTMLElement>(".project-category");
    if (cat) {
        cat.textContent = item.category;
        cat.style.color = cvetaKategoriy[item.category];
    }
    var title = card.querySelector<HTMLElement>(".project-title");
    if (title) title.textContent = prev.title;
    var desc = card.querySelector<HTMLElement>(".project-desc");
    if (desc) desc.textContent = item.description;

    card.dataset.projectId = String(prev.id);
}

function sdelatKartochku(item: ImmutableProject): HTMLElement {
    var prev: ProjectPreview = { id: item.id, title: item.title };

    var card = document.createElement("div");
    card.className = "project-card";
    card.dataset.projectId = String(prev.id);

    var imgWrap = document.createElement("div");
    imgWrap.className = "project-img-wrapper";
    var img = document.createElement("img");
    img.src = item.image;
    img.alt = prev.title;
    imgWrap.appendChild(img);

    var info = document.createElement("div");
    info.className = "project-info";

    var cat = document.createElement("span");
    cat.className = "project-category";
    cat.textContent = item.category;
    cat.style.color = cvetaKategoriy[item.category];

    var title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = prev.title;

    var desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = item.description;

    var link = document.createElement("a");
    link.href = "contacts.html";
    link.className = "project-link";
    link.textContent = "Смотреть кейс";

    info.appendChild(cat);
    info.appendChild(title);
    info.appendChild(desc);
    info.appendChild(link);

    card.appendChild(imgWrap);
    card.appendChild(info);
    return card;
}

export function renderFilterButtons(
    el: HTMLElement,
    cats: Category[],
    current: FilterCategory,
    onPick: (cat: FilterCategory) => void
): void {
    var knopki = el.querySelectorAll<HTMLButtonElement>(".pf-filter-btn");
    var nuzhno = cats.length + 1;

    if (knopki.length != nuzhno) {
        el.innerHTML = "";
        dobavitKnopku(el, "all", "Все", current, onPick);
        for (var k = 0; k < cats.length; k++) {
            dobavitKnopku(el, cats[k], cats[k], current, onPick);
        }
        return;
    }

    postavitAktiv(knopki[0], "all", current, onPick);
    for (var t = 0; t < cats.length; t++) {
        postavitAktiv(knopki[t + 1], cats[t], current, onPick);
        knopki[t + 1].textContent = cats[t];
    }
}

function postavitAktiv(
    b: HTMLButtonElement,
    val: FilterCategory,
    current: FilterCategory,
    onPick: (cat: FilterCategory) => void
): void {
    b.setAttribute("data-cat", val);
    if (val == current) {
        b.className = "pf-filter-btn is-active";
    } else {
        b.className = "pf-filter-btn";
    }
    b.onclick = function (): void {
        onPick(val);
    };
}

function dobavitKnopku(
    el: HTMLElement,
    val: FilterCategory,
    label: string,
    current: FilterCategory,
    onPick: (cat: FilterCategory) => void
): void {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pf-filter-btn";
    if (val == current) b.className = b.className + " is-active";
    b.textContent = label;
    b.setAttribute("data-cat", val);
    b.addEventListener("click", function (): void {
        onPick(val);
    });
    el.appendChild(b);
}
