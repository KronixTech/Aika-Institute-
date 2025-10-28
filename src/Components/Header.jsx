import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="custom-navbar">
      <div className="navbar-container">
        <div className="logo-container">
          <Link to="/">
            <img
              src="https://ik.imagekit.io/uaob5i5rg/AIKA-PROFILE-01.png"
              alt="Logo"
              className="logo-img"
            />
          </Link>
        </div>

        {/* ✅ Hamburger Icon */}
        <div className="menu-icon" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* ✅ Dropdown Nav Links */}
      <div className={`navigation-links ${menuOpen ? "active" : ""}`}>
        <NavLink to="/" className="nav-link" onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/about" className="nav-link" onClick={closeMenu}>
          About
        </NavLink>
        <NavLink to="/blog" className="nav-link" onClick={closeMenu}>
          Course
        </NavLink>
        <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
};

export default Header;
