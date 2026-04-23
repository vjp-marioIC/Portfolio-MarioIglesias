<?php

require '../require.php';

// Gestiona las operaciones con la base de datos
$database = new Database();

// Obtiene los datos de todas las zonas
$response = $database->getAll('SELECT * FROM zonas');

// Envía la respuesta a la aplicación
echo json_encode($response);