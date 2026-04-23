<?php

// Cabeceras HTTP

// Permite el acceso al servidor
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept');

// Permite el uso de varios métodos HTTP
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');

// Especifica cómo devuelve los datos el servidor
header('Content-Type: application/json');