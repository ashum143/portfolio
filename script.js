// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

// Close mobile menu when a link is clicked
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    const icon = menuToggle.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 120;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

    if (navLink) {
      if (scrollPos >= top && scrollPos < top + height) {
        navLink.classList.add("active");
      } else {
        navLink.classList.remove("active");
      }
    }
  });
});

// Contact Form Handler (opens user's email client with pre-filled details)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

  window.location.href = `mailto:ashutoshmaurya526@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "Opening your email client to send the message...";
  contactForm.reset();
});

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Cursor-reactive animations for About & Skills sections (desktop only)
if (window.matchMedia("(pointer: fine)").matches) {
  // 1. Spotlight glow + subtle tilt on About & Skill cards
  const interactiveCards = document.querySelectorAll(".info-card, .skill-category");

  interactiveCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      const rotateX = ((y / rect.height) - 0.5) * -6;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 2. Magnetic wave animation on all Skill buttons when moving cursor in Skills section
  const skillsSection = document.getElementById("skills");
  const skillButtons = document.querySelectorAll(".skill-tags span");

  skillsSection.addEventListener("mousemove", (e) => {
    skillButtons.forEach((btn) => {
      const rect = btn.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;

      const deltaX = e.clientX - btnCenterX;
      const deltaY = e.clientY - btnCenterY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance < 120) {
        const strength = (120 - distance) / 120;
        const moveX = deltaX * strength * 0.22;
        const moveY = deltaY * strength * 0.22;
        const scale = 1 + strength * 0.12;
        btn.style.transform = `translate(${moveX}px, ${moveY}px) scale(${scale})`;
      } else {
        btn.style.transform = "";
      }
    });
  });

  skillsSection.addEventListener("mouseleave", () => {
    skillButtons.forEach((btn) => {
      btn.style.transform = "";
    });
  });
}