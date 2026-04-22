-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: elpisito
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `imagenes_inmueble`
--

DROP TABLE IF EXISTS `imagenes_inmueble`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `imagenes_inmueble` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `activo` int DEFAULT NULL,
  `alt_imagen` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  `inmueble` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKg5fqse1ohnrqw4eketuy6uif0` (`nombre`),
  KEY `FK9982ynvx51etbkqddbv55kdfm` (`inmueble`),
  CONSTRAINT `FK9982ynvx51etbkqddbv55kdfm` FOREIGN KEY (`inmueble`) REFERENCES `inmuebles` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `imagenes_inmueble`
--

LOCK TABLES `imagenes_inmueble` WRITE;
/*!40000 ALTER TABLE `imagenes_inmueble` DISABLE KEYS */;
INSERT INTO `imagenes_inmueble` VALUES (4,1,'cocina soleada','1764680133782.jpg',2),(5,1,'baño grande','1764680238384.jpg',1),(7,1,'Salon','1764749932137.jpg',3);
/*!40000 ALTER TABLE `imagenes_inmueble` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inmobiliarias`
--

DROP TABLE IF EXISTS `inmobiliarias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inmobiliarias` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `activo` int DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `representante` varchar(255) DEFAULT NULL,
  `telefono` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK82vfhio283idf07o1t88mt0fc` (`logo`),
  UNIQUE KEY `UK1q30i1fhly6jnigc4htduh05d` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inmobiliarias`
--

LOCK TABLES `inmobiliarias` WRITE;
/*!40000 ALTER TABLE `inmobiliarias` DISABLE KEYS */;
INSERT INTO `inmobiliarias` VALUES (1,1,'Arbeteta.jpg','Arbeteta','José Luís Arbeteta','12345678'),(2,1,'Artea.jpg','Artea','María Luisa Fernández','12345678'),(3,0,'Chalets-bizkaia.jpg','Chalets Bizkaia','Margarita Robles','12345678');
/*!40000 ALTER TABLE `inmobiliarias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inmuebles`
--

DROP TABLE IF EXISTS `inmuebles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inmuebles` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `activo` int DEFAULT NULL,
  `amueblado` int DEFAULT NULL,
  `apertura` varchar(255) DEFAULT NULL,
  `ascensor` int DEFAULT NULL,
  `balcones` varchar(255) DEFAULT NULL,
  `banhos` varchar(255) DEFAULT NULL,
  `calefaccion` varchar(255) DEFAULT NULL,
  `claim` varchar(255) DEFAULT NULL,
  `descripcion` varchar(3500) DEFAULT NULL,
  `gadget` int DEFAULT NULL,
  `garajes` varchar(255) DEFAULT NULL,
  `habitaciones` varchar(255) DEFAULT NULL,
  `jardin` int DEFAULT NULL,
  `nombre_via` varchar(255) DEFAULT NULL,
  `numero` varchar(255) DEFAULT NULL,
  `oportunidad` int DEFAULT NULL,
  `orientacion` varchar(255) DEFAULT NULL,
  `piscina` int DEFAULT NULL,
  `planta` varchar(255) DEFAULT NULL,
  `portada` int DEFAULT NULL,
  `precio` double DEFAULT NULL,
  `puerta` varchar(255) DEFAULT NULL,
  `superficie_construida` double DEFAULT NULL,
  `superficie_util` double DEFAULT NULL,
  `tendedero` int DEFAULT NULL,
  `trastero` int DEFAULT NULL,
  `via` varchar(255) DEFAULT NULL,
  `tipo` bigint DEFAULT NULL,
  `poblacion` bigint DEFAULT NULL,
  `operacion` bigint DEFAULT NULL,
  `inmobiliaria` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKcs1i8omrwkr2pq3155pxn6qdp` (`tipo`),
  KEY `FKbsltt65sdkybknkr8nb7qn43s` (`poblacion`),
  KEY `FK2bn1118dujtjmuwfxsgxu6prn` (`operacion`),
  KEY `FKdv7e1kvol5bmdx2u783107cbn` (`inmobiliaria`),
  CONSTRAINT `FK2bn1118dujtjmuwfxsgxu6prn` FOREIGN KEY (`operacion`) REFERENCES `operaciones` (`id`),
  CONSTRAINT `FKbsltt65sdkybknkr8nb7qn43s` FOREIGN KEY (`poblacion`) REFERENCES `poblaciones` (`id`),
  CONSTRAINT `FKcs1i8omrwkr2pq3155pxn6qdp` FOREIGN KEY (`tipo`) REFERENCES `tipos` (`id`),
  CONSTRAINT `FKdv7e1kvol5bmdx2u783107cbn` FOREIGN KEY (`inmobiliaria`) REFERENCES `inmobiliarias` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inmuebles`
--

LOCK TABLES `inmuebles` WRITE;
/*!40000 ALTER TABLE `inmuebles` DISABLE KEYS */;
INSERT INTO `inmuebles` VALUES (1,1,1,'EXTERIOR',0,'2','2','CENTRAL','Maravilloso piso','La descripcion',0,'1','2',0,'General Espino','34',0,'SUR',0,'BAJA',1,200000,'A',75,70,1,1,'CALLE',1,8,1,1),(2,1,0,'INTERIOR',1,'0','1','GASOLEO','Excelente piso','La descripcion',0,'0','1',0,'Marques del puerto','12',1,'NORTE',0,'SEGUNDA',1,185000,'C',60,58,1,0,'AVENIDA',1,1,1,3),(3,1,0,'EXTERIOR',1,'1','1','ELÉCTRICA','Junto a la costa','La descripcion',0,'1','3',0,'Pio Baroja','11',1,'SUROSESTE',0,'TERCERA',1,230000,'B',80,75,0,1,'PLAZA',1,2,1,1),(4,1,0,'SEMIEXTERIOR',1,'1','2','CENTRAL','Oportunidad Única','La descripcion',0,'1','2',0,'Cervantes','65',1,'SUR',0,'CUARTA',0,320000,'4B',90,80,1,1,'CALLE',1,5,1,2);
/*!40000 ALTER TABLE `inmuebles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `operaciones`
--

DROP TABLE IF EXISTS `operaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `operaciones` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `activo` int DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKj5yf66xmnggj72tbwid38x712` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `operaciones`
--

LOCK TABLES `operaciones` WRITE;
/*!40000 ALTER TABLE `operaciones` DISABLE KEYS */;
INSERT INTO `operaciones` VALUES (1,1,'Venta'),(2,1,'Alquiler'),(3,0,'Traspaso');
/*!40000 ALTER TABLE `operaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `poblaciones`
--

DROP TABLE IF EXISTS `poblaciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `poblaciones` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `activo` int DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  `provincia` bigint DEFAULT NULL,
  `cp` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK85knhvwuvvfyq2l9hnx49msak` (`nombre`),
  KEY `FKed2mfrtnivr1wcnmq335c4ldf` (`provincia`),
  CONSTRAINT `FKed2mfrtnivr1wcnmq335c4ldf` FOREIGN KEY (`provincia`) REFERENCES `provincias` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `poblaciones`
--

LOCK TABLES `poblaciones` WRITE;
/*!40000 ALTER TABLE `poblaciones` DISABLE KEYS */;
INSERT INTO `poblaciones` VALUES (1,1,'Mungia',4,'48993'),(2,1,'Algorta',4,'48991'),(3,1,'Bilbao',4,'48421'),(4,1,'Sopelana',4,'48444'),(5,1,'Móstoles',2,'24511'),(6,1,'Getafe',2,'21778'),(7,1,'Alcorrón',2,'28990'),(8,1,'Dos Hermanas',1,'35189'),(9,1,'Villasena DE Mena',6,'09456'),(10,1,'Villarcayo',6,'09127'),(11,0,'Manises',3,'56345');
/*!40000 ALTER TABLE `poblaciones` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `provincias`
--

DROP TABLE IF EXISTS `provincias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `provincias` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `activo` int DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKotj7kmq4jxw8xre8265k3tvxj` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `provincias`
--

LOCK TABLES `provincias` WRITE;
/*!40000 ALTER TABLE `provincias` DISABLE KEYS */;
INSERT INTO `provincias` VALUES (1,1,'Sevilla'),(2,1,'Madrid'),(3,1,'Valencia'),(4,1,'Vizcaya'),(5,1,'Barcelona'),(6,1,'Burgos'),(7,0,'Badajoz');
/*!40000 ALTER TABLE `provincias` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `tipos`
--

DROP TABLE IF EXISTS `tipos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tipos` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nombre` varchar(255) NOT NULL,
  `activo` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKecx6bwunje4k8ju98gs8vkcr9` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tipos`
--

LOCK TABLES `tipos` WRITE;
/*!40000 ALTER TABLE `tipos` DISABLE KEYS */;
INSERT INTO `tipos` VALUES (1,'Piso',1),(2,'Lonja vacía',1),(3,'Chalet adpsado',1),(4,'Chalet',1),(5,'Parcela garaje',1),(6,'Casa rural',0),(7,'Lonja Industrial',1);
/*!40000 ALTER TABLE `tipos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario_inmueble`
--

DROP TABLE IF EXISTS `usuario_inmueble`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario_inmueble` (
  `usuario_id` bigint NOT NULL,
  `inmueble_id` bigint NOT NULL,
  PRIMARY KEY (`usuario_id`,`inmueble_id`),
  KEY `FKdvv7s8bwi29h9abb149dk88v8` (`inmueble_id`),
  CONSTRAINT `FK15lxurupk96wmy1iqvxrbkkck` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`),
  CONSTRAINT `FKdvv7s8bwi29h9abb149dk88v8` FOREIGN KEY (`inmueble_id`) REFERENCES `inmuebles` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario_inmueble`
--

LOCK TABLES `usuario_inmueble` WRITE;
/*!40000 ALTER TABLE `usuario_inmueble` DISABLE KEYS */;
INSERT INTO `usuario_inmueble` VALUES (5,2),(5,3);
/*!40000 ALTER TABLE `usuario_inmueble` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `activo` int DEFAULT NULL,
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `password_open` varchar(255) DEFAULT NULL,
  `rol` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKkfsp0s1tflm1cwlj8idhqsad0` (`email`),
  UNIQUE KEY `UKio49vjba68pmbgpy9vtw8vm81` (`nombre`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,5,'pepito@gmail.com','Pepito','$2a$10$5QkbPntqRSTZKLnS4ZOHPemcI.mSzS9UAsk.g2u8t/A5j6sgEH4Ge','1234','ROLE_USER'),(1,6,'morty@gmail.com','Morty','$2a$10$t2RY0EZe1UrRMZ27QG83gu25C.G7dcTXgqnXpUnRa9sM4/2f73ktG','5678','ROLE_USER'),(1,7,'burns@gmail.com','Burns','$2a$10$rvQQWsu3wVi5IqXvTTz8AeM4EuD.QOcF.LCcd/MGEnDg9A3agVpWe','money','ROLE_SUPER_ADMIN'),(1,8,'maggie@gmail.com','Maggie','$2a$10$Y.a6.zWc7QS/sMNrXBQO9OeGZpzGWOSgWrXnOJ7ihI07KQQ.4hoAm','chupete','ROLE_USER'),(1,9,'federico@gmail.com','Federico','$2a$10$5t2ZT9R2WmhqjYVidlPEPOgNJblGT3Q1n0z9uVn.2geZlgEMkZ3gC','1234','ROLE_USER');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-17 10:37:52
