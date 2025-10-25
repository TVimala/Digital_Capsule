import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand fw-bold" to="/">⏳ Digital Time Capsule</Link>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item mx-2">
            <Link className="nav-link" to="/">Home</Link>
          </li>
          <li className="nav-item mx-2">
            <Link className="nav-link" to="/create">Create Capsule</Link>
          </li>
          <li className="nav-item mx-2">
            <Link className="nav-link" to="/view">View Capsules</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
