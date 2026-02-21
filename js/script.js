/* =========================
   DARK / LIGHT MODE TOGGLE
========================= */

const toggle = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    if (toggle) {
        toggle.classList.remove("fa-moon");
        toggle.classList.add("fa-sun");
    }
}

if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            toggle.classList.remove("fa-moon");
            toggle.classList.add("fa-sun");
            localStorage.setItem("theme", "light");
        } else {
            toggle.classList.remove("fa-sun");
            toggle.classList.add("fa-moon");
            localStorage.setItem("theme", "dark");
        }
    });
}


/* =========================
   TYPING ANIMATION
========================= */

const typingElement = document.querySelector(".typing");

if (typingElement) {

    const roles = [
        "Data Analyst",
        "Power BI Developer",
        "Machine Learning Enthusiast",
        "Business Intelligence Specialist"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];
        typingElement.textContent = currentRole.substring(0, charIndex);

        if (!isDeleting) {
            charIndex++;

            if (charIndex > currentRole.length) {
                isDeleting = true;
                setTimeout(typeEffect, 1200);
                return;
            }
        } else {
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }

    typeEffect();
}


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* =========================
   SMOOTH NAVBAR SCROLL
========================= */

document.querySelectorAll(".nav-links a").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});