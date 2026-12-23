
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. INITIALIZE LUCIDE ICONS
    ===================================== */

    function initializeIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    initializeIcons();


    /* =====================================
       2. ACCESSIBILITY & PAGE INITIALIZATION
    ===================================== */

    document.body.classList.add("js-enabled");


    /* =====================================
       3. SCROLL REVEAL ANIMATIONS
    ===================================== */

    const revealElements = document.querySelectorAll(`
        .section-heading,
        .about-text,
        .info-card,
        .skill-card,
        .project-card,
        .education-card,
        .contact-content
    `);

    revealElements.forEach((element, index) => {

        element.setAttribute("data-reveal", "up");

        if (
            element.classList.contains("info-card") ||
            element.classList.contains("skill-card") ||
            element.classList.contains("project-card") ||
            element.classList.contains("education-card")
        ) {
            element.style.transitionDelay =
                `${(index % 4) * 100}ms`;
        }

    });

    if (
        "IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                    } else {
                        entry.target.classList.remove("revealed");
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

    }


    /* =====================================
       4. NAVBAR SCROLL EFFECT
    ===================================== */

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    }

    updateNavbar();

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });


    /* =====================================
       5. ACTIVE NAVIGATION LINK
    ===================================== */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const currentId = entry.target.id;

                    navLinks.forEach(link => {

                        const linkTarget = link.getAttribute("href");

                        const isActive =
                            linkTarget === `#${currentId}`;

                        link.classList.toggle("active", isActive);

                        if (isActive) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }

                    });

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    /* =====================================
       6. SMOOTH SCROLLING
    ===================================== */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            let target;

            try {
                target = document.querySelector(targetId);
            } catch {
                return;
            }

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reduceMotion.matches ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    /* =====================================
       7. BACK TO TOP BUTTON
    ===================================== */

    const backToTop = document.querySelector(".back-to-top");

    function updateBackToTop() {

        if (!backToTop) return;

        const isVisible = window.scrollY > 450;

        backToTop.classList.toggle("visible", isVisible);

        backToTop.setAttribute(
            "aria-hidden",
            String(!isVisible)
        );

    }

    updateBackToTop();

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: reduceMotion.matches ? "auto" : "smooth"
            });

        });

    }


    /* =====================================
       8. SKILL TAG INTERACTIONS
    ===================================== */

    const skillTags = document.querySelectorAll(".skill-tags span");

    skillTags.forEach(tag => {

        tag.setAttribute("tabindex", "0");

        tag.addEventListener("mouseenter", () => {
            tag.style.cursor = "default";
        });

    });


    /* =====================================
       9. PROJECT CARD POINTER EFFECT
    ===================================== */

    const projectCards = document.querySelectorAll(".project-card");

    const supportsHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (supportsHover.matches) {

        projectCards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);

            });

            card.addEventListener("mouseleave", () => {

                card.style.removeProperty("--mouse-x");
                card.style.removeProperty("--mouse-y");

            });

        });

    }


    /* =====================================
       10. BUTTON CLICK FEEDBACK
    ===================================== */

    const interactiveButtons = document.querySelectorAll(
        ".primary-btn, .secondary-btn, .nav-button"
    );

    interactiveButtons.forEach(button => {

        button.addEventListener("pointerdown", () => {
            button.classList.add("button-pressed");
        });

        ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(eventName => {

            button.addEventListener(eventName, () => {
                button.classList.remove("button-pressed");
            });

        });

    });


    /* =====================================
       11. PROFILE IMAGE FALLBACK
    ===================================== */

    const profileImage = document.querySelector(".image-frame img");

    if (profileImage) {

        profileImage.addEventListener("error", () => {

            console.warn(
                "Profile image not found. Check images/profile.jpeg."
            );

            profileImage.alt = "Profile image unavailable";

        });

    }


    /* =====================================
       12. RESUME DOWNLOAD CHECK
    ===================================== */

    const resumeLinks = document.querySelectorAll(
        'a[download][href$=".pdf"]'
    );

    resumeLinks.forEach(link => {

        link.addEventListener("click", () => {

            console.log(
                "Resume download requested. Check that the PDF file exists."
            );

        });

    });


    /* =====================================
       13. EMAIL LINK HANDLING
    ===================================== */

    const emailLinks = document.querySelectorAll(
        'a[href^="mailto:"], a[href*="mail.google.com/mail/?view=cm"]'
    );

    emailLinks.forEach(link => {

        link.addEventListener("click", () => {

            console.log(
                "Opening email contact link..."
            );

        });

    });


    /* =====================================
       14. EXTERNAL LINK SECURITY
    ===================================== */

    const externalLinks = document.querySelectorAll(
        'a[target="_blank"]'
    );

    externalLinks.forEach(link => {

        link.setAttribute("rel", "noopener noreferrer");

    });


    /* =====================================
       15. PAGE READY
    ===================================== */

    document.body.classList.add("page-ready");

    console.log("Sravya's portfolio initialized successfully.");

});
