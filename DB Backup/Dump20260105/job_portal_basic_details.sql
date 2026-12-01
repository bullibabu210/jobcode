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
  CONSTRAINT `fk_basic_details_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `basic_details`
--

LOCK TABLES `basic_details` WRITE;
/*!40000 ALTER TABLE `basic_details` DISABLE KEYS */;
INSERT INTO `basic_details` VALUES (1,'Bullibabu Kandukuri','1765638496088-259780021.png','Experienced',10,6,'UI/UX Designer','Asset Telematics PVT LTD',814000.00,1500000.00,'Hyderabad','Bengaluru','IT Services & Consulting','UI/UX Designer','Full-Time','Day','Male','Married','2025-12-19',NULL,'1 Month','1766396776804-537573903.pdf',NULL,NULL,1,'2025-11-18 12:27:09','2025-12-22 09:46:17'),(2,'Kandukuri Bhavani','1764637359645-693627610.jpg','Fresher',NULL,NULL,NULL,NULL,NULL,NULL,'Hyderabad','Bengaluru','IT Services & Consulting','QA Engineer','Full-Time','Day','Female','Married','1992-11-01','i am qa enginerr to update you details here',NULL,'1764637359649-410193346.pdf',NULL,NULL,3,'2025-12-02 01:02:46','2025-12-02 01:02:46'),(3,'Lakshmi Bhavani','1765548194112-870843011.png','Experienced',3,8,'UI/UX Designer','Asset Telematics PVT LTD',420000.00,600000.00,'Hyderabad','Gurugram','IT Services & Consulting','UI/UX Designer','Full-Time','Day','Female','Married','1998-05-31','Looking for Job Shifting','2 Months','1765548194115-509998151.pdf',NULL,NULL,4,'2025-12-12 14:03:24','2025-12-12 14:03:24'),(4,'Somashekar gottipamula','1766062338980-187172277.jpg','Experienced',6,7,'Sr. UI/UX Designer','Asset Telematics PVT LTD',800000.00,150000.00,'Hyderabad','Bengaluru','IT Services & Consulting','Sr. UI/UX Designer','Full-Time','Day','Male','Married','2004-01-18','I am haing 6 years experence in ux/ ux designer','1 Month','1766396746055-186691532.pdf',NULL,NULL,5,'2025-12-18 12:52:19','2025-12-22 09:45:46'),(5,'Mahesh P','1767095135538-518199604.png','Experienced',5,6,'Angular Developer','Asset Telematics PVT LTD',814000.00,1500000.00,'Hyderabad','Bengaluru','IT Services & Consulting','Angular Developer','Full-Time','Day','Male','Married','1990-02-28','something is here write','Immediate Joiner','1767095135612-401260860.pdf',NULL,NULL,6,'2025-12-30 11:45:38','2025-12-30 11:45:38');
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

-- Dump completed on 2026-01-05 12:45:07
