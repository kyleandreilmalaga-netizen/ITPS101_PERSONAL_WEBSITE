// =================================
// 1. SAKURA PETAL ANIMATION
// =================================

const petalContainer = document.getElementById("petal-container");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function createPetal() {

    const petal = document.createElement("div");

    petal.classList.add("petal");

    // Random horizontal position
    petal.style.left = Math.random() * 100 + "vw";

    // Random falling speed
    const fallDuration = 6 + Math.random() * 8;

    petal.style.animationDuration =
        fallDuration + "s, " +
        (2 + Math.random() * 3) + "s";

    // Random size
    const size = 8 + Math.random() * 10;

    petal.style.width = size + "px";
    petal.style.height = (size * 1.4) + "px";

    // Random starting delay
    petal.style.animationDelay =
        -(Math.random() * fallDuration) + "s";

    // Add petal to the screen
    petalContainer.appendChild(petal);

    // Remove after falling
    setTimeout(() => {
        petal.remove();
    }, fallDuration * 1000 + 1000);
}


// Create petals only if reduced motion is not enabled
if (!reducedMotion) {

    // Initial petals
    for (let i = 0; i < 22; i++) {
        createPetal();
    }

    // Continuously generate new petals
    setInterval(() => {
        createPetal();
    }, 450);

}


// =================================
// 2. MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});