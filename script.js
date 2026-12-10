const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");

if (burger && menu) {
    burger.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", menu.classList.toggle("ouverte"));
    });
}

const header = document.querySelector("header");
const btnTheme = document.createElement("button");
btnTheme.id = "theme-toggle";
btnTheme.type = "button";

const sombreActif = localStorage.getItem("themeBowling") === "sombre";
document.body.classList.toggle("mode-sombre", sombreActif);
btnTheme.textContent = sombreActif ? "☀️ Mode clair" : "🌙 Mode sombre";

btnTheme.addEventListener("click", () => {
    const sombre = document.body.classList.toggle("mode-sombre");
    btnTheme.textContent = sombre ? "☀️ Mode clair" : "🌙 Mode sombre";
    localStorage.setItem("themeBowling", sombre ? "sombre" : "clair");
});

if (header) header.appendChild(btnTheme);

document.querySelectorAll("[data-carrousel]").forEach((box) => {
    const ordre = ["Orléans", "River-Lanes", "Firebowl", "France"];
    const slides = [...box.querySelectorAll(".carrousel-slide")]
        .sort((a, b) => ordre.findIndex(m => a.alt.includes(m)) - ordre.findIndex(m => b.alt.includes(m)));
    slides.forEach((s, idx) => { s.parentElement.appendChild(s); s.classList.toggle("is-active", idx === 0); });
    let i = 0;

    const show = (n) => {
        i = (n + slides.length) % slides.length;
        slides.forEach((s, idx) => s.classList.toggle("is-active", idx === i));
    };

    box.querySelector(".carrousel-btn--prev").onclick = () => show(i - 1);
    box.querySelector(".carrousel-btn--next").onclick = () => show(i + 1);
    box.onkeydown = (e) => {
        if (e.key === "ArrowLeft") show(i - 1);
        if (e.key === "ArrowRight") show(i + 1);
    };
});