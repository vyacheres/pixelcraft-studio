/* куки тема/язык */

import type { LangName, ThemeName } from "./types.js";

function dataCherezDni(dni: number): string {
    var d = new Date();
    d.setTime(d.getTime() + dni * 24 * 60 * 60 * 1000);
    return d.toUTCString();
}

export function zapisatKuki(imya: string, znachenie: string, dni: number): void {
    document.cookie =
        imya +
        "=" +
        encodeURIComponent(znachenie) +
        "; expires=" +
        dataCherezDni(dni) +
        "; path=/";
}

export function prochitatKuki(imya: string): string | null {
    var vse = document.cookie.split(";");
    var i = 0;
    while (i < vse.length) {
        var kusok = vse[i].trim();
        if (kusok.indexOf(imya + "=") == 0) {
            return decodeURIComponent(kusok.substring(imya.length + 1));
        }
        i++;
    }
    return null;
}

export function sohranitTemu(tema: ThemeName): void {
    zapisatKuki("pcs_theme", tema, 30);
}

export function sohranitYazyk(lang: LangName): void {
    zapisatKuki("pcs_lang", lang, 30);
}

export function vzyatTemu(): ThemeName {
    var t = prochitatKuki("pcs_theme");
    if (t == "light" || t == "dark") return t;
    return "dark";
}

export function vzyatYazyk(): LangName {
    var l = prochitatKuki("pcs_lang");
    if (l == "ru" || l == "en") return l;
    return "ru";
}
