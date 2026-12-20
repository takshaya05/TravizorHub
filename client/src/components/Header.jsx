import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LogOut,
  UserRound,
  Plane,
} from "lucide-react";

function Header({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    onLogout();
    closeMenu();
  };

  const navClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header className="main-header">
      <div className="header-inner">

        <Link to="/" className="brand-section" onClick={closeMenu}>
          <img
            src="/TravizorHub.png"
            alt="TravizorHub Logo"
            className="header-logo"
          />

          <div className="brand-text">
            <h2>TRAVIZORHUB</h2>
            <span>Journey Simplified !!</span>
          </div>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav className={`header-nav ${menuOpen ? "nav-open" : ""}`}>
          <NavLink to="/" className={navClass} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" className={navClass} onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/services" className={navClass} onClick={closeMenu}>
            Services
          </NavLink>

          {user && (
            <NavLink
              to="/dashboard"
              className={navClass}
              onClick={closeMenu}
            >
              Dashboard
            </NavLink>
          )}

          {user ? (
            <div className="header-user-actions">
              <span className="header-user-name">
                <UserRound size={15} />
                {user.name || "Traveler"}
              </span>

              <button
                className="header-login-btn logout-btn"
                onClick={handleLogout}
              >
                Logout <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button
              className="header-login-btn"
              onClick={() => {
                navigate("/login");
                closeMenu();
              }}
            >
              Get Started <Plane size={16} />
            </button>
          )}
        </nav>

      </div>
    </header>
  );
}

export default Header;