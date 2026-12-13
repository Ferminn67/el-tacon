
/* =========================================
   1. ELEMENTOS DEL DOM
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const currentYear = document.getElementById("current-year");

/* =========================================
   2. MENÚ RESPONSIVE
========================================= */

function toggleMenu() {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );
}

menuToggle.addEventListener("click", toggleMenu);

/* =========================================
   3. CERRAR MENÚ AL NAVEGAR
========================================= */

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Abrir menú");

    });

});

/* =========================================
   4. ACTUALIZAR AÑO AUTOMÁTICAMENTE
========================================= */

currentYear.textContent = new Date().getFullYear();

/* =========================================
   5. CERRAR MENÚ AL VOLVER A ESCRITORIO
========================================= */

window.addEventListener("resize", () => {

    if (window.innerWidth > 650) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Abrir menú");

    }

});
