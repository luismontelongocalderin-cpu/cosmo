// Toggle the mobile menu by adding or removing the "open" class
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

menuButton.addEventListener("click", function () {
    mainNav.classList.toggle("open");
});

// Close the menu after clicking a link (mobile)
mainNav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        mainNav.classList.remove("open");
    }
});