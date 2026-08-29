// =========================================
// THEME TOGGLE
// =========================================

const themeToggle = document.getElementById("themeToggle");

const icon = themeToggle.querySelector("i");


// Check saved theme

const savedTheme = localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

    icon.classList.remove("fa-moon");

    icon.classList.add("fa-sun");

}


// Toggle theme

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");


    const isDark =
        document.body.classList.contains("dark");


    if (isDark) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

        localStorage.setItem("theme", "dark");

    } else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

        localStorage.setItem("theme", "light");

    }

});


// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

const cards = document.querySelectorAll(
    ".glass, .section-title, .section-label"
);


const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.1
    }

);


cards.forEach(function (card) {

    card.classList.add("reveal");

    observer.observe(card);

});


// =========================================
// ACTIVE NAVIGATION
// =========================================

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".navbar nav a");


window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


// =========================================
// RESUME BUTTON
// =========================================

const resumeLinks =
    document.querySelectorAll(
        'a[href="resume.pdf"]'
    );


resumeLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        console.log("Opening resume...");

    });

});