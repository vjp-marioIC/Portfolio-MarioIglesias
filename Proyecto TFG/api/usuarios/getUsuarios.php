<?php

require '../require.php';

// Gestiona las operaciones con la base de datos
$database = new Database();

// Obtiene los datos de todos los usuarios
$sql = 'SELECT id, nombre, email, foto FROM usuarios';

$response = $database->getAll($sql);

// Envía la respuesta a la aplicación
echo json_encode($response);