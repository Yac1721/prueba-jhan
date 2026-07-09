 // ============================================
// FORMULARIO DE PEDIDO
// ============================================
document.getElementById("formPedido")
.addEventListener("submit", function(event){

    // Evita que la página se recargue al enviar el formulario
    event.preventDefault();

    const formulario = event.target;

    // Guardamos los valores del formulario en variables
    // para poder usarlos luego en el mensaje de WhatsApp
    const nombre = formulario.nombre.value;
    const telefono = formulario.telefono.value;
    const direccion = formulario.direccion.value;
    const plato = formulario.plato.value;
    const bebida = formulario.bebida.value;
    const cantidad = formulario.cantidad.value;
    const comentario = formulario.comentario.value;

    // FormData junta automáticamente todos los campos del formulario
    // para enviarlos al PHP
    const datos = new FormData(formulario);

    // Esta bandera le dice al PHP: "esto es un pedido"
    datos.append("enviar_pedido", "1");

    // Enviamos los datos al servidor (guardar.php) para guardarlos en MySQL
    fetch("guardar.php", {
        method: "POST",
        body: datos
    })
    .then(response => response.text())
    .then(data => {

        // Armamos el mensaje que se enviará por WhatsApp
        const mensaje =
`Hola Magariño  Pedidos 🍽️

👤 Nombre: ${nombre}
📞 Telefono: ${telefono}
📍 Direccion: ${direccion}
🍛 Plato: ${plato}
🥤 Bebida: ${bebida}
🔢 Cantidad: ${cantidad}
💬 Comentario: ${comentario}`;

        // Armamos el link de WhatsApp con el mensaje ya codificado
        const url = "https://wa.me/51912392809?text=" + encodeURIComponent(mensaje);

        // Abrimos WhatsApp en una pestaña nueva
        window.open(url, "_blank");

        // Avisamos al usuario que todo salió bien
        alert("Pedido enviado correctamente");

        // Limpiamos el formulario
        formulario.reset();

    })
    .catch(error => {
        console.log(error);
        alert("Error al enviar el pedido");
    });

});


// ============================================
// FORMULARIO DE RESERVA DE MESA
// ============================================
document.getElementById("formReserva")
.addEventListener("submit", function(event){

    event.preventDefault();

    const formulario = event.target;

    const nombre = formulario.nombre.value;
    const fecha = formulario.fecha.value;
    const telefono = formulario.telefono.value;
    const hora = formulario.hora.value;
    const persona = formulario.persona.value;

    const datos = new FormData(formulario);

    // Bandera para el PHP: "esto es una reserva"
    datos.append("reserbacion_mesa", "1");

    fetch("guardar.php", {
        method: "POST",
        body: datos
    })
    .then(response => response.text())
    .then(data => {

        const mensaje =
`Hola Magariño Reserva de Mesa  📅

👤 Nombre: ${nombre}
📅 Fecha: ${fecha}
⏰ Hora: ${hora}
📞 Telefono: ${telefono}
👥 Personas: ${persona}`;

        const url = "https://wa.me/51912392809?text=" + encodeURIComponent(mensaje);

        window.open(url, "_blank");

        alert("Reserva enviada correctamente");

        formulario.reset();

    })
    .catch(error => {
        console.log(error);
        alert("Error al enviar la reserva");
    });

});


// ============================================
// FORMULARIO DE COMENTARIOS
// ============================================
document.getElementById("formComentario")
.addEventListener("submit", function(event){

    event.preventDefault();

    const formulario = event.target;

    const nombre = formulario.nombre.value;
    const comentario = formulario.comentario.value;
    const calificacion = formulario.calificacion.value;

    const datos = new FormData(formulario);

    // Bandera para el PHP: "esto es un comentario"
    datos.append("enviar_comentario", "1");

    fetch("guardar.php", {
        method: "POST",
        body: datos
    })
    .then(response => response.text())
    .then(data => {

        // Aquí no enviamos WhatsApp, solo avisamos que se guardó
        alert("¡Gracias por tu comentario!");

        formulario.reset();

    })
    .catch(error => {
        console.log(error);
        alert("Error al enviar el comentario");
    });

});