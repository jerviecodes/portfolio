const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdown = document.querySelector(".dropdown");
const nav = document.querySelector("nav");

const openMenu = () =>
{
    dropdownToggle.setAttribute("aria-expanded", "true");
    dropdown.removeAttribute("hidden");
}

const closeMenu = () =>
{
    dropdownToggle.setAttribute("aria-expanded", "false");
    dropdown.setAttribute("hidden", "");
}

dropdownToggle.addEventListener("mouseenter", openMenu);
dropdownToggle.addEventListener("click", openMenu);

nav.addEventListener("mouseleave", closeMenu);

document.addEventListener("keydown", (e) =>
{
    if (e.key === "Escape" && !dropdown.hasAttribute("hidden"))
    {
        closeMenu();
        dropdownToggle.focus();
    }
})