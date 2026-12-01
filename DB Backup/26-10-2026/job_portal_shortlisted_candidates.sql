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
-- Table structure for table `shortlisted_candidates`
--

DROP TABLE IF EXISTS `shortlisted_candidates`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shortlisted_candidates` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `job_id` int DEFAULT NULL,
  `candidate_id` int NOT NULL,
  `priority` enum('normal','high') NOT NULL DEFAULT 'normal',
  `status` varchar(30) NOT NULL DEFAULT 'shortlisted',
  `skills` json NOT NULL,
  `match_reasons` json NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `com_id` int DEFAULT NULL,
  `pipeline_stage` varchar(50) DEFAULT 'Applied',
  `interview_date` datetime DEFAULT NULL,
  `recruiter_notes` text,
  `rejection_reason` text,
  `interviewer_name` varchar(255) DEFAULT NULL,
  `meeting_link` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_shortlist` (`com_id`,`candidate_id`),
  KEY `idx_recruiter` (`recruiter_id`),
  KEY `idx_candidate` (`candidate_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shortlisted_candidates`
--

LOCK TABLES `shortlisted_candidates` WRITE;
/*!40000 ALTER TABLE `shortlisted_candidates` DISABLE KEYS */;
INSERT INTO `shortlisted_candidates` VALUES (1,6,NULL,8,'normal','shortlisted','[\"Angular\", \"bootstrap\", \"typescript\", \"Angular 10/11/12+\", \"Express.js\", \"MongoDB\", \"Node JS\", \"Redis DB\", \"TypeScript\"]','{\"position\": \"Full Stack Developer\", \"experience\": 5, \"matchedSkills\": [\"angular\"], \"missingSkills\": []}','2026-04-18 13:54:19','2026-10-13 13:26:54',6,'INTERVIEW_ROUND_1','2026-04-30 00:00:00','this candidate interview schudules on this 28-05-2025',NULL,NULL,NULL),(2,6,NULL,7,'normal','shortlisted','[\"adobe-xd\", \"Angular\", \"bootstrap\", \"css3\", \"figma\", \"html5\", \"reactjs\", \"Angular\", \"Angular CLI\", \"Angular Material\", \"Angular Routing\", \"Bootstrap\", \"Figma\", \"HTML\", \"React.js\", \"Sass / SCSS\"]','{\"position\": \"UI/UX Designer\", \"experience\": 10, \"matchedSkills\": [\"angular\"], \"missingSkills\": []}','2026-04-18 14:01:39','2026-05-05 09:00:35',6,'WAITING',NULL,'this candidate not interset to join',NULL,NULL,NULL);
/*!40000 ALTER TABLE `shortlisted_candidates` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-26 17:20:21
