<?php

require '../require.php';

try {

    // Comprueba que los datos existan
    $datos = Utils::comprobarDatosEnviadosGet(['idPost']);

    // Gestiona las operaciones con la base de datos
    $database = new Database();

    // Obtiene los datos de todos los comentarios de un sitio
    $sql = 'SELECT comentariosPost.id, comentariosPost.texto,
    comentariosPost.fecha, usuarios.id AS idUsuario, usuarios.nombre AS nombreUsuario
    FROM comentariosPost
    INNER JOIN posts ON comentariosPost.idPost = posts.id
    INNER JOIN usuarios ON comentariosPost.idUsuario = usuarios.id
    WHERE posts.id = :id';

    $response = $database->getAll($sql, [':id' => $datos['idPost']]);

} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);