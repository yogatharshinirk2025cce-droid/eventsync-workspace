import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Tasks from "./pages/Tasks";
import TeamMembers from "./pages/TeamMembers";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import { useAuth } from "./context/AuthContext";
import "./App.css";
function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const { user } = useAuth();
  if (!user) {
    return <Login />;
  }
  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />
      <main className="main-content">
        {activePage === "Dashboard" && <Dashboard />}
        {activePage === "Events" && <Events />}
        {activePage === "Tasks" && <Tasks />}
        {activePage === "Team Members" && <TeamMembers />}
        {activePage === "Settings" && (
          <div className="page-content">
            <h1>Settings</h1>
            <p>Settings module coming soon.</p>
          </div>
        )}
      </main>
    </div>
  );
}
export default App;
