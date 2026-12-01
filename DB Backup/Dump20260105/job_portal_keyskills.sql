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
  CONSTRAINT `fk_keyskills_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `keyskills`
--

LOCK TABLES `keyskills` WRITE;
/*!40000 ALTER TABLE `keyskills` DISABLE KEYS */;
INSERT INTO `keyskills` VALUES (4,1,'HTML','2025-12-04 12:50:49','2025-12-04 12:50:49'),(5,1,'CSS','2025-12-04 12:50:49','2025-12-04 12:50:49'),(6,5,'Figma','2025-12-18 13:16:09','2025-12-18 13:16:09'),(7,5,'HTML','2025-12-18 13:16:09','2025-12-18 13:16:09'),(8,5,'CSS','2025-12-18 13:16:09','2025-12-18 13:16:09'),(9,5,'Adobe XD','2025-12-18 13:16:09','2025-12-18 13:16:09'),(10,5,'Adobe Photoshop','2025-12-18 13:16:09','2025-12-18 13:16:09'),(11,6,'Angular','2025-12-30 11:50:44','2025-12-30 11:50:44'),(12,6,'NgRx','2025-12-30 11:50:44','2025-12-30 11:50:44'),(13,6,'RxJS','2025-12-30 11:50:44','2025-12-30 11:50:44'),(14,6,'Angular Material','2025-12-30 11:50:44','2025-12-30 11:50:44'),(15,6,'Angular CLI','2025-12-30 11:50:44','2025-12-30 11:50:44'),(16,6,'Angular Forms (Template-driven & Reactive Forms)','2025-12-30 11:50:44','2025-12-30 11:50:44'),(17,6,'Dependency Injection in Angular','2025-12-30 11:50:44','2025-12-30 11:50:44'),(18,6,'Angular Testing (Jasmine, Karma)','2025-12-30 11:50:44','2025-12-30 11:50:44'),(19,6,'HTML','2025-12-30 11:50:44','2025-12-30 11:50:44'),(20,6,'CSS','2025-12-30 11:50:44','2025-12-30 11:50:44');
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

-- Dump completed on 2026-01-05 12:45:12
