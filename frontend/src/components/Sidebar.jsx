import { useAuth } from "../context/AuthContext";
function Sidebar({ activePage, setActivePage }) {
  const { user, logout } = useAuth();
  const menuItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Events", icon: "◷" },
    { name: "Tasks", icon: "✓" },
    { name: "Team Members", icon: "♧" },
    { name: "Settings", icon: "⚙" }
  ];
  const handleLogout = () => {
    logout();
  };
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">E</div>
        <h2>EventSync <span>AI</span></h2>
      </div>
      <p className="sidebar-label">WORKSPACE</p>
      <nav>
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={activePage === item.name ? "active" : ""}
            onClick={() => setActivePage(item.name)}
          >
            <span className="menu-icon">{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-profile">
        <div className="profile-avatar">
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>
        <div>
          <h4>{user?.name || "Workspace User"}</h4>
          <p>{user?.email || "Administrator"}</p>
        </div>
      </div>
      <button className="logout-button" onClick={handleLogout}>
        ↪ Logout
      </button>
    </aside>
  );
}
export default Sidebar;
