<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['idReceptor', 'claveSesion']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene el id del usuario
    $idUsuario = $database->getIdUsuario($datos['claveSesion']);

    // Obtiene todos los mensajes de 2 usuarios
    $sql = 'SELECT * FROM mensajes
    WHERE idUsuario IN (:idUsuario, :idReceptor)
    AND idReceptor IN (:idUsuario, :idReceptor)
    ORDER BY fecha';

    $response = $database->getAll($sql, [':idUsuario' => $idUsuario, ':idReceptor' => $datos['idReceptor']]);

} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);