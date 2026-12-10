import { useEffect, useState } from "react";
import API_URL from "../services/api";
import { useAuth } from "../context/AuthContext";
function Tasks() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium"
  });
  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  });
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        headers: getHeaders()
      });
      if (!response.ok) {
        throw new Error("Unable to fetch tasks");
      }
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };
  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          ...formData,
          status: "Pending"
        })
      });
      if (!response.ok) {
        throw new Error("Failed to create task");
      }
      setFormData({
        title: "",
        description: "",
        dueDate: "",
        priority: "Medium"
      });
      await fetchTasks();
      alert("Task created successfully!");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  const handleStatusChange = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify({ status })
      });
      if (!response.ok) {
        throw new Error("Unable to update task");
      }
      await fetchTasks();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
        headers: getHeaders()
      });
      if (!response.ok) {
        throw new Error("Unable to delete task");
      }
      await fetchTasks();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  return (
    <div className="tasks-page">
      <h1>Task Management</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Task Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Task Description"
          value={formData.description}
          onChange={handleChange}
        />
        <label>Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          required
        />
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
        <button type="submit">Add Task</button>
      </form>
      <h2>All Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        tasks.map((task) => (
          <div className="task-card" key={task._id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </p>
            <p>Priority: {task.priority}</p>
            <label>Status:</label>
            <select
              value={task.status}
              onChange={(e) =>
                handleStatusChange(task._id, e.target.value)
              }
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
            <button onClick={() => handleDelete(task._id)}>
              Delete Task
            </button>
          </div>
        ))
      )}
    </div>
  );
}
export default Tasks;
