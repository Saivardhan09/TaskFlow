
import {
    LayoutDashboard,
    ListTodo,
    CheckSquare,
    Settings,
    LogOut
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {

    const menuItems = [
        {
            name: "Dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Tasks",
            icon: ListTodo
        }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>TaskFlow</h2>
                <p>Manage your work</p>
            </div>

            <nav className="sidebar-menu">

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.name}
                            className={
                                activePage === item.name
                                    ? "menu-item active"
                                    : "menu-item"
                            }
                            onClick={() => setActivePage(item.name)}
                        >
                            <Icon size={20} />
                            <span>{item.name}</span>
                        </button>
                    );
                })}

            </nav>

            <div className="sidebar-bottom">
                <p>TaskFlow © 2026</p>
            </div>

        </aside>
    );
}

export default Sidebar;
