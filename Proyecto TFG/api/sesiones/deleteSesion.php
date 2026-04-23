<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['claveSesion']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene el id del usuario
    $idUsuario = $database->getIdUsuario($datos['claveSesion']);

    // Elimina una sesión
    $database->delete('sesiones', [':idUsuario' => $idUsuario]);

    $response = ['OK' => OK_DELETE_SESION];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);