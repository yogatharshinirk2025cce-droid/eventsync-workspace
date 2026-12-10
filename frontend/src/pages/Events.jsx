import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";
function Events() {
  const [events, setEvents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    status: "Upcoming"
  });
  const fetchEvents = async () => {
    try {
      const response = await apiFetch("/events");
      if (!response.ok) {
        throw new Error("Unable to fetch events");
      }
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };
  useEffect(() => {
    fetchEvents();
  }, []);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      date: "",
      location: "",
      status: "Upcoming"
    });
    setEditId(null);
    setShowForm(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await apiFetch(
        editId ? `/events/${editId}` : "/events",
        {
          method: editId ? "PUT" : "POST",
          body: JSON.stringify(formData)
        }
      );
      if (!response.ok) {
        throw new Error("Failed to save event");
      }
      alert(
        editId
          ? "Event updated successfully!"
          : "Event created successfully!"
      );
      resetForm();
      fetchEvents();
    } catch (error) {
      console.error(error);
      alert("Unable to save event");
    }
  };
  const handleEdit = (event) => {
    setEditId(event._id);
    setFormData({
      title: event.title,
      description: event.description || "",
      date: event.date ? event.date.substring(0, 10) : "",
      location: event.location,
      status: event.status
    });
    setShowForm(true);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }
    try {
      const response = await apiFetch(`/events/${id}`, {
        method: "DELETE"
      });
      if (!response.ok) {
        throw new Error("Failed to delete event");
      }
      alert("Event deleted successfully!");
      fetchEvents();
    } catch (error) {
      console.error(error);
      alert("Unable to delete event");
    }
  };
  const totalEvents = events.length;
  const upcomingEvents = events.filter(
    (event) => event.status === "Upcoming"
  ).length;
  const completedEvents = events.filter(
    (event) => event.status === "Completed"
  ).length;
  const filteredEvents = events.filter((event) =>
    `${event.title} ${event.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );
  return (
    <div className="events-page">
      {/* Page Header */}
      <div className="events-header">
        <div>
          <p className="events-subtitle">WORKSPACE MANAGEMENT</p>
          <h1>Events</h1>
          <p className="events-description">
            Create, organize and manage all your events.
          </p>
        </div>
        <button
          className="add-event-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Create New Event
        </button>
      </div>
      {/* Statistics */}
      <div className="event-stats">
        <div className="event-stat-card">
          <span>Total Events</span>
          <h2>{totalEvents}</h2>
          <small>All events</small>
        </div>
        <div className="event-stat-card">
          <span>Upcoming Events</span>
          <h2>{upcomingEvents}</h2>
          <small>Scheduled events</small>
        </div>
        <div className="event-stat-card">
          <span>Completed Events</span>
          <h2>{completedEvents}</h2>
          <small>Finished events</small>
        </div>
      </div>
      {/* Add / Edit Form */}
      {showForm && (
        <div className="event-form-container">
          <div className="event-form-heading">
            <div>
              <h2>{editId ? "Edit Event" : "Create New Event"}</h2>
              <p>Enter the details below.</p>
            </div>
            <button
              type="button"
              className="close-form-button"
              onClick={resetForm}
            >
              ✕
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="event-form-grid">
              <div className="event-field">
                <label>Event Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter event title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="event-field">
                <label>Event Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="event-field">
                <label>Event Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="event-field">
                <label>Event Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="event-field full-width">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Describe your event..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="event-form-actions">
              <button
                type="button"
                className="cancel-event-button"
                onClick={resetForm}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="save-event-button"
              >
                {editId ? "Update Event" : "Create Event"}
              </button>
            </div>
          </form>
        </div>
      )}
      {/* Events List */}
      <div className="events-content">
        <div className="events-list-header">
          <div>
            <h2>All Events</h2>
            <p>Manage your scheduled activities.</p>
          </div>
          <input
            className="event-search"
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {filteredEvents.length === 0 ? (
          <div className="events-empty">
            <span>▦</span>
            <h3>No events found</h3>
            <p>
              {search
                ? "Try another search term."
                : "Create your first event to get started."}
            </p>
          </div>
        ) : (
          <div className="events-grid">
            {filteredEvents.map((event) => (
              <div className="modern-event-card" key={event._id}>
                <div className="modern-event-top">
                  <span className="modern-event-icon">▦</span>
                  <span
                    className={`modern-event-status ${
                      event.status.toLowerCase().replace(" ", "-")
                    }`}
                  >
                    {event.status}
                  </span>
                </div>
                <h3>{event.title}</h3>
                <p className="modern-event-description">
                  {event.description}
                </p>
                <div className="modern-event-details">
                  <p>
                    <span>◷</span>
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                  <p>
                    <span>⌖</span>
                    {event.location}
                  </p>
                </div>
                <div className="modern-event-actions">
                  <button
                    className="edit-event-button"
                    onClick={() => handleEdit(event)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-event-button"
                    onClick={() => handleDelete(event._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default Events;
