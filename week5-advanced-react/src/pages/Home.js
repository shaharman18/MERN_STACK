import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <div className="home">
            <div className="hero">
                <h1>Welcome to React Practice</h1>
                <p>Week 5 - Advanced React with Hooks and Router</p>
                <div className="hero-buttons">
                    <Link to="/login" className="hero-btn primary">Get Started</Link>
                    <Link to="/users" className="hero-btn secondary">View Users</Link>
                </div>
            </div>
            <div className="features">
                <div className="feature-card">
                    <div className="feature-icon">⚛️</div>
                    <h3>useEffect Hook</h3>
                    <p>Lifecycle management and side effects in functional components</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">🔀</div>
                    <h3>React Router</h3>
                    <p>Multi-page navigation with dynamic routing</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">📋</div>
                    <h3>Controlled Forms</h3>
                    <p>Login and Register with form state management</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">🔄</div>
                    <h3>Lifting State Up</h3>
                    <p>Sharing state between parent and child components</p>
                </div>
            </div>
        </div>
    );
}

export default Home;
