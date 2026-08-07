
function openMenu() {
    document.getElementById("sideMenu").classList.add("open");
}

function closeMenu() {
    document.getElementById("sideMenu").classList.remove("open");
}

window.onload = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};