<?php

// Contiene funciones que automatizan tareas en el código
class Utils {

    /* * * * * * * * * * * * * * * * * * *
    
        FUNCIONES PARA COMPROBAR DATOS

        Valida que los datos existan

    * * * * * * * * * * * * * * * * * * */

    // Valida que los datos existan (método get) y los retorna
    public static function comprobarDatosEnviadosGet(array $datosEnviados): array {

        foreach ($datosEnviados as $datoEnviado) {

            if (isset($_GET[$datoEnviado])) {
                $datos[$datoEnviado] = $_GET[$datoEnviado];
            } else {
                throw new Exception(ERROR_NO_DATOS);
            }
        }

        return $datos;
    }

    // Valida que los datos existan (params) y los retorna
    public static function comprobarDatosEnviados(array $datosEnviados): array {

        // Obtiene los datos de la aplicación como un array asociativo
        $params = json_decode(file_get_contents('php://input'), true);

        foreach ($datosEnviados as $datoEnviado) {

            if (isset($params[$datoEnviado])) {

                if ($datoEnviado !== 'claveSesion') {
                    $datos['datos'][':' . $datoEnviado] = trim($params[$datoEnviado]);
                } else {
                    $datos[$datoEnviado] = trim($params[$datoEnviado]);
                }
            } else {
                throw new Exception(ERROR_NO_DATOS);
            }
        }

        return $datos;
    }

    // Valida que los datos no estén vacíos
    public static function comprobarDatosVacios(array $datos) {
        
        foreach ($datos as $dato) {
            if (empty($dato) && $dato != 0) {
                throw new Exception(ERROR_DATOS_VACIOS);
            }
        }
    }

    /* * * * * * * * * * * * * * * * * * *
    
        FUNCIONES PARA VALIDAR DATOS

        Validan el formato de los
        datos

    * * * * * * * * * * * * * * * * * * */

    // Valida el formato del email
    public static function esEmailCorrecto(string $email) {

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new Exception(ERROR_EMAIL_FORMATO_INCORRECTO);
        }
    }

    // Valida el formato de la contraseña
    public static function esPasswordCorrecta(string $passwd) {

        if (strlen($passwd) < 8) {
            throw new Exception(ERROR_PASSWORD_FORMATO_INCORRECTO);
        }
    }

    /* * * * * * * * * * * * * * * * * * *
    
        OTRAS FUNCIONES

    * * * * * * * * * * * * * * * * * * */

    // Obtiene la fecha actual
    public static function getFechaActual(): string {
        $fecha = new DateTime('now', new DateTimeZone('Europe/Madrid'));
        return $fecha->format('Y-m-d H:i:s');
    }
}