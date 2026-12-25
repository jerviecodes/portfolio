const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdown = document.querySelector(".dropdown");
const nav = document.querySelector("nav");

const isOpen = () => !dropdown.hasAttribute("hidden");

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

const toggleMenu = () => isOpen() ? closeMenu() : openMenu();

dropdownToggle.addEventListener("pointerenter", (e) =>
{
    if (e.pointerType === "mouse")
    {
        openMenu();
    }
});

dropdownToggle.addEventListener("click", toggleMenu);
nav.addEventListener("mouseleave", closeMenu);

document.addEventListener("keydown", (e) =>
{
    if (e.key === "Escape" && isOpen())
    {
        closeMenu();
        dropdownToggle.focus();
    }
});

document.addEventListener("click", (e) =>
{
    const isClickInside =
        dropdown.contains(e.target) || dropdownToggle.contains(e.target);

    if (isOpen() && !isClickInside)
    {
        e.preventDefault();
        e.stopPropagation();
        closeMenu();
    }
}, true);

nav.addEventListener("focusout", (e) =>
{
    const isFocusMovingInside =
        dropdown.contains(e.relatedTarget) || dropdownToggle.contains(e.relatedTarget);

    if (!isFocusMovingInside)
    {
        closeMenu();
    }
});
