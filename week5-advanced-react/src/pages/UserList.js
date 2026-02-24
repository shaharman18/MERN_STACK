import React, { useState, useEffect } from "react";
import "./UserList.css";

function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    useEffect(() => {
        document.title = `Users (${users.length})`;
        return () => {
            document.title = "React Week 5 - Advanced";
        };
    }, [users]);

    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Loading users...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-state">
                <h3>Something went wrong</h3>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="user-list-page">
            <h2>Users from API</h2>
            <p className="page-subtitle">Fetched using useEffect with async/await</p>
            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="users-grid">
                {filteredUsers.map((user) => (
                    <div className="user-card" key={user.id}>
                        <div className="user-avatar">
                            {user.name.charAt(0)}
                        </div>
                        <div className="user-details">
                            <h3>{user.name}</h3>
                            <p className="user-email">{user.email.toLowerCase()}</p>
                            <p className="user-company">{user.company.name}</p>
                            <p className="user-city">📍 {user.address.city}</p>
                        </div>
                    </div>
                ))}
            </div>
            {filteredUsers.length === 0 && (
                <div className="no-users">No users match your search</div>
            )}
        </div>
    );
}

export default UserList;
