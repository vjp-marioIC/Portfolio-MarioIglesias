<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $sitio = Utils::comprobarDatosEnviados(['id']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene el número de likes de un sitio
    $sql = 'SELECT likes FROM sitios WHERE id = :id';
    $datos = $database->get($sql, [':id' => $sitio['datos'][':id']]);

    // Incrementa en 1 el número de likes
    $numLikes = $datos['likes'] + 1;

    // Actualiza un sitio en la base de datos
    $database->put('sitios', [
        ':id' => $sitio['datos'][':id'],
        ':likes' => $numLikes
    ]);

    $response = ['OK' => OK_PUT_SITIO];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);