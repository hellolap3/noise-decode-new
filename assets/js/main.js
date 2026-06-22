const menuButton = document.querySelector(".menu-button");
const siteMenu = document.querySelector(".site-menu");

if (menuButton && siteMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteMenu.classList.toggle("is-open");
    menuButton.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll('.site-menu a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    siteMenu?.classList.remove("is-open");
    menuButton?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});
