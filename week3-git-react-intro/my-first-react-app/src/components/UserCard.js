import React from "react";
import "./UserCard.css";

function UserCard({ name, age, role }) {
    return (
        <div className="user-card">
            <div className="user-avatar">
                {name.charAt(0)}
            </div>
            <h3 className="user-name">{name}</h3>
            <p className="user-role">{role}</p>
            <p className="user-age">Age: {age}</p>
        </div>
    );
}

export default UserCard;
