const topbar = document.querySelector(".topbar");
const meter = document.querySelector(".scroll-meter i");
const nav = document.querySelector(".site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updatePageProgress() {
  const range = document.documentElement.scrollHeight - window.innerHeight;
  const progress = range > 0 ? Math.min(100, (window.scrollY / range) * 100) : 0;
  meter.style.setProperty("--page-progress", progress + "%");
  topbar.classList.toggle("is-scrolled", window.scrollY > 18);
}
window.addEventListener("scroll", updatePageProgress, { passive: true });
window.addEventListener("resize", updatePageProgress);
updatePageProgress();

if (menuToggle && nav) {
  menuToggle.addEventListener("click", function () {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });
}

const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.13, rootMargin: "0px 0px -34px 0px" });
  reveals.forEach(function (item) { revealObserver.observe(item); });
} else {
  reveals.forEach(function (item) { item.classList.add("is-visible"); });
}

const modeButtons = Array.from(document.querySelectorAll(".mode-switch button"));
const modeName = document.querySelector("#mode-name");
const modeDescription = document.querySelector("#mode-description");
const glider = document.querySelector(".mode-switch__glider");

modeButtons.forEach(function (button, index) {
  button.addEventListener("click", function () {
    modeButtons.forEach(function (item) { item.setAttribute("aria-pressed", "false"); });
    button.setAttribute("aria-pressed", "true");
    glider.style.setProperty("--glider-x", "calc(" + (index * 100) + "% + " + (index * 3) + "px)");
    modeDescription.classList.add("is-changing");
    window.setTimeout(function () {
      modeName.textContent = button.dataset.mode;
      modeDescription.textContent = button.dataset.copy;
      modeDescription.classList.remove("is-changing");
    }, 160);
  });
});

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const tiltStage = document.querySelector("[data-tilt]");
  if (tiltStage) {
    let frame = 0;
    tiltStage.addEventListener("pointermove", function (event) {
      const box = tiltStage.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        tiltStage.style.transform = "perspective(1000px) rotateY(" + (x * 4).toFixed(2) + "deg) rotateX(" + (-y * 3).toFixed(2) + "deg)";
      });
    });
    tiltStage.addEventListener("pointerleave", function () {
      cancelAnimationFrame(frame);
      tiltStage.style.transform = "";
    });
  }
}

document.querySelectorAll("[data-spotlight]").forEach(function (panel) {
  panel.addEventListener("pointermove", function (event) {
    const rect = panel.getBoundingClientRect();
    panel.style.setProperty("--spot-x", (event.clientX - rect.left) + "px");
    panel.style.setProperty("--spot-y", (event.clientY - rect.top) + "px");
  });
});

const sections = Array.from(document.querySelectorAll("main section[id]"));
if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const link = nav.querySelector('a[href="#' + entry.target.id + '"]');
      if (!link) return;
      nav.querySelectorAll("a").forEach(function (item) { item.removeAttribute("aria-current"); });
      link.setAttribute("aria-current", "location");
    });
  }, { rootMargin: "-24% 0px -62% 0px" });
  sections.forEach(function (section) { navObserver.observe(section); });
}
document.documentElement.classList.add("js-ready");
