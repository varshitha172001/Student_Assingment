import { useState } from "react";
import { loginUser } from "../services/authService";
 
function Login({ setIsAuth, setPage }) {
  const [data, setData] = useState({
    userName: "",
    password: ""
  });
 
  const [error, setError] = useState("");
 
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
 
  const handleLogin = async () => {
    try {
      const res = await loginUser(data);
 
      console.log(res);
 
      localStorage.setItem("token", res.token);
      localStorage.setItem("role", res.role);
 
      setIsAuth(true);
    } catch (err) {
      setError("Invalid username or password");
    }
  };
 
  return (
    <>
      {/* 🔥 Project Title */}
      <h1 className="app-title center-title">
        Student Management System
      </h1>
 
      {/* 🔐 Login Box */}
      <div className="auth-box">
        <h2>Login</h2>
 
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
 
        <button onClick={handleLogin}>Login</button>
 
        {error && <p className="error">{error}</p>}
 
        <p>
          New user?{" "}
          <span onClick={() => setPage("register")}>
            Register
          </span>
        </p>
      </div>
    </>
  );
}
 
export default Login;
 