function mostrarHistoria() {
    const historia = document.getElementById("historia");

    if (historia.style.display === "block") {
        historia.style.display = "none";
    } else {
        historia.style.display = "block";

        historia.scrollIntoView({
            behavior: "smooth"
        });
    }
}