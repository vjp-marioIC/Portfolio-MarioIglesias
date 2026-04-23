<?php

// Gestiona todas las operaciones con la base de datos
class Database {

    private PDO $conexion;

    // Inicializa la conexión
    public function __construct() {
        $this->conexion = $this->conectar();
    }

    // Establece la conexión con la base de datos
    private function conectar() {
        $bd = 'mysql:host=' . CONEXION_HOST . ';dbname=' . CONEXION_DB;
        $usuario = CONEXION_USER;
        $password = CONEXION_PASSWORD;
        $opciones = [
            PDO::MYSQL_ATTR_INIT_COMMAND => 'SET NAMES utf8',
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_PERSISTENT => true
        ];

        try {
            $conexion = new PDO($bd, $usuario, $password, $opciones);
            return $conexion;
        } catch(PDOException $exc) {
            die('Error de conexión: ' . $exc->getMessage());
        }
    }

    /* * * * * * * * * * * * * * * * * * *
    
        FUNCIONES DE LA BASE DE DATOS

        Todos los parámetros tienen el
        siguiente formato:
        [':parámetro' => $valor]

    * * * * * * * * * * * * * * * * * * */

    // Realiza una consulta que retorna una única fila de la base de datos
    public function get(string $sql, array $parametros = []) {
        $consulta = $this->conexion->prepare($sql);

        if (empty($parametros)) {
            $consulta->execute();
        } else {
            $consulta->execute($parametros);
        }

        return $consulta->fetch(PDO::FETCH_ASSOC);
    }

    // Realiza una consulta que retorna más de una fila de la base de datos
    public function getAll(string $sql, array $parametros = []) {
        $consulta = $this->conexion->prepare($sql);

        if (empty($parametros)) {
            $consulta->execute();
        } else {
            $consulta->execute($parametros);
        }

        return $consulta->fetchAll(PDO::FETCH_ASSOC);
    }

    // Inserta nuevos valores en la base de datos
    public function post(string $tabla, array $parametros) {
        $sql = "INSERT INTO $tabla
        /* Elimina todos los caracteres ':' de los campos */
        (" . str_replace(':', '', implode(', ', array_keys($parametros))) . ')
        VALUES (' . implode(', ', array_keys($parametros)) . ')';

        if ($this->conexion->prepare($sql)->execute($parametros) === false) {
            throw new Exception(ERROR_POST);
        }
    }

    // Actualiza una fila de la base de datos
    // OBLIGATORIO que uno de los parámetros sea 'id'
    public function put(string $tabla, array $parametros) {
        $claves = [];
        $sql = "UPDATE $tabla SET ";

        foreach (array_keys($parametros) as $clave) {
            if ($clave !== ':id') {
                $claves[] = str_replace(':', '', $clave) . ' = ' . $clave;
            }
        }
        
        $sql = $sql . implode(', ', $claves) . ' WHERE id = :id';

        if ($this->conexion->prepare($sql)->execute($parametros) === false) {
            throw new Exception(ERROR_PUT);
        }
    }

    // Elimina datos de la base de datos
    public function delete(string $tabla, array $parametro) {
        $sql = "DELETE FROM $tabla WHERE "
        . str_replace(':', '', array_key_first($parametro)) . ' = ' . array_key_first($parametro);

        /* Controla que si estamos borrando una sesión no salte la excepción, debido a que
        siempre se intenta borrar la sesión previa a la hora de crear la nueva, incluso
        si no existiera */
        if ($this->conexion->prepare($sql)->execute($parametro) === false && $tabla !== 'sesiones') {
            throw new Exception(ERROR_DELETE);
        }
    }

    /* * * * * * * * * * * * * * * * * * *
    
        FUNCIONES PREPARE

        Automatizan las tareas de
        gran parte de los
        controladores

    * * * * * * * * * * * * * * * * * * */

    // Automatiza la inserción de datos
    public function preparePost(array $datos, string $tabla, string $claveSesion) {

        // Comprueba que los datos no estén vacíos
        Utils::comprobarDatosVacios($datos);

        // Obtiene el id del usuario
        $datos[':idUsuario'] = $this->getIdUsuario($claveSesion);

        // Inserta una fila en la base de datos
        $this->post($tabla, $datos);
    }

    // Automatiza la actualización de datos
    public function preparePut(array $datos, string $tabla, string $claveSesion) {

        // Comprueba que los datos no estén vacíos
        Utils::comprobarDatosVacios($datos);

        // Obtiene el id del usuario
        $datos[':idUsuario'] = $this->getIdUsuario($claveSesion);

        // Comprueba que los datos pertenezcan al usuario
        $this->esAutor($tabla, $datos[':id'], $datos[':idUsuario']);

        // Actualiza los datos en la base de datos
        $this->put($tabla, $datos);
    }

    // Automatiza la eliminación de datos
    public function prepareDelete(string|int $id, string $claveSesion, string $tabla) {

        // Obtiene el id del usuario
        $idUsuario = $this->getIdUsuario($claveSesion);

        // Comprueba que los datos pertenezcan al usuario
        $this->esAutor($tabla, $id, $idUsuario);

        // Elimina los datos de la base de datos
        $this->delete($tabla, [':id' => $id]);
    }

    /* * * * * * * * * * * * * * * * * * *
    
        FUNCIONES SERVIDOR-BD

        Realizan funciones concretas
        con la base de datos

    * * * * * * * * * * * * * * * * * * */

    // Retorna el id del usuario
    public function getIdUsuario(string $claveSesion) {
        $sql = 'SELECT idUsuario FROM sesiones WHERE claveSesion = :claveSesion';

        $datos = $this->get($sql, [':claveSesion' => $claveSesion]);

        if ($datos === false) {
            throw new Exception(ERROR_SESION_INVALIDA);
        } else {
            return $datos['idUsuario'];
        }
    }

    // Comprueba si el usuario es el autor de una fila de la base de datos
    public function esAutor(string $tabla, string|int $idTabla, string|int $idUsuario) {
        $sql = "SELECT $tabla.id FROM $tabla
        INNER JOIN usuarios ON $tabla.idUsuario = usuarios.id
        WHERE usuarios.id = :idUsuario AND $tabla.id = :idTabla";

        $esAutor = $this->get($sql, [
            ':idUsuario' => $idUsuario,
            ':idTabla' => $idTabla
        ]);

        if ($esAutor === false) {
            throw new Exception(ERROR_NO_AUTOR);
        }
    }
}