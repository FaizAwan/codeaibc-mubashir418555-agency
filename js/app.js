/* Mobi Digital Marketing — interactivity */
(function () {
    "use strict";

    /* ----- Loading screen ----- */
    const loader = document.getElementById("loader");

    function hideLoader() {
        if (!loader) return;
        loader.classList.add("hidden");
        document.body.classList.remove("loading");
    }

    if (loader) {
        document.body.classList.add("loading");
        // Hide once the page (fonts/images) has loaded,
        // with a small minimum display time so the animation is visible.
        var minTime = new Promise(function (resolve) {
            setTimeout(resolve, 900);
        });
        var loaded = new Promise(function (resolve) {
            if (document.readyState === "complete") resolve();
            else window.addEventListener("load", resolve, { once: true });
        });
        Promise.all([minTime, loaded]).then(hideLoader);
        // Safety net: never keep the user waiting more than 4 seconds
        setTimeout(hideLoader, 4000);
    }

    /* ----- Mobile menu toggle ----- */
    const navToggle = document.querySelector(".nav-toggle");
    const navList = document.querySelector(".nav-list");

    if (navToggle && navList) {
        navToggle.addEventListener("click", function () {
            const open = navList.classList.toggle("open");
            navToggle.setAttribute("aria-expanded", open ? "true" : "false");
        });

        // Close menu when a link is clicked
        navList.addEventListener("click", function (e) {
            if (e.target.tagName === "A") {
                navList.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    /* ----- Contact form validation ----- */
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");

    function setError(id, message) {
        const el = document.getElementById(id);
        if (el) el.textContent = message || "";
    }

    function validateField(input) {
        const value = input.value.trim();
        const errorId = input.id + "Error";
        let message = "";

        if (input.id === "name" && value.length < 2) {
            message = "Name kam se kam 2 characters ka hona chahiye.";
        }
        if (input.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            message = "Valid email address enter karein.";
        }
        if (input.id === "phone" && !/^[0-9+\s-]{10,15}$/.test(value)) {
            message = "Valid WhatsApp number enter karein (10–15 digits).";
        }
        if (input.id === "message" && value.length < 10) {
            message = "Message kam se kam 10 characters ka likhein.";
        }

        setError(errorId, message);
        input.setAttribute("aria-invalid", message ? "true" : "false");
        return !message;
    }

    if (form && status) {
        form.querySelectorAll("input, textarea").forEach(function (input) {
            input.addEventListener("blur", function () { validateField(input); });
            input.addEventListener("input", function () {
                if (input.getAttribute("aria-invalid") === "true") validateField(input);
            });
        });

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            const fields = form.querySelectorAll("input, textarea");
            let allValid = true;
            fields.forEach(function (input) {
                if (!validateField(input)) allValid = false;
            });

            if (!allValid) {
                status.textContent = "Form mein kuch fields theek karein.";
                status.className = "form-status error";
                return;
            }

            // Simulated submit (static site): show success and offer WhatsApp
            const name = document.getElementById("name").value.trim();
            status.textContent = "Shukriya " + name + "! Aapka message receive ho gaya — hum jaldi contact karenge.";
            status.className = "form-status success";
            form.reset();
        });
    }

    /* ----- Scroll reveal for cards ----- */
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealTargets = document.querySelectorAll(".card, .portfolio-item, .faq-list details");

    if (reduceMotion) {
        // Respect user preference: show everything immediately
        revealTargets.forEach(function (el) { el.classList.add("revealed"); });
    } else if ("IntersectionObserver" in window && revealTargets.length) {
        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealTargets.forEach(function (el) { io.observe(el); });
    } else {
        revealTargets.forEach(function (el) { el.classList.add("revealed"); });
    }
})();