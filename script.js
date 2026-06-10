const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-menu a");
const revealItems = document.querySelectorAll("[data-reveal]");
const parallaxCards = document.querySelectorAll(".parallax-card");
const videoCards = document.querySelectorAll(".reel-phone");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

body.classList.add("page-ready");

if (reducedMotion) {
  document.querySelector(".intro")?.remove();
}

navToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const staggerGroups = [
  ".featured-list [data-reveal]",
  ".case-layout [data-reveal]",
  ".match-editorial [data-reveal]",
  ".jewellery-grid [data-reveal]",
  ".reel-rail [data-reveal]",
  ".poster-wall [data-reveal]",
  ".service-list [data-reveal]",
  ".project-gallery [data-reveal]",
  ".project-video-gallery [data-reveal]"
];

staggerGroups.forEach((selector) => {
  document.querySelectorAll(selector).forEach((item, index) => {
    item.style.setProperty("--delay", `${Math.min(index * 90, 420)}ms`);
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

let ticking = false;

function updateParallax() {
  const viewportHeight = window.innerHeight || 1;

  parallaxCards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > viewportHeight) return;

    const progress = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
    const distance = Math.max(-24, Math.min(24, progress * -44));
    card.style.setProperty("--parallax-y", `${distance}px`);
  });

  ticking = false;
}

function requestParallax() {
  if (reducedMotion || ticking) return;
  ticking = true;
  window.requestAnimationFrame(updateParallax);
}

if (!reducedMotion) {
  updateParallax();
  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax);
}

videoCards.forEach((card) => {
  const button = card.querySelector(".reel-play");
  const video = card.querySelector(".reel-video");
  const videoSrc = video?.dataset.src;

  button?.addEventListener("click", () => {
    if (!video || !videoSrc) return;
    if (!video.src) {
      video.src = videoSrc;
    }
    video.controls = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "none";
    card.classList.add("is-playing");
    video.focus({ preventScroll: true });
    video.play().catch(() => {});
  });
});
