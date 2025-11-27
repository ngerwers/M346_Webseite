// galerie.js
document.addEventListener("DOMContentLoaded", function() {
    const galerie = document.querySelectorAll(".galerie img");
    const overlay = document.getElementById("overlay");
    const overlayImg = document.querySelector(".overlay-img");
    const closeBtn = document.querySelector(".overlay .close");

    galerie.forEach(img => {
        img.addEventListener("click", function() {
            overlay.style.display = "flex";
            overlayImg.src = this.src;
        });
    });

    closeBtn.addEventListener("click", function() {
        overlay.style.display = "none";
        overlayImg.src = "";
    });

    // Overlay schließen, wenn man außerhalb des Bildes klickt
    overlay.addEventListener("click", function(e) {
        if(e.target === overlay) {
            overlay.style.display = "none";
            overlayImg.src = "";
        }
    });
});
