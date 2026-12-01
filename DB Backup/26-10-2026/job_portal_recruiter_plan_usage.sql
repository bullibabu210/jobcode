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
-- Table structure for table `recruiter_plan_usage`
--

DROP TABLE IF EXISTS `recruiter_plan_usage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_plan_usage` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruit_id` int NOT NULL,
  `com_id` int DEFAULT NULL,
  `plan_id` int NOT NULL,
  `resume_views_used` int DEFAULT '0',
  `resume_downloads_used` int DEFAULT '0',
  `job_posts_used` int DEFAULT '0',
  `ai_matches_used` int DEFAULT '0',
  `shortlist_used` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `auto_shortlist_used` int DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_recruit_plan` (`recruit_id`,`plan_id`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_plan_usage`
--

LOCK TABLES `recruiter_plan_usage` WRITE;
/*!40000 ALTER TABLE `recruiter_plan_usage` DISABLE KEYS */;
INSERT INTO `recruiter_plan_usage` VALUES (1,3,6,1,0,0,10,12,0,'2026-02-13 23:10:12','2026-03-13 13:17:26',1),(16,0,0,0,0,0,3,0,0,'2026-04-25 00:58:49','2026-05-28 04:16:25',0),(19,6,6,14,0,0,2,0,0,'2026-10-14 02:02:34','2026-10-14 12:00:56',0);
/*!40000 ALTER TABLE `recruiter_plan_usage` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-26 17:20:09
