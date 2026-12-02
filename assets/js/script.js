
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const dropdowns = document.querySelectorAll(".nav-dropdown");

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    // Mobile dropdown menus
    document.querySelectorAll(".dropdown-toggle").forEach(button => {
        button.addEventListener("click", () => {
            const parent = button.closest(".nav-dropdown");
            const isOpen = parent.classList.toggle("dropdown-open");

            button.setAttribute("aria-expanded", String(isOpen));
        });
    });

    // Close navigation after clicking a link
    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");

            dropdowns.forEach(dropdown => {
                dropdown.classList.remove("dropdown-open");

                const toggle = dropdown.querySelector(".dropdown-toggle");
                if (toggle) {
                    toggle.setAttribute("aria-expanded", "false");
                }
            });

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", event => {
        if (
            window.innerWidth <= 820 &&
            !mainNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            mainNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        }
    });

    // Reset mobile navigation when returning to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) {
            mainNav.classList.remove("open");
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove("dropdown-open");
            });
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });


    // ==========================================
    // APPOINTMENT DATE - PREVENT PAST DATES
    // ==========================================

    const appointmentDate = document.getElementById("appointmentDate");

    if (appointmentDate) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        appointmentDate.min = localDate;
    }


    // ==========================================
    // APPOINTMENT FORM VALIDATION
    // ==========================================

    const appointmentForm = document.getElementById("appointmentForm");
    const formStatus = document.getElementById("formStatus");

    appointmentForm.addEventListener("submit", event => {
        event.preventDefault();

        formStatus.classList.remove("error");

        if (!appointmentForm.checkValidity()) {
            appointmentForm.reportValidity();

            formStatus.textContent =
                "Please complete all required fields correctly.";

            formStatus.classList.add("error");
            return;
        }

        const selectedDate = new Date(
            appointmentDate.value + "T00:00:00"
        );

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            formStatus.textContent =
                "Please select today or a future date.";

            formStatus.classList.add("error");
            appointmentDate.focus();
            return;
        }

        // Demo-only submission. No data is transmitted or stored.
        formStatus.textContent =
            "Thank you! Your demo enquiry has been submitted successfully. This is not a real appointment booking.";

        appointmentForm.reset();

        // Reapply the minimum date after resetting
        const now = new Date();
        const minDate = new Date(
            now.getTime() - now.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        appointmentDate.min = minDate;
    });


    // ==========================================
    // FAQ ACCORDION
    // ==========================================

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        question.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            // Close every FAQ item
            faqItems.forEach(otherItem => {
                otherItem.classList.remove("active");

                const otherQuestion = otherItem.querySelector(".faq-question");
                const otherAnswer = otherItem.querySelector(".faq-answer");

                otherQuestion.setAttribute("aria-expanded", "false");
                otherAnswer.style.maxHeight = null;
            });

            // Open the selected item
            if (!isOpen) {
                item.classList.add("active");
                question.setAttribute("aria-expanded", "true");
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });


    // ==========================================
    // GALLERY LIGHTBOX
    // ==========================================

    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxPlaceholder = document.getElementById("lightboxPlaceholder");

    function openLightbox(item) {
        const caption = item.dataset.gallery || "Pet Care Gallery";
        const sourceImage = item.querySelector("img");

        lightboxCaption.textContent = caption;
        lightboxPlaceholder.replaceChildren();
        if (sourceImage) {
            const enlargedImage = sourceImage.cloneNode();
            enlargedImage.removeAttribute("alt");
            enlargedImage.setAttribute("aria-hidden", "true");
            lightboxPlaceholder.appendChild(enlargedImage);
        }

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");

        lightboxClose.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
    }

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            openLightbox(item);
        });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });


    // ==========================================
    // CLOSE LIGHTBOX WITH ESCAPE
    // ==========================================

    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            lightbox.classList.contains("open")
        ) {
            closeLightbox();
        }
    });


    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================

    const backToTop = document.getElementById("backToTop");

    function updateBackToTop() {
        if (window.scrollY > 450) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }
    }

    window.addEventListener("scroll", updateBackToTop);

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealSelectors = [
        ".section-heading",
        ".service-card",
        ".team-card",
        ".feature-card",
        ".pet-card",
        ".facility-card",
        ".process-step",
        ".tip-card",
        ".testimonial-card",
        ".gallery-item"
    ];

    const revealElements = document.querySelectorAll(
        revealSelectors.join(",")
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, observerInstance) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("revealed");
        });
    }


    // ==========================================
    // SMOOTH SCROLL
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // ==========================================
    // ACTIVE NAVIGATION ON SCROLL
    // ==========================================

    const sections = document.querySelectorAll("main section[id]");
    const homeLink = document.querySelector('.main-nav a[href="#home"]');

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const currentId = entry.target.id;

                        document.querySelectorAll(".main-nav .nav-link").forEach(link => {
                            link.classList.remove("active");
                        });

                        const activeLink = document.querySelector(
                            `.main-nav a[href="#${currentId}"]`
                        );

                        if (activeLink) {
                            activeLink.classList.add("active");
                        } else if (currentId === "home" && homeLink) {
                            homeLink.classList.add("active");
                        }
                    }
                });
            },
            {
                rootMargin: "-30% 0px -60% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

});
