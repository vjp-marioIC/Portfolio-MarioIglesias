<?php

require '../require.php';
require_once 'imagen.class.php';

try {

    // Verifica si se ha enviado una imagen
    if (isset($_FILES['imagen'])) {

        $imagen = new Imagen('imgUsuarios/');
        $imagen->guardarImagen();
        $response = ['OK' => OK_POST_IMAGEN, 'nombre' => $imagen->getNombre()];

    } else {
        throw new Exception(ERROR_NO_IMAGEN);
    }
} catch (Exception $exc) {
    $response = ['error' => $exc->getMessage()];
}

// Envía la respuesta a la aplicación
echo json_encode($response);