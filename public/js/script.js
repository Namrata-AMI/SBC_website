
document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       00 — CONFIGURATION
    ========================================= */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    const hasGSAP = typeof window.gsap !== "undefined";
    const hasScrollTrigger =
        hasGSAP && typeof window.ScrollTrigger !== "undefined";

    const header = document.querySelector(".site-header");
    const footer = document.querySelector(".footer");
    const hero = document.querySelector(".hero-showcase");

    if (hasScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    if (hasGSAP) {
        gsap.defaults({
            ease: "power3.out"
        });
    }


    /* =========================================
       01 — LUXURY NAVBAR
    ========================================= */

    if (header) {

        const updateHeader = () => {
            header.classList.toggle(
                "scrolled",
                window.scrollY > 45
            );
        };

        updateHeader();

        window.addEventListener("scroll", updateHeader, {
            passive: true
        });

    }


    /* =========================================
       02 — SMOOTH ANCHOR NAVIGATION
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            let target;

            try {
                target = document.querySelector(href);
            } catch {
                return;
            }

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    /* =========================================
       03 — IMAGE ERROR HANDLING
    ========================================= */

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            img.classList.add("image-error");

            console.warn(
                "Image failed to load:",
                img.currentSrc || img.src
            );

        });

    });


    /* =========================================
       04 — CUSTOM CURSOR
    ========================================= */

    if (canHover && !reduceMotion) {

        const cursor = document.createElement("div");

        cursor.className = "sbc-cursor";

        document.body.appendChild(cursor);

        let mouseX = 0;
        let mouseY = 0;

        let currentX = 0;
        let currentY = 0;

        let animationFrame;

        document.addEventListener("pointermove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursor.style.opacity = "1";

        });

        document.addEventListener("pointerover", event => {

            cursor.classList.toggle(
                "active",
                Boolean(
                    event.target.closest(
                        "a, button, .cake-card"
                    )
                )
            );

        });

        document.addEventListener("pointerleave", () => {
            cursor.style.opacity = "0";
        });

        document.addEventListener("pointerenter", () => {
            cursor.style.opacity = "1";
        });

        function animateCursor() {

            currentX += (mouseX - currentX) * 0.35;
            currentY += (mouseY - currentY) * 0.35;

            cursor.style.transform =
                `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

            animationFrame = requestAnimationFrame(animateCursor);

        }

        animateCursor();

    }


    /* =========================================
       05 — STOP ANIMATIONS IF NOT AVAILABLE
    ========================================= */

    if (reduceMotion || !hasGSAP) {

        if (hasScrollTrigger) {
            ScrollTrigger.refresh();
        }

        return;

    }


    /* =========================================
       06 — HERO CINEMATIC ENTRANCE
    ========================================= */

    if (hero) {

        const heroVideo = hero.querySelector(".hero-bg-video");
        const heroTop = hero.querySelector(".hero-top");
        const eyebrow = hero.querySelector(".hero-eyebrow");

        const titleLines = hero.querySelectorAll(
            ".brand-line"
        );

        const title = hero.querySelector(
            ".hero-content h1"
        );

        const description = hero.querySelector(
            ".hero-content p, .hero-description"
        );

        const button = hero.querySelector(".hero-button");
        const bottom = hero.querySelector(".hero-bottom");

        const timeline = gsap.timeline({
            defaults: {
                ease: "power4.out"
            }
        });

        if (heroVideo) {

            gsap.fromTo(
                heroVideo,
                {
                    scale: 1.12,
                    opacity: 0.65
                },
                {
                    scale: 1,
                    opacity: 1,
                    duration: 2.2,
                    ease: "power2.out"
                }
            );

        }

        if (heroTop) {

            timeline.from(heroTop, {
                y: 18,
                opacity: 0,
                duration: 0.9
            }, 0.2);

        }

        if (eyebrow) {

            timeline.from(eyebrow, {
                y: 25,
                opacity: 0,
                filter: "blur(6px)",
                duration: 0.9
            }, 0.3);

        }

        if (titleLines.length) {

            timeline.from(titleLines, {
                yPercent: 110,
                rotateX: -35,
                opacity: 0,
                stagger: 0.16,
                duration: 1.3,
                transformOrigin: "50% 100%"
            }, 0.45);

        } else if (title) {

            timeline.from(title, {
                y: 55,
                opacity: 0,
                filter: "blur(8px)",
                duration: 1.2
            }, 0.45);

        }

        if (description) {

            timeline.from(description, {
                y: 25,
                opacity: 0,
                duration: 0.9
            }, 0.85);

        }

        if (button) {

            timeline.from(button, {
                y: 20,
                opacity: 0,
                duration: 0.8
            }, 1);

        }

        if (bottom) {

            timeline.from(bottom, {
                y: 15,
                opacity: 0,
                duration: 0.8
            }, 1.1);

        }

        if (heroVideo && hasScrollTrigger) {

            gsap.to(heroVideo, {
                yPercent: 8,
                ease: "none",
                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                }
            });

        }

    }


    /* =========================================
       07 — INTRODUCTION REVEAL
    ========================================= */

    const intro = document.querySelector(
        ".introduction"
    );

    if (intro) {

        const labels = intro.querySelectorAll(
            ".section-number, .intro-mark"
        );

        const heading = intro.querySelector(
            ".intro-title"
        );

        const paragraph = intro.querySelector(
            ".intro-side p"
        );

        const signature = intro.querySelector(
            ".intro-signature"
        );

        const timeline = gsap.timeline({
            scrollTrigger: hasScrollTrigger ? {
                trigger: intro,
                start: "top 75%",
                once: true
            } : undefined
        });

        if (labels.length) {

            timeline.from(labels, {
                y: 18,
                opacity: 0,
                stagger: 0.12,
                duration: 0.75
            });

        }

        if (heading) {

            timeline.from(heading, {
                y: 55,
                opacity: 0,
                filter: "blur(8px)",
                duration: 1.2
            }, "-=0.25");

        }

        if (paragraph) {

            timeline.from(paragraph, {
                x: 30,
                opacity: 0,
                duration: 1
            }, "-=0.55");

        }

        if (signature) {

            timeline.from(signature, {
                y: 18,
                opacity: 0,
                duration: 0.8
            }, "-=0.45");

        }

    }


    /* =========================================
       08 — EDITORIAL SECTION REVEALS
    ========================================= */

    const revealSelectors = [
        ".collection-heading",
        ".feature-copy",
        ".editorial-pause",
        ".craft-copy",
        ".contact"
    ];

    revealSelectors.forEach(selector => {

        document.querySelectorAll(selector).forEach(element => {

            if (hasScrollTrigger) {

                gsap.from(element, {
                    y: 45,
                    opacity: 0,
                    duration: 1.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 86%",
                        once: true
                    }
                });

            } else {

                gsap.from(element, {
                    y: 30,
                    opacity: 0,
                    duration: 1
                });

            }

        });

    });


    /* =========================================
       09 — EDITORIAL HEADING REVEALS
    ========================================= */

    const headings = document.querySelectorAll(`
        .collection-heading h2,
        .feature-copy h2,
        .editorial-pause h2,
        .craft-copy h2,
        .contact h2
    `);

    headings.forEach(heading => {

        if (hasScrollTrigger) {

            gsap.from(heading, {
                y: 45,
                opacity: 0,
                filter: "blur(6px)",
                duration: 1.15,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: heading,
                    start: "top 85%",
                    once: true
                }
            });

        }

    });


    /* =========================================
       10 — CAKE COLLECTION STAGGER
    ========================================= */

    const cakeCards = gsap.utils.toArray(
        ".cake-card"
    );

    if (cakeCards.length && hasScrollTrigger) {

        gsap.from(cakeCards, {
            y: 65,
            opacity: 0,
            scale: 0.96,
            rotateX: 5,
            duration: 1.1,
            stagger: 0.14,
            ease: "power4.out",
            scrollTrigger: {
                trigger: ".cake-grid",
                start: "top 83%",
                once: true
            }
        });

    }


    /* =========================================
       11 — EDITORIAL IMAGE REVEALS
    ========================================= */

    const imageWrappers = document.querySelectorAll(`
        .cake-image,
        .feature-image,
        .craft-image
    `);

    imageWrappers.forEach(wrapper => {

        const media = wrapper.querySelector(
            "img, video"
        );

        if (!media || !hasScrollTrigger) return;

        gsap.fromTo(
            media,
            {
                scale: 1.13,
                filter: "blur(5px)"
            },
            {
                scale: 1,
                filter: "blur(0px)",
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top 88%",
                    once: true
                }
            }
        );

    });


    /* =========================================
       12 — SUBTLE PARALLAX
    ========================================= */

    if (hasScrollTrigger && window.innerWidth > 768) {

        document.querySelectorAll(`
            .feature-image img,
            .craft-image img,
            .feature-image video,
            .craft-image video
        `).forEach(media => {

            gsap.to(media, {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                    trigger: media.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });

        });

    }


    /* =========================================
       13 — CAKE CARD 3D HOVER
    ========================================= */

    if (canHover) {

        cakeCards.forEach(card => {

            const image = card.querySelector(
                ".cake-image img"
            );

            const view = card.querySelector(
                ".cake-view"
            );

            card.addEventListener("pointermove", event => {

                const rect = card.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left) / rect.width - 0.5;

                const y =
                    (event.clientY - rect.top) / rect.height - 0.5;

                gsap.to(card, {
                    rotateY: x * 5,
                    rotateX: y * -5,
                    y: -6,
                    duration: 0.45,
                    ease: "power2.out",
                    transformPerspective: 1000,
                    overwrite: "auto"
                });

            });

            card.addEventListener("pointerenter", () => {

                if (image) {

                    gsap.to(image, {
                        scale: 1.055,
                        duration: 0.8,
                        ease: "power3.out",
                        overwrite: "auto"
                    });

                }

                if (view) {

                    gsap.to(view, {
                        y: 0,
                        opacity: 1,
                        duration: 0.4,
                        overwrite: "auto"
                    });

                }

            });

            card.addEventListener("pointerleave", () => {

                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    y: 0,
                    duration: 0.7,
                    ease: "power3.out",
                    overwrite: "auto"
                });

                if (image) {

                    gsap.to(image, {
                        scale: 1,
                        duration: 0.8,
                        ease: "power3.out",
                        overwrite: "auto"
                    });

                }

                if (view) {

                    gsap.to(view, {
                        y: 8,
                        opacity: 0,
                        duration: 0.35,
                        overwrite: "auto"
                    });

                }

            });

        });

    }


    /* =========================================
       14 — BUTTON MICRO INTERACTIONS
    ========================================= */

    if (canHover) {

        document.querySelectorAll(`
            .hero-button,
            .header-link,
            .contact-link,
            .text-link
        `).forEach(button => {

            const arrow = button.querySelector("span");

            if (!arrow) return;

            button.addEventListener("pointerenter", () => {

                gsap.to(arrow, {
                    x: 4,
                    y: -3,
                    duration: 0.35,
                    ease: "power2.out"
                });

            });

            button.addEventListener("pointerleave", () => {

                gsap.to(arrow, {
                    x: 0,
                    y: 0,
                    duration: 0.35,
                    ease: "power2.out"
                });

            });

        });

    }


    /* =========================================
       15 — EDITORIAL PAUSE DETAILS
    ========================================= */

    const editorial = document.querySelector(
        ".editorial-pause"
    );

    if (editorial) {

        const label = editorial.querySelector(
            ".editorial-label"
        );

        const line = editorial.querySelector(
            ".editorial-line"
        );

        const number = editorial.querySelector(
            ".editorial-number"
        );

        const timeline = gsap.timeline({
            scrollTrigger: hasScrollTrigger ? {
                trigger: editorial,
                start: "top 75%",
                once: true
            } : undefined
        });

        if (label) {

            timeline.from(label, {
                y: 18,
                opacity: 0,
                duration: 0.8
            });

        }

        if (line) {

            timeline.from(line, {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1.2,
                ease: "power3.inOut"
            }, "-=0.3");

        }

        if (number) {

            timeline.from(number, {
                y: 15,
                opacity: 0,
                duration: 0.7
            }, "-=0.5");

        }

    }


    /* =========================================
       16 — FOOTER ENTRANCE
    ========================================= */

    if (footer && hasScrollTrigger) {

        gsap.from(footer.children, {
            y: 25,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
                trigger: footer,
                start: "top 90%",
                once: true
            }
        });

    }


    /* =========================================
       17 — SECONDARY SBC REVEALS
    ========================================= */

    const sbcRevealGroups = [
        {
            selector: ".sbc-strip-copy",
            stagger: 0
        },
        {
            selector: ".sbc-strip-tile",
            stagger: 0.12
        },
        {
            selector: ".sbc-editorial > h2",
            stagger: 0
        },
        {
            selector: ".sbc-stagger-item",
            stagger: 0.16
        },
        {
            selector: ".sbc-collection-top",
            stagger: 0
        },
        {
            selector: ".sbc-cake",
            stagger: 0.12
        },
        {
            selector: ".sbc-statement > *",
            stagger: 0.14
        }
    ];

    if (hasScrollTrigger) {

        sbcRevealGroups.forEach(group => {

            document.querySelectorAll(group.selector).forEach(
                (element, index) => {

                    gsap.from(element, {
                        y: 45,
                        opacity: 0,
                        duration: 1,
                        delay: index * group.stagger,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: element,
                            start: "top 88%",
                            once: true
                        }
                    });

                }
            );

        });

    }


    /* =========================================
       18 — REFRESH SCROLL POSITIONS
    ========================================= */

    window.addEventListener("load", () => {

        if (hasScrollTrigger) {
            ScrollTrigger.refresh();
        }

    });

});
