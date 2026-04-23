<?php

// Gestiona la subida de imágenes
class Imagen {
    private string $imagen;
    private string $rutaTemporal;
    private string $rutaDestino;

    // Inicializa los atributos
    public function __construct(string $endpoint) {
        $this->imagen = basename($_FILES['imagen']['name']);
        $this->rutaTemporal = $_FILES['imagen']['tmp_name'];
        $this->rutaDestino = '../../imagenes/' . $endpoint;
    }

    // Guarda la imagen en el proyecto
    public function guardarImagen() {

        $ruta = $this->rutaDestino . $this->imagen;

        // Si existe la imagen, le asigna un número al final
        if (is_file($ruta)) {
            $i = 1;

            /* Busca la posición del último punto existente en el nombre de
            la imagen, que será el que precede al tipo de extensión del mismo,
            e introduzco el substring '(1)' en dicha posición. Por ejemplo,
            imagen.jpg pasaría a llamarse imagen(1).jpg */
            $this->imagen = substr_replace($this->imagen, '(' . $i . ')', strrpos($this->imagen, '.'), 0);

            // Compruebo que tampoco exista esa imagen
            while (is_file($this->rutaDestino . $this->imagen)) {
                $i++;

                /* Reemplaza el número entre paréntesis por la siguiente cifra. Por ejemplo,
                imagen(10).jpg pasaría a llamarse imagen(11).jpg */
                $this->imagen = substr_replace($this->imagen, $i, strrpos($this->imagen, $i - 1), strlen($i - 1));
            }

            $ruta = $this->rutaDestino . $this->imagen;
        }

        // Guarda la imagen en la ruta
        if (move_uploaded_file($this->rutaTemporal, $ruta) === false) {
            throw new Exception(ERROR_IMAGEN_GUARDADO);
        }
    }

    // Obtener el nombre de la imagen
    public function getNombre(): string {
        return $this->imagen;
    }
}