
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";

import "./App.css";

function App() {

    const [activePage, setActivePage] = useState("Dashboard");

    return (
        <div className="app-layout">

            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <main className="main-content">

                <Navbar title={activePage} />

                <div className="page-content">

                    {activePage === "Dashboard" && <Dashboard />}

                    {activePage === "Tasks" && <Tasks />}

                </div>

            </main>

        </div>
    );
}

export default App;
