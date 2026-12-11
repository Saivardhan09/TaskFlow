
import {
    Calendar,
    Pencil,
    Trash2,
    Flag
} from "lucide-react";

function TaskCard({ task, onEdit, onDelete }) {

    return (
        <div className="task-card">

            <div className="task-card-header">

                <div>
                    <h3>{task.title}</h3>

                    <p>
                        {task.description || "No description provided"}
                    </p>
                </div>

                <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                    {task.status}
                </span>

            </div>

            <div className="task-card-details">

                <span>
                    <Flag size={16} />
                    {task.priority}
                </span>

                <span>
                    <Calendar size={16} />
                    {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : "No due date"}
                </span>

            </div>

            <div className="task-card-actions">

                <button
                    className="edit-button"
                    onClick={() => onEdit(task)}
                >
                    <Pencil size={16} />
                    Edit
                </button>

                <button
                    className="delete-button"
                    onClick={() => onDelete(task._id)}
                >
                    <Trash2 size={16} />
                    Delete
                </button>

            </div>

        </div>
    );
}

export default TaskCard;
