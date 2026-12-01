
const express = require('express');
const router = express.Router();

const controller = require("../../controllers/ai-tools/career-roadmapController");
const authUser = require("../../controllers/middleware/authUser");

// Generate roadmap
router.post("/generate", authUser, controller.generateCareerRoadmap);

// Get career profile
router.get("/profile", authUser, controller.getCareerProfile);

// Get latest roadmap
router.get("/latest", authUser, controller.getLatestCareerRoadmap);

// List all roadmaps
router.get("/roadmaps-list", authUser, controller.getCareerRoadmaps);

// Update task progress
router.put("/task/:taskId", authUser, controller.updateTaskProgress);

// Update skill progress
router.put("/skill/:skillId", authUser, controller.updateSkillProgress);

// Get roadmap by ID (keep after static GET routes)
router.get("/:roadmapId", authUser, controller.getCareerRoadmapById);

// Archive roadmap
router.delete("/:roadmapId", authUser, controller.archiveCareerRoadmap);

module.exports = router;
