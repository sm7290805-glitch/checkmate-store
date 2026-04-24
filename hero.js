// ================= HERO SLIDER =================

let slides = document.querySelectorAll(".slide");
let index = 0;

// Auto slide
function startSlider() {
  setInterval(() => {
    // remove active from current
    slides[index].classList.remove("active");

    // move to next
    index = (index + 1) % slides.length;

    // add active to next
    slides[index].classList.add("active");

  }, 4000); // 4 seconds
}

// Init after page loads
document.addEventListener("DOMContentLoaded", () => {
  slides = document.querySelectorAll(".slide");

  if (slides.length > 0) {
    startSlider();
  }
});