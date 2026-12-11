
import { useEffect, useState } from "react";
import {
    ClipboardList,
    Clock,
    PlayCircle,
    CheckCircle
} from "lucide-react";

import API from "../services/api";
import StatCard from "../components/StatCard";

function Dashboard() {

    const [stats, setStats] = useState({
        totalTasks: 0,
        pendingTasks: 0,
        inProgressTasks: 0,
        completedTasks: 0
    });

    const [recentTasks, setRecentTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError("");

            const statsResponse = await API.get("/tasks/dashboard/stats");
            const tasksResponse = await API.get("/tasks");

            setStats(statsResponse.data.data);

            setRecentTasks(
                tasksResponse.data.data.slice(0, 5)
            );

        } catch (error) {
            console.error("Dashboard error:", error);

            setError(
                "Unable to load dashboard data. Please check the backend."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    return (
        <div className="dashboard">

            <div className="dashboard-welcome">
                <h1>Dashboard Overview</h1>
                <p>Track and manage all your tasks in one place.</p>
            </div>

            <div className="stats-grid">

                <StatCard
                    title="Total Tasks"
                    count={stats.totalTasks}
                    icon={<ClipboardList />}
                    color="blue"
                />

                <StatCard
                    title="Pending Tasks"
                    count={stats.pendingTasks}
                    icon={<Clock />}
                    color="orange"
                />

                <StatCard
                    title="In Progress"
                    count={stats.inProgressTasks}
                    icon={<PlayCircle />}
                    color="purple"
                />

                <StatCard
                    title="Completed Tasks"
                    count={stats.completedTasks}
                    icon={<CheckCircle />}
                    color="green"
                />

            </div>

            <div className="recent-tasks">

                <h2>Recent Tasks</h2>

                {recentTasks.length === 0 ? (
                    <p>No tasks available. Create your first task!</p>
                ) : (

                    <div className="task-list">

                        {recentTasks.map((task) => (

                            <div className="recent-task-item" key={task._id}>

                                <div>
                                    <h3>{task.title}</h3>
                                    <p>{task.description || "No description"}</p>
                                </div>

                                <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                                    {task.status}
                                </span>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Dashboard;
