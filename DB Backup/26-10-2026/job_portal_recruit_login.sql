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
-- Table structure for table `recruit_login`
--

DROP TABLE IF EXISTS `recruit_login`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruit_login` (
  `recruit_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_verified` tinyint(1) DEFAULT '0',
  `otp_code` varchar(6) DEFAULT NULL,
  `otp_expires_at` datetime DEFAULT NULL,
  `com_id` int DEFAULT NULL,
  `role_id` int DEFAULT NULL,
  `specialization` varchar(150) DEFAULT NULL,
  `account_type` enum('company','consultancy') NOT NULL DEFAULT 'company',
  `company_domain` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `designation` varchar(100) DEFAULT NULL,
  `profile_image` varchar(255) DEFAULT NULL,
  `status` enum('active','inactive','blocked') DEFAULT 'active',
  `email_verify_token_hash` varchar(64) DEFAULT NULL,
  `email_verify_expires_at` datetime DEFAULT NULL,
  PRIMARY KEY (`recruit_id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `unique_email_company` (`email`,`com_id`),
  KEY `idx_com_id` (`com_id`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruit_login`
--

LOCK TABLES `recruit_login` WRITE;
/*!40000 ALTER TABLE `recruit_login` DISABLE KEYS */;
INSERT INTO `recruit_login` VALUES (3,'Babu Kandukuri','info@findlyjob1.com','$2b$10$hmTuXJ0/FBYjiIhOH7mwIuL0GaDiA4xuel/xvBGUs7VKoYPvSRNHy','2026-01-06 12:26:55','2026-03-01 18:10:42',0,NULL,NULL,3,1,NULL,'company','findlyjob1.com',NULL,NULL,NULL,'active',NULL,NULL),(4,'swroop kumar','info@nssystems.com','$2b$10$/gpQ4Zp/.s1SuseQ8hcw9u5jtga.WQdDXZJgxu0qithXG2s4gTIZC','2026-01-15 14:15:30','2026-03-29 10:28:02',0,NULL,NULL,4,1,NULL,'company','',NULL,NULL,NULL,'active',NULL,NULL),(6,'Kandukuri Bullibabu','babu@findlyjob.com','$2b$10$s3qpYqBfQ9IuuS2d56C5JebFXRa2tmInEZnedti/BQZgnR7BV9Qiy','2026-02-24 05:04:40','2026-10-13 13:29:54',0,'177645','2026-02-24 10:44:40',6,2,NULL,'company','findlyjob.com',NULL,NULL,NULL,'active',NULL,NULL),(9,'Recruiter','recruiter@findlyjob.com','$2b$10$s3qpYqBfQ9IuuS2d56C5JebFXRa2tmInEZnedti/BQZgnR7BV9Qiy','2026-03-03 13:17:46','2026-03-03 13:17:46',0,NULL,NULL,NULL,2,NULL,'company','findlyjob.com',NULL,NULL,NULL,'active',NULL,NULL),(11,'Recurtier','recurtier@findlyjob.com','$2b$10$8rosdM/60vRLclKGNGmjkuaTpRQQWEx00x.O6jX0UDiloFfRU6lb2','2026-04-25 23:45:16','2026-10-13 13:29:54',1,NULL,NULL,6,1,NULL,'company','findlyjob.com',NULL,NULL,NULL,'active',NULL,NULL),(12,'interview','interview@findlyjob.com','$2b$10$cyabf.7hCSJBYb/yWV7HuO.e/9NnoglJrrcYooqOR3zfga.ZoxrcO','2026-04-26 07:01:01','2026-04-26 07:01:01',1,NULL,NULL,6,3,NULL,'company','findlyjob.com',NULL,NULL,NULL,'active',NULL,NULL),(13,'srikanth','srikanth@techcorridor.com','$2b$10$sXMduQunmikwjTWgLOFQg.iGYzFw/0/eWod5TQTPV3DeU.kflci6S','2026-10-13 13:04:21','2026-10-13 13:04:21',0,NULL,NULL,13,1,NULL,'consultancy','techcorridor.com',NULL,NULL,NULL,'active',NULL,NULL);
/*!40000 ALTER TABLE `recruit_login` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-26 17:20:16
