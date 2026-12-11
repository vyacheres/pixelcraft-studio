/* вызовы anime.js */
export function animKartochki(selektor) {
    if (typeof anime != "function")
        return;
    anime({
        targets: selektor,
        opacity: [0, 1],
        translateY: [16, 0],
        delay: function (el, i) {
            return i * 60;
        },
        duration: 420,
        easing: "easeOutCubic"
    });
}
export function animZagolovok(el) {
    if (!el)
        return;
    if (typeof anime != "function")
        return;
    anime({
        targets: el,
        opacity: [0, 1],
        translateX: [-20, 0],
        duration: 500,
        easing: "easeOutQuad"
    });
}
export function animUspeh(el) {
    if (!el)
        return;
    if (typeof anime != "function")
        return;
    anime({
        targets: el,
        scale: [0.92, 1],
        opacity: [0, 1],
        duration: 360,
        easing: "easeOutBack"
    });
}
