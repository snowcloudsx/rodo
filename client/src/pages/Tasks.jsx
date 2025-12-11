import { useEffect, useState } from "react";
import { supabase } from "../SupabaseClient";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../lib/tasksApi";
import "../assets/css/dashboard.css";

export default function Tasks() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    subject: "",
    priority: "medium",
    due_date: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data?.user) {
        navigate("/");
        return;
      }
      setUser(data.user);
      const list = await fetchTasks(data.user.id);
      setTasks(list);
    })();
  }, [navigate]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!user) return;
    const task = await createTask({
      ...form,
      user_id: user.id,
      due_date: form.due_date || null,
    });
    setTasks((t) => [...t, task]);
    setForm({ title: "", subject: "", priority: "medium", due_date: "" });
  };

  const toggleComplete = async (task) => {
    const updated = await updateTask(task.id, { completed: !task.completed });
    setTasks((list) => list.map((t) => (t.id === task.id ? updated : t)));
  };

  const removeTask = async (id) => {
    await deleteTask(id);
    setTasks((list) => list.filter((t) => t.id !== id));
  };

  return (
    <div className="layout">
      <Sidebar />

      <main className="main">
        <h1 className="title">Tasks</h1>
        <p className="sub">Manage your assignments.</p>

        <div className="card" style={{ marginBottom: 24 }}>
          <h3>Create Task</h3>
          <form onSubmit={handleCreate} style={{ marginTop: 12 }}>
            <input
              name="title"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 10, borderRadius: 8, marginBottom: 8 }}
            />
            <input
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              style={{ width: "100%", padding: 10, borderRadius: 8, marginBottom: 8 }}
            />
            <div style={{ display: "flex", gap: 8 }}>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                style={{ flex: 1, padding: 10, borderRadius: 8, marginBottom: 8 }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <input
                type="date"
                name="due_date"
                value={form.due_date}
                onChange={handleChange}
                style={{ flex: 1, padding: 10, borderRadius: 8, marginBottom: 8 }}
              />
            </div>
            <button
              type="submit"
              style={{
                marginTop: 8,
                padding: "10px 16px",
                borderRadius: 8,
                border: "none",
                background: "var(--accent)",
                color: "white",
                cursor: "pointer",
              }}
            >
              Add Task
            </button>
          </form>
        </div>

        <div className="card">
          <h3>All Tasks</h3>
          {tasks.length === 0 ? (
            <p style={{ marginTop: 10 }}>No tasks yet.</p>
          ) : (
            <ul style={{ listStyle: "none", marginTop: 10 }}>
              {tasks.map((t) => (
                <li
                  key={t.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 0",
                    borderBottom: "1px solid #2a2a32",
                  }}
                >
                  <div>
                    <div style={{ textDecoration: t.completed ? "line-through" : "none" }}>
                      {t.title}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-dim)" }}>
                      {t.subject ? `${t.subject} · ` : ""}
                      {t.due_date || "No due date"}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={() => toggleComplete(t)}
                      style={{
                        padding: "6px 10px",
                        borderRadius: 6,
                        border: "none",
                        background: t.completed ? "#444" : "var(--accent)",
                        color: "white",
                        cursor: "pointer",
                      }}
                    >
                      {t.completed ? "Undo" : "Done"}
                    </button>
                    <button
                      onClick={() => removeTask(t.id)}
                      style={{
                        padding: "6px 10px",
                        borderRadius: 6,
                        border: "none",
                        background: "#ff5252",
                        color: "white",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
