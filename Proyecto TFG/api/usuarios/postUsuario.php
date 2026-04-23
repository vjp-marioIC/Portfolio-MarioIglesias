<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $usuario = Utils::comprobarDatosEnviados(['nombre', 'email', 'passwd']);
    $usuario['datos'][':foto'] = 'fotoPerfilUsuario.jpg';
    $usuario['datos'][':fecha'] = Utils::getFechaActual();

    // Comprueba que los datos no estén vacíos
    Utils::comprobarDatosVacios($usuario['datos']);

    // Comprueba que el email tiene el formato correcto
    Utils::esEmailCorrecto($usuario['datos'][':email']);

    // Comprueba que la contraseña tiene el formato correcto
    Utils::esPasswordCorrecta($usuario['datos'][':passwd']);

    // Cifra la contraseña
    $usuario['datos'][':passwd'] = password_hash($usuario['datos'][':passwd'], PASSWORD_DEFAULT);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Comprueba que el email no exista en la base de datos
    $sql = 'SELECT id FROM usuarios WHERE email = :email';
    $siEmailExistente = $database->get($sql, [':email' => $usuario['datos'][':email']]);

    if ($siEmailExistente !== false) {
        throw new Exception(ERROR_USUARIO_EXISTENTE);
    }

    // Inserta un usuario en la base de datos
    $database->post('usuarios', $usuario['datos']);

    $response = ['OK' => OK_POST_USUARIO];
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);