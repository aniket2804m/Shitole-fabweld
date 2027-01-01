
/* ==========================================
   SHITOLE FAB WELD
   PREMIUM WEBSITE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       01. STICKY HEADER
    ====================================== */

    const header = document.getElementById("header");

    if (header) {

        const handleScroll = () => {
            header.classList.toggle("scrolled", window.scrollY > 50);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });
    }


    /* ======================================
       02. MOBILE NAVIGATION
    ====================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.classList.toggle("active", isOpen);

        });


        // Close menu after clicking navigation link

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("open");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });


        // Close menu on Escape

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                navigation.classList.remove("open");

                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            }

        });

    }


    /* ======================================
       03. SCROLL REVEAL ANIMATION
    ====================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        // Fallback for older browsers

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }


    /* ======================================
       04. PROJECT GALLERY LIGHTBOX
    ====================================== */

    const galleryItems = document.querySelectorAll(".gallery-item");

    const lightbox = document.getElementById("lightbox");

    const lightboxImage = document.getElementById("lightboxImage");

    const closeBtn = document.getElementById("lightboxClose");

    const prevBtn = document.querySelector(".lightbox-prev");

    const nextBtn = document.querySelector(".lightbox-next");

    let currentIndex = 0;

    let previousFocus = null;


    // Collect gallery images

    const galleryImages = Array.from(galleryItems).map(item => {

        const image = item.querySelector("img");

        return {
            src: item.dataset.image || image?.src,
            alt: image?.alt || "Industrial chimney project"
        };

    });


    // Show selected image

    function showImage(index) {

        if (!galleryImages.length || !lightboxImage) return;

        currentIndex =
            (index + galleryImages.length) % galleryImages.length;

        lightboxImage.src = galleryImages[currentIndex].src;

        lightboxImage.alt = galleryImages[currentIndex].alt;

    }


    // Open lightbox

    function openLightbox(index) {

        if (!lightbox || !galleryImages.length) return;

        previousFocus = document.activeElement;

        showImage(index);

        lightbox.classList.add("active");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeBtn?.focus();

    }


    // Close lightbox

    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (previousFocus) {
            previousFocus.focus();
        }

    }


    // Gallery click events

    galleryItems.forEach((item, index) => {

        item.addEventListener("click", () => {

            openLightbox(index);

        });

    });


    // Close button

    closeBtn?.addEventListener("click", closeLightbox);


    // Next image

    nextBtn?.addEventListener("click", () => {

        showImage(currentIndex + 1);

    });


    // Previous image

    prevBtn?.addEventListener("click", () => {

        showImage(currentIndex - 1);

    });


    // Close on background click

    lightbox?.addEventListener("click", event => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    // Keyboard navigation

    document.addEventListener("keydown", event => {

        if (!lightbox?.classList.contains("active")) return;

        if (event.key === "Escape") {

            closeLightbox();

        }

        if (event.key === "ArrowRight") {

            showImage(currentIndex + 1);

        }

        if (event.key === "ArrowLeft") {

            showImage(currentIndex - 1);

        }

    });


    /* ======================================
       05. MOBILE TOUCH SWIPE
    ====================================== */

    let touchStartX = 0;

    let touchEndX = 0;

    lightboxImage?.addEventListener("touchstart", event => {

        touchStartX = event.changedTouches[0].screenX;

    }, {
        passive: true
    });


    lightboxImage?.addEventListener("touchend", event => {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {

            if (difference > 0) {

                showImage(currentIndex + 1);

            } else {

                showImage(currentIndex - 1);

            }

        }

    }, {
        passive: true
    });


    /* ======================================
       06. COPYRIGHT YEAR
    ====================================== */

    const yearElement = document.getElementById("year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* ======================================
       07. SMOOTH ANCHOR NAVIGATION
    ====================================== */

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


    /* ======================================
       08. IMAGE LOADING ANIMATION
    ====================================== */

    document.querySelectorAll("img").forEach(image => {

        if (image.complete && image.naturalWidth > 0) {
            image.classList.add("loaded");
        } else {

            image.addEventListener("load", () => {
                image.classList.add("loaded");
            }, {
                once: true
            });

        }

    });


    console.log("Shitole Fab Weld Website Loaded Successfully!");

});
