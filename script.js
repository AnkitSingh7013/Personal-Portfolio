const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

var typed = new Typed("#element", {
  strings: ["MERN Stack Developer", "Software Developer"],
  typeSpeed: 50,
});
