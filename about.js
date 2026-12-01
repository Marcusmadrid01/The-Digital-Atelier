
/* THE DIGITAL ATELIER
   About Page Animation
*/

const animatedTitle = document.querySelector(".animated-title");

if (animatedTitle) {
    animatedTitle.style.opacity = "0";
    animatedTitle.style.transform = "translateY(20px)";
    animatedTitle.style.transition = "opacity 1s ease, transform 1s ease";

    window.addEventListener("load", function() {
        animatedTitle.style.opacity = "1";
        animatedTitle.style.transform = "translateY(0)";
    });
}
