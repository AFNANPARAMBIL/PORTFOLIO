// Afnan's portfolio interactions — beginner-friendly vanilla JavaScript

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Smooth scrolling is also enabled in CSS. This makes in-page links predictable.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Typing animation in the hero section
const typedText = document.getElementById("typedText");
const words = ["Python", "Data Analytics", "Web Development", "Applied AI"];
let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeWords() {
  const currentWord = words[wordIndex];
  typedText.textContent = currentWord.substring(0, letterIndex);

  if (!deleting && letterIndex < currentWord.length) {
    letterIndex++;
    setTimeout(typeWords, 105);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typeWords, 55);
  } else {
    deleting = !deleting;
    if (!deleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeWords, deleting ? 1200 : 250);
  }
}
typeWords();

// Reveal sections when they enter the screen
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Highlight the navigation link for the section currently on screen
const pageSections = document.querySelectorAll("main section[id]");
function updateActiveLink() {
  let currentSection = "home";
  pageSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) currentSection = section.id;
  });
  navItems.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
}
window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

// Light/dark theme toggle. The selected theme stays for this browser session.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightModeOn = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightModeOn ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightModeOn ? "Switch to dark mode" : "Switch to light mode");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Certificate placeholders should not jump to the top of the page.
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Replace this placeholder with your real certificate file or verification URL.");
  });
});

// Contact form: validate locally only. No backend or message sending is connected.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const requiredFields = contactForm.querySelectorAll("[required]");
  let formIsValid = true;

  requiredFields.forEach((field) => {
    field.classList.remove("invalid");
    if (!field.value.trim() || (field.type === "email" && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(field.value.trim()))) {
      field.classList.add("invalid");
      formIsValid = false;
    }
  });

  if (formIsValid) {
    formFeedback.textContent = "All fields look valid. This demo does not send messages — connect a backend to enable delivery.";
    formFeedback.style.color = "#78D6A3";
  } else {
    formFeedback.textContent = "Please complete every field and enter a valid email address.";
    formFeedback.style.color = "#ff8585";
  }
});

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
