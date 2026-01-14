import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const loginUser = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/auth/login",
        form,
        { headers: { "Content-Type": "application/json" } }
      );

      const token = res.data.token;
      if (!token) throw new Error("No token received");

      localStorage.setItem("token", token);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setMessage(
        "❌ Login failed: " +
          (err.response?.data?.message || err.message)
      );
    }
  };

  return (
    <div className="login-container">
      <h3>Login</h3>

      <form onSubmit={loginUser}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
          autoComplete="current-password"
        />

        <button type="submit">Login</button>
      </form>

      {message && <p className="login-message">{message}</p>}

      {/* 👇 Register Link */}
      <p className="register-link">
        Not registered?{" "}
        <span onClick={() => navigate("/register")}>
          Register first
        </span>
      </p>
    </div>
  );
}
