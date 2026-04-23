<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['id']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene los datos del usuario
    $sql = 'SELECT nombre, email, foto
    FROM usuarios WHERE id = :id';

    $response = $database->get($sql, [':id' => $datos['id']]);

} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);