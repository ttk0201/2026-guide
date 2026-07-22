window.onload = function () {

    const menuBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("closeBtn");
    const menu = document.getElementById("menu");

    menuBtn.addEventListener("click", function () {
        menu.classList.add("active");
        menuBtn.setAttribute("aria-expanded", "true");
    });

    closeBtn.addEventListener("click", function () {
        menu.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
    });

};