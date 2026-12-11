
import { Bell, Search, User } from "lucide-react";

function Navbar({ title }) {

    return (
        <header className="navbar">

            <div className="navbar-heading">
                <h2>{title}</h2>
                <p>Welcome back! Here's your workspace overview.</p>
            </div>

            <div className="navbar-actions">

                <button className="navbar-icon">
                    <Search size={20} />
                </button>

                <button className="navbar-icon">
                    <Bell size={20} />
                </button>

                <div className="profile">
                    <User size={20} />
                    <span>Admin</span>
                </div>

            </div>

        </header>
    );
}

export default Navbar;
