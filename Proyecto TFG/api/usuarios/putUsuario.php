<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $usuario = Utils::comprobarDatosEnviados(['nombre', 'foto', 'claveSesion']);

    // Comprueba que los datos no estén vacíos
    Utils::comprobarDatosVacios($usuario['datos']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene el id del usuario
    $idUsuario = $database->getIdUsuario($usuario['claveSesion']);

    // Añade el id del usuario al array
    $usuario['datos'][':id'] = $idUsuario;

    // Actualiza un usuario en la base de datos
    $database->put('usuarios', $usuario['datos']);

    $response = ['OK' => OK_PUT_USUARIO];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);