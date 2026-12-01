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
-- Table structure for table `plans`
--

DROP TABLE IF EXISTS `plans`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `plans` (
  `plan_id` int NOT NULL AUTO_INCREMENT,
  `plan_name` varchar(50) NOT NULL,
  `plan_title` varchar(100) DEFAULT NULL,
  `plan_type` enum('launch','scale','dominate') NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `duration_days` int DEFAULT '30',
  `description` varchar(255) DEFAULT NULL,
  `tagline` varchar(255) DEFAULT NULL,
  `job_post_limit` int DEFAULT NULL,
  `recruiter_limit` int DEFAULT NULL,
  `resume_views` int DEFAULT NULL,
  `resume_download_limit` int DEFAULT NULL,
  `shortlist_limit` int DEFAULT NULL,
  `ai_match_enabled` tinyint(1) DEFAULT '1',
  `ai_match_type` enum('basic','regular','advanced') DEFAULT NULL,
  `ai_match_limit` int DEFAULT NULL,
  `is_popular` tinyint(1) DEFAULT '0',
  `features` json DEFAULT NULL,
  `ai_features` json DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `offer_price` decimal(10,2) DEFAULT '0.00',
  `offer_start` date DEFAULT NULL,
  `offer_end` date DEFAULT NULL,
  `reset_type` enum('monthly','plan_duration') DEFAULT 'monthly',
  PRIMARY KEY (`plan_id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `plans`
--

LOCK TABLES `plans` WRITE;
/*!40000 ALTER TABLE `plans` DISABLE KEYS */;
INSERT INTO `plans` VALUES (1,'Launch','Starter Hiring','launch',999.00,30,'Best for startups & first-time recruiters','Start hiring with simple AI-powered matching',5,1,50,10,10,1,'basic',20,0,'[\"5 Job Posts\", \"1 Recruiter Account\", \"50 Resume Views\", \"10 Resume Downloads\", \"10 Shortlists\", \"20 AI Matches (Basic)\"]','[\"Keyword-based matching\", \"Basic candidate ranking\"]','2026-03-22 01:06:13','2026-03-22 01:06:13',0.00,NULL,NULL,'monthly'),(2,'Scale','Smart Hiring','scale',2499.00,30,'Best for growing companies','Hire faster with smarter AI recommendations',20,2,200,50,50,1,'regular',100,1,'[\"20 Job Posts\", \"2 Recruiter Accounts\", \"200 Resume Views\", \"50 Resume Downloads\", \"50 Shortlists\", \"100 AI Matches (Regular)\"]','[\"AI-based candidate ranking\", \"Resume keyword detection\", \"Smart shortlist suggestions\"]','2026-03-22 01:06:13','2026-03-22 01:06:13',0.00,NULL,NULL,'monthly'),(3,'Dominate','Advanced AI Hiring','dominate',4999.00,30,'Best for scaling teams & agencies','Make data-driven hiring decisions with AI insights',50,5,500,150,150,1,'advanced',300,0,'[\"50 Job Posts\", \"5 Recruiter Accounts\", \"500 Resume Views\", \"150 Resume Downloads\", \"150 Shortlists\", \"300 AI Matches (Advanced)\"]','[\"Resume skill extraction\", \"Matched & missing skills detection\", \"AI candidate explanation\", \"Better candidate scoring\"]','2026-03-22 01:06:13','2026-03-22 01:06:13',0.00,NULL,NULL,'monthly'),(4,'Dominate Plus','Enterprise AI Hiring','dominate',12999.00,30,'Best for large organizations','Unlock full power of AI-driven recruitment',-1,10,-1,500,-1,1,'advanced',1000,0,'[\"Unlimited Job Posts\", \"10 Recruiter Accounts\", \"Unlimited Resume Views\", \"500 Resume Downloads\", \"Unlimited Shortlists\", \"1000 AI Matches (Advanced)\"]','[\"Advanced AI ranking engine\", \"Deep resume analysis\", \"Candidate insights & recommendations\", \"Priority AI processing\"]','2026-03-22 01:06:13','2026-03-22 01:06:13',0.00,NULL,NULL,'monthly'),(14,'Free Trial','Starter Hiring Trial','launch',0.00,14,'Try FindlyJob AI-powered recruitment features free for 30 days.','Experience smarter hiring before choosing a paid plan.',2,1,20,5,5,1,'basic',10,0,'[\"30 Days Free\", \"2 Job Posts\", \"1 Recruiter Account\", \"20 Resume Views\", \"5 Resume Downloads\", \"5 Shortlists\", \"10 AI Matches (Basic)\"]','[\"Keyword-based matching\", \"Basic candidate ranking\"]','2026-10-10 17:13:19','2026-10-10 17:42:17',0.00,NULL,NULL,'plan_duration');
/*!40000 ALTER TABLE `plans` ENABLE KEYS */;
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
