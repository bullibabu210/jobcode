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
-- Table structure for table `skill_details`
--

DROP TABLE IF EXISTS `skill_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skill_details` (
  `id` int NOT NULL AUTO_INCREMENT,
  `soft_name` varchar(150) NOT NULL,
  `soft_ver` varchar(50) DEFAULT NULL,
  `last_used` varchar(20) DEFAULT NULL,
  `exp_years` int DEFAULT '0',
  `exp_months` int DEFAULT '0',
  `users_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_skill_details_user` (`users_id`),
  CONSTRAINT `fk_skill_details_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skill_details`
--

LOCK TABLES `skill_details` WRITE;
/*!40000 ALTER TABLE `skill_details` DISABLE KEYS */;
INSERT INTO `skill_details` VALUES (1,'Python','','2024-01',4,5,1,'2025-11-18 13:37:06','2025-11-18 13:37:06'),(2,'Angular',NULL,'2024-01',5,5,1,'2025-11-18 13:37:25','2025-11-18 13:37:25'),(3,'figma','','2025-12',6,4,5,'2025-12-18 13:16:35','2025-12-18 13:16:35'),(4,'photoshop','8','2025-12',5,3,5,'2025-12-18 13:16:58','2025-12-18 13:16:58'),(5,'Angular','12','2025-12',5,3,6,'2025-12-30 11:51:23','2025-12-30 11:51:23'),(6,'Angular','16','2025-12',6,0,6,'2025-12-30 11:51:44','2025-12-30 11:51:44'),(7,'reactjs','12','2025-12',4,2,6,'2025-12-30 11:52:35','2025-12-30 11:52:35'),(8,'html5','5','2025-12',6,2,6,'2025-12-30 11:52:59','2025-12-30 11:52:59'),(9,'typescript',NULL,'2025-12',6,2,6,'2025-12-30 11:53:12','2025-12-30 11:53:12'),(10,'css3','3','2025-12',7,4,6,'2025-12-30 11:53:25','2025-12-30 11:53:25'),(11,'mysql','10','2025-12',8,4,6,'2025-12-30 11:53:49','2025-12-30 11:53:49');
/*!40000 ALTER TABLE `skill_details` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-05 12:45:11
