/* * * * * * * * * * * * * * * * * * * * *

        CREACIÓN DE LA BD

* * * * * * * * * * * * * * * * * * * * */

DROP DATABASE IF EXISTS extplora;
CREATE DATABASE extplora;
USE extplora;

/* * * * * * * * * * * * * * * * * * * * *

        CREACIÓN DE TABLAS

* * * * * * * * * * * * * * * * * * * * */

-- Tabla zonas

CREATE TABLE zonas
(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL,
    numSitios INT NOT NULL
);

-- Tabla sitios

CREATE TABLE sitios
(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL,
    imagen VARCHAR(255) NOT NULL,
    coordX VARCHAR(255) NOT NULL,
    coordY VARCHAR(255) NOT NULL,
    fecha DATETIME NOT NULL,
    likes INT NOT NULL,
    idUsuario INT NOT NULL,
    idZona INT NOT NULL,

    CHECK (idZona > 0 AND idZona < 24)
);

-- Tabla usuarios

CREATE TABLE usuarios
(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    passwd VARCHAR(255) NOT NULL,
    foto VARCHAR(255) NOT NULL,
    fecha DATETIME NOT NULL
);

-- Tabla comentarios

CREATE TABLE comentarios
(
    id INT PRIMARY KEY AUTO_INCREMENT,
    texto TEXT NOT NULL,
    fecha DATETIME NOT NULL,
    idUsuario INT NOT NULL,
    idSitio INT NOT NULL
);

-- Tabla sesiones

CREATE TABLE sesiones
(
    claveSesion VARCHAR(255) PRIMARY KEY,
    fecha DATETIME NOT NULL,
    idUsuario INT NOT NULL
);

-- Tabla configuraciones

CREATE TABLE configuraciones
(
    id INT PRIMARY KEY AUTO_INCREMENT,
    modoOscuro BOOLEAN NOT NULL,
    tamanoLetra INT NOT NULL,
    idUsuario INT NOT NULL
);

-- Tabla mensajes

CREATE TABLE mensajes
(
    id INT PRIMARY KEY AUTO_INCREMENT,
    texto TEXT NOT NULL,
    fecha DATETIME NOT NULL,
    idUsuario INT NOT NULL,
    idReceptor INT NOT NULL
);

-- Tabla posts

CREATE TABLE posts
(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(255) NOT NULL,
    texto TEXT NOT NULL,
    fecha DATETIME NOT NULL,
    idUsuario INT
);

-- Tabla comentariosPost

CREATE TABLE comentariosPost
(
    id INT PRIMARY KEY AUTO_INCREMENT,
    texto TEXT NOT NULL,
    fecha DATETIME NOT NULL,
    idUsuario INT,
    idPost INT NOT NULL
);

/* * * * * * * * * * * * * * * * * * * * *

        CREACIÓN DE CLAVES FORÁNEAS

* * * * * * * * * * * * * * * * * * * * */

-- FK de sitios a zonas

ALTER TABLE sitios ADD CONSTRAINT fk_sitios_zonas
FOREIGN KEY (idZona) REFERENCES zonas(id)
ON DELETE CASCADE;

-- FK de sitios a usuarios

ALTER TABLE sitios ADD CONSTRAINT fk_sitios_usuarios
FOREIGN KEY (idUsuario) REFERENCES usuarios(id)
ON DELETE CASCADE;

-- FK de comentarios a sitios

ALTER TABLE comentarios ADD CONSTRAINT fk_comentarios_sitios
FOREIGN KEY (idSitio) REFERENCES sitios(id)
ON DELETE CASCADE;

-- FK de comentarios a usuarios

ALTER TABLE comentarios ADD CONSTRAINT fk_comentarios_usuarios
FOREIGN KEY (idUsuario) REFERENCES usuarios(id)
ON DELETE CASCADE;

-- FK de sesiones a usuarios

ALTER TABLE sesiones ADD CONSTRAINT fk_sesiones_usuarios
FOREIGN KEY (idUsuario) REFERENCES usuarios(id)
ON DELETE CASCADE;

-- FK de configuraciones a usuarios

ALTER TABLE configuraciones ADD CONSTRAINT fk_configuraciones_usuarios
FOREIGN KEY (idUsuario) REFERENCES usuarios(id)
ON DELETE CASCADE;

-- FKs de mensajes a usuarios

ALTER TABLE mensajes ADD CONSTRAINT fk_mensajes_usuarios_1
FOREIGN KEY (idUsuario) REFERENCES usuarios(id)
ON DELETE CASCADE;

ALTER TABLE mensajes ADD CONSTRAINT fk_mensajes_usuarios_2
FOREIGN KEY (idReceptor) REFERENCES usuarios(id)
ON DELETE CASCADE;

-- FK de posts a usuarios

ALTER TABLE posts ADD CONSTRAINT fk_posts_usuarios
FOREIGN KEY (idUsuario) REFERENCES usuarios(id)
ON DELETE CASCADE;

-- FK de comentariosPost a usuarios

ALTER TABLE comentariosPost ADD CONSTRAINT fk_comentariosPost_usuarios
FOREIGN KEY (idUsuario) REFERENCES usuarios(id)
ON DELETE CASCADE;

-- FK de comentariosPost a posts

ALTER TABLE comentariosPost ADD CONSTRAINT fk_comentariosPost_posts
FOREIGN KEY (idPost) REFERENCES posts(id)
ON DELETE CASCADE;

/* * * * * * * * * * * * * * * * * * * * *

        PROCEDURES

* * * * * * * * * * * * * * * * * * * * */

/* Se usa en el trigger decrementarNumSitiosUsuarios, decrementa
el número de sitios en la tabla zonas cuando el usuario elimina
su cuenta */

DELIMITER //

CREATE PROCEDURE procDecrementarNumSitios(
    IN p_idUsuario INT
)
BEGIN
    DECLARE fin INT DEFAULT 0;
    DECLARE v_numSitios INT;
    DECLARE v_idZona INT;
    
    DECLARE cur CURSOR FOR
        SELECT COUNT(id), idZona
        FROM sitios
        WHERE idUsuario = p_idUsuario
        GROUP BY idZona;
    
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET fin = 1;
    
    OPEN cur;
    
    bucle: LOOP
        FETCH cur INTO v_numSitios, v_idZona;
        IF fin THEN
            LEAVE bucle;
        END IF;
        
        UPDATE zonas
        SET numSitios = numSitios - v_numSitios
        WHERE id = v_idZona;
    END LOOP;
    
    CLOSE cur;
END//

DELIMITER ;

/* * * * * * * * * * * * * * * * * * * * *

        TRIGGERS

* * * * * * * * * * * * * * * * * * * * */

-- Incrementa el número de sitios de una zona al crear un sitio

DELIMITER //

CREATE TRIGGER incrementarNumSitios
AFTER INSERT ON sitios
FOR EACH ROW
BEGIN
    UPDATE zonas
    SET numSitios = numSitios + 1
    WHERE id = NEW.idZona;
END//

DELIMITER ;

-- Decrementa el número de sitios de una zona al eliminar un sitio

DELIMITER //

CREATE TRIGGER decrementarNumSitios
AFTER DELETE ON sitios
FOR EACH ROW
BEGIN
    UPDATE zonas
    SET numSitios = numSitios - 1
    WHERE id = OLD.idZona;
END//

DELIMITER ;

/* Decrementa la cantidad de sitios en la tabla
zonas al eliminar a un usuario */

DELIMITER //

CREATE TRIGGER decrementarNumSitiosUsuario
BEFORE DELETE ON usuarios
FOR EACH ROW
BEGIN
    CALL procDecrementarNumSitios(OLD.id);
END//

DELIMITER ;

/* Actualiza el número de sitios en la tabla zonas
al actualizar la zona de un sitio */

DELIMITER //

CREATE TRIGGER actualizarNumSitios
AFTER UPDATE ON sitios
FOR EACH ROW
BEGIN
    UPDATE zonas
    SET numSitios = numSitios - 1
    WHERE id = OLD.idZona;

    UPDATE zonas
    SET numSitios = numSitios + 1
    WHERE id = NEW.idZona;
END//

DELIMITER ;

-- Añade la configuración del usuario al crearlo

DELIMITER //

CREATE TRIGGER crearConfiguracion
AFTER INSERT ON usuarios
FOR EACH ROW
BEGIN
    INSERT INTO configuraciones(modoOscuro, tamanoLetra, idUsuario)
    VALUES (0, 16, NEW.id);
END//

DELIMITER ;

/* * * * * * * * * * * * * * * * * * * * *

        INSERTS

* * * * * * * * * * * * * * * * * * * * */

-- Zonas

INSERT INTO zonas(nombre, numSitios) VALUES
('Sierra de Gata', 0),
('Las Hurdes', 0),
('Valle del Ambroz', 0),
('Valle del Jerte', 0),
('La Vera', 0),
('Valle del Alagón', 0),
('Plasencia - Monfragüe', 0),
('Campo Arañuelo', 0),
('Alcántara - Sierra de San Pedro', 0),
('Llanos de Cáceres', 0),
('Trujillo - Miajadas', 0),
('Villuercas - Ibores - Jara', 0),
('Badajoz - Lácara - Baldíos', 0),
('Tierras de Mérida', 0),
('Vegas Altas del Guadiana', 0),
('La Serena', 0),
('La Siberia', 0),
('Tierra de Barros', 0),
('Olivenza', 0),
('Sierra Suroeste', 0),
('Zafra - Río Bodión', 0),
('Campiña Sur', 0),
('Tentudía', 0);