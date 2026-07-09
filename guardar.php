<?php
include("conexion1.php");

if(isset($_POST['enviar_pedido'])){

    $nombre = $_POST['nombre'];
    $telefono = $_POST['telefono'];
    $direccion = $_POST['direccion'];
    $plato = $_POST['plato'];
    $bebida = $_POST['bebida'];
    $cantidad = $_POST['cantidad'];
    $comentario = $_POST['comentario'];

    $sql = "INSERT INTO pedidos(nombre,telefono,direccion,plato,bebida,cantidad,comentario)
    VALUES ('$nombre','$telefono','$direccion','$plato','$bebida','$cantidad','$comentario')";

      $conexion->query($sql);
}


if (isset($_POST['reserbacion_mesa'])){

    $nombre = $_POST['nombre'];
    $fecha = $_POST['fecha'];
    $telefono = $_POST['telefono'];
    $hora = $_POST['hora'];
    $persona = $_POST['persona'];

    $sql = "INSERT INTO mesa(nombre,fecha,telefono,hora,persona)
    VALUES ('$nombre','$fecha','$telefono','$hora','$persona')";

    $conexion->query($sql);
}



if (isset($_POST['enviar_comentario'])){

    $nombre = $_POST['nombre'];
    $comentario = $_POST['comentario'];
    $calificacion = $_POST['calificacion'];

    $sql = "INSERT INTO comentario(nombre,comentarios,calificacion)
    VALUES('$nombre','$comentario','$calificacion')";

   $conexion->query($sql);
}

?>