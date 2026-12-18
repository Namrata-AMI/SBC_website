
document.addEventListener("DOMContentLoaded", () => {
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const header = document.querySelector(".site-header");
    const navLinks = document.querySelectorAll(".navigation a");
    const hero = document.querySelector(".hero-showcase");

    // =========================================
    // 01 — LUXURY GLASS NAVBAR
    // =========================================

    if (header) {
        const updateHeader = () => {
            header.classList.toggle("scrolled", window.scrollY > 45);
        };

        window.addEventListener("scroll", updateHeader, {
            passive: true
        });

        updateHeader();
    }

    // =========================================
    // 02 — SMOOTH ANCHOR NAVIGATION
    // =========================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.querySelector(href);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });
        });
    });

    // =========================================
    // 03 — IMAGE ERROR HANDLING
    // =========================================

    document.querySelectorAll("img").forEach(img => {
        img.addEventListener("error", () => {
            img.classList.add("image-error");
            console.warn("Image failed to load:", img.src);
        });
    });

    // =========================================
    // 04 — GSAP AVAILABILITY
    // =========================================

    if (reducedMotion || typeof gsap === "undefined") {
        return;
    }

    const hasScrollTrigger = typeof ScrollTrigger !== "undefined";

    if (hasScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }

    gsap.defaults({
        ease: "power3.out"
    });

    // =========================================
    // 05 — HERO CINEMATIC ENTRANCE
    // =========================================

    if (hero) {
        const heroVideo = hero.querySelector(".hero-bg-video");
        const heroTop = hero.querySelector(".hero-top");
        const eyebrow = hero.querySelector(".hero-eyebrow");
        const title = hero.querySelector(".hero-content h1");
        const description = hero.querySelector(".hero-content p");
        const button = hero.querySelector(".hero-button");
        const bottom = hero.querySelector(".hero-bottom");

        const intro = gsap.timeline({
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
            intro.from(heroTop, {
                y: 15,
                opacity: 0,
                duration: 0.9
            }, 0.2);
        }

        if (eyebrow) {
            intro.from(eyebrow, {
                y: 22,
                opacity: 0,
                duration: 0.8
            }, 0.35);
        }

        if (title) {
            intro.from(title, {
                y: 65,
                opacity: 0,
                filter: "blur(8px)",
                duration: 1.3,
                clearProps: "filter"
            }, 0.5);
        }

        if (description) {
            intro.from(description, {
                y: 20,
                opacity: 0,
                duration: 0.9
            }, 0.85);
        }

        if (button) {
            intro.from(button, {
                y: 18,
                opacity: 0,
                duration: 0.8
            }, 1);
        }

        if (bottom) {
            intro.from(bottom, {
                y: 15,
                opacity: 0,
                duration: 0.8
            }, 1.1);
        }
    }

    // =========================================
    // 06 — SECTION REVEALS
    // =========================================

    if (hasScrollTrigger) {
        const revealElements = document.querySelectorAll(
            ".intro-content, " +
            ".collection-heading, " +
            ".feature-copy, " +
            ".craft-copy, " +
            ".contact"
        );

        revealElements.forEach(element => {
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
        });
    }

    // =========================================
    // 07 — CAKE COLLECTION STAGGER
    // =========================================

    const cakeCards = document.querySelectorAll(".cake-card");

    if (cakeCards.length && hasScrollTrigger) {
        gsap.from(cakeCards, {
            y: 55,
            opacity: 0,
            duration: 1.1,
            stagger: 0.16,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".cake-grid",
                start: "top 82%",
                once: true
            }
        });
    }

    // =========================================
    // 08 — EDITORIAL IMAGE REVEALS
    // =========================================

    if (hasScrollTrigger) {
        const imageWrappers = document.querySelectorAll(
            ".cake-image, " +
            ".feature-image, " +
            ".craft-image"
        );

        imageWrappers.forEach(wrapper => {
            const img = wrapper.querySelector("img");

            if (!img) return;

            gsap.fromTo(
                img,
                {
                    scale: 1.13
                },
                {
                    scale: 1,
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: wrapper,
                        start: "top 90%",
                        once: true
                    }
                }
            );
        });
    }

    // =========================================
    // 09 — SUBTLE PARALLAX
    // =========================================

    if (hasScrollTrigger && window.innerWidth > 768) {
        const featureImg = document.querySelector(
            ".feature-image img"
        );

        const craftImg = document.querySelector(
            ".craft-image img"
        );

        [featureImg, craftImg].forEach(img => {
            if (!img) return;

            gsap.to(img, {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                    trigger: img.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });
        });
    }

    // =========================================
    // 10 — PREMIUM CAKE HOVER
    // =========================================

    if (window.matchMedia("(hover: hover)").matches) {
        cakeCards.forEach(card => {
            const image = card.querySelector(".cake-image img");
            const view = card.querySelector(".cake-view");

            if (!image) return;

            card.addEventListener("mouseenter", () => {
                gsap.to(image, {
                    scale: 1.055,
                    duration: 0.9,
                    ease: "power3.out",
                    overwrite: "auto"
                });

                if (view) {
                    gsap.to(view, {
                        y: 0,
                        opacity: 1,
                        duration: 0.4,
                        overwrite: "auto"
                    });
                }
            });

            card.addEventListener("mouseleave", () => {
                gsap.to(image, {
                    scale: 1,
                    duration: 0.9,
                    ease: "power3.out",
                    overwrite: "auto"
                });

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

    // =========================================
    // 11 — BUTTON MICRO INTERACTIONS
    // =========================================

    document.querySelectorAll(
        ".hero-button, .header-link, .contact-link, .text-link"
    ).forEach(button => {
        const arrow = button.querySelector("span");

        if (!arrow || !window.matchMedia("(hover: hover)").matches) {
            return;
        }

        button.addEventListener("mouseenter", () => {
            gsap.to(arrow, {
                x: 4,
                y: -3,
                duration: 0.35,
                ease: "power2.out"
            });
        });

        button.addEventListener("mouseleave", () => {
            gsap.to(arrow, {
                x: 0,
                y: 0,
                duration: 0.35,
                ease: "power2.out"
            });
        });
    });

    // =========================================
    // 12 — FOOTER ENTRANCE
    // =========================================

    const footer = document.querySelector(".footer");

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

    // =========================================
    // 13 — REFRESH SCROLL POSITIONS
    // =========================================

    window.addEventListener("load", () => {
        if (hasScrollTrigger) {
            ScrollTrigger.refresh();
        }
    });
});





























































document.addEventListener("DOMContentLoaded", () => {
    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    // Cursor light follows the pointer
    window.addEventListener("pointermove", (event) => {
        document.body.style.setProperty("--mouse-x", `${event.clientX}px`);
        document.body.style.setProperty("--mouse-y", `${event.clientY}px`);
    });

    // Section entrance animations
    const revealGroups = [
        ".intro-top",
        ".intro-title",
        ".intro-side",
        ".intro-bottom",
        ".collection-heading",
        ".cake-card",
        ".feature-image",
        ".feature-copy",
        ".editorial-pause > *",
        ".craft-image",
        ".craft-copy > *",
        ".contact > *"
    ];

    revealGroups.forEach((selector) => {
        gsap.utils.toArray(selector).forEach((element, index) => {
            gsap.fromTo(element,
                {
                    y: 45,
                    opacity: 0,
                    rotateX: selector === ".cake-card" ? 5 : 0,
                    transformPerspective: 1000,
                    filter: "blur(5px)"
                },
                {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    filter: "blur(0px)",
                    duration: 1.15,
                    delay: Math.min(index * 0.07, 0.35),
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        once: true
                    }
                }
            );
        });
    });

    // 3D cake tilt — responds to cursor movement
    document.querySelectorAll(".cake-card").forEach((card) => {
        const image = card.querySelector(".cake-image");

        if (!image) return;

        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            gsap.to(card, {
                rotateY: x * 9,
                rotateX: y * -8,
                y: -8,
                duration: 0.45,
                ease: "power2.out",
                transformPerspective: 1000
            });
        });

        card.addEventListener("pointerleave", () => {
            gsap.to(card, {
                rotateY: 0,
                rotateX: 0,
                y: 0,
                duration: 0.8,
                ease: "elastic.out(1, 0.55)"
            });
        });
    });

    // Slow cinematic image movement while scrolling
    gsap.utils.toArray(".feature-image video, .craft-image video").forEach((video) => {
        gsap.fromTo(video,
            { scale: 1.12 },
            {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: video,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            }
        );
    });

    // Header colour transition
    const header = document.querySelector(".site-header");

    if (header) {
        ScrollTrigger.create({
            start: "80px top",
            onEnter: () => header.classList.add("scrolled"),
            onLeaveBack: () => header.classList.remove("scrolled")
        });
    }

    ScrollTrigger.refresh();
});















document.addEventListener("DOMContentLoaded", () => {

    if (!window.gsap || !window.ScrollTrigger) {
        console.warn("GSAP or ScrollTrigger was not loaded.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;


    /* =====================================
       01 — SPLIT HEADING WORDS
    ===================================== */

    function splitHeading(heading) {

        if (heading.dataset.split === "true") return;

        const walker = document.createTreeWalker(
            heading,
            NodeFilter.SHOW_TEXT
        );

        const textNodes = [];

        while (walker.nextNode()) {
            const node = walker.currentNode;

            if (node.textContent.trim()) {
                textNodes.push(node);
            }
        }

        textNodes.forEach(node => {

            const fragment = document.createDocumentFragment();
            const parts = node.textContent.split(/(\s+)/);

            parts.forEach(part => {

                if (!part) return;

                if (/^\s+$/.test(part)) {
                    fragment.appendChild(
                        document.createTextNode(part)
                    );
                    return;
                }

                const mask = document.createElement("span");
                mask.className = "word-mask";

                const word = document.createElement("span");
                word.className = "word-inner";
                word.textContent = part;

                mask.appendChild(word);
                fragment.appendChild(mask);

            });

            node.parentNode.replaceChild(fragment, node);

        });

        heading.dataset.split = "true";
    }


    /* =====================================
       02 — HERO ENTRANCE
    ===================================== */

    const hero = document.querySelector(".hero-showcase");

    if (hero) {

        const eyebrow = hero.querySelector(".hero-eyebrow");
        const titleLines = hero.querySelectorAll(".brand-line");
        const paragraph = hero.querySelector(".hero-content p");
        const button = hero.querySelector(".hero-button");

        const heroTimeline = gsap.timeline({
            defaults: {
                ease: "power4.out"
            }
        });

        heroTimeline
            .from(eyebrow, {
                y: 25,
                opacity: 0,
                duration: 1
            })

            .from(titleLines, {
                yPercent: 115,
                rotateX: -55,
                opacity: 0,
                stagger: 0.18,
                duration: 1.35,
                transformOrigin: "50% 100%"
            }, "-=0.55")

            .from(paragraph, {
                y: 30,
                opacity: 0,
                duration: 1
            }, "-=0.75")

            .from(button, {
                y: 25,
                opacity: 0,
                duration: .9
            }, "-=0.65");


        /* Subtle background depth */

        const heroVideo = hero.querySelector(".hero-bg-video");

        if (heroVideo) {

            gsap.to(heroVideo, {
                yPercent: 12,
                scale: 1.12,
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


    /* =====================================
       03 — EDITORIAL HEADING REVEALS
    ===================================== */

    const headings = document.querySelectorAll(`
        .intro-title,
        .collection-heading h2,
        .feature-copy h2,
        .editorial-pause h2,
        .craft-copy h2,
        .contact h2
    `);

    headings.forEach(heading => {

        splitHeading(heading);

        const words = heading.querySelectorAll(".word-inner");

        gsap.fromTo(
            words,
            {
                yPercent: 115,
                rotateX: -35,
                opacity: 0
            },
            {
                yPercent: 0,
                rotateX: 0,
                opacity: 1,
                duration: 1.15,
                stagger: 0.065,
                ease: "power4.out",

                scrollTrigger: {
                    trigger: heading,
                    start: "top 82%",
                    once: true
                }
            }
        );

    });


    /* =====================================
       04 — SECTION LABELS AND COPY
    ===================================== */

    const textElements = document.querySelectorAll(`
        .section-number,
        .intro-mark,
        .intro-side p,
        .intro-signature,
        .collection-heading > p,
        .feature-copy .text-link,
        .craft-copy p,
        .editorial-pause > p,
        .contact > p,
        .contact-link
    `);

    textElements.forEach(element => {

        if (element.closest(".hero-showcase")) return;

        gsap.fromTo(
            element,
            {
                y: 28,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: element,
                    start: "top 88%",
                    once: true
                }
            }
        );

    });


    /* =====================================
       05 — COLLECTION CARDS
    ===================================== */

    const cakeCards = gsap.utils.toArray(".cake-card");

    if (cakeCards.length) {

        gsap.fromTo(
            cakeCards,
            {
                y: 90,
                opacity: 0,
                scale: .94,
                rotateX: 8
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                rotateX: 0,
                duration: 1.1,
                stagger: .13,
                ease: "power4.out",

                scrollTrigger: {
                    trigger: ".cake-grid",
                    start: "top 82%",
                    once: true
                }
            }
        );

    }


    /* =====================================
       06 — CINEMATIC IMAGE REVEALS
    ===================================== */

    const mediaWrappers = document.querySelectorAll(`
        .feature-image,
        .craft-image
    `);

    mediaWrappers.forEach(wrapper => {

        const media = wrapper.querySelector("video, img");

        if (!media) return;

        gsap.fromTo(
            media,
            {
                scale: 1.18,
                filter: "blur(12px)"
            },
            {
                scale: 1,
                filter: "blur(0px)",
                duration: 1.7,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: wrapper,
                    start: "top 78%",
                    once: true
                }
            }
        );

    });


    /* =====================================
       07 — EDITORIAL SECTION
    ===================================== */

    const editorial = document.querySelector(".editorial-pause");

    if (editorial) {

        const line = editorial.querySelector(".editorial-line");
        const label = editorial.querySelector(".editorial-label");
        const number = editorial.querySelector(".editorial-number");

        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: editorial,
                start: "top 72%",
                once: true
            }
        });

        timeline
            .from(label, {
                y: 20,
                opacity: 0,
                duration: .8
            })

            .from(line, {
                scaleX: 0,
                transformOrigin: "left center",
                duration: 1.2,
                ease: "power3.inOut"
            }, "-=.3")

            .from(number, {
                y: 15,
                opacity: 0,
                duration: .7
            }, "-=.5");

    }


    /* =====================================
       08 — CONTACT ENTRANCE
    ===================================== */

    const contact = document.querySelector(".contact");

    if (contact) {

        const contactItems = contact.querySelectorAll(
            ".section-number, h2, p, .contact-link"
        );

        gsap.fromTo(
            contactItems,
            {
                y: 35,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: .14,
                ease: "power4.out",

                scrollTrigger: {
                    trigger: contact,
                    start: "top 75%",
                    once: true
                }
            }
        );

    }


    /* =====================================
       09 — CAKE CARD 3D HOVER
    ===================================== */

    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (canHover) {

        document.querySelectorAll(".cake-card").forEach(card => {

            const image = card.querySelector("img");

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateY = ((x / rect.width) - .5) * 5;
                const rotateX = ((y / rect.height) - .5) * -5;

                gsap.to(card, {
                    rotateX,
                    rotateY,
                    transformPerspective: 900,
                    duration: .5,
                    ease: "power2.out"
                });

            });

            card.addEventListener("mouseleave", () => {

                gsap.to(card, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: .8,
                    ease: "elastic.out(1, .5)"
                });

            });

        });

    }


    /* =====================================
       10 — REFRESH SCROLL POSITIONS
    ===================================== */

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

});










document.addEventListener("DOMContentLoaded", () => {

    if (typeof gsap === "undefined") {
        console.warn("GSAP is not loaded.");
        return;
    }

    const hero = document.querySelector(".hero-content");

    if (!hero) return;

    const eyebrow = hero.querySelector(".hero-eyebrow");
    const topLine = hero.querySelector(".brand-line-top");
    const bottomLine = hero.querySelector(".brand-line-bottom");
    const description = hero.querySelector(".hero-description");
    const button = hero.querySelector(".hero-button");

    const elements = [
        eyebrow,
        topLine,
        bottomLine,
        description,
        button
    ].filter(Boolean);

    // Reset to visible if animation cannot run
    gsap.set(elements, {
        opacity: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)"
    });

    const tl = gsap.timeline({
        delay: 0.3,
        defaults: {
            ease: "power4.out"
        }
    });

    tl.from(eyebrow, {
        opacity: 0,
        x: -40,
        filter: "blur(12px)",
        duration: 0.9
    })

    .from(topLine, {
        opacity: 0,
        x: -100,
        filter: "blur(18px)",
        duration: 1.3
    }, "-=0.3")

    .from(bottomLine, {
        opacity: 0,
        x: 100,
        filter: "blur(18px)",
        duration: 1.4
    }, "-=0.9")

    .from(description, {
        opacity: 0,
        y: 30,
        filter: "blur(10px)",
        duration: 1
    }, "-=0.6")

    .from(button, {
        opacity: 0,
        y: 25,
        filter: "blur(8px)",
        duration: 0.9
    }, "-=0.5");

});













// INTRODUCTION — EDITORIAL REVEAL
if (typeof gsap !== "undefined") {
    const intro = document.querySelector(".introduction");

    if (intro) {
        const heading = intro.querySelector(".intro-title");
        const paragraph = intro.querySelector(".intro-side p");
        const signature = intro.querySelector(".intro-signature");
        const labels = intro.querySelectorAll(".section-number, .intro-mark");

        const introElements = [
            ...labels,
            heading,
            paragraph,
            signature
        ].filter(Boolean);

        // Keep everything visible if ScrollTrigger is unavailable
        gsap.set(introElements, {
            opacity: 1,
            clearProps: "filter,transform"
        });

        const revealIntro = () => {
            const tl = gsap.timeline({
                defaults: { ease: "power4.out" }
            });

            tl.from(labels, {
                y: 15,
                opacity: 0,
                duration: 0.7,
                stagger: 0.12
            })
            .from(heading, {
                y: 65,
                opacity: 0,
                filter: "blur(12px)",
                duration: 1.35
            }, "-=0.2")
            .from(paragraph, {
                x: 35,
                opacity: 0,
                duration: 1.1
            }, "-=0.65")
            .from(signature, {
                y: 18,
                opacity: 0,
                duration: 0.9
            }, "-=0.5");
        };

        if (typeof ScrollTrigger !== "undefined") {
            gsap.registerPlugin(ScrollTrigger);

            gsap.timeline({
                scrollTrigger: {
                    trigger: intro,
                    start: "top 72%",
                    once: true
                }
            })
            .from(labels, {
                y: 15,
                opacity: 0,
                duration: 0.7,
                stagger: 0.12
            })
            .from(heading, {
                y: 65,
                opacity: 0,
                filter: "blur(12px)",
                duration: 1.35
            }, "-=0.2")
            .from(paragraph, {
                x: 35,
                opacity: 0,
                duration: 1.1
            }, "-=0.65")
            .from(signature, {
                y: 18,
                opacity: 0,
                duration: 0.9
            }, "-=0.5");
        } else {
            revealIntro();
        }
    }
}



































document.addEventListener("DOMContentLoaded", () => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const cursor = document.createElement("div");
  cursor.className = "sbc-cursor";
  document.body.appendChild(cursor);

  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = "1";
  });

  function animateCursor() {
    currentX += (mouseX - currentX) * 0.35;
    currentY += (mouseY - currentY) * 0.35;

    cursor.style.transform =
      `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    cursor.style.opacity = "1";
  });

  document.addEventListener("mouseover", (e) => {
    cursor.classList.toggle(
      "active",
      !!e.target.closest("a, button, .cake-card")
    );
  });
});