<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $parametros = Utils::comprobarDatosEnviadosGet(['email', 'passwd']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene el id de un usuario y su contraseña
    $sql = 'SELECT id, passwd FROM usuarios WHERE email = :email';
    $datos = $database->get($sql, [':email' => $parametros['email']]);

    // Comprueba si hay resultado
    if ($datos === false) {
        throw new Exception(ERROR_USUARIO_INEXISTENTE);
    }

    // Valida la contraseña
    if (password_verify($parametros['passwd'], $datos['passwd']) === false) {
        throw new Exception(ERROR_PASSWORD_INCORRECTA);
    }

    // Elimina la sesión anterior del usuario
    $database->delete('sesiones', [':idUsuario' => $datos['id']]);

    // Crea una sesión nueva
    $fecha = Utils::getFechaActual();
    $sesion = password_hash(rand(1000, 10000) . $parametros['email'] . $fecha, PASSWORD_DEFAULT);

    // Añade la sesión a la base de datos
    $database->post('sesiones', [
        ':claveSesion' => $sesion,
        ':idUsuario' => $datos['id'],
        ':fecha' => $fecha
    ]);

    // Obtiene la configuración del usuario
    $sql = 'SELECT modoOscuro, tamanoLetra FROM configuraciones WHERE idUsuario = :idUsuario';
    $configuracion = $database->get($sql, [':idUsuario' => $datos['id']]);

    $response = [
        'OK' => OK_GET_SESION,
        'sesion' => $sesion,
        'modoOscuro' => $configuracion['modoOscuro'],
        'tamanoLetra' => $configuracion['tamanoLetra'],
        'idUsuario' => $datos['id']
    ];

} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);