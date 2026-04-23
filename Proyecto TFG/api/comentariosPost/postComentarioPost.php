<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $comentario = Utils::comprobarDatosEnviados(['texto', 'idPost', 'claveSesion']);
    $comentario['datos'][':fecha'] = Utils::getFechaActual();

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Inserta un comentario en la base de datos
    $database->preparePost($comentario['datos'], 'comentariosPost', $comentario['claveSesion']);

    $response = ['OK' => OK_POST_COMENTARIO];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);