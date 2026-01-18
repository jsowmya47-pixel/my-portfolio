/* Cursor Glow */
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

/* Mobile Menu */
function toggleMenu(){
  document.getElementById("nav").classList.toggle("show");
}

/* Scroll Reveal */
ScrollReveal().reveal("section", {
  distance: "60px",
  duration: 1000,
  origin: "bottom",
  interval: 200
});

/* Skill Bar Animation */
const bars = document.querySelectorAll(".bar div");
window.addEventListener("scroll", () => {
  bars.forEach(bar => {
    const width = bar.getAttribute("data-width");
    bar.style.width = width;
  });
});

/* Magnetic Hover */
document.querySelectorAll(".magnetic").forEach(el => {
  el.addEventListener("mousemove", e => {
    el.style.transform = "scale(1.05)";
  });
  el.addEventListener("mouseleave", () => {
    el.style.transform = "scale(1)";
  });
});
