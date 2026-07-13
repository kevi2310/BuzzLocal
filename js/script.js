/* ==========================================
   BuzzLocal JavaScript
========================================== */

// ============================
// Back To Top Button
// ============================

const topButton = document.getElementById("topBtn");

window.onscroll = function () {

    if (topButton) {

        if (
            document.body.scrollTop > 200 ||
            document.documentElement.scrollTop > 200
        ) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    }

};

function topFunction() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

// ============================
// Contact Form Validation
// ============================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 3) {

            alert("Please enter a valid name.");

            return;

        }

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        if (subject.length < 3) {

            alert("Please enter a subject.");

            return;

        }

        if (message.length < 10) {

            alert("Message should contain at least 10 characters.");

            return;

        }

        alert("Thank you! Your message has been sent.");

        form.reset();

    });

}

// ============================
// Gallery Lightbox
// ============================

function openImage(imageSrc) {

    const lightbox = document.getElementById("lightbox");

    const image = document.getElementById("lightbox-img");

    if (lightbox && image) {

        image.src = imageSrc;

        lightbox.style.display = "flex";

    }

}

function closeImage() {

    const lightbox = document.getElementById("lightbox");

    if (lightbox) {

        lightbox.style.display = "none";

    }

}

// Close when clicking outside image

window.addEventListener("click", function (e) {

    const lightbox = document.getElementById("lightbox");

    if (lightbox && e.target === lightbox) {

        closeImage();

    }

});

// ============================
// Search Filter
// ============================

const pages = [

    { name: "Home", url: "index.html" },
    { name: "Region", url: "region.html" },
    { name: "News", url: "news.html" },
    { name: "Sports", url: "sports.html" },
    { name: "Events", url: "events.html" },
    { name: "Latest", url: "latest.html" },
    { name: "Gallery", url: "gallery.html" },
    { name: "About", url: "about.html" },
    { name: "Contact", url: "contact.html" },
    { name: "Featured Stories", url: "bootstrap.html" }

];

const searchInput = document.getElementById("searchInput");
const suggestions = document.getElementById("suggestions");
const searchBtn = document.getElementById("searchBtn");

if (searchInput && suggestions && searchBtn) {

    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase().trim();

        suggestions.innerHTML = "";

        if (value === "") {

            suggestions.style.display = "none";
            return;

        }

        const results = pages.filter(page =>
            page.name.toLowerCase().includes(value)
        );

        results.forEach(page => {

            const item = document.createElement("div");

            item.textContent = page.name;

            item.onclick = function () {

                window.location.href = page.url;

            };

            suggestions.appendChild(item);

        });

        suggestions.style.display = results.length ? "block" : "none";

    });

    searchBtn.addEventListener("click", function () {

        const value = searchInput.value.toLowerCase().trim();

        const page = pages.find(p =>
            p.name.toLowerCase() === value
        );

        if (page) {

            window.location.href = page.url;

        } else {

            alert("No page found.");

        }

    });

    searchInput.addEventListener("keypress", function (e) {

        if (e.key === "Enter") {

            searchBtn.click();

        }

    });

    document.addEventListener("click", function (e) {

        if (!document.querySelector(".search-container").contains(e.target)) {

            suggestions.style.display = "none";

        }

    });

}

// ============================
// Reveal Animation
// ============================

const revealItems = document.querySelectorAll(
    ".card, .news-section, .table-section, .gallery-item"
);

const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0)";

            }

        });

    },

    {
        threshold: 0.2
    }

);

revealItems.forEach(function (item) {

    item.style.opacity = "0";

    item.style.transform = "translateY(30px)";

    item.style.transition = "all .6s ease";

    observer.observe(item);

});

// ============================
// Sticky Navigation Shadow
// ============================

const nav = document.querySelector("nav");

window.addEventListener("scroll", function () {

    if (nav) {

        if (window.scrollY > 20) {

            nav.style.boxShadow =
                "0 4px 10px rgba(0,0,0,.2)";

        } else {

            nav.style.boxShadow = "none";

        }

    }

});

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");


if(menuToggle && navMenu){

    menuToggle.addEventListener("click", function(){

        navMenu.classList.toggle("show");

    });

}

// ============================
// Current Year
// ============================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

if ("IntersectionObserver" in window) {


const observer = new IntersectionObserver(

function(entries){

entries.forEach(function(entry){

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});


revealItems.forEach(function(item){

observer.observe(item);

});


}