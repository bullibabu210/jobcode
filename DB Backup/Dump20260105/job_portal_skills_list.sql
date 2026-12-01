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
INSERT INTO `skills_list` VALUES (351,'Accessibility Testing'),(272,'Adobe XD'),(276,'After Effects'),(266,'Agile'),(247,'Android SDK'),(196,'Angular'),(259,'Ansible'),(346,'API Testing'),(320,'Arduino'),(235,'ASP.NET'),(339,'Automation Testing'),(255,'AWS'),(308,'AWS Security'),(256,'Azure'),(297,'Big Data'),(264,'Bitbucket'),(315,'Blockchain'),(205,'Bootstrap'),(335,'Business Analysis'),(234,'C#'),(241,'C++'),(344,'Chai'),(325,'ChatGPT'),(265,'CI/CD'),(376,'Cloud Architecture'),(238,'CodeIgniter'),(359,'Communication'),(323,'Computer Vision'),(363,'Conflict Resolution'),(270,'Confluence'),(329,'Content Writing'),(330,'Copywriting'),(356,'Critical Thinking'),(334,'CRM'),(204,'CSS3'),(365,'Customer Service'),(305,'Cybersecurity'),(341,'Cypress'),(288,'Data Analysis'),(301,'Data Engineering'),(289,'Data Visualization'),(302,'Data Warehousing'),(364,'Decision Making'),(283,'Deep Learning'),(354,'Design Thinking'),(328,'Digital Marketing'),(228,'Django'),(253,'Docker'),(221,'DynamoDB'),(384,'ElasticSearch'),(319,'Embedded Systems'),(300,'ETL'),(380,'Event-Driven Architecture'),(296,'Excel'),(200,'Express.js'),(230,'FastAPI'),(271,'Figma'),(220,'Firebase'),(371,'Firewalls'),(229,'Flask'),(249,'Flutter'),(214,'Gatsby'),(257,'GCP'),(261,'Git'),(262,'GitHub'),(263,'GitLab'),(242,'Go'),(389,'Grafana'),(224,'GraphQL'),(298,'Hadoop'),(233,'Hibernate'),(203,'HTML5'),(370,'HTTP/HTTPS'),(333,'HubSpot'),(309,'Identity & Access Management'),(275,'Illustrator'),(277,'InDesign'),(251,'Ionic'),(248,'iOS Development'),(318,'IoT'),(367,'IT Support'),(231,'Java'),(201,'JavaScript'),(260,'Jenkins'),(342,'Jest'),(269,'JIRA'),(215,'jQuery'),(382,'Kafka'),(268,'Kanban'),(287,'Keras'),(386,'Kibana'),(244,'Kotlin'),(254,'Kubernetes'),(237,'Laravel'),(357,'Leadership'),(209,'LESS'),(310,'Linux'),(373,'Load Balancers'),(349,'Load Testing'),(385,'Logstash'),(282,'Machine Learning'),(331,'Marketing Automation'),(207,'Material UI'),(292,'Matplotlib'),(381,'Message Queues'),(377,'Microservices'),(347,'Mobile Testing'),(343,'Mocha'),(218,'MongoDB'),(387,'Monitoring'),(378,'Monolithic Architecture'),(216,'MySQL'),(362,'Negotiation'),(307,'Network Security'),(368,'Networking'),(212,'Next.js'),(324,'NLP'),(199,'Node.js'),(304,'NoSQL'),(291,'NumPy'),(213,'Nuxt.js'),(246,'Objective-C'),(326,'OpenAI API'),(222,'Oracle DB'),(290,'Pandas'),(306,'Penetration Testing'),(348,'Performance Testing'),(274,'Photoshop'),(236,'PHP'),(217,'PostgreSQL'),(345,'Postman'),(294,'Power BI'),(360,'Presentation Skills'),(355,'Problem Solving'),(336,'Project Management'),(388,'Prometheus'),(281,'Prototyping'),(227,'Python'),(285,'PyTorch'),(338,'Quality Assurance'),(383,'RabbitMQ'),(321,'Raspberry Pi'),(197,'React'),(250,'React Native'),(223,'Redis'),(210,'Redux'),(225,'REST API'),(379,'RESTful Design'),(374,'Reverse Proxy'),(337,'Risk Management'),(322,'Robotics'),(239,'Ruby'),(240,'Ruby on Rails'),(243,'Rust'),(211,'RxJS'),(332,'Salesforce'),(208,'SASS'),(286,'Scikit-learn'),(267,'Scrum'),(293,'Seaborn'),(340,'Selenium'),(327,'SEO'),(375,'Server Administration'),(273,'Sketch'),(316,'Smart Contracts'),(226,'SOAP API'),(317,'Solidity'),(299,'Spark'),(232,'Spring Boot'),(303,'SQL'),(219,'SQLite'),(350,'Stress Testing'),(245,'Swift'),(295,'Tableau'),(206,'Tailwind CSS'),(369,'TCP/IP'),(358,'Team Management'),(366,'Technical Support'),(284,'TensorFlow'),(258,'Terraform'),(361,'Time Management'),(202,'TypeScript'),(278,'UI Design'),(352,'UI Testing'),(311,'Unix'),(279,'UX Design'),(353,'UX Testing'),(314,'Virtualization'),(313,'VMware'),(372,'VPN'),(198,'Vue.js'),(312,'Windows Server'),(280,'Wireframing'),(252,'Xamarin');
/*!40000 ALTER TABLE `skills_list` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-05 12:45:08
