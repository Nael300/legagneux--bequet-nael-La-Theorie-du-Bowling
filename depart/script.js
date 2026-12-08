// Écrire le JavaScript ici.
const bouton = document.querySelector("#theme");
bouton.addEventListener("click", () => document.body.classList.toggle("dark"));

if (themeEnregistre === "dark") {
    document.body.classList.add("dark");
}

bouton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
});