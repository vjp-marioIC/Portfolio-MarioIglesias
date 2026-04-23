<?php

require '../require.php';

// Gestiona las operaciones con la base de datos
$database = new Database();

// Obtiene los datos de todos los posts
$sql = 'SELECT posts.id, posts.nombre, posts.texto,
posts.fecha, usuarios.id AS idUsuario, usuarios.nombre AS nombreUsuario
FROM posts INNER JOIN usuarios ON posts.idUsuario = usuarios.id
ORDER BY posts.fecha DESC';

$response = $database->getAll($sql);

// Envía la respuesta a la aplicación
echo json_encode($response);