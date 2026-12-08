const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");

if (burger && menu) {
    burger.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", menu.classList.toggle("ouverte"));
    });
}