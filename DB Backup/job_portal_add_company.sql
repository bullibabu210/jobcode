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
-- Table structure for table `add_company`
--

DROP TABLE IF EXISTS `add_company`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `add_company` (
  `id` int NOT NULL AUTO_INCREMENT,
  `com_name` varchar(200) NOT NULL,
  `com_website` varchar(200) DEFAULT NULL,
  `com_email` varchar(200) DEFAULT NULL,
  `com_phone` varchar(50) DEFAULT NULL,
  `com_location` varchar(255) DEFAULT NULL,
  `com_since` varchar(20) DEFAULT NULL,
  `com_cat` varchar(150) DEFAULT NULL,
  `com_size` varchar(100) DEFAULT NULL,
  `com_des` text,
  `com_video` varchar(255) DEFAULT NULL,
  `com_facebook` varchar(255) DEFAULT NULL,
  `com_x` varchar(255) DEFAULT NULL,
  `com_linked` varchar(255) DEFAULT NULL,
  `com_instaram` varchar(255) DEFAULT NULL,
  `logo_company` varchar(255) DEFAULT NULL,
  `recruiter_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_company_recruit` (`recruiter_id`),
  CONSTRAINT `fk_company_recruit` FOREIGN KEY (`recruiter_id`) REFERENCES `recruit_login` (`recruit_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `add_company`
--

LOCK TABLES `add_company` WRITE;
/*!40000 ALTER TABLE `add_company` DISABLE KEYS */;
/*!40000 ALTER TABLE `add_company` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-05 23:07:51
