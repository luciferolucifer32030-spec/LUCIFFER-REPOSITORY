document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });

  // 2. Form Submission Handling
  const signupForm = document.getElementById("signupForm");
  const emailInput = document.getElementById("emailInput");
  const formMessage = document.getElementById("formMessage");

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (email) {
      formMessage.style.color = "#16a34a"; // Green success color
      formMessage.textContent = `Thanks! We've sent an invite to ${email}.`;
      emailInput.value = "";
    } else {
      formMessage.style.color = "#dc2626"; // Red error color
      formMessage.textContent = "Please enter a valid email address.";
    }
  });
});
