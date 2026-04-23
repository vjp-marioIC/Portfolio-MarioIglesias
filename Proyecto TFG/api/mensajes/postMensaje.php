<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $mensaje = Utils::comprobarDatosEnviados(['texto', 'idReceptor', 'claveSesion']);
    $mensaje['datos'][':fecha'] = Utils::getFechaActual();

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Inserta un mensaje en la base de datos
    $database->preparePost($mensaje['datos'], 'mensajes', $mensaje['claveSesion']);

    $response = ['OK' => OK_POST_MENSAJE];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);