import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="form-container">

      <div className="form-card">

        <h2>Login</h2>

        <input type="email" placeholder="Email" />

        <input type="password" placeholder="Password" />

        <button>Login</button>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;