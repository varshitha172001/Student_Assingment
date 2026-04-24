import { useState } from "react";
import axios from "axios";
import config from "../config/config";
import { registerUser } from "../services/authService";

function Register({ setPage }) {
  const [data, setData] = useState({
    userName: "",
    password: ""
  });
 
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
 
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
 
  const handleRegister = async () => {
    setError("");
    setMessage("");
 
    if (!data.userName || !data.password) {
      setError("All fields are required");
      return;
    }
 
    if (data.password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }
 
    try {
      await registerUser(data);
 
      setMessage("Registered successfully! Redirecting to login...");
 
      setTimeout(() => {
        setPage("login");
      }, 1500);
 
    } catch (err) {
      setError("User already exists");
    }
  };
 
  return (
    <div className="auth-box">
      <h2>Register</h2>
 
      <input
        type="text"
        name="userName"
        placeholder="Enter Username"
        value={data.userName}
        onChange={handleChange}
      />
 
      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        value={data.password}
        onChange={handleChange}
      />
 
      <button onClick={handleRegister}>Register</button>
 
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
 
      <p>
        Already have an account?{" "}
        <span onClick={() => setPage("login")}>
          Login
        </span>
      </p>
    </div>
  );
}
 
export default Register;
 