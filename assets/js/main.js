// Initialize Lenis Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1
    });
    gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3
    });
});

// Cursor Effects on Hover
const links = document.querySelectorAll('a, button, .project-card');
links.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2.5)';
        cursor.style.backgroundColor = 'rgba(0, 255, 204, 0.1)';
    });
    link.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.backgroundColor = 'transparent';
    });
});

// Hero Animations
const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });

heroTl.to(".hero-title .line span", {
    y: 0,
    duration: 1.5,
    stagger: 0.2
})
.to(".hero-sub", {
    opacity: 1,
    y: 0,
    duration: 1
}, "-=1")
.to(".hero-desc", {
    opacity: 1,
    y: 0,
    duration: 1
}, "-=0.8")
.to("nav", {
    opacity: 1,
    y: 0,
    duration: 1
}, "-=0.5");

// Marquee Tilt Animation on Scroll
gsap.to(".marquee", {
    scrollTrigger: {
        trigger: ".marquee",
        start: "top bottom",
        end: "bottom top",
        scrub: true
    },
    x: -100,
    rotate: -4,
    duration: 1
});

// Section Title Animations
gsap.utils.toArray(".section-title").forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: "top 80%",
            toggleActions: "play none none none"
        },
        opacity: 0,
        x: -50,
        duration: 1,
        ease: "power2.out"
    });
});

// Projects Horizontal Scroll
const workSection = document.querySelector(".work");
const workContainer = document.querySelector(".work-container");

if (workContainer && window.innerWidth > 800) {
    let scrollWidth = workContainer.scrollWidth - window.innerWidth + (window.innerWidth * 0.1); 

    gsap.to(workContainer, {
        scrollTrigger: {
            trigger: workSection,
            start: "top top",
            end: () => `+=${scrollWidth}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
        },
        x: -scrollWidth,
        ease: "none"
    });
}

// Project Card Anim
gsap.utils.toArray(".project-card").forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            containerAnimation: workSection ? gsap.getById("work-scroll") : null, // This is tricky with pinning
            start: "left 80%",
        },
        opacity: 0,
        y: 50,
        duration: 0.8
    });
});

// About Section Anim
gsap.from(".exp-item", {
    scrollTrigger: {
        trigger: ".experience",
        start: "top 70%"
    },
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.3
});

gsap.from(".about-content", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%"
    },
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.3
});

gsap.from(".skill-item", {
    scrollTrigger: {
        trigger: ".skills-grid",
        start: "top 80%"
    },
    opacity: 0,
    scale: 0.5,
    duration: 0.5,
    stagger: 0.05
});

// Navbar change on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(8, 8, 8, 0.9)';
        nav.style.backdropFilter = 'blur(20px)';
        nav.style.padding = '25px 8%';
        nav.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
    } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'none';
        nav.style.padding = '40px 8%';
        nav.style.borderBottom = 'none';
    }
});
