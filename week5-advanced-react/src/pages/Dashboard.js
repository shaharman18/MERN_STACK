import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard({ user }) {
    if (!user) {
        return (
            <div className="dashboard-empty">
                <h2>Please login first</h2>
                <p>You need to be logged in to view the dashboard.</p>
                <Link to="/login" className="login-link">Go to Login</Link>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Welcome, {user.name}!</h2>
                <p>Email: {user.email}</p>
            </div>
            <div className="dashboard-stats">
                <div className="stat-card">
                    <div className="stat-value">12</div>
                    <div className="stat-label">Projects</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">48</div>
                    <div className="stat-label">Tasks</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">36</div>
                    <div className="stat-label">Completed</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">75%</div>
                    <div className="stat-label">Progress</div>
                </div>
            </div>
            <div className="recent-activity">
                <h3>Recent Activity</h3>
                <div className="activity-list">
                    <div className="activity-item">
                        <span className="activity-dot green"></span>
                        <p>Completed React Router implementation</p>
                        <span className="activity-time">2 hours ago</span>
                    </div>
                    <div className="activity-item">
                        <span className="activity-dot blue"></span>
                        <p>Created Login and Register pages</p>
                        <span className="activity-time">4 hours ago</span>
                    </div>
                    <div className="activity-item">
                        <span className="activity-dot yellow"></span>
                        <p>Started useEffect practice</p>
                        <span className="activity-time">Yesterday</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
