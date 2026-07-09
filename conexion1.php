<?php 

$servidor ='localhost';
$usuario = 'root';
$contraseña ='';
$basedatos ='restaurante';

$conexion = new mysqli($servidor,$usuario,$contraseña,$basedatos);

if ($conexion->connect_error){
    die("Error de conexión:" .$conexion->connect_error);
}

$conexion->set_charset("utf8");

?>