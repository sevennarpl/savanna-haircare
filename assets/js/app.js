/* =========================================================
   SAVANNA HAIRCARE
   Global JavaScript
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ===============================
       MOBILE NAVIGATION
       =============================== */

    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", function () {
            navMenu.classList.toggle("show");
        });

        document.querySelectorAll(".nav-menu a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("show");
            });
        });
    }

    /* ===============================
       FAQ ACCORDION
       =============================== */

    document.querySelectorAll(".faq-question").forEach(function (question) {
        question.addEventListener("click", function () {
            const item = this.parentElement;

            document.querySelectorAll(".faq-item").forEach(function (faq) {
                if (faq !== item) {
                    faq.classList.remove("active");
                }
            });

            item.classList.toggle("active");
        });
    });

    /* ===============================
       PRODUCT FILTER
       =============================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const products = document.querySelectorAll(".product-item");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            const filter = this.dataset.filter;

            products.forEach(function (product) {
                if (filter === "all" || product.dataset.category === filter) {
                    product.style.display = "";
                } else {
                    product.style.display = "none";
                }
            });
        });
    });

    /* ===============================
       SIMPLE FORM DEMO
       =============================== */

    document.querySelectorAll(".demo-form").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            showToast("Form berhasil dikirim. Fitur database akan diaktifkan pada tahap backend.");

            form.reset();
        });
    });

    /* ===============================
       TOAST
       =============================== */

    window.showToast = function (message) {
        let toast = document.querySelector(".toast");

        if (!toast) {
            toast = document.createElement("div");
            toast.className = "toast";
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.classList.add("show");

        setTimeout(function () {
            toast.classList.remove("show");
        }, 3000);
    };

    /* ===============================
       ACTIVE NAVBAR
       =============================== */

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-menu a").forEach(function (link) {
        const linkPage = link.getAttribute("href").split("/").pop();

        if (
            linkPage === currentPage ||
            (currentPage === "" && linkPage === "index.html")
        ) {
            link.classList.add("active");
        }
    });

});