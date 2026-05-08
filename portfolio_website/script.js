// ================= TYPING ANIMATION =================

const textArray = [
    "Assistant Professor",
    "AI Enthusiast",
    "AWS DevOps Engineer",
    "Machine Learning Developer",
    "Generative AI Learner"
];

let typingText = document.querySelector(".hero-content h3");

let arrayIndex = 0;
let charIndex = 0;

function typeEffect() {

    if (charIndex < textArray[arrayIndex].length) {

        typingText.textContent += textArray[arrayIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }
    else {

        setTimeout(deleteEffect, 1500);

    }
}

function deleteEffect() {

    if (charIndex > 0) {

        typingText.textContent =
            textArray[arrayIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(deleteEffect, 50);

    }
    else {

        arrayIndex++;

        if (arrayIndex >= textArray.length) {
            arrayIndex = 0;
        }

        setTimeout(typeEffect, 500);
    }
}

typeEffect();



// ================= SMOOTH SCROLLING =================

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {

    link.addEventListener('click', function (e) {

        e.preventDefault();

        const targetId = this.getAttribute('href');

        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });

    });

});



// ================= SCROLL ANIMATION =================

const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", revealSection);

function revealSection() {

    const triggerBottom =
        window.innerHeight * 0.8;

    sections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {

            section.classList.add("show");

        }
    });
}

revealSection();



// ================= NAVBAR BACKGROUND EFFECT =================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background = "#020617";

        navbar.style.boxShadow =
            "0 2px 10px rgba(0,0,0,0.5)";

    }
    else {

        navbar.style.background = "#111827";

        navbar.style.boxShadow = "none";
    }

});



// ================= ACTIVE NAVBAR LINK =================

const allSections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    allSections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (pageYOffset >= sectionTop - 200) {

            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {

            link.classList.add("active");
        }

    });

});