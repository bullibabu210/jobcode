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
-- Table structure for table `post_job`
--

DROP TABLE IF EXISTS `post_job`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `post_job` (
  `job_id` int NOT NULL AUTO_INCREMENT,
  `job_title` varchar(255) NOT NULL,
  `job_location` varchar(255) NOT NULL,
  `job_type` varchar(100) NOT NULL,
  `job_skill` text NOT NULL,
  `job_category` varchar(255) NOT NULL,
  `company` varchar(255) NOT NULL,
  `last_date` date NOT NULL,
  `job_Qual` varchar(255) NOT NULL,
  `job_level` varchar(255) NOT NULL,
  `job_expMin` int NOT NULL,
  `job_expMax` int NOT NULL,
  `Salary_type` varchar(30) NOT NULL,
  `min_salary` int NOT NULL,
  `max_salary` int NOT NULL,
  `job_des` text NOT NULL,
  `recruiter_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`job_id`),
  KEY `recruiter_id` (`recruiter_id`),
  CONSTRAINT `post_job_ibfk_1` FOREIGN KEY (`recruiter_id`) REFERENCES `recruit_login` (`recruit_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `post_job`
--

LOCK TABLES `post_job` WRITE;
/*!40000 ALTER TABLE `post_job` DISABLE KEYS */;
INSERT INTO `post_job` VALUES (2,'Web Designer','Hyderabad','Full time','[\"HTML\",\"CSS\",\"Figma\",\"Photoshop\",\"Adobe Illustrator\",\"CSS3\",\"Bootstrap\",\"JavaScript\",\"SASS\"]','Technology & IT','3','2026-01-30','Associate Degree','Middle',3,4,'Based on Experience',25000,40000,'<p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a creative and detail-oriented Web Designer who can design visually appealing, user-friendly, and responsive websites. The candidate should have a strong understanding of UI/UX principles, modern web standards, and cross-browser compatibility.</span></span></p><ul><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Strong proficiency in HTML5, CSS3</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with responsive design frameworks (Bootstrap, Tailwind, etc.)</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Good understanding of JavaScript basics</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Expertise in design tools like Figma, Adobe XD, Photoshop, Illustrator</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Knowledge of UI/UX principles and usability standards</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Cross-browser and cross-device compatibility</span></span></p></li></ul>',3,'2026-01-14 23:03:59','2026-01-14 23:03:59');
/*!40000 ALTER TABLE `post_job` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-02-12 19:04:22
