<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $configuracion = Utils::comprobarDatosEnviados(['id', 'tamanoLetra', 'claveSesion']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Actualiza la configuración en la base de datos
    $database->preparePut($configuracion['datos'], 'configuraciones', $configuracion['claveSesion']);

    $response = ['OK' => OK_PUT_CONFIGURACION];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);