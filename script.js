// Fade-in effect on scroll
const elements = document.querySelectorAll(".hero, .card, .features h2, .benefits h2");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  elements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Example: Button alert
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Feature coming soon!");
  });
});
