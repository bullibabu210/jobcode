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
-- Table structure for table `recruiter_searches`
--

DROP TABLE IF EXISTS `recruiter_searches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_searches` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `recruiter_id` bigint NOT NULL,
  `search_text` longtext,
  `normalized_keyword` varchar(255) DEFAULT NULL,
  `exp_year` int DEFAULT NULL,
  `notice_days` int DEFAULT NULL,
  `max_salary` bigint DEFAULT NULL,
  `total_scanned` int DEFAULT '0',
  `total_shortlisted` int DEFAULT '0',
  `total_suggested` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_recruiter` (`recruiter_id`),
  KEY `idx_created` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_searches`
--

LOCK TABLES `recruiter_searches` WRITE;
/*!40000 ALTER TABLE `recruiter_searches` DISABLE KEYS */;
INSERT INTO `recruiter_searches` VALUES (1,6,'Angular developer with MySQL and REST API, 3–5 years','',0,NULL,NULL,1,1,0,'2026-05-29 13:00:28'),(2,6,'Angular developer with MySQL and REST API, 3–5 years','',0,NULL,NULL,1,1,0,'2026-05-30 14:03:14'),(3,6,'','',0,NULL,NULL,0,0,0,'2026-06-15 11:45:01'),(4,6,'','',0,NULL,NULL,0,0,0,'2026-06-15 11:46:33'),(5,6,'Angular developer with MySQL and REST API, 3–5 years','',0,NULL,NULL,1,1,0,'2026-10-06 13:17:36'),(6,6,'Angular developer with MySQL and REST API, 3–5 years','',0,NULL,NULL,1,1,0,'2026-10-13 13:26:00'),(7,6,'Angular developer with MySQL and REST API, 3–5 years','',0,NULL,NULL,1,1,0,'2026-10-13 13:26:17');
/*!40000 ALTER TABLE `recruiter_searches` ENABLE KEYS */;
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
