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
-- Table structure for table `ats_shortlist`
--

DROP TABLE IF EXISTS `ats_shortlist`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ats_shortlist` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `candidate_id` int NOT NULL,
  `search_text` varchar(255) DEFAULT NULL,
  `match_score` int DEFAULT NULL,
  `ai_score` int DEFAULT NULL,
  `skill_score` int DEFAULT NULL,
  `title_score` int DEFAULT NULL,
  `experience_score` int DEFAULT NULL,
  `status` varchar(30) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `skill_details` text,
  `allSkills` text,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `match_reason` json DEFAULT NULL,
  `pipeline_stage` varchar(50) DEFAULT NULL,
  `interview_date` date DEFAULT NULL,
  `rejection_reason` varchar(255) DEFAULT NULL,
  `recruiter_notes` text,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_shortlist` (`recruiter_id`,`candidate_id`)
) ENGINE=InnoDB AUTO_INCREMENT=64 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ats_shortlist`
--

LOCK TABLES `ats_shortlist` WRITE;
/*!40000 ALTER TABLE `ats_shortlist` DISABLE KEYS */;
INSERT INTO `ats_shortlist` VALUES (1,1,1,'angular developer with 5 years  experences',60,64,100,0,100,'AI_MATCHED','2025-12-26 06:05:16','Angular (5y 5m, Last Used: 2024-01), Python (4y 5m, Last Used: 2024-01)','Angular,Python, CSS,HTML','2025-12-30 18:02:58','{\"role_match\": false, \"skill_match\": true, \"experience_years\": 5, \"searched_keyword\": \"angular developer\", \"ai_semantic_score\": 64, \"project_experience\": true}',NULL,NULL,NULL,NULL),(20,1,5,'i want html develoer with project knowledge',70,33,100,100,100,'AI_MATCHED','2025-12-29 13:11:06','figma (6y 4m, Last Used: 2025-12), photoshop (5y 3m, Last Used: 2025-12)','figma,photoshop, Adobe Photoshop,Adobe XD,CSS,Figma,HTML','2025-12-29 18:41:06','{\"role_match\": true, \"skill_match\": true, \"experience_years\": null, \"searched_keyword\": \"i want html develoer\", \"ai_semantic_score\": 33, \"project_experience\": false}',NULL,NULL,NULL,NULL),(42,1,6,'angular developer with 5 years  experences',95,65,100,100,100,'AI_MATCHED','2025-12-30 11:54:21','Angular (5y 3m, Last Used: 2025-12), Angular (6y 0m, Last Used: 2025-12), css3 (7y 4m, Last Used: 2025-12), html5 (6y 2m, Last Used: 2025-12), mysql (8y 4m, Last Used: 2025-12), reactjs (4y 2m, Last Used: 2025-12), typescript (6y 2m, Last Used: 2025-12)','Angular,css3,html5,mysql,reactjs,typescript, Angular,Angular CLI,Angular Forms (Template-driven & Reactive Forms),Angular Material,Angular Testing (Jasmine, Karma),CSS,Dependency Injection in Angular,HTML,NgRx,RxJS','2025-12-30 18:02:58','{\"role_match\": true, \"skill_match\": true, \"experience_years\": 5, \"searched_keyword\": \"angular developer\", \"ai_semantic_score\": 65, \"project_experience\": true}',NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `ats_shortlist` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-05 12:45:08
