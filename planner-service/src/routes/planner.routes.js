const express = require("express");
const router = express.Router();
const plannerController = require("../controllers/planner.controller");

// Route mappings to controller methods
router.get("/goals/user/:userId", plannerController.getUserGoals);
router.get("/budget/user/:userId", plannerController.getUserBudget);
router.get("/tasks/user/:userId", plannerController.getUserTasks);

module.exports = router;