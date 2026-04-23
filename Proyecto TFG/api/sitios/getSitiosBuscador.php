<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['nombre', 'idZona']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene los datos de un sitio
    $sql = 'SELECT sitios.id, sitios.nombre,
    sitios.imagen, sitios.coordX, sitios.coordY,
    sitios.fecha, sitios.likes, sitios.idUsuario,
    sitios.idZona, usuarios.nombre AS nombreUsuario, zonas.nombre AS nombreZona
    FROM usuarios
    INNER JOIN sitios ON sitios.idUsuario = usuarios.id
    INNER JOIN zonas ON sitios.idZona = zonas.id
    WHERE (sitios.nombre LIKE :nombre) AND (sitios.idZona = :idZona)';

    $response = $database->getAll($sql, [
        ':nombre' => '%' . $datos['nombre'] . '%',
        ':idZona' => $datos['idZona']
    ]);

} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);