const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdown = document.querySelector(".dropdown");
const nav = document.querySelector("nav");
let closeTimer;

const openMenu = () =>
{
    clearTimeout(closeTimer);
    dropdown.showPopover();
}

const closeMenu = () =>
{
    closeTimer = setTimeout(() =>
    {
        if (dropdown.matches(":popover-open"))
        {
            dropdown.hidePopover();
        }
    }, 150);
}

[dropdownToggle, dropdown].forEach((element) =>
{
    element.addEventListener("pointerenter", (e) =>
    {
        if (e.pointerType === "mouse")
        {
            openMenu();
        }
    });
});

nav.addEventListener("mouseleave", closeMenu);

nav.addEventListener("focusout", (e) =>
{
    const isFocusInside = nav.contains(e.relatedTarget);

    if (!isFocusInside && dropdown.matches(":popover-open"))
    {
        dropdown.hidePopover();
    }
});

document.addEventListener("keydown", (e) =>
{
    if (e.key === "Escape" && dropdown.matches(":popover-open"))
    {
        dropdown.hidePopover();
        dropdownToggle.focus();
    }
});

/* Skip page transition if target link is same as current page */

window.addEventListener("pageswap", (e) =>
{
    if (e.viewTransition && e.activation?.entry?.url === window.location.href)
    {
        e.viewTransition.skipTransition();
    }
});