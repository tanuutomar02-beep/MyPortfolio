
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const backTop = document.getElementById("backTop");

// Mobile Menu Toggle
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Dark Mode Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const dark = document.body.classList.contains("dark");

  themeToggle.textContent = dark ? "☀️" : "☾";

  try {
    localStorage.setItem(
      "portfolio-theme",
      dark ? "dark" : "light"
    );
  } catch (_) {}
});

// Load Saved Theme
try {
  if (localStorage.getItem("portfolio-theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }
} catch (_) {}

// Scroll Reveal Animation
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(el => {
  revealObserver.observe(el);
});

// Back To Top Button
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 500);
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Dynamic Copyright Year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Contact Email
const CONTACT_EMAIL = "tanuutomar02@gmail.com";

// Contact Form
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const subject = encodeURIComponent(
    "Portfolio contact from " + data.get("name")
  );

  const body = encodeURIComponent(
    "Name: " + data.get("name") +
    "\nEmail: " + data.get("email") +
    "\n\nMessage:\n" + data.get("message")
  );

  if (!CONTACT_EMAIL || CONTACT_EMAIL === "REPLACE_WITH_CONFIRMED_EMAIL") {
    document.getElementById("formHint").textContent =
      "Please add your correct email address in script.js.";
    return;
  }

  // Open Email App
  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  document.getElementById("formHint").textContent =
    "Your email app should open with the message ready to send.";
});
