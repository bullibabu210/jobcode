-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: job_portal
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
-- Table structure for table `keyskills`
--

DROP TABLE IF EXISTS `keyskills`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `keyskills` (
  `keyskill_id` int NOT NULL AUTO_INCREMENT,
  `users_id` int NOT NULL,
  `skill_name` varchar(150) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`keyskill_id`),
  KEY `fk_keyskills_user` (`users_id`),
  KEY `idx_keyskill_user` (`users_id`),
  KEY `idx_keyskill_users` (`users_id`),
  FULLTEXT KEY `ft_skill_name` (`skill_name`),
  CONSTRAINT `fk_keyskills_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `keyskills`
--

LOCK TABLES `keyskills` WRITE;
/*!40000 ALTER TABLE `keyskills` DISABLE KEYS */;
INSERT INTO `keyskills` VALUES (21,7,'HTML','2026-01-15 17:19:04','2026-01-15 17:19:04'),(22,7,'Sass / SCSS','2026-01-15 17:19:04','2026-01-15 17:19:04'),(23,7,'Figma','2026-01-15 17:19:04','2026-01-15 17:19:04'),(24,7,'Angular CLI','2026-01-15 17:19:04','2026-01-15 17:19:04'),(25,7,'Angular Material','2026-01-15 17:19:04','2026-01-15 17:19:04'),(26,7,'Bootstrap','2026-01-15 17:19:04','2026-01-15 17:19:04'),(27,7,'Angular','2026-01-15 17:19:04','2026-01-15 17:19:04'),(28,7,'Angular Routing','2026-01-15 17:19:04','2026-01-15 17:19:04'),(29,7,'React.js','2026-01-15 17:19:04','2026-01-15 17:19:04'),(30,8,'Angular 10/11/12+','2026-02-01 16:49:02','2026-02-01 16:49:02'),(31,8,'Node JS','2026-02-01 16:49:02','2026-02-01 16:49:02'),(32,8,'Express.js','2026-02-01 16:49:02','2026-02-01 16:49:02'),(33,8,'TypeScript','2026-02-01 16:49:02','2026-02-01 16:49:02'),(34,8,'MongoDB','2026-02-01 16:49:02','2026-02-01 16:49:02'),(35,8,'Redis DB','2026-02-01 16:49:02','2026-02-01 16:49:02');
/*!40000 ALTER TABLE `keyskills` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-26 17:20:13
