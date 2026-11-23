import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editId, setEditId] = useState(null);
  const [status, setStatus] = useState({ text: "", type: "" });

  const API_URL = "http://localhost:3001/students";

  useEffect(() => {
    fetchStudents();
  }, []);

  const showMessage = (text, type = "success") => {
    setStatus({ text, type });
    setTimeout(() => setStatus({ text: "", type: "" }), 4000);
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      showMessage("Error fetching students from server.", "error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      showMessage("Please enter both name and email.", "error");
      return;
    }

    try {
      if (editId) {
        const res = await axios.put(`${API_URL}/${editId}`, form);
        showMessage(res.data.message || "Student updated successfully!", "success");
        setEditId(null);
      } else {
        const res = await axios.post(API_URL, form);
        showMessage(res.data.message || "Student added successfully!", "success");
      }
      setForm({ name: "", email: "" });
      fetchStudents();
    } catch (err) {
      showMessage("Operation failed. Check backend connection.", "error");
    }
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setForm({ name: student.name, email: student.email });
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setForm({ name: "", email: "" });
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`);
      showMessage(res.data.message || "Student deleted successfully!", "success");
      fetchStudents();
    } catch (err) {
      showMessage("Failed to delete student.", "error");
    }
  };

  return (
    <div className="App">
      <h1>Student Registration</h1>

      {status.text && (
        <p className={`status-msg ${status.type}`}>{status.text}</p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Name"
        />
        <input
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
        />
        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>
        {editId && (
          <button type="button" onClick={handleCancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <ul>
        {students.map((s) => (
          <li key={s.id}>
            <span>
              <strong>{s.name}</strong> — {s.email}
            </span>
            <div className="action-buttons">
              <button onClick={() => handleEdit(s)}>Edit</button>
              <button onClick={() => handleDelete(s.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
