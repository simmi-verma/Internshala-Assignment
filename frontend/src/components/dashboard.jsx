import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [message, setMessage] = useState("");
  const [role, setRole] = useState("user");

  const token = localStorage.getItem("token");

  // 🔐 Protect route + decode JWT
  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    const decodeTokenAndFetch = async () => {
      try {
        const jwtModule = await import("jwt-decode");
        const decoded = jwtModule.default(token);
        setRole(decoded.role);
        fetchTasks(token);
      } catch {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
      }
    };

    decodeTokenAndFetch();
  }, [token, navigate]);

  // 📥 Fetch tasks
  const fetchTasks = async (token) => {
    try {
      const res = await axios.get("http://localhost:5000/api/v1/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch {
      setMessage("❌ Failed to load tasks");
    }
  };

  // ➕ Add task
  const addTask = async () => {
    if (!newTask.trim()) return;

    try {
      await axios.post(
        "http://localhost:5000/api/v1/tasks",
        { title: newTask, completed: false },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewTask("");
      fetchTasks(token);
      setMessage("✅ Task added!");
    } catch {
      setMessage("❌ Failed to add task");
    }
  };

  // 🗑 Delete task (ADMIN only)
  const deleteTask = async (id) => {
    if (role !== "admin") {
      setMessage("❌ Only admin can delete tasks!");
      return;
    }

    if (!id) {
      setMessage("❌ Invalid task ID");
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/v1/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks(token);
      setMessage("✅ Task deleted!");
    } catch {
      setMessage("❌ Failed to delete task");
    }
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard">
      <button className="logout-btn" onClick={logout}>
        Logout
      </button>

      <h3>Dashboard</h3>
      <p className="role">Role: {role}</p>

      <div className="task-input">
        <input
          placeholder="New Task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {message && <p className="message">{message}</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li className="task-item" key={task._id}>
            <span>
              {task.title} {task.completed ? "✅" : "❌"}
            </span>

            {role === "admin" && (
              <button
                className="delete-btn"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
