<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['claveSesion']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene el id del usuario
    $idUsuario = $database->getIdUsuario($datos['claveSesion']);

    /* Obtiene todos los usuarios con los que el usuario haya
    intercambiado al menos un mensaje */
    $sql = 'SELECT DISTINCT usuarios.id, usuarios.nombre, usuarios.email, usuarios.foto
    FROM usuarios INNER JOIN mensajes ON usuarios.id = mensajes.idReceptor
    WHERE mensajes.idUsuario = :idUsuario';

    $response = $database->getAll($sql, [':idUsuario' => $idUsuario]);

} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);