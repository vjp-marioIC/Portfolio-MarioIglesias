<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $sitio = Utils::comprobarDatosEnviados(['id', 'nombre', 'imagen', 'coordX', 'coordY', 'idZona', 'claveSesion']);
    $sitio['datos'][':fecha'] = Utils::getFechaActual();
    $sitio['datos'][':likes'] = 0;

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Actualiza un sitio en la base de datos
    $database->preparePut($sitio['datos'], 'sitios', $sitio['claveSesion']);

    $response = ['OK' => OK_PUT_SITIO];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);