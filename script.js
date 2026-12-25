// Mobile hamburger menu
var button = document.querySelector(".menu-btn");
var menu = document.querySelector(".menu");

button.addEventListener("click", function () {
  var open = menu.classList.toggle("open");
  button.setAttribute("aria-expanded", open);
});

// Close the menu after tapping a link
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("open");
    button.setAttribute("aria-expanded", false);
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
