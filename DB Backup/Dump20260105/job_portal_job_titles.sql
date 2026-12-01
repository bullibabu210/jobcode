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
-- Table structure for table `job_titles`
--

DROP TABLE IF EXISTS `job_titles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_titles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(150) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `title` (`title`)
) ENGINE=InnoDB AUTO_INCREMENT=87 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_titles`
--

LOCK TABLES `job_titles` WRITE;
/*!40000 ALTER TABLE `job_titles` DISABLE KEYS */;
INSERT INTO `job_titles` VALUES (73,'Accessibility Specialist'),(9,'AI Engineer'),(86,'AI Prompt Engineer'),(47,'AI Researcher'),(14,'Android Developer'),(80,'AR Developer'),(58,'Automation Architect'),(21,'Automation Tester'),(54,'Back-End Java Developer'),(53,'Back-End Node.js Developer'),(3,'Backend Developer'),(49,'BI Developer'),(69,'Big Data Engineer'),(43,'Blockchain Developer'),(23,'Business Analyst'),(64,'Business Intelligence Analyst'),(31,'CIO'),(11,'Cloud Engineer'),(68,'Cloud Security Engineer'),(42,'Cloud Solution Architect'),(82,'Computer Vision Engineer'),(32,'Content Writer'),(33,'Copywriter'),(74,'CRM Specialist'),(30,'CTO'),(40,'Customer Support Specialist'),(65,'Cybersecurity Specialist'),(6,'Data Analyst'),(48,'Data Engineer'),(7,'Data Scientist'),(70,'Data Warehouse Architect'),(26,'Database Administrator'),(46,'DevOps Consultant'),(10,'DevOps Engineer'),(35,'Digital Marketing Manager'),(63,'Digital Product Manager'),(84,'Embedded Software Developer'),(45,'Embedded Systems Engineer'),(66,'Ethical Hacker'),(71,'ETL Developer'),(51,'Front-End Angular Developer'),(52,'Front-End React Developer'),(2,'Frontend Developer'),(1,'Full Stack Developer'),(50,'Full Stack JavaScript Developer'),(78,'Game Developer'),(16,'Graphic Designer'),(38,'HR Manager'),(76,'HubSpot Specialist'),(13,'iOS Developer'),(44,'IoT Engineer'),(85,'IT Consultant'),(41,'IT Support Engineer'),(8,'Machine Learning Engineer'),(22,'Manual Tester'),(36,'Marketing Analyst'),(59,'Mobile App Architect'),(12,'Mobile App Developer'),(25,'Network Engineer'),(67,'Network Security Engineer'),(83,'NLP Engineer'),(72,'Performance Tester'),(17,'Product Manager'),(62,'Product Owner'),(18,'Project Manager'),(20,'QA Engineer'),(57,'QA Lead'),(39,'Recruiter'),(81,'Robotics Engineer'),(75,'Salesforce Developer'),(19,'Scrum Master'),(27,'Security Analyst'),(34,'SEO Specialist'),(37,'Social Media Manager'),(28,'Software Architect'),(55,'Software Consultant'),(5,'Software Engineer'),(24,'System Administrator'),(29,'Technical Lead'),(56,'Technical Project Manager'),(77,'Technical Support Engineer'),(60,'UI Designer'),(15,'UI/UX Designer'),(61,'UX Researcher'),(79,'VR Developer'),(4,'Web Developer');
/*!40000 ALTER TABLE `job_titles` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-05 12:45:11
