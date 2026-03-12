import React from "react";
import { Link } from "react-router-dom";
import logo from "../logo.png";

function Navbar() {
  return (
    <nav>

      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
        <img src={logo} alt="logo" width="40" height="40"/>
        <h2>InnerCircle Softech Pvt Ltd</h2>
      </div>

      <div>
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
      </div>

    </nav>
  );
}

export default Navbar;