<?php

require '../require.php';

// Gestiona las operaciones con la base de datos
$database = new Database();

// Obtiene los datos de todos los sitios
$sql = 'SELECT sitios.id, sitios.nombre,
sitios.imagen, sitios.coordX, sitios.coordY,
sitios.fecha, sitios.likes, sitios.idUsuario,
sitios.idZona, usuarios.nombre AS nombreUsuario, zonas.nombre AS nombreZona
FROM sitios
INNER JOIN usuarios ON sitios.idUsuario = usuarios.id
INNER JOIN zonas ON sitios.idZona = zonas.id';

$response = $database->getAll($sql);

// Envía la respuesta a la aplicación
echo json_encode($response);