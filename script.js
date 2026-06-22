window.addEventListener("scroll", function () {
  const header = document.querySelector(".header");
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 8px 24px rgba(0,0,0,0.25)";
  } else {
    header.style.boxShadow = "none";
  }
});
