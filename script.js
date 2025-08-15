// Custom Cursor
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// Cursor hover effects
document
  .querySelectorAll("a, button, .project-card, .social-link, .menu-btn")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
    });

    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
    });
  });

// Cursor click effect
document.addEventListener("mousedown", () => {
  cursor.classList.add("click");
});

document.addEventListener("mouseup", () => {
  cursor.classList.remove("click");
});

// Typing Effect
const typed = new Typed("#typing-text", {
  strings: [
    "Web Developer",
    "UI/UX Designer",
    "Creative Coder",
    "Problem Solver",
  ],
  typeSpeed: 50,
  backSpeed: 30,
  loop: true,
  showCursor: true,
  cursorChar: "|",
  smartBackspace: true,
});

// Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector("nav ul");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuBtn.innerHTML = navLinks.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

// Close menu when clicking on a link
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Form Submission
const form = document.getElementById("contact-form");
const formSuccess = document.querySelector(".form-success");
const closeSuccess = document.getElementById("close-success");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Simulate form submission
  setTimeout(() => {
    formSuccess.classList.add("active");
  }, 1000);
});

closeSuccess.addEventListener("click", () => {
  formSuccess.classList.remove("active");
  form.reset();

  // Reset form labels
  document.querySelectorAll(".form-group").forEach((group) => {
    const input = group.querySelector(".form-control");
    if (!input.value) {
      group.classList.remove("active");
    }
  });
});

// Form label animation
document.querySelectorAll(".form-control").forEach((input) => {
  input.addEventListener("focus", () => {
    input.parentElement.classList.add("active");
  });

  input.addEventListener("blur", () => {
    if (!input.value) {
      input.parentElement.classList.remove("active");
    }
  });

  // Check on page load if inputs have values
  if (input.value) {
    input.parentElement.classList.add("active");
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

// Project card hover effect
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

// Floating elements animation
const floatingElements = document.querySelectorAll(".floating-element");
floatingElements.forEach((el, index) => {
  // Randomize animation duration and delay
  const duration = 15 + Math.random() * 10;
  const delay = Math.random() * 5;

  el.style.animationDuration = `${duration}s`;
  el.style.animationDelay = `${delay}s`;
});

// Scroll reveal animation
const animateOnScroll = () => {
  const elements = document.querySelectorAll(
    ".about-content, .project-card, .contact-container"
  );

  elements.forEach((el) => {
    const elementPosition = el.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;

    if (elementPosition < screenPosition) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
};

// Set initial state
document
  .querySelectorAll(".about-content, .project-card, .contact-container")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
  });

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);
