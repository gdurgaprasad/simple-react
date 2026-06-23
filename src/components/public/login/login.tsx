import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authUtil } from "../../../utils/auth";
import "./login.css";

export function Login() {
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (email === "admin@test.com" && password === "password") {
      authUtil.login();
      navigate("/home");
    } else {
      setError("Invalid email or password! Try admin@test.com / password");
    }
  };

  return (
    <div className="login-page">
      <h2>Sign In</h2>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ fontSize: "0.9rem", fontWeight: "500" }}>
            Email Address
          </label>
          <input
            type="email"
            placeholder="e.g., admin@test.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
           className="input"
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <label style={{ fontSize: "0.9rem", fontWeight: "500" }}>
            Password
          </label>
          <input
            type="password"
            placeholder="e.g., password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "0.5rem",
              borderRadius: "4px",
              border: "1px solid #d9d9d9",
            }}
          />
        </div>

        <button type="submit" className="login-btn"> Log In </button>
      </form>
    </div>
  );
}
