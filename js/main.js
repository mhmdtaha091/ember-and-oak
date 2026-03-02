document.addEventListener("DOMContentLoaded", () => {
    /* Register ScrollTrigger */
    gsap.registerPlugin(ScrollTrigger);

    /* Navbar Scroll Effect */
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    /* Hamburger Menu Toggle */
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("open");
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navLinks.classList.remove("open");
        });
    });

    /* Hero Animations */
    gsap.to(".hero-content", {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2
    });

    /* Menu Tabs Logic & Animation */
    const tabs = document.querySelectorAll(".tab-btn");
    const menuContents = document.querySelectorAll(".menu-content");

    // Initial Menu Load Animation (targeting starters - the default active tab)
    gsap.from("#starters .menu-item", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#menu",
            start: "top 80%"
        }
    });

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            // Remove active from all
            tabs.forEach(t => t.classList.remove("active"));
            menuContents.forEach(c => c.classList.remove("active"));

            // Add active to clicked
            tab.classList.add("active");
            const targetId = tab.getAttribute("data-tab");
            const targetContent = document.getElementById(targetId);

            // We don't have HTML for all tabs yet, so we handle missing gracefully
            if (targetContent) {
                targetContent.classList.add("active");

                // Animate items in new tab
                gsap.fromTo(targetContent.querySelectorAll(".menu-item"),
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }
                );
            }
        });
    });

    /* Section Titles Reveal */
    gsap.utils.toArray(".section-title").forEach(title => {
        gsap.from(title, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: title,
                start: "top 85%"
            }
        });
    });

    /* Gallery Parallax/Stagger Event */
    gsap.from(".gallery-item", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#gallery",
            start: "top 75%"
        }
    });

    /* Reservation Form Reveal */
    gsap.from(".reservation-form-wrapper", {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#reservation",
            start: "top 75%"
        }
    });

    gsap.from(".reservation-image", {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#reservation",
            start: "top 75%"
        }
    });
});
