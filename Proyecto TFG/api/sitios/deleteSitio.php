<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['id', 'claveSesion']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Elimina un sitio
    $database->prepareDelete($datos['id'], $datos['claveSesion'], 'sitios');

    $response = ['OK' => OK_DELETE_SITIO];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);