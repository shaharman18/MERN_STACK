import React from "react";

function Greeting({ name }) {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 17) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    return (
        <div style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            marginBottom: "25px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
        }}>
            <h2 style={{ color: "#333", marginBottom: "5px" }}>
                {greeting}, {name}! 👋
            </h2>
            <p style={{ color: "#777", fontSize: "14px" }}>
                Welcome to your first React application
            </p>
        </div>
    );
}

export default Greeting;
