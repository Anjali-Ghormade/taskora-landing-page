const hambergur = document.getElementById("hambergur");
const navLinks = document.querySelector(".nav-links");

hambergur.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});                   