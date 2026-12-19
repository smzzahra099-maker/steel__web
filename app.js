
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    function openMenu() {
        navMenu.classList.add("show");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "بستن منو");
    }

    function closeMenu() {
        navMenu.classList.remove("show");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "باز کردن منو");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.contains("show");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    // بستن منو بعد از انتخاب لینک
    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    // بستن منو با کلیک بیرون
    document.addEventListener("click", (event) => {

        if (
            !navMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // بستن با کلید Escape
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // بستن منو هنگام رفتن به دسکتاپ
    window.addEventListener("resize", () => {

        if (window.innerWidth > 850) {
            closeMenu();
        }

    });

}
