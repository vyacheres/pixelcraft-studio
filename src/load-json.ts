/* fetch json */

export async function zagruzitJson<T>(put: string): Promise<T> {
    var otvet: Response = await fetch(put);

    if (otvet.status < 200 || otvet.status > 299) {
        throw new Error("status " + String(otvet.status));
    }

    var data = (await otvet.json()) as T;
    return data;
}

export function pokazatOshibkuBloka(
    el: HTMLElement,
    tekst: string,
    onRetry: () => void
): void {
    el.innerHTML = "";
    var wrap = document.createElement("div");
    wrap.className = "pf-error";

    var p = document.createElement("p");
    p.textContent = tekst;
    wrap.appendChild(p);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pf-retry-btn";
    btn.textContent = "Обновить";
    btn.addEventListener("click", function (): void {
        onRetry();
    });
    wrap.appendChild(btn);
    el.appendChild(wrap);
}
