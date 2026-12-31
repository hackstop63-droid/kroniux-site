const header = document.querySelector(".site-header");
const progress = document.querySelector(".page-progress span");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const amount = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
  progress.style.setProperty("--scroll-progress", amount + "%");
  header.classList.toggle("is-scrolled", window.scrollY > 18);
}
window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
updateScroll();

if (menuToggle && nav) {
  menuToggle.addEventListener("click", function () {
    const opened = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!opened));
    nav.classList.toggle("is-open", !opened);
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
  revealItems.forEach(function (item) { observer.observe(item); });
} else {
  revealItems.forEach(function (item) { item.classList.add("is-visible"); });
}

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const tilt = document.querySelector("[data-tilt]");
  if (tilt) {
    let frame = 0;
    tilt.addEventListener("pointermove", function (event) {
      const box = tilt.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        tilt.style.transform = "perspective(900px) rotateY(" + (x * 4).toFixed(2) + "deg) rotateX(" + (-y * 3).toFixed(2) + "deg)";
      });
    });
    tilt.addEventListener("pointerleave", function () {
      cancelAnimationFrame(frame);
      tilt.style.transform = "";
    });
  }
}

const sections = Array.from(document.querySelectorAll("main section[id]"));
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const link = nav && nav.querySelector('a[href="#' + entry.target.id + '"]');
      if (link) {
        nav.querySelectorAll("a").forEach(function (item) { item.removeAttribute("aria-current"); });
        link.setAttribute("aria-current", "location");
      }
    });
  }, { rootMargin: "-25% 0px -60% 0px" });
  sections.forEach(function (section) { sectionObserver.observe(section); });
}