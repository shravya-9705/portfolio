// Loader
window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        }, 800);

    }, 1200);

});

// Scroll Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

document.querySelectorAll(".hidden").forEach((el) => {
    observer.observe(el);
});
// ================= TYPEWRITER =================

const textParts = [
    "Computer Science Student",
    " • AI Enthusiast",
    " • Full Stack Developer"
];

const typedText = document.getElementById("typed-text");

let currentText = "";
let part = 0;
let char = 0;

function typeNextPart() {

    if (part >= textParts.length) return;

    if (char < textParts[part].length) {

        currentText += textParts[part].charAt(char);

        typedText.textContent = currentText;

        char++;

        setTimeout(typeNextPart, 50);

    } else {

        part++;
        char = 0;

        setTimeout(typeNextPart, 500);

    }

}

window.addEventListener("load", () => {

    setTimeout(typeNextPart, 1800);

});
// ================= CUSTOM CURSOR =================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});
// Active Navigation

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});