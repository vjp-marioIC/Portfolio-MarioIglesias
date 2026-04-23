<?php

// Datos para la conexión con la base de datos

define('CONEXION_HOST', 'localhost');
define('CONEXION_DB', 'extplora');
define('CONEXION_USER', 'userExtplora');
define('CONEXION_PASSWORD', '1234');

// Códigos de error de utils.php

define('ERROR_DATOS_VACIOS', 'Error: Uno o más datos obligatorios están vacíos.');
define('ERROR_EMAIL_FORMATO_INCORRECTO', 'Error: El email tiene un formato incorrecto.');
define('ERROR_PASSWORD_FORMATO_INCORRECTO', 'Error: La contraseña debe tener al menos 8 caracteres.');

// Códigos de error de database.class.php

define('ERROR_POST', 'Error: No se ha podido insertar la fila en la base de datos.');
define('ERROR_PUT', 'Error: No se ha podido actualizar la fila en la base de datos.');
define('ERROR_DELETE', 'Error: No se ha podido eliminar la fila de la base de datos.');

define('ERROR_SESION_INVALIDA', 'Error: La sesión no es válida.');
define('ERROR_NO_AUTOR', 'Error: No eres el autor de este elemento.');

// Códigos de error de los controladores

define('ERROR_NO_DATOS', 'Error: Uno o más datos obligatorios no han sido introducidos.');

// Códigos de error de los usuarios y las sesiones

define('ERROR_USUARIO_EXISTENTE', 'Error: El usuario introducido ya existe.');
define('ERROR_USUARIO_INEXISTENTE', 'Error: El usuario introducido no existe.');
define('ERROR_PASSWORD_INCORRECTA', 'Error: La contraseña introducida es incorrecta.');

// Códigos de error de las imágenes

define('ERROR_IMAGEN_GUARDADO', 'Error: La imagen no se ha guardado en la ruta.');
define('ERROR_NO_IMAGEN', 'Error: No has enviado una imagen.');

// Mensajes de éxito

define('OK_POST_IMAGEN', 'Imagen guardada con éxito.');

define('OK_GET_SESION', 'Sesión iniciada correctamente.');
define('OK_DELETE_SESION', 'Sesión eliminada correctamente.');

define('OK_POST_SITIO', 'Sitio añadido correctamente.');
define('OK_PUT_SITIO', 'Sitio actualizado correctamente.');
define('OK_DELETE_SITIO', 'Sitio eliminado correctamente.');

define('OK_POST_USUARIO', 'Usuario añadido correctamente.');
define('OK_PUT_USUARIO', 'Usuario actualizado correctamente.');
define('OK_DELETE_USUARIO', 'Usuario eliminado correctamente.');

define('OK_POST_POST', 'Post añadido correctamente.');
define('OK_PUT_POST', 'Post actualizado correctamente.');
define('OK_DELETE_POST', 'Post eliminado correctamente.');

define('OK_POST_MENSAJE', 'Mensaje añadido correctamente.');
define('OK_PUT_MENSAJE', 'Mensaje actualizado correctamente.');
define('OK_DELETE_MENSAJE', 'Mensaje eliminado correctamente.');

define('OK_PUT_CONFIGURACION', 'Configuración actualizada correctamente.');

define('OK_POST_COMENTARIO', 'Comentario añadido correctamente.');
define('OK_PUT_COMENTARIO', 'Comentario actualizado correctamente.');
define('OK_DELETE_COMENTARIO', 'Comentario eliminado correctamente.');