<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['id']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene los datos de todos los sitios del usuario
    $sql = 'SELECT sitios.id, sitios.nombre,
    sitios.imagen, sitios.coordX, sitios.coordY,
    sitios.fecha, sitios.likes, sitios.idUsuario,
    sitios.idZona, usuarios.nombre AS nombreUsuario, zonas.nombre AS nombreZona
    FROM usuarios
    INNER JOIN sitios ON sitios.idUsuario = usuarios.id
    INNER JOIN zonas ON sitios.idZona = zonas.id
    WHERE usuarios.id = :id';

    $response = $database->getAll($sql, [':id' => $datos['id']]);

} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);