// Welcome message
window.onload = function () {
    alert("Welcome to My Portfolio Website!");
};

// Contact form
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Thank you! Your message has been received.");

    form.reset();
});

// Smooth scrolling
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});