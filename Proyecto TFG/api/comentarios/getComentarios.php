<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['idSitio']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene los datos de todos los comentarios de un sitio
    $sql = 'SELECT comentarios.id, comentarios.texto,
    comentarios.fecha, comentarios.idUsuario, usuarios.nombre AS nombreUsuario
    FROM comentarios
    INNER JOIN sitios ON comentarios.idSitio = sitios.id
    INNER JOIN usuarios ON comentarios.idUsuario = usuarios.id
    WHERE sitios.id = :id';

    $response = $database->getAll($sql, [':id' => $datos['idSitio']]);

} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);