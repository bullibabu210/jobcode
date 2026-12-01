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
-- Table structure for table `add_company`
--

DROP TABLE IF EXISTS `add_company`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `add_company` (
  `id` int NOT NULL AUTO_INCREMENT,
  `com_name` varchar(200) NOT NULL,
  `com_website` varchar(200) DEFAULT NULL,
  `com_email` varchar(200) DEFAULT NULL,
  `com_phone` varchar(50) DEFAULT NULL,
  `com_location` varchar(255) DEFAULT NULL,
  `com_since` varchar(20) DEFAULT NULL,
  `com_cat` varchar(150) DEFAULT NULL,
  `com_size` varchar(100) DEFAULT NULL,
  `com_des` text,
  `com_video` varchar(255) DEFAULT NULL,
  `com_facebook` varchar(255) DEFAULT NULL,
  `com_x` varchar(255) DEFAULT NULL,
  `com_linked` varchar(255) DEFAULT NULL,
  `com_instaram` varchar(255) DEFAULT NULL,
  `logo_company` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `recruiter_id` int NOT NULL,
  `com_id` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `add_company`
--

LOCK TABLES `add_company` WRITE;
/*!40000 ALTER TABLE `add_company` DISABLE KEYS */;
INSERT INTO `add_company` VALUES (1,'Tech Corridor','techcorridor.in','info@techcorridor.in','080-22558899','Ameenpur','2023-01','Product Development','100+','<p>company description goes here…</p>','https://www.linkedin.com/company/asset-telematics-pvt-ltd-hyderabad/','https://www.facebook.com/Assettl','https://x.com/assettelematics','https://www.linkedin.com/company/asset-telematics-pvt-ltd-hyderabad/','https://www.instagram.com/asset_telematics/','1779858899391-216097247.png','2026-05-27 05:14:59','2026-05-27 05:14:59',6,6),(2,'Asset Telematics Private Limited','assettl.com','info@assettl.com','080-22558891','Hyderabad','2025-01','Construction','100+','<p>company content goes here…</p>','https://www.linkedin.com/company/asset-telematics-pvt-ltd-hyderabad/','https://www.facebook.com/Assettl','https://x.com/assettelematics','https://www.linkedin.com/company/asset-telematics-pvt-ltd-hyderabad/','https://www.instagram.com/asset_telematics/','1779860452130-323629243.png','2026-05-27 05:40:52','2026-05-27 05:40:52',6,6);
/*!40000 ALTER TABLE `add_company` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admin_refresh_tokens`
--

DROP TABLE IF EXISTS `admin_refresh_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_refresh_tokens` (
  `id` int NOT NULL AUTO_INCREMENT,
  `superadmin_user_id` int NOT NULL,
  `refresh_token_user` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `superadmin_user_id` (`superadmin_user_id`),
  CONSTRAINT `admin_refresh_tokens_ibfk_1` FOREIGN KEY (`superadmin_user_id`) REFERENCES `admin_users` (`admin_id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_refresh_tokens`
--

LOCK TABLES `admin_refresh_tokens` WRITE;
/*!40000 ALTER TABLE `admin_refresh_tokens` DISABLE KEYS */;
INSERT INTO `admin_refresh_tokens` VALUES (13,2,'bc7756d9a0d4d565c8d7fc6b3ff5ef2b','2026-01-06 11:17:47','2026-01-06 11:17:47'),(14,2,'7da7c999126d10eac9fea6c6db67339e','2026-01-17 18:55:08','2026-01-17 18:55:08');
/*!40000 ALTER TABLE `admin_refresh_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admin_users`
--

DROP TABLE IF EXISTS `admin_users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_users` (
  `admin_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`admin_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_users`
--

LOCK TABLES `admin_users` WRITE;
/*!40000 ALTER TABLE `admin_users` DISABLE KEYS */;
INSERT INTO `admin_users` VALUES (2,'Admin User','admin@gmail.com','$2b$10$sosK09LtY4FvAg19vvxvSe9KX/MWHKYd698Ze4KCId9V4YQxri7se','2026-01-06 10:25:44','2026-01-06 10:25:44');
/*!40000 ALTER TABLE `admin_users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ai_match_logs`
--

DROP TABLE IF EXISTS `ai_match_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `ai_match_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `job_id` int DEFAULT NULL,
  `candidate_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ai_match_logs`
--

LOCK TABLES `ai_match_logs` WRITE;
/*!40000 ALTER TABLE `ai_match_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `ai_match_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `apply_job`
--

DROP TABLE IF EXISTS `apply_job`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `apply_job` (
  `id` int NOT NULL AUTO_INCREMENT,
  `job_id` int NOT NULL,
  `candidate_id` int NOT NULL,
  `recruiter_id` int NOT NULL,
  `com_id` int DEFAULT NULL,
  `application_status` varchar(50) DEFAULT 'applied',
  `resume_id` int DEFAULT NULL,
  `resume_score` decimal(5,2) DEFAULT '0.00',
  `ai_match_score` decimal(5,2) DEFAULT '0.00',
  `verification_score` decimal(5,2) DEFAULT '0.00',
  `cover_letter` text,
  `applied_date` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_job_id` (`job_id`),
  KEY `idx_candidate_id` (`candidate_id`),
  KEY `idx_recruiter_id` (`recruiter_id`),
  KEY `idx_status` (`application_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `apply_job`
--

LOCK TABLES `apply_job` WRITE;
/*!40000 ALTER TABLE `apply_job` DISABLE KEYS */;
/*!40000 ALTER TABLE `apply_job` ENABLE KEYS */;
UNLOCK TABLES;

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
  `search_text` longtext,
  `match_score` int DEFAULT NULL,
  `ai_score` int DEFAULT NULL,
  `skill_score` int DEFAULT NULL,
  `title_score` int DEFAULT NULL,
  `experience_score` int DEFAULT NULL,
  `status` varchar(20) NOT NULL DEFAULT 'AI_MATCHED',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `skill_details` text,
  `allSkills` text,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `match_reason` json DEFAULT NULL,
  `pipeline_stage` varchar(50) DEFAULT NULL,
  `interview_date` date DEFAULT NULL,
  `rejection_reason` varchar(255) DEFAULT NULL,
  `recruiter_notes` text,
  `com_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_shortlist` (`recruiter_id`,`candidate_id`)
) ENGINE=InnoDB AUTO_INCREMENT=482 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ats_shortlist`
--

LOCK TABLES `ats_shortlist` WRITE;
/*!40000 ALTER TABLE `ats_shortlist` DISABLE KEYS */;
INSERT INTO `ats_shortlist` VALUES (1,6,8,'Angular developer with MySQL and REST API, 3–5 years',76,4,33,100,100,'AI_MATCHED','2026-03-28 19:21:37','Angular (3y 3m), Angular (5y 3m), bootstrap (4y 1m), typescript (5y 2m)','Angular,bootstrap,typescript, Angular 10/11/12+,Express.js,MongoDB,Node JS,Redis DB,TypeScript','2026-05-24 16:47:25','{\"roleMatch\": \"No\", \"skillMatch\": \"Yes\", \"salaryMatch\": \"Yes\", \"noticePeriod\": \"15 Days or less\", \"matchedSkills\": [\"angular\"], \"missingSkills\": [], \"aiSemanticScore\": 4, \"searchedKeyword\": \"Angular developer with MySQL and REST API, 3–5 years\", \"projectExperience\": \"Yes\"}',NULL,NULL,NULL,NULL,NULL),(2,6,7,'Angular developer with MySQL and REST API, 3–5 years',89,0,33,100,100,'ON_HOLD','2026-03-28 19:21:37','adobe-xd (4y 2m), Angular (10y 4m), Angular (3y 2m), bootstrap (10y 3m), css3 (10y 2m), figma (5y 3m), html5 (10y 5m), reactjs (2y 1m)','adobe-xd,Angular,bootstrap,css3,figma,html5,reactjs, Angular,Angular CLI,Angular Material,Angular Routing,Bootstrap,Figma,HTML,React.js,Sass / SCSS','2026-05-22 17:02:08','{\"roleMatch\": \"Yes\", \"skillMatch\": \"Yes\", \"salaryMatch\": \"Yes\", \"noticePeriod\": \"Immediate Joiner\", \"matchedSkills\": [\"figma\"], \"missingSkills\": [\"uiux\"], \"aiSemanticScore\": 0, \"searchedKeyword\": \"\\n    UX/UI Designer\\n    figma prototyping wireframing\\n    Hyderabad\\n    5 years\\n  \", \"projectExperience\": \"Yes\"}','WAITING',NULL,NULL,'this candidate',NULL),(35,4,8,'Angular developer with MySQL and REST API, 3–5 years',78,65,100,100,50,'AI_MATCHED','2026-03-29 10:47:20','Angular (3y 3m), Angular (5y 3m), bootstrap (4y 1m), typescript (5y 2m)','Angular,bootstrap,typescript, Angular 10/11/12+,Express.js,MongoDB,Node JS,Redis DB,TypeScript','2026-03-29 16:17:20','{\"roleMatch\": \"No\", \"skillMatch\": \"Yes\", \"salaryMatch\": \"Yes\", \"noticePeriod\": \"15 Days or less\", \"matchedSkills\": [\"angular\"], \"missingSkills\": [], \"aiSemanticScore\": 65, \"searchedKeyword\": \"Angular developer with MySQL and REST API, 3–5 years\", \"projectExperience\": \"No\"}',NULL,NULL,NULL,NULL,NULL),(36,4,7,'Angular developer with MySQL and REST API, 3–5 years',74,59,100,100,50,'AI_MATCHED','2026-03-29 10:47:20','adobe-xd (4y 2m), Angular (10y 4m), Angular (3y 2m), bootstrap (10y 3m), css3 (10y 2m), figma (5y 3m), html5 (10y 5m), reactjs (2y 1m)','adobe-xd,Angular,bootstrap,css3,figma,html5,reactjs, Angular,Angular CLI,Angular Material,Angular Routing,Bootstrap,Figma,HTML,React.js,Sass / SCSS','2026-03-29 16:17:20','{\"roleMatch\": \"No\", \"skillMatch\": \"Yes\", \"salaryMatch\": \"Yes\", \"noticePeriod\": \"Immediate Joiner\", \"matchedSkills\": [\"angular\"], \"missingSkills\": [], \"aiSemanticScore\": 59, \"searchedKeyword\": \"Angular developer with MySQL and REST API, 3–5 years\", \"projectExperience\": \"No\"}',NULL,NULL,NULL,NULL,NULL);
/*!40000 ALTER TABLE `ats_shortlist` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `audit_logs`
--

DROP TABLE IF EXISTS `audit_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `audit_logs` (
  `log_id` int NOT NULL AUTO_INCREMENT,
  `com_id` int DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  `action_type` varchar(100) DEFAULT NULL,
  `module_name` varchar(100) DEFAULT NULL,
  `reference_id` int DEFAULT NULL,
  `ip_address` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`log_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `audit_logs`
--

LOCK TABLES `audit_logs` WRITE;
/*!40000 ALTER TABLE `audit_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `audit_logs` ENABLE KEYS */;
UNLOCK TABLES;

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

--
-- Table structure for table `candidate_auto_verification`
--

DROP TABLE IF EXISTS `candidate_auto_verification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `candidate_auto_verification` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `duplicate_resume` tinyint DEFAULT '0',
  `fake_email` tinyint DEFAULT '0',
  `linkedin_found` tinyint DEFAULT '0',
  `github_found` tinyint DEFAULT '0',
  `portfolio_found` tinyint DEFAULT '0',
  `project_strength_score` int DEFAULT '0',
  `trust_score` int DEFAULT '100',
  `verification_status` varchar(50) DEFAULT NULL,
  `risk_flags` text,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `candidate_auto_verification`
--

LOCK TABLES `candidate_auto_verification` WRITE;
/*!40000 ALTER TABLE `candidate_auto_verification` DISABLE KEYS */;
/*!40000 ALTER TABLE `candidate_auto_verification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `candidate_search_index`
--

DROP TABLE IF EXISTS `candidate_search_index`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `candidate_search_index` (
  `user_id` int NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `mobile` varchar(20) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `title` varchar(255) DEFAULT NULL,
  `experience` int DEFAULT NULL,
  `skills` text,
  `resume_text` longtext,
  `embedding` json DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  KEY `idx_location` (`location`),
  KEY `idx_experience` (`experience`),
  KEY `idx_updated` (`updated_at`),
  FULLTEXT KEY `resume_text` (`resume_text`,`skills`,`title`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `candidate_search_index`
--

LOCK TABLES `candidate_search_index` WRITE;
/*!40000 ALTER TABLE `candidate_search_index` DISABLE KEYS */;
/*!40000 ALTER TABLE `candidate_search_index` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `candidate_skills_flat`
--

DROP TABLE IF EXISTS `candidate_skills_flat`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `candidate_skills_flat` (
  `user_id` int NOT NULL,
  `allSkills` text,
  `updated_at` datetime DEFAULT NULL,
  PRIMARY KEY (`user_id`),
  FULLTEXT KEY `allSkills` (`allSkills`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `candidate_skills_flat`
--

LOCK TABLES `candidate_skills_flat` WRITE;
/*!40000 ALTER TABLE `candidate_skills_flat` DISABLE KEYS */;
/*!40000 ALTER TABLE `candidate_skills_flat` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `candidate_stage_tracking`
--

DROP TABLE IF EXISTS `candidate_stage_tracking`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `candidate_stage_tracking` (
  `id` int NOT NULL AUTO_INCREMENT,
  `job_id` int NOT NULL,
  `candidate_id` int NOT NULL,
  `com_id` int NOT NULL,
  `current_stage_id` int NOT NULL,
  `moved_by` int DEFAULT NULL,
  `moved_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `candidate_stage_tracking`
--

LOCK TABLES `candidate_stage_tracking` WRITE;
/*!40000 ALTER TABLE `candidate_stage_tracking` DISABLE KEYS */;
/*!40000 ALTER TABLE `candidate_stage_tracking` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `candidate_verification`
--

DROP TABLE IF EXISTS `candidate_verification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `candidate_verification` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `email_verified` tinyint DEFAULT '0',
  `email_verified_at` datetime DEFAULT NULL,
  `linkedin_verified` tinyint DEFAULT '0',
  `linkedin_url` text,
  `github_verified` tinyint DEFAULT '0',
  `github_url` text,
  `portfolio_verified` tinyint DEFAULT '0',
  `portfolio_url` text,
  `company_email_verified` tinyint DEFAULT '0',
  `company_email` text,
  `kyc_verified` tinyint DEFAULT '0',
  `kyc_doc_type` varchar(50) DEFAULT NULL,
  `ai_consistency_score` int DEFAULT '0',
  `verification_level` varchar(50) DEFAULT 'UNVERIFIED',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `candidate_verification`
--

LOCK TABLES `candidate_verification` WRITE;
/*!40000 ALTER TABLE `candidate_verification` DISABLE KEYS */;
/*!40000 ALTER TABLE `candidate_verification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `certification`
--

DROP TABLE IF EXISTS `certification`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `certification` (
  `id` int NOT NULL AUTO_INCREMENT,
  `cer_name` varchar(200) NOT NULL,
  `cer_completed` varchar(20) DEFAULT NULL,
  `cer_url` varchar(255) DEFAULT NULL,
  `cer_valid_start` varchar(25) DEFAULT NULL,
  `cer_valid_end` varchar(25) DEFAULT NULL,
  `users_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_cert_user` (`users_id`),
  CONSTRAINT `fk_cert_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `certification`
--

LOCK TABLES `certification` WRITE;
/*!40000 ALTER TABLE `certification` DISABLE KEYS */;
/*!40000 ALTER TABLE `certification` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `chats`
--

DROP TABLE IF EXISTS `chats`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `chats` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `candidate_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_chat` (`recruiter_id`,`candidate_id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `chats`
--

LOCK TABLES `chats` WRITE;
/*!40000 ALTER TABLE `chats` DISABLE KEYS */;
INSERT INTO `chats` VALUES (1,6,8,'2026-04-17 01:04:29'),(2,6,7,'2026-04-18 00:10:23');
/*!40000 ALTER TABLE `chats` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `company_credits`
--

DROP TABLE IF EXISTS `company_credits`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company_credits` (
  `id` int NOT NULL AUTO_INCREMENT,
  `com_id` int NOT NULL,
  `credit_balance` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_company` (`com_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company_credits`
--

LOCK TABLES `company_credits` WRITE;
/*!40000 ALTER TABLE `company_credits` DISABLE KEYS */;
/*!40000 ALTER TABLE `company_credits` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `company_join_requests`
--

DROP TABLE IF EXISTS `company_join_requests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company_join_requests` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `company_domain` varchar(255) DEFAULT NULL,
  `requested_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company_join_requests`
--

LOCK TABLES `company_join_requests` WRITE;
/*!40000 ALTER TABLE `company_join_requests` DISABLE KEYS */;
INSERT INTO `company_join_requests` VALUES (1,'Kandukuri Bullibabu','ba@findlyjob.com','$2b$10$nTlBRZqhDmnYXN9W3LqaX.0hcI.CGzAFds/haepMq/kxeFafu8rlS','findlyjob.com','2026-02-24 05:05:10'),(2,'babu','babu1@findlyjob.com','$2b$10$upDDskNOGaI43hjO2clRxOYjz8AUJVBs.snBxWGoRQ8dvQjXoRqa.','findlyjob.com','2026-02-24 05:07:57'),(3,'babu','babu1@findlyjob.com','$2b$10$JTSsTOMm915.DQ3y6Oju.uQysKOIVZo4zRvM1WcSOIiHg5aqNUnq.','findlyjob.com','2026-02-24 05:14:35'),(4,'babu','babu1@findlyjob.com','$2b$10$Y27yPEG/TS19fIvMyz4j6.01khRdgE0cpki4lOhTjQ0421pbAwtOq','findlyjob.com','2026-02-24 05:15:42');
/*!40000 ALTER TABLE `company_join_requests` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `company_plans`
--

DROP TABLE IF EXISTS `company_plans`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company_plans` (
  `id` int NOT NULL AUTO_INCREMENT,
  `com_id` int NOT NULL,
  `plan_id` int NOT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_plan` (`plan_id`),
  CONSTRAINT `fk_plan` FOREIGN KEY (`plan_id`) REFERENCES `plans` (`plan_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company_plans`
--

LOCK TABLES `company_plans` WRITE;
/*!40000 ALTER TABLE `company_plans` DISABLE KEYS */;
INSERT INTO `company_plans` VALUES (1,6,4,'2026-06-12','2026-07-12',1,'2026-06-12 11:13:23','2026-06-12 11:13:23');
/*!40000 ALTER TABLE `company_plans` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `company_roles`
--

DROP TABLE IF EXISTS `company_roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `company_roles` (
  `role_id` int NOT NULL AUTO_INCREMENT,
  `com_id` int NOT NULL,
  `role_name` varchar(100) NOT NULL,
  `is_system_role` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `company_roles`
--

LOCK TABLES `company_roles` WRITE;
/*!40000 ALTER TABLE `company_roles` DISABLE KEYS */;
INSERT INTO `company_roles` VALUES (1,1,'Company Admin',1,'2026-02-23 00:01:43'),(2,1,'HR',1,'2026-02-23 00:01:43'),(3,1,'Hiring Manager',1,'2026-02-23 00:01:43'),(4,1,'Interviewer',1,'2026-02-23 00:01:43');
/*!40000 ALTER TABLE `company_roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `credit_packages`
--

DROP TABLE IF EXISTS `credit_packages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `credit_packages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `points` int NOT NULL,
  `bonus_points` int DEFAULT '0',
  `price` decimal(10,2) NOT NULL,
  `status` tinyint DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `credit_packages`
--

LOCK TABLES `credit_packages` WRITE;
/*!40000 ALTER TABLE `credit_packages` DISABLE KEYS */;
INSERT INTO `credit_packages` VALUES (1,100,20,899.00,1),(2,300,75,2499.00,1),(3,500,150,3999.00,1);
/*!40000 ALTER TABLE `credit_packages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `education_details`
--

DROP TABLE IF EXISTS `education_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `education_details` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_edu` varchar(150) NOT NULL,
  `user_uni` varchar(200) DEFAULT NULL,
  `user_course` varchar(150) DEFAULT NULL,
  `user_spe` varchar(150) DEFAULT NULL,
  `user_dur_start` varchar(7) DEFAULT NULL,
  `user_dur_end` varchar(7) DEFAULT NULL,
  `coure_type` varchar(100) DEFAULT NULL,
  `user_grading` varchar(50) DEFAULT NULL,
  `users_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_education_details_user` (`users_id`),
  CONSTRAINT `fk_education_details_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `education_details`
--

LOCK TABLES `education_details` WRITE;
/*!40000 ALTER TABLE `education_details` DISABLE KEYS */;
INSERT INTO `education_details` VALUES (5,'Bachelor’s Degree','Khader memorial college of endd ','B.Tech','EEE','2009-03','2013-04','Full Time','Scale 10 Grading',7,'2026-01-15 18:07:57','2026-01-15 18:07:57'),(6,'Secondary School','Board of secondary ','','','2006-06','2007-03','Full Time','Grading System',7,'2026-01-16 00:12:42','2026-01-16 00:12:42');
/*!40000 ALTER TABLE `education_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `export_logs`
--

DROP TABLE IF EXISTS `export_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `export_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `com_id` int DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  `export_type` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `export_logs`
--

LOCK TABLES `export_logs` WRITE;
/*!40000 ALTER TABLE `export_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `export_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `invoices`
--

DROP TABLE IF EXISTS `invoices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `invoices` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruit_id` int NOT NULL,
  `com_id` int DEFAULT NULL,
  `payment_id` varchar(100) NOT NULL,
  `invoice_number` varchar(50) NOT NULL,
  `base_amount` decimal(10,2) DEFAULT NULL,
  `gst_amount` decimal(10,2) DEFAULT NULL,
  `gst_percent` decimal(5,2) DEFAULT NULL,
  `total_amount` decimal(10,2) DEFAULT NULL,
  `invoice_date` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `invoice_file` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `invoice_number` (`invoice_number`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `invoices`
--

LOCK TABLES `invoices` WRITE;
/*!40000 ALTER TABLE `invoices` DISABLE KEYS */;
INSERT INTO `invoices` VALUES (1,3,NULL,'pay_S5AVNa5SR4yZ8h','INV-2026-1768701533562',NULL,NULL,NULL,NULL,'2026-01-18','2026-01-18 01:58:53',NULL),(2,3,NULL,'pay_SD3jdx7LGmj3Js','INV-2026-1770424414762',NULL,NULL,NULL,NULL,'2026-02-07','2026-02-07 00:33:34',NULL),(3,5,NULL,'pay_SLcJIhuhbtoWZQ','INV-2026-1772292897205',NULL,NULL,NULL,NULL,'2026-02-28','2026-02-28 15:34:57',NULL),(4,3,NULL,'pay_SM2fkj24BZRshc','INV-2026-1772385736948',NULL,NULL,NULL,NULL,'2026-03-01','2026-03-01 17:22:16',NULL),(5,3,NULL,'pay_SM2wN9QxG5y2AJ','INV-2026-1772386680286',999.00,179.82,18.00,1178.82,'2026-03-01','2026-03-01 17:38:00',NULL),(6,3,NULL,'pay_SM2xY27H0gLyWT','INV-2026-1772386746919',999.00,179.82,18.00,1178.82,'2026-03-01','2026-03-01 17:39:06',NULL),(7,6,NULL,'pay_SM3ZymuXAYcnBV','INV-2026-1772388930513',999.00,179.82,18.00,1178.82,'2026-03-01','2026-03-01 18:15:30',NULL),(8,6,NULL,'pay_SUk5m3Pvj01MvZ','INV-2026-1774285365733',999.00,179.82,18.00,1178.82,'2026-03-23','2026-03-23 17:02:45',NULL),(9,4,NULL,'pay_SX0s3OyhT9otch','INV-2026-1774781132215',2499.00,449.82,18.00,2948.82,'2026-03-29','2026-03-29 10:45:32',NULL),(10,6,6,'pay_ShuVWWvKAK7gDk','INV-2026-1777160463888',2499.00,449.82,18.00,2948.82,'2026-04-26','2026-04-25 23:41:03',NULL),(11,6,6,'pay_SzKQVcyzaX5UVt','INV-2026-1780963534055',4999.00,899.82,18.00,5898.82,'2026-06-09','2026-06-09 00:05:34',NULL),(12,6,NULL,'pay_T0GagXRcRTeBlo','INV-2026-1781168367265',2499.00,449.82,18.00,2948.82,'2026-06-11','2026-06-11 08:59:27',NULL),(13,6,NULL,'pay_T0Hr7vCMWKeh2L','INV-2026-1781172815318',2499.00,449.82,18.00,2948.82,'2026-06-11','2026-06-11 10:13:35',NULL),(14,6,NULL,'pay_T0KvllChydPscF','INV-2026-1781183644840',2499.00,449.82,18.00,2948.82,'2026-06-11','2026-06-11 13:14:04',NULL),(15,6,6,'pay_T0LIfCWddey60p','INV-2026-1781184943388',2499.00,449.82,18.00,2948.82,'2026-06-11','2026-06-11 13:35:43',NULL),(16,6,6,'pay_T0YoxNw89tHzjx','INV-2026-1781232562703',4999.00,899.82,18.00,5898.82,'2026-06-12','2026-06-12 02:49:22','uploads/invoices/INV-2026-1781232562703.pdf'),(17,6,6,'pay_T0e5nMdsOop0Bt','INV-2026-1781251122288',2499.00,449.82,18.00,2948.82,'2026-06-12','2026-06-12 07:58:42','uploads/invoices/INV-2026-1781251122288.pdf'),(18,6,6,'pay_T0fsGqzrUmSyMn','INV-2026-1781257399272',4999.00,899.82,18.00,5898.82,'2026-06-12','2026-06-12 09:43:19','uploads/invoices/INV-2026-1781257399272.pdf'),(19,6,6,'pay_T0hPS7oIDDCKY6','INV-2026-1781262803055',12999.00,2339.82,18.00,15338.82,'2026-06-12','2026-06-12 11:13:23','uploads/invoices/INV-2026-1781262803055.pdf');
/*!40000 ALTER TABLE `invoices` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_applications`
--

DROP TABLE IF EXISTS `job_applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_applications` (
  `application_id` int NOT NULL AUTO_INCREMENT,
  `job_id` int NOT NULL,
  `candidate_id` int NOT NULL,
  `com_id` int NOT NULL,
  `applied_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `source` enum('portal','ai_match','manual','internal') DEFAULT 'portal',
  `status` enum('applied','shortlisted','rejected','hired') DEFAULT 'applied',
  PRIMARY KEY (`application_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_applications`
--

LOCK TABLES `job_applications` WRITE;
/*!40000 ALTER TABLE `job_applications` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_pipeline_stages`
--

DROP TABLE IF EXISTS `job_pipeline_stages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_pipeline_stages` (
  `stage_id` int NOT NULL AUTO_INCREMENT,
  `job_id` int NOT NULL,
  `com_id` int NOT NULL,
  `stage_name` varchar(100) NOT NULL,
  `stage_order` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`stage_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_pipeline_stages`
--

LOCK TABLES `job_pipeline_stages` WRITE;
/*!40000 ALTER TABLE `job_pipeline_stages` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_pipeline_stages` ENABLE KEYS */;
UNLOCK TABLES;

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
/*!40000 ALTER TABLE `job_titles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `keyskills`
--

DROP TABLE IF EXISTS `keyskills`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `keyskills` (
  `keyskill_id` int NOT NULL AUTO_INCREMENT,
  `users_id` int NOT NULL,
  `skill_name` varchar(150) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`keyskill_id`),
  KEY `fk_keyskills_user` (`users_id`),
  KEY `idx_keyskill_user` (`users_id`),
  KEY `idx_keyskill_users` (`users_id`),
  FULLTEXT KEY `ft_skill_name` (`skill_name`),
  CONSTRAINT `fk_keyskills_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=36 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `keyskills`
--

LOCK TABLES `keyskills` WRITE;
/*!40000 ALTER TABLE `keyskills` DISABLE KEYS */;
INSERT INTO `keyskills` VALUES (21,7,'HTML','2026-01-15 17:19:04','2026-01-15 17:19:04'),(22,7,'Sass / SCSS','2026-01-15 17:19:04','2026-01-15 17:19:04'),(23,7,'Figma','2026-01-15 17:19:04','2026-01-15 17:19:04'),(24,7,'Angular CLI','2026-01-15 17:19:04','2026-01-15 17:19:04'),(25,7,'Angular Material','2026-01-15 17:19:04','2026-01-15 17:19:04'),(26,7,'Bootstrap','2026-01-15 17:19:04','2026-01-15 17:19:04'),(27,7,'Angular','2026-01-15 17:19:04','2026-01-15 17:19:04'),(28,7,'Angular Routing','2026-01-15 17:19:04','2026-01-15 17:19:04'),(29,7,'React.js','2026-01-15 17:19:04','2026-01-15 17:19:04'),(30,8,'Angular 10/11/12+','2026-02-01 16:49:02','2026-02-01 16:49:02'),(31,8,'Node JS','2026-02-01 16:49:02','2026-02-01 16:49:02'),(32,8,'Express.js','2026-02-01 16:49:02','2026-02-01 16:49:02'),(33,8,'TypeScript','2026-02-01 16:49:02','2026-02-01 16:49:02'),(34,8,'MongoDB','2026-02-01 16:49:02','2026-02-01 16:49:02'),(35,8,'Redis DB','2026-02-01 16:49:02','2026-02-01 16:49:02');
/*!40000 ALTER TABLE `keyskills` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `language_details`
--

DROP TABLE IF EXISTS `language_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `language_details` (
  `id` int NOT NULL AUTO_INCREMENT,
  `lang_name` varchar(100) NOT NULL,
  `lang_profi` varchar(100) DEFAULT NULL,
  `lang_read` tinyint(1) DEFAULT '0',
  `lang_write` tinyint(1) DEFAULT '0',
  `lang_speak` tinyint(1) DEFAULT '0',
  `users_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_language_details_user` (`users_id`),
  CONSTRAINT `fk_language_details_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `language_details`
--

LOCK TABLES `language_details` WRITE;
/*!40000 ALTER TABLE `language_details` DISABLE KEYS */;
INSERT INTO `language_details` VALUES (3,'English','Middler',1,1,1,7,'2026-01-15 18:06:56','2026-01-15 18:06:56'),(4,'Telugu','Expert',1,1,1,7,'2026-01-15 18:07:06','2026-01-15 18:07:06');
/*!40000 ALTER TABLE `language_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `login_history`
--

DROP TABLE IF EXISTS `login_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `login_history` (
  `history_id` int NOT NULL AUTO_INCREMENT,
  `userId_login` int NOT NULL,
  `last_login` timestamp NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`history_id`),
  KEY `fk_login_history_user` (`userId_login`),
  CONSTRAINT `fk_login_history_user` FOREIGN KEY (`userId_login`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `login_history`
--

LOCK TABLES `login_history` WRITE;
/*!40000 ALTER TABLE `login_history` DISABLE KEYS */;
INSERT INTO `login_history` VALUES (24,7,'2026-01-15 16:05:02','2026-01-15 16:05:01'),(25,7,'2026-01-15 23:38:25','2026-01-15 23:38:24'),(26,7,'2026-01-16 00:01:13','2026-01-16 00:01:13'),(27,7,'2026-01-16 10:28:09','2026-01-16 10:28:08'),(28,7,'2026-01-16 12:50:15','2026-01-16 12:50:14'),(29,7,'2026-01-20 09:06:21','2026-01-20 09:06:20'),(30,8,'2026-02-01 16:41:25','2026-02-01 16:41:25'),(31,7,'2026-02-19 16:01:14','2026-02-19 16:01:14'),(32,7,'2026-02-19 23:12:37','2026-02-19 23:12:37'),(33,8,'2026-02-19 23:14:13','2026-02-19 23:14:12'),(34,7,'2026-03-21 12:13:52','2026-03-21 12:13:51');
/*!40000 ALTER TABLE `login_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `chat_id` int NOT NULL,
  `sender_id` int NOT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
INSERT INTO `messages` VALUES (1,1,6,'hello','2026-04-17 01:54:20'),(2,1,6,'hello','2026-04-17 04:26:11'),(3,1,6,'hello','2026-04-17 06:07:36'),(4,1,6,'hello','2026-04-17 06:08:10'),(5,1,6,'hello','2026-04-17 06:55:06'),(6,1,6,'hi','2026-04-17 06:55:25'),(7,1,6,'hello','2026-04-17 06:56:07'),(8,1,6,'hello','2026-04-17 07:25:48'),(9,1,6,'hello','2026-04-17 07:29:31'),(10,1,6,'hello','2026-04-17 08:27:05'),(11,1,6,'Hi','2026-04-17 08:28:26'),(12,1,6,'hello','2026-04-17 08:28:35'),(13,1,6,'hi','2026-04-17 11:24:42'),(14,1,6,'Hello Sir','2026-04-18 01:02:44'),(15,1,6,'angular developer requires angular, mysql, api. Candidate with 10 yrs matches angular','2026-04-18 01:14:19');
/*!40000 ALTER TABLE `messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `notes_rce`
--

DROP TABLE IF EXISTS `notes_rce`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `notes_rce` (
  `id` int NOT NULL AUTO_INCREMENT,
  `notes` text NOT NULL,
  `recruiter_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `candidate_id` int DEFAULT NULL,
  `job_id` int DEFAULT NULL,
  `com_id` int DEFAULT NULL,
  `note_type` varchar(50) DEFAULT NULL,
  `priority` enum('normal','high','urgent') DEFAULT 'normal',
  `follow_up_date` datetime DEFAULT NULL,
  `status` varchar(30) DEFAULT 'open',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `notes_rce`
--

LOCK TABLES `notes_rce` WRITE;
/*!40000 ALTER TABLE `notes_rce` DISABLE KEYS */;
INSERT INTO `notes_rce` VALUES (1,'need to close the angular developer position',6,'2026-04-25 17:17:45','2026-04-25 17:17:45',NULL,NULL,6,'Job_Position','high','2026-04-30 22:47:00','open');
/*!40000 ALTER TABLE `notes_rce` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `payments`
--

DROP TABLE IF EXISTS `payments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `payments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruit_id` int NOT NULL,
  `plan_id` int DEFAULT NULL,
  `base_amount` decimal(10,2) DEFAULT NULL,
  `gst_amount` decimal(10,2) DEFAULT NULL,
  `gst_percent` decimal(5,2) DEFAULT '18.00',
  `order_id` varchar(100) NOT NULL,
  `payment_id` varchar(100) DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `currency` varchar(10) DEFAULT 'INR',
  `status` enum('PENDING','SUCCESS','FAILED') NOT NULL,
  `payment_method` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `payment_for` enum('plan','credits') NOT NULL,
  `reference_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `payment_id` (`payment_id`),
  KEY `recruit_id` (`recruit_id`),
  KEY `order_id` (`order_id`)
) ENGINE=InnoDB AUTO_INCREMENT=32 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `payments`
--

LOCK TABLES `payments` WRITE;
/*!40000 ALTER TABLE `payments` DISABLE KEYS */;
INSERT INTO `payments` VALUES (1,3,1,999.00,179.82,18.00,'order_SD3jMeZGBJR331','pay_SD3jdx7LGmj3Js',1178.82,'INR','SUCCESS','upi','2026-02-07 00:33:02','2026-02-07 00:33:34','plan',NULL),(2,3,NULL,899.00,161.82,18.00,'order_SJf5YNEnPUgGXK',NULL,1060.82,'INR','PENDING',NULL,'2026-02-23 16:59:45','2026-02-23 16:59:45','credits',1),(3,5,1,999.00,179.82,18.00,'order_SLcJ0FKtnTpkCi','pay_SLcJIhuhbtoWZQ',1178.82,'INR','SUCCESS','upi','2026-02-28 15:34:24','2026-02-28 15:34:57','plan',NULL),(4,3,1,999.00,179.82,18.00,'order_SM2cVDcN2GfDts','pay_SM2fkj24BZRshc',1178.82,'INR','SUCCESS','upi','2026-03-01 17:18:55','2026-03-01 17:22:16','plan',NULL),(5,3,1,999.00,179.82,18.00,'order_SM2vU5loXJWmLB','pay_SM2wN9QxG5y2AJ',1178.82,'INR','SUCCESS','upi','2026-03-01 17:36:54','2026-03-01 17:38:00','plan',NULL),(6,3,1,999.00,179.82,18.00,'order_SM2xNb4A2Vatek','pay_SM2xY27H0gLyWT',1178.82,'INR','SUCCESS','upi','2026-03-01 17:38:41','2026-03-01 17:39:06','plan',NULL),(7,6,1,999.00,179.82,18.00,'order_SM3Zp0RLNNlFn8','pay_SM3ZymuXAYcnBV',1178.82,'INR','SUCCESS','upi','2026-03-01 18:15:05','2026-03-01 18:15:30','plan',NULL),(8,6,1,999.00,179.82,18.00,'order_SUExaa8GAp8McD',NULL,1178.82,'INR','PENDING',NULL,'2026-03-22 10:35:13','2026-03-22 10:35:13','plan',NULL),(9,6,1,999.00,179.82,18.00,'order_SUk5Y5t0eQfEbj','pay_SUk5m3Pvj01MvZ',1178.82,'INR','SUCCESS','upi','2026-03-23 17:02:16','2026-03-23 17:02:45','plan',NULL),(10,4,2,2499.00,449.82,18.00,'order_SX0rexAEOR4CnL','pay_SX0s3OyhT9otch',2948.82,'INR','SUCCESS','upi','2026-03-29 10:44:53','2026-03-29 10:45:32','plan',NULL),(11,6,2,2499.00,449.82,18.00,'order_ShuTCAGbY5MLgZ','pay_ShuVWWvKAK7gDk',2948.82,'INR','SUCCESS','wallet','2026-04-25 23:38:32','2026-04-25 23:41:03','plan',NULL),(12,6,3,4999.00,899.82,18.00,'order_SzKMPADfs496nx',NULL,5898.82,'INR','PENDING',NULL,'2026-06-09 00:01:12','2026-06-09 00:01:12','plan',NULL),(13,6,3,4999.00,899.82,18.00,'order_SzKP0hS9D8dP5u','pay_SzKQVcyzaX5UVt',5898.82,'INR','SUCCESS','card','2026-06-09 00:03:40','2026-06-09 00:05:34','plan',NULL),(14,6,3,4999.00,899.82,18.00,'order_T0GIxweFRxve6o','pay_T0GKG3i5cCW4Vh',5898.82,'INR','SUCCESS','card','2026-06-11 08:42:12','2026-06-11 08:43:54','plan',NULL),(15,6,3,4999.00,899.82,18.00,'order_T0GW14NjDxwqmi',NULL,5898.82,'INR','PENDING',NULL,'2026-06-11 08:54:34','2026-06-11 08:54:34','plan',NULL),(16,6,2,2499.00,449.82,18.00,'order_T0GXIJ181iCYZH','pay_T0GagXRcRTeBlo',2948.82,'INR','SUCCESS','card','2026-06-11 08:55:46','2026-06-11 08:59:27','plan',NULL),(17,6,2,2499.00,449.82,18.00,'order_T0HnTQCSkl8UFc',NULL,2948.82,'INR','PENDING',NULL,'2026-06-11 10:09:47','2026-06-11 10:09:47','plan',NULL),(18,6,2,2499.00,449.82,18.00,'order_T0Hqi9z8MW7oMD','pay_T0Hr7vCMWKeh2L',2948.82,'INR','SUCCESS','card','2026-06-11 10:12:51','2026-06-11 10:13:35','plan',NULL),(19,6,2,2499.00,449.82,18.00,'order_T0KsGQZv0jijOp',NULL,2948.82,'INR','PENDING',NULL,'2026-06-11 13:10:24','2026-06-11 13:10:24','plan',NULL),(20,6,2,2499.00,449.82,18.00,'order_T0KvNufzBzKMBP','pay_T0KvllChydPscF',2948.82,'INR','SUCCESS','card','2026-06-11 13:13:21','2026-06-11 13:14:04','plan',NULL),(21,6,2,2499.00,449.82,18.00,'order_T0LIFpRVl0cRfX','pay_T0LIfCWddey60p',2948.82,'INR','SUCCESS','card','2026-06-11 13:35:00','2026-06-11 13:35:43','plan',NULL),(22,6,3,4999.00,899.82,18.00,'order_T0YoIhqipILnu6','pay_T0YoxNw89tHzjx',5898.82,'INR','SUCCESS','card','2026-06-12 02:48:20','2026-06-12 02:49:22','plan',NULL),(23,6,2,2499.00,449.82,18.00,'order_T0e5PA8fEfyIFa','pay_T0e5nMdsOop0Bt',2948.82,'INR','SUCCESS','card','2026-06-12 07:57:59','2026-06-12 07:58:42','plan',NULL),(24,6,3,4999.00,899.82,18.00,'order_T0fnkwHge1S4sX','pay_T0fo3V6iL7JO2h',5898.82,'INR','SUCCESS','card','2026-06-12 09:38:39','2026-06-12 09:39:15','plan',NULL),(25,6,3,4999.00,899.82,18.00,'order_T0fry14b5Z9GJN','pay_T0fsGqzrUmSyMn',5898.82,'INR','SUCCESS','card','2026-06-12 09:42:39','2026-06-12 09:43:19','plan',NULL),(26,6,4,12999.00,2339.82,18.00,'order_T0gyt4TOvx8glP','pay_T0gzBLxHWyDzk1',15338.82,'INR','SUCCESS','card','2026-06-12 10:47:53','2026-06-12 10:48:33','plan',NULL),(27,6,4,12999.00,2339.82,18.00,'order_T0h9IQZFLH9wAh','pay_T0h9dR7tcRHzj0',15338.82,'INR','SUCCESS','card','2026-06-12 10:57:45','2026-06-12 10:58:23','plan',NULL),(28,6,4,12999.00,2339.82,18.00,'order_T0hAkWyreOy3sa','pay_T0hB7Vi5acxErJ',15338.82,'INR','SUCCESS','card','2026-06-12 10:59:07','2026-06-12 10:59:49','plan',NULL),(29,6,4,12999.00,2339.82,18.00,'order_T0hL1OEkocQy0t','pay_T0hLHy0Mke17q9',15338.82,'INR','SUCCESS','card','2026-06-12 11:08:53','2026-06-12 11:09:28','plan',NULL),(30,6,4,12999.00,2339.82,18.00,'order_T0hNMieDwqKyjv','pay_T0hNgrTymnhaht',15338.82,'INR','SUCCESS','card','2026-06-12 11:11:06','2026-06-12 11:11:43','plan',NULL),(31,6,4,12999.00,2339.82,18.00,'order_T0hP8FpWuPjYQO','pay_T0hPS7oIDDCKY6',15338.82,'INR','SUCCESS','card','2026-06-12 11:12:46','2026-06-12 11:13:23','plan',NULL);
/*!40000 ALTER TABLE `payments` ENABLE KEYS */;
UNLOCK TABLES;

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
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `plans`
--

LOCK TABLES `plans` WRITE;
/*!40000 ALTER TABLE `plans` DISABLE KEYS */;
INSERT INTO `plans` VALUES (1,'Launch','Starter Hiring','launch',999.00,30,'Best for startups & first-time recruiters','Start hiring with simple AI-powered matching',5,1,50,10,10,1,'basic',20,0,'[\"5 Job Posts\", \"1 Recruiter Account\", \"50 Resume Views\", \"10 Resume Downloads\", \"10 Shortlists\", \"20 AI Matches (Basic)\"]','[\"Keyword-based matching\", \"Basic candidate ranking\"]','2026-03-22 01:06:13','2026-03-22 01:06:13',0.00,NULL,NULL,'monthly'),(2,'Scale','Smart Hiring','scale',2499.00,30,'Best for growing companies','Hire faster with smarter AI recommendations',20,2,200,50,50,1,'regular',100,1,'[\"20 Job Posts\", \"2 Recruiter Accounts\", \"200 Resume Views\", \"50 Resume Downloads\", \"50 Shortlists\", \"100 AI Matches (Regular)\"]','[\"AI-based candidate ranking\", \"Resume keyword detection\", \"Smart shortlist suggestions\"]','2026-03-22 01:06:13','2026-03-22 01:06:13',0.00,NULL,NULL,'monthly'),(3,'Dominate','Advanced AI Hiring','dominate',4999.00,30,'Best for scaling teams & agencies','Make data-driven hiring decisions with AI insights',50,5,500,150,150,1,'advanced',300,0,'[\"50 Job Posts\", \"5 Recruiter Accounts\", \"500 Resume Views\", \"150 Resume Downloads\", \"150 Shortlists\", \"300 AI Matches (Advanced)\"]','[\"Resume skill extraction\", \"Matched & missing skills detection\", \"AI candidate explanation\", \"Better candidate scoring\"]','2026-03-22 01:06:13','2026-03-22 01:06:13',0.00,NULL,NULL,'monthly'),(4,'Dominate Plus','Enterprise AI Hiring','dominate',12999.00,30,'Best for large organizations','Unlock full power of AI-driven recruitment',-1,10,-1,500,-1,1,'advanced',1000,0,'[\"Unlimited Job Posts\", \"10 Recruiter Accounts\", \"Unlimited Resume Views\", \"500 Resume Downloads\", \"Unlimited Shortlists\", \"1000 AI Matches (Advanced)\"]','[\"Advanced AI ranking engine\", \"Deep resume analysis\", \"Candidate insights & recommendations\", \"Priority AI processing\"]','2026-03-22 01:06:13','2026-03-22 01:06:13',0.00,NULL,NULL,'monthly');
/*!40000 ALTER TABLE `plans` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `point_packages`
--

DROP TABLE IF EXISTS `point_packages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `point_packages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `points` int DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `point_packages`
--

LOCK TABLES `point_packages` WRITE;
/*!40000 ALTER TABLE `point_packages` DISABLE KEYS */;
/*!40000 ALTER TABLE `point_packages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `point_transactions`
--

DROP TABLE IF EXISTS `point_transactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `point_transactions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int DEFAULT NULL,
  `points` int DEFAULT NULL,
  `type` enum('credit','debit') DEFAULT NULL,
  `reason` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `point_transactions`
--

LOCK TABLES `point_transactions` WRITE;
/*!40000 ALTER TABLE `point_transactions` DISABLE KEYS */;
/*!40000 ALTER TABLE `point_transactions` ENABLE KEYS */;
UNLOCK TABLES;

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
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `post_job`
--

LOCK TABLES `post_job` WRITE;
/*!40000 ALTER TABLE `post_job` DISABLE KEYS */;
INSERT INTO `post_job` VALUES (2,'Web Designer','Hyderabad','Full time','[\"HTML\",\"CSS\",\"Figma\",\"Photoshop\",\"Adobe Illustrator\",\"CSS3\",\"Bootstrap\",\"JavaScript\",\"SASS\"]','Technology & IT','3','2026-01-30','Associate Degree','Middle','3',4,'Based on Experience',25000,40000,'<p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a creative and detail-oriented Web Designer who can design visually appealing, user-friendly, and responsive websites. The candidate should have a strong understanding of UI/UX principles, modern web standards, and cross-browser compatibility.</span></span></p><ul><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Strong proficiency in HTML5, CSS3</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with responsive design frameworks (Bootstrap, Tailwind, etc.)</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Good understanding of JavaScript basics</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Expertise in design tools like Figma, Adobe XD, Photoshop, Illustrator</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Knowledge of UI/UX principles and usability standards</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Cross-browser and cross-device compatibility</span></span></p></li></ul>',3,'2026-01-14 23:03:59','2026-02-23 00:34:27',3),(3,'Web Development Engineer 2','Hyderabad','Project Based','[\"Angular\",\"Angular CLI\",\"Angular Testing (Jasmine, Karma)\",\"Angular Material\",\"HTML5\",\"CSS3\",\"Bootstrap\"]','Education & Training','3','2026-02-25','Bachelor Degree','Beginner','2',4,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Role &amp; responsibilities</span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"> :</span></span></strong></p><p style=\"text-align: start;\"></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Design, develop, test, and maintain web applications and user-facing features.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, maintainable, and efficient code following best engineering practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with product managers, designers, backend engineers, and QA teams.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and contribute to improving code quality and system performance.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, troubleshoot, and resolve production and non-production issues.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Optimize applications for performance, scalability, and reliability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Contribute to technical discussions, architecture decisions, and sprint planning.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Ensure adherence to security, compliance, and engineering standards</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></strong></p><p style=\"text-align: start;\"><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Required Qualifications :</span></span></strong></p><p style=\"text-align: start;\"></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Bachelors degree in Computer Science, Engineering, or a related field.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">3+ years of professional experience in web or software development.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Strong proficiency in HTML, CSS, JavaScript (ES6+).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with modern frontend frameworks such as React, Angular, or </span></span></strong><a href=\"Vue.js.\" target=\"_blank\"><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Vue.js.</span></span></strong></a></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Good understanding of RESTful APIs and integration with backend services.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience using version control systems (Git).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with software development life cycle and agile methodologies.</span></span></strong></p></li></ul><p style=\"text-align: start;\"></p><p style=\"text-align: start;\"><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Preferred Qualifications :</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with state management libraries and frontend build tools.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to cloud platforms and CI/CD pipelines.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Knowledge of performance optimization, accessibility standards, and web security practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Prior experience working in large-scale or high-traffic applications</span></span></strong></p></li></ul>',3,'2026-02-13 23:10:12','2026-02-23 00:34:27',3),(4,'Web Development Engineer 2','Hyderabad','Project Based','[\"Angular\",\"Angular CLI\",\"Angular Testing (Jasmine, Karma)\",\"Angular Material\",\"HTML5\",\"CSS3\",\"Bootstrap\"]','Education & Training','3','2026-02-25','Bachelor Degree','Beginner','2',4,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Role &amp; responsibilities</span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"> :</span></span></strong></p><p style=\"text-align: start;\"></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Design, develop, test, and maintain web applications and user-facing features.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, maintainable, and efficient code following best engineering practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with product managers, designers, backend engineers, and QA teams.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and contribute to improving code quality and system performance.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, troubleshoot, and resolve production and non-production issues.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Optimize applications for performance, scalability, and reliability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Contribute to technical discussions, architecture decisions, and sprint planning.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Ensure adherence to security, compliance, and engineering standards</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></strong></p><p style=\"text-align: start;\"><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Required Qualifications :</span></span></strong></p><p style=\"text-align: start;\"></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Bachelors degree in Computer Science, Engineering, or a related field.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">3+ years of professional experience in web or software development.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Strong proficiency in HTML, CSS, JavaScript (ES6+).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with modern frontend frameworks such as React, Angular, or </span></span></strong><a href=\"Vue.js.\" target=\"_blank\"><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Vue.js.</span></span></strong></a></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Good understanding of RESTful APIs and integration with backend services.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience using version control systems (Git).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with software development life cycle and agile methodologies.</span></span></strong></p></li></ul><p style=\"text-align: start;\"></p><p style=\"text-align: start;\"><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Preferred Qualifications :</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with state management libraries and frontend build tools.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to cloud platforms and CI/CD pipelines.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Knowledge of performance optimization, accessibility standards, and web security practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Prior experience working in large-scale or high-traffic applications</span></span></strong></p></li></ul>',3,'2026-02-13 23:12:16','2026-02-23 00:34:27',3),(5,'Web Development Engineer 3','Hyderabad','Project Based','[\"Angular\",\"Angular CLI\",\"Angular Testing (Jasmine, Karma)\",\"Angular Material\",\"HTML5\",\"CSS3\",\"Bootstrap\"]','Education & Training','3','2026-02-25','Bachelor Degree','Beginner','2',4,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Role &amp; responsibilities</span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"> :</span></span></strong></p><p style=\"text-align: start;\"></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Design, develop, test, and maintain web applications and user-facing features.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, maintainable, and efficient code following best engineering practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with product managers, designers, backend engineers, and QA teams.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and contribute to improving code quality and system performance.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, troubleshoot, and resolve production and non-production issues.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Optimize applications for performance, scalability, and reliability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Contribute to technical discussions, architecture decisions, and sprint planning.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Ensure adherence to security, compliance, and engineering standards</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></strong></p><p style=\"text-align: start;\"><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Required Qualifications :</span></span></strong></p><p style=\"text-align: start;\"></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Bachelors degree in Computer Science, Engineering, or a related field.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">3+ years of professional experience in web or software development.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Strong proficiency in HTML, CSS, JavaScript (ES6+).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with modern frontend frameworks such as React, Angular, or </span></span></strong><a href=\"Vue.js.\" target=\"_blank\"><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Vue.js.</span></span></strong></a></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Good understanding of RESTful APIs and integration with backend services.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience using version control systems (Git).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with software development life cycle and agile methodologies.</span></span></strong></p></li></ul><p style=\"text-align: start;\"></p><p style=\"text-align: start;\"><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Preferred Qualifications :</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with state management libraries and frontend build tools.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to cloud platforms and CI/CD pipelines.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Knowledge of performance optimization, accessibility standards, and web security practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Prior experience working in large-scale or high-traffic applications</span></span></strong></p></li></ul>',3,'2026-02-13 23:15:00','2026-02-23 00:34:27',3),(6,'Web Development Engineer 2','Hyderabad','Contract','[\"Java (Android)\",\"Angular\",\"REST API\",\"HTML\",\"CSS3\",\"Bootstrap\"]','Education & Training','3','2026-02-25','Associate Degree','Middle','5',7,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Role &amp; responsibilities</span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"> :</span></span></strong></p><p></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Design, develop, test, and maintain web applications and user-facing features.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, maintainable, and efficient code following best engineering practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with product managers, designers, backend engineers, and QA teams.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and contribute to improving code quality and system performance.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, troubleshoot, and resolve production and non-production issues.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Optimize applications for performance, scalability, and reliability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Contribute to technical discussions, architecture decisions, and sprint planning.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Ensure adherence to security, compliance, and engineering standards</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Required Qualifications :</span></span></strong></p><p></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Bachelors degree in Computer Science, Engineering, or a related field.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">3+ years of professional experience in web or software development.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Strong proficiency in HTML, CSS, JavaScript (ES6+).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with modern frontend frameworks such as React, Angular, or </span></span></strong><a href=\"Vue.js.\" target=\"_blank\"><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Vue.js.</span></span></strong></a></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Good understanding of RESTful APIs and integration with backend services.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience using version control systems (Git).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with software development life cycle and agile methodologies.</span></span></strong></p></li></ul><p></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Preferred Qualifications :</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with state management libraries and frontend build tools.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to cloud platforms and CI/CD pipelines.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Knowledge of performance optimization, accessibility standards, and web security practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Prior experience working in large-scale or high-traffic applications</span></span></strong></p></li></ul><p><span style=\"color: rgb(0, 0, 0);\"><span style=\"background-color: rgb(255, 255, 255);\"><br></span></span></p>',3,'2026-02-13 23:18:19','2026-02-23 00:34:27',3),(7,'Web Development Internship','Bengaluru','Internship','[\"HTML\",\"CSS3\",\"Bootstrap\"]','Technology & IT','3','2026-02-25','Bachelor Degree','Middle','0',0,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">About the role:</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a motivated and detail-oriented </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Web Developer Intern </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">to join our engineering team. This internship offers hands-on experience in building, optimizing, and maintaining modern web applications while working closely with experienced developers.</span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Key Responsibilities:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Assist in developing and maintaining responsive web applications.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, efficient, and well-documented code.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with designers and backend developers to implement UI/UX designs.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, test, and optimize web applications for performance and scalability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and team discussions.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Stay updated with emerging web technologies and best practices.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Requirements:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">HTML, CSS, and JavaScript.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with at least one frontend framework/library (React, Angular, or Vue.js - preferred).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Git/GitHub </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">or version control systems.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to REST APIs is a plus.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What You ll Gain:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Hands-on experience with real-world web development projects.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Mentorship from experienced developers.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to agile development practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Internship certificate and potential full-time opportunity based on performance.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What Sets Teachmint Apart:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">A culture of innovation and collaboration where every voice matters.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">An opportunity to drive meaningful change in the education sector.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Support for your growth and learning as a leader and professional.</span></span></strong></p></li></ul>',3,'2026-02-13 23:22:43','2026-02-23 00:34:27',3),(8,'Web Development','Bengaluru','Internship','[\"HTML\",\"CSS3\",\"Bootstrap\"]','Technology & IT','3','2026-02-25','Bachelor Degree','Middle','0',0,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">About the role:</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a motivated and detail-oriented </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Web Developer Intern </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">to join our engineering team. This internship offers hands-on experience in building, optimizing, and maintaining modern web applications while working closely with experienced developers.</span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Key Responsibilities:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Assist in developing and maintaining responsive web applications.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, efficient, and well-documented code.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with designers and backend developers to implement UI/UX designs.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, test, and optimize web applications for performance and scalability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and team discussions.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Stay updated with emerging web technologies and best practices.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Requirements:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">HTML, CSS, and JavaScript.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with at least one frontend framework/library (React, Angular, or Vue.js - preferred).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Git/GitHub </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">or version control systems.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to REST APIs is a plus.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What You ll Gain:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Hands-on experience with real-world web development projects.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Mentorship from experienced developers.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to agile development practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Internship certificate and potential full-time opportunity based on performance.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What Sets Teachmint Apart:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">A culture of innovation and collaboration where every voice matters.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">An opportunity to drive meaningful change in the education sector.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Support for your growth and learning as a leader and professional.</span></span></strong></p></li></ul>',3,'2026-02-13 23:22:51','2026-02-23 00:34:27',3),(9,'UX/UI Designer','Bengaluru','Internship','[\"HTML\",\"CSS3\",\"Bootstrap\"]','Technology & IT','3','2026-02-25','Bachelor Degree','Middle','0',0,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">About the role:</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a motivated and detail-oriented </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Web Developer Intern </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">to join our engineering team. This internship offers hands-on experience in building, optimizing, and maintaining modern web applications while working closely with experienced developers.</span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Key Responsibilities:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Assist in developing and maintaining responsive web applications.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, efficient, and well-documented code.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with designers and backend developers to implement UI/UX designs.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, test, and optimize web applications for performance and scalability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and team discussions.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Stay updated with emerging web technologies and best practices.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Requirements:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">HTML, CSS, and JavaScript.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with at least one frontend framework/library (React, Angular, or Vue.js - preferred).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Git/GitHub </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">or version control systems.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to REST APIs is a plus.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What You ll Gain:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Hands-on experience with real-world web development projects.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Mentorship from experienced developers.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to agile development practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Internship certificate and potential full-time opportunity based on performance.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What Sets Teachmint Apart:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">A culture of innovation and collaboration where every voice matters.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">An opportunity to drive meaningful change in the education sector.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Support for your growth and learning as a leader and professional.</span></span></strong></p></li></ul>',3,'2026-02-13 23:23:07','2026-02-23 00:34:27',3),(10,'UI Designer','Hyderabad','Part time','[\"HTML\",\"CSS3\",\"Bootstrap\"]','Technology & IT','3','2026-02-25','Bachelor Degree','Middle','0',0,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">About the role:</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a motivated and detail-oriented </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Web Developer Intern </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">to join our engineering team. This internship offers hands-on experience in building, optimizing, and maintaining modern web applications while working closely with experienced developers.</span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Key Responsibilities:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Assist in developing and maintaining responsive web applications.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, efficient, and well-documented code.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with designers and backend developers to implement UI/UX designs.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, test, and optimize web applications for performance and scalability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and team discussions.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Stay updated with emerging web technologies and best practices.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Requirements:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">HTML, CSS, and JavaScript.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with at least one frontend framework/library (React, Angular, or Vue.js - preferred).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Git/GitHub </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">or version control systems.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to REST APIs is a plus.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What You ll Gain:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Hands-on experience with real-world web development projects.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Mentorship from experienced developers.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to agile development practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Internship certificate and potential full-time opportunity based on performance.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What Sets Teachmint Apart:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">A culture of innovation and collaboration where every voice matters.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">An opportunity to drive meaningful change in the education sector.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Support for your growth and learning as a leader and professional.</span></span></strong></p></li></ul>',3,'2026-02-13 23:23:26','2026-02-23 00:34:27',3),(11,'UI Designer','Hyderabad','Temporary','[\"HTML\",\"CSS3\",\"Bootstrap\"]','Technology & IT','3','2026-02-25','Bachelor Degree','Middle','0',0,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">About the role:</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a motivated and detail-oriented </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Web Developer Intern </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">to join our engineering team. This internship offers hands-on experience in building, optimizing, and maintaining modern web applications while working closely with experienced developers.</span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Key Responsibilities:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Assist in developing and maintaining responsive web applications.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, efficient, and well-documented code.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with designers and backend developers to implement UI/UX designs.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, test, and optimize web applications for performance and scalability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and team discussions.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Stay updated with emerging web technologies and best practices.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Requirements:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">HTML, CSS, and JavaScript.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with at least one frontend framework/library (React, Angular, or Vue.js - preferred).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Git/GitHub </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">or version control systems.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to REST APIs is a plus.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What You ll Gain:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Hands-on experience with real-world web development projects.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Mentorship from experienced developers.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to agile development practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Internship certificate and potential full-time opportunity based on performance.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What Sets Teachmint Apart:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">A culture of innovation and collaboration where every voice matters.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">An opportunity to drive meaningful change in the education sector.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Support for your growth and learning as a leader and professional.</span></span></strong></p></li></ul>',3,'2026-02-13 23:23:32','2026-02-23 00:34:27',3),(12,'UI Designer','Hyderabad','Internship','[\"HTML\",\"CSS3\",\"Bootstrap\"]','Technology & IT','3','2026-02-25','Bachelor Degree','Middle','0',0,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">About the role:</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a motivated and detail-oriented </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Web Developer Intern </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">to join our engineering team. This internship offers hands-on experience in building, optimizing, and maintaining modern web applications while working closely with experienced developers.</span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Key Responsibilities:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Assist in developing and maintaining responsive web applications.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, efficient, and well-documented code.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with designers and backend developers to implement UI/UX designs.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, test, and optimize web applications for performance and scalability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and team discussions.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Stay updated with emerging web technologies and best practices.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Requirements:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">HTML, CSS, and JavaScript.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with at least one frontend framework/library (React, Angular, or Vue.js - preferred).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Git/GitHub </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">or version control systems.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to REST APIs is a plus.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What You ll Gain:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Hands-on experience with real-world web development projects.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Mentorship from experienced developers.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to agile development practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Internship certificate and potential full-time opportunity based on performance.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What Sets Teachmint Apart:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">A culture of innovation and collaboration where every voice matters.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">An opportunity to drive meaningful change in the education sector.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Support for your growth and learning as a leader and professional.</span></span></strong></p></li></ul>',3,'2026-02-13 23:23:37','2026-02-23 00:34:27',3),(13,'UI Designer','Hyderabad','Work from Home','[\"HTML\",\"CSS3\",\"Bootstrap\"]','Technology & IT','3','2026-02-25','Bachelor Degree','Middle','0',0,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">About the role:</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a motivated and detail-oriented </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Web Developer Intern </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">to join our engineering team. This internship offers hands-on experience in building, optimizing, and maintaining modern web applications while working closely with experienced developers.</span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Key Responsibilities:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Assist in developing and maintaining responsive web applications.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, efficient, and well-documented code.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with designers and backend developers to implement UI/UX designs.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, test, and optimize web applications for performance and scalability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and team discussions.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Stay updated with emerging web technologies and best practices.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Requirements:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">HTML, CSS, and JavaScript.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with at least one frontend framework/library (React, Angular, or Vue.js - preferred).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Git/GitHub </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">or version control systems.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to REST APIs is a plus.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What You ll Gain:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Hands-on experience with real-world web development projects.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Mentorship from experienced developers.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to agile development practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Internship certificate and potential full-time opportunity based on performance.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What Sets Teachmint Apart:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">A culture of innovation and collaboration where every voice matters.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">An opportunity to drive meaningful change in the education sector.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Support for your growth and learning as a leader and professional.</span></span></strong></p></li></ul>',3,'2026-02-13 23:23:44','2026-02-23 00:34:27',3),(14,'UI Designer','Hyderabad','Work from Home','[\"HTML\",\"CSS3\",\"Bootstrap\"]','Technology & IT','3','2026-02-25','Bachelor Degree','Middle','0',0,'Based on Experience',NULL,NULL,'<p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">About the role:</span></span></strong></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for a motivated and detail-oriented </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Web Developer Intern </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">to join our engineering team. This internship offers hands-on experience in building, optimizing, and maintaining modern web applications while working closely with experienced developers.</span></span></strong></p><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Key Responsibilities:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Assist in developing and maintaining responsive web applications.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Write clean, efficient, and well-documented code.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with designers and backend developers to implement UI/UX designs.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Debug, test, and optimize web applications for performance and scalability.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and team discussions.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Stay updated with emerging web technologies and best practices.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Requirements:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">HTML, CSS, and JavaScript.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Familiarity with at least one frontend framework/library (React, Angular, or Vue.js - preferred).</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Understanding of responsive design and cross-browser compatibility.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Basic knowledge of </span></span><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">Git/GitHub </span></span><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">or version control systems.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to REST APIs is a plus.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What You ll Gain:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Hands-on experience with real-world web development projects.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Mentorship from experienced developers.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Exposure to agile development practices.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Internship certificate and potential full-time opportunity based on performance.</span></span></strong></p></li></ul><p><strong><span style=\"color: rgb(18, 18, 36);\"><span style=\"background-color: rgb(255, 255, 255);\">What Sets Teachmint Apart:</span></span></strong></p><ul><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">A culture of innovation and collaboration where every voice matters.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">An opportunity to drive meaningful change in the education sector.</span></span></strong></p></li><li><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Support for your growth and learning as a leader and professional.</span></span></strong></p></li></ul>',3,'2026-02-13 23:23:45','2026-02-23 00:34:27',3),(15,'Web Designer','Hyderabad','Full time','[\"HTML5\",\"HTML\",\"CSS\",\"CSS3\",\"Sass / SCSS\",\"JavaScript\"]','Technology & IT','6','2026-04-16','Associate Degree','Beginner','5',10,'Monthly',30000,50000,'<p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">We are looking for creative web designers with experience in responsive design and UI/UX principles to join our team. The ideal candidate will have a strong portfolio showcasing their skills in designing visually appealing and user-friendly websites.</span></span></p><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Roles and Responsibility</span></span></strong></p><ul><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Design and develop responsive and interactive web pages using HTML, CSS, and JavaScript.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Create visually appealing and user-friendly interfaces for web applications.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Develop and maintain consistent design standards across all web projects.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Collaborate with cross-functional teams to identify and prioritize project requirements.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Conduct research to stay updated with the latest trends and technologies in web design.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Participate in code reviews and provide feedback to improve overall code quality.</span></span></p></li></ul><p><strong><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Job Requirements</span></span></strong></p><ul><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Proficient in HTML, CSS, and JavaScript.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Experience with responsive design and UI/UX principles.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Strong understanding of web development frameworks and technologies.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Excellent problem-solving skills and attention to detail.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Ability to work collaboratively in a team environment.</span></span></p></li><li><p><span style=\"color: rgb(71, 77, 106);\"><span style=\"background-color: rgb(255, 255, 255);\">Strong communication and interpersonal skills.</span></span></p></li></ul><p><br></p>',6,'2026-04-25 00:58:49','2026-04-25 00:58:49',6),(16,'Senior Angular Developer','Hyderabad','Full time','[\"angular\",\"typescript\",\"rxjs\",\"rest api\",\"mysql\",\"node.js\",\"javascript\",\"html\",\"css\",\"react\",\"aws\",\"docker\",\"git\"]','Technology & IT','6','2026-05-30','Associate Degree','Middle','5',8,'Annual',15,22,'<p>Senior Angular Frontend Developer Company: TechNova Solutions Pvt Ltd Location: Hyderabad, Telangana, India Employment Type: Full Time Job Category: Software Development Career Level: Senior Level Qualification: B.Tech / MCA / Computer Science Degree Experience Required: 5–8 Years Salary Range: 15–22 LPA Application Closing Date: 30-06-2026 Required Skills: Angular TypeScript RxJS REST API MySQL JavaScript HTML CSS Git Angular Material Bootstrap Node.js Preferred Skills: AWS Docker CI/CD Agile Methodology Job Description: We are looking for an experienced Senior Angular Frontend Developer to join our enterprise product engineering team. The ideal candidate should have strong expertise in Angular application development, component architecture, reactive programming using RxJS, REST API integration, and responsive UI design. Key Responsibilities: - Build scalable enterprise Angular web applications - Develop reusable UI components - Integrate REST APIs with frontend modules - Collaborate with backend Node.js developers - Optimize application performance and page speed - Participate in architecture discussions - Write clean, maintainable, testable code - Mentor junior developers - Work with Agile/Scrum teams Notice Period: Immediate to 30 Days Preferred Job Type: Full Time Industry: Information Technology / Product Development Company: TechNova Solutions Pvt Ltd Website: https://www.technova.com</p>',6,'2026-05-27 13:51:45','2026-05-27 13:51:45',6),(17,'Senior Angular Developer','Hyderabad','Full time','[\"angular\",\"typescript\",\"rxjs\",\"rest api\",\"mysql\",\"node.js\",\"javascript\",\"html\",\"css\",\"react\",\"aws\",\"docker\",\"git\"]','Technology & IT','6','2026-05-30','Associate Degree','Select Career Level','5',8,'Annual',15,22,'<p>Senior Angular Frontend Developer Company: TechNova Solutions Pvt Ltd Location: Hyderabad, Telangana, India Employment Type: Full Time Job Category: Software Development Career Level: Senior Level Qualification: B.Tech / MCA / Computer Science Degree Experience Required: 5–8 Years Salary Range: 15–22 LPA Application Closing Date: 30-06-2026 Required Skills: Angular TypeScript RxJS REST API MySQL JavaScript HTML CSS Git Angular Material Bootstrap Node.js Preferred Skills: AWS Docker CI/CD Agile Methodology Job Description: We are looking for an experienced Senior Angular Frontend Developer to join our enterprise product engineering team. The ideal candidate should have strong expertise in Angular application development, component architecture, reactive programming using RxJS, REST API integration, and responsive UI design. Key Responsibilities: - Build scalable enterprise Angular web applications - Develop reusable UI components - Integrate REST APIs with frontend modules - Collaborate with backend Node.js developers - Optimize application performance and page speed - Participate in architecture discussions - Write clean, maintainable, testable code - Mentor junior developers - Work with Agile/Scrum teams Notice Period: Immediate to 30 Days Preferred Job Type: Full Time Industry: Information Technology / Product Development Company: TechNova Solutions Pvt Ltd Website: https://www.technova.com</p>',6,'2026-05-28 04:16:25','2026-05-28 04:16:25',6);
/*!40000 ALTER TABLE `post_job` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `projects`
--

DROP TABLE IF EXISTS `projects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `projects` (
  `id` int NOT NULL AUTO_INCREMENT,
  `project_name` varchar(200) NOT NULL,
  `client_name` varchar(200) DEFAULT NULL,
  `project_status` varchar(100) DEFAULT NULL,
  `project_start_date` varchar(20) DEFAULT NULL,
  `project_details` text,
  `project_location` varchar(200) DEFAULT NULL,
  `project_site` varchar(100) DEFAULT NULL,
  `employment_type` varchar(100) DEFAULT NULL,
  `user_role` varchar(150) DEFAULT NULL,
  `role_des` text,
  `skills_used` varchar(300) DEFAULT NULL,
  `users_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_projects_user` (`users_id`),
  CONSTRAINT `fk_projects_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `projects`
--

LOCK TABLES `projects` WRITE;
/*!40000 ALTER TABLE `projects` DISABLE KEYS */;
INSERT INTO `projects` VALUES (2,'jiohumsafar','Jio','New Features Development','2019-01','y=this one of the fleet managment system, it track the vehicle details like where is the vehicle and vehicle condidtion','Hyderbad','Off Site','Full Time','UI / UX  Designer','here my role to  crete the figma design based on the project managmer requirement and that it convert it angualr or reactjs and adding the validetion ','[\"HTML5\",\"CSS3\",\"Jquery\",\"Angular 16+\",\"Nodejs\",\"Figma\"]',7,'2026-01-16 00:04:48','2026-01-16 00:04:48');
/*!40000 ALTER TABLE `projects` ENABLE KEYS */;
UNLOCK TABLES;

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
  PRIMARY KEY (`recruit_id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `unique_email_company` (`email`,`com_id`),
  KEY `idx_com_id` (`com_id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruit_login`
--

LOCK TABLES `recruit_login` WRITE;
/*!40000 ALTER TABLE `recruit_login` DISABLE KEYS */;
INSERT INTO `recruit_login` VALUES (3,'Babu Kandukuri','info@findlyjob1.com','$2b$10$hmTuXJ0/FBYjiIhOH7mwIuL0GaDiA4xuel/xvBGUs7VKoYPvSRNHy','2026-01-06 12:26:55','2026-03-01 18:10:42',0,NULL,NULL,3,1,NULL,'company','findlyjob1.com'),(4,'swroop kumar','info@nssystems.com','$2b$10$/gpQ4Zp/.s1SuseQ8hcw9u5jtga.WQdDXZJgxu0qithXG2s4gTIZC','2026-01-15 14:15:30','2026-03-29 10:28:02',0,NULL,NULL,4,1,NULL,'company',''),(6,'Kandukuri Bullibabu','babu@findlyjob.com','$2b$10$s3qpYqBfQ9IuuS2d56C5JebFXRa2tmInEZnedti/BQZgnR7BV9Qiy','2026-02-24 05:04:40','2026-02-24 05:04:40',0,'177645','2026-02-24 10:44:40',6,1,NULL,'company','findlyjob.com'),(9,'Recruiter','recruiter@findlyjob.com','$2b$10$s3qpYqBfQ9IuuS2d56C5JebFXRa2tmInEZnedti/BQZgnR7BV9Qiy','2026-03-03 13:17:46','2026-03-03 13:17:46',0,NULL,NULL,NULL,2,NULL,'company','findlyjob.com'),(11,'Recurtier','recurtier@findlyjob.com','$2b$10$8rosdM/60vRLclKGNGmjkuaTpRQQWEx00x.O6jX0UDiloFfRU6lb2','2026-04-25 23:45:16','2026-04-25 23:45:16',1,NULL,NULL,6,2,NULL,'company','findlyjob.com'),(12,'interview','interview@findlyjob.com','$2b$10$cyabf.7hCSJBYb/yWV7HuO.e/9NnoglJrrcYooqOR3zfga.ZoxrcO','2026-04-26 07:01:01','2026-04-26 07:01:01',1,NULL,NULL,6,3,NULL,'company','findlyjob.com');
/*!40000 ALTER TABLE `recruit_login` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruit_login_history`
--

DROP TABLE IF EXISTS `recruit_login_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruit_login_history` (
  `id` int NOT NULL AUTO_INCREMENT,
  `last_login` timestamp NOT NULL,
  `recruit_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_recruit_login_history` (`recruit_id`),
  CONSTRAINT `fk_recruit_login_history` FOREIGN KEY (`recruit_id`) REFERENCES `recruit_login` (`recruit_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=396 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruit_login_history`
--

LOCK TABLES `recruit_login_history` WRITE;
/*!40000 ALTER TABLE `recruit_login_history` DISABLE KEYS */;
INSERT INTO `recruit_login_history` VALUES (37,'2026-01-06 12:27:04',3,'2026-01-06 12:27:03','2026-01-06 12:27:03'),(38,'2026-01-07 10:50:05',3,'2026-01-07 10:50:05','2026-01-07 10:50:05'),(39,'2026-01-07 13:11:47',3,'2026-01-07 13:11:47','2026-01-07 13:11:47'),(40,'2026-01-08 07:57:42',3,'2026-01-08 07:57:42','2026-01-08 07:57:42'),(41,'2026-01-08 09:46:55',3,'2026-01-08 09:46:55','2026-01-08 09:46:55'),(42,'2026-01-09 01:03:38',3,'2026-01-09 01:03:37','2026-01-09 01:03:37'),(43,'2026-01-11 01:13:08',3,'2026-01-11 01:13:07','2026-01-11 01:13:07'),(44,'2026-01-11 06:19:59',3,'2026-01-11 06:19:59','2026-01-11 06:19:59'),(45,'2026-01-11 06:38:24',3,'2026-01-11 06:38:24','2026-01-11 06:38:24'),(46,'2026-01-11 14:37:29',3,'2026-01-11 14:37:29','2026-01-11 14:37:29'),(47,'2026-01-11 15:42:32',3,'2026-01-11 15:42:32','2026-01-11 15:42:32'),(48,'2026-01-11 15:59:22',3,'2026-01-11 15:59:22','2026-01-11 15:59:22'),(49,'2026-01-11 16:18:16',3,'2026-01-11 16:18:15','2026-01-11 16:18:15'),(50,'2026-01-11 23:17:28',3,'2026-01-11 23:17:28','2026-01-11 23:17:28'),(51,'2026-01-11 23:33:42',3,'2026-01-11 23:33:42','2026-01-11 23:33:42'),(52,'2026-01-11 23:52:18',3,'2026-01-11 23:52:17','2026-01-11 23:52:17'),(53,'2026-01-12 00:09:40',3,'2026-01-12 00:09:39','2026-01-12 00:09:39'),(54,'2026-01-12 00:42:04',3,'2026-01-12 00:42:04','2026-01-12 00:42:04'),(55,'2026-01-12 04:15:37',3,'2026-01-12 04:15:37','2026-01-12 04:15:37'),(56,'2026-01-12 04:59:40',3,'2026-01-12 04:59:40','2026-01-12 04:59:40'),(57,'2026-01-12 09:38:02',3,'2026-01-12 09:38:01','2026-01-12 09:38:01'),(58,'2026-01-12 11:48:03',3,'2026-01-12 11:48:03','2026-01-12 11:48:03'),(59,'2026-01-12 12:45:16',3,'2026-01-12 12:45:15','2026-01-12 12:45:15'),(60,'2026-01-12 12:49:17',3,'2026-01-12 12:49:16','2026-01-12 12:49:16'),(61,'2026-01-12 13:06:25',3,'2026-01-12 13:06:25','2026-01-12 13:06:25'),(62,'2026-01-12 23:05:46',3,'2026-01-12 23:05:45','2026-01-12 23:05:45'),(63,'2026-01-12 23:29:01',3,'2026-01-12 23:29:00','2026-01-12 23:29:00'),(64,'2026-01-12 23:49:32',3,'2026-01-12 23:49:32','2026-01-12 23:49:32'),(65,'2026-01-14 00:28:29',3,'2026-01-14 00:28:28','2026-01-14 00:28:28'),(66,'2026-01-14 22:38:25',3,'2026-01-14 22:38:24','2026-01-14 22:38:24'),(67,'2026-01-15 14:16:58',4,'2026-01-15 14:16:58','2026-01-15 14:16:58'),(68,'2026-01-17 00:00:57',3,'2026-01-17 00:00:56','2026-01-17 00:00:56'),(69,'2026-01-17 01:09:06',4,'2026-01-17 01:09:06','2026-01-17 01:09:06'),(70,'2026-01-17 01:09:32',3,'2026-01-17 01:09:32','2026-01-17 01:09:32'),(71,'2026-01-17 01:12:41',4,'2026-01-17 01:12:40','2026-01-17 01:12:40'),(72,'2026-01-17 17:00:22',3,'2026-01-17 17:00:21','2026-01-17 17:00:21'),(73,'2026-01-17 19:24:27',3,'2026-01-17 19:24:27','2026-01-17 19:24:27'),(74,'2026-01-18 01:56:29',3,'2026-01-18 01:56:28','2026-01-18 01:56:28'),(75,'2026-01-18 13:20:04',3,'2026-01-18 13:20:04','2026-01-18 13:20:04'),(76,'2026-01-18 13:21:06',3,'2026-01-18 13:21:06','2026-01-18 13:21:06'),(77,'2026-01-19 00:41:53',3,'2026-01-19 00:41:53','2026-01-19 00:41:53'),(78,'2026-01-19 00:46:18',3,'2026-01-19 00:46:17','2026-01-19 00:46:17'),(79,'2026-01-19 00:52:35',3,'2026-01-19 00:52:34','2026-01-19 00:52:34'),(80,'2026-01-19 00:53:17',3,'2026-01-19 00:53:17','2026-01-19 00:53:17'),(81,'2026-01-19 02:58:12',3,'2026-01-19 02:58:12','2026-01-19 02:58:12'),(82,'2026-01-19 02:59:25',3,'2026-01-19 02:59:25','2026-01-19 02:59:25'),(83,'2026-01-19 05:34:45',3,'2026-01-19 05:34:45','2026-01-19 05:34:45'),(84,'2026-01-19 12:12:05',3,'2026-01-19 12:12:04','2026-01-19 12:12:04'),(85,'2026-01-19 15:58:35',3,'2026-01-19 15:58:34','2026-01-19 15:58:34'),(86,'2026-01-19 22:58:51',3,'2026-01-19 22:58:50','2026-01-19 22:58:50'),(87,'2026-01-20 13:04:20',3,'2026-01-20 13:04:19','2026-01-20 13:04:19'),(88,'2026-01-21 11:59:42',3,'2026-01-21 11:59:42','2026-01-21 11:59:42'),(89,'2026-01-21 16:02:21',3,'2026-01-21 16:02:20','2026-01-21 16:02:20'),(90,'2026-01-22 00:06:36',3,'2026-01-22 00:06:35','2026-01-22 00:06:35'),(91,'2026-01-22 00:26:18',3,'2026-01-22 00:26:17','2026-01-22 00:26:17'),(92,'2026-01-22 04:12:48',3,'2026-01-22 04:12:47','2026-01-22 04:12:47'),(93,'2026-01-22 04:55:12',3,'2026-01-22 04:55:11','2026-01-22 04:55:11'),(94,'2026-01-22 12:19:24',3,'2026-01-22 12:19:23','2026-01-22 12:19:23'),(95,'2026-01-27 15:25:24',3,'2026-01-27 15:25:23','2026-01-27 15:25:23'),(96,'2026-01-28 15:35:49',3,'2026-01-28 15:35:49','2026-01-28 15:35:49'),(97,'2026-01-28 17:38:59',3,'2026-01-28 17:38:58','2026-01-28 17:38:58'),(98,'2026-01-29 06:30:58',3,'2026-01-29 06:30:57','2026-01-29 06:30:57'),(99,'2026-01-29 12:58:38',3,'2026-01-29 12:58:37','2026-01-29 12:58:37'),(100,'2026-01-30 15:49:10',3,'2026-01-30 15:49:10','2026-01-30 15:49:10'),(101,'2026-01-30 23:29:21',3,'2026-01-30 23:29:21','2026-01-30 23:29:21'),(102,'2026-02-01 00:04:11',3,'2026-02-01 00:04:10','2026-02-01 00:04:10'),(103,'2026-02-01 00:12:41',3,'2026-02-01 00:12:40','2026-02-01 00:12:40'),(104,'2026-02-01 00:13:12',3,'2026-02-01 00:13:11','2026-02-01 00:13:11'),(105,'2026-02-01 00:15:21',3,'2026-02-01 00:15:20','2026-02-01 00:15:20'),(106,'2026-02-01 13:57:20',3,'2026-02-01 13:57:20','2026-02-01 13:57:20'),(107,'2026-02-01 17:13:30',3,'2026-02-01 17:13:30','2026-02-01 17:13:30'),(108,'2026-02-03 05:36:13',3,'2026-02-03 05:36:12','2026-02-03 05:36:12'),(109,'2026-02-04 00:04:07',3,'2026-02-04 00:04:06','2026-02-04 00:04:06'),(110,'2026-02-04 09:32:54',3,'2026-02-04 09:32:54','2026-02-04 09:32:54'),(111,'2026-02-04 23:35:38',3,'2026-02-04 23:35:37','2026-02-04 23:35:37'),(112,'2026-02-04 23:57:29',3,'2026-02-04 23:57:29','2026-02-04 23:57:29'),(113,'2026-02-05 00:00:11',3,'2026-02-05 00:00:11','2026-02-05 00:00:11'),(114,'2026-02-05 11:02:13',3,'2026-02-05 11:02:12','2026-02-05 11:02:12'),(115,'2026-02-06 00:25:21',3,'2026-02-06 00:25:20','2026-02-06 00:25:20'),(116,'2026-02-06 00:51:24',3,'2026-02-06 00:51:23','2026-02-06 00:51:23'),(117,'2026-02-06 00:57:15',3,'2026-02-06 00:57:15','2026-02-06 00:57:15'),(118,'2026-02-06 13:23:57',3,'2026-02-06 13:23:57','2026-02-06 13:23:57'),(119,'2026-02-06 13:26:03',3,'2026-02-06 13:26:03','2026-02-06 13:26:03'),(120,'2026-02-06 23:36:12',3,'2026-02-06 23:36:11','2026-02-06 23:36:11'),(121,'2026-02-07 23:26:02',3,'2026-02-07 23:26:02','2026-02-07 23:26:02'),(122,'2026-02-07 23:53:40',3,'2026-02-07 23:53:39','2026-02-07 23:53:39'),(123,'2026-02-11 09:03:34',3,'2026-02-11 09:03:33','2026-02-11 09:03:33'),(124,'2026-02-11 09:03:34',3,'2026-02-11 09:03:33','2026-02-11 09:03:33'),(125,'2026-02-12 05:25:27',3,'2026-02-12 05:25:27','2026-02-12 05:25:27'),(126,'2026-02-12 12:23:07',3,'2026-02-12 12:23:07','2026-02-12 12:23:07'),(127,'2026-02-12 22:13:18',3,'2026-02-12 22:13:18','2026-02-12 22:13:18'),(128,'2026-02-13 06:58:13',3,'2026-02-13 06:58:12','2026-02-13 06:58:12'),(129,'2026-02-13 13:52:04',3,'2026-02-13 13:52:03','2026-02-13 13:52:03'),(130,'2026-02-13 22:28:54',3,'2026-02-13 22:28:54','2026-02-13 22:28:54'),(131,'2026-02-13 22:58:41',3,'2026-02-13 22:58:41','2026-02-13 22:58:41'),(132,'2026-02-13 23:02:14',3,'2026-02-13 23:02:14','2026-02-13 23:02:14'),(133,'2026-02-15 00:05:02',3,'2026-02-15 00:05:01','2026-02-15 00:05:01'),(134,'2026-02-15 00:56:43',3,'2026-02-15 00:56:43','2026-02-15 00:56:43'),(135,'2026-02-16 09:28:20',3,'2026-02-16 09:28:19','2026-02-16 09:28:19'),(136,'2026-02-17 16:25:54',3,'2026-02-17 16:25:53','2026-02-17 16:25:53'),(137,'2026-02-17 22:52:13',3,'2026-02-17 22:52:12','2026-02-17 22:52:12'),(138,'2026-02-18 01:00:01',3,'2026-02-18 01:00:00','2026-02-18 01:00:00'),(139,'2026-02-18 06:50:14',3,'2026-02-18 06:50:14','2026-02-18 06:50:14'),(140,'2026-02-18 09:59:15',3,'2026-02-18 09:59:14','2026-02-18 09:59:14'),(141,'2026-02-18 12:43:47',3,'2026-02-18 12:43:47','2026-02-18 12:43:47'),(142,'2026-02-18 23:47:41',3,'2026-02-18 23:47:41','2026-02-18 23:47:41'),(143,'2026-02-19 04:10:46',3,'2026-02-19 04:10:46','2026-02-19 04:10:46'),(144,'2026-02-19 08:49:05',3,'2026-02-19 08:49:05','2026-02-19 08:49:05'),(145,'2026-02-19 11:04:38',3,'2026-02-19 11:04:37','2026-02-19 11:04:37'),(146,'2026-02-19 15:54:57',3,'2026-02-19 15:54:57','2026-02-19 15:54:57'),(147,'2026-02-19 23:10:47',3,'2026-02-19 23:10:47','2026-02-19 23:10:47'),(148,'2026-02-19 23:12:21',3,'2026-02-19 23:12:21','2026-02-19 23:12:21'),(149,'2026-02-20 04:37:56',3,'2026-02-20 04:37:55','2026-02-20 04:37:55'),(150,'2026-02-20 17:42:47',3,'2026-02-20 17:42:47','2026-02-20 17:42:47'),(151,'2026-02-20 23:26:37',3,'2026-02-20 23:26:37','2026-02-20 23:26:37'),(152,'2026-02-21 07:38:29',3,'2026-02-21 07:38:28','2026-02-21 07:38:28'),(153,'2026-02-23 16:49:30',3,'2026-02-23 16:49:30','2026-02-23 16:49:30'),(154,'2026-02-24 00:31:24',3,'2026-02-24 00:31:24','2026-02-24 00:31:24'),(155,'2026-02-25 00:43:11',3,'2026-02-25 00:43:10','2026-02-25 00:43:10'),(156,'2026-02-26 00:52:49',3,'2026-02-26 00:52:49','2026-02-26 00:52:49'),(157,'2026-02-28 14:53:29',3,'2026-02-28 14:53:29','2026-02-28 14:53:29'),(159,'2026-03-01 06:57:46',3,'2026-03-01 06:57:45','2026-03-01 06:57:45'),(160,'2026-03-01 11:11:00',3,'2026-03-01 11:10:59','2026-03-01 11:10:59'),(162,'2026-03-01 14:09:39',3,'2026-03-01 14:09:39','2026-03-01 14:09:39'),(163,'2026-03-01 15:16:50',6,'2026-03-01 15:16:49','2026-03-01 15:16:49'),(164,'2026-03-01 15:23:11',3,'2026-03-01 15:23:11','2026-03-01 15:23:11'),(165,'2026-03-01 15:32:15',3,'2026-03-01 15:32:14','2026-03-01 15:32:14'),(166,'2026-03-01 16:46:13',3,'2026-03-01 16:46:12','2026-03-01 16:46:12'),(167,'2026-03-01 17:45:48',3,'2026-03-01 17:45:48','2026-03-01 17:45:48'),(168,'2026-03-01 17:47:40',3,'2026-03-01 17:47:40','2026-03-01 17:47:40'),(169,'2026-03-01 18:15:00',6,'2026-03-01 18:15:00','2026-03-01 18:15:00'),(170,'2026-03-02 14:32:34',6,'2026-03-02 14:32:33','2026-03-02 14:32:33'),(171,'2026-03-02 15:02:40',6,'2026-03-02 15:02:39','2026-03-02 15:02:39'),(172,'2026-03-02 15:11:21',6,'2026-03-02 15:11:20','2026-03-02 15:11:20'),(173,'2026-03-03 11:43:42',6,'2026-03-03 11:43:41','2026-03-03 11:43:41'),(174,'2026-03-03 11:45:31',6,'2026-03-03 11:45:31','2026-03-03 11:45:31'),(175,'2026-03-05 05:14:39',6,'2026-03-05 05:14:38','2026-03-05 05:14:38'),(176,'2026-03-06 16:02:12',6,'2026-03-06 16:02:11','2026-03-06 16:02:11'),(177,'2026-03-13 10:53:44',6,'2026-03-13 10:53:44','2026-03-13 10:53:44'),(178,'2026-03-13 12:59:16',6,'2026-03-13 12:59:15','2026-03-13 12:59:15'),(179,'2026-03-14 06:08:51',6,'2026-03-14 06:08:51','2026-03-14 06:08:51'),(180,'2026-03-14 09:08:08',6,'2026-03-14 09:08:08','2026-03-14 09:08:08'),(181,'2026-03-14 23:59:37',6,'2026-03-14 23:59:37','2026-03-14 23:59:37'),(182,'2026-03-16 04:24:06',6,'2026-03-16 04:24:05','2026-03-16 04:24:05'),(183,'2026-03-16 10:04:59',6,'2026-03-16 10:04:58','2026-03-16 10:04:58'),(184,'2026-03-16 13:13:54',6,'2026-03-16 13:13:53','2026-03-16 13:13:53'),(185,'2026-03-16 17:53:51',6,'2026-03-16 17:53:50','2026-03-16 17:53:50'),(186,'2026-03-17 00:39:42',6,'2026-03-17 00:39:42','2026-03-17 00:39:42'),(187,'2026-03-17 04:46:32',6,'2026-03-17 04:46:32','2026-03-17 04:46:32'),(188,'2026-03-17 07:00:10',6,'2026-03-17 07:00:10','2026-03-17 07:00:10'),(189,'2026-03-17 09:04:11',6,'2026-03-17 09:04:10','2026-03-17 09:04:10'),(190,'2026-03-17 12:28:11',6,'2026-03-17 12:28:11','2026-03-17 12:28:11'),(191,'2026-03-17 14:28:52',6,'2026-03-17 14:28:52','2026-03-17 14:28:52'),(192,'2026-03-18 00:37:29',6,'2026-03-18 00:37:28','2026-03-18 00:37:28'),(193,'2026-03-18 04:30:37',6,'2026-03-18 04:30:36','2026-03-18 04:30:36'),(194,'2026-03-18 09:05:23',6,'2026-03-18 09:05:23','2026-03-18 09:05:23'),(195,'2026-03-18 12:30:11',6,'2026-03-18 12:30:10','2026-03-18 12:30:10'),(196,'2026-03-19 00:53:58',6,'2026-03-19 00:53:57','2026-03-19 00:53:57'),(197,'2026-03-19 03:01:15',6,'2026-03-19 03:01:14','2026-03-19 03:01:14'),(198,'2026-03-19 09:24:13',6,'2026-03-19 09:24:13','2026-03-19 09:24:13'),(199,'2026-03-19 11:40:22',6,'2026-03-19 11:40:21','2026-03-19 11:40:21'),(200,'2026-03-19 14:06:28',6,'2026-03-19 14:06:27','2026-03-19 14:06:27'),(201,'2026-03-19 16:51:57',6,'2026-03-19 16:51:56','2026-03-19 16:51:56'),(202,'2026-03-19 23:43:40',6,'2026-03-19 23:43:39','2026-03-19 23:43:39'),(203,'2026-03-20 03:02:31',6,'2026-03-20 03:02:30','2026-03-20 03:02:30'),(204,'2026-03-20 23:19:57',6,'2026-03-20 23:19:56','2026-03-20 23:19:56'),(205,'2026-03-21 03:21:29',6,'2026-03-21 03:21:29','2026-03-21 03:21:29'),(206,'2026-03-21 05:27:09',6,'2026-03-21 05:27:09','2026-03-21 05:27:09'),(207,'2026-03-21 10:53:41',6,'2026-03-21 10:53:40','2026-03-21 10:53:40'),(208,'2026-03-22 04:10:10',6,'2026-03-22 04:10:10','2026-03-22 04:10:10'),(209,'2026-03-22 06:12:06',6,'2026-03-22 06:12:06','2026-03-22 06:12:06'),(210,'2026-03-22 09:09:22',6,'2026-03-22 09:09:21','2026-03-22 09:09:21'),(211,'2026-03-22 11:14:16',6,'2026-03-22 11:14:15','2026-03-22 11:14:15'),(212,'2026-03-22 18:20:35',6,'2026-03-22 18:20:34','2026-03-22 18:20:34'),(213,'2026-03-23 04:53:53',6,'2026-03-23 04:53:53','2026-03-23 04:53:53'),(214,'2026-03-23 07:30:13',6,'2026-03-23 07:30:12','2026-03-23 07:30:12'),(215,'2026-03-23 10:26:05',6,'2026-03-23 10:26:05','2026-03-23 10:26:05'),(216,'2026-03-23 16:05:27',6,'2026-03-23 16:05:26','2026-03-23 16:05:26'),(217,'2026-03-24 07:20:30',6,'2026-03-24 07:20:30','2026-03-24 07:20:30'),(218,'2026-03-24 09:26:03',6,'2026-03-24 09:26:03','2026-03-24 09:26:03'),(219,'2026-03-24 12:22:09',6,'2026-03-24 12:22:08','2026-03-24 12:22:08'),(220,'2026-03-24 16:50:31',6,'2026-03-24 16:50:31','2026-03-24 16:50:31'),(221,'2026-03-25 03:02:41',6,'2026-03-25 03:02:40','2026-03-25 03:02:40'),(222,'2026-03-25 07:32:20',6,'2026-03-25 07:32:19','2026-03-25 07:32:19'),(223,'2026-03-26 09:37:40',6,'2026-03-26 09:37:40','2026-03-26 09:37:40'),(224,'2026-03-26 11:40:03',6,'2026-03-26 11:40:02','2026-03-26 11:40:02'),(225,'2026-03-27 05:00:50',6,'2026-03-27 05:00:50','2026-03-27 05:00:50'),(226,'2026-03-27 05:01:58',6,'2026-03-27 05:01:58','2026-03-27 05:01:58'),(227,'2026-03-27 05:53:18',6,'2026-03-27 05:53:18','2026-03-27 05:53:18'),(228,'2026-03-27 07:55:19',6,'2026-03-27 07:55:18','2026-03-27 07:55:18'),(229,'2026-03-27 10:02:40',6,'2026-03-27 10:02:40','2026-03-27 10:02:40'),(230,'2026-03-27 12:06:54',6,'2026-03-27 12:06:53','2026-03-27 12:06:53'),(231,'2026-03-27 23:37:04',6,'2026-03-27 23:37:04','2026-03-27 23:37:04'),(232,'2026-03-28 11:58:37',6,'2026-03-28 11:58:36','2026-03-28 11:58:36'),(233,'2026-03-28 16:46:12',6,'2026-03-28 16:46:12','2026-03-28 16:46:12'),(234,'2026-03-28 18:54:36',6,'2026-03-28 18:54:35','2026-03-28 18:54:35'),(235,'2026-03-29 07:50:36',6,'2026-03-29 07:50:36','2026-03-29 07:50:36'),(236,'2026-03-29 09:53:26',6,'2026-03-29 09:53:26','2026-03-29 09:53:26'),(237,'2026-03-29 10:27:27',4,'2026-03-29 10:27:26','2026-03-29 10:27:26'),(238,'2026-03-29 10:29:16',4,'2026-03-29 10:29:15','2026-03-29 10:29:15'),(239,'2026-04-08 12:46:32',6,'2026-04-08 12:46:31','2026-04-08 12:46:31'),(240,'2026-04-09 00:16:16',6,'2026-04-09 00:16:15','2026-04-09 00:16:15'),(241,'2026-04-09 04:26:23',6,'2026-04-09 04:26:23','2026-04-09 04:26:23'),(242,'2026-04-09 16:00:53',6,'2026-04-09 16:00:52','2026-04-09 16:00:52'),(243,'2026-04-10 04:03:54',6,'2026-04-10 04:03:53','2026-04-10 04:03:53'),(244,'2026-04-10 06:12:22',6,'2026-04-10 06:12:21','2026-04-10 06:12:21'),(245,'2026-04-10 08:59:55',6,'2026-04-10 08:59:55','2026-04-10 08:59:55'),(246,'2026-04-10 12:57:34',6,'2026-04-10 12:57:33','2026-04-10 12:57:33'),(247,'2026-04-10 21:44:47',6,'2026-04-10 21:44:46','2026-04-10 21:44:46'),(248,'2026-04-12 15:18:19',6,'2026-04-12 15:18:18','2026-04-12 15:18:18'),(249,'2026-04-13 12:35:19',6,'2026-04-13 12:35:18','2026-04-13 12:35:18'),(250,'2026-04-14 05:14:58',6,'2026-04-14 05:14:58','2026-04-14 05:14:58'),(251,'2026-04-14 22:56:58',6,'2026-04-14 22:56:57','2026-04-14 22:56:57'),(252,'2026-04-17 00:31:22',6,'2026-04-17 00:31:22','2026-04-17 00:31:22'),(253,'2026-04-17 04:25:57',6,'2026-04-17 04:25:57','2026-04-17 04:25:57'),(254,'2026-04-17 06:06:16',6,'2026-04-17 06:06:16','2026-04-17 06:06:16'),(255,'2026-04-17 06:55:54',6,'2026-04-17 06:55:53','2026-04-17 06:55:53'),(256,'2026-04-17 11:24:17',6,'2026-04-17 11:24:17','2026-04-17 11:24:17'),(257,'2026-04-17 13:24:48',6,'2026-04-17 13:24:47','2026-04-17 13:24:47'),(258,'2026-04-17 16:46:31',6,'2026-04-17 16:46:30','2026-04-17 16:46:30'),(259,'2026-04-18 00:09:46',6,'2026-04-18 00:09:45','2026-04-18 00:09:45'),(260,'2026-04-18 02:13:00',6,'2026-04-18 02:12:59','2026-04-18 02:12:59'),(261,'2026-04-18 13:10:19',6,'2026-04-18 13:10:19','2026-04-18 13:10:19'),(262,'2026-04-18 15:20:11',6,'2026-04-18 15:20:11','2026-04-18 15:20:11'),(263,'2026-04-19 01:50:52',6,'2026-04-19 01:50:52','2026-04-19 01:50:52'),(264,'2026-04-19 04:04:08',6,'2026-04-19 04:04:08','2026-04-19 04:04:08'),(265,'2026-04-19 06:09:24',6,'2026-04-19 06:09:24','2026-04-19 06:09:24'),(266,'2026-04-19 08:28:02',6,'2026-04-19 08:28:02','2026-04-19 08:28:02'),(267,'2026-04-19 10:30:15',6,'2026-04-19 10:30:15','2026-04-19 10:30:15'),(268,'2026-04-19 15:12:12',6,'2026-04-19 15:12:12','2026-04-19 15:12:12'),(269,'2026-04-20 00:33:15',6,'2026-04-20 00:33:14','2026-04-20 00:33:14'),(270,'2026-04-20 04:56:30',6,'2026-04-20 04:56:30','2026-04-20 04:56:30'),(271,'2026-04-20 12:07:54',6,'2026-04-20 12:07:53','2026-04-20 12:07:53'),(272,'2026-04-21 01:56:50',6,'2026-04-21 01:56:49','2026-04-21 01:56:49'),(273,'2026-04-21 05:30:31',6,'2026-04-21 05:30:30','2026-04-21 05:30:30'),(274,'2026-04-21 09:06:20',6,'2026-04-21 09:06:20','2026-04-21 09:06:20'),(275,'2026-04-21 11:07:03',6,'2026-04-21 11:07:02','2026-04-21 11:07:02'),(276,'2026-04-24 00:21:47',6,'2026-04-24 00:21:47','2026-04-24 00:21:47'),(277,'2026-04-24 00:22:01',6,'2026-04-24 00:22:01','2026-04-24 00:22:01'),(278,'2026-04-24 17:23:59',6,'2026-04-24 17:23:59','2026-04-24 17:23:59'),(279,'2026-04-24 17:23:59',6,'2026-04-24 17:23:59','2026-04-24 17:23:59'),(280,'2026-04-24 17:32:17',6,'2026-04-24 17:32:17','2026-04-24 17:32:17'),(281,'2026-04-25 00:16:41',6,'2026-04-25 00:16:41','2026-04-25 00:16:41'),(282,'2026-04-25 00:29:55',6,'2026-04-25 00:29:54','2026-04-25 00:29:54'),(283,'2026-04-25 00:30:54',6,'2026-04-25 00:30:54','2026-04-25 00:30:54'),(284,'2026-04-25 01:01:32',6,'2026-04-25 01:01:32','2026-04-25 01:01:32'),(285,'2026-04-25 01:01:43',6,'2026-04-25 01:01:43','2026-04-25 01:01:43'),(286,'2026-04-25 13:34:35',6,'2026-04-25 13:34:35','2026-04-25 13:34:35'),(287,'2026-04-25 17:16:11',6,'2026-04-25 17:16:10','2026-04-25 17:16:10'),(288,'2026-04-25 17:55:36',6,'2026-04-25 17:55:35','2026-04-25 17:55:35'),(289,'2026-04-25 23:30:08',6,'2026-04-25 23:30:07','2026-04-25 23:30:07'),(290,'2026-04-26 06:47:21',6,'2026-04-26 06:47:20','2026-04-26 06:47:20'),(291,'2026-04-26 07:41:32',11,'2026-04-26 07:41:32','2026-04-26 07:41:32'),(292,'2026-04-26 07:43:10',12,'2026-04-26 07:43:10','2026-04-26 07:43:10'),(293,'2026-04-29 09:53:30',6,'2026-04-29 09:53:29','2026-04-29 09:53:29'),(294,'2026-04-29 12:19:45',6,'2026-04-29 12:19:45','2026-04-29 12:19:45'),(295,'2026-04-30 04:58:08',6,'2026-04-30 04:58:07','2026-04-30 04:58:07'),(296,'2026-04-30 06:24:21',6,'2026-04-30 06:24:21','2026-04-30 06:24:21'),(297,'2026-04-30 13:15:50',6,'2026-04-30 13:15:49','2026-04-30 13:15:49'),(298,'2026-05-01 09:01:30',6,'2026-05-01 09:01:29','2026-05-01 09:01:29'),(299,'2026-05-01 13:42:26',6,'2026-05-01 13:42:26','2026-05-01 13:42:26'),(300,'2026-05-02 01:08:58',6,'2026-05-02 01:08:58','2026-05-02 01:08:58'),(301,'2026-05-04 05:18:23',6,'2026-05-04 05:18:23','2026-05-04 05:18:23'),(302,'2026-05-04 12:16:00',6,'2026-05-04 12:15:59','2026-05-04 12:15:59'),(303,'2026-05-04 23:05:09',6,'2026-05-04 23:05:09','2026-05-04 23:05:09'),(304,'2026-05-05 09:00:20',6,'2026-05-05 09:00:20','2026-05-05 09:00:20'),(305,'2026-05-05 11:33:36',6,'2026-05-05 11:33:36','2026-05-05 11:33:36'),(306,'2026-05-06 02:58:32',6,'2026-05-06 02:58:32','2026-05-06 02:58:32'),(307,'2026-05-06 14:02:41',6,'2026-05-06 14:02:40','2026-05-06 14:02:40'),(308,'2026-05-06 20:56:18',6,'2026-05-06 20:56:18','2026-05-06 20:56:18'),(309,'2026-05-07 04:03:26',6,'2026-05-07 04:03:25','2026-05-07 04:03:25'),(310,'2026-05-07 12:56:03',6,'2026-05-07 12:56:02','2026-05-07 12:56:02'),(311,'2026-05-07 22:35:54',6,'2026-05-07 22:35:53','2026-05-07 22:35:53'),(312,'2026-05-08 04:29:58',6,'2026-05-08 04:29:58','2026-05-08 04:29:58'),(313,'2026-05-08 12:42:15',6,'2026-05-08 12:42:14','2026-05-08 12:42:14'),(314,'2026-05-08 16:51:27',6,'2026-05-08 16:51:27','2026-05-08 16:51:27'),(315,'2026-05-08 16:51:40',6,'2026-05-08 16:51:39','2026-05-08 16:51:39'),(316,'2026-05-08 23:18:33',6,'2026-05-08 23:18:32','2026-05-08 23:18:32'),(317,'2026-05-09 01:51:34',6,'2026-05-09 01:51:34','2026-05-09 01:51:34'),(318,'2026-05-09 04:36:05',6,'2026-05-09 04:36:05','2026-05-09 04:36:05'),(319,'2026-05-09 06:49:21',6,'2026-05-09 06:49:21','2026-05-09 06:49:21'),(320,'2026-05-09 09:43:00',6,'2026-05-09 09:42:59','2026-05-09 09:42:59'),(321,'2026-05-12 10:57:42',6,'2026-05-12 10:57:41','2026-05-12 10:57:41'),(322,'2026-05-12 12:37:24',6,'2026-05-12 12:37:23','2026-05-12 12:37:23'),(323,'2026-05-12 22:39:11',6,'2026-05-12 22:39:10','2026-05-12 22:39:10'),(324,'2026-05-13 00:43:04',6,'2026-05-13 00:43:03','2026-05-13 00:43:03'),(325,'2026-05-13 05:43:27',6,'2026-05-13 05:43:27','2026-05-13 05:43:27'),(326,'2026-05-13 08:45:22',6,'2026-05-13 08:45:21','2026-05-13 08:45:21'),(327,'2026-05-13 10:46:42',6,'2026-05-13 10:46:41','2026-05-13 10:46:41'),(328,'2026-05-13 13:25:15',6,'2026-05-13 13:25:14','2026-05-13 13:25:14'),(329,'2026-05-14 13:18:59',6,'2026-05-14 13:18:58','2026-05-14 13:18:58'),(330,'2026-05-14 16:16:23',6,'2026-05-14 16:16:22','2026-05-14 16:16:22'),(331,'2026-05-15 05:06:00',6,'2026-05-15 05:05:59','2026-05-15 05:05:59'),(332,'2026-05-15 08:52:51',6,'2026-05-15 08:52:50','2026-05-15 08:52:50'),(333,'2026-05-15 10:54:00',6,'2026-05-15 10:53:59','2026-05-15 10:53:59'),(334,'2026-05-15 12:56:39',6,'2026-05-15 12:56:39','2026-05-15 12:56:39'),(335,'2026-05-16 01:41:44',6,'2026-05-16 01:41:43','2026-05-16 01:41:43'),(336,'2026-05-17 05:34:38',6,'2026-05-17 05:34:38','2026-05-17 05:34:38'),(337,'2026-05-19 10:01:51',6,'2026-05-19 10:01:50','2026-05-19 10:01:50'),(338,'2026-05-19 12:18:13',6,'2026-05-19 12:18:12','2026-05-19 12:18:12'),(339,'2026-05-19 14:19:20',6,'2026-05-19 14:19:19','2026-05-19 14:19:19'),(340,'2026-05-20 13:11:11',6,'2026-05-20 13:11:11','2026-05-20 13:11:11'),(341,'2026-05-21 06:35:34',6,'2026-05-21 06:35:34','2026-05-21 06:35:34'),(342,'2026-05-21 09:02:14',6,'2026-05-21 09:02:13','2026-05-21 09:02:13'),(343,'2026-05-21 13:14:00',6,'2026-05-21 13:13:59','2026-05-21 13:13:59'),(344,'2026-05-21 17:18:37',6,'2026-05-21 17:18:36','2026-05-21 17:18:36'),(345,'2026-05-22 00:51:56',6,'2026-05-22 00:51:55','2026-05-22 00:51:55'),(346,'2026-05-22 05:16:19',6,'2026-05-22 05:16:18','2026-05-22 05:16:18'),(347,'2026-05-22 11:31:36',6,'2026-05-22 11:31:36','2026-05-22 11:31:36'),(348,'2026-05-23 08:29:41',6,'2026-05-23 08:29:41','2026-05-23 08:29:41'),(349,'2026-05-23 10:30:31',6,'2026-05-23 10:30:31','2026-05-23 10:30:31'),(350,'2026-05-24 00:44:03',6,'2026-05-24 00:44:03','2026-05-24 00:44:03'),(351,'2026-05-24 11:01:25',6,'2026-05-24 11:01:25','2026-05-24 11:01:25'),(352,'2026-05-24 11:55:28',6,'2026-05-24 11:55:27','2026-05-24 11:55:27'),(353,'2026-05-25 04:31:21',6,'2026-05-25 04:31:20','2026-05-25 04:31:20'),(354,'2026-05-26 07:03:34',6,'2026-05-26 07:03:34','2026-05-26 07:03:34'),(355,'2026-05-26 09:30:38',6,'2026-05-26 09:30:38','2026-05-26 09:30:38'),(356,'2026-05-26 13:07:31',6,'2026-05-26 13:07:31','2026-05-26 13:07:31'),(357,'2026-05-26 13:47:16',6,'2026-05-26 13:47:15','2026-05-26 13:47:15'),(358,'2026-05-26 13:47:40',6,'2026-05-26 13:47:39','2026-05-26 13:47:39'),(359,'2026-05-26 13:48:29',6,'2026-05-26 13:48:29','2026-05-26 13:48:29'),(360,'2026-05-27 05:11:24',6,'2026-05-27 05:11:24','2026-05-27 05:11:24'),(361,'2026-05-27 07:13:00',6,'2026-05-27 07:12:59','2026-05-27 07:12:59'),(362,'2026-05-27 11:33:06',6,'2026-05-27 11:33:05','2026-05-27 11:33:05'),(363,'2026-05-27 13:33:47',6,'2026-05-27 13:33:47','2026-05-27 13:33:47'),(364,'2026-05-28 04:16:00',6,'2026-05-28 04:16:00','2026-05-28 04:16:00'),(365,'2026-05-28 12:09:08',6,'2026-05-28 12:09:08','2026-05-28 12:09:08'),(366,'2026-05-28 23:55:34',6,'2026-05-28 23:55:33','2026-05-28 23:55:33'),(367,'2026-05-29 00:30:53',6,'2026-05-29 00:30:53','2026-05-29 00:30:53'),(368,'2026-05-29 11:34:25',6,'2026-05-29 11:34:24','2026-05-29 11:34:24'),(369,'2026-05-29 12:25:37',6,'2026-05-29 12:25:36','2026-05-29 12:25:36'),(370,'2026-05-30 13:44:39',6,'2026-05-30 13:44:39','2026-05-30 13:44:39'),(371,'2026-06-04 05:10:58',6,'2026-06-04 05:10:57','2026-06-04 05:10:57'),(372,'2026-06-04 12:15:30',6,'2026-06-04 12:15:30','2026-06-04 12:15:30'),(373,'2026-06-04 15:23:05',6,'2026-06-04 15:23:05','2026-06-04 15:23:05'),(374,'2026-06-04 22:53:22',6,'2026-06-04 22:53:21','2026-06-04 22:53:21'),(375,'2026-06-05 22:48:48',6,'2026-06-05 22:48:47','2026-06-05 22:48:47'),(376,'2026-06-05 22:49:36',11,'2026-06-05 22:49:36','2026-06-05 22:49:36'),(377,'2026-06-05 22:50:15',6,'2026-06-05 22:50:14','2026-06-05 22:50:14'),(378,'2026-06-05 22:50:26',6,'2026-06-05 22:50:26','2026-06-05 22:50:26'),(379,'2026-06-05 23:17:19',6,'2026-06-05 23:17:19','2026-06-05 23:17:19'),(380,'2026-06-05 23:40:25',6,'2026-06-05 23:40:24','2026-06-05 23:40:24'),(381,'2026-06-05 23:43:09',6,'2026-06-05 23:43:09','2026-06-05 23:43:09'),(382,'2026-06-05 23:43:38',6,'2026-06-05 23:43:37','2026-06-05 23:43:37'),(383,'2026-06-06 16:15:06',6,'2026-06-06 16:15:06','2026-06-06 16:15:06'),(384,'2026-06-06 16:22:44',6,'2026-06-06 16:22:44','2026-06-06 16:22:44'),(385,'2026-06-06 16:23:58',6,'2026-06-06 16:23:58','2026-06-06 16:23:58'),(386,'2026-06-06 16:48:21',6,'2026-06-06 16:48:20','2026-06-06 16:48:20'),(387,'2026-06-06 16:48:28',6,'2026-06-06 16:48:28','2026-06-06 16:48:28'),(388,'2026-06-08 22:36:39',6,'2026-06-08 22:36:38','2026-06-08 22:36:38'),(389,'2026-06-10 06:37:03',6,'2026-06-10 06:37:02','2026-06-10 06:37:02'),(390,'2026-06-10 06:37:03',6,'2026-06-10 06:37:02','2026-06-10 06:37:02'),(391,'2026-06-11 08:40:50',6,'2026-06-11 08:40:49','2026-06-11 08:40:49'),(392,'2026-06-11 13:13:15',6,'2026-06-11 13:13:14','2026-06-11 13:13:14'),(393,'2026-06-12 01:44:51',6,'2026-06-12 01:44:50','2026-06-12 01:44:50'),(394,'2026-06-12 07:44:09',6,'2026-06-12 07:44:08','2026-06-12 07:44:08'),(395,'2026-06-12 09:44:22',6,'2026-06-12 09:44:22','2026-06-12 09:44:22');
/*!40000 ALTER TABLE `recruit_login_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruit_refresh_tokens`
--

DROP TABLE IF EXISTS `recruit_refresh_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruit_refresh_tokens` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruit_id` int NOT NULL,
  `refresh_token` varchar(500) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_recruit_refresh` (`recruit_id`),
  CONSTRAINT `fk_recruit_refresh` FOREIGN KEY (`recruit_id`) REFERENCES `recruit_login` (`recruit_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=396 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruit_refresh_tokens`
--

LOCK TABLES `recruit_refresh_tokens` WRITE;
/*!40000 ALTER TABLE `recruit_refresh_tokens` DISABLE KEYS */;
INSERT INTO `recruit_refresh_tokens` VALUES (37,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY3NzAyNDIzLCJleHAiOjE3NjgzMDcyMjN9.AL_PBVGT4HuntegvkdH1M4ihy1H8SLjw5oRXOaSj_G0','2026-01-06 12:27:03','2026-01-06 12:27:03'),(38,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY3NzgzMDA1LCJleHAiOjE3NjgzODc4MDV9.qKOfOXhdeKPuIwyOe6uFBiO30be82xGaOxMW1E324XQ','2026-01-07 10:50:05','2026-01-07 10:50:05'),(39,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY3NzkxNTA3LCJleHAiOjE3NjgzOTYzMDd9.8_tlGXwSU1Monm9QFX7BwmWxkovMAX3e_dGMC2OyuqU','2026-01-07 13:11:47','2026-01-07 13:11:47'),(40,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY3ODU5MDYyLCJleHAiOjE3Njg0NjM4NjJ9.A-Kb_0bunBzMP3Bq7SxEk4FZLBdIN-WDsfGyBpi7Zzg','2026-01-08 07:57:42','2026-01-08 07:57:42'),(41,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY3ODY1NjE1LCJleHAiOjE3Njg0NzA0MTV9.8JdUV16MF1N_kRS9Ufz7Fd-M8ioUKLkRxdsbGZOzVoE','2026-01-08 09:46:55','2026-01-08 09:46:55'),(42,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY3OTIwNjE3LCJleHAiOjE3Njg1MjU0MTd9.5BW_nSQe2X9ZhEmXsYXUxFyjz0OrNunh9UpW4c56AyI','2026-01-09 01:03:37','2026-01-09 01:03:37'),(43,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MDkzOTg3LCJleHAiOjE3Njg2OTg3ODd9.47C7Bsk4AhuvTFLihkXt3_yO2wrMVeHgfrBkV4GgwBU','2026-01-11 01:13:07','2026-01-11 01:13:07'),(44,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTEyMzk5LCJleHAiOjE3Njg3MTcxOTl9.pkM65yGwQVS9eysAkqEGPaN7AFDG7GRGWMAJZR1DGWY','2026-01-11 06:19:59','2026-01-11 06:19:59'),(45,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTEzNTA0LCJleHAiOjE3Njg3MTgzMDR9.e7e3JnQ8ztF0YqEoTzGAvtxqM0RqICzPzfXPO0tNNOY','2026-01-11 06:38:24','2026-01-11 06:38:24'),(46,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTQyMjQ5LCJleHAiOjE3Njg3NDcwNDl9.scETCibdag_HWCLbf4on2Xolhvo4-LdQlI4OLP-Swgc','2026-01-11 14:37:29','2026-01-11 14:37:29'),(47,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTQ2MTUyLCJleHAiOjE3Njg3NTA5NTJ9.jmCO9MP4LmkjrRLcsSQ7gAa8r2QEFzFPCvQqFQZpi8s','2026-01-11 15:42:32','2026-01-11 15:42:32'),(48,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTQ3MTYyLCJleHAiOjE3Njg3NTE5NjJ9.xfEh5sFr6G6Z83XAvQUhCm3MIVUBefQAINXgC7byQeI','2026-01-11 15:59:22','2026-01-11 15:59:22'),(49,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTQ4Mjk1LCJleHAiOjE3Njg3NTMwOTV9.8OunlTD7hkZE4jetjecdVjQiMaR4ZOy8ZCh-2-ZuaW4','2026-01-11 16:18:15','2026-01-11 16:18:15'),(50,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTczNDQ4LCJleHAiOjE3Njg3NzgyNDh9.B6sxNtayFwsbEwa-GtTBB4HACLAs0fSGsneHCkpccSY','2026-01-11 23:17:28','2026-01-11 23:17:28'),(51,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTc0NDIyLCJleHAiOjE3Njg3NzkyMjJ9.P5CMbNRQlxbfsG-JWvm0ET6tWmtmEVyxj-TGf68Nrrg','2026-01-11 23:33:42','2026-01-11 23:33:42'),(52,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTc1NTM3LCJleHAiOjE3Njg3ODAzMzd9.UqzgQ2NEVWrG-OUQzVF96HBhmoEjvXKrTk5sJw9X0Do','2026-01-11 23:52:17','2026-01-11 23:52:17'),(53,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTc2NTc5LCJleHAiOjE3Njg3ODEzNzl9.7nIlSHoGx86_awk_VFRVorchU2Yv_M4ONcWT38hl48k','2026-01-12 00:09:39','2026-01-12 00:09:39'),(54,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTc4NTI0LCJleHAiOjE3Njg3ODMzMjR9.Fe-xLF869qa2FuQ1Fxpn7NpMrzW1oLTcvXvoPiSCi_0','2026-01-12 00:42:04','2026-01-12 00:42:04'),(55,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTkxMzM3LCJleHAiOjE3Njg3OTYxMzd9.1dRBZqsR-d0E8fsCFTU-pFaPArPcAHaySIH_GjN8dUg','2026-01-12 04:15:37','2026-01-12 04:15:37'),(56,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MTkzOTgwLCJleHAiOjE3Njg3OTg3ODB9.GIZ5Ta1gPcZLFUpzbF76ONqNgnDZ7VHRSlGJBKZopRo','2026-01-12 04:59:40','2026-01-12 04:59:40'),(57,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MjEwNjgxLCJleHAiOjE3Njg4MTU0ODF9.r3egOIKaUIXpOnjVFXV83r7Uf6Uco841bZzls064NhQ','2026-01-12 09:38:01','2026-01-12 09:38:01'),(58,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MjE4NDgzLCJleHAiOjE3Njg4MjMyODN9.1aZh59ZTDLNiUJzi-HbKVI0slMieY_i5_1RUDhcS-28','2026-01-12 11:48:03','2026-01-12 11:48:03'),(59,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MjIxOTE1LCJleHAiOjE3Njg4MjY3MTV9.Hh-EEzw273VuqkAyRUz4x_xApvIXZqozcIYnbCnT6Gs','2026-01-12 12:45:15','2026-01-12 12:45:15'),(60,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MjIyMTU2LCJleHAiOjE3Njg4MjY5NTZ9.VoYqZGjJio7Hs1Pazwcobc5YtiiICTfYR_EpmCiHSdU','2026-01-12 12:49:16','2026-01-12 12:49:16'),(61,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MjIzMTg1LCJleHAiOjE3Njg4Mjc5ODV9.RdJBJyc2IsnmWxM7VT-MAzCMk-BZX_QqUhZymhaYnq0','2026-01-12 13:06:25','2026-01-12 13:06:25'),(62,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MjU5MTQ1LCJleHAiOjE3Njg4NjM5NDV9.LdnwCLuPo2MD33Z_C_-EUHZ-7NdBvwyaeF5F4ysMA4I','2026-01-12 23:05:45','2026-01-12 23:05:45'),(63,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MjYwNTQwLCJleHAiOjE3Njg4NjUzNDB9.V6VnAdHuTH5afrbBaEEKL-n0J5oThpXyM0PkuWsHwIM','2026-01-12 23:29:00','2026-01-12 23:29:00'),(64,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MjYxNzcyLCJleHAiOjE3Njk0NzEzNzJ9.pEDhtR0sG0-LRwRJCO2nn5sYniYhijQr0ZSm-FOSNi8','2026-01-12 23:49:32','2026-01-12 23:49:32'),(65,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4MzUwNTA4LCJleHAiOjE3Njk1NjAxMDh9.EOhKn2RMPolVi4-zZFL-Gn4ThFi0lVA_IPS8veRphRc','2026-01-14 00:28:28','2026-01-14 00:28:28'),(66,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NDMwMzA0LCJleHAiOjE3Njk2Mzk5MDR9.gWwsLOihA0tJy6qtcuJL8ykpUvpCEexoxL0pmAwLCf8','2026-01-14 22:38:24','2026-01-14 22:38:24'),(67,4,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiaWF0IjoxNzY4NDg2NjE4LCJleHAiOjE3Njk2OTYyMTh9.-AI21JC8YoN7-9c1Lter3FBfkwe4r23evMBqSYS6z3s','2026-01-15 14:16:58','2026-01-15 14:16:58'),(68,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NjA4MDU2LCJleHAiOjE3Njk4MTc2NTZ9.kPvhZ9JxBsN2JzzPTv4tS_-wR_qbDm6paDhu6TqG8Zc','2026-01-17 00:00:56','2026-01-17 00:00:56'),(69,4,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiaWF0IjoxNzY4NjEyMTQ2LCJleHAiOjE3Njk4MjE3NDZ9.SuMcPIsMx8VTjcIzX4vYV9tIGw8KpYiEX8UMvGVQduU','2026-01-17 01:09:06','2026-01-17 01:09:06'),(70,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NjEyMTcyLCJleHAiOjE3Njk4MjE3NzJ9.tXtbmcwvHllqRcX07X-Z2iOVIBowY7lhEzQWYDr0jxk','2026-01-17 01:09:32','2026-01-17 01:09:32'),(71,4,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiaWF0IjoxNzY4NjEyMzYwLCJleHAiOjE3Njk4MjE5NjB9.J-wt2NyPzTeF2CVJ_Fh_tawDGrWPlf11kQjUJdSXXjM','2026-01-17 01:12:40','2026-01-17 01:12:40'),(72,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NjY5MjIxLCJleHAiOjE3Njk4Nzg4MjF9.f_WamqdIYi4eA4-k3eBMa1zuJT1HmYyF8Hhu3iQtgfs','2026-01-17 17:00:21','2026-01-17 17:00:21'),(73,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4Njc3ODY3LCJleHAiOjE3Njk4ODc0Njd9.7ePIH1NXC5YwqNPICXBfsSsfZB7m-3o7CSaCrYmIZAg','2026-01-17 19:24:27','2026-01-17 19:24:27'),(74,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzAxMzg4LCJleHAiOjE3Njk5MTA5ODh9.gkS6RTgKGJsr-eQddeTvaNxqqNH5t1hKNOHBgzNODEg','2026-01-18 01:56:28','2026-01-18 01:56:28'),(75,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzQyNDA0LCJleHAiOjE3Njk5NTIwMDR9.sHOTx3ZG2lihSzrjHozzrNpBGvqj0Sc0vGirzeSUk7c','2026-01-18 13:20:04','2026-01-18 13:20:04'),(76,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzQyNDY2LCJleHAiOjE3Njk5NTIwNjZ9.C979R7t2jtSeqMZqEaZTbndV1EuE6w4jSDJXhJJiwsA','2026-01-18 13:21:06','2026-01-18 13:21:06'),(77,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzgzMzEzLCJleHAiOjE3Njk5OTI5MTN9.xXfCJPfqcuxFTxIHR_YashZJBfMziJXXGtBqrJKUyMI','2026-01-19 00:41:53','2026-01-19 00:41:53'),(78,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzgzNTc3LCJleHAiOjE3Njk5OTMxNzd9.6mToOkRX_HgCZ0GYX5WoWYxo1AjVP_hAwwVU_CwP1dE','2026-01-19 00:46:17','2026-01-19 00:46:17'),(79,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzgzOTU0LCJleHAiOjE3Njk5OTM1NTR9.SYz5EgRRKJUuGmJ_aZRP177NPjfoM_7IXi7P46O9NDQ','2026-01-19 00:52:34','2026-01-19 00:52:34'),(80,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzgzOTk3LCJleHAiOjE3Njk5OTM1OTd9.a1B0w4ldlxtjoiWJ-97EPsmGeGwkPoGpVQc_BVKDj5o','2026-01-19 00:53:17','2026-01-19 00:53:17'),(81,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzkxNDkyLCJleHAiOjE3NzAwMDEwOTJ9.ZX0uJ2BbJ9hyaWi5jFdTOu6-Kc3kNj-NpEz9eQa7I28','2026-01-19 02:58:12','2026-01-19 02:58:12'),(82,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4NzkxNTY1LCJleHAiOjE3NzAwMDExNjV9.-6o1WaasgCpDiG9wTsA2pz52mGYCDEliNgcObuO52Oc','2026-01-19 02:59:25','2026-01-19 02:59:25'),(83,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4ODAwODg1LCJleHAiOjE3NzAwMTA0ODV9.O02Ph0o0MdqKu0repN5VtfB-1KtG47neMpIGYByLkX4','2026-01-19 05:34:45','2026-01-19 05:34:45'),(84,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4ODI0NzI0LCJleHAiOjE3NzAwMzQzMjR9.KdEOYLEREyicezw6fvwkq96rbXvORECfvfDoMvOMhe0','2026-01-19 12:12:04','2026-01-19 12:12:04'),(85,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4ODM4MzE0LCJleHAiOjE3NzAwNDc5MTR9.EiwR4vdY38SinU9DJIAZU_teR5jcxnhbmhEQug0AdEc','2026-01-19 15:58:34','2026-01-19 15:58:34'),(86,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4ODYzNTMwLCJleHAiOjE3NzAwNzMxMzB9.lf63P9IH-qMbfcF4Rcztf0UVDCzJ54vTIwM9c79UTV4','2026-01-19 22:58:50','2026-01-19 22:58:50'),(87,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4OTE0MjU5LCJleHAiOjE3NzAxMjM4NTl9.8ZorKL24FBM0TWas2_4zoGLHTlmHx4ZmiuK9_eOPr8Q','2026-01-20 13:04:19','2026-01-20 13:04:19'),(88,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY4OTk2NzgyLCJleHAiOjE3NzAyMDYzODJ9.QrefkaH55LMi3sWlFkYQjSW87QatWMRyF3-U64YcE-c','2026-01-21 11:59:42','2026-01-21 11:59:42'),(89,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5MDExMzQwLCJleHAiOjE3NzAyMjA5NDB9.t2OrcB_TReAPFJ7MyfmRCm6WWmfjI1IUYuv6fuhk1Mc','2026-01-21 16:02:20','2026-01-21 16:02:20'),(90,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5MDQwMzk1LCJleHAiOjE3NzAyNDk5OTV9.eHaPdxbKKNvYByi7OqR4JeCyVAUbgZX6TIANzoNrpKI','2026-01-22 00:06:35','2026-01-22 00:06:35'),(91,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5MDQxNTc3LCJleHAiOjE3NzAyNTExNzd9.RVSLXMRCF5uljrovisTGYE6H04VgjGuk-BT2biPofpg','2026-01-22 00:26:17','2026-01-22 00:26:17'),(92,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5MDU1MTY3LCJleHAiOjE3NzAyNjQ3Njd9.fwFHjykpt6Kv807dG0lva0ENeFob6Ce5eHvVJt0puUo','2026-01-22 04:12:47','2026-01-22 04:12:47'),(93,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5MDU3NzExLCJleHAiOjE3NzAyNjczMTF9.Rt0NHc1vm9U79CQR4jr1G6otXx2F7GNbTfenvqRJawY','2026-01-22 04:55:11','2026-01-22 04:55:11'),(94,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5MDg0MzYzLCJleHAiOjE3NzAyOTM5NjN9.mWk7jmQR4LKmmpJjLB5_NdnJZFiR22xe9WflCqznB-g','2026-01-22 12:19:23','2026-01-22 12:19:23'),(95,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5NTI3NTIzLCJleHAiOjE3NzA3MzcxMjN9.p68Nxf-S597jN_gVHiDgWhzfWtfI8zxYK6n-vRahGVE','2026-01-27 15:25:23','2026-01-27 15:25:23'),(96,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5NjE0NTQ5LCJleHAiOjE3NzA4MjQxNDl9.grX7b17gBqDVk2BLGlfynPFvp8jMXfG5suoCLKYlR24','2026-01-28 15:35:49','2026-01-28 15:35:49'),(97,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5NjIxOTM4LCJleHAiOjE3NzA4MzE1Mzh9.ygvvJiJcizktVobo5ljJDeNdzPyu_RnL3l7cIrzlazE','2026-01-28 17:38:58','2026-01-28 17:38:58'),(98,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5NjY4MjU3LCJleHAiOjE3NzA4Nzc4NTd9.ns6pbk7oshuuh252FuIDtYBkAZW43ERbiiTpW8KjLVY','2026-01-29 06:30:57','2026-01-29 06:30:57'),(99,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5NjkxNTE3LCJleHAiOjE3NzA5MDExMTd9.SHznQk0hJculS-049sUYFiX-3HdKxA5rrch-__NapPA','2026-01-29 12:58:37','2026-01-29 12:58:37'),(100,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5Nzg4MTQ5LCJleHAiOjE3NzA5OTc3NDl9.8Nrykgr-rIDIiA4ulAw33llbyd7P5P1g7z_lxNXh-Ik','2026-01-30 15:49:09','2026-01-30 15:49:09'),(101,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5ODE1NzYxLCJleHAiOjE3NzEwMjUzNjF9.2syobe-Woakz6f3mIXaolOz2p1jTWPfwZGOETGxeX2c','2026-01-30 23:29:21','2026-01-30 23:29:21'),(102,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5OTA0MjUwLCJleHAiOjE3NzExMTM4NTB9.1CFqwDhqkmNtKZBaCQnvGsiYSmi3iDfen6Gyp6qBvi0','2026-02-01 00:04:10','2026-02-01 00:04:10'),(103,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5OTA0NzYwLCJleHAiOjE3NzExMTQzNjB9.RKrgigg0EsXClW_y1ZLF-49vA7xLaFrVvFQw9kpuVRY','2026-02-01 00:12:40','2026-02-01 00:12:40'),(104,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5OTA0NzkxLCJleHAiOjE3NzExMTQzOTF9.5OcfLLoUbdse4NAnJDEB6V_161gtLz4tHh6JUZacr70','2026-02-01 00:13:11','2026-02-01 00:13:11'),(105,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5OTA0OTIwLCJleHAiOjE3NzExMTQ1MjB9.a6rxviwGNUqYwMtnZ83VN_F5J_LNb0Yy0FpiNT29ipc','2026-02-01 00:15:20','2026-02-01 00:15:20'),(106,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5OTU0MjQwLCJleHAiOjE3NzExNjM4NDB9.7EoWXK4EEmgKYcvC6pRyWC-bye9NpzrnewbY7YzKbLM','2026-02-01 13:57:20','2026-02-01 13:57:20'),(107,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzY5OTY2MDEwLCJleHAiOjE3NzExNzU2MTB9.Q7iz9VsQrZvzctwOYc0jq6_s8YFcB_K-V8CXwlRgE7A','2026-02-01 17:13:30','2026-02-01 17:13:30'),(108,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMDk2OTcyLCJleHAiOjE3NzEzMDY1NzJ9.W-4pkNK4N9z-Pb3JVLRiUZ_wGEZsQsgoewMjDgG1vpc','2026-02-03 05:36:12','2026-02-03 05:36:12'),(109,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMTYzNDQ2LCJleHAiOjE3NzEzNzMwNDZ9.-Dc3drGWUVN4RaQhNkcv3u_grj99DsqisrQ2rllgz5k','2026-02-04 00:04:06','2026-02-04 00:04:06'),(110,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMTk3NTczLCJleHAiOjE3NzE0MDcxNzN9.T4E479n3ySYDZVlkN6penVlCbEuF0WnSiChqTBkvbtI','2026-02-04 09:32:53','2026-02-04 09:32:53'),(111,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMjQ4MTM3LCJleHAiOjE3NzE0NTc3Mzd9.giPY5ACw4IC7mzPELIS6uWAtw6WXbyTw2PkOg9-ztus','2026-02-04 23:35:37','2026-02-04 23:35:37'),(112,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMjQ5NDQ5LCJleHAiOjE3NzE0NTkwNDl9.EjRY_FtdaxSI_uLPJ6TjvrfdJ11IbXth6Px3linZzek','2026-02-04 23:57:29','2026-02-04 23:57:29'),(113,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMjQ5NjExLCJleHAiOjE3NzE0NTkyMTF9.9FwVuSsHhSAUkI-aBBl4bIyN2sQ5F8ehtGdwVz0DiV8','2026-02-05 00:00:11','2026-02-05 00:00:11'),(114,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMjg5MzMyLCJleHAiOjE3NzE0OTg5MzJ9.5xxjvKUKrtb4ZAQmnLyYC732zc6rBNOIyliExBABv5k','2026-02-05 11:02:12','2026-02-05 11:02:12'),(115,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMzM3NTE3LCJleHAiOjE3NzE1NDcxMTd9.mIZNrK0UDND8px2d70o1ZJQyQYV2q50xNCtzTq74bgs','2026-02-06 00:25:18','2026-02-06 00:25:18'),(116,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMzM5MDgzLCJleHAiOjE3NzE1NDg2ODN9.eyWUDMbN_4GZrVO573m6ZsH0f5fcSCJ4hMfJMQvSnQM','2026-02-06 00:51:23','2026-02-06 00:51:23'),(117,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMzM5NDM1LCJleHAiOjE3NzE1NDkwMzV9.FNqXmxWts4vmKd98qRyJqiVA5dFB7ZuDeF4_NYitJEE','2026-02-06 00:57:15','2026-02-06 00:57:15'),(118,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMzg0MjM3LCJleHAiOjE3NzE1OTM4Mzd9._BOvA05xV9tgaURyGv_eeQdKMMNAQ1VDW5xKO43ZVFo','2026-02-06 13:23:57','2026-02-06 13:23:57'),(119,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwMzg0MzYzLCJleHAiOjE3NzE1OTM5NjN9.JWPoDkoAgkwIXGZoklBPAC7roWIzzAj1pH_qBuMedYE','2026-02-06 13:26:03','2026-02-06 13:26:03'),(120,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwNDIwOTcxLCJleHAiOjE3NzE2MzA1NzF9.3bs6HNRhNClYd--PkLK-F1C_frsO35RQ-vMK0thbDqU','2026-02-06 23:36:11','2026-02-06 23:36:11'),(121,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwNTA2NzYyLCJleHAiOjE3NzE3MTYzNjJ9.Ucnks4QuCZuB3yQd_nbABCX8fabyKqWzekNCexn6P8A','2026-02-07 23:26:02','2026-02-07 23:26:02'),(122,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwNTA4NDE5LCJleHAiOjE3NzE3MTgwMTl9.Y305GvGHNWswvq_IWkhOWQxf4IYr4GQB16dkThdPKxk','2026-02-07 23:53:39','2026-02-07 23:53:39'),(123,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwODAwNjEzLCJleHAiOjE3NzIwMTAyMTN9.iGuEO18nmgKe7nahSY-cQ7msj5PCIDS2dqP4SvclsdE','2026-02-11 09:03:33','2026-02-11 09:03:33'),(124,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwODAwNjEzLCJleHAiOjE3NzIwMTAyMTN9.iGuEO18nmgKe7nahSY-cQ7msj5PCIDS2dqP4SvclsdE','2026-02-11 09:03:33','2026-02-11 09:03:33'),(125,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwODczOTI3LCJleHAiOjE3NzIwODM1Mjd9.1bwM1Gi-ZJwZvYzXWsyaB-etwPl7NyYZv7anVmeUMMQ','2026-02-12 05:25:27','2026-02-12 05:25:27'),(126,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwODk4OTg3LCJleHAiOjE3NzIxMDg1ODd9.Aajfgw1VPahivCUOESigFWlfEuaRynI3o0HTHW4BkMw','2026-02-12 12:23:07','2026-02-12 12:23:07'),(127,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwOTM0Mzk4LCJleHAiOjE3NzIxNDM5OTh9.J9BnQkq6QBEJORp2hcRQFKO0ODptT4BQIfhVTx1Dyh0','2026-02-12 22:13:18','2026-02-12 22:13:18'),(128,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwOTY1ODkyLCJleHAiOjE3NzIxNzU0OTJ9.8NPG2jq3EH06UYSbyKLrMUxxZc0MXKaNM1rCmnvGA7o','2026-02-13 06:58:12','2026-02-13 06:58:12'),(129,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcwOTkwNzIzLCJleHAiOjE3NzIyMDAzMjN9.KumiX_fPxifnnoBiOMMfcqBNJR0uzYm9n7tUdKFc6sQ','2026-02-13 13:52:03','2026-02-13 13:52:03'),(130,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMDIxNzM0LCJleHAiOjE3NzIyMzEzMzR9.P_1a-vbQpRrw7kbULhrtvZ-gDIR9quTQKpveWo1ouhg','2026-02-13 22:28:54','2026-02-13 22:28:54'),(131,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMDIzNTIxLCJleHAiOjE3NzIyMzMxMjF9.xfmxaxdQ-ipKiRq6Jiy6ZykZd_7pu7LVoTHH2QVbEnw','2026-02-13 22:58:41','2026-02-13 22:58:41'),(132,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMDIzNzM0LCJleHAiOjE3NzIyMzMzMzR9.1QTGG6_8MJZyeUSKZbDqjeZznzin0W24FLzgbM_1Vws','2026-02-13 23:02:14','2026-02-13 23:02:14'),(133,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMTEzOTAxLCJleHAiOjE3NzIzMjM1MDF9.UxEkVuzziSefa5Bbth4y7bilkmD1b8wa5YHNgGZwo_I','2026-02-15 00:05:01','2026-02-15 00:05:01'),(134,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMTE3MDAyLCJleHAiOjE3NzIzMjY2MDJ9.OnOoAV-TXbYCYh1HiVCU9UjV5uNa4cyUvEpD1AhRW7E','2026-02-15 00:56:42','2026-02-15 00:56:42'),(135,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMjM0MDk5LCJleHAiOjE3NzI0NDM2OTl9.T9F4uDAvMq6MHbQyCfi9fG04NYWrTJ5VK1iJqx1MVxg','2026-02-16 09:28:19','2026-02-16 09:28:19'),(136,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMzQ1NTUzLCJleHAiOjE3NzI1NTUxNTN9.UIHm-_m49jazugWQfFstKJJ4IeEYjTtQZQEtx32WLw8','2026-02-17 16:25:53','2026-02-17 16:25:53'),(137,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMzY4NzMyLCJleHAiOjE3NzI1NzgzMzJ9.01bXKgVnO0FRfyd4Pim3UGvZ9WOKeF5WFU3ynGNmC4U','2026-02-17 22:52:12','2026-02-17 22:52:12'),(138,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMzc2NDAwLCJleHAiOjE3NzI1ODYwMDB9.mCq-hIcTOO5Rs2v50-n6GTm9wavC9M0RmJS2lQRZuJ8','2026-02-18 01:00:00','2026-02-18 01:00:00'),(139,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxMzk3NDE0LCJleHAiOjE3NzI2MDcwMTR9.C9aOpb0VQVSJXHFdg-2DeuqqhHcZj-12CkUqJa7xU5Y','2026-02-18 06:50:14','2026-02-18 06:50:14'),(140,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNDA4NzU0LCJleHAiOjE3NzI2MTgzNTR9.65wnEWpCqswjqad-8Cz4eZfjI850VienKPOSBXq1mNQ','2026-02-18 09:59:14','2026-02-18 09:59:14'),(141,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNDE4NjI3LCJleHAiOjE3NzI2MjgyMjd9.oNzlyoWUO4p7XKj3JxmY9LWLq__9PzyPsYMl86uxaxM','2026-02-18 12:43:47','2026-02-18 12:43:47'),(142,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNDU4NDYxLCJleHAiOjE3NzI2NjgwNjF9.PjFLtVNgKzk_Nm9aRManTuF6YkaO3Tfp5ccBQ2Trt2k','2026-02-18 23:47:41','2026-02-18 23:47:41'),(143,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNDc0MjQ2LCJleHAiOjE3NzI2ODM4NDZ9.p3hNJ5oWw20M-qp9jhfy2WS_wYcGDIHjzWICsh03OXY','2026-02-19 04:10:46','2026-02-19 04:10:46'),(144,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNDkwOTQ1LCJleHAiOjE3NzI3MDA1NDV9.ds_5BeTnjgalSMV27lIuGbEvDnb3JSSYdd5AZKWyqEs','2026-02-19 08:49:05','2026-02-19 08:49:05'),(145,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNDk5MDc3LCJleHAiOjE3NzI3MDg2Nzd9.i03NC3MI60gy0oLinoipjf0-nWiXHediTcBj4K32nwA','2026-02-19 11:04:37','2026-02-19 11:04:37'),(146,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNTE2NDk3LCJleHAiOjE3NzI3MjYwOTd9.CabPjLAs8u6jhLqqtaBbYILmvFzTVrwbB6ZZFmdF3Os','2026-02-19 15:54:57','2026-02-19 15:54:57'),(147,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNTQyNjQ2LCJleHAiOjE3NzI3NTIyNDZ9.6UeEKIjAaA0osExA55a-SS2cWh8PAqpELiVNIljJfI0','2026-02-19 23:10:46','2026-02-19 23:10:46'),(148,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNTQyNzQxLCJleHAiOjE3NzI3NTIzNDF9.fH9kr5gU1ON39SeWfXPF1EzC21UXyR9eDAAGAtcQZ2g','2026-02-19 23:12:21','2026-02-19 23:12:21'),(149,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNTYyMjc1LCJleHAiOjE3NzI3NzE4NzV9.QMQkc2axx0fT_0ttv1ufnesiA4N6FA6MEqlE9JAT4dM','2026-02-20 04:37:55','2026-02-20 04:37:55'),(150,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNjA5MzY3LCJleHAiOjE3NzI4MTg5Njd9.TULOsgSg9HhHjJsOSTRporiTae2C9IrnV5pKcCR13TQ','2026-02-20 17:42:47','2026-02-20 17:42:47'),(151,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNjI5OTk3LCJleHAiOjE3NzI4Mzk1OTd9.VM1qbhilTQ5oTJrLxLwH6VnjOBQ4I1B7WgFfcEsD8oU','2026-02-20 23:26:37','2026-02-20 23:26:37'),(152,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxNjU5NTA4LCJleHAiOjE3NzI4NjkxMDh9.VC1ZJjUdB4ny2dsZZtYGpFxq12b8VVV7Rr5xqae5xFA','2026-02-21 07:38:28','2026-02-21 07:38:28'),(153,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxODY1MzY5LCJleHAiOjE3NzMwNzQ5Njl9.Z2-dhqP1FPIJM5ogrz1_BiOpHcCIlTyuhq0HBjGMRfk','2026-02-23 16:49:29','2026-02-23 16:49:29'),(154,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxODkzMDg0LCJleHAiOjE3NzMxMDI2ODR9.q_Jqbn3YVNNNFUFQkR19xY3fOX97cd90XNGcMotU0gw','2026-02-24 00:31:24','2026-02-24 00:31:24'),(155,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcxOTgwMTkwLCJleHAiOjE3NzMxODk3OTB9.KF8MfYp23rPbR8uo54q3Ay-NARabs_1bJ-2sBJQuWB0','2026-02-25 00:43:10','2026-02-25 00:43:10'),(156,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcyMDY3MTY5LCJleHAiOjE3NzMyNzY3Njl9.guf53Ilut8dO7IuRAcowrVO4igHTlWJXBH9xr238hnQ','2026-02-26 00:52:49','2026-02-26 00:52:49'),(157,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcyMjkwNDA5LCJleHAiOjE3NzM1MDAwMDl9.uOM9ffkxLUF-tppQr4wdFZ5K01GDvB9l4FMvquLlB9U','2026-02-28 14:53:29','2026-02-28 14:53:29'),(159,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcyMzQ4MjY1LCJleHAiOjE3NzM1NTc4NjV9.pI-LeicNg7cZGEgS4rkOrb5M04sAjWDqQawu-oU9xGs','2026-03-01 06:57:45','2026-03-01 06:57:45'),(160,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcyMzYzNDU5LCJleHAiOjE3NzM1NzMwNTl9.o2RY9ktugO32ez2Qhyybp_-U0bGVEhh5rCPGxnxjpRM','2026-03-01 11:10:59','2026-03-01 11:10:59'),(162,3,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiaWF0IjoxNzcyMzc0MTc5LCJleHAiOjE3NzM1ODM3Nzl9.0EPiWPsgQeCDgsQ7BC9KgT79EL--NLzBE7xrlT8Qq-Y','2026-03-01 14:09:39','2026-03-01 14:09:39'),(163,6,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NiwiaWF0IjoxNzcyMzc4MjA5LCJleHAiOjE3NzM1ODc4MDl9.jL8DjGemF4kjeNnwPkvVI8rFBU6cs5WmjgvfDMVrhkQ','2026-03-01 15:16:49','2026-03-01 15:16:49'),(164,3,'e9220f4efba2bd64a110fa43e8c756d02bb6a8188e4eef49337ad1dc43e05149','2026-03-01 15:23:11','2026-03-01 15:23:11'),(165,3,'c1e76c1748de9817e67917f2f8190b02cc199f9e533c1893fdb267827cb7a85b','2026-03-01 15:32:14','2026-03-01 15:32:14'),(166,3,'fce6bc868ad5470ce364fd6b8be21e8dd65b54938a94fed259e0dbb803106606','2026-03-01 16:46:12','2026-03-01 16:46:12'),(167,3,'a717714d7119b8cc9d92423b554bebea6729ea95548551bcdd188fed79660126','2026-03-01 17:45:48','2026-03-01 17:45:48'),(168,3,'d84882092952f39e7f2e900d3c0b67a0faa84bb16058bc399e41021e8999c68a','2026-03-01 17:47:40','2026-03-01 17:47:40'),(169,6,'9c35a1a703bd1c031fd04a2a2d856fc55ba4a29b23e0041b00151f5a956a4f2f','2026-03-01 18:15:00','2026-03-01 18:15:00'),(170,6,'31fb4ab7da666c60fcdcff5f709974198b3fa5e62978582d85611abcf4c6d0a7','2026-03-02 14:32:33','2026-03-02 14:32:33'),(171,6,'8ae1febfd710dbaab271aaf23263e5c184b77aef3b15c07d6637c279605c1eab','2026-03-02 15:02:39','2026-03-02 15:02:39'),(172,6,'f108c939138619bd2eabc86c3e5317f2a0cc5497e14956f4fa4eba8cd8c130ed','2026-03-02 15:11:20','2026-03-02 15:11:20'),(173,6,'49f5de31ed7296613412800a198dc3635ee567e02d0878372f1751e7b38604d1','2026-03-03 11:43:41','2026-03-03 11:43:41'),(174,6,'8194bfd43d615bf99e84ce2e130727f015b5503fae1717c056aa5e450011a8f8','2026-03-03 11:45:31','2026-03-03 11:45:31'),(175,6,'7d5243094b664bfe5cb96a832dbed56e60eae582e3f277082a1b713510e44da6','2026-03-05 05:14:38','2026-03-05 05:14:38'),(176,6,'3804b563fe64019cd09c5071886a90f4610bf2a5d889f12e9f1f77efe72c7dd9','2026-03-06 16:02:11','2026-03-06 16:02:11'),(177,6,'a4bfbed7ce1d7de5491d8b9cb4d205a5ad0ecbb240c0b60c4e53e43be7517d09','2026-03-13 10:53:44','2026-03-13 10:53:44'),(178,6,'e5e89161ce91aa3eb8e19f37f7ae10fb6cea30538c66d391acebdba56954e3eb','2026-03-13 12:59:15','2026-03-13 12:59:15'),(179,6,'31d48eee09877ee58086d47ba5e71b25b79a96105207cf3ad280a917e4ce6deb','2026-03-14 06:08:51','2026-03-14 06:08:51'),(180,6,'9425886ec00494ee1138fc85c5e59cc026e00ab8bb58cc5fd1fd4017c7922cbb','2026-03-14 09:08:08','2026-03-14 09:08:08'),(181,6,'046856bcf60f4cc598ca3571a935ab1f9ce3f644bd0132d0ad03c69927f29897','2026-03-14 23:59:37','2026-03-14 23:59:37'),(182,6,'850acd1afe8f0f72b45af4d97da087c9be7a68bb4268ec11d3be0ba4a3281c4b','2026-03-16 04:24:05','2026-03-16 04:24:05'),(183,6,'e9dacc508a02e7765ace265760485c29d2cd322268644c59eb3045ce2c062712','2026-03-16 10:04:58','2026-03-16 10:04:58'),(184,6,'3562f232075a5177f712cf19135f36b4ac4d8a97319a7fe99a09837074e7b5d2','2026-03-16 13:13:53','2026-03-16 13:13:53'),(185,6,'8a08bc90660245ff9490b60b5e52463b8b57f9f8fca8feb191bbadc2cdf783a4','2026-03-16 17:53:50','2026-03-16 17:53:50'),(186,6,'cd516431575fe8c7a33665b1e536dc24333cfd8b7bf4c50d88c18687c2620ade','2026-03-17 00:39:41','2026-03-17 00:39:41'),(187,6,'0c975dcad1e15edc0009738c5d29c017fd07e31cb10c6d708edc1b90a6a43dc8','2026-03-17 04:46:32','2026-03-17 04:46:32'),(188,6,'5500cfcd269e7c6ac923cc69149c58a5cf38cfff4502e9448db5d2ef2cd5a8e9','2026-03-17 07:00:10','2026-03-17 07:00:10'),(189,6,'77b9f688b853f1d36b9f758a9bb6d715c30ad0acbba78ba0ec5f92ab91b190f7','2026-03-17 09:04:10','2026-03-17 09:04:10'),(190,6,'20481f200a9a91c4454ab653647497d11c6851a88a39f76e9409c5c35a21982d','2026-03-17 12:28:11','2026-03-17 12:28:11'),(191,6,'a527a5f33aef0afda3c487c63daf1d49090e8f8fe02914043c7b45ce8753c037','2026-03-17 14:28:52','2026-03-17 14:28:52'),(192,6,'3995c10290fc13bbaad340fef269b76a4a3b904514aad3bae747eb342d58ebb2','2026-03-18 00:37:28','2026-03-18 00:37:28'),(193,6,'cd34b5af058c583d9938172c8d3a3f0b151d47a0ed29fa5e09e77ac89f34a5da','2026-03-18 04:30:36','2026-03-18 04:30:36'),(194,6,'63e7c69aade44bcb48b6f3c533503543f63219f0aefc0a6d9601920ea4469b0a','2026-03-18 09:05:23','2026-03-18 09:05:23'),(195,6,'23f2b25f905360fab5971cfa96b178c63ac514383749418dcffd247e91411959','2026-03-18 12:30:10','2026-03-18 12:30:10'),(196,6,'3db21ea2a494b8b84a1b23bc7074f4016633bc776def7ee2fa2caf3fcf601576','2026-03-19 00:53:57','2026-03-19 00:53:57'),(197,6,'3c360fdf731cc0a1328baa1cb63a82decbb9d094906f34727dce235b0557aaeb','2026-03-19 03:01:14','2026-03-19 03:01:14'),(198,6,'6d9eb491594bbda3c50dd6bd3a7236e9fbb511a2d6117c13dc1e632d8eb5f199','2026-03-19 09:24:13','2026-03-19 09:24:13'),(199,6,'efd082fdfe4d9f57362b6fda892ab637afe098ed4bb315fdd331b5a2f5ed0934','2026-03-19 11:40:21','2026-03-19 11:40:21'),(200,6,'2bfa7b2136cd0c377315242dda8591ec128c623e90bfa5f1bfee8e46c039f40f','2026-03-19 14:06:27','2026-03-19 14:06:27'),(201,6,'a5c6bb7b65e6028f771f0d39e718b62b4cea86101950e92141237ed3d38e1e6f','2026-03-19 16:51:56','2026-03-19 16:51:56'),(202,6,'4787bad0768bfc14aafb473b605a8f6b96a570c3e15f9032b4b6a6192cee623b','2026-03-19 23:43:39','2026-03-19 23:43:39'),(203,6,'8b7c185428d6495a2d556ff84a69ac463e8ca832435ca9993f7822f180064789','2026-03-20 03:02:30','2026-03-20 03:02:30'),(204,6,'7da32fe2b1b87c0890d967dce422347113695ee464fdb770dd7a8520f8f101ff','2026-03-20 23:19:56','2026-03-20 23:19:56'),(205,6,'20db9fb338296cf795b852668c5bb18b2a80a6b8a02cf60d00b2d98f0eee8cbc','2026-03-21 03:21:29','2026-03-21 03:21:29'),(206,6,'4451ab4b8e71b3e81a28e03cf3322d991946c335a1fc3554d095e13e5c57b664','2026-03-21 05:27:09','2026-03-21 05:27:09'),(207,6,'60c7a4aa3676ec07a29720e9c1e7d22e820d2fca2991784c6fed791824971c15','2026-03-21 10:53:40','2026-03-21 10:53:40'),(208,6,'1ff1a088a371232e9f0d9b83b32a362b900557029000ae0781a6543853227ef6','2026-03-22 04:10:10','2026-03-22 04:10:10'),(209,6,'a4d32342d976b6294c4e1df45fe27b4245f4a79ae77f212a5108ccbb1a88aa9b','2026-03-22 06:12:06','2026-03-22 06:12:06'),(210,6,'01797d5f44c7fb2364839458d222a3234355548988080c0bf738b8a8a985dfde','2026-03-22 09:09:21','2026-03-22 09:09:21'),(211,6,'408af6639a4f11534c152f199913fbb9db7941a2d8dfe03106ff10ca2a6dc701','2026-03-22 11:14:15','2026-03-22 11:14:15'),(212,6,'03398bc4b7f68278a942e13480159e4ffde2cc2165e3b955a1742b15b2f8f966','2026-03-22 18:20:34','2026-03-22 18:20:34'),(213,6,'5ed5485a675b9da121d40b0ee4520792bfb974de321f56aceef634a4ced4829b','2026-03-23 04:53:53','2026-03-23 04:53:53'),(214,6,'fc6fcbfbdd1c697850af3a7f1f7f472b4103d5280c7642dbb5e38f5d3eb9be58','2026-03-23 07:30:12','2026-03-23 07:30:12'),(215,6,'ef105bcdb5c6aa90669a660ab5fbc42854d42fac99ab1cc9f2fe6c8528b532ef','2026-03-23 10:26:05','2026-03-23 10:26:05'),(216,6,'a62841d2c1182076640d1c9cce0d7c88c3066c84122b394503be892c2417eb73','2026-03-23 16:05:26','2026-03-23 16:05:26'),(217,6,'3c124afa4fcd56d811d2218c674170e5cd80419fa22887a8b89a79e4432d0d94','2026-03-24 07:20:30','2026-03-24 07:20:30'),(218,6,'0a7f245af291e81fd3d11e482991f465f910140f8d2868fe51672075b91c4716','2026-03-24 09:26:02','2026-03-24 09:26:02'),(219,6,'aba4046ad9d6579404a4359ac63e587a000718b948622af7c6d37fe6060732f7','2026-03-24 12:22:08','2026-03-24 12:22:08'),(220,6,'dcdeba24cca1e6e6616675ca701d6bd653069128804161c628ee41ef2d14596c','2026-03-24 16:50:31','2026-03-24 16:50:31'),(221,6,'493ec66ae3e14ce9099d783e88732a193f1dbbe8c10fb8de0386551c59350269','2026-03-25 03:02:40','2026-03-25 03:02:40'),(222,6,'0c256e737945f70adfcf87ae04755c8efb8c5da6d24fa0c2bfe73ba5c5917f9c','2026-03-25 07:32:19','2026-03-25 07:32:19'),(223,6,'69c2887f7e7daa5f0d25abc2ed966e83ab879be59ac1a03c452f2ed17131ce23','2026-03-26 09:37:39','2026-03-26 09:37:39'),(224,6,'0b1266af28e5aa9032a2fda425627b6182cd2c4969fca2f91e0198468dadbb7f','2026-03-26 11:40:02','2026-03-26 11:40:02'),(225,6,'b832ff19a12e0227cff7033cf561a9be05c63a1884934522592c6e01245c2752','2026-03-27 05:00:50','2026-03-27 05:00:50'),(226,6,'cffabc314fe0f0b6f1f880dc34e21b43d5d1dd20fb4a9a7ca956c598edd90aab','2026-03-27 05:01:58','2026-03-27 05:01:58'),(227,6,'db1c02ef4a5976d1b328297792e2a1d16fb5bd98b7c06df2aa64c8d25d656913','2026-03-27 05:53:18','2026-03-27 05:53:18'),(228,6,'ca1ecdfddbac6c0cbb1f4d708f6a79c3d2c1162ab1f014d089c460a88ef7ddf3','2026-03-27 07:55:18','2026-03-27 07:55:18'),(229,6,'6ce716ecc6cd222602b611196801936aaf4401280203b722877ef9e1cee7cb93','2026-03-27 10:02:40','2026-03-27 10:02:40'),(230,6,'b0a20aafbd2c6df180b0c034f3ca01aa6715a8f3b8fee31239817fb643c61502','2026-03-27 12:06:53','2026-03-27 12:06:53'),(231,6,'be3b9860c5dd8ad525292cbd540c21e0d7eb216a6ca343eb019e98493248e2b5','2026-03-27 23:37:04','2026-03-27 23:37:04'),(232,6,'bc514e6f289ebbd08dab5ab88baead91bafd33482f7f1d836495e076f9a5c534','2026-03-28 11:58:36','2026-03-28 11:58:36'),(233,6,'598b9d1c82f067bdc45b5ee6eb8978735526b46db6114e462d8d20e61342f939','2026-03-28 16:46:12','2026-03-28 16:46:12'),(234,6,'ea72d68f243bb6f456640c99844f657c8bb8d7764aa954ec9afcdab26de60a8c','2026-03-28 18:54:35','2026-03-28 18:54:35'),(235,6,'40272b209015cae6d668b4b7296e624f01dde136d147ded4525beeeba91c1311','2026-03-29 07:50:36','2026-03-29 07:50:36'),(236,6,'0b3f2599a3c28ba0b643d91b11d1e467dbaf1c3f4a2690d40f24cbd8e323ca50','2026-03-29 09:53:26','2026-03-29 09:53:26'),(237,4,'04b3ebf0bae414ebfb524914a070e80e141622e72179bba50bfe9b328f97c5e8','2026-03-29 10:27:26','2026-03-29 10:27:26'),(238,4,'84c90befa4b92addf2263cd78773328d073082af232343c522ede6eb808f786c','2026-03-29 10:29:15','2026-03-29 10:29:15'),(239,6,'4fcc670d467228a47bc4c430d26264bacc211e436d72bdea7aadefc7e96e7484','2026-04-08 12:46:31','2026-04-08 12:46:31'),(240,6,'f04aabcd66fc97e9ee6f8e8648850edd5a32564865fd8c0c2e6d546b204ae087','2026-04-09 00:16:15','2026-04-09 00:16:15'),(241,6,'f75b1f4a64447ba414f4da076e0f6a61c0ca89660eb7d8a5304b4796de4b4f33','2026-04-09 04:26:23','2026-04-09 04:26:23'),(242,6,'62593a7626b94245e2acabcba63e8e9d184750093b156e69bc7bdc5294bf5b01','2026-04-09 16:00:52','2026-04-09 16:00:52'),(243,6,'4ab83ec441f8e908d4a4c15ac70cb6a72408ac58dc42d19bc506238e8841d7d7','2026-04-10 04:03:53','2026-04-10 04:03:53'),(244,6,'7ebd3fc5c53f7a9019a2ab3e8162945ff5b3e90f14bbe77e0c330105c69a944b','2026-04-10 06:12:21','2026-04-10 06:12:21'),(245,6,'b6d373d0103e890cb6634dacffc862ed3f1f673f884b48a8a782d7d627b51804','2026-04-10 08:59:55','2026-04-10 08:59:55'),(246,6,'4a4a84a730489244c8dffdca5c0608ea81c884fe2663ccffab48b8a008637ae9','2026-04-10 12:57:33','2026-04-10 12:57:33'),(247,6,'bc9ec3f698243dff5499f97fa3b534e299c9c00320f47c565f9165dfd631b6f8','2026-04-10 21:44:46','2026-04-10 21:44:46'),(248,6,'4c8f5f12b38c79073f35bc286f68d76ce66f1e1bd4a688aa246e2364140047e9','2026-04-12 15:18:18','2026-04-12 15:18:18'),(249,6,'da09b713aa3e5afe4885850bda78eb2ffab33ee55d86f1186946d237b942ac8c','2026-04-13 12:35:18','2026-04-13 12:35:18'),(250,6,'92ab4b0e86f72e8f6039e767bb2cd51dfa1af16999297d033f858c1117f070aa','2026-04-14 05:14:58','2026-04-14 05:14:58'),(251,6,'1be22af90ab8ecdced6e4a962f31799c1e4f01ddb74a49d8ecce56813ac7982e','2026-04-14 22:56:57','2026-04-14 22:56:57'),(252,6,'7c8f26cb2e29df5d880229f30aa3ba927e192eb765aa355593b51d816ae79e59','2026-04-17 00:31:22','2026-04-17 00:31:22'),(253,6,'450ad5ee56857f8a441d57348ecee4053942e8375e5c18a78e7e732d3ad303bc','2026-04-17 04:25:57','2026-04-17 04:25:57'),(254,6,'759c7a7de9af0d01150ee226762e608ac145c481002dc5bb65e2cdf1338ba13d','2026-04-17 06:06:16','2026-04-17 06:06:16'),(255,6,'b3b29be7c08385b311a72e5066a7241cca2ddfbcc48f10b7683fedcf5ba7e6f3','2026-04-17 06:55:53','2026-04-17 06:55:53'),(256,6,'bab0be076b874763d809b0541e9592e438456daa5b5e42bc64d454a413e52b79','2026-04-17 11:24:17','2026-04-17 11:24:17'),(257,6,'25d6ac6c66f6c2b64755756f4d9105c49ad9f09fd17091c0347f19f02ef34a83','2026-04-17 13:24:47','2026-04-17 13:24:47'),(258,6,'8a12bc2768e3f9e0f26a99ed835b53e0196e2c01b428cc06e60744ed4c0c731f','2026-04-17 16:46:30','2026-04-17 16:46:30'),(259,6,'68a4b6f23e8800c3ab7e1a01d344f62eedf44c01db9d386f2796f75dc49faf7c','2026-04-18 00:09:45','2026-04-18 00:09:45'),(260,6,'3490e5b718d67a0e74ebf90b46b19b72fa607098539d0fe0a4ea55bba25c2383','2026-04-18 02:12:59','2026-04-18 02:12:59'),(261,6,'49e50a1c26eb745149a0a18cde3788fd19484350e1d48327b428eecdabf688df','2026-04-18 13:10:19','2026-04-18 13:10:19'),(262,6,'c2af66a336f9feb98356423f03194000416ebc8e9f066c1e4b31406587fb276c','2026-04-18 15:20:11','2026-04-18 15:20:11'),(263,6,'75a754e5fbeecedc14e8ad05300e24708955ffcaa534b74b7a7c819213c530d0','2026-04-19 01:50:52','2026-04-19 01:50:52'),(264,6,'849c0400fd5f1ae28a9f3104ef60da448093f4261b0307e6c655b29b3d014268','2026-04-19 04:04:08','2026-04-19 04:04:08'),(265,6,'662cacc435ac091930cb6343a7f29d99c73b849aff6ff47326d760342fc68618','2026-04-19 06:09:24','2026-04-19 06:09:24'),(266,6,'06461d00c58bb37bf10af5c3bc665c4c131f8ab01d11d4bb7a692042fe8e1df5','2026-04-19 08:28:02','2026-04-19 08:28:02'),(267,6,'44a233d0fb960ddf5dcf1f5605b847f16783246456b603c07f02a0273176924b','2026-04-19 10:30:15','2026-04-19 10:30:15'),(268,6,'3ef99fd6d93dde6a5e865be3f32edaa176b49897d63a7df5554ad31ecb9edba0','2026-04-19 15:12:12','2026-04-19 15:12:12'),(269,6,'4f4e11e3fcef1494fde42990a8c53956c441bbad53ba52191f8308a259e1a235','2026-04-20 00:33:14','2026-04-20 00:33:14'),(270,6,'84fe576bb821dd112cfde275d46a25bc83c1ccb516fdef4d843da476fb88bcb9','2026-04-20 04:56:30','2026-04-20 04:56:30'),(271,6,'d0abd6e0c404370f17c95cb93139a977b7bbac60668f938a17ecc9eb098f18f7','2026-04-20 12:07:53','2026-04-20 12:07:53'),(272,6,'3339b8b75955d4faf08d446bdb2df4fe4904e0fcca88261d19f274b542199370','2026-04-21 01:56:49','2026-04-21 01:56:49'),(273,6,'53c240cb410ce23dadccf686996a3b794c67b4fbb8cefafde51eddc9999994b8','2026-04-21 05:30:30','2026-04-21 05:30:30'),(274,6,'3680706d4b16f71d9af4280263a79cd173faa7cff34557f1e11065b5c69713d5','2026-04-21 09:06:20','2026-04-21 09:06:20'),(275,6,'4c59abfa6c6c0ad4bc1ec6a127ecfbaeb7e9de32a4f77214fe8ca63744e80f20','2026-04-21 11:07:02','2026-04-21 11:07:02'),(276,6,'086e077a25225fd425626ae20c6fec4a6958081e2320622c7cf08533a2ffad02','2026-04-24 00:21:47','2026-04-24 00:21:47'),(277,6,'dafc130845dd90f677aa0a5ed0e5b164f7e68cc6e6d67b983a5b5b7de15fffa9','2026-04-24 00:22:01','2026-04-24 00:22:01'),(278,6,'df89778b5e37dd6593faa73407b8f806dc993249a8064bf0b2e398266757cc73','2026-04-24 17:23:59','2026-04-24 17:23:59'),(279,6,'df89778b5e37dd6593faa73407b8f806dc993249a8064bf0b2e398266757cc73','2026-04-24 17:23:59','2026-04-24 17:23:59'),(280,6,'eae6541eaa253209306921a97df73cc80abd0dfe7b3b53e3e1ccb4a68eac5eaa','2026-04-24 17:32:17','2026-04-24 17:32:17'),(281,6,'f1541de0788b24b39580cb484fff52fa184bd47d161e07eeba363bf2839f0b9f','2026-04-25 00:16:41','2026-04-25 00:16:41'),(282,6,'02f5fd7960ac798c6cedc20da37897dfa0e526336a8e48702a6a63147a8c1b6b','2026-04-25 00:29:54','2026-04-25 00:29:54'),(283,6,'4e9e9b955a189bdafdbf547c13388fb54ed50536d4481756041ba4281d0831a2','2026-04-25 00:30:54','2026-04-25 00:30:54'),(284,6,'fb5e450326fca91e29ffc5e2e1fc4edc8edade9434ca35dc2adea851fb610763','2026-04-25 01:01:32','2026-04-25 01:01:32'),(285,6,'0a5ce2e5b7cb93a74c2e092b59835e84d18a49c856351945f4941614a256eaa4','2026-04-25 01:01:43','2026-04-25 01:01:43'),(286,6,'28e0469855d1a7bd10cccc7c609a9d9f7186fa67b7d2901c23c82ae9ef32590c','2026-04-25 13:34:35','2026-04-25 13:34:35'),(287,6,'c58db285340f21c4b5dff0e08c979b67042e19fc5589f566c54249a8529c73c6','2026-04-25 17:16:10','2026-04-25 17:16:10'),(288,6,'0c77bb7f44a5da8df8ab28121c773a59e858750963b0caaeb312dccdd054ea01','2026-04-25 17:55:35','2026-04-25 17:55:35'),(289,6,'7f2d58478469b0fe816edfdb048ed486e959ace6b6508ef09a696bf3d370f663','2026-04-25 23:30:07','2026-04-25 23:30:07'),(290,6,'523257dcb08c5a48aa19951fbf30a0d8bbde26fdebe7d09b2c6ce8568c4abfa4','2026-04-26 06:47:20','2026-04-26 06:47:20'),(291,11,'d6625da3b59073c99011570240fc7f8849c8e434d32233da9639061e45a7e5e9','2026-04-26 07:41:32','2026-04-26 07:41:32'),(292,12,'a89c83aee9337de4a8424b971d029a0dc99397d376d1afb2e9ee055ac7f8da29','2026-04-26 07:43:10','2026-04-26 07:43:10'),(293,6,'ac7686f108d02f9ba3ca9474ea31956882c168e5b86d89da966d540175271a60','2026-04-29 09:53:29','2026-04-29 09:53:29'),(294,6,'be7fe4021c8ae0a29b189f7fae6c89e7604dc4d9618f53477e0d2e00b209d26e','2026-04-29 12:19:45','2026-04-29 12:19:45'),(295,6,'f6fde1e45ed400682cf038957e539c900b79cbe953378ca0767abd1941e4c84a','2026-04-30 04:58:07','2026-04-30 04:58:07'),(296,6,'28fd52276a9eb9ac67da1aa51e73b1f1a39c7281a52dd6b774463c25570f8311','2026-04-30 06:24:21','2026-04-30 06:24:21'),(297,6,'a92cd30f3eaae4b719ea571a176899fceda073e2a5e2280345b36fd1c5344061','2026-04-30 13:15:49','2026-04-30 13:15:49'),(298,6,'942f9c3a14dcd8e1048b0377ff3fa33b24488719c86e08c9e40abfee0a95437e','2026-05-01 09:01:29','2026-05-01 09:01:29'),(299,6,'07b36f0a23002041a4e8af28ffeedc409a8968518b1551cfad6f06d599aa55c1','2026-05-01 13:42:26','2026-05-01 13:42:26'),(300,6,'ae3e6730e572bdf69acf5f3e6250a5c42120dc4906c56058b7727f865b8ee7d3','2026-05-02 01:08:58','2026-05-02 01:08:58'),(301,6,'eaf9e3862a2c7bb9fbf93cbeffc8d82ae548f4c1c27d2801f82262b26c007c7d','2026-05-04 05:18:23','2026-05-04 05:18:23'),(302,6,'f7daa61230e3c94259dd11eff83ed9d3d46df21b091c7a201d19bac36018ac9f','2026-05-04 12:15:59','2026-05-04 12:15:59'),(303,6,'e5dbd7f41fc35ec7fc9f9cf8af233a8ef38396abd698210124b43b2e100ff524','2026-05-04 23:05:08','2026-05-04 23:05:08'),(304,6,'1aa770d7816734e489ff2d769c946bb42e8b33393e433ca0e1a13c2db8b81e83','2026-05-05 09:00:20','2026-05-05 09:00:20'),(305,6,'99315eb5cab376862af3a5f4ccdacd0ec91b0b70b9619e03966fab9d832a7324','2026-05-05 11:33:36','2026-05-05 11:33:36'),(306,6,'4bf1ab803f57af8c1214412d73dd26a1dd96ca3e8224daa4905934f88b1c2afc','2026-05-06 02:58:32','2026-05-06 02:58:32'),(307,6,'c8e5953cb9780cdd57a79fd531a17385fc5cf36eced41d09c6d1799d8a88bc17','2026-05-06 14:02:40','2026-05-06 14:02:40'),(308,6,'689b08a142b4e91281bd979c8abbc01a4220317ec8e86ae0cd6c888efd9e8389','2026-05-06 20:56:18','2026-05-06 20:56:18'),(309,6,'e8efe25175f2571edd6514fdb2c6bbc57fb796797660d22360d808cd07d6c5a2','2026-05-07 04:03:25','2026-05-07 04:03:25'),(310,6,'0952bc859cb8b9f5f03288d51df168d16bdfc243b338aade5554e2bb3c554615','2026-05-07 12:56:02','2026-05-07 12:56:02'),(311,6,'6287290c05e419af364f957ff83b272d876c98a00a47f7bc6b0c33b8a1b27506','2026-05-07 22:35:53','2026-05-07 22:35:53'),(312,6,'4cd0297122378f065c856115322e36e50839ab0243bcee6ee81711959aab6157','2026-05-08 04:29:58','2026-05-08 04:29:58'),(313,6,'8ff0a639d65d3fb841c5e67c9e59871e0a02acb6b21b609a650dbcbe86089a49','2026-05-08 12:42:14','2026-05-08 12:42:14'),(314,6,'0a3b473528280d2f952cf7cc940fcff55fae33ab95e6ff78f95c287a362c3109','2026-05-08 16:51:27','2026-05-08 16:51:27'),(315,6,'9105d9e1886e917387fd5b4bcd51ac11ff61f71d4c4b764c0edb15ebb36fe664','2026-05-08 16:51:39','2026-05-08 16:51:39'),(316,6,'8b60d3eb4ce5d1d6e7f37cd970a2e51bccec4195ec7a4b47547efd3f17966807','2026-05-08 23:18:32','2026-05-08 23:18:32'),(317,6,'a6bccf71241ea4c8837357ac4aaa4c859cd57d6ed00ab0c0a28ad205d9482e20','2026-05-09 01:51:33','2026-05-09 01:51:33'),(318,6,'5b5131f039e910506fb9abd7cb948807fe939e3361bc35aa62bf28a7e164b755','2026-05-09 04:36:05','2026-05-09 04:36:05'),(319,6,'10749f9948017a7333ae2ab797dc928c079b943ecb431f74c2e11a5efdb125e4','2026-05-09 06:49:21','2026-05-09 06:49:21'),(320,6,'507e5bd1181116cf6bfa28ced2a4bc819a183bc7bbc43b24dcee501b5f31874a','2026-05-09 09:42:59','2026-05-09 09:42:59'),(321,6,'16c7ea470906ec320c4195c8f0a6afecbeb81a1570136a96697c678cb393f51c','2026-05-12 10:57:41','2026-05-12 10:57:41'),(322,6,'3d6b1a89c3e2d9b21fc47f0c1b25748fb8f17741e7963320e805ba7c958441ff','2026-05-12 12:37:23','2026-05-12 12:37:23'),(323,6,'1571304652d43f021b28adb33f38840433499d56c21581871edb8ea5348f4ec3','2026-05-12 22:39:10','2026-05-12 22:39:10'),(324,6,'dea14ffb1cf9d2672343b7e70a8e90cf8d9978e4e02d6d79932dfdfd4dbf25c7','2026-05-13 00:43:03','2026-05-13 00:43:03'),(325,6,'9d8c8dccd4431ac4ea9f9e6d2c4abfd9cb8d28131393df3ff3238da9b9ea37e1','2026-05-13 05:43:27','2026-05-13 05:43:27'),(326,6,'56c035fcb6e726344b76aa0ebeec2a230ec2edf022f629cd2c10f948b4f7508c','2026-05-13 08:45:21','2026-05-13 08:45:21'),(327,6,'8ba4743cebcda1e648a00082cc1ad17476449992e30bf757394b6b6ae9bcc615','2026-05-13 10:46:41','2026-05-13 10:46:41'),(328,6,'9f8f644433b27851c51e40fa3c802851e77b8930229ee9232e55cfcf83b288e8','2026-05-13 13:25:14','2026-05-13 13:25:14'),(329,6,'157c4b2149e1cf62e8bbb8fc9512679719a574fee70eaa8711809196b2aed1ce','2026-05-14 13:18:58','2026-05-14 13:18:58'),(330,6,'f71a6161309f61ff0bbd2e25fcee92d492a86af4f7bf2988ab3717e2519e9e40','2026-05-14 16:16:22','2026-05-14 16:16:22'),(331,6,'8e5bf0851909e3ad6e1acc6969268f069cc233d0fc88e60ef3c4eb3afc99f7ea','2026-05-15 05:05:59','2026-05-15 05:05:59'),(332,6,'72bd4c08b4921cf1b17731f1c93bd6bbd57e8ef167ac8b6faa1bff4ebe822bdd','2026-05-15 08:52:50','2026-05-15 08:52:50'),(333,6,'a8bd49ee1f2906245b8e26d6d23fefd6604d7394b9cb7239d402c03d26e8f99c','2026-05-15 10:53:59','2026-05-15 10:53:59'),(334,6,'49ce17189bd55724590ceab14875f951026ac90b389d786d033ac76e44e8011e','2026-05-15 12:56:39','2026-05-15 12:56:39'),(335,6,'f00fbf9100b8f4916d7289c717875e9d36919a936c02140f4faa16467af9b1a0','2026-05-16 01:41:43','2026-05-16 01:41:43'),(336,6,'c5e35041a0c5066cc3c9408568d3b6337a49524066d29b598dacaaea360c9b43','2026-05-17 05:34:38','2026-05-17 05:34:38'),(337,6,'488aa3e993044227bd111cda4bf6973b40aab3234df5b74781bca699d62ca292','2026-05-19 10:01:50','2026-05-19 10:01:50'),(338,6,'c165394bd42a8013183d1c6d274a5be83040d157933a9add7a6a5cd86653dae8','2026-05-19 12:18:12','2026-05-19 12:18:12'),(339,6,'de4461c882c1c9dabdcae1c72f96d42cdcefae7b1c61cf8e07cf411b0e92a658','2026-05-19 14:19:19','2026-05-19 14:19:19'),(340,6,'1301a07c95833870d5c824773016c2ac79c3d8dd2589c3372d2ce4ffe82bbb85','2026-05-20 13:11:11','2026-05-20 13:11:11'),(341,6,'c80b0aae8b7c518127266ebac676c62d9911f53275247a979789b518a2d06b11','2026-05-21 06:35:34','2026-05-21 06:35:34'),(342,6,'bb5d2534d5e955833634cca2cf7573602a3f9758276170f57bad344cde28ba76','2026-05-21 09:02:13','2026-05-21 09:02:13'),(343,6,'6915a4a5ffdfe7baf10248af0f10e3a20dced31738fa9e42d8f7a2aaffd32003','2026-05-21 13:13:59','2026-05-21 13:13:59'),(344,6,'8f4cf08c2a7669d8a11e6d78feefacdc3e467fbc0584556d58002726dfdbc9b9','2026-05-21 17:18:36','2026-05-21 17:18:36'),(345,6,'3d6b2111a073d30f608765a08c513b9cb723e1a17b495c317b9d9dcafe98395d','2026-05-22 00:51:55','2026-05-22 00:51:55'),(346,6,'9236c16d8176fea3ee610187079fbca8aaab7a68bb698c3b34d12a088c68ee76','2026-05-22 05:16:18','2026-05-22 05:16:18'),(347,6,'5ac83935159325eef502519497281a03a7fc09780acb3326a4d0ef19635263a8','2026-05-22 11:31:36','2026-05-22 11:31:36'),(348,6,'8934245b91acbe8e93e6486825a1497c22fe81cbd4fbdcddaaab540eaa648dcc','2026-05-23 08:29:41','2026-05-23 08:29:41'),(349,6,'48a186e7215ddd53e7523abc58270982b8d035180911d32d8c10f279851d2c96','2026-05-23 10:30:31','2026-05-23 10:30:31'),(350,6,'819c027f6abf3e418482ccf91fdc1a9ee48a0be7994ba89f05edda09b23964c2','2026-05-24 00:44:03','2026-05-24 00:44:03'),(351,6,'d3a88d22c6d9abe849a2ca1811075c9df10665ad1fe1fbda8fba5a4872069357','2026-05-24 11:01:25','2026-05-24 11:01:25'),(352,6,'8973a8cce78652719c40c15504e78939dd569e1cbd9c25d594253b62a8f8f849','2026-05-24 11:55:27','2026-05-24 11:55:27'),(353,6,'ccf17c6175e5967e878a666abad76e4b4b2a2f5344d307a30e1bb4cdfbc851b0','2026-05-25 04:31:20','2026-05-25 04:31:20'),(354,6,'8387950f20338bd96ed4ead502ec2a6d07982b38fd31693a50a6ea1760af1137','2026-05-26 07:03:34','2026-05-26 07:03:34'),(355,6,'01999db614a400c1c2a28d26c07478678c8a4041a6db7ff9ea23b6ba132c9b9b','2026-05-26 09:30:38','2026-05-26 09:30:38'),(356,6,'92e936840e93212fbc80c63def5d7faaa1376ddd0bf4b2a18aa18a5eea8cb84d','2026-05-26 13:07:31','2026-05-26 13:07:31'),(357,6,'f552a4c730697b9790f427acf735447deebbe1f2e93d23ee38ea037d2c38296d','2026-05-26 13:47:15','2026-05-26 13:47:15'),(358,6,'2e4de5677218e3d8ffdcbaeefa7a969c0d20c456c7137208a43e60c20a8acec5','2026-05-26 13:47:39','2026-05-26 13:47:39'),(359,6,'ac47a928a84d753478a5ac168cd7c46da5dd49b4e46cfb5ec151426609831015','2026-05-26 13:48:29','2026-05-26 13:48:29'),(360,6,'e941e03bec8cbd822dba71ae8605a8e03b47b2c7855c57b6e5efa525b11a06e2','2026-05-27 05:11:23','2026-05-27 05:11:23'),(361,6,'b51249ed252df6aadda0f2dffa69ec5c65ce32d778213ffcddfa291cbc3c2725','2026-05-27 07:12:59','2026-05-27 07:12:59'),(362,6,'67431b0c720e98bbeb870f0adc27a2628690ce4dd1097444f5607a14037177a0','2026-05-27 11:33:05','2026-05-27 11:33:05'),(363,6,'17052a80ba37affe82891f3562bd735bc48a7d838589137d0a86d32adcc7908d','2026-05-27 13:33:46','2026-05-27 13:33:46'),(364,6,'732f004ce3529772b52425dedc484b72ca31b30addf813c7c4273af580cbf094','2026-05-28 04:16:00','2026-05-28 04:16:00'),(365,6,'00a65c4ddf228b700626912f0e349efedde0ba866e7a4d72953f2823a2d7c0db','2026-05-28 12:09:08','2026-05-28 12:09:08'),(366,6,'957822a4b1679ca56c17a7b132f5c6263db2cbb26d24cdc44d6fb94ac33a5b51','2026-05-28 23:55:33','2026-05-28 23:55:33'),(367,6,'89fac7282f46b3128407100034a6e197dfdbd1cca138f82712aba42261b576e3','2026-05-29 00:30:53','2026-05-29 00:30:53'),(368,6,'b45c2320c623dd9984c32a4bebca0786bfe3a32c6312e5f37cf468007976e784','2026-05-29 11:34:24','2026-05-29 11:34:24'),(369,6,'b6fedde180eccc59fe84b88d94d1e004ea7324643d7b0e5206139a8471369562','2026-05-29 12:25:36','2026-05-29 12:25:36'),(370,6,'d000c842e1d45f6b5abb83b9df41a4ed4eb6bdda87180c62dc7d0a83bf95ac45','2026-05-30 13:44:38','2026-05-30 13:44:38'),(371,6,'971d5506597ecc65d590aded3ae2cc400926f267c47c14b453a80f07f19a94e7','2026-06-04 05:10:57','2026-06-04 05:10:57'),(372,6,'792abaccaf17d314416c7a46f36c789e99a2dec262f3e94103690c34cbe5b3a7','2026-06-04 12:15:30','2026-06-04 12:15:30'),(373,6,'ac7085048a8be390803086abe1892301c4612ad2f26ae4418b598c9bf50a5d5c','2026-06-04 15:23:05','2026-06-04 15:23:05'),(374,6,'bffca406079d0dd03e27b1a2e9031c3407f7185f1c06a56a65b816ff10580a7f','2026-06-04 22:53:21','2026-06-04 22:53:21'),(375,6,'ccd1947b7c386fd526042780ef1dc18f8b094a04ec4c0d486713618de36d0ffe','2026-06-05 22:48:47','2026-06-05 22:48:47'),(376,11,'51c7aae9a8df5629de2d694ff48553b8c8fc1669125fad1adb6f6591cecd62b4','2026-06-05 22:49:36','2026-06-05 22:49:36'),(377,6,'7dbf5f93163f85c18c2eed407c481152ed559c91e25c09b65301bf62f3ffe697','2026-06-05 22:50:14','2026-06-05 22:50:14'),(378,6,'6c0d2a9c1338c3f3833dfb2c489516aa34e44e2ec8720ce857bb071d78d683c1','2026-06-05 22:50:26','2026-06-05 22:50:26'),(379,6,'3772d063b74e408e661590e79763282121803c47f14135aafd63119910f9d6f2','2026-06-05 23:17:19','2026-06-05 23:17:19'),(380,6,'533add1ed6f3f0f4b43b1a49e496ab8ff0244ab773587fc1e25c97a8bd1338a0','2026-06-05 23:40:24','2026-06-05 23:40:24'),(381,6,'77dc6e18e9385ddbdea6ec8b9730c36b8ebfc81ab17677f1ac0c58aee2da6787','2026-06-05 23:43:09','2026-06-05 23:43:09'),(382,6,'24e30356292f06a94c8443e69daca2d94d109200411a23b12b908efd792766fb','2026-06-05 23:43:37','2026-06-05 23:43:37'),(383,6,'aa2a7e3ee32ff1acdb247c9da11ff9f9a7b4c51c9b4c497b03a329493552771b','2026-06-06 16:15:06','2026-06-06 16:15:06'),(384,6,'015c04f3937b34702b41c49b58b45320eec1570aa04a433e6e6112570edf9d3b','2026-06-06 16:22:44','2026-06-06 16:22:44'),(385,6,'14dec5e7121520ea5c5da5bd86019db568ae4b52d394f98f06dca75832be5f13','2026-06-06 16:23:58','2026-06-06 16:23:58'),(386,6,'b964bc0e0bbdc48239591078887f969890fadaceb4bbaae03ab6a86469b73425','2026-06-06 16:48:20','2026-06-06 16:48:20'),(387,6,'a6359d50cf5805b4edcb76f37e32183c27d9203ed14bf62006f7cbaf1653d590','2026-06-06 16:48:28','2026-06-06 16:48:28'),(388,6,'dbe27614aadc46021d0c3f7dac8a4ac376b524f81aedf9b0324f0a1213b744aa','2026-06-08 22:36:38','2026-06-08 22:36:38'),(389,6,'59c7ff914eab5e2e377e04ae0d00b285d3f567f47bac2dd4ed1b32a51281d625','2026-06-10 06:37:02','2026-06-10 06:37:02'),(390,6,'59c7ff914eab5e2e377e04ae0d00b285d3f567f47bac2dd4ed1b32a51281d625','2026-06-10 06:37:02','2026-06-10 06:37:02'),(391,6,'6876df55c3f413e7abde8bedca0495d07991e6db116039e636b5a7bb5e8f4858','2026-06-11 08:40:49','2026-06-11 08:40:49'),(392,6,'6ef467d44c2f89dd906fd30bdd8a141dcc749ea45deea0f16b173e288e28f278','2026-06-11 13:13:14','2026-06-11 13:13:14'),(393,6,'d56081d4e62427504c2cd40f1bb52f6276268fb33dc6acd489e4a9e692e217aa','2026-06-12 01:44:50','2026-06-12 01:44:50'),(394,6,'57edc7e3ba8f746b42880f00814230eeeea4d8505a559253e304b9931b899ec5','2026-06-12 07:44:08','2026-06-12 07:44:08'),(395,6,'a9c35b515739c87d2a8c1be3eb48d03a097dde0188650916c1516a12ad0daf92','2026-06-12 09:44:22','2026-06-12 09:44:22');
/*!40000 ALTER TABLE `recruit_refresh_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_activity`
--

DROP TABLE IF EXISTS `recruiter_activity`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_activity` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruit_id` int NOT NULL,
  `action` enum('click','job_post','ai_match','shortlist','auto_shortlist') DEFAULT NULL,
  `reference_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=201 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_activity`
--

LOCK TABLES `recruiter_activity` WRITE;
/*!40000 ALTER TABLE `recruiter_activity` DISABLE KEYS */;
INSERT INTO `recruiter_activity` VALUES (1,3,'job_post',3,'2026-02-13 23:10:12'),(2,3,'job_post',4,'2026-02-13 23:12:16'),(3,3,'job_post',5,'2026-02-13 23:15:00'),(4,3,'job_post',6,'2026-02-13 23:18:19'),(5,3,'job_post',7,'2026-02-13 23:22:43'),(6,3,'job_post',8,'2026-02-13 23:22:51'),(7,3,'job_post',9,'2026-02-13 23:23:07'),(8,3,'job_post',10,'2026-02-13 23:23:26'),(9,3,'job_post',11,'2026-02-13 23:23:32'),(10,3,'job_post',12,'2026-02-13 23:23:37'),(11,6,'auto_shortlist',8,'2026-03-17 14:03:36'),(12,6,'auto_shortlist',7,'2026-03-17 14:03:36'),(13,6,'auto_shortlist',8,'2026-03-17 14:04:08'),(14,6,'auto_shortlist',7,'2026-03-17 14:04:08'),(15,6,'auto_shortlist',7,'2026-03-17 14:07:12'),(16,6,'auto_shortlist',8,'2026-03-17 14:07:12'),(17,6,'auto_shortlist',8,'2026-03-17 14:07:47'),(18,6,'auto_shortlist',7,'2026-03-17 14:07:47'),(19,6,'auto_shortlist',7,'2026-03-17 14:11:41'),(20,6,'auto_shortlist',8,'2026-03-17 14:11:41'),(21,6,'auto_shortlist',7,'2026-03-17 14:13:49'),(22,6,'auto_shortlist',8,'2026-03-17 14:13:49'),(23,6,'auto_shortlist',8,'2026-03-17 14:14:26'),(24,6,'auto_shortlist',7,'2026-03-17 14:14:26'),(25,6,'auto_shortlist',7,'2026-03-17 14:14:41'),(26,6,'auto_shortlist',8,'2026-03-17 14:14:41'),(27,6,'auto_shortlist',7,'2026-03-17 14:16:02'),(28,6,'auto_shortlist',8,'2026-03-17 14:16:02'),(29,6,'auto_shortlist',8,'2026-03-17 14:17:50'),(30,6,'auto_shortlist',7,'2026-03-17 14:17:50'),(31,6,'auto_shortlist',7,'2026-03-17 14:19:11'),(32,6,'auto_shortlist',8,'2026-03-17 14:19:11'),(33,6,'auto_shortlist',7,'2026-03-17 14:20:32'),(34,6,'auto_shortlist',8,'2026-03-17 14:20:32'),(35,6,'auto_shortlist',7,'2026-03-17 14:21:18'),(36,6,'auto_shortlist',8,'2026-03-17 14:21:19'),(37,6,'auto_shortlist',8,'2026-03-17 14:21:47'),(38,6,'auto_shortlist',7,'2026-03-17 14:21:47'),(39,6,'auto_shortlist',8,'2026-03-17 14:22:36'),(40,6,'auto_shortlist',7,'2026-03-17 14:22:36'),(41,6,'auto_shortlist',8,'2026-03-17 14:25:39'),(42,6,'auto_shortlist',7,'2026-03-17 14:25:39'),(43,6,'auto_shortlist',8,'2026-03-17 14:25:47'),(44,6,'auto_shortlist',7,'2026-03-17 14:25:47'),(45,6,'auto_shortlist',7,'2026-03-17 14:26:57'),(46,6,'auto_shortlist',8,'2026-03-17 14:26:57'),(47,6,'auto_shortlist',7,'2026-03-17 14:28:57'),(48,6,'auto_shortlist',8,'2026-03-17 14:28:57'),(49,6,'auto_shortlist',7,'2026-03-17 14:52:30'),(50,6,'auto_shortlist',8,'2026-03-17 14:52:30'),(51,6,'auto_shortlist',7,'2026-03-17 14:52:40'),(52,6,'auto_shortlist',8,'2026-03-17 14:52:40'),(53,6,'auto_shortlist',7,'2026-03-17 14:53:15'),(54,6,'auto_shortlist',8,'2026-03-17 14:53:15'),(55,6,'auto_shortlist',7,'2026-03-18 00:38:02'),(56,6,'auto_shortlist',8,'2026-03-18 00:38:02'),(57,6,'auto_shortlist',7,'2026-03-18 00:52:55'),(58,6,'auto_shortlist',8,'2026-03-18 00:52:55'),(59,6,'auto_shortlist',7,'2026-03-18 12:30:13'),(60,6,'auto_shortlist',8,'2026-03-18 12:30:13'),(61,6,'auto_shortlist',7,'2026-03-18 12:40:17'),(62,6,'auto_shortlist',8,'2026-03-18 12:40:17'),(63,6,'auto_shortlist',7,'2026-03-18 12:49:31'),(64,6,'auto_shortlist',8,'2026-03-18 12:49:31'),(65,6,'auto_shortlist',7,'2026-03-18 12:49:42'),(66,6,'auto_shortlist',8,'2026-03-18 12:49:42'),(67,6,'auto_shortlist',8,'2026-03-19 00:54:04'),(68,6,'auto_shortlist',7,'2026-03-19 00:54:04'),(69,6,'auto_shortlist',8,'2026-03-19 00:54:33'),(70,6,'auto_shortlist',7,'2026-03-19 00:54:33'),(71,6,'auto_shortlist',8,'2026-03-19 02:51:34'),(72,6,'auto_shortlist',7,'2026-03-19 02:51:34'),(73,6,'auto_shortlist',7,'2026-03-19 02:52:52'),(74,6,'auto_shortlist',8,'2026-03-19 02:52:52'),(75,6,'auto_shortlist',7,'2026-03-19 03:01:17'),(76,6,'auto_shortlist',8,'2026-03-19 03:01:17'),(77,6,'auto_shortlist',7,'2026-03-19 03:02:40'),(78,6,'auto_shortlist',8,'2026-03-19 03:02:40'),(79,6,'auto_shortlist',7,'2026-03-19 03:10:08'),(80,6,'auto_shortlist',8,'2026-03-19 03:10:08'),(81,6,'auto_shortlist',7,'2026-03-19 03:17:22'),(82,6,'auto_shortlist',8,'2026-03-19 03:17:22'),(83,6,'auto_shortlist',7,'2026-03-19 03:18:14'),(84,6,'auto_shortlist',8,'2026-03-19 03:18:14'),(85,6,'auto_shortlist',7,'2026-03-19 03:22:42'),(86,6,'auto_shortlist',8,'2026-03-19 03:22:42'),(87,6,'auto_shortlist',8,'2026-03-19 03:28:01'),(88,6,'auto_shortlist',7,'2026-03-19 03:28:01'),(89,6,'auto_shortlist',7,'2026-03-19 03:28:20'),(90,6,'auto_shortlist',8,'2026-03-19 03:28:20'),(91,6,'auto_shortlist',7,'2026-03-19 03:39:21'),(92,6,'auto_shortlist',8,'2026-03-19 03:39:21'),(93,6,'auto_shortlist',8,'2026-03-19 03:43:19'),(94,6,'auto_shortlist',7,'2026-03-19 03:43:19'),(95,6,'auto_shortlist',8,'2026-03-19 03:44:09'),(96,6,'auto_shortlist',7,'2026-03-19 03:44:09'),(97,6,'auto_shortlist',7,'2026-03-19 03:45:06'),(98,6,'auto_shortlist',8,'2026-03-19 03:45:06'),(99,6,'auto_shortlist',7,'2026-03-19 09:24:23'),(100,6,'auto_shortlist',8,'2026-03-19 09:24:23'),(101,6,'auto_shortlist',8,'2026-03-19 09:26:31'),(102,6,'auto_shortlist',7,'2026-03-19 09:26:31'),(103,6,'auto_shortlist',8,'2026-03-19 09:26:56'),(104,6,'auto_shortlist',7,'2026-03-19 09:26:56'),(105,6,'auto_shortlist',7,'2026-03-19 09:27:08'),(106,6,'auto_shortlist',8,'2026-03-19 09:27:08'),(107,6,'auto_shortlist',7,'2026-03-19 09:37:02'),(108,6,'auto_shortlist',8,'2026-03-19 09:37:02'),(109,6,'auto_shortlist',7,'2026-03-19 09:37:47'),(110,6,'auto_shortlist',8,'2026-03-19 09:37:47'),(111,6,'auto_shortlist',7,'2026-03-19 09:46:05'),(112,6,'auto_shortlist',8,'2026-03-19 09:46:05'),(113,6,'auto_shortlist',7,'2026-03-19 09:48:01'),(114,6,'auto_shortlist',8,'2026-03-19 09:48:01'),(115,6,'auto_shortlist',7,'2026-03-19 09:51:13'),(116,6,'auto_shortlist',8,'2026-03-19 09:51:13'),(117,6,'auto_shortlist',8,'2026-03-19 09:53:14'),(118,6,'auto_shortlist',7,'2026-03-19 09:53:14'),(119,6,'auto_shortlist',8,'2026-03-19 09:54:11'),(120,6,'auto_shortlist',7,'2026-03-19 09:54:11'),(121,6,'auto_shortlist',7,'2026-03-19 09:56:11'),(122,6,'auto_shortlist',8,'2026-03-19 09:56:11'),(123,6,'auto_shortlist',7,'2026-03-19 09:56:34'),(124,6,'auto_shortlist',8,'2026-03-19 09:56:34'),(125,6,'auto_shortlist',8,'2026-03-19 09:56:55'),(126,6,'auto_shortlist',7,'2026-03-19 09:56:55'),(127,6,'auto_shortlist',8,'2026-03-19 09:57:05'),(128,6,'auto_shortlist',7,'2026-03-19 09:57:05'),(129,6,'auto_shortlist',7,'2026-03-19 09:57:48'),(130,6,'auto_shortlist',8,'2026-03-19 09:57:48'),(131,6,'auto_shortlist',7,'2026-03-19 09:58:02'),(132,6,'auto_shortlist',8,'2026-03-19 09:58:02'),(133,6,'auto_shortlist',7,'2026-03-19 09:58:23'),(134,6,'auto_shortlist',8,'2026-03-19 09:58:23'),(135,6,'auto_shortlist',7,'2026-03-19 10:04:30'),(136,6,'auto_shortlist',8,'2026-03-19 10:04:30'),(137,6,'auto_shortlist',7,'2026-03-19 10:10:12'),(138,6,'auto_shortlist',8,'2026-03-19 10:10:12'),(139,6,'auto_shortlist',8,'2026-03-19 10:11:09'),(140,6,'auto_shortlist',7,'2026-03-19 10:11:09'),(141,6,'auto_shortlist',8,'2026-03-19 10:11:50'),(142,6,'auto_shortlist',7,'2026-03-19 10:11:50'),(143,6,'auto_shortlist',7,'2026-03-19 10:20:54'),(144,6,'auto_shortlist',8,'2026-03-19 10:20:54'),(145,6,'auto_shortlist',7,'2026-03-19 11:06:16'),(146,6,'auto_shortlist',8,'2026-03-19 11:06:17'),(147,6,'auto_shortlist',7,'2026-03-19 11:07:11'),(148,6,'auto_shortlist',8,'2026-03-19 11:07:11'),(149,6,'auto_shortlist',7,'2026-03-19 11:07:56'),(150,6,'auto_shortlist',8,'2026-03-19 11:07:56'),(151,6,'auto_shortlist',8,'2026-03-19 11:08:25'),(152,6,'auto_shortlist',7,'2026-03-19 11:08:26'),(153,6,'auto_shortlist',7,'2026-03-19 11:09:43'),(154,6,'auto_shortlist',8,'2026-03-19 11:09:43'),(155,6,'auto_shortlist',7,'2026-03-19 11:40:24'),(156,6,'auto_shortlist',8,'2026-03-19 11:40:24'),(157,6,'auto_shortlist',8,'2026-03-19 11:40:39'),(158,6,'auto_shortlist',7,'2026-03-19 11:40:39'),(159,6,'auto_shortlist',7,'2026-03-19 11:40:50'),(160,6,'auto_shortlist',8,'2026-03-19 11:40:51'),(161,6,'auto_shortlist',8,'2026-03-19 12:24:26'),(162,6,'auto_shortlist',7,'2026-03-19 12:24:27'),(163,6,'auto_shortlist',8,'2026-03-19 12:25:57'),(164,6,'auto_shortlist',7,'2026-03-19 12:25:58'),(165,6,'auto_shortlist',8,'2026-03-19 12:43:50'),(166,6,'auto_shortlist',7,'2026-03-19 12:43:51'),(167,6,'auto_shortlist',8,'2026-03-19 14:43:10'),(168,6,'auto_shortlist',7,'2026-03-19 14:43:10'),(169,6,'auto_shortlist',8,'2026-03-19 14:43:11'),(170,6,'auto_shortlist',7,'2026-03-19 14:43:12'),(171,6,'auto_shortlist',8,'2026-03-19 14:43:47'),(172,6,'auto_shortlist',7,'2026-03-19 14:43:47'),(173,6,'auto_shortlist',8,'2026-03-19 14:49:01'),(174,6,'auto_shortlist',7,'2026-03-19 14:49:01'),(175,6,'auto_shortlist',8,'2026-03-19 14:49:02'),(176,6,'auto_shortlist',7,'2026-03-19 14:49:02'),(177,6,'auto_shortlist',8,'2026-03-19 14:51:51'),(178,6,'auto_shortlist',7,'2026-03-19 14:51:51'),(179,6,'auto_shortlist',8,'2026-03-19 23:43:42'),(180,6,'auto_shortlist',7,'2026-03-19 23:43:42'),(181,6,'auto_shortlist',8,'2026-03-19 23:49:45'),(182,6,'auto_shortlist',7,'2026-03-19 23:49:45'),(183,6,'auto_shortlist',7,'2026-03-19 23:52:34'),(184,6,'auto_shortlist',8,'2026-03-19 23:52:35'),(185,6,'auto_shortlist',8,'2026-03-19 23:53:33'),(186,6,'auto_shortlist',7,'2026-03-19 23:53:33'),(187,6,'auto_shortlist',8,'2026-03-19 23:55:27'),(188,6,'auto_shortlist',7,'2026-03-19 23:55:27'),(189,6,'auto_shortlist',8,'2026-03-20 00:04:21'),(190,6,'auto_shortlist',7,'2026-03-20 00:04:21'),(191,6,'auto_shortlist',8,'2026-03-20 00:12:14'),(192,6,'auto_shortlist',7,'2026-03-20 00:12:14'),(193,6,'auto_shortlist',8,'2026-03-20 00:13:31'),(194,6,'auto_shortlist',8,'2026-03-20 00:17:03'),(195,6,'auto_shortlist',7,'2026-03-20 00:17:04'),(196,6,'auto_shortlist',8,'2026-03-20 00:18:13'),(197,6,'auto_shortlist',7,'2026-03-20 00:18:13'),(198,6,'job_post',15,'2026-04-25 00:58:49'),(199,6,'job_post',16,'2026-05-27 13:51:45'),(200,6,'job_post',17,'2026-05-28 04:16:25');
/*!40000 ALTER TABLE `recruiter_activity` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_complaints`
--

DROP TABLE IF EXISTS `recruiter_complaints`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_complaints` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `candidate_id` int NOT NULL,
  `complaint_type` varchar(100) DEFAULT NULL,
  `complaint_message` text,
  `status` varchar(50) DEFAULT 'open',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_complaints`
--

LOCK TABLES `recruiter_complaints` WRITE;
/*!40000 ALTER TABLE `recruiter_complaints` DISABLE KEYS */;
/*!40000 ALTER TABLE `recruiter_complaints` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_feedback`
--

DROP TABLE IF EXISTS `recruiter_feedback`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_feedback` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int DEFAULT NULL,
  `candidate_id` int DEFAULT NULL,
  `action_type` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `source` varchar(20) DEFAULT 'manual',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_feedback`
--

LOCK TABLES `recruiter_feedback` WRITE;
/*!40000 ALTER TABLE `recruiter_feedback` DISABLE KEYS */;
/*!40000 ALTER TABLE `recruiter_feedback` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_invoices`
--

DROP TABLE IF EXISTS `recruiter_invoices`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_invoices` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int DEFAULT NULL,
  `invoice_no` varchar(100) DEFAULT NULL,
  `plan_name` varchar(100) DEFAULT NULL,
  `credits` int DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `invoice_file` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_invoices`
--

LOCK TABLES `recruiter_invoices` WRITE;
/*!40000 ALTER TABLE `recruiter_invoices` DISABLE KEYS */;
/*!40000 ALTER TABLE `recruiter_invoices` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_plan_usage`
--

DROP TABLE IF EXISTS `recruiter_plan_usage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_plan_usage` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruit_id` int NOT NULL,
  `com_id` int DEFAULT NULL,
  `plan_id` int NOT NULL,
  `resume_views_used` int DEFAULT '0',
  `resume_downloads_used` int DEFAULT '0',
  `job_posts_used` int DEFAULT '0',
  `ai_matches_used` int DEFAULT '0',
  `shortlist_used` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `auto_shortlist_used` int DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_recruit_plan` (`recruit_id`,`plan_id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_plan_usage`
--

LOCK TABLES `recruiter_plan_usage` WRITE;
/*!40000 ALTER TABLE `recruiter_plan_usage` DISABLE KEYS */;
INSERT INTO `recruiter_plan_usage` VALUES (1,3,6,1,0,0,10,12,0,'2026-02-13 23:10:12','2026-03-13 13:17:26',1),(16,0,0,0,0,0,3,0,0,'2026-04-25 00:58:49','2026-05-28 04:16:25',0);
/*!40000 ALTER TABLE `recruiter_plan_usage` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_plans`
--

DROP TABLE IF EXISTS `recruiter_plans`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_plans` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruit_id` int NOT NULL,
  `plan_id` int NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `recruit_id` (`recruit_id`),
  KEY `plan_id` (`plan_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_plans`
--

LOCK TABLES `recruiter_plans` WRITE;
/*!40000 ALTER TABLE `recruiter_plans` DISABLE KEYS */;
/*!40000 ALTER TABLE `recruiter_plans` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_searches`
--

DROP TABLE IF EXISTS `recruiter_searches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_searches` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `recruiter_id` bigint NOT NULL,
  `search_text` longtext,
  `normalized_keyword` varchar(255) DEFAULT NULL,
  `exp_year` int DEFAULT NULL,
  `notice_days` int DEFAULT NULL,
  `max_salary` bigint DEFAULT NULL,
  `total_scanned` int DEFAULT '0',
  `total_shortlisted` int DEFAULT '0',
  `total_suggested` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_recruiter` (`recruiter_id`),
  KEY `idx_created` (`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_searches`
--

LOCK TABLES `recruiter_searches` WRITE;
/*!40000 ALTER TABLE `recruiter_searches` DISABLE KEYS */;
INSERT INTO `recruiter_searches` VALUES (1,6,'Angular developer with MySQL and REST API, 3–5 years','',0,NULL,NULL,1,1,0,'2026-05-29 13:00:28'),(2,6,'Angular developer with MySQL and REST API, 3–5 years','',0,NULL,NULL,1,1,0,'2026-05-30 14:03:14');
/*!40000 ALTER TABLE `recruiter_searches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_seat_credits`
--

DROP TABLE IF EXISTS `recruiter_seat_credits`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_seat_credits` (
  `id` int NOT NULL AUTO_INCREMENT,
  `com_id` int NOT NULL,
  `seats_purchased` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_seat_credits`
--

LOCK TABLES `recruiter_seat_credits` WRITE;
/*!40000 ALTER TABLE `recruiter_seat_credits` DISABLE KEYS */;
/*!40000 ALTER TABLE `recruiter_seat_credits` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_settings`
--

DROP TABLE IF EXISTS `recruiter_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_settings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `ats_score_threshold` int NOT NULL DEFAULT '40',
  `ai_score_threshold` decimal(4,2) NOT NULL DEFAULT '0.25',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `recruiter_id` (`recruiter_id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_settings`
--

LOCK TABLES `recruiter_settings` WRITE;
/*!40000 ALTER TABLE `recruiter_settings` DISABLE KEYS */;
INSERT INTO `recruiter_settings` VALUES (8,3,25,0.02,'2026-02-18 04:25:26','2026-03-22 23:50:18'),(9,4,30,0.20,'2026-03-29 16:00:33','2026-03-29 16:00:33');
/*!40000 ALTER TABLE `recruiter_settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_trust_score`
--

DROP TABLE IF EXISTS `recruiter_trust_score`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_trust_score` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `corporate_email_score` int DEFAULT '0',
  `fake_email_score` int DEFAULT '0',
  `website_score` int DEFAULT '0',
  `jd_quality_score` int DEFAULT '0',
  `trust_score` int DEFAULT '50',
  `trust_status` varchar(50) DEFAULT NULL,
  `risk_flags` text,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `complaint_score` int DEFAULT '0',
  `conversion_score` int DEFAULT '0',
  `posting_behavior_score` int DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `recruiter_id` (`recruiter_id`),
  UNIQUE KEY `unique_recruiter_id` (`recruiter_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_trust_score`
--

LOCK TABLES `recruiter_trust_score` WRITE;
/*!40000 ALTER TABLE `recruiter_trust_score` DISABLE KEYS */;
INSERT INTO `recruiter_trust_score` VALUES (1,6,25,0,5,25,100,'verified_recruiter','[]','2026-05-28 09:46:25',0,0,0);
/*!40000 ALTER TABLE `recruiter_trust_score` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_usage`
--

DROP TABLE IF EXISTS `recruiter_usage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_usage` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `month` int NOT NULL,
  `year` int NOT NULL,
  `searches_used` int DEFAULT '0',
  `views_used` int DEFAULT '0',
  `downloads_used` int DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `com_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_recruiter_month` (`recruiter_id`,`month`,`year`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_usage`
--

LOCK TABLES `recruiter_usage` WRITE;
/*!40000 ALTER TABLE `recruiter_usage` DISABLE KEYS */;
INSERT INTO `recruiter_usage` VALUES (1,3,2,2026,14,0,0,'2026-02-13 04:42:15','2026-02-15 01:06:15',NULL);
/*!40000 ALTER TABLE `recruiter_usage` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_wallet`
--

DROP TABLE IF EXISTS `recruiter_wallet`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_wallet` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `points` int DEFAULT '0',
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `com_id` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_wallet`
--

LOCK TABLES `recruiter_wallet` WRITE;
/*!40000 ALTER TABLE `recruiter_wallet` DISABLE KEYS */;
/*!40000 ALTER TABLE `recruiter_wallet` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recruiter_wallet_transactions`
--

DROP TABLE IF EXISTS `recruiter_wallet_transactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recruiter_wallet_transactions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `action_type` varchar(50) NOT NULL,
  `points_used` int NOT NULL,
  `reference_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `recruiter_id` (`recruiter_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recruiter_wallet_transactions`
--

LOCK TABLES `recruiter_wallet_transactions` WRITE;
/*!40000 ALTER TABLE `recruiter_wallet_transactions` DISABLE KEYS */;
/*!40000 ALTER TABLE `recruiter_wallet_transactions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resume_activity`
--

DROP TABLE IF EXISTS `resume_activity`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resume_activity` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `com_id` int DEFAULT NULL,
  `candidate_id` int NOT NULL,
  `action` enum('view','download') NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `download_count` int DEFAULT '1',
  `view_count` int DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_resume` (`recruiter_id`,`candidate_id`,`action`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resume_activity`
--

LOCK TABLES `resume_activity` WRITE;
/*!40000 ALTER TABLE `resume_activity` DISABLE KEYS */;
INSERT INTO `resume_activity` VALUES (1,6,6,8,'view','2026-04-10 13:07:41',1,0),(2,6,6,8,'download','2026-04-10 13:07:43',2,0),(8,6,6,7,'view','2026-04-10 13:21:38',1,1);
/*!40000 ALTER TABLE `resume_activity` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resume_views`
--

DROP TABLE IF EXISTS `resume_views`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resume_views` (
  `id` int NOT NULL AUTO_INCREMENT,
  `com_id` int DEFAULT NULL,
  `user_id` int DEFAULT NULL,
  `candidate_id` int DEFAULT NULL,
  `viewed_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resume_views`
--

LOCK TABLES `resume_views` WRITE;
/*!40000 ALTER TABLE `resume_views` DISABLE KEYS */;
/*!40000 ALTER TABLE `resume_views` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resumes`
--

DROP TABLE IF EXISTS `resumes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resumes` (
  `resume_id` int NOT NULL AUTO_INCREMENT,
  `users_id` int NOT NULL,
  `resume_text` longtext NOT NULL,
  `embedding` longtext,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `searchable_text` longtext,
  `resume_hash` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`resume_id`),
  UNIQUE KEY `uniq_user_resume` (`users_id`),
  UNIQUE KEY `uniq_resume_user` (`users_id`),
  KEY `idx_resume_user` (`users_id`),
  KEY `idx_resume_users` (`users_id`),
  FULLTEXT KEY `ft_resume_text` (`resume_text`),
  FULLTEXT KEY `ft_searchable_text` (`searchable_text`),
  FULLTEXT KEY `resume_text` (`resume_text`),
  CONSTRAINT `fk_resumes_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resumes`
--

LOCK TABLES `resumes` WRITE;
/*!40000 ALTER TABLE `resumes` DISABLE KEYS */;
INSERT INTO `resumes` VALUES (10,7,'\n\nbullibabu210@gmail.com         \nPhone: +91 9177065684 \nLinkedIn Profile                                                                                                                                                                                                          \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \nBullibabu Kandukuri  \nUX/UI Designer \nSummary \nPassionate and detail-oriented UX/UI Designer & Front-End \nDeveloper with a strong foundation in UI/UX principles, front-end \ndevelopment, and responsive design. Seeking to leverage \nexpertise in HTML5, CSS3, JavaScript, Bootstrap, and modern \ndesign tools like Figma, Adobe XD, and Framer to create \nvisually stunning and user-friendly websites. \n \nSkilled in developing dynamic and scalable web applications using \nAngular 12+, with hands-on experience integrating RESTful \nAPIs and working with MySQL databases. Dedicated to enhancing \ndigital experiences through innovative design, accessibility, \nand performance optimization, while bridging the gap between \ndesign and development for seamless user interaction. \n \n \n \nSkills \n Wireframing \n Responsive web design \n Angular Material design \n Bootstrap framework \n Figma software \n Design systems \n Web technologies: \nHTML5, CSS3, angular6+, \njQuery, bootstrap, \nReactJs \n Mobile app design \n Sketch software \n Version control \n Prototyping \n Web application \ndevelopment \n Cross-browser \ncompatibility \n Wireframe development \n Angular framework \n Figma design tools \n Team collaboration \n UI animation \n \n \n \n \nEducation \n2009 – 2013 \nBatchelor of Technology \nElectrical and Electronics \nEngineering \nKhader Memorial College of \nEngg &Tech, Devarakonda \n \n \n \nExperience \nUI/UX Designer  \nAsset Telematics Private Limited – Hyderabad | Nov 2021 – \nPresent \n \nWorked as a Frontend Developer with a strong focus on UI/UX \ndesign and frontend engineering. Involved in translating user \nrequirements into visually appealing and highly functional web \napplications using Angular, ReactJS, HTML5, CSS3, Bootstrap \n5, and Figma. Delivered consistent and responsive user \nexperiences through structured development, RESTful integration, \nand component-based architecture. \n \nKey Responsibilities: \n Collaborated with clients and project managers to gather and \ndefine UI/UX requirements for various web applications. \n Created wireframes and interactive prototypes using \nFigma, ensuring alignment with client expectations and \nbusiness goals. \n Transformed finalized designs into responsive applications \nusing Angular or ReactJS alongside HTML5, CSS3, Bootstrap 5, \nand Angular Material. \n Built reusable UI components in Angular using clean \narchitecture principles and modern coding practices. \n Developed Reactive Forms in Angular with custom form \nvalidation for enhanced user experience and data consistency. \n Integrated RESTful APIs to fetch and display backend data \ndynamically in the frontend UI. \n Delivered detailed design specifications and mockups for \nreview and approval by stakeholders. \n Maintained design and development consistency by \ncollaborating with fellow frontend developers and UI/UX teams. \n Continuously updated wireframes and UI components in \nresponse to client feedback and evolving requirements. \n Performed cross-browser and device testing to ensure \nconsistent design behaviour and functionality across platforms. \n \n \n \n\nWeb Developer \nThought Pulse Private Limited – Hyderabad | April 2020 – November 2021 \nAs a Web Developer, I was responsible for end-to-end website development, including gathering client \nrequirements, designing, coding, testing, and maintaining web applications. My work involved creating \nresponsive, functional, and visually appealing websites using technologies such as WordPress, HTML5, \nCSS3, JavaScript, jQuery, and Core PHP (CodeIgniter). \nKey Responsibilities: \n Collaborated with clients to gather and understand project requirements, translating them into \nclear technical specifications. \n Designed and developed responsive web pages using HTML5, CSS3, JavaScript, and jQuery. \n Developed custom themes and plugins for WordPress and WooCommerce platforms. \n Built and maintained dynamic web applications using PHP and MySQL. \n Integrated graphics and worked with UI/UX designers to ensure consistent branding and visual \nidentity. \n Conducted cross-browser and cross-platform testing to verify website functionality and \nperformance. \n Handled client change requests and implemented updates with minimal downtime. \n Maintained and updated websites regularly to guarantee optimal performance and security. \n Troubleshot technical issues and delivered prompt solutions to maintain seamless operations. \n \nWeb Designer \nSrijay Techinsights Pvt Ltd – Hyderabad | April 2018 – April 2020 \n \nWorked on responsive web design and frontend development using WordPress, Angular, HTML5, \nCSS3, Bootstrap 3, and JavaScript. Focused on converting Adobe XD and Photoshop designs into \nfunctional websites and customized WordPress themes. \nKey Responsibilities: \n Converted Adobe XD/Photoshop mockups into responsive WordPress themes and Angular \ncomponents. \n Customized WordPress themes and plugins to match client requirements. \n Built UI components and layouts using Angular and Bootstrap 3. \n Integrated RESTful APIs for dynamic content rendering. \n Ensured cross-browser compatibility and responsive behavior. \n Collaborated with designers and developers for consistent UI/UX delivery \n \nWeb Designer \nBhavya Web Technologies – Hyderabad | May 2015 – May 2018 \n \nStarted as a trainee and grew into a key contributor, working extensively on WordPress-based projects. \nSpecialized in designing and developing custom WordPress websites, including a major Comment \nManagement System project. Over the span of 3 years, successfully delivered 100+ WordPress \nwebsites for diverse clients. \nKey Responsibilities: \n Developed and customized 100+ responsive WordPress websites. \n Worked on a major Comment Management System project. \n Created custom themes and integrated plugins as per client needs. \n Ensured SEO-friendly, cross-browser compatible, and mobile-optimized designs. \nDisclaimer \nI hereby declare that the information given in this document is true to the best of my knowledge and \nbelief \n \nPlace:  Hyderabad \nDate:               (K.Bullibabu)                                                                                                                                               \n ','[0.0071568126,-0.008832075,0.015577413,-0.058410387,0.00013667869,-0.0026387183,0.017269492,-0.011776574,-0.010474709,0.00014739958,-0.03549659,-0.0024582893,-0.0015581287,0.051364202,0.1221975,0.009899465,-0.020502727,0.02972909,0.01142577,0.006976953,0.010197103,0.0048171254,0.0062983395,0.0010677903,-0.011862605,-0.012585143,0.016482737,-0.01569207,0.047751404,0.034347247,0.0017453097,0.0023657584,-0.015825946,0.01982671,0.016990256,-0.004044761,-0.0049788523,-0.010825968,-0.0038197727,0.013983775,0.0029395588,0.009022841,-0.008104989,-0.009673963,-0.015607561,0.0004876866,-0.022704227,0.015965212,0.010587567,0.030244082,-0.0008800608,0.013362262,0.0025159759,-0.17613913,0.022995442,0.0073545976,-0.017378267,-0.004652756,0.0007031011,-0.00751807,-0.00014808118,0.024544708,-0.021174517,-0.025556892,-0.014109531,-0.019328881,0.021715503,-0.007180685,-0.017678803,-0.017502768,-0.0035027799,0.00084766437,0.016343426,-0.028262375,-0.008489353,-0.016561188,0.023697833,-0.0069759586,-0.015540056,0.004662052,-0.012435001,-0.0019044313,-0.0062869024,-0.03000328,0.025736518,-0.013919151,-0.025133474,-0.0004120153,0.023689691,-0.0036725544,0.007738989,0.02170913,0.008600691,0.0046121483,-0.027610434,-0.020261802,-0.0020688097,0.004841841,0.010447628,-0.011956708,-0.018879393,-0.024826787,0.013283133,0.0088903345,-0.0045791864,0.019791864,-0.011003919,-0.006179897,-0.02276074,-0.010884938,-0.01023905,-0.003171118,0.00018158693,0.0066357693,0.013317402,-0.16143462,-0.000035103152,-0.031449154,0.012949546,-0.0067940587,-0.0069238325,-0.0033463247,-0.0036243044,-0.0065387534,0.0047149844,0.006396522,0.0009970709,-0.032140866,0.007485683,-0.008417414,-0.021831624,-0.020501822,0.02717253,-0.024085304,0.008855618,0.008441239,0.0067101694,-0.0018608894,0.0192209,0.01013988,0.010029167,-0.01051039,-0.010696557,0.020259747,-0.00499727,0.017601248,-0.0017305076,-0.0015995825,-0.029524093,-0.0075801634,0.0018477305,-0.011526461,-0.0028960507,0.0010006854,-0.0113922665,-0.041352216,0.0072167586,0.0115128625,-0.004895161,-0.00239105,-0.016124155,0.004153134,0.00929402,0.0021552327,-0.017729158,-0.0022888412,-0.031805117,0.0018122566,0.028099896,0.007299115,-0.0076305997,0.00843103,-0.0033244581,-0.008588513,-0.014433308,-0.021123262,0.018198546,0.022646978,-0.01004225,-0.0063032974,0.0050528604,-0.03136618,0.0046571693,-0.018766211,0.0049521998,0.0037893662,-0.029417824,0.01325388,0.023080809,0.0116262445,0.008782805,-0.030576544,-0.039380666,0.0100378515,-0.008573005,-0.039514866,0.0155577455,-0.010508291,0.0065567256,-0.011483019,0.017644152,0.0080136545,-0.019755231,0.004140098,-0.008537039,-0.00004081452,0.0034668806,-0.0029437803,0.012585685,0.016794415,-0.038111053,-0.0025062603,-0.00083292736,0.0015228251,-0.02653006,-0.014344553,-0.00088212464,-0.008067824,-0.022469286,-0.0023089706,0.009349001,-0.008810238,0.021287654,0.020435028,-0.020106727,0.0065101767,0.01849933,-0.0141934585,0.00050422683,-0.009423396,0.002691072,-0.0056931255,-0.0052628526,-0.008871577,0.019786445,0.0059826155,0.036546305,-0.0034308094,0.016851729,-0.0040455875,-0.004910403,0.011528975,-0.002278627,0.009786052,0.022838706,0.024368525,0.011689488,0.0018232885,-0.033378944,0.0021309082,-0.00928385,-0.034367006,-0.008753335,0.0053241043,0.018294666,-0.0113379285,0.01445266,0.010286502,-0.013527107,0.014358907,0.028770838,-0.011647624,-0.020725803,-0.02697874,0.0025650049,-0.024810897,-0.005594026,0.024755344,-0.00445788,-0.0016953273,-0.0010361365,0.013902195,0.0037065714,-0.022492217,-0.011190683,-0.0104192505,-0.05684089,-0.0027639668,-0.006261937,-0.02949424,-0.006315635,0.0013683559,0.00613056,-0.00352436,-0.0049493113,0.030673146,-0.008213112,-0.0145339705,-0.0021978822,-0.024280805,-0.009307308,-0.009890356,-0.024819292,0.01626111,-0.0038565602,-0.013179653,-0.02034015,-0.007255489,-0.00843009,-0.0067273634,0.01790886,0.029080447,0.023301888,0.020743545,0.014272399,0.011648639,-0.0077467975,0.060389668,-0.00020714356,0.012496769,0.0051935418,-0.020503545,-0.010029541,-0.011413051,-0.019006371,-0.01836749,0.027154386,0.016548505,0.017243035,-0.0103080105,0.010152249,-0.005460076,0.033135235,0.0048297313,-0.004875813,-0.023629121,-0.024715384,0.018958988,0.035659377,-0.021751355,0.014343201,0.009709073,0.00993212,-0.012917865,0.0040654647,0.011468417,0.048969265,0.0135249365,0.0027227998,0.02189397,-0.012936284,-0.037969127,0.032719437,-0.007373568,-0.028439512,-0.016938964,-0.01598463,-0.016705615,0.0018402013,-0.015172727,-0.036481757,0.018309733,-0.029266315,-0.013625263,-0.008557419,0.009445286,0.0070146755,0.021967953,0.027053745,0.03944243,0.0031887013,-0.007473209,-0.019953966,-0.019911561,-0.012497537,-0.01145538,0.007144214,-0.013235968,-0.008471077,0.019395513,-0.02078812,0.034397617,-0.00357103,0.012231659,-0.017538782,0.0021436738,-0.0049608983,0.00144846,-0.023786202,0.018215591,-0.01658585,0.0028442666,-0.006718113,0.00065671373,0.014173907,0.013153389,0.020920508,0.0097090695,0.013276661,0.0021846225,0.0033010296,0.00446774,-0.0030307511,0.0369777,-0.035889693,0.015279739,-0.008864249,-0.025429443,-0.019257724,0.0056127445,0.0036396098,0.021586554,-0.016059373,0.0029494902,0.007687896,0.01561191,0.031554647,0.008141666,-0.02086441,-0.0039330525,-0.0016233161,8.86009e-7,0.012742052,-0.003622567,-0.018052567,-0.009431141,-0.010415064,0.005760633,-0.01295766,-0.0074333902,0.00030943542,0.01583149,-0.013943951,-0.007387268,-0.025452422,0.029805675,-0.0073109176,0.0013536263,0.018932188,-0.006642794,-0.024663094,0.0031423797,0.013345449,-0.012355035,-0.0071507585,0.0044148145,-0.033257194,-0.013710546,-0.020235421,0.0034440483,0.009659292,-0.003970308,-0.016267823,-0.008329959,0.018383449,-0.0037486108,-0.019300636,-0.032517232,0.004689879,0.016924031,0.010320249,0.014881936,0.016372273,-0.016159033,0.03734666,0.023793027,-0.0013787756,0.01012385,-0.012583493,0.0042155255,0.023929123,0.0027548135,-0.009037593,0.0068151765,-0.0008659028,-0.00841859,0.021561353,-0.0040817275,-0.007758314,0.016807139,-0.01869104,0.018361174,0.008588291,-0.015955938,0.010327094,-0.014321886,0.0029010999,-0.02754376,-0.0053423964,0.022827549,0.007637923,0.009229174,-0.013186208,-0.022957332,-0.00036675576,0.0025850004,-0.0086814305,0.003377627,0.019607725,-0.0057636905,0.0085591925,0.025107518,-0.008944869,0.011666302,-0.020467646,-0.010811786,-0.0077011217,-0.0020556713,0.00030577465,-0.001997726,-0.019154474,-0.010939894,0.0075429613,0.003281424,0.001510043,-0.028185956,0.003056971,-0.013680273,0.006897602,0.013228914,-0.013264779,0.0069982386,0.039026704,-0.015455509,-0.024698531,-0.010404544,-0.019770807,-0.01844576,-0.01536311,-0.027273096,0.022433147,-0.013637768,-0.007301888,0.011034311,0.016349092,-0.034461442,0.0333902,-0.002433669,0.003349643,0.0014219158,-0.013468671,0.033186756,0.018979695,-0.010274267,-0.021156434,0.0023908773,0.012203664,0.016349807,0.010203704,0.02642881,0.0102869095,-0.004628994,-0.011675557,-0.023107354,0.0055377884,-0.05862235,-0.010964322,0.006931652,-0.027830152,-0.0033261087,0.038867697,0.011461276,-0.0077487673,0.008995413,-0.009981923,0.0024875698,-0.02412503,0.022392668,0.013923285,0.0003323241,0.013893812,0.024290266,0.025591973,0.009202066,-0.014778005,-0.009994362,-0.007612029,0.011729273,0.008537468,-0.019689381,0.0025224625,0.03022245,-0.020705368,0.013301996,0.0061440016,-0.024513947,0.003486279,0.0054164897,0.015325863,-0.002681316,-0.02633842,0.011210184,-0.0001620783,0.002146176,0.02544875,-0.0029568,-0.03362182,0.013730652,0.0025174,-0.019655738,0.00595871,0.026336843,0.0035200967,-0.0017712866,0.016027771,-0.029542807,-0.0036771975,-0.02222337,0.020992957,-0.00463904,-0.030452905,-0.015646746,-0.0073088245,0.013575615,0.0063414904,0.014348049,0.04157683,0.02722518,0.021679556,0.0025206297,0.007140516,-0.023260897,0.045835745,0.007038102,-0.0143035455,-0.0008903639,-0.0055327895,-0.036125578,0.017998863,-0.030321043,0.0086278515,-0.0192293,0.014846892,0.0046872357,-0.0033691127,-0.024660999,0.0023149839,-0.051844772,-0.010636464,-0.017136103,-0.0021593117,0.0071134083,-0.0164742,0.00018854822,0.029053882,0.0066500334,-0.016618388,-0.008451309,-0.038210843,0.0057817637,-0.007444921,0.002272268,-0.004413606,0.018058311,0.015636988,-0.009369361,0.0012221485,-0.032284297,0.03447288,-0.017351678,-0.0051052407,-0.0063457573,-0.008856833,0.0049799057,0.008250425,0.017631298,0.014130323,0.0132787125,-0.17524327,-0.008382413,0.020497713,-0.0019992448,0.0039164703,0.008981596,-0.006987268,0.009025219,0.014590112,0.013948722,0.009824226,-0.033471536,-0.037614472,0.0041886102,0.016074434,0.09765991,0.0074253245,-0.010476139,-0.0022090508,-0.010866042,-0.004548462,-0.04781672,0.0035452556,-0.024973148,0.021560082,-0.051270235,-0.005687278,-0.011227274,-0.03233491,0.012820467,0.023016533,-0.009456626,-0.027875613,0.0109715015,0.00941615,-0.015375765,0.007533434,-0.002494595,0.015336795,0.011183684,0.021223469,0.0023606266,-0.032289542,-0.014850215,-0.0056772213,-0.005451955,0.008551129,-0.025884192,-0.0096131945,-0.020946987,-0.027181584,-0.07779494,-0.0060343407,0.016088057,0.022870189,-0.0064395843,0.027567727,0.00016375523,-0.017209994,0.0064141955,0.017812306,-0.017833745,0.017759806,0.010285538,-0.0186484,-0.00092191534,0.017624727,0.013815115,-0.029786753,0.004485191,-0.0048010848,0.008952191,-0.01074426,0.011841414,-0.01661391,0.0056418367,0.005517158,0.005666319,0.013857648,0.010589426,-0.0175705,0.030639088,0.00240999,-0.028321188,-0.0063075563,0.0005877924,0.00545117,0.039471038,-0.004458949,0.026808254,-0.0015157168,-0.0025440287,-0.013415787,-0.0052290084,0.013203536,-0.006578416,0.0111722415,0.0016582939,-0.008845789,-0.008195435,0.009054803,-0.0095886355,-0.0014290432,-0.025273435,0.019752257,0.013111738,0.006130603,-0.022059113,0.016176661,0.016997563]','2026-01-15 17:17:21','2026-02-19 23:13:31',NULL,NULL),(11,8,'\n\nMahesh Peyyala \n+91 7013425702 \np.mahesh0296@gmail.com \n \n \nSummary of Experience \n Having 5.8+ Years of professional IT experience in application development life cycle \nwhich includes Requirement, Analysis, Design, Development implementation and testing\n Having good experience in developing web applications using Angular 10/11/12+, Node JS, \nGoogle Maps, Express.js, Typescript, MongoDB, Redis DB, HTML5, CSS, and Bootstrap\n Expertise in scripting languages like JavaScript and Typescript.\n Experience in developing web services, utilizing REST and Microservices Architecture\n Understanding of a variety of popular technologies in the space of IOT, including MQTT and\nKAFKA. \n Strong Experience and skills in geographic visualization, vehicle live tracking, using the\nGoogle Maps API \n Having experience in integrating third-party Api’s like Harman platform\n Worked on deployment of web applications using putty.\n Worked on Linux commands for Deploying web applications in putty server\n Working on Fleet Management System, Cab Dispatch System and Asset Management \nSystem products\n Worked with Git Lab, Tortoise SVN.\n \nProfessional Experience: \nNexgile Technology Pvt Ltd  : Nov-2019 to Apr-2021 \nAsset Telematics Pvt Ltd : May-2021 to till Date \n \nTechnical Skills: \nScripting Languages : JavaScript, TypeScript, CSS, Bootstrap, HTML, \nTechnologies : Angular 10/11/12+, Node JS, Express.js, Google Maps, \nDatabase : Mongo DB, Redis DB, MySQL \nWeb server : putty \nThird Party Tools  : Postman \nMessaging brokers   : MQTT Broker, Kafka \nOpen-Source Map API  : Google Maps \nIDE : Visual Studio Code \nRepository : GitLab, TortoiseSVN \n\nAchievements: \nReceived Award from Asset Telematics as THE GROWTH DRIVER in 2023. \n \nEducational Qualifications: \nBachelor of Technology, 2018. JNTU, Anantapur. \n \nWork Experience: \n \nProject #1 : Jio Humsafar \nOrganization  : Asset Telematics \nDuration  : May, 2021 to till Now \nRole  : Software Engineer \nTeam Size : 25 \nProducts Line : IoT based connected car and Cab Dispatch System. \nProgramming Languages and Technologies Used: \nHTML5, CSS3, Bootstrap, Angular6/10, Node JS, Google Maps, Typescript, Express.js, \njQuery, Java Script, MQTT, KAFKA \n \nDescription: \nThe product Vehicle Tracking System is designed to track the live and past data of the vehicles \nor people with enhanced latest features. GPS device which is placed in the vehicles in terms \nretrieves the data from satellite which connects frequently and pushes the data to our servers \nthrough GSM mobile towers with predefined protocols. Main features of this project are live \ntracking, truck booking and report system \nClients: Reliance Jio. \nRoles & Responsibilities: \n Involved in requirements gathering. \n Involved in client-side design and development. \n Implemented MQTT subscription and publish for showing live notifications. \n Implemented maps UI using Google Maps. \n Implemented video player kind of display in history tracking of the vehicle. \n Involved in issues resolution and bug fixing. \n Involved end to end in master and reports module. \n Build and deployment of angular application using putty. \n \nProject #2 : Oblications Portal \nOrganization : Nexgile Technology \n\nDuration : Nov-2019 to Apr-2021 \nRole : Software Engineer \nTeam Size : 5 \nProgramming Languages and Technologies Used: \nHTML5, CSS3, Bootstrap, Angular10, Typescript \nDescription : Oblications Portal is a web and mobile based application has been developing \nto help the daily operations of the company. Super Admin can add the bio-data and can take \nleaves and send a mail to higher authorities. The Project Manager can Track the Particular \nEmployee Bio-data \n \nResponsibilities: \n Involved in development of front-end design and development of Web based applications \nusing Typescript, Angular 8 & Angular Material. \n Used WEB API for storing of data to database and to retrieve the data from the data base \n Fixing bugs which are assigned to me as part of testing \n Documenting the changes as per the standard practice \n Adding adequate comments for every business logic \n Frequently reviewing the code with team lead for better programmability \n \nPersonal Profile: \nDate of Birth : 02-07-1995 \nFather name : P.Balaji \nLanguages : Telugu, English, Tamil \nPermanent Address : D. No: 2-66, Netteri, Allapakam Post, \nNindra Mandal, Chittoor Dist-517591 \n \nDECLARATION: \n \nI hereby declare that all the above given information is true and correct to the best of my knowledge \nand belief. \nDate: \nPlace: Mahesh Peyyala ','[0.021067016,-0.016396405,0.0073397807,-0.057274003,-0.012130232,0.013069982,0.014662319,-0.016362239,-0.0075330455,0.0081480965,-0.030196982,0.0051708184,0.020524135,0.04789711,0.11336865,0.017502306,-0.015443368,0.007514179,0.0113367485,0.00043758377,-0.0028162997,0.009662759,-0.0067660534,-0.016529787,-0.022044662,-0.01538371,0.016711133,-0.0035584343,0.04345211,0.0068003633,0.019990062,0.0003967468,-0.012868714,0.022949576,0.003365587,0.011066485,0.0124635575,0.0010974903,-0.0001165595,-0.006171297,-0.005773608,0.02156274,-0.00033749305,-0.008398471,-0.022612125,-0.003817002,0.012951567,0.025828302,-0.0022168125,0.018579789,0.004019642,0.010451534,-0.014069245,-0.17916164,0.007230396,0.00994978,-0.012467392,-0.01754199,0.019206991,0.0036294896,-0.004857857,0.0119479215,-0.024210917,-0.007527575,-0.022682711,-0.023425626,0.007302314,0.0013790122,-0.01805837,-0.008708613,0.0009285823,-0.010101296,-0.01602762,0.008511462,0.00006623355,-0.013343793,0.018443376,-0.004939665,-0.00025134534,-0.0034806721,-0.015771665,-0.0025378962,0.017324166,-0.036330685,0.0026914782,0.006281905,-0.015215403,0.0008892838,0.011589371,-0.011244149,0.018668784,0.000762902,0.022557678,0.015064426,-0.029457586,0.0025682861,0.006826127,0.019513912,0.0014479303,-0.039220966,-0.014130745,-0.005579481,-0.007221793,0.010500063,-0.00055532623,0.018375114,0.012466883,-0.027708322,0.011613884,0.009801914,-0.0007920831,-0.004531384,0.0042957277,0.018102273,0.029358353,-0.16778332,0.028825631,-0.001853984,0.003372527,-0.017349802,-0.0031652134,0.013397385,0.0028450424,-0.0021847426,-0.0064194277,-0.0029359905,0.0056322487,-0.024392042,-0.0038114206,-0.007932399,-0.0085517755,-0.022758178,0.026625715,-0.0017828796,-0.0011476926,0.020460943,0.017136801,-0.001269203,0.00735002,-0.0027757068,0.0023170037,0.01943593,-0.0047864425,0.009921171,-0.029072983,-0.010254271,-0.0060487483,-0.012743984,-0.029169993,-0.018663917,0.0069769556,-0.01307552,-0.00907042,-0.0043284576,0.009163327,-0.034486882,0.005202246,0.0037562107,0.0072030867,0.016598606,-0.025776781,0.004318718,0.009268282,0.01513596,-0.005324615,-0.0065400065,-0.027602894,0.026763702,0.024839576,0.003976373,-0.010287397,-0.005285786,-0.000660886,-0.014429679,-0.026453195,-0.049180765,0.0003438256,0.017515065,0.0018083055,-0.00656563,-0.019521976,-0.020520551,0.014078002,0.0063414895,-0.004047379,-0.017413447,-0.036551572,0.016459674,0.027656063,-0.009719001,0.01179645,-0.029004088,-0.016168902,0.004404796,0.015845705,-0.044485074,0.025442934,-0.015294806,0.030813579,0.0015341495,-0.01658584,0.0031912236,-0.020978373,-0.013751688,-0.005666524,0.027497208,0.006543569,-0.027651096,0.028922427,0.010967891,-0.033573173,0.014311315,0.022469403,0.008829475,-0.0045337593,-0.0038258675,0.017668871,0.009069536,-0.00492714,-0.00016265544,-0.007551219,0.00080045447,0.021453964,0.02742468,0.000058237463,0.0014868401,0.021055989,-0.009898367,-0.006976341,-0.004056599,-0.0048231897,-0.0044207876,0.00041696805,-0.0036436152,0.023492506,0.008797597,0.012845312,0.0047967928,0.0031202564,0.005998983,0.0131171355,-0.0023910238,-0.011772245,-0.0035399292,0.025620973,0.04521781,-0.0031674479,0.022457872,0.0005161928,-0.004021779,-0.02576312,-0.010100678,-0.0068538287,-0.003445396,0.008923805,-0.007983565,0.01586481,0.01005258,-0.009693763,0.015690122,0.018324437,-0.015070008,0.012636037,-0.030360375,0.0020182582,-0.020150403,0.01299466,0.03495196,0.013549944,0.002928083,-0.00965294,0.009375633,-0.0020205113,0.0045491634,0.018602548,-0.0068035256,-0.06963084,-0.018950755,-0.0035549966,-0.037136976,-0.001216337,0.010556608,0.00008658233,-0.010146186,0.0068330676,0.021316301,-0.0074768728,-0.02197048,0.008417428,-0.02575763,-0.0060483245,0.0102721825,-0.024578476,0.0017771035,-0.00004332445,-0.03054086,-0.016410269,-0.016359616,-0.0022264956,0.0005888829,0.023849366,0.008829383,0.01717291,0.011176284,0.021503093,-0.0066202586,0.019658573,0.03630807,-0.00498121,0.008757277,0.022510756,-0.012534305,0.0010469219,-0.00788911,-0.009765643,-0.018744309,0.013166145,0.018653562,-0.0076769954,0.016206007,0.012832833,-0.0038182389,0.023723861,-0.008719016,-0.011441559,-0.022318939,-0.010394499,0.021847503,0.03634394,-0.028976487,0.026974216,0.011003297,-0.004105548,0.0061371173,0.003045841,0.021537641,0.017427774,0.0135708,-0.004069846,0.004975946,-0.0062586395,-0.034629546,0.02411452,-0.02284988,-0.011625324,-0.0056787706,0.0013906674,-0.025989234,-0.0030851476,-0.03806389,0.0063229543,0.022216361,-0.0043736324,-0.02482227,0.0020313254,0.015057764,0.023262175,0.011604087,0.008425847,0.031235222,0.0040262495,0.02006717,-0.016534049,-0.0024064854,0.0030090834,-0.011251288,0.022938335,0.0035023382,-0.006542832,0.011307432,-0.011689208,0.009813404,-0.0076462273,0.011025802,-0.009855143,-0.0020066393,0.005702026,-0.005827957,-0.028632008,0.020688461,0.0010934896,-0.0036717127,0.000875656,0.019886376,0.016477305,0.015230292,0.003040704,0.0088335015,0.0008273381,-0.010715631,0.02319475,0.021491576,-0.018538479,0.033166565,-0.015899573,0.010372137,-0.024783885,-0.014974905,-0.01703677,0.0063808644,0.024755856,0.011846018,-0.008331387,0.0071947137,-0.00013479294,-0.017590413,0.022901848,-0.011677612,-0.0060961894,-0.00036124684,0.016888654,0.015596974,0.016449498,-0.018867362,0.006560232,-0.005791996,0.0114576435,0.0003042892,-0.009016986,-0.026084324,-0.019530365,0.00908395,-0.013886204,-0.021531481,0.0047204164,0.010720904,-0.013047261,0.014693829,0.00010189298,0.007666929,-0.009971276,-0.0038523504,0.026354196,-0.015937507,-0.020723993,0.010024104,-0.015051284,0.0039310786,-0.025045237,-0.0019993396,0.019515134,0.001821743,0.003016317,0.008524734,-0.0013974268,0.002280265,-0.025358414,-0.02515551,-0.0073973993,0.020349668,0.01070205,0.0016489108,0.0065653794,-0.010651661,0.030165095,0.011436584,-0.012127305,0.008725474,-0.013224111,-0.017825421,-0.019399248,-0.0006215452,-0.010692553,0.018656697,-0.002052038,-0.011350897,0.030717054,0.022531355,-0.037167422,0.017320324,-0.037677962,0.029059201,0.00301536,-0.006149395,0.010495501,0.0036314833,0.023055742,-0.02281114,-0.011094282,-0.0075305956,-0.0019259426,0.0020181886,-0.03002802,-0.0193379,0.02346269,0.03217194,-0.0035851623,0.02764055,0.01480071,-0.003604965,0.003263048,0.04193993,-0.017707927,0.008218699,-0.017821016,0.016361568,-0.009651585,-0.006309091,0.015140498,0.010236103,-0.008760708,-0.021376355,0.024654279,0.0016312854,-0.004861531,-0.035074715,0.011374233,-0.010671921,-0.008758106,0.028644623,-0.021564705,-0.02501039,0.04037837,-0.015612594,-0.026295805,-0.0065487437,-0.0205182,-0.008070236,0.0023868755,-0.021057086,-0.010175007,-0.008738984,-0.0053302976,0.024570437,-0.0003549386,0.00017462276,0.018286312,0.009263019,0.013746922,0.009562391,-0.019526029,0.031900413,-0.0061164526,-0.0038636276,-0.010133524,-0.015740102,0.01839923,-0.00080728816,-0.005089923,0.027980264,0.013794701,-0.001986284,-0.0146942325,0.00916025,0.013121969,-0.06574079,-0.03053321,-0.004441337,-0.0034032245,0.0060334015,-0.0049872906,0.017840588,-0.01299129,-0.013425838,-0.0012227955,0.024729501,-0.026320534,0.012707952,-0.0098167965,-0.025659883,0.0037503284,0.0015104366,0.044326987,0.0037163324,-0.0019546757,0.004691594,-0.009728199,-0.012332257,0.02600007,-0.017443804,0.0011763858,0.04990059,-0.00085230643,0.027648201,-0.012396316,-0.022048522,0.0030650788,0.018551486,0.03586274,0.026267951,-0.0115594305,-0.008976924,-0.0061259163,0.022518147,-0.02719728,0.008624417,-0.02217828,0.00059438345,0.02787768,-0.008841041,0.0047432035,0.0021558783,-0.017125135,-0.017466035,0.0062519396,-0.045026813,-0.0044489163,-0.012452813,-0.019814283,-0.02119144,-0.0033848404,0.004082514,-0.024894193,-0.0008134371,0.008358553,0.010937144,0.018037327,0.024935082,0.023084976,-0.02151721,0.009595023,0.0019867532,0.003411558,-0.013679512,-0.0024081026,-0.02208645,-0.0067497035,-0.024857992,0.04731325,-0.021812875,0.0026467545,-0.0130242305,0.022402344,0.004218335,-0.012006002,-0.014820969,0.016178776,-0.0741188,0.00887987,-0.004101713,-0.00920356,0.015279803,-0.02339936,0.011730129,0.011383138,-0.0021787644,0.0004185485,-0.030917736,-0.0263633,-0.007916227,-0.029383231,0.017586937,-0.00066008687,0.025327306,0.018891335,-0.008760213,-0.015843838,-0.02559352,0.027306585,-0.0383714,-0.0044664117,0.0067259953,0.011735515,0.0017885568,0.017735027,0.018378409,0.0005911667,0.008609001,-0.18085772,0.00023513027,0.0072705196,-0.014314207,0.0001077489,0.009309844,-0.011957967,-0.01114026,0.007608894,-0.008428479,0.022287603,-0.021205284,-0.039244946,-0.0012993538,0.011329638,0.08841167,-0.0035430677,0.0054176673,0.011254254,-0.018441072,0.008492208,-0.027782774,0.012617003,-0.0094656665,0.01090247,-0.02201088,0.0028661515,-0.020366255,-0.030329514,-0.0058065103,0.013057912,-0.012263532,-0.030986007,0.00726644,0.0031943598,0.010153949,0.005578261,-0.019785337,0.02387021,-0.0035807218,0.00011368502,0.010438697,-0.034743235,0.016214676,0.0051625194,-0.013916639,-0.002347689,-0.014173699,-0.0031621028,-0.031092437,-0.012149439,-0.07938417,0.0045193476,-0.0031155967,0.0063769994,0.027923178,0.014994555,0.0054665916,-0.012901126,-0.006416764,-0.0048591984,-0.008565143,0.02733268,-0.0068440703,-0.0029618803,-0.016117021,0.03323392,0.01946476,0.007836638,-0.012185852,-0.020968221,-0.011891715,-0.01525788,0.0008628532,-0.015548185,0.0025214162,0.009197694,0.013984434,0.015982114,-0.0017337152,-0.002484176,0.022341277,0.0045237388,-0.010381112,0.008423016,-0.027439443,0.00016958451,0.02241569,-0.006973407,0.010025654,-0.010729816,0.014997825,-0.009774467,0.025077492,-0.014021153,0.0012540822,0.004687624,-0.011689972,-0.0019274027,0.007959579,0.0053233425,-0.015125608,0.0027901037,-0.02902744,0.0012647442,0.017237954,-0.0034717394,-0.014951852,0.019610684,0.014683985]','2026-02-01 16:46:44','2026-02-19 23:14:31',NULL,NULL);
/*!40000 ALTER TABLE `resumes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resumesbuild`
--

DROP TABLE IF EXISTS `resumesbuild`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resumesbuild` (
  `resume_id` int NOT NULL AUTO_INCREMENT,
  `users_id` int NOT NULL,
  `title` varchar(200) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`resume_id`),
  KEY `fk_resumesbuild_user` (`users_id`),
  CONSTRAINT `fk_resumesbuild_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resumesbuild`
--

LOCK TABLES `resumesbuild` WRITE;
/*!40000 ALTER TABLE `resumesbuild` DISABLE KEYS */;
INSERT INTO `resumesbuild` VALUES (3,7,'Creative','2026-01-15 18:08:21','2026-01-15 18:08:21');
/*!40000 ALTER TABLE `resumesbuild` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_permissions`
--

DROP TABLE IF EXISTS `role_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `role_permissions` (
  `permission_id` int NOT NULL AUTO_INCREMENT,
  `role_id` int NOT NULL,
  `module_name` varchar(100) NOT NULL,
  `can_view` tinyint(1) DEFAULT '0',
  `can_create` tinyint(1) DEFAULT '0',
  `can_edit` tinyint(1) DEFAULT '0',
  `can_delete` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`permission_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_permissions`
--

LOCK TABLES `role_permissions` WRITE;
/*!40000 ALTER TABLE `role_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `role_permissions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `role_relationship_cache`
--

DROP TABLE IF EXISTS `role_relationship_cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `role_relationship_cache` (
  `id` int NOT NULL AUTO_INCREMENT,
  `jd_role` varchar(255) NOT NULL,
  `candidate_role` varchar(255) NOT NULL,
  `score` int NOT NULL,
  `relation` varchar(50) DEFAULT NULL,
  `explanation` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_role_pair` (`jd_role`,`candidate_role`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_relationship_cache`
--

LOCK TABLES `role_relationship_cache` WRITE;
/*!40000 ALTER TABLE `role_relationship_cache` DISABLE KEYS */;
INSERT INTO `role_relationship_cache` VALUES (1,'senior angular developer','full stack developer',1,'adjacent','Role 1 is a specialized senior-level frontend position focused on the Angular framework, whereas Role 2 is a generalist position covering both frontend and backend development. They are adjacent because the core skills of an Angular developer represent a significant portion of many full-stack requirements, though the scope of responsibilities differs.','2026-05-20 13:21:17');
/*!40000 ALTER TABLE `role_relationship_cache` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shortlisted_candidates`
--

DROP TABLE IF EXISTS `shortlisted_candidates`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shortlisted_candidates` (
  `id` int NOT NULL AUTO_INCREMENT,
  `recruiter_id` int NOT NULL,
  `job_id` int DEFAULT NULL,
  `candidate_id` int NOT NULL,
  `priority` enum('normal','high') NOT NULL DEFAULT 'normal',
  `status` varchar(30) NOT NULL DEFAULT 'shortlisted',
  `skills` json NOT NULL,
  `match_reasons` json NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `com_id` int DEFAULT NULL,
  `pipeline_stage` varchar(50) DEFAULT 'Applied',
  `interview_date` datetime DEFAULT NULL,
  `recruiter_notes` text,
  `rejection_reason` text,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_shortlist` (`com_id`,`candidate_id`),
  KEY `idx_recruiter` (`recruiter_id`),
  KEY `idx_candidate` (`candidate_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shortlisted_candidates`
--

LOCK TABLES `shortlisted_candidates` WRITE;
/*!40000 ALTER TABLE `shortlisted_candidates` DISABLE KEYS */;
INSERT INTO `shortlisted_candidates` VALUES (1,6,NULL,8,'normal','INTERVIEW','[\"Angular\", \"bootstrap\", \"typescript\", \"Angular 10/11/12+\", \"Express.js\", \"MongoDB\", \"Node JS\", \"Redis DB\", \"TypeScript\"]','{\"position\": \"Full Stack Developer\", \"experience\": 5, \"matchedSkills\": [\"angular\"], \"missingSkills\": []}','2026-04-18 13:54:19','2026-04-25 14:12:44',6,'INTERVIEW_ROUND_1','2026-04-30 00:00:00','this candidate interview schudules on this 28-05-2025',NULL),(2,6,NULL,7,'normal','shortlisted','[\"adobe-xd\", \"Angular\", \"bootstrap\", \"css3\", \"figma\", \"html5\", \"reactjs\", \"Angular\", \"Angular CLI\", \"Angular Material\", \"Angular Routing\", \"Bootstrap\", \"Figma\", \"HTML\", \"React.js\", \"Sass / SCSS\"]','{\"position\": \"UI/UX Designer\", \"experience\": 10, \"matchedSkills\": [\"angular\"], \"missingSkills\": []}','2026-04-18 14:01:39','2026-05-05 09:00:35',6,'WAITING',NULL,'this candidate not interset to join',NULL);
/*!40000 ALTER TABLE `shortlisted_candidates` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skill_details`
--

DROP TABLE IF EXISTS `skill_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skill_details` (
  `id` int NOT NULL AUTO_INCREMENT,
  `soft_name` varchar(150) NOT NULL,
  `soft_ver` varchar(50) DEFAULT NULL,
  `last_used` varchar(20) DEFAULT NULL,
  `exp_years` int DEFAULT '0',
  `exp_months` int DEFAULT '0',
  `users_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_skill_details_user` (`users_id`),
  KEY `idx_skill_user` (`users_id`),
  KEY `idx_skill_users` (`users_id`),
  CONSTRAINT `fk_skill_details_user` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skill_details`
--

LOCK TABLES `skill_details` WRITE;
/*!40000 ALTER TABLE `skill_details` DISABLE KEYS */;
INSERT INTO `skill_details` VALUES (12,'html5','5','2026-01',10,5,7,'2026-01-15 17:19:35','2026-01-15 17:19:35'),(13,'css3','3','2026-01',10,2,7,'2026-01-15 17:19:49','2026-01-15 17:19:49'),(14,'Angular','16','2026-01',3,2,7,'2026-01-15 17:20:04','2026-01-15 17:20:04'),(15,'Angular','17','2026-01',10,4,7,'2026-01-15 17:20:21','2026-01-15 17:20:21'),(16,'bootstrap','5','2026-01',10,3,7,'2026-01-15 17:20:38','2026-01-15 17:20:38'),(17,'reactjs','15','2026-01',2,1,7,'2026-01-15 17:20:56','2026-01-15 17:20:56'),(18,'figma','','2026-01',5,3,7,'2026-01-15 17:21:29','2026-01-15 17:21:29'),(19,'adobe-xd',NULL,'2025-01',4,2,7,'2026-01-15 17:21:53','2026-01-15 17:21:53'),(20,'Angular','10','2026-02',5,3,8,'2026-02-01 16:49:31','2026-02-01 16:49:31'),(21,'Angular','11','2026-02',5,3,8,'2026-02-01 16:49:46','2026-02-01 16:49:46'),(22,'Angular','12','2026-02',3,3,8,'2026-02-01 16:50:01','2026-02-01 16:50:01'),(23,'typescript',NULL,'2026-02',5,2,8,'2026-02-01 16:51:17','2026-02-01 16:51:17'),(24,'bootstrap',NULL,'2026-02',4,1,8,'2026-02-01 16:51:40','2026-02-01 16:51:40');
/*!40000 ALTER TABLE `skill_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skills`
--

DROP TABLE IF EXISTS `skills`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skills` (
  `id` int NOT NULL AUTO_INCREMENT,
  `skill_name` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `skill_name` (`skill_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skills`
--

LOCK TABLES `skills` WRITE;
/*!40000 ALTER TABLE `skills` DISABLE KEYS */;
/*!40000 ALTER TABLE `skills` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `skills_list`
--

DROP TABLE IF EXISTS `skills_list`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `skills_list` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=390 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `skills_list`
--

LOCK TABLES `skills_list` WRITE;
/*!40000 ALTER TABLE `skills_list` DISABLE KEYS */;
/*!40000 ALTER TABLE `skills_list` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `stage_history_logs`
--

DROP TABLE IF EXISTS `stage_history_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `stage_history_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `job_id` int DEFAULT NULL,
  `candidate_id` int DEFAULT NULL,
  `from_stage` int DEFAULT NULL,
  `to_stage` int DEFAULT NULL,
  `moved_by` int DEFAULT NULL,
  `com_id` int DEFAULT NULL,
  `moved_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `stage_history_logs`
--

LOCK TABLES `stage_history_logs` WRITE;
/*!40000 ALTER TABLE `stage_history_logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `stage_history_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_refresh_tokens`
--

DROP TABLE IF EXISTS `user_refresh_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_refresh_tokens` (
  `token_id` int NOT NULL AUTO_INCREMENT,
  `users_id` int NOT NULL,
  `refresh_token` varchar(500) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`token_id`),
  KEY `fk_user_refresh` (`users_id`),
  CONSTRAINT `fk_user_refresh` FOREIGN KEY (`users_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_refresh_tokens`
--

LOCK TABLES `user_refresh_tokens` WRITE;
/*!40000 ALTER TABLE `user_refresh_tokens` DISABLE KEYS */;
INSERT INTO `user_refresh_tokens` VALUES (24,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzY4NDkzMTAxLCJleHAiOjE3Njk3MDI3MDF9.ryu71kq_C6CAVGfj-cGOOsc1shddyCvBNiILfdA0cf4','2026-01-15 16:05:01','2026-01-15 16:05:01'),(25,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzY4NTIwMzA0LCJleHAiOjE3Njk3Mjk5MDR9.jMQ1k3Ie7V9Gv42RqNS0pOwQOPfHUGlc-0eOvMBGsc4','2026-01-15 23:38:24','2026-01-15 23:38:24'),(26,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzY4NTIxNjczLCJleHAiOjE3Njk3MzEyNzN9.lA3JDjrpW4y7DKuj-2D4YC9PJYjQruHoW0bF3P9vnNI','2026-01-16 00:01:13','2026-01-16 00:01:13'),(27,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzY4NTU5Mjg4LCJleHAiOjE3Njk3Njg4ODh9.npoYKICmau3d29RhHr8gfRVRf9gn7OvaVmWX_EPceyo','2026-01-16 10:28:08','2026-01-16 10:28:08'),(28,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzY4NTY3ODE0LCJleHAiOjE3Njk3Nzc0MTR9.2zEfDjYpx6h3dHD-I0ra4vHU6MuS-NApoYcroC8XKTk','2026-01-16 12:50:14','2026-01-16 12:50:14'),(29,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzY4ODk5OTgwLCJleHAiOjE3NzAxMDk1ODB9.cYXodLemmrUsw-bEnT_AsxcAxs4Lbgjsmo48BQOkBAM','2026-01-20 09:06:20','2026-01-20 09:06:20'),(30,8,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OCwiaWF0IjoxNzY5OTY0MDg1LCJleHAiOjE3NzExNzM2ODV9.oUecSs-ty5_PjppOzyAf98P82oxH7wu1fzdUwpbQQRA','2026-02-01 16:41:25','2026-02-01 16:41:25'),(31,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzcxNTE2ODc0LCJleHAiOjE3NzI3MjY0NzR9.hkdm7P-mcxA3W-Bd6RmM9Tdey5NThNjYW6Utr4nRoDI','2026-02-19 16:01:14','2026-02-19 16:01:14'),(32,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzcxNTQyNzU3LCJleHAiOjE3NzI3NTIzNTd9.U5ePwv4A9YpgIkLWkwnEeFPWeYfxjP3cg5z4e4YW_1E','2026-02-19 23:12:37','2026-02-19 23:12:37'),(33,8,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OCwiaWF0IjoxNzcxNTQyODUyLCJleHAiOjE3NzI3NTI0NTJ9.Tq9vtOQkAksQP1xC2o01gl3td6R2DKynfST1hxTG_L0','2026-02-19 23:14:12','2026-02-19 23:14:12'),(34,7,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NywiaWF0IjoxNzc0MDk1MjMxLCJleHAiOjE3NzUzMDQ4MzF9.T0H37PXihT0Yfg18i1RW7AO1f8R-N2L7k7f0VIAxPek','2026-03-21 12:13:51','2026-03-21 12:13:51');
/*!40000 ALTER TABLE `user_refresh_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `mobile` varchar(15) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_active` tinyint(1) DEFAULT '1',
  `last_seen` datetime DEFAULT NULL,
  `verification_status` varchar(20) DEFAULT 'unverified',
  `verified_by` int DEFAULT NULL,
  `verified_at` datetime DEFAULT NULL,
  `verification_notes` text,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_users_updated` (`updated_at`),
  KEY `idx_users_id` (`user_id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (7,'Kandukuri Bullibabu','9177065684','bullibabu210@gmail.com','$2b$10$5UK2vzHPpbKvvm/GshmlAuarzs0LxQKhKMqB./JQ6aGsDmpmh11nK','2026-01-15 16:04:50','2026-02-19 23:13:31',1,NULL,'unverified',NULL,NULL,NULL),(8,'Mahesh Peyyala','7013425702','p.mahesh0296@gmail.com','$2b$10$.Wj5PcAS66dtW49V5J4NTuRa.ZV9pzgI2cg7/iGi87qw/SSz8B7hi','2026-02-01 16:41:16','2026-02-19 23:14:31',1,NULL,'unverified',NULL,NULL,NULL);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `wallet_transactions`
--

DROP TABLE IF EXISTS `wallet_transactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wallet_transactions` (
  `id` int NOT NULL AUTO_INCREMENT,
  `com_id` int NOT NULL,
  `points` int NOT NULL,
  `type` enum('credit','debit') NOT NULL,
  `source` enum('purchase','promo','usage') NOT NULL,
  `feature_key` varchar(100) DEFAULT NULL,
  `reference_id` int DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_com_id` (`com_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wallet_transactions`
--

LOCK TABLES `wallet_transactions` WRITE;
/*!40000 ALTER TABLE `wallet_transactions` DISABLE KEYS */;
/*!40000 ALTER TABLE `wallet_transactions` ENABLE KEYS */;
UNLOCK TABLES;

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

-- Dump completed on 2026-06-12 16:52:10
