import React from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/cloud-setup");
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h1 className="login-title">MediVault</h1>

        <input className="login-input" placeholder="Username" />
        <input
          className="login-input"
          type="password"
          placeholder="Password"
        />

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="or-text">OR</p>

        {/* Google button wrapped */}
        <div className="google-btn-wrapper">
          <GoogleLogin
            onSuccess={handleLogin}
            onError={() => alert("Login Failed")}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
