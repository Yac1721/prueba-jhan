// Obtener los elementos
const preloader = document.getElementById("preloader");
const contenido = document.getElementById("contenido");

// Cuando la página termine de cargar
window.onload = function () {

    // Esperar 2 segundos
    setTimeout(function () {

        // Ocultar el preloader
        preloader.style.display = "none";

        // Mostrar el contenido
        contenido.style.display = "block";

    }, 1000);

};

