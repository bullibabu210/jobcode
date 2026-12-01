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
-- Table structure for table `work_experience`
--

DROP TABLE IF EXISTS `work_experience`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `work_experience` (
  `id` int NOT NULL AUTO_INCREMENT,
  `designation` varchar(150) NOT NULL,
  `employment_type` varchar(100) NOT NULL,
  `current_company` varchar(200) NOT NULL,
  `start_date` varchar(25) NOT NULL,
  `end_date` varchar(25) DEFAULT NULL,
  `job_details` text,
  `users_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_work_experience_user` (`users_id`),
  CONSTRAINT `fk_work_experience_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `work_experience`
--

LOCK TABLES `work_experience` WRITE;
/*!40000 ALTER TABLE `work_experience` DISABLE KEYS */;
INSERT INTO `work_experience` VALUES (2,'UX/UI Designer','Full Time','Asset Telematics Private Limited','2021-01','','- Collaborated with project managers to gather and analyze new requirements, ensuring alignment with user needs and project goals.\n- Developed comprehensive user stories and user flows to enhance user experience and streamline design processes.\n- Created high-fidelity designs and prototypes in Figma, translating concepts into visually engaging and user-friendly interfaces.\n- Conducted usability testing and gathered feedback to iterate on designs, improving overall user satisfaction and engagement.\n- Maintained design consistency and adherence to branding guidelines across multiple projects, enhancing the overall aesthetic and functionality of digital products.',7,'2026-01-15 18:02:58','2026-01-15 18:02:58'),(3,'Web Developer','Full Time','Thourght puls private Limited','2019-03','2021-11','- Developed and maintained WordPress websites, enhancing user experience and functionality through custom themes and plugins.\n- Designed and implemented PHP applications, streamlining processes and improving overall performance.\n- Created user-centric UX designs, ensuring optimal navigation and engagement across digital platforms.\n- Collaborated with cross-functional teams to gather requirements and deliver solutions that align with business objectives.\n- Conducted testing and debugging to ensure high-quality deliverables and seamless user interactions.',7,'2026-01-15 18:06:14','2026-01-15 18:06:14');
/*!40000 ALTER TABLE `work_experience` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-02-12 19:04:23
