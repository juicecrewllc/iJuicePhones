window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 100) {
        nav.style.background = "rgba(0,0,0,.75)";
    } else {
        nav.style.background = "rgba(0,0,0,.45)";
    }

});