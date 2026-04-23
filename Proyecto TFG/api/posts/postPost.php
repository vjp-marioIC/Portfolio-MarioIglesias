<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $post = Utils::comprobarDatosEnviados(['nombre', 'texto', 'claveSesion']);
    $post['datos'][':fecha'] = Utils::getFechaActual();

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Inserta un post en la base de datos
    $database->preparePost($post['datos'], 'posts', $post['claveSesion']);

    $response = ['OK' => OK_POST_POST];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);