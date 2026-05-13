const body = document.body;
const scrollUp = "scroll-up";
const scrollDown = "scroll-down";
let lastScroll = 0;

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;
    const expanded = $(".navbar-toggler").attr("aria-expanded");
    if (currentScroll <= 0) {
        body.classList.remove(scrollUp);
        return;
    }
    if (window.innerHeight+currentScroll >= document.body.offsetHeight) {
        body.classList.remove(scrollDown);
        return;   
    }
    if(expanded=="true"){
        return;
    }
    if (currentScroll > lastScroll && !body.classList.contains(scrollDown)) { // down
        body.classList.remove(scrollUp);
        body.classList.add(scrollDown);
    } else if ( currentScroll < lastScroll && !body.classList.contains(scrollUp) ) { // up
        body.classList.remove(scrollDown);
        body.classList.add(scrollUp);
    }
    lastScroll = currentScroll;
});