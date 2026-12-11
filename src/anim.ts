/* вызовы anime.js */

declare function anime(opts: Record<string, unknown>): unknown;

export function animKartochki(selektor: string): void {
    if (typeof anime != "function") return;
    anime({
        targets: selektor,
        opacity: [0, 1],
        translateY: [16, 0],
        delay: function (el: Element, i: number): number {
            return i * 60;
        },
        duration: 420,
        easing: "easeOutCubic"
    });
}

export function animZagolovok(el: HTMLElement | null): void {
    if (!el) return;
    if (typeof anime != "function") return;
    anime({
        targets: el,
        opacity: [0, 1],
        translateX: [-20, 0],
        duration: 500,
        easing: "easeOutQuad"
    });
}

export function animUspeh(el: HTMLElement | null): void {
    if (!el) return;
    if (typeof anime != "function") return;
    anime({
        targets: el,
        scale: [0.92, 1],
        opacity: [0, 1],
        duration: 360,
        easing: "easeOutBack"
    });
}
