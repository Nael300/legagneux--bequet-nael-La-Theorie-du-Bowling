const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");

if (burger && menu) {
    burger.addEventListener("click", () => {
        const estOuvert = menu.classList.toggle("ouverte");
        burger.setAttribute("aria-expanded", estOuvert);
    });
}