
import { useEffect, useState } from "react";
import { Plus, Search, X } from "lucide-react";

import API from "../services/api";
import TaskCard from "../components/TaskCard";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [validationError, setValidationError] = useState("");

    const emptyForm = {
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
        dueDate: ""
    };

    const [formData, setFormData] = useState(emptyForm);

    // Fetch all tasks
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await API.get("/tasks");
            setTasks(response.data.data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
            alert("Unable to fetch tasks");
        } finally {
            setLoading(false);
        }
    };

    // Handle form input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        if (e.target.name === "title") {
            setValidationError("");
        }
    };

    // Create or update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        const trimmedTitle = formData.title.trim();

        // Validate task title
        if (!trimmedTitle) {
            setValidationError("Task title is required.");
            return;
        }

        if (trimmedTitle.length < 3) {
            setValidationError("Task title must contain at least 3 characters.");
            return;
        }

        if (trimmedTitle.length > 100) {
            setValidationError("Task title cannot exceed 100 characters.");
            return;
        }

        try {
            const taskData = {
                ...formData,
                title: trimmedTitle,
                description: formData.description.trim(),
                dueDate: formData.dueDate || null
            };

            if (editingId) {
                await API.put(`/tasks/${editingId}`, taskData);
                alert("Task updated successfully");
            } else {
                await API.post("/tasks", taskData);
                alert("Task created successfully");
            }

            setFormData(emptyForm);
            setEditingId(null);
            setShowForm(false);
            setValidationError("");

            await fetchTasks();

        } catch (error) {
            console.error("Error saving task:", error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // Edit task
    const handleEdit = (task) => {
        setFormData({
            title: task.title,
            description: task.description || "",
            status: task.status,
            priority: task.priority,
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().split("T")[0]
                : ""
        });

        setValidationError("");
        setEditingId(task._id);
        setShowForm(true);
    };

    // Delete task
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/tasks/${id}`);
            await fetchTasks();
        } catch (error) {
            console.error("Error deleting task:", error);
            alert("Unable to delete task");
        }
    };

    // Search and filter tasks
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || task.status === statusFilter;

        const matchesPriority =
            priorityFilter === "All" || task.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    // Sort tasks
    const sortedTasks = [...filteredTasks].sort((a, b) => {
        if (sortBy === "newest") {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }

        if (sortBy === "oldest") {
            return new Date(a.createdAt) - new Date(b.createdAt);
        }

        if (sortBy === "dueDateAsc") {
            return new Date(a.dueDate || "9999-12-31") -
                new Date(b.dueDate || "9999-12-31");
        }

        if (sortBy === "dueDateDesc") {
            return new Date(b.dueDate || "1900-01-01") -
                new Date(a.dueDate || "1900-01-01");
        }

        return 0;
    });

    if (loading) {
        return <p>Loading tasks...</p>;
    }

    return (
        <div className="tasks-page">

            {/* Page Heading */}
            <div className="tasks-heading">
                <div>
                    <h1>My Tasks</h1>
                    <p>Manage and organize your daily work.</p>
                </div>

                <button
                    className="add-task-button"
                    onClick={() => {
                        setFormData(emptyForm);
                        setEditingId(null);
                        setValidationError("");
                        setShowForm(true);
                    }}
                >
                    <Plus size={18} />
                    Add Task
                </button>
            </div>

            {/* Create and Edit Form */}
            {showForm && (
                <div className="task-form-container">

                    <div className="form-heading">
                        <h2>
                            {editingId ? "Edit Task" : "Create New Task"}
                        </h2>

                        <button onClick={() => setShowForm(false)}>
                            <X />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <label>Task Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            maxLength={100}
                            required
                        />

                        {validationError && (
                            <p style={{
                                color: "red",
                                fontSize: "13px",
                                marginTop: "5px"
                            }}>
                                {validationError}
                            </p>
                        )}

                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter task description"
                        />

                        <div className="form-row">

                            <div>
                                <label>Status</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >
                                    <option>Pending</option>
                                    <option>In Progress</option>
                                    <option>Completed</option>
                                </select>
                            </div>

                            <div>
                                <label>Priority</label>
                                <select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                >
                                    <option>Low</option>
                                    <option>Medium</option>
                                    <option>High</option>
                                </select>
                            </div>

                        </div>

                        <label>Due Date</label>
                        <input
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                        />

                        <button
                            type="submit"
                            className="submit-task-button"
                        >
                            {editingId ? "Update Task" : "Create Task"}
                        </button>

                    </form>
                </div>
            )}

            {/* Search, Filters and Sorting */}
            <div className="task-filters">

                <div className="search-box">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                </select>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option value="All">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="dueDateAsc">Due Date (Earliest)</option>
                    <option value="dueDateDesc">Due Date (Latest)</option>
                </select>

            </div>

            {/* Task Cards */}
            <div className="tasks-grid">

                {sortedTasks.length === 0 ? (
                    <p>No tasks found.</p>
                ) : (
                    sortedTasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))
                )}

            </div>

        </div>
    );
}

export default Tasks;
