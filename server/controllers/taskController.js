
const Task = require("../models/Task");

// Create a new task
const createTask = async (req, res) => {
    try {
        let { title, description, status, priority, dueDate } = req.body;

        // Validate title
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        title = title.trim();

        if (title.length < 3) {
            return res.status(400).json({
                success: false,
                message: "Task title must contain at least 3 characters"
            });
        }

        if (title.length > 100) {
            return res.status(400).json({
                success: false,
                message: "Task title cannot exceed 100 characters"
            });
        }

        // Validate status
        if (status && !["Pending", "In Progress", "Completed"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task status"
            });
        }

        // Validate priority
        if (priority && !["Low", "Medium", "High"].includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task priority"
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Get all tasks
const getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get task by ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }
};


// Update task
const updateTask = async (req, res) => {
    try {
        const { title, description, status, priority, dueDate } = req.body;

        const updates = {};

        // Validate title if supplied
        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Task title is required"
                });
            }

            const trimmedTitle = title.trim();

            if (trimmedTitle.length < 3) {
                return res.status(400).json({
                    success: false,
                    message: "Task title must contain at least 3 characters"
                });
            }

            if (trimmedTitle.length > 100) {
                return res.status(400).json({
                    success: false,
                    message: "Task title cannot exceed 100 characters"
                });
            }

            updates.title = trimmedTitle;
        }

        if (description !== undefined) {
            updates.description = description;
        }

        if (status !== undefined) {
            if (!["Pending", "In Progress", "Completed"].includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid task status"
                });
            }

            updates.status = status;
        }

        if (priority !== undefined) {
            if (!["Low", "Medium", "High"].includes(priority)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid task priority"
                });
            }

            updates.priority = priority;
        }

        if (dueDate !== undefined) {
            updates.dueDate = dueDate;
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Delete task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }
};


// Get dashboard statistics
const getDashboardStats = async (req, res) => {
    try {
        const totalTasks = await Task.countDocuments();

        const pendingTasks = await Task.countDocuments({
            status: "Pending"
        });

        const inProgressTasks = await Task.countDocuments({
            status: "In Progress"
        });

        const completedTasks = await Task.countDocuments({
            status: "Completed"
        });

        res.status(200).json({
            success: true,
            data: {
                totalTasks,
                pendingTasks,
                inProgressTasks,
                completedTasks
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Export controller functions
module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getDashboardStats
};
