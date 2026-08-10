/* =========================================================
   SAVANA HAIRCARE
   CUSTOM JAVASCRIPT - TANPA BOOTSTRAP
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       NAVBAR
    ===================================================== */

    const navbar = document.querySelector(".navbar");

    if (navbar) {

        function navbarScroll() {

            if (window.scrollY > 20) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }

        }

        window.addEventListener(
            "scroll",
            navbarScroll
        );

        navbarScroll();
    }


    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    const navToggle =
        document.querySelector(".nav-toggle");

    const navMenu =
        document.querySelector(".nav-menu");

    if (navToggle && navMenu) {

        navToggle.addEventListener(
            "click",
            function () {

                navMenu.classList.toggle("open");

                const opened =
                    navMenu.classList.contains("open");

                navToggle.setAttribute(
                    "aria-expanded",
                    opened
                );

                navToggle.innerHTML =
                    opened ? "✕" : "☰";

            }
        );


        /* Tutup menu ketika klik link */

        const navLinks =
            navMenu.querySelectorAll(".nav-link");

        navLinks.forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    navMenu.classList.remove("open");

                    navToggle.innerHTML = "☰";

                    navToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }
            );

        });

    }


    /* =====================================================
       FAQ ACCORDION
    ===================================================== */

    const faqQuestions =
        document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener(
            "click",
            function () {

                const item =
                    question.closest(".faq-item");

                if (!item) return;


                const isOpen =
                    item.classList.contains("open");


                /* Tutup semua */

                document
                    .querySelectorAll(".faq-item")
                    .forEach(function (faq) {

                        faq.classList.remove("open");

                    });


                /* Buka yang dipilih */

                if (!isOpen) {

                    item.classList.add("open");

                }

            }
        );

    });


    /* =====================================================
       PRODUCT FILTER
    ===================================================== */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const productItems =
        document.querySelectorAll(".product-item");


    filterButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const filter =
                    button.getAttribute("data-filter");


                filterButtons.forEach(
                    function (btn) {

                        btn.classList.remove("active");

                    }
                );


                button.classList.add("active");


                productItems.forEach(
                    function (product) {

                        const category =
                            product.getAttribute(
                                "data-category"
                            );


                        if (
                            filter === "all" ||
                            category === filter
                        ) {

                            product.style.display = "";

                        } else {

                            product.style.display =
                                "none";

                        }

                    }
                );

            }
        );

    });


    /* =====================================================
       CATEGORY URL FILTER
       contoh:
       produk.html?kategori=shampoo
    ===================================================== */

    const urlParams =
        new URLSearchParams(
            window.location.search
        );

    const selectedCategory =
        urlParams.get("kategori");


    if (selectedCategory) {

        const selectedButton =
            document.querySelector(
                '[data-filter="' +
                selectedCategory +
                '"]'
            );


        if (selectedButton) {

            selectedButton.click();

        }

    }


    /* =====================================================
       PASSWORD TOGGLE
    ===================================================== */

    const passwordButtons =
        document.querySelectorAll(
            ".password-toggle"
        );


    passwordButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const target =
                        document.getElementById(
                            button.getAttribute(
                                "data-target"
                            )
                        );


                    if (!target) return;


                    if (
                        target.type ===
                        "password"
                    ) {

                        target.type = "text";

                        button.innerHTML =
                            "◉";

                    } else {

                        target.type = "password";

                        button.innerHTML =
                            "◌";

                    }

                }
            );

        }
    );


    /* =====================================================
       TOAST
    ===================================================== */

    window.showToast = function (message) {

        let toast =
            document.querySelector(".toast");


        if (!toast) {

            toast =
                document.createElement("div");

            toast.className = "toast";

            document.body.appendChild(toast);

        }


        toast.textContent = message;

        toast.classList.add("show");


        setTimeout(function () {

            toast.classList.remove("show");

        }, 3000);

    };


    /* =====================================================
       CONTACT FORM
    ===================================================== */

    const contactForm =
        document.getElementById(
            "contactForm"
        );


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                showToast(
                    "Pesan berhasil dikirim dalam mode demo."
                );


                contactForm.reset();

            }
        );

    }


    /* =====================================================
       CUSTOMER LOGIN
    ===================================================== */

    const customerLogin =
        document.getElementById(
            "customerLoginForm"
        );


    if (customerLogin) {

        customerLogin.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                showToast(
                    "Login pelanggan masih dalam mode demo."
                );

            }
        );

    }


    /* =====================================================
       USER LOGIN
    ===================================================== */

    const userLogin =
        document.getElementById(
            "userLoginForm"
        );


    if (userLogin) {

        userLogin.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                showToast(
                    "Login user masih dalam mode demo."
                );

            }
        );

    }


    /* =====================================================
       REGISTER CUSTOMER
    ===================================================== */

    const registerForm =
        document.getElementById(
            "registerForm"
        );


    if (registerForm) {

        registerForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const password =
                    document.getElementById(
                        "registerPassword"
                    );


                const confirmPassword =
                    document.getElementById(
                        "confirmPassword"
                    );


                if (
                    password.value.length < 8
                ) {

                    showToast(
                        "Password minimal 8 karakter."
                    );

                    password.focus();

                    return;

                }


                if (
                    password.value !==
                    confirmPassword.value
                ) {

                    showToast(
                        "Konfirmasi password tidak sama."
                    );

                    confirmPassword.focus();

                    return;

                }


                showToast(
                    "Registrasi berhasil dalam mode demo."
                );


                registerForm.reset();

            }
        );

    }


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    const smoothLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    smoothLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                const targetId =
                    link.getAttribute("href");


                if (
                    targetId === "#" ||
                    targetId === ""
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (target) {

                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    });

});