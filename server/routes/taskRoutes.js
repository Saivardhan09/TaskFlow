const express = require("express");
const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getDashboardStats
} = require("../controllers/taskController");

// Create task
router.post("/", createTask);

// Get all tasks
router.get("/", getAllTasks);

// Dashboard statistics
router.get("/dashboard/stats", getDashboardStats);

// Get task by ID
router.get("/:id", getTaskById);

// Update task
router.put("/:id", updateTask);

// Delete task
router.delete("/:id", deleteTask);

module.exports = router;