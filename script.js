
// ==================================
// SECURITIN - JAVASCRIPT
// ==================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MENU WHEN CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".about-grid, .service-card, .services-header, .vision-content, .contact-grid"
);

revealElements.forEach(element => {

    element.classList.add("reveal");

});


const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.12

});


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// HEADER SCROLL EFFECT

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const company = document.getElementById("company").value.trim();

    const subject = document.getElementById("subject").value;

    const message = document.getElementById("message").value.trim();


    if (!name || !email || !subject || !message) {

        formMessage.textContent =
            "Por favor, completa todos los campos requeridos.";

        return;

    }


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Introduce un correo electrónico válido.";

        return;

    }


    // CURRENTLY A FRONTEND DEMO

    console.log({

        name,
        email,
        company,
        subject,
        message

    });


    formMessage.textContent =
        "¡Gracias! Tu información está lista para ser procesada por SECURITIN.";

    contactForm.reset();

});


// CURRENT YEAR

const copyright = document.querySelector(".footer-bottom span");

if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()} SECURITIN. Todos los derechos reservados.`;

}
