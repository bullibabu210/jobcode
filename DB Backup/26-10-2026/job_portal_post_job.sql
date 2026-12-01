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
  `job_expMin` varchar(50) DEFAULT NULL,
  `job_expMax` int NOT NULL,
  `Salary_type` varchar(30) NOT NULL,
  `min_salary` int DEFAULT NULL,
  `max_salary` int DEFAULT NULL,
  `job_des` text NOT NULL,
  `recruiter_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `com_id` int DEFAULT NULL,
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
INSERT INTO `post_job` VALUES (1,'Angular Frontend Developer','Hyderabad','Full time','[\"Angular\",\"TypeScript\",\"JavaScript\",\"HTML5\",\"CSS3\",\"REST API\",\"Bootstrap\",\"Git\",\"RxJS\",\"Angular Material\",\"Angular Testing (Jasmine, Karma)\",\"CI/CD\"]','Technology & IT','6','2026-10-30','Bachelor Degree','Middle','4',6,'Annual',6,8,'<p>We are looking for an experienced Angular Frontend Developer to build responsive, scalable, and user-friendly web applications. The ideal candidate should have strong Angular development skills, a solid understanding of web technologies, and experience integrating REST APIs.</p><p><strong>Responsibilities</strong></p><ul><li><p>Develop reusable UI components using Angular and TypeScript.</p></li><li><p>Build responsive interfaces using HTML5, CSS3, Bootstrap, and Angular Material.</p></li><li><p>Integrate REST APIs and handle application state and data flows.</p></li><li><p>Improve performance, accessibility, and browser compatibility.</p></li><li><p>Collaborate with UI/UX designers, backend developers, and QA teams.</p></li></ul><p><strong>Required skills</strong>: Angular, TypeScript, JavaScript ES6+, HTML5, CSS3, Bootstrap, REST APIs, Git.</p><p><strong>Preferred skills</strong>: RxJS, Angular Material, Jasmine, Karma, CI/CD.</p>',6,'2026-10-14 02:02:34','2026-10-14 02:02:34',6),(2,'Node.js Backend Developer','Bengaluru','Part time','[\"Node.js\",\"Express.js\",\"JavaScript\",\"MySQL\",\"REST API\",\"JWT\",\"Git\"]','Software Product','1','2026-10-31','Bachelor Degree','Middle','8',10,'Negotiable',NULL,NULL,'<p>We are hiring a Node.js Backend Developer to design secure, reliable, and scalable backend services. You will develop REST APIs, integrate databases, and optimize application performance.</p><p>Responsibilities</p><ul><li><p>Develop APIs using Node.js and <a href=\"Express.js.\" target=\"_blank\">Express.js.</a></p></li><li><p>Design and optimize MySQL queries and database schemas.</p></li><li><p>Implement JWT authentication, authorization, and input validation.</p></li><li><p>Integrate third-party services and file-upload functionality.</p></li><li><p>Write automated tests and maintain technical documentation.</p></li></ul><p>Required skills: Node.js, Express.js, JavaScript, MySQL, REST APIs, JWT, Git.</p><p>Preferred skills: Redis, Docker, AWS, automated testing, microservices.</p><p>Copy job posting</p><h2></h2>',6,'2026-10-14 12:00:56','2026-10-14 12:19:28',6);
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

-- Dump completed on 2026-10-26 17:20:07
