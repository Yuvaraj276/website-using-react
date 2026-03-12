import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="hero">

      <h1>Welcome to InnerCircle Softech Pvt Ltd</h1>

      <p>
        We build smart, scalable, and innovative software solutions that empower businesses and drive digital transformation.
      </p>

      <div className="hero-buttons">
        <Link to="/register">
          <button className="btn">Register</button>
        </Link>

        <Link to="/login">
          <button className="btn-outline">Login</button>
        </Link>
      </div>

    </div>
  );
}

export default Hero;