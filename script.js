// ===== SCROLL EFFECTS =====
// Fade + slide items in as they scroll into view, a progress bar,
// a navbar that changes on scroll, and the current section highlighted in the menu.

document.addEventListener("DOMContentLoaded", () => {

    // 1. Choose what animates and how (no HTML changes needed)
    const groups = [
        { selector: ".home-content",        effect: "reveal-left"  },
        { selector: ".profile-image",       effect: "reveal-right" },
        { selector: ".section h2",          effect: "reveal-up"    },
        { selector: ".section > p",         effect: "reveal-up"    },
        { selector: ".skills-list span",    effect: "reveal-zoom", stagger: 100 },
        { selector: ".education-card",      effect: "reveal-up",   stagger: 150 },
        { selector: ".certification-card",  effect: "reveal-up",   stagger: 100 },
        { selector: ".project-card",        effect: "reveal-up",   stagger: 150 },
        { selector: "#contact .contact-card, #contact .contact-item", effect: "reveal-up", stagger: 120 }
    ];

    const items = [];
    groups.forEach(({ selector, effect, stagger = 0 }) => {
        document.querySelectorAll(selector).forEach((el, i) => {
            if (el.classList.contains("reveal")) return; // don't add twice
            el.classList.add("reveal", effect);
            // stagger only inside a row of ~4 so later cards don't wait too long
            el.style.transitionDelay = `${(i % 4) * stagger}ms`;
            items.push(el);
        });
    });

    // 2. Show each item when it enters the screen
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // animate once
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    items.forEach((el) => observer.observe(el));

    // After an item has appeared, clear its delay so hover effects stay snappy
    items.forEach((el) => {
        el.addEventListener("transitionend", () => {
            if (el.classList.contains("show")) el.style.transitionDelay = "0ms";
        }, { once: true });
    });

    // 3. Progress bar at the top
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.prepend(bar);

    // 4. Navbar style + active link
    const header = document.querySelector("header");
    const links = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section[id]");

    function onScroll() {
        const scrollTop = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = `${max > 0 ? (scrollTop / max) * 100 : 0}%`;

        header.classList.toggle("scrolled", scrollTop > 50);

        let current = "";
        sections.forEach((sec) => {
            if (scrollTop >= sec.offsetTop - window.innerHeight / 3) current = sec.id;
        });
        links.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
});
