import { useEffect, useState } from "react";
import API_URL from "../services/api";
import { useAuth } from "../context/AuthContext";
function Dashboard() {
  const { user, token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`${API_URL}/events`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (!response.ok) {
        throw new Error("Unable to fetch events");
      }
      const data = await response.json();
      setEvents(data);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (token) {
      fetchEvents();
    }
  }, [token]);
  const upcomingEvents = events.filter(
    (event) => event.status === "Upcoming"
  );
  const completedEvents = events.filter(
    (event) => event.status === "Completed"
  );
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">WORKSPACE OVERVIEW</p>
          <h1>Dashboard</h1>
        </div>
        <button onClick={fetchEvents} className="refresh-button">
          Refresh
        </button>
      </div>
      <div className="welcome-banner">
        <p>WELCOME BACK!</p>
        <h2>Manage your events with ease.</h2>
        <span>
          Hello {user?.name || "User"}! Here's what's happening
          in your workspace today.
        </span>
      </div>
      {loading ? (
        <p>Loading dashboard...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className="dashboard-stats">
            <div className="stat-card">
              <p>Total Events</p>
              <h2>{events.length}</h2>
            </div>
            <div className="stat-card">
              <p>Upcoming Events</p>
              <h2>{upcomingEvents.length}</h2>
            </div>
            <div className="stat-card">
              <p>Completed Events</p>
              <h2>{completedEvents.length}</h2>
            </div>
          </div>
          <div className="recent-events">
            <div className="section-heading">
              <h2>Recent Events</h2>
              <span>{events.length} events</span>
            </div>
            {events.length === 0 ? (
              <p>No events available. Create your first event!</p>
            ) : (
              events.slice(0, 5).map((event) => (
                <div className="recent-event-card" key={event._id}>
                  <div>
                    <h3>{event.title}</h3>
                    <p>{event.location}</p>
                    <small>
                      {new Date(event.date).toLocaleDateString()}
                    </small>
                  </div>
                  <span className="event-status">
                    {event.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
export default Dashboard;
