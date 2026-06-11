(function () {
    function initIcons() {
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons({
                attrs: {
                    "stroke-width": 2,
                    "aria-hidden": "true"
                }
            });
        }
    }

    function initReveal() {
        var items = document.querySelectorAll(".reveal");
        if (!items.length) {
            return;
        }

        var mobile = window.matchMedia("(max-width: 760px)").matches || window.matchMedia("(pointer: coarse)").matches;
        if (mobile || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
            items.forEach(function (item) {
                item.classList.add("is-visible");
            });
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        items.forEach(function (item) {
            observer.observe(item);
        });
    }

    function initServiceLinks() {
        var select = document.querySelector("#service");
        var links = document.querySelectorAll("[data-service]");
        if (!select || !links.length) {
            return;
        }

        links.forEach(function (link) {
            link.addEventListener("click", function () {
                var service = link.getAttribute("data-service") || "";
                select.value = service;
            });
        });
    }

    function initPhoneInput() {
        var phone = document.querySelector("#phone");
        if (!phone) {
            return;
        }

        phone.addEventListener("input", function () {
            phone.value = phone.value.replace(/[^\d+\-()\s]/g, "").slice(0, 24);
        });
    }

    function initYear() {
        var year = document.querySelector("[data-year]");
        if (year) {
            year.textContent = String(new Date().getFullYear());
        }
    }

    function initMobileCta() {
        var cta = document.querySelector(".mobile-cta");
        if (!cta) {
            return;
        }

        function sync() {
            cta.classList.toggle("is-visible", window.scrollY > 80);
        }

        sync();
        window.addEventListener("scroll", sync, { passive: true });
    }

    function initGlassPointer() {
        var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (!finePointer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        document.querySelectorAll(".btn, .service-card, .info-card, .review-card, .showcase-card, .hero-card, .map-panel, .faq-item").forEach(function (item) {
            item.addEventListener("pointermove", function (event) {
                var rect = item.getBoundingClientRect();
                item.style.setProperty("--mx", ((event.clientX - rect.left) / rect.width * 100).toFixed(2) + "%");
                item.style.setProperty("--my", ((event.clientY - rect.top) / rect.height * 100).toFixed(2) + "%");
            });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        initIcons();
        initReveal();
        initServiceLinks();
        initPhoneInput();
        initYear();
        initMobileCta();
        initGlassPointer();
    });

    window.addEventListener("load", initIcons);
})();

(function () {
    document.addEventListener("DOMContentLoaded", function () {
        document.querySelectorAll("[data-static-form]").forEach(function (form) {
            form.addEventListener("submit", function (event) {
                event.preventDefault();
                var existing = form.querySelector("[data-static-success]");
                if (!existing) {
                    existing = document.createElement("div");
                    existing.className = "form-alert success";
                    existing.setAttribute("role", "status");
                    existing.setAttribute("data-static-success", "");
                    existing.textContent = "Демо-форма на GitHub Pages: для связи позвоните по номеру в шапке сайта.";
                    form.insertBefore(existing, form.firstElementChild);
                }
                existing.hidden = false;
            });
        });
    });
})();
