
function StatCard({ title, count, icon, color }) {
    return (
        <div className="stat-card">
            <div>
                <p>{title}</p>
                <h2>{count}</h2>
            </div>

            <div className={`stat-icon ${color}`}>
                {icon}
            </div>
        </div>
    );
}

export default StatCard;
