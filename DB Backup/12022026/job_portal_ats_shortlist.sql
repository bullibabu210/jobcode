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
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ats_shortlist`
--

LOCK TABLES `ats_shortlist` WRITE;
/*!40000 ALTER TABLE `ats_shortlist` DISABLE KEYS */;
INSERT INTO `ats_shortlist` VALUES (1,3,7,'Angular developer with MySQL and REST API, 3–5 years',75,59,100,30,100,'AI_MATCHED','2026-02-01 16:17:06','adobe-xd (4y 2m), Angular (10y 4m), Angular (3y 2m), bootstrap (10y 3m), css3 (10y 2m), figma (5y 3m), html5 (10y 5m), reactjs (2y 1m)','adobe-xd,Angular,bootstrap,css3,figma,html5,reactjs, Angular,Angular CLI,Angular Material,Angular Routing,Bootstrap,Figma,HTML,React.js,Sass / SCSS','2026-02-03 11:06:19','{\"title_match\": true, \"searched_keyword\": \"angular developer\", \"ai_semantic_score\": 59, \"project_experience\": true, \"skill_match_percent\": 100, \"experience_match_percent\": 100}',NULL,NULL,NULL,NULL),(8,3,8,'Angular developer with MySQL and REST API, 3–5 years',87,59,100,70,100,'AI_MATCHED','2026-02-01 16:52:32','Angular (3y 3m), Angular (5y 3m), bootstrap (4y 1m), typescript (5y 2m)','Angular,bootstrap,typescript, Angular 10/11/12+,Express.js,MongoDB,Node JS,Redis DB,TypeScript','2026-02-03 11:06:19','{\"title_match\": true, \"searched_keyword\": \"angular developer\", \"ai_semantic_score\": 59, \"project_experience\": true, \"skill_match_percent\": 100, \"experience_match_percent\": 100}',NULL,NULL,NULL,NULL);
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

-- Dump completed on 2026-02-12 19:04:20
