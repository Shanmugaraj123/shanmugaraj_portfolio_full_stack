// ===============================
// PORTFOLIO JAVASCRIPT
// ===============================

// Sticky Navbar
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.background = "#020617";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.3)";
    }
    else {
        navbar.style.background = "rgba(15,23,42,.95)";
        navbar.style.boxShadow = "none";
    }

});

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ===============================
// Smooth Close Navbar (Mobile)
// ===============================

const navItems = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        if (navbarCollapse.classList.contains("show")) {

            bootstrap.Collapse.getInstance(navbarCollapse).hide();

        }

    });

});

// ===============================
// Fade Animation on Scroll
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".skill-box,.project-card,.edu-box").forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

// ===============================
// Typing Effect
// ===============================

const typingText = [
    "Python Full Stack Developer",
    "Django Developer",
    "Frontend Developer",
    "Backend Developer"
];

let textIndex = 0;
let charIndex = 0;

const heading = document.querySelector(".home h2");

function typeEffect() {

    if (!heading) return;

    heading.innerHTML = typingText[textIndex].substring(0, charIndex);

    charIndex++;

    if (charIndex > typingText[textIndex].length) {

        setTimeout(() => {

            charIndex = 0;

            textIndex++;

            if (textIndex >= typingText.length) {

                textIndex = 0;

            }

        }, 1200);

    }

}

setInterval(typeEffect, 100);

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "25px";
topBtn.style.bottom = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#3b82f6";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "18px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";
topBtn.style.transition = ".3s";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    }
    else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

};

// ===============================
// Contact Form Validation
// ===============================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.border = "2px solid red";

                valid = false;

            }
            else {

                input.style.border = "2px solid #22c55e";

            }

        });

        if (valid) {

            alert("Message sent successfully!");

            form.reset();

            inputs.forEach(input => {

                input.style.border = "";

            });

        }

    });

}

// ===============================
// Console Message
// ===============================

console.log("Portfolio Loaded Successfully 🚀");