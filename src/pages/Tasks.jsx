import { useState, useEffect } from "react";
import axios from "axios";

const API = "https://taskmanager-hq7j.onrender.com/api/tasks";

export default function Tasks({ token, logout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const load = async () => {
    try {
      const res = await axios.get(API, { headers });
      setTasks(res.data);
    } catch (err) {
      if (err.response?.status === 401) logout();
    }
  };

  useEffect(() => {
    load();
  }, [token]);

  const add = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await axios.post(
      API,
      { task: { title, description: desc, completed: false } },
      { headers }
    );
    setTitle("");
    setDesc("");
    load();
  };

  const toggle = async (id, completed) => {
    await axios.patch(
      `${API}/${id}`,
      { task: { completed: !completed } },
      { headers }
    );
    load();
  };

  // DELETE NOW HAPPENS IMMEDIATELY — NO CONFIRM DIALOG
  const del = async (id) => {
    await axios.delete(`${API}/${id}`, { headers });
    load();
  };

  return (
    <>
      <div className="app-header">
        <h1>My Tasks</h1>
        <button
          onClick={logout}
          style={{ position: "absolute", top: "30px", right: "30px" }}
          className="btn btn-danger"
        >
          Logout
        </button>
      </div>
      <div className="container">
        <div className="form-card">
          <form onSubmit={add}>
            <input
              placeholder="Task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Description (optional)..."
              rows="3"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Add Task
            </button>
          </form>
        </div>

        <div className="task-grid">
          {tasks.map((t) => (
            <div
              key={t.id}
              className={`task-card ${t.completed ? "completed" : ""}`}
            >
              <h3
                style={{
                  fontSize: "28px",
                  textDecoration: t.completed ? "line-through" : "none",
                }}
              >
                {t.title}
              </h3>
              {t.description && (
                <p style={{ color: "#555", margin: "15px 0" }}>
                  {t.description}
                </p>
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "30px",
                }}
              >
                <button
                  onClick={() => toggle(t.id, t.completed)}
                  className={`btn ${t.completed ? "btn-warning" : "btn-success"}`}
                >
                  {t.completed ? "Undo" : "Complete"}
                </button>
                <button onClick={() => del(t.id)} className="btn btn-danger">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}