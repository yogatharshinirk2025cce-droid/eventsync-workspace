import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";
function TeamMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    department: "",
    status: "Active"
  });
  const loadMembers = async () => {
    try {
      const response = await apiFetch("/team-members");
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to load team members");
      }
      setMembers(Array.isArray(data) ? data : data.teamMembers || []);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadMembers();
  }, []);
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await apiFetch(
        editingId
          ? `/team-members/${editingId}`
          : "/team-members",
        {
          method: editingId ? "PUT" : "POST",
          body: JSON.stringify(form)
        }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to save member");
      }
      alert(editingId ? "Member updated successfully!" : "Member added successfully!");
      setForm({
        name: "",
        email: "",
        role: "",
        department: "",
        status: "Active"
      });
      setEditingId(null);
      loadMembers();
    } catch (error) {
      alert(error.message);
    }
  };
  const handleEdit = (member) => {
    setEditingId(member._id);
    setForm({
      name: member.name,
      email: member.email,
      role: member.role,
      department: member.department || "",
      status: member.status || "Active"
    });
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) {
      return;
    }
    try {
      const response = await apiFetch(`/team-members/${id}`, {
        method: "DELETE"
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to delete member");
      }
      alert("Member deleted successfully!");
      loadMembers();
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className="page-content">
      <h1>Team Members</h1>
      <p>Manage your event team members.</p>
      <form onSubmit={handleSubmit} className="member-form">
        <h2>{editingId ? "Edit Member" : "Add New Member"}</h2>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
          required
        />
        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
        />
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        <button type="submit">
          {editingId ? "Update Member" : "Add Member"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({
                name: "",
                email: "",
                role: "",
                department: "",
                status: "Active"
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>
      <h2>Team Members List</h2>
      {loading ? (
        <p>Loading team members...</p>
      ) : members.length === 0 ? (
        <p>No team members added yet.</p>
      ) : (
        <div className="member-list">
          {members.map((member) => (
            <div className="member-card" key={member._id}>
              <h3>{member.name}</h3>
              <p>Email: {member.email}</p>
              <p>Role: {member.role}</p>
              <p>Department: {member.department || "General"}</p>
              <p>Status: {member.status}</p>
              <button onClick={() => handleEdit(member)}>
                Edit
              </button>
              <button onClick={() => handleDelete(member._id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default TeamMembers;
