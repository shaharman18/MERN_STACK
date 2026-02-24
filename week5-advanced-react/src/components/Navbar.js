import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar({ user, onLogout }) {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-logo">
                    ReactApp
                </Link>
                <div className="nav-links">
                    <Link to="/" className={isActive("/") ? "nav-link active" : "nav-link"}>
                        Home
                    </Link>
                    <Link to="/users" className={isActive("/users") ? "nav-link active" : "nav-link"}>
                        Users
                    </Link>
                    {user ? (
                        <>
                            <Link to="/dashboard" className={isActive("/dashboard") ? "nav-link active" : "nav-link"}>
                                Dashboard
                            </Link>
                            <span className="nav-user">Hi, {user.name}</span>
                            <button className="nav-btn logout-btn" onClick={onLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className={isActive("/login") ? "nav-link active" : "nav-link"}>
                                Login
                            </Link>
                            <Link to="/register" className="nav-btn register-btn">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
