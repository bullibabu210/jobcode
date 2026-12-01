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
  KEY `idx_skill_user` (`users_id`),
  KEY `idx_skill_users` (`users_id`),
  CONSTRAINT `fk_skill_details_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skill_details`
--

LOCK TABLES `skill_details` WRITE;
/*!40000 ALTER TABLE `skill_details` DISABLE KEYS */;
INSERT INTO `skill_details` VALUES (12,'html5','5','2026-01',10,5,7,'2026-01-15 17:19:35','2026-01-15 17:19:35'),(13,'css3','3','2026-01',10,2,7,'2026-01-15 17:19:49','2026-01-15 17:19:49'),(14,'Angular','16','2026-01',3,2,7,'2026-01-15 17:20:04','2026-01-15 17:20:04'),(15,'Angular','17','2026-01',10,4,7,'2026-01-15 17:20:21','2026-01-15 17:20:21'),(16,'bootstrap','5','2026-01',10,3,7,'2026-01-15 17:20:38','2026-01-15 17:20:38'),(17,'reactjs','15','2026-01',2,1,7,'2026-01-15 17:20:56','2026-01-15 17:20:56'),(18,'figma','','2026-01',5,3,7,'2026-01-15 17:21:29','2026-01-15 17:21:29'),(19,'adobe-xd',NULL,'2025-01',4,2,7,'2026-01-15 17:21:53','2026-01-15 17:21:53'),(20,'Angular','10','2026-02',5,3,8,'2026-02-01 16:49:31','2026-02-01 16:49:31'),(21,'Angular','11','2026-02',5,3,8,'2026-02-01 16:49:46','2026-02-01 16:49:46'),(22,'Angular','12','2026-02',3,3,8,'2026-02-01 16:50:01','2026-02-01 16:50:01'),(23,'typescript',NULL,'2026-02',5,2,8,'2026-02-01 16:51:17','2026-02-01 16:51:17'),(24,'bootstrap',NULL,'2026-02',4,1,8,'2026-02-01 16:51:40','2026-02-01 16:51:40');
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

-- Dump completed on 2026-10-26 17:20:18
