/* блог */

import { zagruzitJson, pokazatOshibkuBloka } from "./load-json.js";
import { startSettings } from "./settings.js";
import { animKartochki, animZagolovok } from "./anim.js";
import type { BlogPost } from "./types.js";

async function zagruzitBlog(): Promise<void> {
    var box = document.querySelector<HTMLElement>("#blog-list");
    if (!box) return;

    try {
        var posts = await zagruzitJson<BlogPost[]>("data/blog.json");
        box.innerHTML = "";
        var i = 0;
        while (i < posts.length) {
            box.appendChild(sdelatPost(posts[i]));
            i++;
        }
        animKartochki("#blog-list .blog-card");
    } catch (e) {
        console.log("блог", e);
        pokazatOshibkuBloka(box, "Не удалось загрузить блог", function (): void {
            zagruzitBlog();
        });
    }
}

function sdelatPost(p: BlogPost): HTMLElement {
    var card = document.createElement("div");
    card.className = "blog-card";

    var h = document.createElement("h3");
    h.className = "blog-card-title";
    h.textContent = p.title;

    var d = document.createElement("div");
    d.className = "blog-card-date";
    d.textContent = p.date;

    var t = document.createElement("p");
    t.className = "blog-card-text";
    t.textContent = p.text;

    card.appendChild(h);
    card.appendChild(d);
    card.appendChild(t);
    return card;
}

startSettings();
animZagolovok(document.querySelector<HTMLElement>(".blog-page-title"));
zagruzitBlog();
