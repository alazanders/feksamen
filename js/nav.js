// open and close the mobile menu
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileNav = document.getElementById("mobile-nav");

  if (!menuToggle || !mobileNav) return;

  const openMenu = () => {
    mobileNav.classList.add("is-open");
    mobileNav.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeMenu = () => {
    mobileNav.classList.remove("is-open");
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  menuToggle.addEventListener("click", openMenu);

  if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
  }

  // close when a link is clicked
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // close on escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
});
