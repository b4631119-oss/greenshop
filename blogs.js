
const navItems = document.querySelectorAll(".account-nav__item");

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    navItems.forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
  });
});
const dialog = document.querySelector(".auth-dialog");
const openBtn = document.querySelector(".header__login-btn");
const closeBtn = document.querySelector(".auth-dialog__close-btn");

const tabs = document.querySelectorAll(".auth-dialog__tab");
const sections = document.querySelectorAll(".auth-dialog__section");

if (openBtn) openBtn.addEventListener("click", () => dialog.showModal());
if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("auth-dialog__tab--active"));
    sections.forEach(s => (s.style.display = "none"));

    tab.classList.add("auth-dialog__tab--active");
    sections[index].style.display = "block";
  });
});