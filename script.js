alert("¡Welcome to my portafolio!");


function cambiarTexto() {
    let parrafo = document.getElementById("texto-sobre-mi");
    parrafo.textContent = "Thanks for reading and taking a look at my portfolio ;) ! I'm Dylan, and I'm learning to code at Riwi.";
}


function mostrarMensaje() {
    let mensaje = document.getElementById("mensaje-extra");

    if (mensaje.style.display === "none") {
        mensaje.style.display = "block";
    } else {
        mensaje.style.display = "none";
    }
}
