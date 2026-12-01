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
  `search_text` text NOT NULL,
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
) ENGINE=InnoDB AUTO_INCREMENT=38 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_searches`
--

LOCK TABLES `recruiter_searches` WRITE;
/*!40000 ALTER TABLE `recruiter_searches` DISABLE KEYS */;
INSERT INTO `recruiter_searches` VALUES (1,3,'angular developer','angular developer',NULL,NULL,NULL,2,2,0,'2026-02-01 17:10:19'),(2,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-01 17:24:24'),(3,3,'i want html develoer with project knowledge','i want html develoer',NULL,NULL,NULL,2,2,0,'2026-02-01 17:24:43'),(4,3,'angular developer','angular developer',NULL,NULL,NULL,2,2,0,'2026-02-03 05:36:19'),(5,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-07 00:31:00'),(6,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-07 23:25:48'),(7,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-07 23:26:07'),(8,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-07 23:32:32'),(9,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-07 23:35:23'),(10,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-07 23:36:33'),(11,3,'Frontend developer with Angular and API integration','frontend developer',NULL,NULL,NULL,2,2,0,'2026-02-11 09:03:41'),(12,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 09:32:44'),(13,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 10:26:14'),(14,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 10:27:00'),(15,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 10:27:59'),(16,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 10:28:27'),(17,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 10:35:45'),(18,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 12:25:14'),(19,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 12:40:15'),(20,3,'Frontend developer with Angular and API integration','frontend developer',NULL,NULL,NULL,2,2,0,'2026-02-11 12:41:51'),(21,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 12:50:44'),(22,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 12:53:32'),(23,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 12:57:12'),(24,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 12:59:21'),(25,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 13:06:15'),(26,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-11 13:06:33'),(27,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 04:59:28'),(28,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 05:25:38'),(29,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 12:12:53'),(30,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 12:13:19'),(31,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 12:14:04'),(32,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 12:15:36'),(33,3,'','',NULL,NULL,NULL,2,2,0,'2026-02-12 12:16:18'),(34,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 12:18:51'),(35,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 12:22:43'),(36,3,'Frontend developer with Angular and API integration','frontend developer',NULL,NULL,NULL,2,2,0,'2026-02-12 12:55:24'),(37,3,'Angular developer with MySQL and REST API, 3–5 years','angular developer',5,NULL,NULL,2,2,0,'2026-02-12 13:06:10');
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

-- Dump completed on 2026-02-12 19:04:21
