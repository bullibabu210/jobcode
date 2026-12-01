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
-- Table structure for table `basic_details`
--

DROP TABLE IF EXISTS `basic_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `basic_details` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) NOT NULL,
  `user_img` varchar(255) DEFAULT NULL,
  `work_status` varchar(100) DEFAULT NULL,
  `jobExpyears` int DEFAULT NULL,
  `jobExpMonths` int DEFAULT NULL,
  `user_position` varchar(150) DEFAULT NULL,
  `cur_company` varchar(200) DEFAULT NULL,
  `cur_salary` decimal(10,2) DEFAULT NULL,
  `exp_salary` decimal(10,2) DEFAULT NULL,
  `cur_location` varchar(200) DEFAULT NULL,
  `pre_location` varchar(200) DEFAULT NULL,
  `sel_industry` varchar(150) DEFAULT NULL,
  `job_role` varchar(150) DEFAULT NULL,
  `job_type` varchar(100) DEFAULT NULL,
  `job_shift` varchar(100) DEFAULT NULL,
  `user_gender` varchar(20) DEFAULT NULL,
  `marital_status` varchar(50) DEFAULT NULL,
  `date_birth` date DEFAULT NULL,
  `user_summary` text,
  `notice_period` varchar(100) DEFAULT NULL,
  `resume_upload` varchar(255) DEFAULT NULL,
  `video_profile` varchar(255) DEFAULT NULL,
  `video_profile_url` varchar(255) DEFAULT NULL,
  `users_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_basic_details_user` (`users_id`),
  KEY `idx_basic_user` (`users_id`),
  KEY `idx_basic_users` (`users_id`),
  FULLTEXT KEY `ft_position_location` (`user_position`,`cur_location`),
  FULLTEXT KEY `ft_user_position` (`user_position`),
  FULLTEXT KEY `user_position` (`user_position`),
  CONSTRAINT `fk_basic_details_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `basic_details`
--

LOCK TABLES `basic_details` WRITE;
/*!40000 ALTER TABLE `basic_details` DISABLE KEYS */;
INSERT INTO `basic_details` VALUES (1,'Kandukuri Bullibabu','1768497440438-166701985.png','Experienced',10,4,'UI/UX Designer','Asset Telematics PVT LTD',814000.00,1500000.00,'Hyderabad','Pune','IT Services & Consulting','UI/UX Designer','Full-Time','Day','Male','Married','1992-04-05','Dynamic UI/UX Designer with 10 years of experience in creating intuitive and engaging user experiences. Proven expertise in conducting user research, wireframing, and prototyping to drive innovative design solutions. Adept at collaborating with cross-functional teams to enhance usability and optimize design workflows. Committed to delivering high-quality, user-centered designs that align with business objectives.','Immediate Joiner','1771542809257-729333016.pdf',NULL,NULL,7,'2026-01-15 17:17:20','2026-02-19 23:13:31'),(2,'Mahesh Peyyala','1769964400800-821337675.png','Experienced',5,5,'Full Stack Developer','Asset Telematics PVT LTD',880000.00,1500000.00,'Hyderabad','Bengaluru','IT Services & Consulting','Full Stack Developer','Full-Time','Day','Male','Married','1992-01-01','i am angular developer with 5 years experenice','15 Days or less','1771542869439-513634161.pdf',NULL,NULL,8,'2026-02-01 16:46:43','2026-02-19 23:14:31');
/*!40000 ALTER TABLE `basic_details` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-10-26 17:20:11
